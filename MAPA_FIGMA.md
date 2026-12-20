# Mapa del diseño: de Figma a React

Equipo: 2 (grupo Moodle G2P1) · Emprendimiento: TechSolutions · Figma: [diseño oficial](https://www.figma.com/design/JzhOZI5E0mjL4OLp5KlYnd/TechSolutions---Equipo-2---Taller-U2-React?node-id=0-1&t=4c5ZgCIckKTayLjI-1)

Va en la raíz del repositorio. Se llena **antes de programar** y se actualiza al terminar. Universidad de las Fuerzas Armadas ESPE · Programación Integrativa de Componentes Web · Unidad 2 de React.

## 1. Pantalla

| Frame de Figma | Componente raíz | Qué ve el cliente (2 líneas) |
|---|---|---|
| `01 - Inicio Desktop` | `App` | Portada «Soluciones digitales a tu alcance», filtros y seis tarjetas en tres columnas a 1440 px.<br>Incluye cotización inicial vacía, presentación de TechSolutions y pie de página. |
| `02 - Inicio Mobile` | `App` | La misma pantalla a 390 px, con navegación en una fila propia, filtros en dos filas y tarjetas en una columna.<br>El catálogo y la cotización conservan las mismas acciones que en escritorio. |
| `03 - Estados Cotización` | `ResumenCotizacion` | Referencia del bloque de cotización de `App` en escritorio y móvil, en estado vacío y con selección.<br>El ejemplo incluye dos servicios y un total de 55.00 USD, con opciones para eliminar o vaciar. |
| `04 - Identidad visual` | — | Referencia de marca para toda la aplicación, respaldada por la guía y el SVG del logotipo.<br>El contenido exacto del frame queda por verificar en Figma. |
| `05 - Componentes` | — | Referencia de diseño indicada por el equipo, sin una pantalla propia en React.<br>El contenido del frame y su organización nativa quedan por verificar en Figma. |

## 2. Componentes

Una fila por componente de React. Lo que se repite en Figma (◇ componente con instancias) es un solo componente. El reparto de la tabla es una propuesta pendiente de validación por el equipo. Al no estar disponible la consulta directa de Figma, la columna de capas usa los identificadores de los cuatro SVG locales, contrastados con sus vistas PNG y `Guia_Estilos.md`. Quedan por verificar los nombres exactos de capa, los componentes nativos, las instancias, las variantes y el Auto Layout. `Logo` se comparte entre encabezado y pie. Los botones de agregar y eliminar se integran en sus respectivos componentes.

| Componente de Figma (capa) | Componente de React | Props (nombre: tipo) | ¿`children`? | ¿Se repite? | Dueño (integrante) |
|---|---|---|---|---|---|
| `techsolutions-escritorio`, `techsolutions-movil` | `App`<br>Compone la página y gestiona el filtro y la cotización. | Sin props externas. | No | No | Amaro Caiza |
| `encabezado` | `Header`<br>Presenta la marca, la navegación y el contador de la cotización. | `cantidadCotizada: number`. | No | No | Cristian Mañay |
| `hero` | `Hero`<br>Presenta el eslogan, la ilustración y el enlace al catálogo. | Sin props. | No | No | Jeremmy Vilaña |
| `catalogo-servicios`, `resumen-cotizacion` | `Seccion`<br>Agrupa contenido bajo un título y vincula el encabezado con `useId`. | `title: string`, `id: string`, `children: ReactNode`. | Sí | Sí, en catálogo y cotización | Jeremmy Vilaña |
| `filtros-categorias` | `FiltroCategoria`<br>Muestra las opciones y comunica el cambio de categoría. | `categorias: string[]`, `categoriaActiva: string`, `onCambiarCategoria: (categoria: string) => void`. | No | No, un grupo por catálogo | Jeremmy Vilaña |
| `servicio-soporte-remoto` y los otros cinco grupos de servicio | `TarjetaServicio`<br>Muestra los datos del servicio y comunica su selección. | `servicio: Servicio`, `agregado: boolean`, `onAgregar: (id: string) => void`. | No | Sí, una por servicio visible | Amaro Caiza |
| `tarjetas-de-servicio` | `CatalogoServicios`<br>Renderiza las tarjetas o el aviso sin resultados. | `servicios: Servicio[]`, `idsCotizacion: string[]`, `onAgregar: (id: string) => void`. | No | No, un catálogo por pantalla | Amaro Caiza |
| `resumen-cotizacion`, `estado-cotizacion-vacia`, `estado-cotizacion-con-servicios`, `estado-cotizacion-movil-con-servicios` | `ResumenCotizacion`<br>Muestra el estado vacío o la lista, la cantidad y el total. Recibe las acciones de eliminación y vaciado. | `serviciosCotizados: Servicio[]`, `total: number`, `onEliminar: (id: string) => void`, `onVaciar: () => void`. | No | No, un resumen con dos estados | Cristian Mañay |
| `elemento-soporte-remoto` y `elemento-movil-soporte-remoto`, entre otros | `ItemCotizacion`<br>Presenta el nombre y el precio individual y comunica la eliminación. | `servicio: Servicio`, `onEliminar: (id: string) => void`. | No | Sí, uno por servicio cotizado | Cristian Mañay |
| `nosotros` | `Nosotros`<br>Presenta a TechSolutions y a su público. | Sin props. | No | No | Jeremmy Vilaña |
| `pie-de-pagina` | `Footer`<br>Muestra la marca, los enlaces internos y los derechos reservados de 2026. | Sin props. | No | No | Cristian Mañay |
| `marca-techsolutions` y `marca-techsolutions-2` | `Logo`<br>Comparte la marca vectorial con el nombre accesible TechSolutions. | Sin props. | No | Sí, en encabezado y pie | Cristian Mañay |

## 3. Datos y acción principal

| Pregunta | Respuesta |
|---|---|
| ¿Qué ofrece el emprendimiento y en qué archivo de `src/data/` están esos datos? (R1, R3) | TechSolutions ofrece servicios tecnológicos para personas y pequeñas empresas. La app de React conservará Vite, JavaScript y `lang="es"`. `src/data/servicios.js` contendrá los seis registros del catálogo académico. `Servicio` representa un objeto con `id: string`, `nombre: string`, `categoria: string`, `descripcion: string`, `precio: number` en USD e `icono: string`. Las descripciones y los iconos se tomarán del diseño.<br>**Soporte técnico** · Soporte técnico remoto (15.00 USD) y Mantenimiento preventivo (25.00 USD).<br>**Desarrollo web** · Desarrollo de página web (150.00 USD).<br>**Redes** · Configuración de redes (40.00 USD).<br>**Seguridad** · Configuración de antivirus (20.00 USD).<br>**Nube** · Almacenamiento en la nube (30.00 USD). |
| ¿Qué campo de cada elemento es su `key`? (no el índice) | Cada tarjeta y cada ítem de la cotización se renderizarán con `map` y `key={servicio.id}`. El identificador será estable y único, como `soporte-remoto`. `Seccion` se usará para «Nuestros servicios» y «Mi cotización» con `title` y `children`. Recibirá un `id` para el enlace interno y creará con `useId` el identificador del título asociado mediante `aria-labelledby`. |
| ¿Cuál es la acción principal del negocio? (el botón, R4) | Agregar un servicio a la cotización con `<button type="button">` y `onClick`. Los botones repetidos tendrán nombres accesibles específicos, como «Agregar Soporte técnico remoto a cotización» y «Eliminar Soporte técnico remoto de la cotización». |
| ¿Qué cambia en la pantalla después y quién es el dueño de ese dato? | Amaro Caiza integrará la lógica en `App` según el reparto propuesto. `App` será dueño de `idsCotizacion` y de `categoriaActiva`. Al agregar, eliminar o vaciar, reemplazará el arreglo sin mutarlo. La actualización comprobará el `id` para impedir duplicados. De la misma selección se calcularán los servicios, la cantidad y el total en centavos, mostrado en USD. `Header` y `ResumenCotizacion` se actualizarán juntos. |
| ¿Qué prop de evento sube el aviso (`onAlgo`) y qué otro componente muestra el resultado? | `TarjetaServicio` comunica `onAgregar(id)` a `App` a través de `CatalogoServicios`. `ItemCotizacion` comunica `onEliminar(id)` a `App` a través de `ResumenCotizacion`, que también llama a `onVaciar()`. El resumen mantiene una región `aria-live="polite"` para anunciar el cambio de cantidad y total. `Header` muestra el contador de la misma selección. |
| ¿Qué parte cambia según los datos (agotado, vacío, sin resultados…)? (R5) | La cotización vacía muestra el mensaje y el acceso al catálogo. Con selección, muestra los servicios, sus precios, las acciones y el total. La referencia local suma 15.00 + 40.00 = 55.00 USD para dos servicios. Se prevén un estado «Agregado a cotización» en la tarjeta y un mensaje «Sin resultados» si el filtro devuelve una lista vacía. Ambos estados quedan por confirmar en Figma y carecen de una maqueta local. |
| ¿Cómo se filtra la lista y con qué control (`aria-pressed`, `select`, `input`)? (R6) | Las opciones son Todos, Soporte técnico, Desarrollo web, Redes, Seguridad y Nube. `FiltroCategoria` usa botones con `aria-pressed` y comunica `onCambiarCategoria(categoria)`. `App` guarda la categoría activa y calcula la lista visible con `filter` durante el renderizado. «Todos» muestra el catálogo completo. |
| ¿Qué efecto tiene la app, cuáles son sus dependencias y si lleva limpieza? (R7) | Persistir `idsCotizacion` en `localStorage`. El inicializador de `useState` recuperará los identificadores válidos y únicos o devolverá la selección vacía. `useEffect` guardará la selección con `[idsCotizacion]` como dependencia. La escritura es síncrona y no crea suscripciones ni temporizadores que requieran limpieza. |

## 4. Estilos de la marca (R2)

| Pregunta | Respuesta |
|---|---|
| Colores, tipografías y espaciados de la marca (variable CSS → valor) | En `src/index.css`, las variables de color serán `--color-principal` → `#1F3A5F`, `--color-acento` → `#2F6FED`, `--color-fondo` → `#F8FAFC`, `--color-superficie` → `#FFFFFF`, `--color-borde` → `#CFD8E3`, `--color-texto` → `#1F2937`, `--color-texto-secundario` → `#4A5C73`, `--color-enlace` → `#1D50B5`, `--color-boton-secundario` → `#E8F0FF`, `--color-hero` → `#EAF2FF`, `--color-cotizacion` → `#EDF3FB`, `--color-eliminar` → `#9C3232` y `--color-texto-sobre-principal` → `#DFEAFC`.<br>`--fuente-base` → `Inter, "Segoe UI", sans-serif`. La portada usa 61 px en escritorio y 32 px en móvil. `--espacio-base` → `8px`, con ajustes de 4 px. `--radio-control` → `12px` y `--radio-panel` → `16px`. Sombras suaves y objetivos táctiles de al menos 44 px. |
| Qué Auto layout pasa a `flex` y cuál a `grid` | Se propone CSS Grid para el catálogo, con tres columnas a 1440 px y una a 390 px. En escritorio el contenedor mide hasta 1200 px, con retícula de referencia de 12 columnas y calles de 24 px. En móvil hay márgenes de 20 px y 16 px entre tarjetas. Se usará Flexbox en navegación, botones, filtros con salto de línea, filas de cotización y distribución de portada y pie. La portada se apila en móvil. El Auto Layout de Figma queda por verificar. |
| Módulo de cada componente y sus clases (por ejemplo `ProductCard.module.css` → `.card`, usado como `className={styles.card}`) | Un archivo `.module.css` por componente y un archivo JSX por componente en `src/components/`, con `App.jsx` en `src/`. `App.module.css` → `.pagina`, `Header.module.css` → `.encabezado`, `Hero.module.css` → `.hero`, `Seccion.module.css` → `.seccion`, `FiltroCategoria.module.css` → `.filtros`, `TarjetaServicio.module.css` → `.tarjeta`, `CatalogoServicios.module.css` → `.rejilla`, `ResumenCotizacion.module.css` → `.resumen`, `ItemCotizacion.module.css` → `.item`, `Nosotros.module.css` → `.nosotros`, `Footer.module.css` → `.pie` y `Logo.module.css` → `.marca`. Ejemplo de uso `className={styles.tarjeta}` con variables mediante `var(--color-superficie)`. |
| Contraste del texto principal (DevTools) | Objetivo mínimo de 4.5:1. La guía reporta cálculos de 11.48:1 para blanco sobre azul principal, 6.40:1 para azul de enlaces sobre el fondo de botones secundarios y 6.07:1 como mínimo de las maquetas. La comprobación en DevTools queda pendiente para la interfaz implementada. El foco con `:focus-visible` tendrá un contorno de 2 px y una separación de 2 px. |

## 5. Revisión con los 8 criterios (al terminar la parte A)

Cada integrante revisa **sus** componentes. «Antes» es lo que tenían (cópienlo literal), «Después» la corrección y el commit.

| # | Criterio | Componente | Antes | Después (commit) |
|---|---|---|---|---|
| 1 | Nombres: PascalCase del negocio, no el nombre de la capa (`Frame23`) | Todos los componentes | Pendiente | Pendiente |
| 2 | Props: el nombre del dato o un objeto | `TarjetaServicio` e `ItemCotizacion` | Pendiente | Pendiente |
| 3 | Pureza: los datos llegan por props | `CatalogoServicios` y `ResumenCotizacion` | Pendiente | Pendiente |
| 4 | Contenedores y listas: `children`; listas con `map` y `key` estable | `Seccion`, `CatalogoServicios` y `ResumenCotizacion` | Pendiente | Pendiente |
| 5 | Semántica: `header`, `main`, `section`, `article`, `button` | `Header`, `App`, `Seccion`, `TarjetaServicio` y `Footer` | Pendiente | Pendiente |
| 6 | ARIA e imágenes: `alt`, nombre accesible, `id` con `useId`, botones repetidos con nombre propio, `aria-pressed` | `Seccion`, `FiltroCategoria`, `TarjetaServicio`, `ItemCotizacion` y `Logo` | Pendiente | Pendiente |
| 7 | Estado y efectos: en su dueño, reemplazado y no mutado; lo que se calcula no se guarda; efectos con dependencias y limpieza | `App` y `ResumenCotizacion` | Pendiente | Pendiente |
| 8 | Archivos: un componente por archivo, rutas con `./`, datos en `src/data/`, un `.module.css` por componente | `src/components/`, `src/data/servicios.js` y módulos CSS | Pendiente | Pendiente |
