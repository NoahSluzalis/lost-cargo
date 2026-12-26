let currentScene = null;

export function loadScene(scene) {

    console.log("Loading scene:", scene);

    currentScene = scene;

    const sceneContainer = document.getElementById("scene-container");

    sceneContainer.innerHTML = "";

    const background = new Image();

    background.onload = () => {

        console.log("IMAGE LOADED SUCCESSFULLY");

        sceneContainer.style.cssText = `
            position: fixed;
            inset: 0;
            width: 100vw;
            height: 100vh;
            display: block;
            z-index: 9999;
            background: red;
        `;

        background.style.cssText = `
            display: block;
            width: 100%;
            height: 100%;
            object-fit: cover;
            opacity: 1;
            visibility: visible;
        `;

        sceneContainer.appendChild(background);
    };

    background.onerror = () => {

        console.error("IMAGE FAILED:", background.src);

        alert("Image failed to load: " + background.src);
    };

    background.src = scene.background;
}

export function getCurrentScene() {
    return currentScene;
}