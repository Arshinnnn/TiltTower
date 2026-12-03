import "./style.css";
import { createGame } from "./game/createGame.js";

const gameContainer = document.querySelector("#app");

if (!(gameContainer instanceof HTMLElement)) {
  throw new Error("Could not find the game container.");
}

createGame(gameContainer).catch((error) => {
  console.error("Failed to initialize TiltTower.", error);
});
