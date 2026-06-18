// імпортуємо все з бібліотеки, і задали йому ім'я - THREE.модуль (як обращатися)
import * as THREE from "three";
import { renderer, camera, scene  } from "./settings";
import { planets, planetInfo, createOrbit } from "./planets";
import { createParticles, sun, glow, particleArray } from "./sun";
import { createStar, starsArray } from "./stars";
import $ from "jquery";
import { solarSystem } from "./baseObjects";

// щоб спочатку завантажувалась html структура, а потім джс код
$(() => {

    // функція що буде додаввати інфу до html
    function addInfo(planet){
        // отримуємо нашу планету
        const info = planetInfo[planet];
        $("#planetName").text(planet);
        $("#planetDescription").text(info.description);
        $("#planetType").text(info.type);
        $("#planetDiameter").text(info.diameter);
        $("#planetWeight").text(info.mass);
        $("#planetDistance").text(info.distance);
        $("#planetOrbit").text(info.orbitalPeriod);
        $("#planetTemperature").text(info.temperature);

        $("#panel").fadeIn(300);
    };

    const buttonsDiv = $("<div>").addClass("buttons");
    // додаємо у структуру аштиемель
    $("body").append(buttonsDiv);

    let chosenPlanet = null;

    // перебираємо масив планет і для кожної створюємо кнопки
    planets.forEach((planet) => {
        // додаєємо орбіту 
        solarSystem.add(createOrbit(planet.distance))
        const planetButton = $("<button>")
            .text(planet.name)
            .addClass("button")
            .on("click", () => {
                chosenPlanet = planet.planet;
                addInfo(planet.name);
            });
        buttonsDiv.append(planetButton);
    });

    // кнопка для повертання до сонця
    const sunButton = $("<button>")
        .text("Sun")
        .addClass("button")
        .on("click", () => {
            chosenPlanet = null;
            $("#panel").fadeOut(300);
        });
    buttonsDiv.append(sunButton);

    createStar();
    createParticles();

    // изначальная позиция камеры
    let initialPositionZ = 70;
    // что бы была прокрутка по колесику, ближе дальше
    $(window).on("wheel", (event) => {
        const y = event.originalEvent.deltaY;

        // ограничения по прокрутке
        initialPositionZ += y * 0.1;
        initialPositionZ = Math.max(10, Math.min(200, initialPositionZ));
    });

    let cameraZ = 50;

    let time = 0;

    // створємо функцію для того щоб все працювало завжди
    function animate(){
        // якщо вибрана планета, то камера буде на її позиції, повертає позиції у вигляді вектора
        time += 0.01; // змінна щоб була прив'язана до сінусу
        if(chosenPlanet) {
            const vector = new THREE.Vector3();
            chosenPlanet.getWorldPosition(vector);

            // робимо рух камери по колу навколо планети
            camera.position.x = vector.x + Math.sin(time) * 20;
            camera.position.y = vector.y + 10;
            camera.position.z = vector.z + Math.cos(time) * 20;

            camera.lookAt(vector);
        } else { 
            // для плавности камеры
            cameraZ += (initialPositionZ - cameraZ) * 0.05;
            camera.position.z = cameraZ; 
            camera.position.x = cameraZ;
            // немного заходим вверх камерой
            camera.position.y = 10;

            // завжди повертається до центру
            camera.lookAt(0, 0, 0);
        };


        const sinus = 1 + Math.sin(time * 2) * 0.05;
        sun.scale.set(5 * sinus, 5 * sinus, 5 * sinus);
        // робимо пульсацію для сяйва також
        glow.scale.set(5 * sinus, 5 * sinus, 1);
        glow.material.opacity = sinus;

        // робимо обертання планет
        planets.forEach((planet) => {
            planet.planetGroup.rotation.y += planet.speed;
            // робимо обертання самих планет
            planet.planet.rotation.y += planet.speed;
        });

        // робимо обертання зірок
        starsArray.forEach((star) => {
            const positions = star.geometry.attributes.position.array;
            // беремо кожну 3 координату зет кожної зірки
            for (let counter = 2; counter  < positions.length; counter += 3){
                positions[counter] += 0.5;
                // якщо зірка вийшла за межі, повертаємо її назад, щоб не пропали зовсім
                if (positions[counter] > 500){
                    positions[counter] = -500;
                }
            };
            // оновлюємо позиції і застосовуємо зміни
            star.geometry.attributes.position.needsUpdate = true;
        });

        // робимо обертання частічок
        particleArray.forEach((part) => {
            const positions = part.geometry.attributes.position.array;
            // беремо кожну 3 координату зет кожної частички
            for (let counter = 0; counter  < positions.length; counter += 2){
                positions[counter] += positions[counter] * 0.01; // x
                positions[counter + 1] += positions[counter + 1] * 0.01; // у
                positions[counter + 2] += positions[counter + 2] * 0.01; // z

                // якщо частічка вийшла за межі, повертаємо її назад, щоб не пропали зовсім
                if (positions[counter] > 20 || positions[counter + 1] > 20 || positions[counter + 2] > 20){
                    positions[counter] = (Math.random() - 0.5) * 15;
                    positions[counter + 1] = (Math.random() - 0.5) * 15;
                    positions[counter + 2] = (Math.random() - 0.5) * 15;
                }
            };
            // оновлюємо позиції і застосовуємо зміни
            part.geometry.attributes.position.needsUpdate = true;
        });

        

        // додаємо сцену у рендерер
        renderer.render(scene, camera); 
    }

    // допомагає постійно викликати щось (безкінечний цикл)
    renderer.setAnimationLoop(animate);
});
