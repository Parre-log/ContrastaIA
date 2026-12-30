# ContrastaIA

Web corporativa de una startup ficticia que ayuda a revisar noticias dudosas. Práctica 2 de Fundamentos de Ingeniería Informática (Universidad Francisco de Vitoria).

- **Web:** https://parre-log.github.io/ContrastaIA/
- **Repositorio:** https://github.com/Parre-log/ContrastaIA

> Documento en curso. Lo marcado como **PENDIENTE** lo completa el equipo.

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
  E --> M4[Resto de integrantes: PENDIENTE]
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
| Carlos Guadalupe | CMO y CFO | Como CMO desarrollo la marca, la comunicación y la captación de usuarios. Como CFO estimo los costes y los ingresos y cuido la sostenibilidad del proyecto |
| PENDIENTE | PENDIENTE | PENDIENTE |

Roles por repartir: COO.

## 4. Tecnologías utilizadas

- **HTML:** estructura y contenido, con etiquetas semánticas.
- **CSS:** una hoja global, `css/styles.css`, y otra para las páginas más visuales, `css/visual.css`, con variables, *grid* y adaptación a móvil. Las fuentes Schibsted Grotesk, Source Serif 4 y Anton (licencia OFL) están en `css/fuentes/`.
- **JavaScript:** `js/main.js` (menú, filtro del blog y formulario) y `js/demo.js` (demostración de la portada).
- **Git y GitHub Pages:** control de versiones y publicación.
- **Inteligencia artificial:** se ha usado Claude como apoyo para redactar los contenidos y programar la primera versión, y para rediseñar la interfaz.

**PENDIENTE:** principales aprendizajes del equipo.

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

**PENDIENTE:** reparto de tareas y proceso seguido por el equipo.

## 8. Problemas encontrados

**PENDIENTE:** problemas reales del desarrollo y cómo se resolvieron.

## 9. Conclusiones

**PENDIENTE.**
