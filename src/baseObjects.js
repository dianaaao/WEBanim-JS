import * as THREE from "three";
import { scene } from "./settings";

// создаем радиус
const sphereRadius = 1;
// сглаживание 
const sphereWidth = 128;
const sphereHeight = 128;
// створюємо геометрію і фігуру
export const sphereGeometry = new THREE.SphereGeometry(
    sphereRadius, sphereWidth, sphereHeight
);

// створюємо головний родительский об'єкт
export const solarSystem = new THREE.Object3D();
scene.add(solarSystem);