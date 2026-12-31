import { renderMap } from "../ui/renderer.js";
import { gameState } from "./state.js";
import { MAPS } from "../data/maps.js";


export function setupMovement() {
    window.addEventListener("keydown", (event) => {

        const mapData = MAPS[gameState.currentMap];
        const layout = mapData.layout;

        let futuraX = gameState.player.x;
        let futuraY = gameState.player.y;

        if (event.key === "w" || event.key === "ArrowUp") {
            futuraY = futuraY - 1;
            gameState.player.facing = "up";
        } else if (event.key === "s" || event.key === "ArrowDown") {
            futuraY = futuraY + 1;
            gameState.player.facing = "down";
        } else if (event.key === "a" || event.key === "ArrowLeft") {
            futuraX = futuraX - 1;
            gameState.player.facing = "left";
        } else if (event.key === "d" || event.key === "ArrowRight") {
            futuraX = futuraX + 1;
            gameState.player.facing = "right";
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
            const portal = mapData.portals.find(
                (p) => p.x === gameState.player.x && p.y === gameState.player.y
                );
            if (portal) {
                gameState.currentMap = portal.targetMap;
                gameState.player.x = portal.targetX;
                gameState.player.y = portal.targetY;
            }
        }
        renderMap();
    });
}