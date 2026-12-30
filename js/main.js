// Código común a todas las páginas de ContrastaIA.
// Cada bloque comprueba primero si su elemento existe en la página actual.

document.documentElement.classList.add("js");

// 1. Menú en móvil
const botonMenu = document.querySelector(".boton-menu");
const menu = document.querySelector(".menu");
if (botonMenu && menu) {
  botonMenu.addEventListener("click", () => {
    const abierto = menu.classList.toggle("abierto");
    botonMenu.setAttribute("aria-expanded", String(abierto));
  });
  // La tecla Escape cierra el menú y devuelve el foco al botón
  menu.addEventListener("keydown", (evento) => {
    if (evento.key !== "Escape" || !menu.classList.contains("abierto")) return;
    menu.classList.remove("abierto");
    botonMenu.setAttribute("aria-expanded", "false");
    botonMenu.focus();
  });
}

// 2. Filtro de artículos del blog
const filtros = document.querySelectorAll("[data-filtro]");
filtros.forEach((boton) => {
  boton.addEventListener("click", () => {
    filtros.forEach((b) => b.setAttribute("aria-pressed", String(b === boton)));
    document.querySelectorAll("[data-categoria]").forEach((articulo) => {
      const elegido = boton.dataset.filtro;
      articulo.hidden = elegido !== "todo" && articulo.dataset.categoria !== elegido;
    });
  });
});

// 3. Formulario de contacto: valida y avisa, pero no envía datos a ningún sitio
const formulario = document.querySelector("#formulario-contacto");
if (formulario) {
  const reglas = {
    nombre: (campo) => (campo.value.trim().length >= 2 ? "" : "Escribe tu nombre."),
    correo: (campo) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(campo.value.trim())
        ? "" : "Escribe un correo válido, como nombre@ejemplo.com.",
    motivo: (campo) => (campo.value ? "" : "Elige un motivo."),
    mensaje: (campo) =>
      campo.value.trim().length >= 10 ? "" : "Escribe un mensaje de al menos 10 caracteres.",
    privacidad: (campo) => (campo.checked ? "" : "Tienes que aceptar la política de privacidad."),
  };

  const validarCampo = (nombre) => {
    const campo = formulario.elements[nombre];
    const error = reglas[nombre](campo);
    document.querySelector(`#error-${nombre}`).textContent = error;
    campo.setAttribute("aria-invalid", String(error !== ""));
    return error === "";
  };

  // Si un campo tenía error, se vuelve a comprobar mientras se corrige
  formulario.addEventListener("input", (evento) => {
    if (evento.target.getAttribute("aria-invalid") === "true") validarCampo(evento.target.name);
  });

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const exito = document.querySelector("#exito");
    exito.hidden = true;
    const fallidos = Object.keys(reglas).filter((nombre) => !validarCampo(nombre));
    if (fallidos.length > 0) {
      formulario.elements[fallidos[0]].focus();
      return;
    }
    formulario.reset();
    exito.hidden = false;
    exito.focus();
  });
}

// 4. Cambia entre pago mensual y anual
const botonesPeriodo = document.querySelectorAll("[data-periodo]");
botonesPeriodo.forEach((boton) => {
  boton.addEventListener("click", () => {
    const anual = boton.dataset.periodo === "anio";
    botonesPeriodo.forEach((b) => b.setAttribute("aria-pressed", String(b === boton)));
    document.querySelectorAll(".precio[data-mes]").forEach((precio) => {
      precio.querySelector("span").textContent = anual ? precio.dataset.anio : precio.dataset.mes;
      precio.querySelector("small").textContent = anual ? "al año" : "al mes";
    });
    document.querySelectorAll(".ahorro").forEach((texto) => (texto.hidden = !anual));
  });
});
