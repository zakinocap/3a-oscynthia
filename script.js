const wrapper = document.getElementById("sobreWrapper");
const btnSi = document.getElementById("btnSi");
const btnNo = document.getElementById("btnNo");
const controles = document.getElementById("controles");
const preguntaTexto = document.getElementById("preguntaTexto");
const contenidoPapel = document.getElementById("contenidoPapel");
const cajaDescarga = document.getElementById("cajaDescarga");
const btnConfirmarDescarga = document.getElementById("btnConfirmarDescarga");
const btnCancelarDescarga = document.getElementById("btnCancelarDescarga");

const continuado1 = document.getElementById("continuado1");
const btncontinuar1 = document.getElementById("btncontinuar1");
const btnnocontinuar1 = document.getElementById("btnnocontinuar1");

const cajaNota = document.getElementById("cajaNota");
const cerrarNota = document.getElementById("cerrarNota");

let intentosNo = 0;
let intentosNoSeguir = 0;

function abrirCarta() {
  wrapper.classList.add("abierto");
  if (contenidoPapel) contenidoPapel.classList.remove("oculto");
  if (preguntaTexto) preguntaTexto.classList.add("oculto");
  if (controles) controles.classList.add("oculto");
  if (cajaDescarga) cajaDescarga.classList.remove("oculto");
}

