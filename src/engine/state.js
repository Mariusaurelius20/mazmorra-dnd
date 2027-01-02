import { MAPS } from "../data/maps.js";

export const gameState = {
  phase: "EXPLORING",
  currentMap: "pueblo",
  player: {
    x: MAPS.pueblo.spawn.x,
    y: MAPS.pueblo.spawn.y,
    facing: "down", 
  },
  activeDialog: null,
  dialogIndex: 0,
};