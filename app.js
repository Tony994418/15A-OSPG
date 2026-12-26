
// =====================================================
// ILUSIONA STUDIO
// MIDNIGHT ROYALE — SOFÍA XV
// EXPERIENCIA DIGITAL
// =====================================================


// =====================================================
// 01. CONFIGURACIÓN PERSONALIZABLE
// =====================================================

const CONFIG = {

  nombre: "Sofía",
  edad: 15,

  fecha: {
    dia: 15,
    mes: 3, // 0 enero, 1 febrero, 2 marzo...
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

  regalo: {
    informacion: "Aquí podrás colocar los datos de tu mesa de regalos."
  },

  musica: {
    activada: true
  }

};


// =====================================================
// 02. VARIABLES
// =====================================================

let introScreen;
let openInvitation;
let mainContent;
let music;
let musicButton;

let countdownInterval = null;
let animationObserver = null;

let invitationOpened = false;
let animationsStarted = false;


// =====================================================
// 03. INICIALIZACIÓN
// =====================================================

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
  configurarGaleria();
  configurarRegalos();
  configurarWhatsApp();
  configurarMusica();

});


// =====================================================
// 04. FECHA Y DATOS DEL EVENTO
// =====================================================

function obtenerFechaEvento() {

  return new Date(
    CONFIG.fecha.anio,
    CONFIG.fecha.mes,
    CONFIG.fecha.dia,
    CONFIG.fecha.hora,
    CONFIG.fecha.minuto
  );

}


function configurarDatos() {

  const nombre = CONFIG.nombre;

  document.title = `${nombre} XV | Midnight Royale`;

  const introTitle = document.querySelector(".intro-content h1");

  if (introTitle) {
    introTitle.innerHTML = `${nombre.toUpperCase()} <span>XV</span>`;
  }

  const heroName = document.querySelector(".hero-name");

  if (heroName) {
    heroName.textContent = nombre.toUpperCase();
  }

  const footerTitle = document.querySelector(".footer h2");

  if (footerTitle) {
    footerTitle.innerHTML = `${nombre.toUpperCase()} <em>XV</em>`;
  }

  const signature = document.querySelector(".signature");

  if (signature) {
    signature.textContent = nombre;
  }

  // Fecha visible
  const fecha = obtenerFechaEvento();

  const fechaTexto = fecha.toLocaleDateString("es-PE", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });

  const heroDate = document.getElementById("heroDate");

  if (heroDate) {
    heroDate.textContent = fechaTexto
      .replace(/ de /g, " · ")
      .toUpperCase();
  }

  // Ceremonia
  actualizarTexto("ceremonyPlace", CONFIG.ceremonia.lugar);
  actualizarTexto("ceremonyAddress", CONFIG.ceremonia.direccion);
  actualizarTexto("ceremonyTime", CONFIG.ceremonia.hora);
  actualizarEnlace("ceremonyMap", CONFIG.ceremonia.mapa);

  // Recepción
  actualizarTexto("receptionPlace", CONFIG.recepcion.lugar);
  actualizarTexto("receptionAddress", CONFIG.recepcion.direccion);
  actualizarTexto("receptionTime", CONFIG.recepcion.hora);
  actualizarEnlace("receptionMap", CONFIG.recepcion.mapa);

  // Regalos
  actualizarTexto("giftInfo", CONFIG.regalo.informacion);

}


function actualizarTexto(id, texto) {

  const elemento = document.getElementById(id);

  if (elemento) {
    elemento.textContent = texto;
  }

}


function actualizarEnlace(id, url) {

  const elemento = document.getElementById(id);

  if (elemento && url) {
    elemento.href = url;
  }

}


// =====================================================
// 05. APERTURA DE LA EXPERIENCIA
// =====================================================

function configurarApertura() {

  if (!openInvitation || !introScreen || !mainContent) {
    console.error("No se encontraron los elementos de apertura.");
    return;
  }

  openInvitation.addEventListener("click", abrirInvitacion);

}


