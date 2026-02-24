import "./style.css";
import { startGame } from "./game.js";

document.querySelector("#app").innerHTML = `
  <div class="card">
    <h2>Adivina el Número</h2>
    <p id="msg">Ingresa un número del 1 al 100</p>
    <input id="num" type="number" min="1" max="100" />
    <button id="btn">Jugar</button>
  </div>
`;

startGame();
