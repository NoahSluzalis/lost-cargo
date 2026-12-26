let dialogueLines = [];
let currentLine = 0;
let characterIndex = 0;
let typingInterval = null;
let isTyping = false;
let onComplete = null;

const typingSpeed = 45;

export function startDialogue(lines, callback = null) {

    clearInterval(typingInterval);

    dialogueLines = lines;
    currentLine = 0;
    onComplete = callback;

    const dialogueOverlay = document.getElementById("dialogue-overlay");

    dialogueOverlay.hidden = false;

    dialogueOverlay.onclick = advanceDialogue;

    displayLine();
}

function displayLine() {

    const dialogueText = document.getElementById("dialogue-text");
    const dialogueContinue = document.getElementById("dialogue-continue");

    dialogueText.textContent = "";
    dialogueContinue.style.visibility = "hidden";

    characterIndex = 0;
    isTyping = true;

    const line = dialogueLines[currentLine];

    typingInterval = setInterval(() => {

        dialogueText.textContent += line[characterIndex];

        characterIndex++;

        if (characterIndex >= line.length) {
            finishTyping();
        }

    }, typingSpeed);
}

function finishTyping() {

    clearInterval(typingInterval);

    isTyping = false;

    document.getElementById("dialogue-text").textContent =
        dialogueLines[currentLine];

    document.getElementById("dialogue-continue").style.visibility =
        "visible";
}

function advanceDialogue() {

    if (isTyping) {
        finishTyping();
        return;
    }

    currentLine++;

    if (currentLine >= dialogueLines.length) {
        endDialogue();
        return;
    }

    displayLine();
}

function endDialogue() {

    clearInterval(typingInterval);

    const dialogueOverlay = document.getElementById("dialogue-overlay");

    dialogueOverlay.hidden = true;
    dialogueOverlay.onclick = null;

    if (onComplete) {
        onComplete();
    }
}