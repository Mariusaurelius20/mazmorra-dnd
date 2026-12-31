import { gameState } from "./state.js";
import { MAPS } from "../data/maps.js";

export function getPortalAtPlayer() {
    const mapData = MAPS[gameState.currentMap];
    return mapData.portals.find(
        (p) => p.x === gameState.player.x && p.y === gameState.player.y
    );
}