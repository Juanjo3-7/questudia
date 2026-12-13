/* =========================================================
   TEMARIO: Diseño de Interfaces Web (examen 16/12/2026)
   Fuente: "Guía completa de estudio" de Juanjo (capítulos 1-6 + prácticas).
   Este archivo SOLO tiene datos. La lógica está en app.js.
   ========================================================= */

var ASIGNATURA = {
  id: 'diw',
  nombre: 'Diseño de Interfaces Web',
  examen: '2026-12-16T20:45:00',
  formato: '30 preguntas tipo test + 5 de desarrollo · 90 minutos',
  corto: 'Interfaces',
  fecha: 'miércoles 16 dic, 20:45',
  reparto: 'Reparto: 45 min test, 35 min desarrollo y 10 min para repasar.',
  fuente: 'tu guía de estudio de Interfaces (capítulos 1-6 y prácticas)',
  buscarEj: 'flexbox, alt, col-md…',
  simN: 30, simMin: 45, simPorMod: 3,
  simNota: 'el tiempo que te recomienda tu guía para la parte tipo test',
  desaTitulo: 'Desarrollo',
  desaIntro: 'En el examen hay 5 y unos 35 minutos: unos 7 minutos por pregunta. Escribe, y después comprueba qué puntos clave has puesto.'
};

/* ---------- MÓDULOS (capítulos) ---------- */
var MODULOS = [
  { id: 'c1', n: 1, titulo: 'Fundamentos del diseño', sub: 'HCI, usabilidad, UX/UI, color y herramientas', prioridad: 'Media-alta' },
  { id: 'c2', n: 2, titulo: 'Guía de estilos y HTML', sub: 'Identidad, prototipos, HTML, formularios, tablas y casos de uso', prioridad: 'Alta' },
  { id: 'c3', n: 3, titulo: 'CSS: selectores y responsive', sub: 'Sintaxis, unidades, selectores, texto, BEM y media queries', prioridad: 'Alta' },
  { id: 'c4', n: 4, titulo: 'Cajas, posición y layout', sub: 'Box Model, display, position, float, Flexbox y Grid', prioridad: 'Alta' },
  { id: 'c5', n: 5, titulo: 'Bootstrap', sub: 'Grid de 12 columnas, utilidades, componentes e iconos', prioridad: 'Alta' },
  { id: 'c6', n: 6, titulo: 'Multimedia para la web', sub: 'Formatos, srcset, picture, video, audio e iframe', prioridad: 'Alta' },
  { id: 'pr', n: 7, titulo: 'Prácticas ComparteMiMesa', sub: 'Flujo completo, CSS real, Bootstrap y multimedia', prioridad: 'Muy alta' }
];

/* ---------- TEORÍA (resumen por módulo) ----------
   Cada bloque: t = título, p = puntos clave, code = ejemplo opcional */
