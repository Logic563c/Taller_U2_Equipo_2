# Taller colaborativo · TechSolutions

## 1. Datos

| Campo | Valor |
|---|---|
| Equipo | Equipo 2 · Moodle G2P1 · Universidad de las Fuerzas Armadas ESPE · Programación Integrativa de Componentes Web · Unidad 2 de React |
| Integrantes | Amaro Caiza · Jeremmy Vilaña · Cristian Mañay |
| Emprendimiento | TechSolutions ofrece servicios tecnológicos para personas y pequeñas empresas. La entrega parcial permite consultar y seleccionar servicios para una cotización. |
| Figma | [Diseño de TechSolutions](https://www.figma.com/design/JzhOZI5E0mjL4OLp5KlYnd/TechSolutions---Equipo-2---Taller-U2-React?node-id=0-1&t=4c5ZgCIckKTayLjI-1) |
| Repositorio | [Logic563c/Taller_U2_Equipo_2](https://github.com/Logic563c/Taller_U2_Equipo_2) |
| Commit de main revisado | [a93d1fb](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/a93d1fb5b901b7ec361ff091d7e780a685221540), con los cuatro pull requests fusionados. El commit inicial del proyecto es [a9887f9](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/a9887f99fb75a7dc5d16be032fc25f689d24380f). |
| `npm run lint` en main | Pasó sin errores en `main` ([a93d1fb](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/a93d1fb5b901b7ec361ff091d7e780a685221540)) y `npm run build` terminó bien. Antes, en la rama del catálogo, el lint y el build pasaron con Node portable `v22.24.0` en [b12ab92](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/b12ab927015934d0c2dcfe309af3fb6821d305b4). |

## 2. Reparto

| Integrante | Usuario de GitHub | Componentes a cargo | Rama de su pull request |
|---|---|---|---|
| Amaro Caiza | @Logic563c | `App`, `TarjetaServicio`, `CatalogoServicios`, `src/data/servicios.js` y sus CSS Modules. | `taller/catalogo-servicios` |
| Cristian Mañay | @crismch004-max | `Header`, `ResumenCotizacion`, `ItemCotizacion`, `Footer`, `Logo` y sus CSS Modules. | `taller/resumen-cotizacion` y `fix/header-nombre-accesible` |
| Jeremmy Vilaña | @JeremyAVG | `Hero`, `Seccion`, `FiltroCategoria`, `Nosotros` y sus CSS Modules. | `taller/filtro-categoria` |

## 3. La app del emprendimiento

| Pregunta | Respuesta |
|---|---|
| Frames de Figma programados | «01 - Inicio Desktop», «02 - Inicio Mobile» y el bloque de cotización de «03 - Estados Cotización». Se verificaron las vistas a 1440 y 390 px. |
| Componentes (ver `MAPA_FIGMA.md`) | `App` monta la página y administra la selección y el filtro. `Header`, `Hero`, `Seccion`, `FiltroCategoria`, `CatalogoServicios`, `TarjetaServicio`, `ResumenCotizacion`, `ItemCotizacion`, `Nosotros` y `Footer` presentan cada parte, con `Logo` compartido. |
| Qué parte del diseño no pudieron programar todavía y por qué | Las pantallas `01`, `02` y `03` están programadas en `main` ([a93d1fb](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/a93d1fb5b901b7ec361ff091d7e780a685221540)): encabezado, portada, filtro, catálogo, resumen de cotización, presentación y pie. Los frames `04` y `05` son referencias de marca y componentes, sin pantalla propia en React. Queda por verificar en Figma los nombres de capa, las instancias y las variantes nativas. La persistencia de R7 se verificó en [c82822f](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/c82822fc8b1111557f644ae28e84b8c2d3962535). |

Dónde está cada requisito de la sección 3 de la tarea:

| Requisito | Cómo se ve en la app | Archivo(s) | Commit (enlace) |
|---|---|---|---|
| R1 Del diseño a componentes | Base React con Vite en español. El catálogo presenta seis servicios con datos separados del JSX. | `index.html`, `src/App.jsx`, `src/data/servicios.js` y `src/components/`. | [a9887f9](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/a9887f99fb75a7dc5d16be032fc25f689d24380f), [b12ab92](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/b12ab927015934d0c2dcfe309af3fb6821d305b4) |
| R2 La marca del emprendimiento (CSS Modules) | Paleta de TechSolutions, recursos SVG y tarjetas adaptables con CSS Modules. Se verificaron tres columnas a 1440 px, dos a 820 px y una a 390 px. | `src/index.css`, `src/App.module.css`, `TarjetaServicio.module.css`, `CatalogoServicios.module.css` y `src/assets/`. | [b12ab92](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/b12ab927015934d0c2dcfe309af3fb6821d305b4) |
| R3 El catálogo desde los datos | Seis tarjetas renderizadas con `map` y `key={servicio.id}`. El contenedor reutilizable `Seccion` (con `children` y `useId`) agrupa el catálogo y la cotización desde el PR #2 ([153df07](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/153df07)). | `src/components/CatalogoServicios.jsx` y `src/data/servicios.js`. | [b12ab92](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/b12ab927015934d0c2dcfe309af3fb6821d305b4) |
| R4 La acción principal del negocio | «Agregar a cotización» actualiza la selección en `App`, cambia el botón a «Agregado» y evita duplicados. La captura `Taller_U2_Equipo_2_devtools.png` (React DevTools, estado de `App`) acompaña la entrega. | `src/App.jsx` y `src/components/TarjetaServicio.jsx`. | [b12ab92](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/b12ab927015934d0c2dcfe309af3fb6821d305b4) |
| R5 Lo que cambia según los datos | La tarjeta cambia a «Agregado» al seleccionar. El catálogo muestra «Sin resultados» cuando recibe una lista vacía. | `src/components/TarjetaServicio.jsx` y `src/components/CatalogoServicios.jsx`. | [b12ab92](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/b12ab927015934d0c2dcfe309af3fb6821d305b4) |
| R6 Filtro o búsqueda | Botones por categoría con `aria-pressed`. `App` guarda `categoriaActiva` y calcula la lista visible con `filter` al renderizar. Con una categoría sin servicios, el catálogo muestra «Sin resultados». | `src/components/FiltroCategoria.jsx` y `src/App.jsx`. | [153df07](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/153df07) |
| R7 Un efecto útil | `useState(leerCotizacion)` valida y elimina duplicados en los identificadores guardados. `useEffect` guarda únicamente los identificadores bajo `techsolutions-cotizacion` con `[idsCotizacion]` como dependencia. La escritura no requiere limpieza. En Edge se comprobó que dos servicios conservan el estado «Agregado» tras recargar, que las acciones repetidas no duplican registros y que la selección sigue funcionando en memoria ante errores de almacenamiento. También se verificó la recuperación ante JSON inválido. | `src/App.jsx`. | [c82822f](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/c82822fc8b1111557f644ae28e84b8c2d3962535) |

La revisión con los 8 criterios está en `MAPA_FIGMA.md`, en la raíz del repositorio.

## 4. Aporte por integrante

Una fila por integrante: los requisitos en los que trabajó y lo que corrigió en la revisión de los 8 criterios.

| Integrante | Componente | Requisitos (R1 a R7) | Corrección de la revisión de 8 criterios | Commits |
|---|---|---|---|---|
| Amaro Caiza | `App`, `TarjetaServicio` y `CatalogoServicios`. Preparó la base de Vite, los recursos SVG, los CSS Modules y los datos del catálogo. | R1 y R2 en el catálogo. R3 en la lista con claves estables, R4 en la selección sin duplicados, R5 en los estados «Agregado» y «Sin resultados» y R7 en la persistencia de la cotización. | La revisión del catálogo en `b12ab92` no encontró errores que requirieran corrección. R7 se verificó por separado en la rama local. | [a9887f9](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/a9887f99fb75a7dc5d16be032fc25f689d24380f), [b12ab92](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/b12ab927015934d0c2dcfe309af3fb6821d305b4), [c82822f](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/c82822fc8b1111557f644ae28e84b8c2d3962535) |
| Cristian Mañay | `Header`, `ResumenCotizacion`, `ItemCotizacion`, `Footer` y `Logo`. Preparó la navegación, el contador y el resumen dinámico. | R2 en los estilos de la navegación y el resumen. R4 en eliminar y vaciar con total derivado en centavos. R5 en el estado «Tu cotización está vacía». | Criterio 6: la regla `label-content-name-mismatch` marcaba el enlace «Mi cotización» y se corrigió en [03161c5](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/03161c5) (PR #4). | [18a78fd](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/18a78fd), [cdfd366](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/cdfd366), [03161c5](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/03161c5), [fddb0cc](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/fddb0cc) |
| Jeremmy Vilaña | `Hero`, `Seccion`, `FiltroCategoria` y `Nosotros`. Preparó la portada, la presentación, el filtro y el contenedor reutilizable. | R2 en la portada y los estilos de sección. R3 en `Seccion` con `children`. R6 en el filtro por categoría. | Revisó sus ocho criterios y no encontró errores que requirieran corrección. | [153df07](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/153df07), [dec08ad](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/dec08ad) |

Peguen aquí el fragmento de código que más les costó, con una línea sobre por qué:

```jsx
function agregarServicio(id) {
  setIdsCotizacion((idsActuales) => (
    idsActuales.includes(id) ? idsActuales : [...idsActuales, id]
  ))
}
```

Este fragmento reúne la validación de duplicados y la actualización inmutable a partir de la selección más reciente.

## 5. Accesibilidad

Herramienta usada: axe-core 4.10.3 y Microsoft Edge 159.0.4402.55. Evidencias locales en `Evidencias_Taller_U2_Equipo_2/01_Amaro_Caiza`: `Auditoria_Accesibilidad_Amaro.md`, `auditoria.json`, `escritorio-foco.png` y `movil-foco.png`. Queda pendiente comprobar el anuncio audible con un lector de pantalla.

| Integrante | Componente | Lighthouse o axe (antes → después) | Teclado (antes → después) | Nombre accesible y rol (panel Accessibility) | Commit de la corrección |
|---|---|---|---|---|---|
| Amaro Caiza | `App`, `TarjetaServicio` y `CatalogoServicios`. | Una ronda de auditoría en escritorio y móvil, al inicio y con dos servicios seleccionados. Cada escenario tuvo 34 reglas aprobadas, 0 infracciones y 0 resultados inconclusos. Contraste mínimo de texto de 6,40:1 y contorno de foco de 4,55:1. | `Tab` y `Shift + Tab` recorrieron los seis controles en ambos sentidos. `Enter` y `Espacio` activaron el botón. Se conservó el foco tras agregar y se verificó la prevención de duplicados. | Seis controles con rol `button` y nombre específico, por ejemplo «Agregar a cotización, Soporte técnico remoto». Edge expuso el estado deshabilitado después de agregar y una región `status` con anuncio `polite`. | Sin corrección. Commit auditado [b12ab92](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/b12ab927015934d0c2dcfe309af3fb6821d305b4). |
| Cristian Mañay | `Header`, `ResumenCotizacion`, `ItemCotizacion`, `Footer` y `Logo`. | axe-core 4.14.1: 1 infracción (`label-content-name-mismatch`) → 0 tras la corrección. Con 4.10.3 en la rama del resumen, 40 reglas aprobadas y 0 infracciones en escritorio y móvil, con la cotización vacía y con dos servicios. | Al eliminar un servicio, el foco vuelve a «Mi cotización». El recorrido completo con teclado lo registra Cristian Mañay con su propia evidencia. | Cada botón «Eliminar» tiene nombre propio y el contador se anuncia con `role="status"`. La captura del panel Accessibility la registra Cristian Mañay. | [03161c5](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/03161c5) |
| Jeremmy Vilaña | `Hero`, `Seccion`, `FiltroCategoria` y `Nosotros`. | axe-core 4.14.1 sobre el resultado de fusionar el PR #2: 0 infracciones. | Los filtros son botones. El recorrido completo con teclado lo registra Jeremmy Vilaña con su propia evidencia. | Redes tiene `aria-pressed="true"` y las demás categorías `false`. Las secciones se anuncian como «Nuestros servicios», «Mi cotización» y «Nosotros». La captura del panel Accessibility la registra Jeremmy Vilaña. | Sin corrección. Commit auditado [153df07](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/153df07). |

## 6. Pull requests y dificultades

| Pull request | Autor | Revisó y aprobó | Comentario de la revisión (resumen) | Fusionado |
|---|---|---|---|---|
| [PR #1 · Catálogo de servicios](https://github.com/Logic563c/Taller_U2_Equipo_2/pull/1) | Amaro Caiza (@Logic563c) | Jeremmy Vilaña (@JeremyAVG) | Pidió cambios con un comentario en línea sobre `TarjetaServicio.jsx`, que se resolvió, y después aprobó. | Sí, [a3e7794](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/a3e7794). |
| [PR #3 · Revisión de los ocho criterios del resumen](https://github.com/Logic563c/Taller_U2_Equipo_2/pull/3) | Cristian Mañay (@crismch004-max) | Amaro Caiza | Aprobó con un comentario en línea sobre el `aria-label` de `ItemCotizacion.jsx`. | Sí, [e89cd5f](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/e89cd5f). |
| [PR #4 · Nombre accesible del enlace «Mi cotización»](https://github.com/Logic563c/Taller_U2_Equipo_2/pull/4) | Cristian Mañay (@crismch004-max) | Amaro Caiza | Aprobó la corrección de `label-content-name-mismatch` en `Header.jsx`. | Sí, [cbe2e93](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/cbe2e93). |
| [PR #2 · Filtro, secciones y presentación](https://github.com/Logic563c/Taller_U2_Equipo_2/pull/2) | Jeremmy Vilaña (@JeremyAVG) | Cristian Mañay | Aprobó. El comentario en línea sobre `ResumenCotizacion.jsx` se publicó después de la fusión. | Sí, [a93d1fb](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/a93d1fb5b901b7ec361ff091d7e780a685221540). |

| # | Integrante | Síntoma | Causa | Solución |
|---|---|---|---|---|
| 1 | Amaro Caiza | GitHub CLI devolvía HTTP 401 al validar la cuenta desde Codex. | La credencial registrada no era utilizable en el contexto de ejecución de Codex. La causa interna quedó sin determinar. | Se verificó la autenticación desde PowerShell y se realizaron las operaciones remotas en esa terminal. |
| 2 | Amaro Caiza | Git rechazaba el acceso al repositorio con el mensaje `detected dubious ownership`. | La carpeta del proyecto había sido creada por un usuario de Windows distinto del usuario habitual. | Se configuró una excepción global de Git mediante `safe.directory`, limitada exclusivamente a `C:/Users/DELL/Desktop/Taller_U2_React`. Se conservó el historial de commits. |
| 3 | Cristian Mañay | axe-core marcaba `label-content-name-mismatch` en el enlace «Mi cotización» con 0, 1 y 2 servicios. | El texto visible quedaba como «Mi cotización0» porque los dos `span` iban juntos y el `aria-label` no contenía ese texto. | Se añadió `{' '}` entre los `span`, se conservó el `aria-label` y el diseño no cambió. Commit [03161c5](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/03161c5). |

## 7. Uso de IA

| Herramienta | Quién la usó | Para qué | Qué cambiamos |
|---|---|---|---|
| OpenAI Codex | Amaro Caiza | Apoyo en el diseño y la preparación de SVG, la implementación del catálogo y su persistencia en React, las pruebas en navegador, la auditoría y la documentación. | Se retiró la demostración de Vite, se integraron seis servicios con tarjetas y selección sin duplicados, y se probó la persistencia de la cotización. Se registraron las evidencias de la auditoría del catálogo en `b12ab92`, que no requirió correcciones de código. |
| ChatGPT | Amaro Caiza | Interpretar la consigna, planificar el desarrollo, organizar los componentes, preparar instrucciones para Codex, revisar la documentación y apoyar la solución de errores. | Se ordenaron las etapas del taller, el reparto propuesto de componentes y las instrucciones de trabajo para Codex. |
| Figma Agents | Amaro Caiza | Organizar visualmente las referencias importadas y preparar los apartados de escritorio, móvil, cotización, identidad visual y componentes. | Se estructuró el archivo de diseño con esos cinco apartados. La verificación de instancias y variantes nativas sigue pendiente. |
| Claude (Anthropic) | Cristian Mañay | Revisar los componentes propios con los ocho criterios, auditar con axe-core, preparar el PR #4 y redactar la revisión del PR #2 y esta documentación. | Se corrigió `Header.jsx` (commit [03161c5](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/03161c5)) y se actualizó la documentación con el estado real de `main`. |
| Por completar | Jeremmy Vilaña | Indicar las herramientas de IA que usó, o escribir «ninguna». | Por completar. |
