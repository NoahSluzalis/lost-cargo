let debugMode = false;
let resizeObserver = null;

export function initializeInteractions(room, interactions) {

    const roomElement = document.getElementById(room);

    const interactionLayer = document.createElement("div");

    interactionLayer.id = "interaction-layer";

    roomElement.appendChild(interactionLayer);

    // Match the dimensions of the background image.
    // Original brig illustration: 1672 x 941.

    function resizeLayer() {

        const roomWidth = roomElement.clientWidth;
        const roomHeight = roomElement.clientHeight;

        const scale = Math.max(
            roomWidth / 1672,
            roomHeight / 941
        );

        interactionLayer.style.width = `${1672 * scale}px`;
        interactionLayer.style.height = `${941 * scale}px`;
    }

    resizeLayer();

    if (resizeObserver) {
        resizeObserver.disconnect();
    }

    resizeObserver = new ResizeObserver(resizeLayer);

    resizeObserver.observe(roomElement);

    interactions.forEach(object => {

        const hotspot = document.createElement("button");

        hotspot.classList.add("hotspot");

        hotspot.id = `hotspot-${object.id}`;

        hotspot.style.left = `${object.x}%`;
        hotspot.style.top = `${object.y}%`;
        hotspot.style.width = `${object.width}%`;
        hotspot.style.height = `${object.height}%`;
        
        // Support custom-shaped interaction areas.

if (object.shape) {
    hotspot.style.clipPath = object.shape;
}

        hotspot.dataset.label = object.name;

        hotspot.setAttribute("aria-label", object.name);

        if (object.type) {
            hotspot.classList.add(object.type);
        }

        hotspot.addEventListener("click", () => {

            console.log("Interacted with:", object.name);

            object.action();
        });

        interactionLayer.appendChild(hotspot);
    });

    interactionLayer.classList.toggle("debug", debugMode);
}


// Toggle developer mode using the H key.

document.addEventListener("keydown", (event) => {

    if (event.key.toLowerCase() === "h" && !event.repeat) {

        debugMode = !debugMode;

        const layer = document.getElementById("interaction-layer");

        if (layer) {
            layer.classList.toggle("debug", debugMode);
        }

        console.log("Hotspot debug mode:", debugMode);
    }
});