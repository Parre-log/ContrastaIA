// Demostración de la portada: busca señales de alerta con reglas sencillas,
// marca en el texto la frase exacta y la une a su explicación con un número.
// No usa inteligencia artificial y no decide si una noticia es verdadera.

const TOTAL_MAYUSCULAS = 3; // palabras en mayúsculas necesarias para avisar

// Cada señal devuelve null si no aparece, o la lista de fragmentos que hay que marcar.
// Un fragmento es { inicio, fin }: posiciones dentro del texto.
const SENALES = [
  {
    texto: "Usa expresiones alarmistas o pide compartir con urgencia.",
    // \b exige que la palabra empiece ahí: «insurgentes» no cuenta como «urgente»
    busca: (t) =>
      fragmentos(t, /\b(urgente|comp[aá]rtelo|p[aá]salo|antes de que lo borren|no quieren que sepas|te lo ocultan|incre[ií]ble)/gi),
  },
  {
    texto: "Abusa de las mayúsculas.",
    // \p{Lu} es cualquier letra mayúscula, también con tilde o la Ñ
    busca: (t) =>
      (t.match(/\p{Lu}{4,}/gu) || []).length >= TOTAL_MAYUSCULAS
        ? fragmentos(t, /\p{Lu}{2,}(\s+\p{Lu}{2,})*/gu)
        : null,
  },
  {
    texto: "Encadena signos de exclamación o interrogación.",
    busca: (t) => fragmentos(t, /[¡!¿?]{2,}/g),
  },
  {
    texto: "Atribuye la información a fuentes vagas.",
    busca: (t) => fragmentos(t, /\b(dicen que|me han dicho|fuentes cercanas|se rumorea|(seg[uú]n )?una? (amig|conocid|vecin)[oa]|seg[uú]n (un |una )?expert(os|as|o|a))/gi),
  },
  {
    texto: "No incluye ningún enlace ni cita una fuente concreta.",
    // Afecta a todo el texto, así que no hay ninguna frase que marcar.
    // (?!...) descarta las fuentes vagas: «según un amigo» no es una fuente concreta
    busca: (t) => (/https?:\/\/|www\.|seg[uú]n (el|la|un|una) (?!amig|conocid|vecin|expert)/i.test(t) ? null : []),
  },
];

const EJEMPLOS = {
  cadena: "¡¡URGENTE!! PÁSALO ANTES DE QUE LO BORREN. Dicen que mañana cierran todos los colegios de España.",
  rumor: "Me han dicho que van a cambiar el horario de los autobuses. ¿Alguien sabe algo más?",
  fuente: "Según el Ayuntamiento, la biblioteca abrirá también los sábados. El calendario está en www.ejemplo.es.",
};

// Devuelve las posiciones de todas las coincidencias, o null si no hay ninguna
function fragmentos(texto, patron) {
  const lista = [...texto.matchAll(patron)].map((c) => ({ inicio: c.index, fin: c.index + c[0].length }));
  return lista.length > 0 ? lista : null;
}

// Une los fragmentos que se tocan o se solapan, para no marcar dos veces lo mismo
function unir(marcas) {
  const unidas = [];
  marcas.sort((a, b) => a.inicio - b.inicio);
  marcas.forEach((marca) => {
    const ultima = unidas.at(-1);
    if (ultima && marca.inicio <= ultima.fin) {
      ultima.fin = Math.max(ultima.fin, marca.fin);
      ultima.numeros.add(marca.numero);
    } else {
      unidas.push({ inicio: marca.inicio, fin: marca.fin, numeros: new Set([marca.numero]) });
    }
  });
  return unidas;
}

// Crea un elemento con texto. Usar textContent evita que se ejecute HTML pegado por el usuario
function crear(etiqueta, texto, clase) {
  const elemento = document.createElement(etiqueta);
  elemento.textContent = texto;
  if (clase) elemento.className = clase;
  return elemento;
}

