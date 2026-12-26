
/* =====================================================
   ILUSIONA STUDIO
   MIDNIGHT ROYALE — SOFÍA XV
   EXPERIENCIA DIGITAL · COMPACT EDITION
===================================================== */


/* =====================================================
   01. CONFIGURACIÓN PERSONALIZABLE
===================================================== */

const CONFIG = {

  nombre: "Sofía",
  edad: 15,

  fecha: {
    dia: 15,
    mes: 3,
    anio: 2027,
    hora: 16,
    minuto: 0
  },

  ceremonia: {
    lugar: "Iglesia principal",
    direccion: "Celendín, Cajamarca",
    hora: "04:00 PM",
    mapa: "https://www.google.com/maps"
  },

  recepcion: {
    lugar: "Salón de eventos",
    direccion: "Celendín, Cajamarca",
    hora: "07:00 PM",
    mapa: "https://www.google.com/maps"
  },

  whatsapp: {
    numero: "51999999999",
    mensaje: "¡Hola! Confirmo mi asistencia a la celebración de los XV años de Sofía. ¡Muchas gracias por la invitación!"
  },

  musica: {
    activada: true
  }

};


/* =====================================================
   02. VARIABLES
===================================================== */

let introScreen;
let openInvitation;
let mainContent;

let music;
let musicButton;

let countdownInterval = null;
let animationObserver = null;

let invitationOpened = false;
let animationsStarted = false;


/* =====================================================
   03. INICIALIZACIÓN
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

  introScreen = document.getElementById("introScreen");
  openInvitation = document.getElementById("openInvitation");
  mainContent = document.getElementById("mainContent");

  music = document.getElementById("backgroundMusic");
  musicButton = document.getElementById("musicButton");

  document.body.classList.add("locked");

  configurarDatos();
  configurarCuentaRegresiva();
  configurarApertura();
  configurarWhatsApp();
  configurarMusica();
  configurarEstrellas();
  configurarAnimacionContador();
  configurarBotonArriba();

  configurarMensajeFinal();
  configurarAnimacionVestimenta();

});


/* =====================================================
   04. FECHA DEL EVENTO
===================================================== */

function obtenerFechaEvento() {

  return new Date(
    CONFIG.fecha.anio,
    CONFIG.fecha.mes,
    CONFIG.fecha.dia,
    CONFIG.fecha.hora,
    CONFIG.fecha.minuto,
    0
  );

}


function obtenerFechaTexto() {

  const fecha = obtenerFechaEvento();

  const dia = String(fecha.getDate()).padStart(2, "0");

  const mes = fecha.toLocaleDateString("es-PE", {
    month: "long"
  }).toUpperCase();

  const anio = fecha.getFullYear();

  return `${dia} · ${mes} · ${anio}`;

}


/* =====================================================
   05. CONFIGURACIÓN DE DATOS
===================================================== */

function configurarDatos() {

  const nombre = CONFIG.nombre.trim();

  document.title = `${nombre} XV | Midnight Royale`;

  const introTitle = document.getElementById("introTitle");

  if (introTitle) {
    introTitle.innerHTML =
      `${nombre.toUpperCase()} <span>XV</span>`;
  }

  actualizarTexto("introDate", obtenerFechaTexto());

  const heroName = document.querySelector(".hero-name");

  if (heroName) {
    heroName.textContent = nombre.toUpperCase();
  }

  actualizarTexto("heroDate", obtenerFechaTexto());

  actualizarTexto(
    "countdownDay",
    String(CONFIG.fecha.dia).padStart(2, "0")
  );

  const fecha = obtenerFechaEvento();

  actualizarTexto(
    "countdownMonth",
    fecha.toLocaleDateString("es-PE", {
      month: "long"
    }).toUpperCase()
  );

  const horaTexto = formatearHora(
    CONFIG.fecha.hora,
    CONFIG.fecha.minuto
  );

  actualizarTexto(
    "countdownYear",
    `${CONFIG.fecha.anio} · ${horaTexto}`
  );

  actualizarTexto("ceremonyPlace", CONFIG.ceremonia.lugar);
  actualizarTexto("ceremonyAddress", CONFIG.ceremonia.direccion);
  actualizarTexto("ceremonyTime", CONFIG.ceremonia.hora);
  actualizarEnlace("ceremonyMap", CONFIG.ceremonia.mapa);

  actualizarTexto("receptionPlace", CONFIG.recepcion.lugar);
  actualizarTexto("receptionAddress", CONFIG.recepcion.direccion);
  actualizarTexto("receptionTime", CONFIG.recepcion.hora);
  actualizarEnlace("receptionMap", CONFIG.recepcion.mapa);

  CONFIG.whatsapp.mensaje =
    `¡Hola! Confirmo mi asistencia a la celebración de los XV años de ${nombre}. ¡Muchas gracias por la invitación!`;

}


