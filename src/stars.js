import * as THREE from "three";
import { solarSystem } from "./baseObjects";


// для зірок створюємо масив
export const starsArray = [];

export function createStar(){
    // создаем позиции для звезд
    const positions = []
    for (let pos = 0; pos <= 50000; pos++){
        positions.push(
            (Math.random() - 0.5) * 1000, 
            (Math.random() - 0.5) * 1000, 
            (Math.random() - 0.5) * 1000
        );
    };

    // геометрия для кучи маленьких об'єктов 
    const starGeometry = new THREE.BufferGeometry();
    // атрибут для позиций (позволяет собрать с буферГеометри)
    starGeometry.setAttribute(
        "position", 
        // сам масив з позициями
        new THREE.Float32BufferAttribute(positions, 3),
        // сколько елементов из масива получать
    );

    // материал
    const starMaterial = new THREE.PointsMaterial({
        color: "rgba(255, 255, 255, 1)",
        size: 0.5,
    });

    const stars = new THREE.Points(starGeometry, starMaterial);
    solarSystem.add(stars);
    starsArray.push(stars);
};