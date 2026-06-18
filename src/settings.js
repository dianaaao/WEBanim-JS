import * as THREE from "three";

// new что б створити об'єкт від класу. створюємо рендерер
export const renderer = new THREE.WebGLRenderer();
// змінюємо розміри рендереру (innerWidth, innerHeight - внутрішні розміри області відображення контенту)
renderer.setSize(window.innerWidth, window.innerHeight);
// додаємо кращу якість (яка буде підстаюватись під мощность)
renderer.setPixelRatio(window.devicePixelRatio);
// відображаємо це все в html (body - куди додаєм, appendChild - добавляєм, domElement - полотно де відображається увесь контент)
document.body.appendChild(renderer.domElement);

// створюємо сцену
export const scene = new THREE.Scene();

// створюємо камеру
// field of view - угол обзора
const fov = 75;
// аспект - разрешение (маштабирование), яке впливає на якість зображення (звичайне разрешение ширину ділимо на висоту)
const aspect = window.innerWidth / window.innerHeight;
// як бачити близько і далеко
const near = 0.1;
const far = 1000;
// створюємо саму камеру (PerspectiveCamera - створює об'єкт камери)
export const camera = new THREE.PerspectiveCamera(fov, aspect, near, far);

// відодвигаємо камеру, щоб настроїти слої для відображення
camera.position.z = 50;

// завантажувач текстур
export const textureLoader = new THREE.TextureLoader();