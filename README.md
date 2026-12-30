# ContrastaIA

Web corporativa de una startup ficticia que ayuda a revisar noticias dudosas. Práctica 2 de Fundamentos de Ingeniería Informática (Universidad Francisco de Vitoria).

- **Web:** https://parre-log.github.io/ContrastaIA/
- **Repositorio:** https://github.com/Parre-log/ContrastaIA

## 1. Mapa de navegación

```mermaid
graph TD
  I[index.html] --> P[Producto]
  I --> S[Startup]
  I --> E[Equipo]
  I --> B[Blog]
  I --> O[Socios]
  I --> C[Contacto]
  I --> F[Preguntas frecuentes]
  I --> L[Información legal]
  E --> M1[Óscar Parreño]
  E --> M2[Íñigo Vélez]
  E --> M3[Carlos Guadalupe]
  E --> M4[Adrián Jiménez]
```

El menú y el pie son iguales en todas las páginas, así que se puede ir de una a otra sin volver a la portada.

## 2. Diseño del producto

- **Origen:** la detección de *fake news*, tema de la Práctica 1.
- **Problema:** comprobar un mensaje dudoso lleva más tiempo que reenviarlo.
- **Usuarios y necesidades:**

| Usuario | Necesita | Respuesta del producto |
| --- | --- | --- |
| Particular | Saber si conviene reenviar un mensaje | Marcado de las frases sospechosas |
| Docente | Ejemplos para enseñar a detectar bulos | Explicación de cada señal |
| Redacción | Decidir qué comprobar primero | Panel compartido y búsqueda de verificaciones |

- **Propuesta de valor:** explicar qué resulta sospechoso y dónde comprobarlo, sin dar un veredicto automático.
- **Modelo de negocio:** *freemium*, con un plan gratuito y dos de suscripción, que se pueden pagar al mes o al año (con 2 meses gratis).
- **Límites:** solo analiza texto y no sustituye a un verificador. En la Práctica 1 vimos que estos sistemas dan falsos positivos, por ejemplo con la sátira, y por eso la decisión final es de una persona.

### Costes y sostenibilidad (supuesto)

| Gasto mensual | Importe |
| --- | --- |
| Servidores y modelo de IA | 200 € |
| Marketing | 300 € |
| Dominio y herramientas | 50 € |
| **Total** | **550 €** |

| Plan | Pago mensual | Pago anual | Equivalente al mes si es anual |
| --- | --- | --- | --- |
| Pro | 6 € | 60 € | 5 € |
| Equipos | 49 € | 490 € | 40,83 € |

Con 100 suscripciones Pro y 8 de Equipos, sin contar sueldos ni impuestos:

| Escenario | Ingresos al mes | Margen sobre 550 € de gastos | Suscriptores Pro para cubrir gastos (solo Pro) |
| --- | --- | --- | --- |
| Todos pagan al mes | 992 € | 442 € | 92 |
| Todos pagan al año | 827 € | 277 € | 110 |

El pago anual reduce el ingreso medio, pero asegura el cobro de 12 meses por adelantado.

## 3. Asignación de roles

| Integrante | Rol | Justificación |
| --- | --- | --- |
| Óscar Parreño | CEO y CTO | Como CEO define la estrategia, representa a la empresa y busca alianzas. Como CTO supervisa la arquitectura técnica, coordina el desarrollo desde el repositorio que creó y cuida la calidad |
| Íñigo Vélez | CPO y UX/UI Lead | En la Práctica 1 se encargó de las aplicaciones, los casos de uso, las ventajas y las limitaciones de estos sistemas. Ese trabajo es la base del producto: como CPO define a quién ayuda, qué hace y qué no hace. Como UX/UI Lead lo traslada a la interfaz, para que cada aviso se entienda y la web funcione bien en móvil |
| Carlos Guadalupe | CMO y CFO | Como CMO desarrolla la marca, la comunicación y la captación de usuarios. Como CFO estima los costes y los ingresos y cuida la sostenibilidad del proyecto |
| Adrián Jiménez | COO | En la Práctica 1 explicó paso a paso cómo funciona un sistema de detección (apartado 5.2) y redactó las conclusiones. Ordenar un proceso por fases y cerrar el trabajo encaja con operaciones: como COO coordina las tareas y los plazos, completa la documentación y revisa la web antes de la entrega |

## 4. Tecnologías utilizadas

