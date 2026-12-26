// Demostración: busca señales de alerta en un texto mediante reglas sencillas.
// No usa inteligencia artificial y no decide si una noticia es verdadera.

// Cada señal tiene un patrón que localiza las expresiones sospechosas.
// "minimo" indica cuántas hacen falta para avisar (si no aparece, basta con una).
const SENALES = [
  {
    texto: "Usa expresiones alarmistas o pide compartir con urgencia",
    patron: /\b(urgente|comp[aá]rtelo|p[aá]salo|antes de que lo borren|no quieren que sepas|te lo ocultan|incre[ií]ble)/gi,
  },
  {
    texto: "Abusa de las mayúsculas",
    patron: /\p{Lu}{4,}/gu, // \p{Lu} es cualquier letra mayúscula, también con tilde
    minimo: 3,
  },
  {
    texto: "Encadena signos de exclamación o interrogación",
    patron: /[!?]{2,}|[¡¿]{2,}/g,
  },
  {
    texto: "Atribuye la información a fuentes vagas",
    patron: /\b(dicen que|me han dicho|fuentes cercanas|se rumorea|(seg[uú]n )?una? (amig|conocid|vecin)[oa]|seg[uú]n (un |una )?expert(os|as|o|a))/gi,
  },
];

// La quinta señal es distinta: avisa de algo que falta, así que no hay nada que marcar.
const SIN_FUENTE = "No incluye ningún enlace ni cita una fuente concreta.";
const FUENTE_CONCRETA = /https?:\/\/|www\.|seg[uú]n (el|la|un|una) (?!amig|conocid|vecin|expert)/i;

// Devuelve las señales que cumple el texto, cada una con sus coincidencias
function buscarSenales(texto) {
  return SENALES
    .map((senal) => ({ ...senal, coincidencias: [...texto.matchAll(senal.patron)] }))
    .filter((senal) => senal.coincidencias.length >= (senal.minimo || 1));
}

// Copia el texto en un párrafo y pone dentro de <mark> las expresiones encontradas.
// Dos señales pueden coincidir en la misma palabra, por eso se anota letra a letra.
function marcarTexto(texto, senales) {
  const marcadas = new Set();
  senales.forEach((senal) => {
    senal.coincidencias.forEach((c) => {
      for (let i = c.index; i < c.index + c[0].length; i++) marcadas.add(i);
    });
  });

  const parrafo = document.createElement("p");
  parrafo.className = "texto-revisado";
  let inicio = 0;
  for (let i = 1; i <= texto.length; i++) {
    // Se corta un trozo al llegar al final o al cambiar entre marcado y sin marcar
    if (i === texto.length || marcadas.has(i) !== marcadas.has(inicio)) {
      const trozo = texto.slice(inicio, i);
      if (marcadas.has(inicio)) {
        const marca = document.createElement("mark");
        marca.textContent = trozo;
        parrafo.append(marca);
      } else {
        parrafo.append(trozo);
      }
      inicio = i;
    }
  }
  return parrafo;
}

// Escribe las expresiones sin repetir: «una», «otra» y 3 más
function citar(coincidencias) {
  const distintas = [...new Set(coincidencias.map((c) => c[0]))];
  const citas = distintas.slice(0, 5).map((frase) => `«${frase}»`).join(", ");
  return distintas.length > 5 ? `${citas} y ${distintas.length - 5} más` : citas;
}

const formularioDemo = document.querySelector("#demo");
if (formularioDemo) {
  formularioDemo.addEventListener("submit", (evento) => {
    evento.preventDefault();
    // normalize une cada letra con su tilde, que a veces llegan separadas al pegar
    const texto = document.querySelector("#texto-demo").value.trim().normalize("NFC");
    const resultado = document.querySelector("#resultado-demo");
    const titulo = document.createElement("h3");
    resultado.replaceChildren(titulo);
    resultado.hidden = false;

    if (texto.length < 20) {
      resultado.dataset.nivel = "medio";
      titulo.textContent = "Pega un texto de al menos 20 caracteres.";
      return;
    }

    const encontradas = buscarSenales(texto);
    const avisos = encontradas.map((senal) => `${senal.texto}: ${citar(senal.coincidencias)}.`);
    if (!FUENTE_CONCRETA.test(texto)) avisos.push(SIN_FUENTE);

    const nivel = avisos.length >= 3 ? "alto" : avisos.length >= 1 ? "medio" : "bajo";
    const titulos = {
      alto: "Muchas señales de alerta: contrástalo antes de compartir",
      medio: "Alguna señal de alerta: busca la fuente original",
      bajo: "Sin señales de alerta en la forma del texto",
    };
    resultado.dataset.nivel = nivel;
    titulo.textContent = titulos[nivel];

    if (encontradas.length > 0) resultado.append(marcarTexto(texto, encontradas));

    const lista = document.createElement("ul");
    avisos.forEach((aviso) => {
      const elemento = document.createElement("li");
      elemento.textContent = aviso;
      lista.append(elemento);
    });
    if (avisos.length > 0) resultado.append(lista);

    const nota = document.createElement("p");
    nota.className = "nota";
    nota.textContent = "Solo se analiza la forma del texto. Esto no demuestra que sea verdadero o falso.";
    resultado.append(nota);
  });
}