function descargarTextoCarta() {
  const texto = contenidoPapel ? contenidoPapel.innerText.trim() : "";
  const blob = new Blob([texto], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const enlace = document.createElement("a");
  enlace.href = url;
  enlace.download = "carta_3_anos.txt";
  document.body.appendChild(enlace);
  enlace.click();
  document.body.removeChild(enlace);
  URL.revokeObjectURL(url);
}

function mostrarContinuar() {
  if (cajaDescarga) cajaDescarga.classList.add("oculto");
  if (continuado1) continuado1.classList.remove("oculto");
}

function irAGaleria() {
  window.location.href = "galeria/galeria.html";
}

if (wrapper && btnSi && btnNo) {
  btnSi.addEventListener("click", abrirCarta);

  btnNo.addEventListener("mouseenter", () => {
    intentosNo++;
    const x = Math.floor(Math.random() * 140) - 70;
    const y = Math.floor(Math.random() * 80) - 40;
    btnNo.style.transform = `translate(${x}px, ${y}px)`;
    btnNo.textContent = intentosNo === 1 ? "NO" : `tonta x${intentosNo}`;
  });

  btnNo.addEventListener("click", (e) => {
    e.preventDefault();
    abrirCarta();
  });
}

if (btnConfirmarDescarga) {
  btnConfirmarDescarga.addEventListener("click", () => {
    descargarTextoCarta();
    mostrarContinuar();
  });
}

if (btnCancelarDescarga) {
  btnCancelarDescarga.addEventListener("click", () => {
    mostrarContinuar();
  });
}

if (btncontinuar1) {
  btncontinuar1.addEventListener("click", irAGaleria);
}

if (btnnocontinuar1) {
  btnnocontinuar1.addEventListener("mouseenter", () => {
    intentosNoSeguir++;
    const x = Math.floor(Math.random() * 140) - 70;
    const y = Math.floor(Math.random() * 80) - 40;
    btnnocontinuar1.style.transform = `translate(${x}px, ${y}px)`;
    btnnocontinuar1.textContent = intentosNoSeguir === 1 ? "tonta" : ` six${intentosNoSeguir}`;
  });

  btnnocontinuar1.addEventListener("click", irAGaleria);
}

if (cerrarNota && cajaNota) {
  cerrarNota.addEventListener("click", () => {
    cajaNota.classList.add("oculto");
  });
}

// --- Hello Kittys estilo origami cayendo en el fondo ---
function crearHelloKittysCayendo() {
  const contenedor = document.getElementById("fondoKittys");
  if (!contenedor) return;

  const cantidad = 18;

  for (let i = 0; i < cantidad; i++) {
    const kitty = document.createElement("div");
    kitty.classList.add("kitty-cayendo");

    const tamano = Math.floor(Math.random() * 28) + 42; // Entre 42px y 70px
    const left = Math.random() * 96; // Porcentaje horizontal
    const duracion = (Math.random() * 9 + 9).toFixed(2); // Entre 9s y 18s
    const retraso = (Math.random() * -18).toFixed(2);
    const balanceo = (Math.random() * 70 - 35).toFixed(0);
    const rotInicio = (Math.random() * 28 - 14).toFixed(1);
    const opacidad = (Math.random() * 0.25 + 0.65).toFixed(2);

    kitty.style.left = `${left}%`;
    kitty.style.width = `${tamano}px`;
    kitty.style.height = `${tamano * 0.82}px`;
    kitty.style.animationDuration = `${duracion}s`;
    kitty.style.animationDelay = `${retraso}s`;
    kitty.style.setProperty("--balanceo", `${balanceo}px`);
    kitty.style.setProperty("--rot-inicio", `${rotInicio}deg`);
    kitty.style.setProperty("--opacidad", opacidad);

    // Carita geométrica/origami con moño rojo plegado, nariz amarilla y bigotes[cite: 2]
    kitty.innerHTML = `
      <svg viewBox="0 0 140 112" width="100%" height="100%">
        <!-- Cara blanca plegada -->
        <polygon
          points="24,18 38,34 86,34 102,22 108,38 116,54 114,82 96,98 34,98 16,80 16,44"
          fill="#f4f5f7"
          stroke="#d0d4dc"
          stroke-width="2"
        />
        <!-- Dobleces sutiles tipo origami -->
        <line x1="24" y1="18" x2="38" y2="34" stroke="#b8bec9" stroke-width="1.5" />
        <line x1="16" y1="80" x2="34" y2="98" stroke="#c5cbd6" stroke-width="1.5" />
        <line x1="114" y1="82" x2="96" y2="98" stroke="#c5cbd6" stroke-width="1.5" />

        <!-- Ojos ovalados -->
        <ellipse cx="47" cy="64" rx="5.5" ry="9" fill="#1e2229" />
        <ellipse cx="83" cy="64" rx="5.5" ry="9" fill="#1e2229" />

        <!-- Nariz amarilla -->
        <ellipse cx="65" cy="74" rx="7.5" ry="5.5" fill="#e6ee1c" />

        <!-- Bigotes izquierdos -->
        <line x1="6" y1="54" x2="25" y2="59" stroke="#1e2229" stroke-width="3" stroke-linecap="round" />
        <line x1="5" y1="68" x2="24" y2="69" stroke="#1e2229" stroke-width="3" stroke-linecap="round" />
        <line x1="8" y1="82" x2="26" y2="78" stroke="#1e2229" stroke-width="3" stroke-linecap="round" />

        <!-- Bigotes derechos -->
        <line x1="104" y1="60" x2="124" y2="55" stroke="#1e2229" stroke-width="3" stroke-linecap="round" />
        <line x1="105" y1="70" x2="125" y2="69" stroke="#1e2229" stroke-width="3" stroke-linecap="round" />
        <line x1="103" y1="79" x2="122" y2="83" stroke="#1e2229" stroke-width="3" stroke-linecap="round" />

        <!-- Moño rojo plegado estilo origami -->
        <polygon points="74,34 94,14 114,10 106,32" fill="#c62828" />
        <polygon points="94,14 114,10 106,32" fill="#e53935" />
        <polygon points="94,36 122,22 134,38 118,54 96,46" fill="#d32f2f" />
        <polygon points="122,22 134,38 118,54" fill="#9a1c1c" />
        <polygon points="86,32 102,30 103,46 87,46" fill="#b71c1c" />
      </svg>
    `;

    contenedor.appendChild(kitty);
  }
}

crearHelloKittysCayendo();