function abrirInvitacion() {

  if (invitationOpened) return;

  invitationOpened = true;

  openInvitation.disabled = true;

  // Iniciar música sin retrasar la experiencia
  iniciarMusicaDeBienvenida();

  // Mostrar el contenido
  mainContent.classList.add("visible");

  // Salida de la portada
  introScreen.classList.add("hide");

  // Habilitar desplazamiento
  document.body.classList.remove("locked");

  window.scrollTo(0, 0);

  // Preparar animaciones después de mostrar el contenido
  requestAnimationFrame(() => {

    requestAnimationFrame(() => {

      iniciarAnimaciones();

    });

  });

}


function iniciarMusicaDeBienvenida() {

  if (!CONFIG.musica.activada || !music) return;

  try {

    const promesa = music.play();

    if (promesa && typeof promesa.then === "function") {

      promesa
        .then(() => actualizarBotonMusica(true))
        .catch(() => actualizarBotonMusica(false));

    }

  } catch (error) {

    actualizarBotonMusica(false);

  }

}


// =====================================================
// 06. CUENTA REGRESIVA
// =====================================================

function configurarCuentaRegresiva() {

  const fechaEvento = obtenerFechaEvento();

  const titulo = document.querySelector(".countdown-inner h2");

  function actualizarCuenta() {

    const ahora = new Date();

    const diferencia = fechaEvento.getTime() - ahora.getTime();

    if (diferencia <= 0) {

      actualizarTexto("days", "000");
      actualizarTexto("hours", "00");
      actualizarTexto("minutes", "00");
      actualizarTexto("seconds", "00");

      if (titulo) {
        titulo.innerHTML = "¡La noche ha <em>llegado!</em>";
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

    actualizarTexto("days", String(dias).padStart(3, "0"));
    actualizarTexto("hours", String(horas).padStart(2, "0"));
    actualizarTexto("minutes", String(minutos).padStart(2, "0"));
    actualizarTexto("seconds", String(segundos).padStart(2, "0"));

  }

  actualizarCuenta();

  countdownInterval = setInterval(actualizarCuenta, 1000);

}


// =====================================================
// 07. ANIMACIONES EDITORIALES
// =====================================================

function iniciarAnimaciones() {

  if (animationsStarted) return;

  animationsStarted = true;

  const elementos = document.querySelectorAll(

    ".manifesto-number, .manifesto-copy, " +
    ".countdown-inner, .night-heading, .event-panel, " +
    ".night-note, .gallery-heading, .gallery-item, " +
    ".gallery-quote, .dress-image, .dress-content, " +
    ".gift-content, .rsvp-content"

  );

  if (!elementos.length) return;

  // Compatibilidad con navegadores sin IntersectionObserver
  if (!("IntersectionObserver" in window)) {

    elementos.forEach(elemento => {
      elemento.classList.add("reveal", "active");
    });

    return;

  }

  animationObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("active");

        animationObserver.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.08,
    rootMargin: "0px 0px -35px 0px"
  });


  elementos.forEach((elemento, index) => {

    elemento.classList.add("reveal");

    // Activación inmediata de los elementos que ya están visibles
    const posicion = elemento.getBoundingClientRect();

    if (posicion.top < window.innerHeight * 0.92) {

      elemento.classList.add("active");

    } else {

      animationObserver.observe(elemento);

    }

  });

}


// =====================================================
// 08. GALERÍA INMERSIVA
// =====================================================

function configurarGaleria() {

  const galleryItems = document.querySelectorAll(".gallery-item");

  const lightbox = document.getElementById("lightbox");

  const lightboxImage = document.getElementById("lightboxImage");

  const lightboxClose = document.getElementById("lightboxClose");

  if (!lightbox || !lightboxImage) return;


  galleryItems.forEach(item => {

    item.addEventListener("click", () => {

      const image = item.dataset.image;

      if (!image) return;

      lightboxImage.src = image;

      lightbox.classList.add("active");

      document.body.classList.add("locked");

    });

  });


  function cerrarGaleria() {

    if (!lightbox.classList.contains("active")) return;

    lightbox.classList.remove("active");

    document.body.classList.remove("locked");

    setTimeout(() => {

      if (!lightbox.classList.contains("active")) {
        lightboxImage.src = "";
      }

    }, 450);

  }


  if (lightboxClose) {
    lightboxClose.addEventListener("click", cerrarGaleria);
  }


  lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {
      cerrarGaleria();
    }

  });


  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
      cerrarGaleria();
    }

  });

}


