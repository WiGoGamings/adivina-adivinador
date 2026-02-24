export function startGame() {
  let secreto = Math.floor(Math.random() * 100) + 1;
  let intentos = 0;

  const msg = document.querySelector("#msg");
  const input = document.querySelector("#num");
  const btn = document.querySelector("#btn");

  btn.addEventListener("click", () => {
    const valor = Number(input.value);
    intentos++;

    if (valor === secreto) {
      msg.textContent = "Correcto Lo lograste en " + intentos + " intentos.";
    } else if (valor < secreto) {
      msg.textContent = "Muy bajo!";
    } else {
      msg.textContent = "Muy alto!";
    }

    input.value = "";
  });
}
