let activeInspection = null;

export function openInspection(imagePath, onOpen = null) {

    if (activeInspection) return;

    const inspectionOverlay = document.createElement("div");

    inspectionOverlay.id = "inspection-overlay";

    inspectionOverlay.innerHTML = `

        <div id="inspection-container">

            <img
                id="inspection-background"
                src="${imagePath}"
                alt="Object inspection"
                draggable="false"
            >

            <div id="inspection-objects"></div>

            <button id="close-inspection">
                ← BACK
            </button>

        </div>

    `;

    document.getElementById("scene-container")
        .appendChild(inspectionOverlay);

    activeInspection = inspectionOverlay;

    document.getElementById("close-inspection")
        .addEventListener("click", closeInspection);

    if (onOpen) {
        onOpen();
    }
}

export function closeInspection() {

    if (!activeInspection) return;

    activeInspection.remove();

    activeInspection = null;
}

export function isInspecting() {
    return activeInspection !== null;
}

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape" && activeInspection) {
        closeInspection();
    }
});