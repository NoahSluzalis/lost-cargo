
export function initializeMenu() {

    const screens = document.querySelectorAll(".screen");

    function showScreen(screenId) {
        screens.forEach(screen => {
            screen.classList.remove("active");
        });

        const target = document.getElementById(screenId);

        if (target) {
            target.classList.add("active");
        }
    }

    // PLAY
    document.getElementById("play-button").addEventListener("click", () => {
        showScreen("game-screen");
    });

    // SETTINGS
    document.getElementById("settings-button").addEventListener("click", () => {
        showScreen("settings-screen");
    });

    // SUPPORT
    document.getElementById("support-button").addEventListener("click", () => {
        showScreen("support-screen");
    });

    // GITHUB
    document.getElementById("github-button").addEventListener("click", () => {
        window.open("https://github.com/NoahSluzalis", "_blank");
    });

    // BACK BUTTONS
    document.getElementById("back-button").addEventListener("click", () => {
        showScreen("main-menu");
    });

    document.getElementById("support-back-button").addEventListener("click", () => {
        showScreen("main-menu");
    });

    // VOLUME SLIDERS
    const sliders = [
        ["master-volume", "volume-value"],
        ["music-volume", "music-value"],
        ["effects-volume", "effects-value"]
    ];

    sliders.forEach(([sliderId, valueId]) => {
        const slider = document.getElementById(sliderId);
        const value = document.getElementById(valueId);

        slider.addEventListener("input", () => {
            value.textContent = slider.value + "%";
        });
    });
}