- **HTML:** estructura y contenido, con etiquetas semánticas.
- **CSS:** una hoja global, `css/styles.css`, y otra para las páginas más visuales, `css/visual.css`, con variables, *grid* y adaptación a móvil. Las fuentes Schibsted Grotesk, Source Serif 4 y Anton (licencia OFL) están en `css/fuentes/`.
- **JavaScript:** `js/main.js` (menú, filtro del blog y formulario) y `js/demo.js` (demostración de la portada).
- **Git y GitHub Pages:** control de versiones y publicación.
- **Inteligencia artificial:** se ha usado Claude como apoyo para redactar los contenidos y programar la primera versión, para rediseñar la interfaz y para completar esta documentación.

Principales aprendizajes:

- Separar el contenido (HTML), el aspecto (CSS) y el comportamiento (JavaScript) permite cambiar una parte sin rehacer las demás.
- Las rutas relativas dependen de la carpeta de cada página: desde `public/` hay que subir un nivel con `../` para llegar a las imágenes o a los estilos.
- En GitHub conviene hacer commits pequeños, con mensajes claros, y partir siempre de la última versión.

## 5. Decisiones técnicas

- Web estática sin librerías, para que cualquier integrante pueda entender y explicar todo el código.
- Rutas relativas, porque GitHub Pages publica el sitio dentro de `/ContrastaIA/`.
- La demostración usa cinco reglas y no un modelo de IA, ya que todo debe ejecutarse en el navegador. La web lo avisa.
- La demostración ocupa la portada y marca la frase exacta de cada aviso, porque esa es la propuesta de valor del producto.
- El amarillo solo señala lo dudoso. Así el color siempre significa lo mismo.
- La letra con remates se reserva para los textos que se leen o se analizan; la de palo seco, para la interfaz.
- Accesibilidad: enlace para saltar el menú, foco visible, uso con teclado y animaciones desactivadas si el usuario lo pide en su sistema.
- El formulario valida los datos, pero no los envía.

## 6. Selección de socios

Newtral, NewsGuard, Reality Defender, Maldita.es y Full Fact trabajan en verificación o detección de contenido manipulado. Se citan como referencias: ninguna colabora con el proyecto.

## 7. Trabajo realizado

```text
index.html    Portada
public/       Páginas secundarias
css/          Estilos y fuentes
js/           Scripts
images/       Imágenes
```

El trabajo se repartió según el rol de cada integrante:

| Integrante | Tareas |
| --- | --- |
| Óscar Parreño | Creación del repositorio y primera versión de la web: estilos, páginas, scripts y documento de diseño |
| Íñigo Vélez | Rediseño visual, ampliación de la página de producto y mejora de la demostración de la portada |
| Carlos Guadalupe | Costes y previsión de ingresos, planes anuales y ampliación de las preguntas frecuentes |
| Adrián Jiménez | Organigrama, organización de la startup, cierre de la documentación y revisión final |

Además, cada integrante tiene su propia página personal.

El proceso fue por fases: primero la estructura básica de la web, después el rediseño y la ampliación del producto, luego los perfiles y la parte económica, y por último la documentación y la revisión. El historial de commits recoge cada paso.

## 8. Problemas encontrados

| Problema | Solución |
| --- | --- |
| El rediseño de la web y las correcciones de la demostración se hicieron en paralelo | Se unieron las dos versiones conservando el nuevo diseño y las reglas corregidas |
| Al añadir un perfil nuevo se perdieron la foto y los textos de otro integrante | Se recuperaron en el commit siguiente a partir del historial |
| Una fotografía tenía mal el nombre (`.jpg..PNG`) porque Windows ocultaba la extensión | Se renombró antes de subirla y se usó la extensión exacta en el HTML, ya que GitHub Pages distingue mayúsculas y minúsculas |

## 9. Conclusiones

- **Producto:** ContrastaIA lleva a la práctica la conclusión de la Práctica 1: un sistema de este tipo debe explicar sus motivos y ayudar a decidir, no decidir por nosotros. Por eso la demostración marca las frases dudosas y explica cada aviso.
- **Equipo:** repartir el trabajo por roles permitió avanzar por partes. También vimos que, si dos personas tocan los mismos archivos, hay que coordinarse para no borrar cambios.
- **Decisiones técnicas:** una web estática sin librerías fue suficiente para cumplir los requisitos y es más fácil de entender y explicar.
- **Mejoras posibles:** sustituir las reglas de la demostración por un modelo entrenado y analizar también imágenes y vídeos.
