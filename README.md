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
  E --> M2[Resto de integrantes: PENDIENTE]
```

El menú y el pie son iguales en todas las páginas, así que se puede ir de una a otra sin volver a la portada.

## 2. Diseño del producto

- **Origen:** la detección de *fake news*, tema de la Práctica 1.
- **Problema:** comprobar un mensaje dudoso lleva más tiempo que reenviarlo.
- **Usuarios:** particulares, docentes y redacciones.
- **Propuesta de valor:** explicar qué resulta sospechoso y dónde comprobarlo, sin dar un veredicto automático.
- **Modelo de negocio:** *freemium*, con un plan gratuito y dos de suscripción.

## 3. Asignación de roles

| Integrante | Rol | Justificación |
| --- | --- | --- |
| Óscar Parreño | CEO y CTO | Como CEO define la estrategia, representa a la empresa y busca alianzas. Como CTO supervisa la arquitectura técnica, coordina el desarrollo desde el repositorio que creó y cuida la calidad |
| PENDIENTE | PENDIENTE | PENDIENTE |
| PENDIENTE | PENDIENTE | PENDIENTE |
| PENDIENTE | PENDIENTE | PENDIENTE |

Roles por repartir: CPO, CMO, COO, CFO y UX/UI Lead.

## 4. Tecnologías utilizadas

- **HTML:** estructura y contenido, con etiquetas semánticas.
- **CSS:** una única hoja global, `css/styles.css`, con variables, *grid* y adaptación a móvil.
- **JavaScript:** `js/main.js` (menú, filtro del blog y formulario) y `js/demo.js` (demostración de la portada).
- **Git y GitHub Pages:** control de versiones y publicación.
- **Inteligencia artificial:** se ha usado Claude como apoyo para redactar los contenidos y programar la primera versión.

**PENDIENTE:** principales aprendizajes del equipo.

## 5. Decisiones técnicas

- Web estática sin librerías, para que cualquier integrante pueda entender y explicar todo el código.
- Rutas relativas, porque GitHub Pages publica el sitio dentro de `/ContrastaIA/`.
- La demostración usa cinco reglas y no un modelo de IA, ya que todo debe ejecutarse en el navegador. La web lo avisa.
- La demostración marca en el propio texto las expresiones que han activado cada aviso, para explicar el motivo y no dar solo una nota.
- El formulario valida los datos, pero no los envía.

## 6. Selección de socios

Newtral, NewsGuard, Reality Defender, Maldita.es y Full Fact trabajan en verificación o detección de contenido manipulado. Se citan como referencias: ninguna colabora con el proyecto.

## 7. Trabajo realizado

```text
index.html    Portada
public/       Páginas secundarias
css/          Estilos
js/           Scripts
images/       Imágenes
```

**PENDIENTE:** reparto de tareas y proceso seguido por el equipo.

## 8. Problemas encontrados

**PENDIENTE:** problemas reales del desarrollo y cómo se resolvieron.

## 9. Conclusiones

**PENDIENTE.**