// =====================================================
// 09. DETALLES DE REGALOS
// =====================================================

function configurarRegalos() {

  const giftButton = document.getElementById("giftButton");

  const giftDetails = document.getElementById("giftDetails");

  if (!giftButton || !giftDetails) return;

  giftButton.addEventListener("click", () => {

    const abierto = giftDetails.classList.toggle("show");

    if (abierto) {

      giftButton.innerHTML =
        '<span>CERRAR DETALLES</span><i class="fa-solid fa-arrow-up"></i>';

    } else {

      giftButton.innerHTML =
        '<span>DESCUBRIR DETALLES</span><i class="fa-solid fa-arrow-down"></i>';

    }

  });

}


// =====================================================
// 10. CONFIRMACIÓN POR WHATSAPP
// =====================================================

function configurarWhatsApp() {

  const confirmButton = document.getElementById("confirmButton");

  if (!confirmButton) return;

  confirmButton.addEventListener("click", () => {

    const numero = CONFIG.whatsapp.numero.replace(/\D/g, "");

    if (!numero || numero === "51999999999") {

      alert(
        "Configura el número de WhatsApp en app.js antes de publicar la invitación."
      );

      return;

    }

    const mensaje = encodeURIComponent(CONFIG.whatsapp.mensaje);

    const url = `https://wa.me/${numero}?text=${mensaje}`;

    window.open(url, "_blank", "noopener,noreferrer");

  });

}


// =====================================================
// 11. MÚSICA
// =====================================================

function configurarMusica() {

  if (!music || !musicButton) return;

  if (!CONFIG.musica.activada) {

    musicButton.style.display = "none";

    return;

  }


  musicButton.addEventListener("click", async () => {

    if (music.paused) {

      try {

        await music.play();

        actualizarBotonMusica(true);

      } catch (error) {

        actualizarBotonMusica(false);

        alert("No se pudo reproducir la música. Verifica el archivo MP3.");

      }

    } else {

      music.pause();

      actualizarBotonMusica(false);

    }

  });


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

    musicButton.setAttribute("aria-label", "Pausar música");

  } else {

    icono.className = "fa-solid fa-play";

    musicButton.classList.remove("playing");

    musicButton.setAttribute("aria-label", "Reproducir música");

  }

}

/* ==========================================
   ILUSIONA STUDIO
   DETALLES FINALES — MIDNIGHT ROYALE
========================================== */