function formatearHora(hora, minuto) {

  const periodo = hora >= 12 ? "PM" : "AM";

  let hora12 = hora % 12;

  if (hora12 === 0) {
    hora12 = 12;
  }

  return `${String(hora12).padStart(2, "0")}:${String(minuto).padStart(2, "0")} ${periodo}`;

}


function actualizarTexto(id, texto) {

  const elemento = document.getElementById(id);

  if (elemento) {
    elemento.textContent = texto;
  }

}


function actualizarEnlace(id, url) {

  const elemento = document.getElementById(id);

  if (!elemento || !url) return;

  elemento.href = url;
  elemento.target = "_blank";
  elemento.rel = "noopener noreferrer";

}


/* =====================================================
   06. APERTURA DE LA INVITACIÓN
===================================================== */

function configurarApertura() {

  if (!openInvitation || !introScreen || !mainContent) {

    console.error(
      "No se encontraron los elementos de apertura."
    );

    return;
  }

  openInvitation.addEventListener(
    "click",
    abrirInvitacion
  );

}


function abrirInvitacion() {

  if (invitationOpened) return;

  invitationOpened = true;

  openInvitation.disabled = true;

  iniciarMusicaDeBienvenida();

  mainContent.classList.add("visible");

  introScreen.classList.add("hide");

  document.body.classList.remove("locked");

  window.scrollTo({
    top: 0,
    behavior: "instant"
  });

  requestAnimationFrame(() => {

    requestAnimationFrame(() => {

      iniciarAnimaciones();

    });

  });

}


function iniciarMusicaDeBienvenida() {

  if (!CONFIG.musica.activada || !music) return;

  music.play()
    .then(() => {

      actualizarBotonMusica(true);

    })
    .catch(() => {

      actualizarBotonMusica(false);

    });

}


/* =====================================================
   07. CUENTA REGRESIVA
===================================================== */

function configurarCuentaRegresiva() {

  const fechaEvento = obtenerFechaEvento();

  const titulo = document.querySelector(
    ".countdown-inner h2"
  );

  function actualizarCuenta() {

    const ahora = new Date();

    const diferencia =
      fechaEvento.getTime() - ahora.getTime();

    if (diferencia <= 0) {

      actualizarTexto("days", "000");
      actualizarTexto("hours", "00");
      actualizarTexto("minutes", "00");
      actualizarTexto("seconds", "00");

      if (titulo) {
        titulo.innerHTML =
          "¡La noche ha <em>llegado!</em>";
      }

      clearInterval(countdownInterval);

      return;
    }

    const dias = Math.floor(
      diferencia / (1000 * 60 * 60 * 24)
    );

    const horas = Math.floor(
      (diferencia / (1000 * 60 * 60)) % 24
    );

    const minutos = Math.floor(
      (diferencia / (1000 * 60)) % 60
    );

    const segundos = Math.floor(
      (diferencia / 1000) % 60
    );

    actualizarTexto(
      "days",
      String(dias).padStart(3, "0")
    );

    actualizarTexto(
      "hours",
      String(horas).padStart(2, "0")
    );

    actualizarTexto(
      "minutes",
      String(minutos).padStart(2, "0")
    );

    actualizarTexto(
      "seconds",
      String(segundos).padStart(2, "0")
    );

  }

  actualizarCuenta();

  countdownInterval = setInterval(
    actualizarCuenta,
    1000
  );

}


