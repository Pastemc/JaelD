/* ---------- Elementos ---------- */
const envelope = document.getElementById("envelope");
const btnOpen = document.getElementById("btnOpen");
const btnReset = document.getElementById("btnReset");
const btnNext = document.getElementById("btnNext");
const nextRow = document.getElementById("nextRow");
const heartsBox = document.getElementById("hearts");
const sparklesBox = document.getElementById("sparkles");
const typed = document.getElementById("typed");
const signature = document.getElementById("signature");

const pagina2 = document.getElementById("pagina2");
const panel = document.getElementById("panel");
const petalosBox = document.getElementById("petalos");
const btnRegalo = document.getElementById("btnRegalo");
const btnVolverRegalo = document.getElementById("btnVolverRegalo");
const btnVolverCarta = document.getElementById("btnVolverCarta");

const mensaje = typed.dataset.text;
const iconosCarta = ["❤️", "💗", "💖", "🌸", "💕"];
const iconosFlores = ["🌼", "💛", "🌻", "🌼", "✨"];

let heartTimer = null;
let sparkleTimer = null;
let typeTimer = null;
let startTimer = null;
let petalTimer = null;

/* ---------- Corona: el lado derecho es el espejo del izquierdo ---------- */
(function () {
  const lado = document.getElementById("lado");
  const espejo = lado.cloneNode(true);
  espejo.removeAttribute("id");
  espejo.setAttribute("transform", "translate(400 0) scale(-1 1)");
  lado.after(espejo);
})();

/* ---------- Caída de corazones / pétalos ---------- */
function crearCaida(caja, iconos, tamMin, tamVar) {
  const el = document.createElement("span");
  el.className = "heart-fall";
  el.textContent = iconos[Math.floor(Math.random() * iconos.length)];
  el.style.left = Math.random() * 100 + "vw";
  el.style.fontSize = `calc(${tamMin + Math.random() * tamVar} * var(--u))`;
  el.style.setProperty("--dx", `calc(${Math.random() * 160 - 80} * var(--u))`);
  el.style.setProperty("--rot", (Math.random() * 120 - 60) + "deg");
  const duracion = 4 + Math.random() * 4;
  el.style.animationDuration = duracion + "s";
  caja.appendChild(el);
  setTimeout(() => el.remove(), duracion * 1000 + 100);
}

const crearCorazon = () => crearCaida(heartsBox, iconosCarta, 18, 40);
const crearPetalo = () => crearCaida(petalosBox, iconosFlores, 16, 30);

/* ---------- Destellos alrededor de la carta ---------- */
function crearDestello() {
  const s = document.createElement("span");
  s.className = "sparkle";
  s.textContent = Math.random() > 0.5 ? "✨" : "💫";
  s.style.left = `calc(${Math.random() * 420 - 210} * var(--u))`;
  s.style.top = `calc(${Math.random() * 330 + 20} * var(--u))`;
  s.style.fontSize = `calc(${14 + Math.random() * 16} * var(--u))`;
  sparklesBox.appendChild(s);
  setTimeout(() => s.remove(), 1700);
}

/* ---------- Texto que se escribe solo ---------- */
function escribirMensaje() {
  let i = 0;
  typed.classList.add("writing");
  typeTimer = setInterval(() => {
    typed.textContent = mensaje.slice(0, ++i);
    if (i >= mensaje.length) {
      clearInterval(typeTimer);
      typed.classList.remove("writing");
      signature.classList.add("show");
      nextRow.classList.add("show"); // aparece SIGUIENTE
    }
  }, 55);
}

/* ---------- Detener animaciones de la página 1 ---------- */
function detenerPagina1() {
  clearInterval(heartTimer);
  clearInterval(sparkleTimer);
  clearInterval(typeTimer);
  clearTimeout(startTimer);
  heartTimer = sparkleTimer = typeTimer = startTimer = null;
  heartsBox.innerHTML = "";
  sparklesBox.innerHTML = "";
}

/* ---------- Abrir / Reset ---------- */
function abrir() {
  if (envelope.classList.contains("open")) return;
  envelope.classList.add("open");
  document.body.classList.add("opened");

  heartTimer = setInterval(crearCorazon, 350);
  sparkleTimer = setInterval(crearDestello, 450);
  startTimer = setTimeout(escribirMensaje, 1500);
}

function reset() {
  detenerPagina1();
  envelope.classList.remove("open");
  document.body.classList.remove("opened");
  typed.textContent = "";
  typed.classList.remove("writing");
  signature.classList.remove("show");
  nextRow.classList.remove("show");
}

/* ---------- Página 2 ---------- */
function irASiguiente() {
  detenerPagina1();
  document.body.classList.add("page2");
  pagina2.classList.add("show");
  clearInterval(petalTimer);
  petalTimer = setInterval(crearPetalo, 600);
}

function volverALaCarta() {
  pagina2.classList.remove("show");
  document.body.classList.remove("page2");
  panel.classList.remove("regalo-abierto");
  clearInterval(petalTimer);
  petalTimer = null;
  petalosBox.innerHTML = "";
  reset();
}

function verRegalo() {
  panel.classList.add("regalo-abierto");
  // lluvia extra de pétalos
  for (let i = 0; i < 25; i++) setTimeout(crearPetalo, i * 90);
}

function volverDelRegalo() {
  panel.classList.remove("regalo-abierto");
}

/* ---------- Eventos ---------- */
btnOpen.addEventListener("click", abrir);
btnReset.addEventListener("click", reset);
btnNext.addEventListener("click", irASiguiente);
btnRegalo.addEventListener("click", verRegalo);
btnVolverRegalo.addEventListener("click", volverDelRegalo);
btnVolverCarta.addEventListener("click", volverALaCarta);