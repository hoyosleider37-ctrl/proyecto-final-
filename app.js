const barra = document.getElementById("barra");
const valor = document.getElementById("valor");
const estado = document.getElementById("estado");
const simulador = document.getElementById("simulador");
const canvas = document.getElementById("pulsos");
const ctx = canvas.getContext("2d");
const infoPulso = document.getElementById("infoPulso");

let luz = 0;
let tiempo = 0;

function dibujarPulsos() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = "#00ff00";
  ctx.lineWidth = 3;
  ctx.beginPath();

  // Mientras más luz, más separados los pulsos
  let separacion = 120 - luz; 
  if (separacion < 20) separacion = 20;

  for (let x = 0; x < canvas.width; x++) {
    let pos = (x + tiempo) % separacion;
    let y = 75;
    if (pos < 10) y = 20; // pulso alto
    else y = 75; // pulso bajo
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Texto de los pulsos
  if (luz < 30) infoPulso.innerText = "Pulso: Fuerte - TRIAC prende mucho tiempo";
  else if (luz < 70) infoPulso.innerText = "Pulso: Medio - TRIAC prende medio tiempo";
  else infoPulso.innerText = "Pulso: Suave - TRIAC casi no prende";

  tiempo += 2;
  requestAnimationFrame(dibujarPulsos);
}

simulador.addEventListener("input", () => {
  luz = parseInt(simulador.value);
  barra.style.width = luz + "%";
  valor.innerText = luz + " lux";
  if (luz < 30) estado.innerText = "🌙 Oscuro";
  else if (luz < 70) estado.innerText = "🌤️ Medio";
  else estado.innerText = "☀️ Mucha Luz";
});

dibujarPulsos();