import { renderMap } from "../ui/renderer.js";
import { gameState } from "./state.js";
import { MAPS } from "../data/maps.js";


export function setupMovement() {
    window.addEventListener("keydown", (event) => {
        if (event.key === "w" || event.key === "ArrowUp") {
            gameState.player.y = gameState.player.y - 1;
        }

        if (event.key == "s" || event.key === "ArrowDown") {
            gameState.player.y = gameState.player.y + 1;
        }

        if (event.key == "a" || event.key === "ArrowLeft") {
            gameState.player.x = gameState.player.x - 1;
        }

        if (event.key == "d" || event.key === "ArrowRight") {
            gameState.player.x = gameState.player.x + 1;
        }
        renderMap();
    });
}