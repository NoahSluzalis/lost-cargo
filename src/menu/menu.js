
export function initializeMenu() {

    const screens = document.querySelectorAll(".screen");

    function showScreen(screenId) {

        screens.forEach(screen => {
            screen.classList.remove("active");
        });

        const target = document.getElementById(screenId);

        if (target) {
            target.classList.add("active");
            console.log("Screen changed to:", screenId);
        } else {
            console.error("Screen not found:", screenId);
        }
    }

    // PLAY BUTTON
    const playButton = document.getElementById("play-button");

    playButton.addEventListener("click", () => {
        console.log("Starting DEAD FREIGHT...");
        showScreen("game-screen");

        // Temporary opening screen until the brig is implemented.
        document.getElementById("scene-container").innerHTML = `
            <div style="
                display: flex;
                width: 100%;
                height: 100%;
                justify-content: center;
                align-items: center;
                flex-direction: column;
                background: #090d11;
                color: #e5e5e5;
                font-family: monospace;
                text-align: center;
            ">
                <h1 style="letter-spacing: 8px;">DEAD FREIGHT</h1>
                <p style="margin-top: 20px; color: #89939c;">
                    INITIALIZING SHIP SYSTEMS...
                </p>
                <p style="margin-top: 10px; color: #a52e2e;">
                    BRIG ENVIRONMENT COMING SOON
                </p>
                <button id="return-menu" style="
                    margin-top: 35px;
                    padding: 12px 30px;
                    background: #8f2727;
                    color: white;
                    border: none;
                    cursor: pointer;
                ">RETURN TO MENU</button>
            </div>
        `;

        document.getElementById("return-menu").addEventListener("click", () => {
            showScreen("main-menu");
        });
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
        window.open(
            "https://github.com/NoahSluzalis/lost-cargo",
            "_blank"
        );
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

    console.log("Main menu successfully loaded.");
}
