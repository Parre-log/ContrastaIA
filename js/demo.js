// Demostración: busca señales de alerta en un texto mediante reglas sencillas.
// No usa inteligencia artificial y no decide si una noticia es verdadera.

const SENALES = [
  {
    texto: "Usa expresiones alarmistas o pide compartir con urgencia.",
    detecta: (t) =>
      /(urgente|comp[aá]rtelo|p[aá]salo|antes de que lo borren|no quieren que sepas|te lo ocultan|incre[ií]ble)/i.test(t),
  },
  {
    texto: "Abusa de las mayúsculas.",
    detecta: (t) => (t.match(/\b[A-ZÁÉÍÓÚÑ]{4,}\b/g) || []).length >= 3,
  },
  {
    texto: "Encadena signos de exclamación o interrogación.",
    detecta: (t) => /[!?]{2,}/.test(t),
  },
  {
    texto: "Atribuye la información a fuentes vagas.",
    detecta: (t) => /(dicen que|seg[uú]n expertos|un amigo|me han dicho|fuentes cercanas|se rumorea)/i.test(t),
  },
  {
    texto: "No incluye ningún enlace ni cita una fuente concreta.",
    detecta: (t) => !/(https?:\/\/|www\.|seg[uú]n (el|la|un|una) )/i.test(t),
  },
];

const formularioDemo = document.querySelector("#demo");
if (formularioDemo) {
  formularioDemo.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const texto = document.querySelector("#texto-demo").value.trim();
    const resultado = document.querySelector("#resultado-demo");
    const titulo = document.createElement("h3");
    resultado.replaceChildren(titulo);
    resultado.hidden = false;

    if (texto.length < 20) {
      resultado.dataset.nivel = "medio";
      titulo.textContent = "Pega un texto de al menos 20 caracteres.";
      return;
    }

    const encontradas = SENALES.filter((senal) => senal.detecta(texto));
    const nivel = encontradas.length >= 3 ? "alto" : encontradas.length >= 1 ? "medio" : "bajo";
    const titulos = {
      alto: "Muchas señales de alerta: contrástalo antes de compartir",
      medio: "Alguna señal de alerta: busca la fuente original",
      bajo: "Sin señales de alerta en la forma del texto",
    };
    resultado.dataset.nivel = nivel;
    titulo.textContent = titulos[nivel];

    const lista = document.createElement("ul");
    encontradas.forEach((senal) => {
      const elemento = document.createElement("li");
      elemento.textContent = senal.texto;
      lista.append(elemento);
    });
    const aviso = document.createElement("p");
    aviso.className = "nota";
    aviso.textContent = "Solo se analiza la forma del texto. Esto no demuestra que sea verdadero o falso.";
    resultado.append(lista, aviso);
  });
}
