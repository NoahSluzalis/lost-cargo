import { loadScene } from "./scene-manager.js";
import { brig } from "../scenes/brig.js";

export function startGame() {

    console.log("Starting game...");

    loadScene(brig);
}