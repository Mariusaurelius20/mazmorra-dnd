import { MAPS } from "../data/maps.js";
import { gameState } from "../engine/state.js";
import { getPortalAtPlayer, getNpcInFront } from "../engine/interaction.js";

const HALF_WIDTH = 8;
const HALF_HEIGHT = 4;
const TOTAL_TILES = 17 * 9;
const tileElements = [];

export function renderMap() {
  const viewport = document.getElementById("map-viewport");
  if (tileElements.length === 0){
    for (let i = 0; i < TOTAL_TILES; i++){
      const tile = document.createElement("div");
      viewport.appendChild(tile);
      tileElements.push(tile);
    }
  }

  const mapData = MAPS[gameState.currentMap];
  const zoneName = document.getElementById("zone-name");
  zoneName.textContent = mapData.name;
  const layout = mapData.layout;

  const startY = gameState.player.y - HALF_HEIGHT;
  const endY = gameState.player.y + HALF_HEIGHT;
  const startX = gameState.player.x - HALF_WIDTH;
  const endX = gameState.player.x + HALF_WIDTH;

  let index = 0;
  for (let y = startY; y <= endY; y++) {
    for (let x = startX; x <= endX; x++) {
      const tile = tileElements[index];
      tile.className = "tile";
      const isPortal = mapData.portals.some((portal) => portal.x === x && portal.y === y);
      const isNpc = mapData.npcs.some((npc) => npc.x === x && npc.y === y);

      if (x === gameState.player.x && y === gameState.player.y) {
        tile.classList.add("tile-player");
        tile.classList.add("facing-" + gameState.player.facing);
      } else if (y < 0 || y >= layout.length || x < 0 || x >= layout[0].length) {
        tile.classList.add("tile-void");
      } else if (layout[y][x] === "#") {
        tile.classList.add("tile-wall");
      } else if (isPortal) {
        tile.classList.add("tile-portal");
      } else if (isNpc) {
        tile.classList.add("tile-npc");
      } else {
        tile.classList.add("tile-floor");
      }

      index++;
    }
  }
  const prompt = document.getElementById("interact-prompt");
  
  if (!gameState.activeDialog && (getPortalAtPlayer() || getNpcInFront())) {
    prompt.classList.remove("hidden");
  } else {
    prompt.classList.add("hidden");
  }

  const dialogBox = document.getElementById("dialog-box");
  const dialogText = document.getElementById("dialog-text");
  const dialogHint = document.getElementById("dialog-hint");
  if (gameState.activeDialog) {
    const currentLine = gameState.activeDialog.lines[gameState.dialogIndex];
    dialogText.textContent = gameState.activeDialog.name + ": " + currentLine;
  
    if (gameState.dialogIndex < gameState.activeDialog.lines.length - 1) {
      dialogHint.textContent = "▼";
    } else {
      dialogHint.textContent = "";
    }

  dialogBox.classList.remove("hidden");
  } else {
    dialogBox.classList.add("hidden");
  }
}