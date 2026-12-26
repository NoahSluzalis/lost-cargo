let currentScene = null;

export function loadScene(scene) {

    const sceneContainer = document.getElementById("scene-container");

    currentScene = scene;

    sceneContainer.innerHTML = "";

    const background = document.createElement("img");

    background.classList.add("scene-background");
    background.alt = scene.name;
    background.draggable = false;

    background.onload = () => {
        console.log("Background loaded successfully.");
    };

    background.onerror = () => {
        console.error("Failed to load background:", scene.background);
    };

    background.src = scene.background;

    sceneContainer.appendChild(background);

    console.log("Loaded scene:", scene.name);
}

export function getCurrentScene() {
    return currentScene;
}