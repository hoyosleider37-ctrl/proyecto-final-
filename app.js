const barra = document.getElementById("barra");
const valor = document.getElementById("valor");
const estado = document.getElementById("estado");
const simulador = document.getElementById("simulador");
const canvas = document.getElementById("pulsos");
const ctx = canvas.getContext("2d");
const infoPulso = document.getElementById("infoPulso");

let luz = 0;
let tiempo = 0;
let encendido = false;

function dibujarPulsos() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (!encendido) {
    infoPulso.innerText = "Pulso: Apagado - No hay señal al MOC3021";
    tiempo += 2;
    requestAnimationFrame(dibujarPulsos);
    return;
  }
  ctx.strokeStyle = "#00ff00";
  ctx.lineWidth = 3;
  ctx.beginPath();
  let separacion = 120 - luz;
  if (separacion < 20) separacion = 20;
  for (let x = 0; x < canvas.width; x++) {
    let pos = (x + tiempo) % separacion;
    let y = 75;
    if (pos < 10) y = 20;
    else y = 75;
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  if (luz < 30) infoPulso.innerText = "Pulso: Fuerte - TRIAC prende mucho tiempo";
  else if (luz < 70) infoPulso.innerText = "Pulso: Medio - TRIAC prende medio tiempo";
  else infoPulso.innerText = "Pulso: Suave - TRIAC casi no prende";
  tiempo += 2;
  requestAnimationFrame(dibujarPulsos);
}

function actualizarVista() {
  barra.style.width = luz + "%";
  valor.innerText = luz + " lux";
  if (!encendido) {
    estado.innerText = "⚫ Apagado";
    valor.innerText = "0 lux";
    barra.style.width = "0%";
  } else if (luz < 30) estado.innerText = "🌙 Oscuro";
  else if (luz < 70) estado.innerText = "🌤️ Medio";
  else estado.innerText = "☀️ Mucha Luz";
}

simulador.addEventListener("input", () => {
  if (!encendido) return; // si está apagado, no deja mover
  luz = parseInt(simulador.value);
  actualizarVista();
});

// ESTO ES LO QUE TE FALTABA - LOS BOTONES
function encenderTodo() {
  encendido = true;
  luz = parseInt(simulador.value);
  if (luz === 0) { luz = 50; simulador.value = 50; }
  actualizarVista();
  console.log("SISTEMA ENCENDIDO");
}
function apagarTodo() {
  encendido = false;
  luz = 0;
  simulador.value = 0;
  actualizarVista();
  console.log("SISTEMA APAGADO");
}

// Conectar los botones, sea como sea que se llamen en tu HTML
document.addEventListener("DOMContentLoaded", () => {
  const btns = document.querySelectorAll("button");
  btns.forEach(b => {
    let t = b.innerText.toLowerCase();
    if (t.includes("encender")) b.onclick = encenderTodo;
    if (t.includes("apagar")) b.onclick = apagarTodo;
  });
});

dibujarPulsos();
actualizarVista();