var TEORIA = {
  c1: [
    { t: 'Interfaz y HCI', p: [
      'Una <b>interfaz</b> es el medio por el que una persona se comunica con un sistema: navegación, contenido, controles y respuestas.',
      '<b>HCI</b> (Interacción Persona-Ordenador) estudia cómo interactúan las personas con los sistemas. Hay que tener en cuenta hábitos, necesidades, capacidades y contexto del usuario.',
      'Diseñar no es solo que sea bonito: la persona tiene que completar tareas con claridad.'
    ]},
    { t: 'Principios de usabilidad', p: [
      '<b>Reducir carga cognitiva:</b> no obligar a recordar ni aprender patrones nuevos. Menús reconocibles y nombres claros.',
      '<b>Simplificar flujos:</b> menos pasos para completar una tarea (compra sencilla).',
      '<b>Prevenir y gestionar errores:</b> indicar qué campo falta y cómo corregirlo.',
      '<b>Feedback:</b> el sistema comunica el resultado: «Pedido guardado correctamente».'
    ]},
    { t: 'Componentes de una interfaz', p: [
      '<b>Navegación:</b> cabecera, menú principal, menú lateral, enlaces, migas de pan.',
      '<b>Contenido:</b> titulares, texto, imágenes, tarjetas, tablas, vídeos.',
      '<b>Interacción:</b> formularios, botones, selectores, controles.',
      '<b>Semántica HTML5:</b> header, nav, main, section, article, aside, footer.'
    ]},
    { t: 'UX frente a UI', p: [
      '<b>UX</b> (experiencia de usuario): necesidades, tareas, navegación, facilidad de uso y satisfacción. Pregunta: <i>¿es fácil y lógico usarlo?</i>',
      '<b>UI</b> (interfaz de usuario): aspecto, colores, tipografía, botones, espaciado, estados y microinteracciones. Pregunta: <i>¿cómo se ve?</i>'
    ]},
    { t: 'Proceso de diseño en 4 pasos', p: [
      '1. <b>Investigación del usuario</b> → requisitos y objetivos.',
      '2. <b>Diseño de la interfaz</b> → mapa de navegación y guía de estilos.',
      '3. <b>Prototipos</b> → boceto en MockFlow y prototipo en Figma.',
      '4. <b>Validación de usabilidad</b> → pruebas, feedback e iteraciones.'
    ]},
    { t: 'SEO', p: [
      'Mejora la comprensión y visibilidad en buscadores: maquetación limpia, encabezados, meta descripciones, palabras clave, títulos y enlaces.',
      'El HTML semántico describe la función de cada zona del documento.'
    ]},
    { t: 'Teoría del color', p: [
      '<b>Regla 60-30-10:</b> 60 % dominante (fondos), 30 % secundario (cabeceras, tarjetas), 10 % acento (botones, precios, avisos).',
      '<b>Armonías:</b> complementarios (opuestos, contraste fuerte), análogos (próximos, continuidad), tríada (tres equilibrados), monocromática (un color con distinta luminosidad/saturación).',
      '<b>Formatos:</b> HEX y RGB (digital), RGBA (con alfa/transparencia), HSL/HSLA (tono, saturación, luminosidad), CMYK (impresión), Pantone (colores directos).',
      'Generadores: htmlcolorcodes.com y coolors.co.'
    ]},
    { t: 'Bocetos y herramientas', p: [
      'Un <b>boceto o wireframe</b> muestra la estructura sin detalles gráficos: navegación, titular, bloques, formularios, pie.',
      '<b>MockFlow</b> estructura la interfaz antes de programar; <b>VS Code</b> edita el HTML y CSS real.',
      'Extensiones de VS Code: css-auto-prefix (prefijos), IntelliSense for CSS class names (autocompletar clases), CSS Navigation (ir a la definición), Live Sass Compiler (Sass → CSS).'
    ]}
  ],
  c2: [
    { t: 'Guía de estilos e identidad visual', p: [
      'Documenta las reglas visuales de una marca: <b>coherencia</b>, <b>rapidez</b> al diseñar y <b>proteger la identidad</b>.',
      '<b>Logotipo:</b> símbolo + tipografía, con versión en color y en blanco y negro. <b>Isotipo:</b> solo el símbolo, sirve de icono.',
      '<b>Usos correctos:</b> alto contraste, área libre y proporciones originales. <b>Incorrectos:</b> deformar, estirar, rotar, cambiar colores, sombras no autorizadas.',
      'Herramientas de logos: Namecheap Logo Maker, Looka, Adobe Express.'
    ]},
    { t: 'Paleta, tipografía y estados', p: [
      'La guía fija colores con sus códigos, fuentes, tamaños, pesos y colores de texto (Google Fonts).',
      'Ejemplo de los apuntes: <b>H1 48 px Bold</b>, <b>H2 24 px SemiBold</b>, <b>cuerpo 18 px Regular</b>.',
      'Botones con aspecto, tamaño, márgenes y estados <b>hover</b> y <b>focus</b>.',
      'Herramientas: PicPick, ColorZilla, PageRuler, Web Developer Tool.'
    ]},
    { t: 'Niveles de prototipado', p: [
      '<b>Sketching</b> (muy baja fidelidad): papel, lápiz, pizarra.',
      '<b>Wireframing</b> (baja-media): estructura y jerarquía. MockFlow, Balsamiq, Wireframe.cc.',
      '<b>Prototipo interactivo</b> (media-alta): simula navegación. Figma, Penpot, ProtoPie, Axure, Proto.io, Framer.',
      'Un prototipo permite enseñar la idea, recibir feedback y cambiar antes de programar.'
    ]},
    { t: 'HTML y XML', p: [
      '<b>HTML</b> estructura documentos web; <b>XML</b> representa datos estructurados (ej.: sitemaps).',
      '<b>DOCTYPE</b> declara HTML5; <b>head</b> = metadatos, título, enlaces; <b>body</b> = contenido visible.',
      '<b>img:</b> src (ruta), alt (descripción, accesibilidad), width/height, title (info extra). <b>a:</b> href (destino). Ruta absoluta = dirección completa; relativa = desde el proyecto.',
      'Listas: <b>ol</b> (ordenada), <b>ul</b> (desordenada), <b>li</b> (elemento). <b>div</b> = contenedor genérico sin significado. <b>frameset</b> está obsoleto.'
    ], code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Mi página</title>
</head>
<body>
  <header>…</header> <nav>…</nav> <main>…</main> <footer>…</footer>
</body>
</html>` },
    { t: 'Formularios', p: [
      '<b>form</b> agrupa controles; <b>action</b> = a dónde se envían los datos; <b>method</b> = método HTTP (GET o POST).',
      'Inputs: text, password, email, number, tel, checkbox, radio, submit, reset. Además: <b>select/option</b>, <b>textarea</b> (multilínea), <b>button</b>.',
      '<b>label for="x"</b> se asocia al control con <b>id="x"</b>.'
    ], code: `<form action="procesar.php" method="post">
  <label for="correo">Correo</label>
  <input id="correo" name="correo" type="email" required>
  <button type="submit">Enviar</button>
</form>` },
    { t: 'Tablas', p: [
      '<b>table</b> tabla, <b>tr</b> fila, <b>th</b> celda de encabezado, <b>td</b> celda de datos.',
      '<b>thead / tbody / tfoot</b> agrupan cabecera, cuerpo y pie; <b>caption</b> da título.',
      '<b>colspan</b> ocupa varias columnas; <b>rowspan</b> varias filas.'
    ]},
    { t: 'Figma y casos de uso', p: [
      '<b>Figma:</b> plataforma colaborativa en la nube para interfaces, prototipos y sistemas de diseño en tiempo real.',
      '<b>Casos de uso:</b> actores externos (personas, roles o sistemas: Administrador, Cliente, Pasarela de Pago…) y funciones del sistema.',
      '<b>include</b> = comportamiento obligatorio incluido. <b>extend</b> = comportamiento opcional o condicionado.',
      '<b>CRUD:</b> Create, Read, Update, Delete. Herramientas: Draw.io (Diagrams.net) y Creately.'
    ]}
  ],
  c3: [
    { t: 'Sintaxis y unidades', p: [
      'Regla = <b>selector</b> + bloque de <b>declaraciones</b> (propiedad: valor;).',
      '<b>px</b> fija; <b>em</b> relativa a la fuente del contexto; <b>rem</b> relativa a la fuente raíz; <b>%</b> relativa al elemento de referencia; <b>vw/vh</b> % del ancho/alto de la ventana; in, cm, mm, pt, pc físicas.',
      'Imágenes responsive: <b>max-width: 100%</b>. Colores: nombre, HEX, RGB/RGBA, HSL/HSLA.'
    ], code: `h1 {              /* selector */
  color: #203C35;  /* propiedad: valor */
  font-size: 2rem;
}` },
    { t: 'Formas de incluir CSS', p: [
      '<b>Inline</b> (atributo style): evitarlo. <b>Interno</b> (&lt;style&gt; en head): una página concreta. <b>Externo</b> (archivo .css con &lt;link&gt;): <b>recomendado</b>.',
      'La prioridad depende de la <b>cascada</b>, el origen, la <b>especificidad</b> y el orden. <b>!important</b> fuerza prioridad: no abusar.'
    ], code: `<link rel="stylesheet" href="css/estilos.css">` },
    { t: 'Selectores', p: [
      '<b>p</b> etiqueta · <b>.tarjeta</b> clase · <b>#principal</b> id · <b>*</b> universal.',
      '<b>nav a</b> descendiente (cualquier profundidad) · <b>nav &gt; a</b> hijo directo · <b>h2 + p</b> hermano adyacente (el primer p justo después).',
      '<b>input[type="text"]</b> atributo · <b>.boton.activo</b> elemento con las dos clases.',
      'Pseudoclases: <b>:link</b> no visitado, <b>:visited</b> visitado, <b>:hover</b> puntero encima, <b>:active</b> al hacer clic, <b>:focus</b> con el foco (teclado).'
    ]},
    { t: 'Texto, fondos, listas y tablas', p: [
      'text-align, line-height (interlineado), text-decoration, text-indent (sangría), letter-spacing / word-spacing, text-transform (mayúsculas…), vertical-align, font-family/size/weight/style.',
      'Fuentes con Google Fonts o <b>@font-face</b>, siempre con <b>fuentes de reserva</b> (fallbacks).',
      'Fondos: background-color, -image, -position, -repeat, -attachment, -size y opacity. Listas: list-style-type, -image, -position.',
      'Tablas: <b>border-collapse</b> (unir bordes), border-spacing, padding. Filas cebra: <b>tr:nth-child(even)</b>.'
    ]},
    { t: 'Buenas prácticas y BEM', p: [
      'Código indentado, etiquetas cerradas, meta charset y viewport, HTML semántico sin «divitis», alt en imágenes, CSS externo, carpetas css/ e img/, no abusar de !important.',
      '<b>BEM</b> = Bloque__Elemento--Modificador: <b>.tarjeta</b> (bloque), <b>.tarjeta__titulo</b> (elemento), <b>.tarjeta--destacada</b> (modificador).'
    ]},
    { t: 'Responsive y adaptive', p: [
      '<b>RWD:</b> misma estructura que se adapta con CSS flexible, Grid/Flexbox, imágenes fluidas y media queries.',
      '<b>Mobile First:</b> empezar por el móvil y añadir mejoras al crecer la pantalla.',
      '<b>URL común</b> (misma URL + CSS), <b>Dynamic Serving</b> (misma URL, HTML distinto según dispositivo), <b>Separate Mobile</b> (URL distinta para móvil).',
      'Una <b>media query</b> aplica reglas cuando se cumple una condición (ej.: max-width).'
    ], code: `.tarjetas { display: grid; grid-template-columns: repeat(3, 1fr); }
@media (max-width: 1000px) { .tarjetas { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 600px)  { .tarjetas { grid-template-columns: 1fr; } }` },
    { t: 'Ámbitos de CSS e imágenes', p: [
      'Electron/Tauri (VS Code, Slack, Discord, Spotify), Qt Style Sheets (OBS, VLC), Flexbox/Yoga (Instagram, Airbnb, UberEats), Unity USS/RmlUi (HUD de videojuegos).',
      'Optimizar imágenes: dimensiones, peso, compresión (imagecompressor.com), <b>srcset</b>, <b>picture/source</b>, <b>alt</b>. Iconos: Font Awesome y Material Symbols.'
    ]}
  ],
  c4: [
    { t: 'Box Model', p: [
      'De dentro a fuera: <b>content</b> → <b>padding</b> (relleno interno) → <b>border</b> → <b>margin</b> (separación exterior).',
      'Shorthand: 1 valor = 4 lados · 2 = arriba/abajo e izquierda/derecha · 3 = arriba, lados, abajo · 4 = <b>arriba, derecha, abajo, izquierda</b> (reloj).',
      'Centrar un bloque: darle ancho y <b>margin: 0 auto</b>.'
    ]},
    { t: 'content-box vs border-box', p: [
      '<b>content-box</b> (por defecto): width es solo el contenido; padding y borde se <b>suman</b>.',
      '<b>border-box:</b> width <b>incluye</b> contenido, padding y borde. Muy usado: <b>* { box-sizing: border-box; }</b>'
    ], code: `/* content-box: 200 + 20·2 + 2·2 = 244px */
.a { width:200px; padding:20px; border:2px solid; box-sizing:content-box; }
/* border-box: total = 200px */
.b { width:200px; padding:20px; border:2px solid; box-sizing:border-box; }` },
    { t: 'display, visibility y overflow', p: [
      '<b>display:</b> block, inline, inline-block, none. <b>none</b> quita el elemento y <b>no</b> reserva espacio.',
      '<b>visibility: hidden</b> lo oculta pero <b>mantiene el hueco</b>.',
      '<b>overflow:</b> visible, hidden, scroll, auto (qué pasa cuando el contenido no cabe).'
    ]},
    { t: 'position y z-index', p: [
      '<b>static:</b> por defecto, flujo normal. <b>relative:</b> se desplaza desde su sitio y <b>conserva su hueco</b>; sirve de referencia a hijos absolute.',
      '<b>absolute:</b> sale del flujo y se coloca respecto al <b>ancestro posicionado más cercano</b>.',
      '<b>fixed:</b> respecto a la <b>ventana</b>; se queda fijo al hacer scroll.',
      '<b>z-index:</b> orden de apilamiento (eje Z) dentro de un contexto de apilamiento.'
    ]},
    { t: 'float y clear', p: [
      '<b>float: left/right</b>: se usaba para columnas o para rodear imágenes con texto.',
      '<b>clear: left/right/both</b>: evita que un elemento quede afectado por flotantes. Hoy se prefiere Flexbox y Grid.'
    ]},
    { t: 'Flexbox (una dimensión)', p: [
      'Se activa con <b>display: flex</b> en el <b>padre</b>; sus hijos directos son flex-items.',
      '<b>flex-direction</b> (row, column…), <b>flex-wrap</b> (wrap/nowrap), <b>flex-flow</b> (atajo).',
      '<b>justify-content</b> → eje <b>principal</b>. <b>align-items</b> → eje <b>transversal</b>. <b>align-content</b> → varias líneas con wrap.',
      'Hijos: <b>flex-basis</b> (tamaño inicial), <b>flex-grow</b> (crecer, por defecto 0), <b>flex: 1</b> (repartir igual), <b>order</b> (orden visual), <b>align-self</b>.'
    ], code: `.contenedor {
  display: flex; flex-wrap: wrap;
  justify-content: space-between; align-items: center; gap: 1rem;
}
.item { flex: 1; }` },
    { t: 'Grid (dos dimensiones)', p: [
      'Se activa con <b>display: grid</b>. Controla <b>filas y columnas a la vez</b>.',
      '<b>grid-template-columns / rows</b>, <b>gap</b>, unidad <b>fr</b> (reparte el espacio), <b>repeat(n, tamaño)</b>, grid-auto-rows.',
      '<b>grid-column / grid-row</b> (abarcar celdas), <b>grid-template-areas + grid-area</b> (zonas con nombre).',
      '<b>Flexbox</b>: menús y componentes en línea. <b>Grid</b>: layouts de página y galerías.'
    ], code: `.layout {
  display: grid;
  grid-template-columns: 180px 1fr;
  grid-template-areas: "nav main";
}
nav  { grid-area: nav; }
main { grid-area: main; }` }
  ],
  c5: [
    { t: 'Qué es Bootstrap', p: [
      'Framework de interfaces con estilos, retícula y componentes. Creado por <b>Mark Otto y Jacob Thornton</b> en <b>Twitter, 2011</b>. Usa HTML, CSS, Sass (LESS en la v3) y JavaScript.',
      '<b>Ventajas:</b> rapidez, componentes reutilizables, consistencia, documentación, comunidad. <b>Inconvenientes:</b> peso si se incluye todo y webs que se parecen si no se personaliza.'
    ]},
    { t: 'CDN o local', p: [
      '<b>CDN:</b> se enlazan archivos alojados fuera. Rápido para empezar.',
      '<b>Local:</b> los archivos se guardan <b>dentro del proyecto</b>. Usar versiones <b>.min.css y .min.js</b>.',
      'En la práctica: <b>vendor/bootstrap/</b> con bootstrap.min.css y bootstrap.bundle.min.js → integración local.'
    ]},
    { t: 'Grid de Bootstrap', p: [
      'Retícula de <b>12 columnas</b> y 6 tamaños: xs (base), <b>sm, md, lg, xl, xxl</b>.',
      '<b>.container</b> ancho máximo que cambia; <b>.container-fluid</b> 100 % siempre; <b>.row</b> fila con columnas.',
      '<b>.col-md-4</b> = 4 de 12 columnas desde md. <b>.offset-md-2</b> deja 2 columnas libres. <b>.order-1</b> cambia el orden.',
      '<b>col-12 col-md-6 col-lg-4</b> → 1 por fila en móvil, 2 desde md, 3 desde lg.'
    ], code: `<div class="container">
  <div class="row g-4">
    <div class="col-12 col-md-6 col-lg-4">…</div>
  </div>
</div>` },
    { t: 'Clases utilitarias', p: [
      'Colores: <b>.bg-</b> fondo, <b>.text-</b> texto, <b>.border-</b> borde + primary (azul), secondary (gris), success (verde), danger (rojo), warning (amarillo), info (cian), light, dark, white, muted (solo texto).',
      'Texto: <b>display-1…6</b> títulos grandes, <b>lead</b>, <b>small</b>, text-start/center/end, text-uppercase/lowercase/capitalize.',
      'Espaciado <b>{propiedad}{lado}-{tamaño}</b>: p-2, <b>mb-3</b> (margin-bottom 3), <b>py-5</b> (padding arriba y abajo 5).',
      'Bordes: border, border-top…, border-1…5, border-opacity. Redondeo: rounded, rounded-0…5, rounded-circle, <b>rounded-pill</b>.'
    ]},
    { t: 'Componentes e iconos', p: [
      '<b>Navbar</b> (menú que colapsa), <b>Card</b> (tarjeta), <b>Buttons</b> (btn btn-primary), <b>Forms</b> (form-label, form-control), <b>Carousel</b>, <b>List group</b>, <b>Alert</b> (aviso), <b>Accordion</b> (desplegables, FAQ), <b>Badge</b> (etiqueta pequeña), <b>Progress</b> (barra de porcentaje).',
      '<b>Bootstrap Icons</b> es una biblioteca de iconos SVG aparte: <b>&lt;i class="bi bi-whatsapp"&gt;&lt;/i&gt;</b>.',
      'No confundir una <b>utilidad</b> (.text-center) con un <b>componente</b> (navbar, carousel).'
    ]}
  ],
  c6: [
    { t: 'Aviso sobre la fuente', p: [
      'En tus apuntes no hay un tema 6 completo: este módulo es un <b>complemento</b> para RA3 y RA4 basado en lo que sí aparece (img, srcset, picture, iframe) y en la práctica. Contrástalo con el aula virtual.'
    ]},
    { t: 'RA3 · Preparar imágenes', p: [
      '<b>JPEG:</b> con pérdida, fotos, sin transparencia. <b>PNG:</b> sin pérdida, con transparencia, archivos grandes. <b>SVG:</b> vectorial (XML), logos e iconos. <b>WebP:</b> moderno, buen equilibrio calidad/peso. <b>GIF:</b> paleta limitada, animaciones simples.',
      'Revisar <b>dimensiones, peso, resolución, proporción</b> (object-fit: <b>cover</b> rellena recortando, <b>contain</b> muestra completa), <b>accesibilidad</b> (alt; decorativas alt="") y <b>organización</b> (img/).'
    ]},
    { t: 'Imágenes adaptables', p: [
      '<b>srcset</b> ofrece varias versiones; <b>sizes</b> dice cuánto ocupará; el navegador elige. <b>loading="lazy"</b> retrasa las que no se ven.',
      '<b>picture + source</b> con media="…" elige recursos distintos; el <b>img</b> final es la alternativa y lleva el alt.'
    ], code: `<picture>
  <source media="(max-width: 600px)" srcset="img/banner-movil.webp">
  <img src="img/banner.webp" alt="Personas jugando juntas">
</picture>` },
    { t: 'RA4 · Vídeo, audio e iframe', p: [
      '<b>video</b>: reproductor nativo; <b>controls</b> muestra controles; <b>poster</b> imagen previa; <b>source</b> formatos alternativos; el texto interior es la alternativa.',
      '<b>audio</b> con controls y source (type="audio/mpeg" para mp3). No reproducir audio de forma inesperada.',
      '<b>iframe</b> incrusta contenido externo (YouTube con <b>youtube-nocookie.com/embed/…</b>), con <b>title</b> descriptivo y contenedor responsive 16:9.',
      '<b>video</b> = archivo propio. <b>iframe</b> = reproductor de un proveedor externo.'
    ], code: `<video controls width="640" poster="img/miniatura.jpg">
  <source src="video/demo.mp4" type="video/mp4">
  Tu navegador no puede reproducir este vídeo.
</video>` }
  ],
  pr: [
    { t: 'Las dos entregas', p: [
      '<b>ComparteMiMesa</b> (inicial): index, home, pedidos, guía de estilos, boceto y prototipo, con CSS común.',
      '<b>Practica2</b> (actualizada): añade landing <b>Black Friday</b>, recursos/licencias, CSS por página, <b>variables</b>, <b>Bootstrap</b> e iconos locales, prototipos escritorio/tablet/móvil.'
    ]},
    { t: 'Flujo completo (lo más preguntable)', p: [
      '1. <b>Boceto</b> en MockFlow (escritorio y responsive) → 2. <b>Prototipo</b> en Figma → 3. <b>Guía de estilos</b> → 4. <b>Implementación</b> HTML5 + CSS (+ Bootstrap en Black Friday) → 5. <b>Revisión</b> y recursos/licencias.'
    ]},
    { t: 'Archivos y páginas', p: [
      '<b>home.html</b> tienda (Grid, Flexbox, imágenes, lazy). <b>pedidos.html</b> panel con tabla. <b>blackfriday.html</b> Bootstrap + vídeo. <b>recursos.html</b> procedencia y licencias. <b>guia_de_estilos</b>, <b>boceto</b>, <b>prototipo</b>.',
      'css/ con <b>variables.css</b>, <b>comun.css</b> y una hoja por página. img/ con SVG y WebP. vendor/ con Bootstrap local.',
      'Rutas <b>relativas</b> (home.html, css/home.css). <b>#destacados</b> = ancla a una sección de la misma página.'
    ]},
    { t: 'HTML semántico de home', p: [
      '<b>header</b> marca y navegación · <b>nav</b> enlaces · <b>main</b> contenido · <b>aside</b> menú lateral de categorías · <b>section</b> hero, categorías, destacados, carrito · <b>article</b> cada tarjeta de producto · <b>footer</b> pie.'
    ]},
    { t: 'Variables y CSS común', p: [
      'Se declaran en <b>:root</b> con <b>--nombre</b> y se usan con <b>var(--nombre)</b>: cambias un valor una vez y vale para todo.',
      'Paleta: verde bosque <b>#203C35</b>, dorado <b>#E5B86B</b>, crema <b>#F7F3E9</b>, terracota <b>#C97858</b>. Fuentes: <b>Georgia</b> (títulos) y <b>Arial</b> (texto).',
      'comun.css: box-sizing border-box, body, img max-width 100 %, enlaces y hover, cabecera con Flexbox.',
      'Error a detectar: <b>line-height: 1,5;</b> → debe ser <b>1.5</b> (punto).'
    ], code: `:root { --verde-bosque: #203C35; --dorado: #E5B86B; }
h1 { color: var(--verde-bosque); }` },
    { t: 'Home y pedidos: layout real', p: [
      'Home: <b>grid 220px 1fr</b> (lateral + contenido), hero <b>0.9fr 1.1fr</b>, categorías <b>repeat(4,1fr)</b>, productos <b>repeat(3,1fr)</b>, tarjeta con flex en columna.',
      'Media queries home: <b>1000px</b> → una columna y rejillas de 2; <b>600px</b> → hero y productos a 1 columna.',
      'Pedidos: resumen en 4 columnas; <b>850px</b> → 2 columnas; <b>650px</b> → la tabla se convierte en tarjetas: thead oculto, filas display:block y <b>td::before { content: attr(data-label) }</b>.'
    ], code: `<td data-label="Cliente">Ana López</td>
@media (max-width: 650px) {
  .tabla-pedidos thead { display: none; }
  .tabla-pedidos td::before { content: attr(data-label); font-weight: bold; }
}` },
    { t: 'Black Friday: Bootstrap y multimedia', p: [
      'Bootstrap <b>5.3.6 local</b>: navbar (navbar-expand-lg, navbar-toggler), carousel, alert-dismissible, badge rounded-pill, cards en <b>row g-4 / col-12 col-md-6 col-lg-4</b>, btn con <b>mt-auto</b>, progress, accordion (FAQ).',
      'Imágenes: logo <b>SVG</b>, fotos <b>WebP</b>, alt y a veces title, object-fit cover/contain.',
      'Vídeo de YouTube en <b>iframe</b> dentro de <b>.video-contenedor</b>: width 100 %, <b>aspect-ratio 16/9</b>, overflow hidden, border-radius; el iframe al 100 % de ancho y alto.'
    ]}
  ]
};

/* ---------- PREGUNTAS TIPO TEST ----------
   m = módulo, q = pregunta, code = fragmento opcional,
   o = opciones (la correcta es la de índice a), e = explicación */
var PREGUNTAS = [
  // ===== Capítulo 1 =====
  { m:'c1', q:'¿Qué estudia principalmente HCI?', o:['La interacción entre personas y sistemas informáticos','La compresión de archivos multimedia','La programación de bases de datos','La indexación en buscadores'], a:0, e:'HCI (Interacción Persona-Ordenador) estudia cómo interactúan las personas con los sistemas informáticos.' },
  { m:'c1', q:'¿Qué práctica reduce la carga cognitiva?', o:['Utilizar patrones reconocibles y consistentes','Cambiar los menús en cada página','Ocultar siempre las etiquetas','Obligar al usuario a memorizar códigos'], a:0, e:'Los patrones reconocibles evitan que el usuario tenga que aprender y recordar cosas nuevas.' },
  { m:'c1', q:'¿Cuál de estas tareas pertenece principalmente a UX?', o:['Analizar necesidades y probar la navegación','Elegir el color exacto del botón','Definir el grosor de una fuente','Crear una sombra CSS'], a:0, e:'UX es la experiencia global: necesidades, tareas, navegación y pruebas. Colores, fuentes y sombras son UI.' },
  { m:'c1', q:'En la regla 60-30-10, ¿qué proporción corresponde al color de acento?', o:['10 %','60 %','30 %','50 %'], a:0, e:'60 % dominante, 30 % secundario y 10 % acento (botones, precios, avisos).' },
  { m:'c1', q:'En la regla 60-30-10, ¿dónde se usa normalmente el 60 %?', o:['En el fondo principal o zonas extensas','En los botones de acción','En los precios y avisos','Solo en el logotipo'], a:0, e:'El color dominante (60 %) da unidad visual y ocupa fondos y zonas grandes.' },
  { m:'c1', q:'¿Qué son los colores complementarios?', o:['Colores opuestos en la rueda cromática, con contraste fuerte','Colores próximos en la rueda cromática','Tres colores separados de forma equilibrada','Variaciones de luminosidad de un mismo color'], a:0, e:'Complementarios = opuestos. Próximos = análogos. Tres equilibrados = tríada. Un solo color = monocromática.' },
  { m:'c1', q:'Una paleta formada por variaciones de luminosidad o saturación de un mismo color es…', o:['Monocromática','Análoga','Complementaria','Tríada'], a:0, e:'Monocromática: un solo tono con distintas luminosidades o saturaciones.' },
  { m:'c1', q:'¿Qué modelo de color está orientado a la impresión?', o:['CMYK','RGB','HEX','HSL'], a:0, e:'CMYK es para imprenta. RGB, HEX y HSL se usan en pantallas.' },
  { m:'c1', q:'¿Qué añade RGBA respecto a RGB?', o:['Un canal alfa de transparencia','Un canal de brillo extra','El color en hexadecimal','Compatibilidad con impresión'], a:0, e:'La A de RGBA es el canal alfa: la transparencia.' },
  { m:'c1', q:'¿Qué representan las letras de HSL?', o:['Tono, saturación y luminosidad','Altura, sombra y línea','Hexadecimal, sombra y luz','Matiz, sombra y longitud'], a:0, e:'HSL = Hue (tono), Saturation (saturación) y Lightness (luminosidad).' },
  { m:'c1', q:'Mostrar el mensaje «Pedido guardado correctamente» es un ejemplo de…', o:['Feedback','Carga cognitiva','Wireframe','SEO'], a:0, e:'Feedback: el sistema comunica el resultado de una acción.' },
  { m:'c1', q:'¿Cuál es el primer paso del proceso de diseño en cuatro pasos?', o:['Investigación del usuario','Construcción de prototipos','Validación de usabilidad','Diseño de la interfaz'], a:0, e:'1. Investigación del usuario, 2. Diseño de la interfaz, 3. Prototipos, 4. Validación.' },
  { m:'c1', q:'¿Para qué se usa MockFlow en las prácticas?', o:['Para dibujar wireframes antes de programar','Para editar el HTML y CSS real','Para comprimir imágenes','Para compilar Sass'], a:0, e:'MockFlow estructura visualmente la interfaz antes de implementarla; VS Code edita el código.' },
  { m:'c1', q:'¿Qué extensión de VS Code compila Sass a CSS?', o:['Live Sass Compiler','css-auto-prefix','CSS Navigation','IntelliSense for CSS class names'], a:0, e:'Live Sass Compiler compila Sass a CSS mientras desarrollas.' },
  { m:'c1', q:'¿Qué extensión añade prefijos de compatibilidad a propiedades CSS?', o:['css-auto-prefix','Live Sass Compiler','CSS Navigation','Prettier'], a:0, e:'css-auto-prefix añade prefijos (como -webkit-) para compatibilidad.' },
  { m:'c1', q:'¿Qué ayuda al SEO según los apuntes?', o:['Maquetación limpia con encabezados, títulos y meta descripciones','Usar solo imágenes en lugar de texto','Abusar de div sin semántica','Ocultar los enlaces'], a:0, e:'El SEO mejora con maquetación limpia, encabezados, meta descripciones, palabras clave, títulos, enlaces y HTML semántico.' },
  { m:'c1', q:'La pregunta clave de la UI es…', o:['¿Cómo se ve y cómo se presentan los controles?','¿Es fácil y lógico utilizarlo?','¿Quién es el usuario?','¿Cuánto pesa la página?'], a:0, e:'UI = capa visual. «¿Es fácil y lógico?» es la pregunta de UX.' },
  { m:'c1', q:'¿Qué etiqueta HTML5 representa una zona de navegación?', o:['<nav>','<aside>','<section>','<article>'], a:0, e:'nav agrupa los enlaces de navegación.' },

  // ===== Capítulo 2 =====
  { m:'c2', q:'¿Qué nivel de prototipo suele tener fidelidad baja-media y define la estructura?', o:['Wireframing','Sketching','Prototipo interactivo','Código final'], a:0, e:'Wireframing define estructura y jerarquía con fidelidad baja-media.' },
  { m:'c2', q:'¿Qué nivel de prototipado tiene fidelidad muy baja y se hace con papel y lápiz?', o:['Sketching','Wireframing','Prototipo interactivo','Guía de estilos'], a:0, e:'Sketching: explorar ideas rápido en papel, lápiz o pizarra.' },
  { m:'c2', q:'¿Cuál de estas herramientas es de prototipado interactivo?', o:['Figma','Balsamiq','Wireframe.cc','Draw.io'], a:0, e:'Figma, Penpot, ProtoPie, Axure, Proto.io y Framer son de prototipado interactivo. Balsamiq y Wireframe.cc son de wireframing.' },
  { m:'c2', q:'¿Cuál es un uso correcto del logotipo según los apuntes?', o:['Mantener proporciones y respetar el área libre','Deformarlo para que encaje','Cambiar sus colores en cada página','Añadirle sombras siempre'], a:0, e:'Usos correctos: alto contraste, área libre y proporciones originales.' },
  { m:'c2', q:'¿Qué es un isotipo?', o:['El símbolo gráfico independiente de la marca','La tipografía de la marca','La combinación de símbolo y texto','La paleta de colores'], a:0, e:'Isotipo = solo el símbolo. Logotipo = símbolo + tipografía.' },
  { m:'c2', q:'En la jerarquía tipográfica de los apuntes, el H1 es…', o:['48 px, Bold','24 px, SemiBold','18 px, Regular','16 px, Light'], a:0, e:'H1 48 px Bold, H2 24 px SemiBold y cuerpo 18 px Regular.' },
  { m:'c2', q:'¿Qué etiqueta HTML5 representa el contenido principal de una página?', o:['<main>','<aside>','<footer>','<title>'], a:0, e:'main identifica el contenido principal del documento.' },
  { m:'c2', q:'¿Qué contiene el elemento <head>?', o:['Metadatos, título y enlaces a recursos','El contenido visible de la página','Solo el menú de navegación','El pie de página'], a:0, e:'head = metadatos, title, enlaces a CSS… body = contenido visible.' },
  { m:'c2', q:'¿Qué atributo de <form> indica la dirección a la que se envían los datos?', o:['action','method','name','placeholder'], a:0, e:'action = destino. method = método HTTP (GET o POST).' },
  { m:'c2', q:'¿Qué indica el atributo method de un formulario?', o:['El método HTTP, normalmente GET o POST','La URL de destino','El nombre del formulario','El tipo de campo'], a:0, e:'method define el método HTTP; action el destino.' },
  { m:'c2', q:'¿Con qué control se escribe un texto de varias líneas?', o:['<textarea>','<input type="text">','<select>','<option>'], a:0, e:'textarea es para texto multilínea.' },
  { m:'c2', q:'En este código, ¿con qué elemento se asocia la etiqueta?', code:'<label for="correo">Correo</label>\n<input id="correo" name="correo" type="email">', o:['Con el input que tiene id="correo"','Con el input que tiene name="correo"','Con el primer input del formulario','Con ninguno: for no hace nada'], a:0, e:'El atributo for del label apunta al id del control.' },
  { m:'c2', q:'¿Qué etiqueta representa una celda de encabezado de tabla?', o:['<th>','<td>','<tr>','<tbody>'], a:0, e:'th = celda de encabezado, td = celda de datos, tr = fila.' },
  { m:'c2', q:'¿Qué hace colspan="2" en una celda?', o:['Hace que ocupe dos columnas','Hace que ocupe dos filas','Duplica la celda','Añade un borde doble'], a:0, e:'colspan ocupa varias columnas; rowspan varias filas.' },
  { m:'c2', q:'¿Qué elemento da un título a una tabla?', o:['<caption>','<thead>','<th>','<title>'], a:0, e:'caption es el título de la tabla.' },
  { m:'c2', q:'¿Qué es un ejemplo de uso de XML citado en los apuntes?', o:['Los sitemaps','Las hojas de estilo','Los formularios','Las media queries'], a:0, e:'XML representa datos estructurados, como los sitemaps.' },
  { m:'c2', q:'¿Qué técnica está obsoleta en HTML5?', o:['frameset','section','article','nav'], a:0, e:'frameset pertenece a técnicas antiguas y está obsoleto.' },
  { m:'c2', q:'¿Qué es <div>?', o:['Un contenedor genérico sin significado semántico','La zona principal de la página','Un elemento de navegación','Un artículo independiente'], a:0, e:'div no tiene significado propio; abusar de él es «divitis».' },
  { m:'c2', q:'¿Cuál es una ruta relativa?', o:['pedidos.html','https://ejemplo.com/pedidos.html','http://localhost','www.ejemplo.com'], a:0, e:'Una ruta relativa parte de la ubicación del proyecto; la absoluta incluye la dirección completa.' },
  { m:'c2', q:'En un caso de uso, ¿qué indica normalmente <<include>>?', o:['Un comportamiento incluido de forma obligatoria','Un comportamiento opcional que puede añadirse','Una clase CSS','Un actor interno'], a:0, e:'include = obligatorio. extend = opcional o condicionado.' },
  { m:'c2', q:'En un caso de uso, ¿qué indica <<extend>>?', o:['Un comportamiento opcional o condicionado','Un comportamiento siempre obligatorio','Un actor externo','Una tabla de la base de datos'], a:0, e:'extend añade comportamiento opcional o condicionado al caso base.' },
  { m:'c2', q:'¿Qué significa CRUD?', o:['Crear, Leer, Actualizar y Borrar','Copiar, Revisar, Usar y Descargar','Cargar, Renderizar, Unir y Dibujar','Clase, Regla, Unidad y Diseño'], a:0, e:'Create, Read, Update, Delete.' },
  { m:'c2', q:'¿Qué herramienta se cita para hacer diagramas de casos de uso?', o:['Draw.io (Diagrams.net)','MockFlow','Coolors','Live Sass Compiler'], a:0, e:'Draw.io y Creately aparecen para diagramas de casos de uso.' },
  { m:'c2', q:'¿Cuál NO es un objetivo de una guía de estilos?', o:['Que cada página tenga un estilo distinto','Asegurar coherencia visual','Acelerar el diseño','Proteger la identidad corporativa'], a:0, e:'La guía busca coherencia, rapidez y proteger la identidad: lo contrario de que cada página sea distinta.' },

  // ===== Capítulo 3 =====
  { m:'c3', q:'¿Qué forma de incluir CSS se recomienda como norma general?', o:['Externa','Inline','Interna','Solo con !important'], a:0, e:'La hoja externa separa estructura y presentación y se reutiliza.' },
  { m:'c3', q:'Un estilo escrito en el atributo style de una etiqueta es CSS…', o:['Inline','Interno','Externo','Importado'], a:0, e:'Inline = en el atributo style. Interno = en <style> del head. Externo = archivo .css.' },
  { m:'c3', q:'¿Qué selector selecciona el elemento con id="principal"?', o:['#principal','.principal','principal','*principal'], a:0, e:'# selecciona por id; . selecciona por clase.' },
  { m:'c3', q:'¿Qué selecciona este selector?', code:'nav > a', o:['Los enlaces que son hijos directos de nav','Todos los enlaces dentro de nav a cualquier profundidad','El primer enlace después de nav','Los nav dentro de enlaces'], a:0, e:'> es hijo directo. «nav a» (con espacio) sería descendiente a cualquier profundidad.' },
  { m:'c3', q:'¿Qué selecciona este selector?', code:'nav a', o:['Todos los enlaces dentro de nav, a cualquier profundidad','Solo los enlaces hijos directos de nav','Los enlaces justo después de nav','Los nav y los enlaces'], a:0, e:'El espacio es el selector descendiente.' },
  { m:'c3', q:'¿Qué selecciona este selector?', code:'h2 + p', o:['El primer p inmediatamente después de un h2, con el mismo padre','Todos los p después de un h2','Los p dentro de h2','Los h2 y los p'], a:0, e:'+ es el hermano adyacente: solo el siguiente inmediato.' },
  { m:'c3', q:'¿Qué tipo de selector es este?', code:'input[type="text"]', o:['De atributo','De clase','De id','Pseudoclase'], a:0, e:'Los corchetes seleccionan por atributo: inputs cuyo type vale text.' },
  { m:'c3', q:'¿Qué selecciona .boton.activo (sin espacio)?', o:['Elementos que tienen las dos clases a la vez','Elementos .activo dentro de .boton','Todos los .boton y todos los .activo','El primer .activo después de .boton'], a:0, e:'Sin espacio = clases múltiples en el mismo elemento.' },
  { m:'c3', q:'¿Qué pseudoclase se aplica cuando el puntero está sobre un elemento?', o:[':hover',':focus',':visited',':active'], a:0, e:':hover puntero encima, :focus con foco, :active durante el clic, :visited enlace visitado.' },
  { m:'c3', q:'¿Qué pseudoclase se aplica a un elemento con el foco, por ejemplo al navegar con teclado?', o:[':focus',':hover',':link',':active'], a:0, e:':focus es clave para la accesibilidad con teclado.' },
  { m:'c3', q:'La unidad rem es relativa a…', o:['El tamaño de fuente raíz del documento','El tamaño de fuente del elemento padre','El ancho de la ventana','El alto de la ventana'], a:0, e:'rem = raíz (html). em = fuente del contexto.' },
  { m:'c3', q:'La unidad vw representa…', o:['Un porcentaje del ancho del viewport','Un porcentaje del alto del viewport','El tamaño de la fuente raíz','Píxeles físicos'], a:0, e:'vw = ancho de la ventana; vh = alto.' },
  { m:'c3', q:'¿Qué propiedad controla si los bordes contiguos de una tabla se unen?', o:['border-collapse','border-spacing','border-radius','table-layout'], a:0, e:'border-collapse une los bordes; border-spacing controla su separación.' },
  { m:'c3', q:'¿Qué selector colorea las filas pares de una tabla (efecto cebra)?', o:['tr:nth-child(even)','tr:first-child','tr + tr','tr:hover'], a:0, e:'nth-child(even) selecciona los hijos en posición par.' },
  { m:'c3', q:'¿Qué propiedad transforma el texto a mayúsculas?', o:['text-transform','text-decoration','font-variant','text-indent'], a:0, e:'text-transform: uppercase / lowercase / capitalize.' },
  { m:'c3', q:'¿Qué propiedad define el interlineado?', o:['line-height','letter-spacing','word-spacing','text-indent'], a:0, e:'line-height = altura de línea.' },
  { m:'c3', q:'¿Por qué conviene definir fuentes de reserva (fallbacks)?', o:['Para que el navegador use otra si la fuente no está disponible','Para que la página cargue más lenta','Para usar dos fuentes a la vez en cada letra','Porque lo exige HTML5'], a:0, e:'font-family: "Mi fuente", Arial, sans-serif; → si falla la primera, usa la siguiente.' },
  { m:'c3', q:'¿Qué dice esta regla con !important?', code:'p { color: red !important; }', o:['Fuerza una prioridad elevada en la cascada; no conviene abusar','Hace que el estilo solo se aplique en móvil','Es un comentario','Es un error de sintaxis'], a:0, e:'!important fuerza prioridad. Usarlo mucho complica mantener el CSS.' },
  { m:'c3', q:'¿Qué significa BEM?', o:['Block Element Modifier','Browser Element Method','Base External Module','Button Event Manager'], a:0, e:'Bloque__Elemento--Modificador.' },
  { m:'c3', q:'En BEM, ¿qué es .tarjeta--destacada?', o:['Un modificador del bloque tarjeta','Un elemento interno de tarjeta','Un bloque nuevo','Un id'], a:0, e:'-- indica modificador (variante o estado); __ indica elemento.' },
  { m:'c3', q:'En BEM, ¿qué es .tarjeta__titulo?', o:['Un elemento del bloque tarjeta','Un modificador de tarjeta','Un bloque independiente','Una pseudoclase'], a:0, e:'__ indica una parte interna del bloque.' },
  { m:'c3', q:'¿Qué hace una media query?', o:['Aplica reglas CSS cuando se cumple una condición de medios','Convierte HTML en XML','Comprime imágenes','Crea un componente Bootstrap'], a:0, e:'Por ejemplo, @media (max-width: 600px) { … } se aplica en pantallas de 600 px o menos.' },
  { m:'c3', q:'Con este CSS, ¿cuántas columnas tendrá .tarjetas en una pantalla de 500 px?', code:'.tarjetas { display:grid; grid-template-columns: repeat(3, 1fr); }\n@media (max-width: 1000px) { .tarjetas { grid-template-columns: repeat(2, 1fr); } }\n@media (max-width: 600px)  { .tarjetas { grid-template-columns: 1fr; } }', o:['1','2','3','0'], a:0, e:'500 px cumple las dos media queries; la última (600 px) va después y gana: 1 columna.' },
  { m:'c3', q:'Con el mismo CSS, ¿cuántas columnas habrá en una pantalla de 800 px?', code:'.tarjetas { display:grid; grid-template-columns: repeat(3, 1fr); }\n@media (max-width: 1000px) { .tarjetas { grid-template-columns: repeat(2, 1fr); } }\n@media (max-width: 600px)  { .tarjetas { grid-template-columns: 1fr; } }', o:['2','1','3','4'], a:0, e:'800 px cumple max-width 1000 px pero no 600 px: 2 columnas.' },
  { m:'c3', q:'¿Qué es Mobile First?', o:['Diseñar primero para móvil y añadir mejoras al crecer la pantalla','Hacer solo la versión móvil','Tener una URL distinta para móvil','Diseñar primero el escritorio y luego reducir'], a:0, e:'Mobile First empieza por el móvil; el enfoque tradicional parte del escritorio.' },
  { m:'c3', q:'¿Qué es Dynamic Serving?', o:['Una misma URL que entrega HTML distinto según el dispositivo','Una URL distinta para móvil','El mismo HTML adaptado solo con CSS','Cargar el CSS desde una CDN'], a:0, e:'URL común = mismo HTML + CSS; Dynamic Serving = misma URL, HTML distinto; Separate Mobile = otra URL.' },
  { m:'c3', q:'¿Qué regla evita que las imágenes se salgan de su contenedor en responsive?', o:['max-width: 100%','width: 1000px','position: fixed','float: left'], a:0, e:'max-width: 100% hace que la imagen nunca supere el ancho disponible.' },
  { m:'c3', q:'¿Qué error tiene esta declaración?', code:'body { line-height: 1,5; }', o:['El decimal debe escribirse con punto: 1.5','line-height no existe','Falta la unidad px obligatoria','No tiene ningún error'], a:0, e:'En CSS los decimales llevan punto. Es un error real de comun.css de la práctica.' },
  { m:'c3', q:'¿Qué tecnología de CSS usan aplicaciones de escritorio como VS Code, Slack o Discord?', o:['CSS3 en Electron/Tauri','Qt Style Sheets','Unity USS','Flexbox/Yoga'], a:0, e:'Escritorio híbrido = Electron/Tauri. QSS = OBS y VLC. Yoga = apps móviles nativas.' },

  // ===== Capítulo 4 =====
  { m:'c4', q:'En el Box Model, ¿qué separa el contenido del borde?', o:['padding','margin','outline','gap'], a:0, e:'padding = relleno interior. margin = separación exterior.' },
  { m:'c4', q:'¿Cuál es el orden del Box Model de dentro hacia fuera?', o:['content, padding, border, margin','content, margin, border, padding','padding, content, border, margin','border, padding, content, margin'], a:0, e:'Contenido → relleno → borde → margen.' },
  { m:'c4', q:'Con content-box, un bloque tiene width:200px, padding:20px y border de 2px. ¿Cuál es el ancho exterior?', o:['244px','200px','220px','240px'], a:0, e:'200 + 20·2 + 2·2 = 244 px.' },
  { m:'c4', q:'Con box-sizing: border-box, width:200px, padding:20px y border 2px. ¿Ancho total?', o:['200px','244px','240px','160px'], a:0, e:'Con border-box, width ya incluye padding y borde.' },
  { m:'c4', q:'¿Qué significa margin: 15px 10px;?', o:['15px arriba y abajo, 10px izquierda y derecha','15px izquierda y derecha, 10px arriba y abajo','15px arriba, 10px abajo','15px en todos los lados'], a:0, e:'Con dos valores: el primero es vertical y el segundo horizontal.' },
  { m:'c4', q:'Con cuatro valores (margin: 20px 40px 10px 50px), ¿en qué orden se aplican?', o:['Arriba, derecha, abajo, izquierda','Arriba, abajo, izquierda, derecha','Izquierda, arriba, derecha, abajo','Arriba, izquierda, abajo, derecha'], a:0, e:'En el sentido de las agujas del reloj, empezando por arriba.' },
  { m:'c4', q:'¿Cómo se centra horizontalmente un bloque con ancho fijo (método clásico)?', o:['margin: 0 auto;','text-align: center;','padding: auto;','float: center;'], a:0, e:'Con un ancho definido, margin-left y margin-right en auto lo centran.' },
  { m:'c4', q:'¿Qué diferencia a visibility:hidden de display:none?', o:['visibility:hidden mantiene el espacio reservado','visibility:hidden elimina el espacio','display:none mantiene el espacio','Los dos mantienen siempre el espacio'], a:0, e:'hidden oculta pero deja el hueco; none lo quita del todo.' },
  { m:'c4', q:'¿Qué valor de overflow muestra barras de desplazamiento solo cuando hacen falta?', o:['auto','visible','hidden','scroll'], a:0, e:'scroll las muestra siempre; auto solo si el contenido no cabe; hidden recorta.' },
  { m:'c4', q:'¿Respecto a qué se posiciona normalmente un hijo con position:absolute?', o:['Respecto al ancestro posicionado más cercano','Siempre respecto al body','Respecto al hermano anterior','Respecto al elemento siguiente'], a:0, e:'Por eso al padre se le suele poner position:relative.' },
  { m:'c4', q:'¿Qué hace position: relative?', o:['Desplaza el elemento desde su sitio y conserva su hueco','Saca el elemento del flujo','Lo fija a la ventana','Lo oculta'], a:0, e:'relative conserva el hueco original y sirve de referencia a hijos absolute.' },
  { m:'c4', q:'¿Qué position mantiene un elemento fijo en la ventana al hacer scroll?', o:['fixed','relative','static','absolute'], a:0, e:'fixed se posiciona respecto al viewport.' },
  { m:'c4', q:'¿Cuál es el valor por defecto de position?', o:['static','relative','absolute','fixed'], a:0, e:'static sigue el flujo normal.' },
  { m:'c4', q:'¿Qué controla z-index?', o:['El orden de apilamiento en el eje Z','El zoom del elemento','La anchura','La transparencia'], a:0, e:'Un número mayor suele quedar delante dentro del mismo contexto de apilamiento.' },
  { m:'c4', q:'¿Para qué sirve clear: both?', o:['Para que el elemento no quede afectado por flotantes a ningún lado','Para borrar el contenido','Para flotar a ambos lados','Para centrar el elemento'], a:0, e:'clear evita que los floats de ese lado le afecten.' },
  { m:'c4', q:'¿Qué tipo de layout proporciona Flexbox?', o:['Unidimensional, con eje principal y transversal','Bidimensional con filas y columnas a la vez','Solo para tablas','Solo para posicionamiento fijo'], a:0, e:'Flexbox organiza en un eje; Grid en dos.' },
  { m:'c4', q:'¿Dónde se escribe display:flex?', o:['En el contenedor padre','En cada hijo','En el body siempre','En el html'], a:0, e:'El padre se vuelve flexible y sus hijos directos son flex-items.' },
  { m:'c4', q:'En Flexbox, ¿qué propiedad distribuye los elementos sobre el eje principal?', o:['justify-content','align-items','align-content','align-self'], a:0, e:'justify-content → eje principal. align-items → eje transversal.' },
  { m:'c4', q:'En Flexbox, ¿qué propiedad alinea los ítems en el eje transversal?', o:['align-items','justify-content','flex-wrap','order'], a:0, e:'align-items trabaja en el eje transversal de cada línea.' },
  { m:'c4', q:'Si pones flex-direction: column, ¿cuál es el eje principal?', o:['El vertical','El horizontal','No hay eje principal','El eje Z'], a:0, e:'Con column el eje principal pasa a ser vertical, así que justify-content trabaja en vertical.' },
  { m:'c4', q:'¿Qué permite flex-wrap: wrap?', o:['Que los ítems salten a otra línea si no caben','Que los ítems se encojan sin límite','Ocultar los ítems que sobran','Girar los ítems'], a:0, e:'Con wrap pasan a la siguiente línea; con nowrap se quedan en una.' },
  { m:'c4', q:'¿Cuál es el valor por defecto de flex-grow?', o:['0','1','auto','100%'], a:0, e:'Por defecto los ítems no crecen (0).' },
  { m:'c4', q:'¿Qué hace la propiedad order en un flex-item?', o:['Cambia el orden visual sin modificar el HTML','Ordena alfabéticamente','Cambia el orden del HTML','Ordena por tamaño'], a:0, e:'order modifica solo la presentación.' },
  { m:'c4', q:'¿Qué tecnología controla filas y columnas simultáneamente?', o:['CSS Grid','Flexbox','float','inline-block'], a:0, e:'Grid es bidimensional.' },
  { m:'c4', q:'¿Qué hace la unidad fr en CSS Grid?', o:['Reparte proporcionalmente el espacio disponible','Es una unidad física','Representa transparencia','Fija el ancho en píxeles'], a:0, e:'1fr 2fr = la segunda columna recibe el doble del espacio libre.' },
  { m:'c4', q:'¿Qué produce este código?', code:'.layout {\n  display: grid;\n  grid-template-columns: 180px 1fr;\n}', o:['Una columna fija de 180px y otra con el resto del espacio','Dos columnas iguales','Una sola columna de 180px','180 columnas'], a:0, e:'180px es fija; 1fr ocupa todo lo que queda.' },
  { m:'c4', q:'¿Para qué sirven grid-template-areas y grid-area?', o:['Para nombrar zonas de la cuadrícula y asignarlas a los hijos','Para calcular áreas en m²','Para crear animaciones','Para definir colores'], a:0, e:'Ej.: grid-template-areas: "nav main"; nav { grid-area: nav; }' },
  { m:'c4', q:'¿Qué hace repeat(3, 1fr)?', o:['Crea tres columnas iguales','Repite el contenido tres veces','Crea una columna de 3fr','Crea tres filas fijas'], a:0, e:'Es lo mismo que escribir 1fr 1fr 1fr.' },
  { m:'c4', q:'¿Cuándo es más adecuado Flexbox que Grid?', o:['Para alinear elementos de un menú o un componente en línea','Para el layout completo de la página con filas y columnas','Para una galería en cuadrícula','Nunca: Grid siempre es mejor'], a:0, e:'Flexbox: menús y componentes en un eje. Grid: layouts de página y galerías.' },

  // ===== Capítulo 5 =====
  { m:'c5', q:'¿Cuántas columnas tiene la retícula de Bootstrap?', o:['12','10','16','6'], a:0, e:'Sistema de 12 columnas.' },
  { m:'c5', q:'¿Qué clase de Bootstrap hace que el contenedor ocupe el 100 % del ancho?', o:['.container-fluid','.container','.row','.col-md-4'], a:0, e:'.container tiene un ancho máximo que cambia por breakpoint; .container-fluid siempre 100 %.' },
  { m:'c5', q:'En Bootstrap, ¿qué significa col-md-4?', o:['Ocupa 4 de 12 columnas desde md','Ocupa 4 px desde móvil','Ocupa 4 filas desde md','Ocupa siempre el 100 %'], a:0, e:'4/12 = un tercio del ancho, desde el breakpoint md en adelante.' },
  { m:'c5', q:'Una tarjeta con col-12 col-md-6 col-lg-4, ¿cuántas caben por fila en pantalla lg?', o:['3','1','2','4'], a:0, e:'En lg ocupa 4 de 12 → 3 por fila.' },
  { m:'c5', q:'Con col-12 col-md-6 col-lg-4, ¿cuántas caben por fila en md?', o:['2','1','3','6'], a:0, e:'En md ocupa 6 de 12 → 2 por fila.' },
  { m:'c5', q:'¿Qué hace offset-md-2?', o:['Deja 2 columnas libres a la izquierda desde md','Ocupa 2 columnas','Mueve la columna 2 px','Oculta la columna en md'], a:0, e:'offset desplaza la columna dejando espacio antes.' },
  { m:'c5', q:'¿Qué es .row en Bootstrap?', o:['La fila que contiene las columnas','Un contenedor al 100 %','Un componente de tarjeta','Una clase de color'], a:0, e:'.container → .row → .col-…' },
  { m:'c5', q:'¿Cuál es una característica de la integración local de Bootstrap?', o:['Los archivos se guardan dentro del proyecto','Los archivos se cargan siempre desde una CDN','No necesita CSS','Solo funciona en móvil'], a:0, e:'En la práctica están en vendor/bootstrap/.' },
  { m:'c5', q:'¿Qué versiones se recomienda usar al integrar Bootstrap en local?', o:['Las compiladas y minificadas (.min.css y .min.js)','Los archivos .scss sin compilar','Solo el JavaScript','Las versiones beta'], a:0, e:'Las .min pesan menos; además conviene quitar lo que no se use.' },
  { m:'c5', q:'¿Quién creó Bootstrap y dónde?', o:['Mark Otto y Jacob Thornton, en Twitter (2011)','Tim Berners-Lee, en el CERN','Brendan Eich, en Netscape','Google, en 2015'], a:0, e:'Según los apuntes: Mark Otto y Jacob Thornton en Twitter, 2011.' },
  { m:'c5', q:'¿Qué biblioteca complementa a Bootstrap con iconos?', o:['Bootstrap Icons','MockFlow','Coolors','Live Sass Compiler'], a:0, e:'Bootstrap Icons es una biblioteca de iconos SVG aparte del framework.' },
  { m:'c5', q:'¿Qué inserta este código?', code:'<i class="bi bi-whatsapp"></i>', o:['Un icono de Bootstrap Icons','Una imagen de WhatsApp en PNG','Un enlace a WhatsApp','Un texto en cursiva'], a:0, e:'Las clases bi bi-… son de Bootstrap Icons. Se personaliza con font-size y color.' },
  { m:'c5', q:'¿Qué hace la clase mb-3?', o:['Pone margin-bottom de tamaño 3','Pone padding-bottom de tamaño 3','Ocupa 3 columnas','Pone el texto en negrita'], a:0, e:'Patrón {propiedad}{lado}-{tamaño}: m = margin, b = bottom.' },
  { m:'c5', q:'¿Qué hace la clase py-5?', o:['Padding arriba y abajo de tamaño 5','Padding izquierdo de tamaño 5','Margin vertical de tamaño 5','5 columnas de ancho'], a:0, e:'p = padding, y = eje vertical (arriba y abajo).' },
  { m:'c5', q:'¿Qué color asocia Bootstrap a danger?', o:['Rojo','Verde','Amarillo','Azul'], a:0, e:'primary azul, secondary gris, success verde, danger rojo, warning amarillo, info cian.' },
  { m:'c5', q:'¿Qué color asocia Bootstrap a success?', o:['Verde','Rojo','Cian','Gris'], a:0, e:'success = verde.' },
  { m:'c5', q:'¿Qué componente crea bloques desplegables, útiles para preguntas frecuentes?', o:['Accordion','Carousel','Badge','Progress'], a:0, e:'Accordion = contenido plegable.' },
  { m:'c5', q:'¿Qué componente muestra una etiqueta pequeña para un estado o un descuento?', o:['Badge','Alert','Card','Navbar'], a:0, e:'Badge = etiqueta pequeña. En Black Friday: badge rounded-pill.' },
  { m:'c5', q:'¿Qué componente representa visualmente un porcentaje de avance?', o:['Progress','Accordion','List group','Carousel'], a:0, e:'Progress = barra de progreso.' },
  { m:'c5', q:'¿Qué hace rounded-pill?', o:['Redondea los bordes en forma de píldora','Hace un círculo perfecto','Quita el redondeo','Añade sombra'], a:0, e:'rounded-circle = círculo; rounded-0 = sin redondeo.' },
  { m:'c5', q:'¿Para qué sirve navbar-toggler?', o:['Es el botón que despliega el menú en pantallas pequeñas','Cambia el color de la barra','Fija la barra arriba','Añade iconos'], a:0, e:'La navbar colapsa en móvil y el toggler la abre y cierra.' },
  { m:'c5', q:'¿Para qué sirven las clases display-1 a display-6?', o:['Para títulos grandes','Para mostrar u ocultar elementos','Para crear columnas','Para cambiar el display a flex'], a:0, e:'display-1…6 son tamaños de título grandes.' },
  { m:'c5', q:'.text-center es…', o:['Una clase utilitaria','Un componente','Un icono','Un breakpoint'], a:0, e:'Distingue utilidades (text-center, mb-3) de componentes (navbar, carousel).' },
  { m:'c5', q:'¿Cuál es un inconveniente de Bootstrap?', o:['Las webs se parecen si no se personaliza','No tiene documentación','No es responsive','Solo funciona con PHP'], a:0, e:'También puede pesar si se incluye todo sin optimizar.' },

  // ===== Capítulo 6 =====
  { m:'c6', q:'¿Para qué sirve principalmente el atributo alt en <img>?', o:['Para describir la imagen de forma textual','Para definir el color del marco','Para la URL de un vídeo','Para cambiar el tamaño'], a:0, e:'alt describe la imagen a quien no puede verla (accesibilidad).' },
  { m:'c6', q:'¿Qué texto alternativo lleva una imagen puramente decorativa?', o:['alt vacío: alt=""','La palabra «imagen»','El nombre del archivo','No se pone la etiqueta img'], a:0, e:'Si no aporta información, alt="" para que los lectores de pantalla la ignoren.' },
  { m:'c6', q:'¿Qué permite srcset?', o:['Ofrecer varios tamaños de imagen para que el navegador elija','Cambiar el color de la imagen','Incrustar vídeo','Aplicar un filtro CSS'], a:0, e:'srcset da candidatos; sizes dice cuánto espacio ocupará.' },
  { m:'c6', q:'¿Qué indica el atributo sizes junto a srcset?', o:['El espacio que ocupará la imagen según el viewport','El peso máximo del archivo','El número de imágenes','La resolución de la cámara'], a:0, e:'Ej.: sizes="(max-width: 600px) 100vw, 50vw".' },
  { m:'c6', q:'¿Qué hace loading="lazy"?', o:['Retrasa la carga de imágenes que están fuera de la vista','Carga la imagen en baja calidad','Hace la imagen más lenta de animar','Bloquea la página hasta cargar'], a:0, e:'Se usa en la práctica en las imágenes de categorías y productos.' },
  { m:'c6', q:'Dentro de <picture>, ¿qué función tiene el <img> final?', o:['Es la alternativa por defecto y lleva el alt','No sirve para nada','Define las media queries','Carga un vídeo'], a:0, e:'Los source eligen recursos; el img es la alternativa y aporta el texto alt.' },
  { m:'c6', q:'¿Qué formato es más adecuado para una fotografía con muchos colores?', o:['JPEG (o WebP)','SVG','GIF','PNG de 8 bits'], a:0, e:'JPEG comprime con pérdida y va bien para fotos; WebP es la opción moderna.' },
  { m:'c6', q:'¿Qué formato es vectorial e ideal para logos e iconos?', o:['SVG','JPEG','PNG','GIF'], a:0, e:'SVG escala sin perder calidad y se define con XML.' },
  { m:'c6', q:'¿Qué formato comprime sin pérdida y admite transparencia?', o:['PNG','JPEG','GIF de fotos','BMP'], a:0, e:'PNG: sin pérdida y transparente, pero puede pesar mucho.' },
  { m:'c6', q:'¿Qué formato tiene paleta limitada y permite animaciones simples?', o:['GIF','SVG','WebP','JPEG'], a:0, e:'GIF: animaciones sencillas y pocos colores.' },
  { m:'c6', q:'¿Qué hace object-fit: cover?', o:['Rellena el área recortando lo necesario','Muestra la imagen completa dejando huecos','Deforma la imagen para que encaje','Oculta la imagen'], a:0, e:'cover rellena recortando; contain muestra el objeto completo.' },
  { m:'c6', q:'¿Qué hace el atributo controls en <video>?', o:['Muestra los controles de reproducción','Reproduce automáticamente','Silencia el vídeo','Repite el vídeo'], a:0, e:'controls = botones de reproducir, pausar, volumen…' },
  { m:'c6', q:'¿Qué define el atributo poster de <video>?', o:['La imagen que se ve antes de reproducir','El título del vídeo','Los subtítulos','El formato del archivo'], a:0, e:'poster = miniatura previa.' },
  { m:'c6', q:'¿Para qué sirve el texto escrito dentro de <video>…</video>?', o:['Es la alternativa si el navegador no puede reproducirlo','Son los subtítulos','Es el título','No sirve para nada'], a:0, e:'Ej.: «Tu navegador no puede reproducir este vídeo».' },
  { m:'c6', q:'¿Qué elemento se usa en la práctica para incrustar el vídeo de YouTube?', o:['<iframe>','<audio>','<picture>','<canvas>'], a:0, e:'iframe incrusta un documento o recurso externo.' },
  { m:'c6', q:'¿Cuál es la diferencia entre <video> e <iframe> de YouTube?', o:['video reproduce un archivo propio; iframe incrusta un reproductor externo','Son exactamente lo mismo','iframe solo sirve para audio','video solo funciona con YouTube'], a:0, e:'Archivo alojado en el proyecto → video. Proveedor externo → iframe.' },
  { m:'c6', q:'¿Qué atributo conviene añadir siempre a un iframe de vídeo por accesibilidad?', o:['title descriptivo','alt','poster','lazy'], a:0, e:'El iframe debe llevar un title que describa su contenido.' },
  { m:'c6', q:'¿Qué type corresponde a un archivo .mp3 en <source>?', o:['audio/mpeg','audio/mp3a','video/mp4','text/mp3'], a:0, e:'<source src="audio.mp3" type="audio/mpeg">' },

  // ===== Prácticas =====
  { m:'pr', q:'¿Cuál es el orden correcto del flujo de trabajo de la práctica?', o:['MockFlow → Figma → guía de estilos → HTML/CSS → revisión','Figma → HTML → MockFlow → guía de estilos','HTML/CSS → Figma → MockFlow → revisión','Guía de estilos → revisión → MockFlow → HTML'], a:0, e:'Boceto, prototipo, guía, implementación y revisión.' },
  { m:'pr', q:'¿Dónde se declaran las variables CSS de la práctica y cómo se usan?', o:['En :root con --nombre y se usan con var(--nombre)','En body con $nombre','En cada etiqueta con @nombre','En el HTML con data-nombre'], a:0, e:':root { --verde-bosque: #203C35; } → color: var(--verde-bosque);' },
  { m:'pr', q:'¿Qué color es el verde bosque de ComparteMiMesa?', o:['#203C35','#E5B86B','#F7F3E9','#C97858'], a:0, e:'Verde #203C35, dorado #E5B86B, crema #F7F3E9, terracota #C97858.' },
  { m:'pr', q:'¿Qué tipografías usa la práctica?', o:['Georgia para títulos y Arial para texto','Arial para títulos y Georgia para texto','Roboto y Open Sans','Times New Roman en todo'], a:0, e:'Georgia (serif) en titulares y Arial (sans-serif) en el texto.' },
  { m:'pr', q:'¿Qué columnas tiene .home-layout en escritorio?', o:['220px 1fr','1fr 1fr','repeat(3, 1fr)','0.9fr 1.1fr'], a:0, e:'220 px para el menú lateral y el resto para el contenido. 0.9fr 1.1fr es el hero.' },
  { m:'pr', q:'¿En qué anchos cambian las media queries de home?', o:['1000px y 600px','850px y 650px','768px y 480px','1200px y 992px'], a:0, e:'850 y 650 son las del panel de pedidos.' },
  { m:'pr', q:'¿A partir de qué ancho la tabla de pedidos se convierte en tarjetas?', o:['650px','850px','1000px','600px'], a:0, e:'En 850 px el resumen pasa a 2 columnas; en 650 px la tabla se transforma.' },
  { m:'pr', q:'¿Qué hace content: attr(data-label) en td::before?', o:['Inserta el texto del atributo data-label antes del contenido de la celda','Borra la celda','Crea un atributo nuevo en el HTML','Cambia el color de la celda'], a:0, e:'Así cada celda muestra su nombre de columna en móvil.' },
  { m:'pr', q:'¿Qué etiqueta semántica usa home.html para el menú lateral de categorías?', o:['<aside>','<nav>','<section>','<footer>'], a:0, e:'aside = contenido lateral complementario.' },
  { m:'pr', q:'¿Qué etiqueta representa cada tarjeta de producto en home.html?', o:['<article>','<section>','<div>','<aside>'], a:0, e:'article = contenido independiente, como un producto.' },
  { m:'pr', q:'¿Qué es un enlace como href="#destacados"?', o:['Un ancla a una sección de la misma página','Un enlace a otra web','Un id de CSS','Un error de ruta'], a:0, e:'Lleva a la sección con id="destacados".' },
  { m:'pr', q:'¿Qué versión de Bootstrap usa la página Black Friday y cómo?', o:['5.3.6, en local','3.0, por CDN','4.6, por CDN','5.3.6, por CDN'], a:0, e:'Está en vendor/bootstrap: integración local.' },
  { m:'pr', q:'¿Qué propiedades hacen responsive el contenedor del vídeo en Black Friday?', o:['width:100%, aspect-ratio:16/9 y overflow:hidden','position:fixed y z-index','float:left y clear:both','display:none en móvil'], a:0, e:'El iframe ocupa el 100 % de ancho y alto de .video-contenedor.' },
  { m:'pr', q:'¿Qué formatos de imagen usa la práctica?', o:['SVG para el logo y WebP para las fotos','GIF para todo','BMP y TIFF','JPEG para el logo y PNG para las fotos'], a:0, e:'logo.svg y banner-juegos.webp, entre otras.' },
  { m:'pr', q:'¿Para qué sirve recursos.html en la práctica?', o:['Documenta la procedencia y las licencias de imágenes y bibliotecas','Es el carrito de la compra','Es la guía de estilos','Contiene el formulario de registro'], a:0, e:'Revisar y citar recursos es la última fase del flujo.' },
  { m:'pr', q:'¿Qué hace mt-auto en el botón de las tarjetas de Black Friday?', o:['Empuja el botón al final de la tarjeta','Centra el botón','Oculta el botón en móvil','Pone el botón a la derecha'], a:0, e:'margin-top:auto dentro de un contenedor flex en columna empuja el elemento abajo.' },
  { m:'pr', q:'¿Qué columnas tiene el hero de home?', o:['0.9fr 1.1fr','220px 1fr','repeat(4, 1fr)','1fr'], a:0, e:'Dos columnas fraccionarias; a 600 px pasa a una.' },
  { m:'pr', q:'¿En cuántas columnas se muestran los productos en home en escritorio?', o:['3','4','2','1'], a:0, e:'Productos repeat(3,1fr); categorías repeat(4,1fr).' },
  { m:'pr', q:'¿Qué aplica comun.css a todos los elementos con el selector universal?', o:['box-sizing: border-box','display: flex','color: red','position: absolute'], a:0, e:'* { box-sizing: border-box; } para controlar los tamaños de forma predecible.' }
];

/* ---------- TARJETAS (repaso rápido) ----------
   f = frente (pregunta), b = reverso (respuesta) */
var TARJETAS = [
  { m:'c1', f:'UX vs UI', b:'UX es la experiencia global (necesidades, tareas, navegación). UI es la capa visual e interactiva (colores, tipografía, botones).' },
  { m:'c1', f:'Regla 60-30-10', b:'60 % dominante (fondos) · 30 % secundario (cabeceras, tarjetas) · 10 % acento (botones, avisos).' },
  { m:'c1', f:'Proceso de diseño en 4 pasos', b:'1. Investigación del usuario · 2. Diseño de la interfaz · 3. Prototipos · 4. Validación de usabilidad.' },
  { m:'c1', f:'4 principios de usabilidad', b:'Reducir carga cognitiva · Simplificar flujos · Prevenir y gestionar errores · Feedback.' },
  { m:'c1', f:'Formatos de color', b:'HEX y RGB (pantalla) · RGBA (con alfa) · HSL/HSLA (tono, saturación, luminosidad) · CMYK (impresión) · Pantone (colores directos).' },
  { m:'c2', f:'Sketch / Wireframe / Prototipo', b:'Boceto rápido (papel) / estructura y jerarquía (MockFlow) / simulación visual e interactiva (Figma).' },
  { m:'c2', f:'Logotipo vs Isotipo', b:'Logotipo = símbolo + tipografía. Isotipo = solo el símbolo.' },
  { m:'c2', f:'include vs extend', b:'include = comportamiento incluido obligatorio. extend = comportamiento opcional o condicionado.' },
  { m:'c2', f:'action vs method', b:'action = a dónde se envían los datos. method = método HTTP (GET o POST).' },
  { m:'c2', f:'th, td, tr, colspan, rowspan', b:'th encabezado · td dato · tr fila · colspan ocupa columnas · rowspan ocupa filas.' },
  { m:'c3', f:'HTML vs CSS', b:'HTML estructura el contenido; CSS controla su presentación.' },
  { m:'c3', f:'class vs id', b:'class se reutiliza en muchos elementos (.x). id identifica un elemento único (#x).' },
  { m:'c3', f:'nav a · nav > a · h2 + p', b:'Descendiente (cualquier nivel) · hijo directo · primer hermano inmediatamente después.' },
  { m:'c3', f:'em vs rem', b:'em: relativa a la fuente del contexto. rem: relativa a la fuente raíz del documento.' },
  { m:'c3', f:'Inline · Interno · Externo', b:'Atributo style (evitar) · <style> en head · archivo .css enlazado (recomendado).' },
  { m:'c3', f:'BEM', b:'Bloque__Elemento--Modificador → .tarjeta · .tarjeta__titulo · .tarjeta--destacada' },
  { m:'c3', f:'URL común · Dynamic Serving · Separate Mobile', b:'Misma URL y CSS · misma URL con HTML distinto según dispositivo · URL distinta para móvil.' },
  { m:'c4', f:'Margin vs Padding', b:'Margin separa cajas por fuera. Padding separa el contenido del borde por dentro.' },
  { m:'c4', f:'content-box vs border-box', b:'content-box: padding y borde se suman al width. border-box: van incluidos en el width.' },
  { m:'c4', f:'display:none vs visibility:hidden', b:'none no reserva espacio. hidden oculta pero mantiene el hueco.' },
  { m:'c4', f:'relative · absolute · fixed', b:'relative conserva su hueco · absolute sale del flujo y usa el ancestro posicionado · fixed se fija a la ventana.' },
  { m:'c4', f:'Flexbox vs Grid', b:'Flexbox organiza un eje (menús, componentes). Grid organiza filas y columnas (layouts, galerías).' },
  { m:'c4', f:'justify-content vs align-items', b:'En Flexbox: eje principal / eje transversal.' },
  { m:'c4', f:'Shorthand de 4 valores', b:'Arriba, derecha, abajo, izquierda (sentido horario).' },
  { m:'c5', f:'container vs container-fluid', b:'container: ancho máximo responsive. container-fluid: 100 % siempre.' },
  { m:'c5', f:'col-12 col-md-6 col-lg-4', b:'1 por fila en móvil · 2 por fila desde md · 3 por fila desde lg.' },
  { m:'c5', f:'Bootstrap vs Bootstrap Icons', b:'Framework de CSS/JS y componentes / biblioteca de iconos SVG (bi bi-…).' },
  { m:'c5', f:'Patrón de espaciado de Bootstrap', b:'{propiedad}{lado}-{tamaño}: mb-3 = margin-bottom 3; py-5 = padding vertical 5.' },
  { m:'c5', f:'Colores semánticos', b:'primary azul · secondary gris · success verde · danger rojo · warning amarillo · info cian.' },
  { m:'c6', f:'img vs iframe', b:'img muestra una imagen; iframe incrusta otro documento o recurso externo.' },
  { m:'c6', f:'video vs iframe de vídeo', b:'video reproduce un archivo propio HTML5; iframe incorpora un reproductor externo como YouTube.' },
  { m:'c6', f:'srcset vs picture', b:'srcset: varios tamaños de la misma imagen. picture/source: recursos distintos según condiciones media.' },
  { m:'c6', f:'Formatos de imagen', b:'JPEG fotos · PNG transparencia sin pérdida · SVG vectorial · WebP moderno y ligero · GIF animación simple.' },
  { m:'pr', f:'Paleta de ComparteMiMesa', b:'Verde #203C35 · Dorado #E5B86B · Crema #F7F3E9 · Terracota #C97858.' },
  { m:'pr', f:'Layout de home en escritorio', b:'220px 1fr · hero 0.9fr 1.1fr · categorías repeat(4,1fr) · productos repeat(3,1fr).' },
  { m:'pr', f:'Media queries de la práctica', b:'Home: 1000px y 600px. Pedidos: 850px (resumen a 2 columnas) y 650px (tabla a tarjetas).' },
  { m:'pr', f:'Vídeo de Black Friday', b:'iframe de youtube-nocookie dentro de .video-contenedor: width 100 %, aspect-ratio 16/9, overflow hidden.' },
  { m:'pr', f:'Tabla a tarjetas en móvil', b:'thead oculto, filas en display:block y td::before { content: attr(data-label) }.' }
];

/* ---------- PREGUNTAS DE DESARROLLO ----------
   q = enunciado, puntos = ideas que debe tener tu respuesta, modelo = respuesta modelo */
var DESARROLLOS = [
  { id:'d1', m:'c1', ra:'RA1', q:'Describe el proceso completo de diseño de una interfaz web.',
    puntos:['Investigación del usuario: hábitos, necesidades, contexto y tareas','Definir estructura y navegación','Boceto o wireframe (MockFlow)','Prototipo detallado (Figma) con colores, tipografías y versiones responsive','Validar con usuarios y corregir problemas de usabilidad','Implementar en HTML y CSS','Ventaja: menos cambios tardíos y responde a necesidades reales'],
    modelo:'Primero se investiga al usuario para conocer sus hábitos, necesidades, contexto y tareas. Con esa información se define la estructura y la navegación de la web. A continuación se crea un boceto o wireframe, por ejemplo con MockFlow, para organizar cabecera, menú, contenido, formularios y pie sin centrarse todavía en los detalles visuales. Después se prepara un prototipo más detallado en Figma, donde se concretan los colores, las tipografías, los botones, las tarjetas y las versiones responsive. Antes de programar se valida el flujo con usuarios o compañeros y se corrigen problemas de usabilidad. Por último se implementa en HTML y CSS. Este proceso reduce cambios tardíos y permite comprobar que la interfaz responde a las necesidades reales.' },
  { id:'d2', m:'c2', ra:'RA2', q:'Explica cómo se crea y aplica una guía de estilos y cómo se consigue homogeneidad.',
    puntos:['Qué es: documento con la identidad visual','Logotipo: versiones y usos correctos/incorrectos','Paleta con códigos HEX/RGB y regla 60-30-10','Tipografías y jerarquía H1, H2, cuerpo','Botones y estados hover/focus, iconos, tarjetas, tablas, espaciados','Variables CSS en :root reutilizadas en las hojas','Ejemplo de ComparteMiMesa: verde, dorado, crema, terracota; Georgia y Arial'],
    modelo:'Una guía de estilos documenta la identidad visual de la web. Incluye las versiones permitidas del logotipo y sus usos correctos, una paleta cromática con códigos HEX/RGB y la proporción 60-30-10, tipografías y jerarquías para H1, H2 y cuerpo de texto. También define botones, estados hover/focus, iconos, tarjetas, tablas, espaciados y bordes. Para mantener la coherencia en el código se pueden declarar variables CSS en :root y reutilizarlas en distintas hojas de estilo. En ComparteMiMesa se centralizan colores como verde bosque, dorado, crema y terracota, además de Georgia para titulares y Arial para texto. De esta forma todas las páginas mantienen una identidad uniforme y los cambios se realizan con mayor rapidez.' },
  { id:'d3', m:'c6', ra:'RA3', q:'Explica cómo prepararías imágenes para una web responsive.',
    puntos:['Elegir formato: JPEG/WebP fotos, PNG transparencia, SVG logos e iconos','Ajustar dimensiones al tamaño de visualización','Comprimir para reducir peso sin perder calidad apreciable','Carpeta organizada y nombres claros','alt descriptivo','srcset y sizes, o picture con source y media','loading="lazy"','Revisar proporción y aspecto en escritorio, tablet y móvil'],
    modelo:'Primero elegiría el formato según el contenido: JPEG o WebP para fotografías, PNG si necesito transparencia o gráficos sin pérdida y SVG para logotipos e iconos vectoriales. Después ajustaría las dimensiones a los tamaños de visualización y comprimiría los recursos para reducir su peso sin perder calidad de forma apreciable. Guardaría los archivos en una carpeta organizada y utilizaría nombres claros. En HTML añadiría un alt descriptivo, y para adaptar recursos utilizaría srcset y sizes o el elemento picture con source y condiciones media. También se puede aplicar loading="lazy" a imágenes que no aparecen al principio de la página. Finalmente revisaría que la proporción sea correcta y que las imágenes se vean bien en escritorio, tablet y móvil.' },
  { id:'d4', m:'c6', ra:'RA4', q:'Explica cómo integrarías un vídeo externo y qué medidas tomarías para que sea responsive.',
    puntos:['iframe con la URL de inserción del proveedor','title descriptivo y permisos de reproducción/pantalla completa','Contenedor con width:100%, overflow:hidden y relación 16:9','iframe al 100 % de ancho y alto','Ejemplo de la práctica: youtube-nocookie y .video-contenedor','Si el archivo es propio: video con controls y source','Comprobar que no desborda en móvil y dar alternativas'],
    modelo:'Si el vídeo está alojado en un servicio externo, puedo incrustarlo con iframe utilizando la URL de inserción del proveedor. Debo incluir un title descriptivo y las propiedades permitidas para reproducción y pantalla completa. El iframe se coloca dentro de un contenedor con width:100%, overflow:hidden y una relación de aspecto 16:9. El propio iframe ocupará el 100% de la anchura y altura del contenedor. En la práctica Black Friday se utiliza una URL youtube-nocookie.com/embed/... y un contenedor .video-contenedor. Si el archivo estuviera alojado en el proyecto, podría utilizar el elemento video con controls y uno o varios source. Debo comprobar que el reproductor sea usable, que no desborde en móvil y que el contenido tenga alternativas adecuadas cuando sea necesario.' },
  { id:'d5', m:'pr', ra:'Prácticas', q:'Explica la práctica ComparteMiMesa y las tecnologías aplicadas.',
    puntos:['Qué es: tienda online de juegos de mesa','Wireframe en MockFlow y prototipo responsive en Figma','Guía de estilos: paleta, tipografía, botones, iconos, tarjetas, tablas','HTML5 semántico: header, nav, main, aside, section, article, footer','CSS: variables, hoja común y hojas por página','Grid en home y Flexbox en componentes; media queries','Pedidos: tabla a tarjetas con data-label y ::before','Black Friday: Bootstrap local (navbar, carousel, cards, alert, badge, progress, accordion)','Multimedia: SVG/WebP e iframe de YouTube'],
    modelo:'ComparteMiMesa es una propuesta de tienda online de juegos de mesa. El trabajo comienza con un wireframe en MockFlow y un prototipo responsive en Figma. Después se documenta la guía de estilos con la paleta, la tipografía, botones, iconos, tarjetas y tablas. En la implementación, HTML5 estructura la página con header, nav, main, aside, section, article y footer. CSS se organiza en variables, una hoja común y hojas específicas por página. La home utiliza Grid para el menú lateral, hero, categorías y productos, mientras que Flexbox alinea elementos dentro de componentes. Las media queries reorganizan las columnas para tablet y móvil. El panel de pedidos transforma la tabla en tarjetas en móvil usando data-label y ::before. La landing Black Friday utiliza Bootstrap local: navbar, carousel, cards, alert, badge, progress y accordion. Además integra imágenes SVG/WebP e iframe de YouTube.' },
  { id:'d6', m:'c4', ra:'Extra', q:'Explica el modelo de cajas y la diferencia entre content-box y border-box, con un ejemplo de cálculo.',
    puntos:['Todo elemento es una caja rectangular','Partes de dentro a fuera: content, padding, border, margin','Qué hace cada parte','content-box (por defecto): padding y borde se suman al width','border-box: el width los incluye','Ejemplo: 200 + 40 + 4 = 244 px en content-box; 200 px en border-box','* { box-sizing: border-box; } para tamaños predecibles'],
    modelo:'En CSS todo elemento HTML se representa como una caja rectangular. De dentro hacia fuera tiene el contenido (texto o imagen, con width y height), el padding, que es el relleno interno entre el contenido y el borde, el border, que rodea contenido y relleno, y el margin, que separa la caja de las demás por fuera. Con box-sizing: content-box, que es el valor por defecto, el width solo mide el contenido, así que el padding y el borde se suman: un elemento con width 200px, padding 20px y borde de 2px mide 200 + 40 + 4 = 244px de ancho exterior. Con border-box, el width ya incluye padding y borde, así que el elemento mide 200px en total. Por eso muchas hojas de estilo, como la de la práctica, empiezan con * { box-sizing: border-box; } para que los tamaños sean predecibles.' },
  { id:'d7', m:'c4', ra:'Extra', q:'Compara Flexbox y Grid: qué son, sus propiedades principales y cuándo usar cada uno.',
    puntos:['Flexbox: unidimensional, eje principal y transversal','Se activa con display:flex en el padre','justify-content, align-items, flex-wrap, flex, order','Grid: bidimensional, filas y columnas a la vez','grid-template-columns/rows, gap, fr, repeat, grid-template-areas','Flexbox para menús y componentes; Grid para layouts y galerías','Ejemplo de la práctica: Grid en home (220px 1fr) y Flexbox en la cabecera y tarjetas'],
    modelo:'Flexbox es un sistema de maquetación unidimensional: organiza los elementos sobre un eje principal y un eje transversal. Se activa con display:flex en el contenedor padre y sus hijos directos pasan a ser flex-items. Sus propiedades principales son flex-direction, flex-wrap, justify-content para el eje principal, align-items para el transversal, y en los hijos flex, flex-grow, flex-basis y order. Grid es bidimensional: controla filas y columnas al mismo tiempo. Se activa con display:grid y usa grid-template-columns, grid-template-rows, gap, la unidad fr, repeat() y grid-template-areas. Flexbox es más adecuado para menús, barras y componentes en línea, y Grid para el layout de la página y galerías. En ComparteMiMesa la home usa Grid (220px 1fr para el lateral y el contenido, y rejillas de 3 y 4 columnas), mientras que Flexbox alinea la marca y la navegación en la cabecera y organiza las tarjetas en columna.' },
  { id:'d8', m:'c5', ra:'Extra', q:'Explica el sistema de rejilla de Bootstrap y cómo se lee col-12 col-md-6 col-lg-4.',
    puntos:['Retícula de 12 columnas','Breakpoints: xs, sm, md, lg, xl, xxl','container (ancho máximo) y container-fluid (100 %)','row contiene las columnas; g-4 separación','col-{breakpoint}-{n}: n columnas de 12 desde ese tamaño','col-12 → 1 por fila; col-md-6 → 2 desde md; col-lg-4 → 3 desde lg','offset y order para desplazar y reordenar','Ejemplo de las tarjetas de Black Friday'],
    modelo:'Bootstrap divide cada fila en una retícula de 12 columnas y usa seis tamaños de referencia: xs (base), sm, md, lg, xl y xxl. El contenido se envuelve en un .container, que tiene un ancho máximo que cambia según el breakpoint, o en un .container-fluid, que ocupa siempre el 100 %. Dentro va una .row, que contiene las columnas; la clase g-4 añade separación entre ellas. Cada columna indica cuántas de las 12 ocupa desde un tamaño: col-md-4 ocupa 4 de 12 desde md en adelante. En la práctica Black Friday las tarjetas tienen col-12 col-md-6 col-lg-4: en móvil ocupan 12 de 12 (una por fila), desde md ocupan 6 (dos por fila) y desde lg ocupan 4 (tres por fila). Además existen clases como offset-md-2, que deja dos columnas libres, y order, que cambia el orden visual.' }
];
