let currentScene = null;

export function loadScene(scene) {

    const sceneContainer = document.getElementById("scene-container");

    currentScene = scene;

    sceneContainer.innerHTML = "";

    const background = document.createElement("img");

    background.src = scene.background;
    background.alt = scene.name;
    background.classList.add("scene-background");
    background.draggable = false;

    sceneContainer.appendChild(background);

    console.log("Loaded scene:", scene.name);
}

export function getCurrentScene() {
    return currentScene;
}