import { renderMap } from "../ui/renderer.js";
import { gameState } from "./state.js";
import { MAPS } from "../data/maps.js";


export function setupMovement() {
    window.addEventListener("keydown", (event) => {

        const layout = MAPS[gameState.currentMap].layout;

        let futuraX = gameState.player.x;
        let futuraY = gameState.player.y;

        if (event.key === "w" || event.key === "ArrowUp") {
            futuraY = futuraY - 1;
        } else if (event.key === "s" || event.key === "ArrowDown") {
            futuraY = futuraY + 1;
        } else if (event.key === "a" || event.key === "ArrowLeft") {
            futuraX = futuraX - 1;
        } else if (event.key === "d" || event.key === "ArrowRight") {
            futuraX = futuraX + 1;
        } else {
            return;
        }

        if (
            futuraY >= 0 &&
            futuraY < layout.length &&
            futuraX >= 0 &&
            futuraX < layout[0].length &&
            layout[futuraY][futuraX] !== "#"
        ) {
            gameState.player.x = futuraX;
            gameState.player.y = futuraY;
            renderMap();
        }
    });
}