/* =====================================================
   08. ANIMACIONES GENERALES
===================================================== */

function iniciarAnimaciones() {

  if (animationsStarted) return;

  animationsStarted = true;

  const elementos = document.querySelectorAll(

    ".hero-center, " +
    ".countdown-inner, " +
    ".night-heading, " +
    ".event-panel, " +
    ".night-note, " +
    ".dress-image, " +
    ".dress-content, " +
    ".rsvp-content, " +
    ".footer"

  );

  if (!elementos.length) return;

  if (!("IntersectionObserver" in window)) {

    elementos.forEach(elemento => {
      elemento.classList.add("reveal", "active");
    });

    return;

  }

  animationObserver = new IntersectionObserver(

    (entries) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("active");

          animationObserver.unobserve(
            entry.target
          );

        }

      });

    },

    {
      threshold: 0.08,
      rootMargin: "0px 0px -35px 0px"
    }

  );

  elementos.forEach(elemento => {

    elemento.classList.add("reveal");

    const posicion =
      elemento.getBoundingClientRect();

    if (posicion.top < window.innerHeight * 0.92) {

      elemento.classList.add("active");

    } else {

      animationObserver.observe(elemento);

    }

  });

}


/* =====================================================
   09. ANIMACIÓN EDITORIAL DEL DRESS CODE
   LETRAS QUE APARECEN Y RETROCEDEN CON EL SCROLL
===================================================== */

function configurarAnimacionVestimenta() {

  const titulo = document.querySelector(
    ".dress-content h2"
  );

  if (!titulo) return;

  const reducirMovimiento = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reducirMovimiento) return;

  if (titulo.dataset.lettersReady === "true") return;

  titulo.dataset.lettersReady = "true";

  // Recoger los nodos de texto sin eliminar el HTML
  // existente, incluyendo el elemento <em>.
  const walker = document.createTreeWalker(
    titulo,
    NodeFilter.SHOW_TEXT
  );

  const nodos = [];

  while (walker.nextNode()) {
    nodos.push(walker.currentNode);
  }

  nodos.forEach(nodo => {

    const fragmento = document.createDocumentFragment();

    Array.from(nodo.textContent).forEach(caracter => {

      if (/\s/.test(caracter)) {

        fragmento.appendChild(
          document.createTextNode(caracter)
        );

        return;
      }

      const letra = document.createElement("span");

      letra.className = "dress-letter";
      letra.textContent = caracter;

      fragmento.appendChild(letra);

    });

    nodo.parentNode.replaceChild(fragmento, nodo);

  });

  const letras = titulo.querySelectorAll(".dress-letter");

  if (!letras.length) return;

  let framePendiente = false;

  function limitar(valor, minimo, maximo) {
    return Math.min(Math.max(valor, minimo), maximo);
  }

  function actualizarLetras() {

    framePendiente = false;

    const rect = titulo.getBoundingClientRect();

    const inicio = window.innerHeight * 0.94;
    const final = window.innerHeight * 0.20;

    const progreso = limitar(
      (inicio - rect.top) / (inicio - final),
      0,
      1
    );

    letras.forEach((letra, indice) => {

      // Cada letra tiene un pequeño retraso progresivo.
      const retraso = indice * 0.0035;

      const progresoLetra = limitar(
        (progreso - retraso) / 0.65,
        0,
        1
      );

      const desplazamiento =
        (1 - progresoLetra) * 25;

      letra.style.opacity = progresoLetra;

      letra.style.transform =
        `translate3d(0, ${desplazamiento}px, 0)`;

    });

  }

  function solicitarActualizacion() {

    if (framePendiente) return;

    framePendiente = true;

    requestAnimationFrame(actualizarLetras);

  }

  // Estado inicial.
  actualizarLetras();

  // La misma función sirve al bajar y al subir.
  window.addEventListener(
    "scroll",
    solicitarActualizacion,
    { passive: true }
  );

  window.addEventListener(
    "resize",
    solicitarActualizacion,
    { passive: true }
  );

}


