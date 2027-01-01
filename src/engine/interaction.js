import { gameState } from "./state.js";
import { MAPS } from "../data/maps.js";

export function getPortalAtPlayer() {
    const mapData = MAPS[gameState.currentMap];
    return mapData.portals.find(
        (p) => p.x === gameState.player.x && p.y === gameState.player.y
    );
}

export function getNpcInFront() {
    let targetX = gameState.player.x;
    let targetY = gameState.player.y;

    if (gameState.player.facing === "up") {
        targetY--;
    } else if (gameState.player.facing === "down") {
        targetY++;
    } else if (gameState.player.facing === "left") {
        targetX--;
    } else if (gameState.player.facing === "right") {
        targetX++;
    }

    const mapData = MAPS[gameState.currentMap];
    return mapData.npcs.find(
        (npc) => npc.x === targetX && npc.y === targetY
    );
}