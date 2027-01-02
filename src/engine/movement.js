import { renderMap } from "../ui/renderer.js";
import { gameState } from "./state.js";
import { MAPS } from "../data/maps.js";
import { getPortalAtPlayer, getNpcInFront } from "./interaction.js";


export function setupMovement() {
    window.addEventListener("keydown", (event) => {
        
        if (event.key === "e" || event.key === "E") {
            if (gameState.activeDialog) {
                if (gameState.dialogIndex < gameState.activeDialog.lines.length - 1) {
                    gameState.dialogIndex++;
                } else {
                    gameState.activeDialog = null;
                    gameState.dialogIndex = 0;
                }
                renderMap();
                return;
            }
             
            const portal = getPortalAtPlayer();
            if (portal) {
                gameState.currentMap = portal.targetMap;
                gameState.player.x = portal.targetX;
                gameState.player.y = portal.targetY;
                renderMap();
                return;
            }

            const npc = getNpcInFront();
            if (npc){
                gameState.activeDialog = npc;
                gameState.dialogIndex = 0;
                renderMap();
            }
            return;
        }

        if (gameState.activeDialog) return;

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

        const hasNpc = mapData.npcs.some(
            (npc) => npc.x === futuraX && npc.y === futuraY
        );

        if (
            futuraY >= 0 &&
            futuraY < layout.length &&
            futuraX >= 0 &&
            futuraX < layout[0].length &&
            layout[futuraY][futuraX] !== "#" &&
            !hasNpc
        ) {
            gameState.player.x = futuraX;
            gameState.player.y = futuraY;
        }
        renderMap();
    });
}