/* =====================================================
   10. CONFIRMACIÓN POR WHATSAPP
===================================================== */

function configurarWhatsApp() {

  const confirmButton =
    document.getElementById("confirmButton");

  if (!confirmButton) return;

  confirmButton.addEventListener("click", () => {

    const numero = CONFIG.whatsapp.numero.replace(
      /\D/g,
      ""
    );

    if (
      !numero ||
      numero === "51999999999"
    ) {

      alert(
        "Configura el número de WhatsApp en app.js antes de publicar la invitación."
      );

      return;

    }

    const mensaje = encodeURIComponent(
      CONFIG.whatsapp.mensaje
    );

    const url =
      `https://wa.me/${numero}?text=${mensaje}`;

    window.open(
      url,
      "_blank",
      "noopener,noreferrer"
    );

  });

}


/* =====================================================
   11. MÚSICA
===================================================== */

function configurarMusica() {

  if (!music || !musicButton) return;

  if (!CONFIG.musica.activada) {

    musicButton.style.display = "none";

    return;

  }

  musicButton.addEventListener(
    "click",
    async () => {

      if (music.paused) {

        try {

          await music.play();

          actualizarBotonMusica(true);

        } catch (error) {

          actualizarBotonMusica(false);

          alert(
            "No se pudo reproducir la música. Verifica el archivo MP3."
          );

        }

      } else {

        music.pause();

        actualizarBotonMusica(false);

      }

    }
  );

  music.addEventListener("play", () => {
    actualizarBotonMusica(true);
  });

  music.addEventListener("pause", () => {
    actualizarBotonMusica(false);
  });

}


function actualizarBotonMusica(sonando) {

  if (!musicButton) return;

  const icono = musicButton.querySelector("i");

  if (!icono) return;

  if (sonando) {

    icono.className = "fa-solid fa-pause";

    musicButton.classList.add("playing");

    musicButton.setAttribute(
      "aria-label",
      "Pausar música"
    );

  } else {

    icono.className = "fa-solid fa-play";

    musicButton.classList.remove("playing");

    musicButton.setAttribute(
      "aria-label",
      "Reproducir música"
    );

  }

}


/* =====================================================
   12. ESTRELLAS CHAMPAGNE
   LAPTOP + CELULAR
===================================================== */

function configurarEstrellas() {

  let ultimoDestello = 0;

  function crearEstrella(x, y) {

    const estrella =
      document.createElement("span");

    estrella.className = "cursor-spark";

    const tamanos = [10, 13, 16, 19, 22];

    const tamano = tamanos[
      Math.floor(Math.random() * tamanos.length)
    ];

    estrella.style.left = `${x}px`;
    estrella.style.top = `${y}px`;

    estrella.style.setProperty(
      "--spark-size",
      `${tamano}px`
    );

    estrella.style.setProperty(
      "--spark-x",
      `${(Math.random() - 0.5) * 65}px`
    );

    estrella.style.setProperty(
      "--spark-y",
      `${(Math.random() - 0.5) * 65}px`
    );

    document.body.appendChild(estrella);

    setTimeout(() => {
      estrella.remove();
    }, 1200);

  }


  function generarEstrellas(x, y, cantidad = 3) {

    const ahora = Date.now();

    if (ahora - ultimoDestello < 35) return;

    ultimoDestello = ahora;

    for (let i = 0; i < cantidad; i++) {

      crearEstrella(
        x + (Math.random() - 0.5) * 22,
        y + (Math.random() - 0.5) * 22
      );

    }

  }


  document.addEventListener("mousemove", (e) => {

    generarEstrellas(
      e.clientX,
      e.clientY,
      3
    );

  });


  document.addEventListener(
    "touchstart",
    (e) => {

      const toque = e.touches[0];

      if (!toque) return;

      generarEstrellas(
        toque.clientX,
        toque.clientY,
        4
      );

    },
    {
      passive: true,
      capture: true
    }
  );


  document.addEventListener(
    "touchmove",
    (e) => {

      const toque = e.touches[0];

      if (!toque) return;

      generarEstrellas(
        toque.clientX,
        toque.clientY,
        3
      );

    },
    {
      passive: true,
      capture: true
    }
  );

}