const formularioDemo = document.querySelector("#demo");
if (formularioDemo) {
  const campo = document.querySelector("#texto-demo");
  const marcado = document.querySelector("#texto-marcado");
  const resultado = document.querySelector("#resultado-demo");
  const botonRevisar = document.querySelector("#revisar");
  const botonEditar = document.querySelector("#editar");

  // Alterna entre escribir (campo de texto) y leer el resultado (texto marcado)
  const mostrarEdicion = (editando) => {
    campo.hidden = !editando;
    botonRevisar.hidden = !editando;
    marcado.hidden = editando;
    botonEditar.hidden = editando;
  };

  const pintarTexto = (texto, marcas) => {
    marcado.replaceChildren();
    let posicion = 0;
    unir(marcas).forEach((marca) => {
      marcado.append(texto.slice(posicion, marca.inicio));
      const trozo = crear("mark", texto.slice(marca.inicio, marca.fin));
      trozo.append(crear("sup", [...marca.numeros].sort().join(" ")));
      marcado.append(trozo);
      posicion = marca.fin;
    });
    marcado.append(texto.slice(posicion));
  };

  const pintarNotas = (encontradas) => {
    const total = encontradas.length;
    const nivel = total >= 3 ? "alto" : total >= 1 ? "medio" : "bajo";
    const titulos = {
      alto: "Contrástalo antes de compartir",
      medio: "Busca la fuente original",
      bajo: "Sin señales en la forma del texto",
    };
    resultado.dataset.nivel = nivel;

    const medidor = crear("div", "", "medidor");
    medidor.setAttribute("aria-hidden", "true");
    SENALES.forEach((_, i) => medidor.append(crear("span", "", i < total ? "activa" : "")));

    const lista = crear("ol", "", "notas-lista");
    encontradas.forEach((senal, i) => {
      const elemento = document.createElement("li");
      elemento.append(crear("b", i + 1), crear("span", senal.texto));
      lista.append(elemento);
    });

    resultado.replaceChildren(
      crear("h2", titulos[nivel]),
      crear("p", `${total} de ${SENALES.length} señales de alerta`),
      medidor,
      lista,
      crear("p", "Solo se analiza la forma del texto. Esto no demuestra que sea verdadero o falso.", "nota")
    );
  };

  const pedirTexto = (titulo) => {
    delete resultado.dataset.nivel;
    resultado.replaceChildren(
      crear("h2", titulo),
      crear("p", "Escribe o pega un texto de al menos 20 caracteres y pulsa «Revisar texto».")
    );
  };

  const revisar = () => {
    const texto = campo.value.trim().normalize("NFC"); // une cada letra con su tilde
    if (texto.length < 20) {
      pedirTexto("El texto es demasiado corto");
      campo.focus();
      return;
    }
    const encontradas = [];
    const marcas = [];
    SENALES.forEach((senal) => {
      const lugares = senal.busca(texto);
      if (!lugares) return;
      encontradas.push(senal);
      lugares.forEach((lugar) => marcas.push({ ...lugar, numero: encontradas.length }));
    });
    pintarTexto(texto, marcas);
    pintarNotas(encontradas);
    mostrarEdicion(false);
  };

  formularioDemo.addEventListener("submit", (evento) => {
    evento.preventDefault();
    marcado.classList.add("recien"); // activa la animación del marcador
    revisar();
    if (!marcado.hidden) botonEditar.focus();
  });

  botonEditar.addEventListener("click", () => {
    mostrarEdicion(true);
    pedirTexto("Revisa tu propio texto");
    campo.focus();
    campo.select();
  });

  document.querySelectorAll("[data-ejemplo]").forEach((boton) => {
    boton.addEventListener("click", () => {
      campo.value = EJEMPLOS[boton.dataset.ejemplo];
      marcado.classList.add("recien");
      revisar();
    });
  });

  revisar(); // al cargar, enseña el primer ejemplo ya revisado
}