(() => {
  const iniciarDetallesFinales = () => {

    const mainContent = document.getElementById("mainContent");
    if (!mainContent) return;

    const reducirMovimiento = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;


    /* ======================================
       1. DESTELLOS CHAMPAGNE
    ====================================== */
/* ======================================
   1. ESTELA DE ESTRELLAS CHAMPAGNE
====================================== */

const dispositivoConCursor = window.matchMedia(
  "(hover: hover) and (pointer: fine)"
).matches;

if (dispositivoConCursor && !reducirMovimiento) {

  let ultimoDestello = 0;

  const crearEstrella = (x, y) => {

    const estrella = document.createElement("span");

    estrella.className = "cursor-spark";

    // Diferentes tamaños para dar profundidad.
    const tamanos = [7, 10, 13, 16, 19];

    const tamano = tamanos[
      Math.floor(Math.random() * tamanos.length)
    ];

    // Dispersión suave alrededor del cursor.
    const desplazamientoX = (Math.random() - 0.5) * 55;
    const desplazamientoY = (Math.random() - 0.5) * 55;

    estrella.style.left = `${x}px`;
    estrella.style.top = `${y}px`;

    estrella.style.setProperty(
      "--spark-size",
      `${tamano}px`
    );

    estrella.style.setProperty(
      "--spark-x",
      `${desplazamientoX}px`
    );

    estrella.style.setProperty(
      "--spark-y",
      `${desplazamientoY}px`
    );

    document.body.appendChild(estrella);

    setTimeout(() => {
      estrella.remove();
    }, 1200);
  };


  document.addEventListener("mousemove", (e) => {

    if (mainContent.offsetParent === null) return;

    const ahora = Date.now();

    // Mayor frecuencia de aparición.
    if (ahora - ultimoDestello < 45) return;

    ultimoDestello = ahora;

    // Dos o tres estrellas por movimiento.
    const cantidad = Math.random() > 0.45 ? 3 : 2;

    for (let i = 0; i < cantidad; i++) {
      crearEstrella(
        e.clientX + (Math.random() - 0.5) * 18,
        e.clientY + (Math.random() - 0.5) * 18
      );
    }

  });

}


    /* ======================================
       2. PROFUNDIDAD DEL NÚMERO 15
    ====================================== */

    const numero15 = document.querySelector(
      ".manifesto-number span"
    );

    if (numero15 && !reducirMovimiento) {
      let desplazamientoPendiente = false;

      window.addEventListener("scroll", () => {
        if (desplazamientoPendiente) return;

        desplazamientoPendiente = true;

        requestAnimationFrame(() => {
          const seccion = numero15.closest(".manifesto-section");

          if (seccion) {
            const rect = seccion.getBoundingClientRect();
            const centroPantalla = window.innerHeight / 2;
            const distancia = rect.top + rect.height / 2 - centroPantalla;

            const movimiento = Math.max(
              -14,
              Math.min(14, distancia * -0.025)
            );

            numero15.style.transform =
              `translate3d(0, ${movimiento}px, 0)`;
          }

          desplazamientoPendiente = false;
        });

      }, { passive: true });
    }


    /* ======================================
       3. TRANSICIONES DECORATIVAS
       Se aplican mediante CSS.
    ====================================== */

    // No requiere JavaScript adicional.


    /* ======================================
       4. ANIMACIÓN DEL CONTADOR
    ====================================== */

    if (!reducirMovimiento) {
      const numerosContador = [
        document.getElementById("days"),
        document.getElementById("hours"),
        document.getElementById("minutes"),
        document.getElementById("seconds")
      ].filter(Boolean);

      numerosContador.forEach((elemento) => {

        let valorAnterior = elemento.textContent.trim();

        const observador = new MutationObserver(() => {
          const valorActual = elemento.textContent.trim();

          if (valorActual !== valorAnterior) {
            valorAnterior = valorActual;

            elemento.classList.remove("number-change");

            // Reinicia la animación sin modificar el valor.
            void elemento.offsetWidth;

            elemento.classList.add("number-change");
          }
        });

        observador.observe(elemento, {
          childList: true,
          characterData: true,
          subtree: true
        });

      });
    }


    /* ======================================
       5. BOTÓN VOLVER ARRIBA
    ====================================== */

    const botonArriba = document.createElement("button");

    botonArriba.className = "back-to-top";
    botonArriba.type = "button";
    botonArriba.setAttribute("aria-label", "Volver al inicio");
    botonArriba.setAttribute("title", "Volver arriba");
    botonArriba.innerHTML = "↑";

    document.body.appendChild(botonArriba);

    window.addEventListener("scroll", () => {
      if (window.scrollY > 500) {
        botonArriba.classList.add("visible");
      } else {
        botonArriba.classList.remove("visible");
      }
    }, { passive: true });

    botonArriba.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: reducirMovimiento ? "auto" : "smooth"
      });
    });

  };


  // Funciona tanto si el documento ya cargó como si aún está cargando.
  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      iniciarDetallesFinales,
      { once: true }
    );
  } else {
    iniciarDetallesFinales();
  }

})();