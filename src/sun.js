import * as THREE from "three";
import { solarSystem, sphereGeometry } from "./baseObjects";
import { textureLoader } from "./settings";

// створюємо текстуру сонця
const sunTexture = textureLoader.load("src/textures/sunGlow.png");
// створюємо матеріал для сонця (аура сяйва)
const glowMaterial = new THREE.SpriteMaterial({
    map: sunTexture,
    blending: THREE.AdditiveBlending,
    transparent: true,
    opacity: 0.5,
});
// створюємо спрайт для сяйва
export const glow = new THREE.Sprite(glowMaterial);


const texture = textureLoader.load("src/textures/2k_sun.png")
// материал для солнца
const sunMaterial = new THREE.MeshBasicMaterial({
    map: texture,
});
// об'єднуємо геометрію з матеріалом
export const sun = new THREE.Mesh(sphereGeometry, sunMaterial);
// задаємо масштаб
sun.scale.set(5, 5, 5);
// додаємо сяйво до сонця
sun.add(glow);
glow.scale.set(5, 5, 5);
// додаємо фігуру на сцену
solarSystem.add(sun);

// створюємо частічкі для сяйва
export const particleArray = [];

// функція для створення частічок
export function createParticles(){
    const geom = new THREE.BufferGeometry();

    const positions = [];
    for (let i = 0; i < 2000; i++){
        positions.push(
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 20,
        );
    };

    // робимо атрибут позицій для частічок
    geom.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({
		map: sunTexture,
		size: 0.2,
        // робить фон прозорим
        transparent: true,
        // властивість для змішування кольорів
        blending: THREE.AdditiveBlending,
        opacity: 0.7,
        // для того щоб ачстічкі не реагували на інші об'єкти
        depthWrite: false,
    });

    const particles = new THREE.Points(geom, material);
    particleArray.push(particles);
    solarSystem.add(particles);
};