/* =====================================================
   13. ANIMACIÓN DE LOS NÚMEROS DEL CONTADOR
===================================================== */

function configurarAnimacionContador() {

  const reducirMovimiento = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reducirMovimiento) return;

  const numeros = [
    document.getElementById("days"),
    document.getElementById("hours"),
    document.getElementById("minutes"),
    document.getElementById("seconds")
  ].filter(Boolean);

  numeros.forEach(elemento => {

    let valorAnterior =
      elemento.textContent.trim();

    const observador = new MutationObserver(() => {

      const valorActual =
        elemento.textContent.trim();

      if (valorActual === valorAnterior) return;

      valorAnterior = valorActual;

      elemento.classList.remove("number-change");

      void elemento.offsetWidth;

      elemento.classList.add("number-change");

    });

    observador.observe(elemento, {
      childList: true,
      characterData: true,
      subtree: true
    });

  });

}


/* =====================================================
   14. BOTÓN VOLVER ARRIBA
===================================================== */

function configurarBotonArriba() {

  const botonArriba =
    document.createElement("button");

  botonArriba.className = "back-to-top";

  botonArriba.type = "button";

  botonArriba.setAttribute(
    "aria-label",
    "Volver al inicio"
  );

  botonArriba.setAttribute(
    "title",
    "Volver arriba"
  );

  botonArriba.innerHTML =
    '<i class="fa-solid fa-arrow-up"></i>';

  document.body.appendChild(botonArriba);

  window.addEventListener(
    "scroll",
    () => {

      if (window.scrollY > 500) {

        botonArriba.classList.add("visible");

      } else {

        botonArriba.classList.remove("visible");

      }

    },
    {
      passive: true
    }
  );

  botonArriba.addEventListener(
    "click",
    () => {

      const reducirMovimiento =
        window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;

      window.scrollTo({
        top: 0,
        behavior: reducirMovimiento ? "auto" : "smooth"
      });

    }
  );

}


/* =====================================================
   15. MENSAJE FINAL — EFECTO DE ESCRITURA
===================================================== */

function configurarMensajeFinal() {

  const seccion =
    document.getElementById("finalMessage");

  const texto =
    document.getElementById("typingMessage");

  const cursor =
    document.getElementById("typingCursor");

  const firma =
    document.getElementById("messageSignature");

  if (!seccion || !texto || !cursor || !firma) {

    console.warn(
      "No se encontraron todos los elementos del mensaje final."
    );

    return;
  }

  const mensaje =
    "Me hace muchísima ilusión poder compartir esta noche tan especial con ustedes. Gracias por estar aquí, por su cariño y por formar parte de un recuerdo que guardaré para siempre en mi corazón. ¡Espero que disfruten esta noche tanto como yo!";

  let iniciado = false;
  let indice = 0;
  let temporizador = null;

  texto.textContent = "";

  cursor.style.display = "inline-block";

  firma.classList.remove("visible");


  function escribir() {

    if (indice >= mensaje.length) {

      cursor.style.display = "none";

      setTimeout(() => {

        firma.classList.add("visible");

      }, 550);

      return;
    }

    texto.textContent += mensaje.charAt(indice);

    indice++;

    temporizador = setTimeout(escribir, 26);

  }


  function iniciar() {

    if (iniciado) return;

    iniciado = true;

    setTimeout(escribir, 650);

  }


  if ("IntersectionObserver" in window) {

    const observador = new IntersectionObserver(

      (entries) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            iniciar();

            observador.disconnect();

          }

        });

      },

      {
        threshold: 0.05,
        rootMargin: "0px 0px -5% 0px"
      }

    );

    observador.observe(seccion);

  } else {

    iniciar();

  }

}
