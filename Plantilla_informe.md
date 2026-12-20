# Taller colaborativo · TechSolutions

## 1. Datos

| Campo | Valor |
|---|---|
| Equipo | Equipo 2 · Moodle G2P1 · Universidad de las Fuerzas Armadas ESPE · Programación Integrativa de Componentes Web · Unidad 2 de React |
| Integrantes | Amaro Caiza · Jeremmy Vilaña · Cristian Mañay |
| Emprendimiento | TechSolutions ofrece servicios tecnológicos para personas y pequeñas empresas. La entrega parcial permite consultar y seleccionar servicios para una cotización. |
| Figma | [Diseño de TechSolutions](https://www.figma.com/design/JzhOZI5E0mjL4OLp5KlYnd/TechSolutions---Equipo-2---Taller-U2-React?node-id=0-1&t=4c5ZgCIckKTayLjI-1) |
| Repositorio | [Logic563c/Taller_U2_Equipo_2](https://github.com/Logic563c/Taller_U2_Equipo_2) |
| Commit de main revisado | Pendiente tras integrar los pull requests. El commit inicial del proyecto es [a9887f9](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/a9887f99fb75a7dc5d16be032fc25f689d24380f). |
| `npm run lint` en main | Pendiente para el `main` integrado. En la rama del catálogo, el lint y el build pasaron con Node portable `v22.24.0` en [b12ab92](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/b12ab927015934d0c2dcfe309af3fb6821d305b4). |

## 2. Reparto

| Integrante | Usuario de GitHub | Componentes a cargo | Rama de su pull request |
|---|---|---|---|
| Amaro Caiza | @Logic563c | `App`, `TarjetaServicio`, `CatalogoServicios`, `src/data/servicios.js` y sus CSS Modules. | `taller/catalogo-servicios` |
| | | | |
| | | | |
| | | | |

## 3. La app del emprendimiento

| Pregunta | Respuesta |
|---|---|
| Frames de Figma programados | Sección de catálogo de «01 - Inicio Desktop» y «02 - Inicio Mobile». Se verificaron las vistas a 1440 y 390 px. |
| Componentes (ver `MAPA_FIGMA.md`) | `App` monta el catálogo y administra la selección. `CatalogoServicios` recorre los datos y `TarjetaServicio` presenta cada servicio con su acción de agregar. |
| Qué parte del diseño no pudieron programar todavía y por qué | El encabezado y la portada definitivos, el filtro, el resumen de cotización y el pie quedan para la integración del equipo. La versión publicada del PR #1 recoge el catálogo con selección en memoria. La persistencia de R7 se verificó localmente en [c82822f](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/c82822fc8b1111557f644ae28e84b8c2d3962535). |

Dónde está cada requisito de la sección 3 de la tarea:

| Requisito | Cómo se ve en la app | Archivo(s) | Commit (enlace) |
|---|---|---|---|
| R1 Del diseño a componentes | Base React con Vite en español. El catálogo presenta seis servicios con datos separados del JSX. | `index.html`, `src/App.jsx`, `src/data/servicios.js` y `src/components/`. | [a9887f9](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/a9887f99fb75a7dc5d16be032fc25f689d24380f), [b12ab92](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/b12ab927015934d0c2dcfe309af3fb6821d305b4) |
| R2 La marca del emprendimiento (CSS Modules) | Paleta de TechSolutions, recursos SVG y tarjetas adaptables con CSS Modules. Se verificaron tres columnas a 1440 px, dos a 820 px y una a 390 px. | `src/index.css`, `src/App.module.css`, `TarjetaServicio.module.css`, `CatalogoServicios.module.css` y `src/assets/`. | [b12ab92](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/b12ab927015934d0c2dcfe309af3fb6821d305b4) |
| R3 El catálogo desde los datos | Seis tarjetas renderizadas con `map` y `key={servicio.id}`. El contenedor reutilizable `Seccion` queda pendiente. | `src/components/CatalogoServicios.jsx` y `src/data/servicios.js`. | [b12ab92](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/b12ab927015934d0c2dcfe309af3fb6821d305b4) |
| R4 La acción principal del negocio | «Agregar a cotización» actualiza la selección en `App`, cambia el botón a «Agregado» y evita duplicados. Captura `Taller_U2_Equipo_2_devtools.png` pendiente. | `src/App.jsx` y `src/components/TarjetaServicio.jsx`. | [b12ab92](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/b12ab927015934d0c2dcfe309af3fb6821d305b4) |
| R5 Lo que cambia según los datos | La tarjeta cambia a «Agregado» al seleccionar. El catálogo muestra «Sin resultados» cuando recibe una lista vacía. | `src/components/TarjetaServicio.jsx` y `src/components/CatalogoServicios.jsx`. | [b12ab92](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/b12ab927015934d0c2dcfe309af3fb6821d305b4) |
| R6 Filtro o búsqueda | Pendiente de integración. | — | — |
| R7 Un efecto útil | `useState(leerCotizacion)` valida y elimina duplicados en los identificadores guardados. `useEffect` guarda únicamente los identificadores bajo `techsolutions-cotizacion` con `[idsCotizacion]` como dependencia. La escritura no requiere limpieza. En Edge se comprobó que dos servicios conservan el estado «Agregado» tras recargar, que las acciones repetidas no duplican registros y que la selección sigue funcionando en memoria ante errores de almacenamiento. También se verificó la recuperación ante JSON inválido. | `src/App.jsx`. | [c82822f](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/c82822fc8b1111557f644ae28e84b8c2d3962535) |

La revisión con los 8 criterios está en `MAPA_FIGMA.md`, en la raíz del repositorio.

## 4. Aporte por integrante

Una fila por integrante: los requisitos en los que trabajó y lo que corrigió en la revisión de los 8 criterios.

| Integrante | Componente | Requisitos (R1 a R7) | Corrección de la revisión de 8 criterios | Commits |
|---|---|---|---|---|
| Amaro Caiza | `App`, `TarjetaServicio` y `CatalogoServicios`. Preparó la base de Vite, los recursos SVG, los CSS Modules y los datos del catálogo. | R1 y R2 en el catálogo. R3 en la lista con claves estables, R4 en la selección sin duplicados, R5 en los estados «Agregado» y «Sin resultados» y R7 en la persistencia de la cotización. | La revisión del catálogo en `b12ab92` no encontró errores que requirieran corrección. R7 se verificó por separado en la rama local. | [a9887f9](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/a9887f99fb75a7dc5d16be032fc25f689d24380f), [b12ab92](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/b12ab927015934d0c2dcfe309af3fb6821d305b4), [c82822f](https://github.com/Logic563c/Taller_U2_Equipo_2/commit/c82822fc8b1111557f644ae28e84b8c2d3962535) |
| | | | | |
| | | | | |
| | | | | |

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
| | | | | | |
| | | | | | |
| | | | | | |

## 6. Pull requests y dificultades

| Pull request | Autor | Revisó y aprobó | Comentario de la revisión (resumen) | Fusionado |
|---|---|---|---|---|
| [PR #1 · Catálogo de servicios](https://github.com/Logic563c/Taller_U2_Equipo_2/pull/1) | Amaro Caiza (@Logic563c) | Pendiente de revisión. | Pendiente. | PR abierto. |

| # | Integrante | Síntoma | Causa | Solución |
|---|---|---|---|---|
| 1 | Amaro Caiza | GitHub CLI devolvía HTTP 401 al validar la cuenta desde Codex. | La credencial registrada no era utilizable en el contexto de ejecución de Codex. La causa interna quedó sin determinar. | Se verificó la autenticación desde PowerShell y se realizaron las operaciones remotas en esa terminal. |
| 2 | Amaro Caiza | Git rechazaba el acceso al repositorio con el mensaje `detected dubious ownership`. | La carpeta del proyecto había sido creada por un usuario de Windows distinto del usuario habitual. | Se configuró una excepción global de Git mediante `safe.directory`, limitada exclusivamente a `C:/Users/DELL/Desktop/Taller_U2_React`. Se conservó el historial de commits. |

## 7. Uso de IA

| Herramienta | Quién la usó | Para qué | Qué cambiamos |
|---|---|---|---|
| OpenAI Codex | Amaro Caiza | Apoyo en el diseño y la preparación de SVG, la implementación del catálogo y su persistencia en React, las pruebas en navegador, la auditoría y la documentación. | Se retiró la demostración de Vite, se integraron seis servicios con tarjetas y selección sin duplicados, y se probó la persistencia de la cotización. Se registraron las evidencias de la auditoría del catálogo en `b12ab92`, que no requirió correcciones de código. |
| ChatGPT | Amaro Caiza | Interpretar la consigna, planificar el desarrollo, organizar los componentes, preparar instrucciones para Codex, revisar la documentación y apoyar la solución de errores. | Se ordenaron las etapas del taller, el reparto propuesto de componentes y las instrucciones de trabajo para Codex. |
| Figma Agents | Amaro Caiza | Organizar visualmente las referencias importadas y preparar los apartados de escritorio, móvil, cotización, identidad visual y componentes. | Se estructuró el archivo de diseño con esos cinco apartados. La verificación de instancias y variantes nativas sigue pendiente. |
