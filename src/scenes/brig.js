import { startDialogue } from "../ui/dialogue.js";
import { initializeInteractions } from "../engine/interaction.js";
import { openInspection } from "../ui/inspection.js";


export function loadBrig() {

    const sceneContainer = document.getElementById("scene-container");

    sceneContainer.innerHTML = `

        <div id="brig-room"></div>

        <div id="fade-overlay"></div>

        <button id="dialogue-overlay" hidden>

            <span id="dialogue-box">

                <span id="dialogue-text"></span>

                <span id="dialogue-continue">
                    CLICK TO CONTINUE
                </span>

            </span>

        </button>

    `;

    const fadeOverlay = document.getElementById("fade-overlay");


    // =====================================
    // OPENING DIALOGUE
    // =====================================

    const openingDialogue = [
        "Ugh... my head...",
        "Where am I?",
        "It's freezing in here.",
        "Is that... an IV?",
        "How long have I been unconscious?",
        "Why am I locked in the brig?",
        "I need to get out of here."
    ];


    // =====================================
    // OPENING TRANSITION
    // =====================================

    setTimeout(() => {

        fadeOverlay.classList.add("fade-out");

    }, 1000);


    setTimeout(() => {

        fadeOverlay.remove();

        startDialogue(openingDialogue, () => {

            console.log("Opening dialogue completed.");

            enableBrigInteractions();

        });

    }, 4500);
}


// =========================================
// BRIG INTERACTIONS
// =========================================

function enableBrigInteractions() {

    const interactions = [

        // BED

        {
            id: "bed",
            name: "Bed",
            type: "examine",

            x: 0,
            y: 49,
            width: 28,
            height: 45,

            shape: "polygon(0% 46%, 48% 25%, 51% 0%, 93% 0%, 100% 37%, 30% 100%, 0% 100%)",

            action: () => {

                startDialogue([
                    "A thin mattress on a rusted metal frame.",
                    "The pillow is still warm.",
                    "I must have been here for a while."
                ]);

            }
        },


        // IV STAND

        {
            id: "iv-stand",
            name: "IV Stand",
            type: "examine",

            x: 26,
            y: 22,
            width: 8.5,
            height: 58,

            shape: "polygon(0% 0%, 100% 0%, 100% 55%, 65% 55%, 65% 90%, 100% 95%, 100% 100%, 0% 100%, 0% 95%, 40% 90%, 40% 55%, 0% 55%)",

            action: () => {

                startDialogue([
                    "The IV bag is completely empty.",
                    "The machine has been switched off.",
                    "Someone scratched the label off the bag.",
                    "What the hell were they giving me?"
                ]);

            }
        },


        // PORTHOLE

        {
            id: "window",
            name: "Porthole",
            type: "examine",

            x: 4,
            y: 16,
            width: 10,
            height: 24,

            shape: "ellipse(48% 50% at 50% 50%)",

            action: () => {

                startDialogue([
                    "Nothing but ice.",
                    "The ship isn't moving.",
                    "I can't see any lights on the horizon."
                ]);

            }
        },


        // DESK

        {
            id: "desk",
            name: "Desk",
            type: "search",

            x: 73,
            y: 52,
            width: 26.5,
            height: 24,

            shape: "polygon(0% 0%, 33% 0%, 100% 56%, 100% 67%, 49% 67%, 49% 100%, 0% 30%)",

            action: () => {

                openInspection(
                     "assets/images/inspections/brig-desk.png"
                    );

            }
        },


        // CELL DOOR

        {
            id: "cell-door",
            name: "Cell Door",
            type: "interact",

            x: 42,
            y: 16,
            width: 22,
            height: 60,
            shape: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",

            action: () => {

                startDialogue([
                    "Locked.",
                    "The bars are too thick to break.",
                    "There has to be a key somewhere."
                ]);

            }
        }

    ];

    initializeInteractions("brig-room", interactions);

    console.log("Brig interactions enabled.");
}