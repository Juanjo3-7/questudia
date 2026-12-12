/* =========================================================
   TEMARIO COMPLETO PARA LEER (Diseño de Interfaces Web)
   Basado en la "Guía completa de estudio" de Juanjo.
   Cada capítulo tiene secciones: { t: título, c: [contenido] }
   En c: un texto es HTML (párrafo, lista o tabla);
         { code: '...' } es un bloque de código;
         { ojo: '...' } es un recuadro de aviso.
   ========================================================= */

const TEMARIO = {

/* ================= CAPÍTULO 1 ================= */
c1: [
  { t: '1. Qué es una interfaz y qué es HCI', c: [
    '<p>Una <b>interfaz</b> es el medio por el que una persona se comunica con un sistema. En una web incluye la <b>navegación</b>, el <b>contenido</b>, los <b>controles</b> (botones, formularios…) y las <b>respuestas</b> que recibe el usuario.</p>',
    '<p>Diseñar una interfaz no consiste solo en que la página sea bonita: tiene que permitir que una persona <b>complete sus tareas con claridad</b>.</p>',
    '<p><b>HCI</b> (<i>Human-Computer Interaction</i>, Interacción Persona-Ordenador) es la disciplina que estudia cómo interactúan las personas con los sistemas informáticos. Para diseñar bien hay que tener en cuenta los <b>hábitos, necesidades, capacidades y contexto sociocultural</b> de los usuarios.</p>'
  ]},
  { t: '2. Principios de usabilidad', c: [
    '<p>La usabilidad mide lo fácil que resulta usar una interfaz. Hay cuatro principios que debes saber explicar con un ejemplo:</p>',
    '<table><tr><th>Principio</th><th>Qué significa</th><th>Ejemplo</th></tr>' +
    '<tr><td><b>Reducir la carga cognitiva</b></td><td>No obligar a recordar demasiadas cosas ni a aprender patrones nuevos sin necesidad.</td><td>Menús reconocibles y nombres claros.</td></tr>' +
    '<tr><td><b>Simplificar flujos</b></td><td>Quitar pasos y acciones innecesarias para completar una tarea.</td><td>Un proceso de compra corto y sencillo.</td></tr>' +
    '<tr><td><b>Prevenir y gestionar errores</b></td><td>Evitar errores cuando se pueda y explicar cómo corregirlos.</td><td>Indicar qué campo falta y confirmar al guardar.</td></tr>' +
    '<tr><td><b>Feedback</b></td><td>El sistema comunica el resultado de cada acción.</td><td>Mensaje «Pedido guardado correctamente».</td></tr></table>'
  ]},
  { t: '3. Componentes de una interfaz', c: [
    '<ul><li><b>Zonas de navegación:</b> cabecera, menú principal, menú lateral, enlaces y migas de pan.</li>' +
    '<li><b>Áreas de contenido:</b> titulares, texto, imágenes, tarjetas, tablas y vídeos.</li>' +
    '<li><b>Áreas de interacción:</b> formularios, botones, selectores, controles y enlaces accionables.</li>' +
    '<li><b>Organización semántica:</b> HTML5 representa cada zona con su etiqueta: <code>header</code>, <code>nav</code>, <code>main</code>, <code>section</code>, <code>article</code>, <code>aside</code> y <code>footer</code>.</li></ul>'
  ]},
  { t: '4. UX frente a UI', c: [
    '<table><tr><th>UX · User Experience</th><th>UI · User Interface</th></tr>' +
    '<tr><td>La <b>experiencia global</b> al usar el producto: necesidades, tareas, navegación, facilidad de uso y satisfacción.</td><td>La <b>capa visual e interactiva</b>: aspecto, colores, tipografía, botones, espaciado, estados, animaciones y microinteracciones.</td></tr>' +
    '<tr><td>Pregunta clave: <i>¿es fácil y lógico utilizarlo?</i></td><td>Pregunta clave: <i>¿cómo se ve y cómo se presentan los controles?</i></td></tr></table>',
    { ojo: 'Truco para el test: si la opción habla de necesidades, tareas, navegación o pruebas con usuarios → UX. Si habla de colores, fuentes, sombras o botones → UI.' }
  ]},
  { t: '5. Proceso de diseño en cuatro pasos', c: [
    '<table><tr><th>Paso</th><th>Qué se hace</th><th>Resultado / herramienta</th></tr>' +
    '<tr><td><b>1. Investigación del usuario</b></td><td>Identificar usuarios, necesidades, contexto, tareas y problemas.</td><td>Requisitos y objetivos.</td></tr>' +
    '<tr><td><b>2. Diseño de la interfaz</b></td><td>Organizar navegación, contenido, jerarquía, identidad y estilos.</td><td>Mapa de navegación y guía de estilos.</td></tr>' +
    '<tr><td><b>3. Construcción de prototipos</b></td><td>Representar estructura y aspecto antes de programar.</td><td>Boceto en MockFlow y prototipo en Figma.</td></tr>' +
    '<tr><td><b>4. Validación de usabilidad</b></td><td>Probar flujos, detectar dificultades y corregir.</td><td>Pruebas, feedback e iteraciones.</td></tr></table>'
  ]},
  { t: '6. SEO y estructura web', c: [
    '<p>El <b>SEO</b> (posicionamiento en buscadores) busca que los motores de búsqueda entiendan y muestren mejor una web. Ayudan: una <b>maquetación limpia</b>, los <b>encabezados</b> (h1, h2…), las <b>meta descripciones</b>, las <b>palabras clave</b>, los <b>títulos</b> y los <b>enlaces</b>.</p>',
    '<p>El <b>HTML semántico</b> también ayuda, porque describe la función de cada zona del documento:</p>',
    { code: '<header>Cabecera y marca</header>\n<nav>Menú de navegación</nav>\n<main>\n  <section>\n    <h1>Título principal</h1>\n    <article>Contenido de la página</article>\n  </section>\n</main>\n<footer>Información final</footer>' }
  ]},
  { t: '7. Teoría del color', c: [
    '<p>El color transmite sensaciones y crea identidad visual. Los colores <b>cálidos</b> y <b>fríos</b> producen impresiones distintas y se eligen según la marca, el sector y el público. La paleta no se escoge al azar: se busca <b>legibilidad, contraste y coherencia</b>.</p>',
    '<h4>Regla 60-30-10</h4>',
    '<table><tr><th>Proporción</th><th>Función</th><th>Dónde se usa</th></tr>' +
    '<tr><td><b>60 %</b></td><td>Color dominante o primario. Da unidad visual.</td><td>Fondo principal y zonas grandes.</td></tr>' +
    '<tr><td><b>30 %</b></td><td>Color secundario. Aporta contraste y estructura.</td><td>Cabeceras, bloques o tarjetas.</td></tr>' +
    '<tr><td><b>10 %</b></td><td>Color de acento. Resalta acciones o detalles.</td><td>Botones, precios o avisos.</td></tr></table>',
    '<h4>Armonías cromáticas</h4>',
    '<ul><li><b>Complementarios:</b> colores opuestos en la rueda cromática → contraste fuerte.</li>' +
    '<li><b>Análogos:</b> colores próximos en la rueda → sensación de continuidad.</li>' +
    '<li><b>Tríada:</b> tres colores separados de forma equilibrada en la rueda.</li>' +
    '<li><b>Monocromática:</b> un mismo color con distintas luminosidades o saturaciones.</li></ul>',
    '<h4>Modelos y formatos de color</h4>',
    '<ul><li><b>RGB</b>: mezcla rojo, verde y azul (pantallas). <b>HEX</b>: los mismos valores escritos en hexadecimal, por ejemplo <code>#203C35</code>.</li>' +
    '<li><b>RGBA</b>: RGB con un canal <b>alfa</b> de transparencia.</li>' +
    '<li><b>HSL / HSLA</b>: tono (<i>hue</i>), saturación y luminosidad, con alfa opcional.</li>' +
    '<li><b>CMYK</b>: cian, magenta, amarillo y negro → <b>impresión</b>.</li>' +
    '<li><b>Pantone</b>: sistema de referencia de colores directos (pigmentos).</li></ul>',
    '<p>Generadores de paletas citados en clase: <b>htmlcolorcodes.com</b> y <b>coolors.co</b>.</p>'
  ]},
  { t: '8. Bocetos con MockFlow', c: [
    '<p>Un <b>boceto o wireframe</b> representa la estructura de la página sin dedicar tiempo todavía a los detalles gráficos. Sirve para decidir dónde irán la navegación, el titular, los bloques, las tarjetas, los formularios y el pie.</p>',
    '<ul><li><b>Beneficios:</b> ahorra tiempo antes de programar, permite probar varias distribuciones, detecta problemas de navegación y se cambia rápido.</li>' +
    '<li><b>MockFlow:</b> la herramienta usada en la práctica para dibujar los wireframes de escritorio y móvil.</li>' +
    '<li><b>Qué debe mostrar:</b> zonas de navegación, contenido, controles principales y jerarquía. No hace falta poner los colores ni las imágenes definitivas.</li></ul>'
  ]},
  { t: '9. Visual Studio Code y extensiones', c: [
    '<table><tr><th>Extensión</th><th>Para qué sirve</th></tr>' +
    '<tr><td><b>css-auto-prefix</b></td><td>Añade prefijos de compatibilidad (como <code>-webkit-</code>) a algunas propiedades CSS.</td></tr>' +
    '<tr><td><b>IntelliSense for CSS class names</b></td><td>Autocompleta los nombres de las clases que existen en tus hojas de estilo.</td></tr>' +
    '<tr><td><b>CSS Navigation</b></td><td>Permite saltar desde una clase o selector a donde está definida.</td></tr>' +
    '<tr><td><b>Live Sass Compiler</b></td><td>Compila Sass a CSS mientras trabajas.</td></tr></table>',
    { ojo: 'Diferencia esencial: MockFlow sirve para estructurar visualmente la interfaz ANTES de programarla; VS Code sirve para editar el HTML y CSS de la página real.' }
  ]}
],

/* ================= CAPÍTULO 2 ================= */
c2: [
  { t: '1. Guía de estilos e identidad visual', c: [
    '<p>Una <b>guía de estilos</b> documenta las reglas visuales que deben mantenerse en todas las páginas y materiales de una marca. Tiene tres objetivos: <b>asegurar la coherencia visual</b>, <b>acelerar el diseño</b> y <b>proteger la identidad corporativa</b>.</p>',
    '<h4>Logotipo, isotipo y reglas de uso</h4>',
    '<ul><li><b>Logotipo principal:</b> versión oficial que combina <b>símbolo y tipografía</b>. Conviene tener versión en color y en blanco y negro.</li>' +
    '<li><b>Isotipo:</b> solo el <b>símbolo gráfico</b>; puede usarse como icono.</li>' +
    '<li><b>Usos correctos:</b> alto contraste con el fondo, <b>área libre</b> alrededor y <b>proporciones originales</b>.</li>' +
    '<li><b>Usos incorrectos:</b> deformar, estirar, rotar, cambiar los colores o añadir sombras no autorizadas.</li>' +
    '<li><b>Herramientas para logos:</b> Namecheap Logo Maker, Looka y Adobe Express.</li></ul>'
  ]},
  { t: '2. Paleta, tipografía y estados', c: [
    '<p>La guía identifica los <b>colores corporativos con sus códigos</b> y cómo se combinan. También fija las <b>fuentes, tamaños, pesos y colores de texto</b>. Para elegir tipografías se usa <b>Google Fonts</b>.</p>',
    '<table><tr><th>Nivel</th><th>Función</th><th>Ejemplo de los apuntes</th></tr>' +
    '<tr><td><b>H1</b></td><td>Titular principal de la página.</td><td>48 px, Bold.</td></tr>' +
    '<tr><td><b>H2</b></td><td>Título de sección o subtítulo.</td><td>24 px, SemiBold.</td></tr>' +
    '<tr><td><b>Cuerpo</b></td><td>Texto continuo y párrafos.</td><td>18 px, Regular.</td></tr></table>',
    '<p>La <b>jerarquía visual</b> permite distinguir de un vistazo qué es principal, secundario y complementario.</p>',
    '<ul><li><b>Fotografía e iconografía:</b> estilo limpio, iconos coherentes entre sí y filtros neutros.</li>' +
    '<li><b>Botones:</b> se definen aspecto, tamaño, márgenes y <b>estados hover y focus</b>.</li>' +
    '<li><b>Herramientas de apoyo:</b> PicPick, ColorZilla (cuentagotas de color), PageRuler (medir) y Web Developer Tool.</li></ul>'
  ]},
  { t: '3. Niveles de prototipado', c: [
    '<table><tr><th>Nivel</th><th>Fidelidad</th><th>Para qué</th><th>Herramientas</th></tr>' +
    '<tr><td><b>Sketching</b></td><td>Muy baja</td><td>Explorar ideas y colocar elementos rápido.</td><td>Papel, lápiz, pizarra.</td></tr>' +
    '<tr><td><b>Wireframing</b></td><td>Baja-media</td><td>Definir estructura, jerarquía y contenido.</td><td>MockFlow, Balsamiq, Wireframe.cc.</td></tr>' +
    '<tr><td><b>Prototipo interactivo</b></td><td>Media-alta</td><td>Simular navegación y flujos para probar la UX.</td><td>Figma, Penpot, ProtoPie, Axure, Proto.io, Framer.</td></tr></table>',
    '<p>Otras herramientas citadas: Miro y ProtoShare. Un prototipo permite <b>enseñar la idea, recibir feedback del cliente y detectar cambios antes de programar</b>.</p>'
  ]},
  { t: '4. HTML y XML', c: [
    '<p>Un <b>lenguaje de marcas</b> usa etiquetas para estructurar o describir contenido. <b>HTML</b> estructura documentos web. <b>XML</b> representa datos estructurados; un ejemplo son los <b>sitemaps</b>.</p>',
    '<h4>Estructura mínima de HTML5</h4>',
    { code: '<!DOCTYPE html>\n<html lang="es">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Mi página</title>\n</head>\n<body>\n  <header>Cabecera</header>\n  <nav>Menú</nav>\n  <main>Contenido</main>\n  <footer>Pie</footer>\n</body>\n</html>' },
    '<ul><li><b>DOCTYPE</b> declara que el documento es HTML5.</li><li><b>html</b> contiene todo el documento.</li><li><b>head</b> guarda metadatos, título y enlaces a recursos (CSS, fuentes…).</li><li><b>body</b> contiene lo que se ve.</li></ul>'
  ]},
  { t: '5. Imágenes, enlaces y listas', c: [
    { code: '<img src="img/foto.webp" alt="Descripción de la fotografía"\n     width="600" height="400" title="Fotografía">\n\n<a href="https://ejemplo.com">Enlace externo</a>\n<a href="pedidos.html">Ruta relativa a otra página</a>' },
    '<ul><li><b>img:</b> <code>src</code> = dónde está la imagen; <code>alt</code> = descripción (clave para accesibilidad); <code>width</code>/<code>height</code> = medidas; <code>title</code> = información extra opcional.</li>' +
    '<li><b>a:</b> <code>href</code> indica el destino.</li>' +
    '<li><b>Ruta absoluta:</b> la dirección completa (https://…). <b>Ruta relativa:</b> parte de la ubicación del proyecto (pedidos.html, img/foto.webp).</li>' +
    '<li><b>Listas:</b> <code>ol</code> ordenada (números), <code>ul</code> desordenada (viñetas), <code>li</code> cada elemento. Se pueden anidar.</li>' +
    '<li><b>div</b> es un contenedor genérico <b>sin significado semántico</b>.</li>' +
    '<li><b>frameset</b> es una técnica antigua, <b>obsoleta en HTML5</b>.</li></ul>'
  ]},
  { t: '6. Formularios', c: [
    { code: '<form action="procesar.php" method="post">\n  <label for="correo">Correo</label>\n  <input id="correo" name="correo" type="email" required>\n  <label><input type="checkbox" name="acepta"> Acepto</label>\n  <button type="submit">Enviar</button>\n</form>' },
    '<ul><li><b>form</b> agrupa los controles.</li><li><b>action</b> = a dónde se envían los datos. <b>method</b> = método HTTP, normalmente <b>GET</b> o <b>POST</b>.</li>' +
    '<li>Tipos de <b>input</b>: text, password, email, number, tel, checkbox, radio, submit y reset.</li>' +
    '<li><b>select</b> + <b>option</b> para listas de opciones; <b>textarea</b> para texto de varias líneas; <b>button</b> para botones.</li>' +
    '<li><b>label for="x"</b> se asocia al control que tiene <b>id="x"</b> (si pulsas la etiqueta, se activa el campo).</li></ul>'
  ]},
  { t: '7. Tablas', c: [
    { code: '<table>\n  <caption>Pedidos</caption>\n  <thead><tr><th>Número</th><th>Cliente</th></tr></thead>\n  <tbody><tr><td>001</td><td>Ana</td></tr></tbody>\n  <tfoot><tr><td colspan="2">Total</td></tr></tfoot>\n</table>' },
    '<ul><li><b>table</b> tabla · <b>tr</b> fila · <b>th</b> celda de encabezado · <b>td</b> celda de datos.</li>' +
    '<li><b>thead</b>, <b>tbody</b> y <b>tfoot</b> agrupan cabecera, cuerpo y pie. <b>caption</b> da un título a la tabla.</li>' +
    '<li><b>colspan</b> hace que una celda ocupe varias <b>columnas</b>; <b>rowspan</b>, varias <b>filas</b>.</li>' +
    '<li>Hoy el aspecto de la tabla se da con CSS; atributos antiguos como <code>align</code> o <code>border</code> son marcado tradicional.</li></ul>'
  ]},
  { t: '8. Figma', c: [
    '<p><b>Figma</b> es una plataforma colaborativa <b>en la nube</b> para diseñar interfaces, prototipos y sistemas de diseño. Varias personas pueden trabajar a la vez sobre el mismo diseño y compartirlo en tiempo real.</p>',
    '<p>En clase se usó para prototipar formularios complejos (por ejemplo, el registro a un evento técnico) y en <b>ComparteMiMesa</b> para concretar el aspecto de la tienda y sus versiones responsive.</p>'
  ]},
  { t: '9. Casos de uso', c: [
    '<p>Un <b>diagrama de casos de uso</b> representa los <b>actores externos</b> y las <b>funciones</b> que ofrece un sistema. Los actores pueden ser personas, roles o sistemas externos. En los apuntes aparecen: Administrador, Comercial, Cliente, Técnico de Soporte y Pasarela de Pago.</p>',
    '<ul><li><b>&lt;&lt;include&gt;&gt;</b>: un caso de uso incluye <b>obligatoriamente</b> el comportamiento de otro.</li>' +
    '<li><b>&lt;&lt;extend&gt;&gt;</b>: un caso de uso añade un comportamiento <b>opcional o condicionado</b> a otro caso base.</li>' +
    '<li><b>CRUD</b>: Create, Read, Update, Delete → Crear, Leer/Consultar, Actualizar y Borrar.</li></ul>',
    '<p>Herramientas: <b>Draw.io</b> (Diagrams.net) y <b>Creately</b>. En clase se aplicó a interfaces administrativas para el CRUD de clientes.</p>',
    { ojo: 'Ejemplo para recordarlo: «Hacer pedido» INCLUDE «Pagar» (siempre se paga). «Hacer pedido» EXTEND «Aplicar cupón» (solo si tienes uno).' }
  ]}
],

/* ================= CAPÍTULO 3 ================= */
c3: [
  { t: '1. Sintaxis básica de CSS', c: [
    '<p><b>CSS</b> define la presentación visual de los elementos HTML. Una <b>regla</b> tiene un <b>selector</b> y un bloque de <b>declaraciones</b>; cada declaración es <b>propiedad: valor;</b></p>',
    { code: '/* Comentario CSS */\nh1 {                 /* selector */\n  color: #203C35;     /* propiedad: valor */\n  font-size: 2rem;\n}' }
  ]},
  { t: '2. Unidades de medida', c: [
    '<table><tr><th>Unidad</th><th>Referencia</th><th>Uso habitual</th></tr>' +
    '<tr><td><b>px</b></td><td>Unidad fija de CSS (no es «relativa al padre»).</td><td>Bordes, detalles, medidas controladas.</td></tr>' +
    '<tr><td><b>em</b></td><td>Tamaño de fuente del <b>contexto</b> (el elemento o su padre).</td><td>Espaciado ligado a la tipografía.</td></tr>' +
    '<tr><td><b>rem</b></td><td>Tamaño de fuente de la <b>raíz</b> (html).</td><td>Escala tipográfica consistente.</td></tr>' +
    '<tr><td><b>%</b></td><td>Tamaño del elemento de referencia, según la propiedad.</td><td>Anchuras flexibles.</td></tr>' +
    '<tr><td><b>vw / vh</b></td><td>% del <b>ancho / alto</b> de la ventana (viewport).</td><td>Secciones que se adaptan a la pantalla.</td></tr>' +
    '<tr><td><b>in, cm, mm, pt, pc</b></td><td>Unidades físicas absolutas.</td><td>Impresión.</td></tr></table>',
    '<p>Para tamaños se usan <code>width</code>, <code>height</code>, <code>min-width</code> y <code>max-width</code>. En responsive, las imágenes suelen llevar <code>max-width: 100%</code>. Los apuntes recomiendan <b>rem/em</b> para escalar textos y espacios en lugar de depender solo de px.</p>',
    '<p><b>Colores en CSS:</b> nombre (<code>red</code>), HEX, RGB/RGBA y HSL/HSLA. RGBA y HSLA permiten transparencia con el canal alfa.</p>'
  ]},
  { t: '3. Formas de incluir CSS y prioridad', c: [
    '<table><tr><th>Tipo</th><th>Dónde se escribe</th><th>Cuándo usarlo</th></tr>' +
    '<tr><td><b>Inline</b></td><td>En el atributo <code>style</code> de la etiqueta.</td><td>Afecta solo a ese elemento. Evitarlo como costumbre.</td></tr>' +
    '<tr><td><b>Interno</b></td><td>Dentro de <code>&lt;style&gt;</code> en el head.</td><td>Para una página concreta; no para proyectos grandes.</td></tr>' +
    '<tr><td><b>Externo</b></td><td>En un archivo .css enlazado.</td><td><b>Recomendado</b>: separa estructura y presentación y se reutiliza.</td></tr></table>',
    { code: '<link rel="stylesheet" href="css/estilos.css">' },
    '<p>Qué regla gana depende de la <b>cascada</b>: el origen, la <b>especificidad</b> (peso) de los selectores y el <b>orden</b> (la última gana si pesan igual). <b>!important</b> fuerza una prioridad muy alta; no hay que abusar de él.</p>',
    { ojo: 'Orden de peso de selectores (de menos a más): etiqueta (p) < clase (.tarjeta) < id (#principal) < estilo inline < !important.' }
  ]},
  { t: '4. Selectores', c: [
    '<table><tr><th>Selector</th><th>Ejemplo</th><th>Qué selecciona</th></tr>' +
    '<tr><td>Etiqueta</td><td><code>p</code></td><td>Todos los párrafos.</td></tr>' +
    '<tr><td>Clase</td><td><code>.tarjeta</code></td><td>Elementos con class="tarjeta".</td></tr>' +
    '<tr><td>ID</td><td><code>#principal</code></td><td>El elemento con id="principal".</td></tr>' +
    '<tr><td>Universal</td><td><code>*</code></td><td>Todos los elementos.</td></tr>' +
    '<tr><td>Descendiente</td><td><code>nav a</code></td><td>Enlaces dentro de nav, a cualquier profundidad.</td></tr>' +
    '<tr><td>Hijo directo</td><td><code>nav &gt; a</code></td><td>Enlaces que son hijos directos de nav.</td></tr>' +
    '<tr><td>Hermano adyacente</td><td><code>h2 + p</code></td><td>El primer p justo después de un h2, con el mismo padre.</td></tr>' +
    '<tr><td>Atributo</td><td><code>input[type="text"]</code></td><td>Inputs cuyo type vale text.</td></tr>' +
    '<tr><td>Clases múltiples</td><td><code>.boton.activo</code></td><td>Elementos que tienen las dos clases.</td></tr>' +
    '<tr><td>Agrupación</td><td><code>h1, h2, h3</code></td><td>Varios selectores con las mismas reglas.</td></tr></table>',
    '<h4>Pseudoclases</h4>',
    '<ul><li><code>:link</code> enlace no visitado · <code>:visited</code> enlace visitado.</li><li><code>:hover</code> puntero encima · <code>:active</code> mientras se hace clic.</li><li><code>:focus</code> elemento con el foco (por ejemplo, navegando con el teclado).</li><li><code>:nth-child(even)</code> hijos en posición par; <code>:first-child</code> el primero.</li></ul>',
    '<p>Los <b>pseudoelementos</b> (con dos puntos dobles) crean contenido: <code>::before</code> y <code>::after</code>, por ejemplo con <code>content: attr(data-label)</code>.</p>'
  ]},
  { t: '5. Texto y tipografía', c: [
    '<table><tr><th>Propiedad</th><th>Función</th></tr>' +
    '<tr><td><code>text-align</code></td><td>Alineación horizontal: left, center, right, justify.</td></tr>' +
    '<tr><td><code>line-height</code></td><td>Altura de línea (interlineado).</td></tr>' +
    '<tr><td><code>text-decoration</code></td><td>Subrayado, línea superior o tachado.</td></tr>' +
    '<tr><td><code>text-indent</code></td><td>Sangría de la primera línea.</td></tr>' +
    '<tr><td><code>letter-spacing</code> / <code>word-spacing</code></td><td>Espacio entre letras / entre palabras.</td></tr>' +
    '<tr><td><code>text-transform</code></td><td>Mayúsculas, minúsculas o capitalizar.</td></tr>' +
    '<tr><td><code>vertical-align</code></td><td>Alineación vertical en celdas y elementos inline.</td></tr>' +
    '<tr><td><code>font-family</code></td><td>Familia tipográfica y fuentes alternativas.</td></tr>' +
    '<tr><td><code>font-size</code> / <code>font-weight</code> / <code>font-style</code></td><td>Tamaño, grosor y estilo (cursiva).</td></tr>' +
    '<tr><td><code>font-variant</code> / <code>font</code></td><td>Variantes tipográficas y propiedad abreviada.</td></tr></table>',
    '<p>Las fuentes externas se añaden con <b>Google Fonts</b> o con <b>@font-face</b>. Siempre conviene poner <b>fuentes de reserva</b> (fallbacks): si la primera no está, el navegador usa la siguiente.</p>',
    { code: 'body { font-family: "Plus Jakarta Sans", Arial, sans-serif; }' }
  ]},
  { t: '6. Fondos, listas y tablas', c: [
    '<ul><li><b>Color y fondo:</b> <code>color</code>, <code>background-color</code>, <code>background-image</code>, <code>background-position</code>, <code>background-repeat</code>, <code>background-attachment</code>, <code>background-size</code> y <code>opacity</code>.</li>' +
    '<li><b>Listas:</b> <code>list-style-type</code>, <code>list-style-image</code>, <code>list-style-position</code> y el atajo <code>list-style</code>.</li>' +
    '<li><b>Tablas:</b> <code>border-collapse</code> une los bordes contiguos; <code>border-spacing</code> los separa; <code>padding</code> da espacio interior; <code>text-align</code> y <code>vertical-align</code> alinean.</li>' +
    '<li><b>Filas cebra:</b> clases .odd/.even o el selector <code>tr:nth-child(even)</code>.</li></ul>',
    { code: 'table { width: 100%; border-collapse: collapse; }\nth, td { padding: 10px; text-align: left; }\ntbody tr:nth-child(even) { background: #F7F3E9; }' }
  ]},
  { t: '7. Buenas prácticas y BEM', c: [
    '<ul><li>Código bien <b>indentado</b>, etiquetas bien cerradas y nombres coherentes.</li>' +
    '<li>Incluir <b>meta charset="UTF-8"</b> y <b>meta viewport</b> para móviles.</li>' +
    '<li>Usar etiquetas <b>semánticas</b> y evitar el abuso de div (<b>«divitis»</b>).</li>' +
    '<li><b>alt</b> descriptivo en imágenes; label, title y alt cuando toque.</li>' +
    '<li>CSS <b>externo</b>, carpetas ordenadas (<code>css/</code>, <code>img/</code>), sin reglas repetidas y con fuentes de reserva.</li>' +
    '<li>Agrupar selectores que comparten reglas y <b>no abusar de !important</b>.</li></ul>',
    '<h4>Metodología BEM</h4>',
    '<p><b>BEM</b> = <b>B</b>lock, <b>E</b>lement, <b>M</b>odifier. Las clases se escriben <b>bloque__elemento--modificador</b>. El bloque es un componente independiente; el elemento, una parte interna; el modificador, una variante o estado.</p>',
    { code: '.tarjeta { }              /* bloque */\n.tarjeta__titulo { }      /* elemento (dos guiones bajos) */\n.tarjeta--destacada { }   /* modificador (dos guiones) */' }
  ]},
  { t: '8. Responsive y adaptive', c: [
    '<p><b>Responsive Web Design (RWD)</b>: una misma estructura se adapta a distintos anchos con CSS flexible, Grid/Flexbox, imágenes fluidas y <b>media queries</b>.</p>',
    '<p><b>Mobile First</b>: se diseña primero para el móvil y se añaden mejoras cuando hay más espacio. El enfoque tradicional parte del escritorio y va reduciendo.</p>',
    '<table><tr><th>Estrategia</th><th>Cómo funciona</th></tr>' +
    '<tr><td><b>URL común</b></td><td>Misma URL para todos los dispositivos; el diseño se adapta con CSS.</td></tr>' +
    '<tr><td><b>Dynamic Serving</b></td><td>Misma URL, pero el servidor entrega <b>HTML distinto</b> según el dispositivo.</td></tr>' +
    '<tr><td><b>Separate Mobile</b></td><td>Una <b>URL diferente</b> para la versión móvil (por ejemplo, m.ejemplo.com).</td></tr></table>',
    '<h4>Media queries</h4>',
    { code: '/* Estilo general: 3 columnas */\n.tarjetas { display: grid; grid-template-columns: repeat(3, 1fr); }\n\n/* Tablet y pantallas medianas */\n@media (max-width: 1000px) {\n  .tarjetas { grid-template-columns: repeat(2, 1fr); }\n}\n\n/* Móvil */\n@media (max-width: 600px) {\n  .tarjetas { grid-template-columns: 1fr; }\n}' },
    '<p>Una media query aplica sus reglas <b>solo cuando se cumple la condición</b>. Con <code>max-width: 600px</code>, las reglas valen para pantallas de 600 px <b>o menos</b>. Si se cumplen varias, gana la que está escrita más abajo.</p>'
  ]},
  { t: '9. Ámbitos de aplicación de CSS', c: [
    '<table><tr><th>Ámbito</th><th>Tecnología</th><th>Ejemplos</th></tr>' +
    '<tr><td>Escritorio híbrido</td><td>CSS3 en Electron/Tauri</td><td>VS Code, Slack, Discord, Spotify.</td></tr>' +
    '<tr><td>Escritorio nativo C++</td><td>Qt Style Sheets (QSS)</td><td>OBS Studio, VLC.</td></tr>' +
    '<tr><td>Móvil nativo</td><td>Flexbox / Yoga Engine</td><td>Instagram, Airbnb, UberEats.</td></tr>' +
    '<tr><td>Videojuegos</td><td>Unity USS / RmlUi</td><td>Interfaces HUD.</td></tr></table>'
  ]},
  { t: '10. Optimización de imágenes e iconos', c: [
    '<p>Preparar imágenes para la web es controlar sus <b>dimensiones y peso</b>, comprimirlas y, si hace falta, crear versiones distintas según la pantalla. Así la página carga antes y se usa mejor.</p>',
    '<ul><li><b>srcset:</b> ofrece varios tamaños de una imagen para que el navegador elija.</li>' +
    '<li><b>picture y source:</b> eligen recursos distintos, por ejemplo con <code>media="..."</code>.</li>' +
    '<li><b>alt:</b> texto alternativo; no se omite en imágenes informativas.</li>' +
    '<li><b>title:</b> texto extra opcional; <b>no sustituye</b> al alt.</li>' +
    '<li><b>Iconos:</b> Font Awesome y Material Symbols (Google Fonts).</li>' +
    '<li><b>Compresión:</b> imagecompressor.com.</li></ul>'
  ]}
],

/* ================= CAPÍTULO 4 ================= */
c4: [
  { t: '1. Box Model (modelo de cajas)', c: [
    '<p>En CSS, <b>todo elemento HTML es una caja rectangular</b>. De dentro hacia fuera tiene cuatro partes:</p>',
    '<table><tr><th>Parte</th><th>Qué es</th><th>Propiedades</th></tr>' +
    '<tr><td><b>Content</b></td><td>El contenido: texto, imagen u otros elementos.</td><td>width, height</td></tr>' +
    '<tr><td><b>Padding</b></td><td>Relleno <b>interno</b> entre el contenido y el borde.</td><td>padding</td></tr>' +
    '<tr><td><b>Border</b></td><td>Borde que rodea contenido y relleno.</td><td>border-width, border-style, border-color, border-radius</td></tr>' +
    '<tr><td><b>Margin</b></td><td>Margen <b>exterior</b> que separa la caja de las demás.</td><td>margin</td></tr></table>'
  ]},
  { t: '2. Atajos (shorthand) de padding y margin', c: [
    '<table><tr><th>Valores</th><th>Significado</th><th>Ejemplo</th></tr>' +
    '<tr><td>1</td><td>Los cuatro lados.</td><td><code>padding: 20px;</code></td></tr>' +
    '<tr><td>2</td><td>Arriba/abajo · izquierda/derecha.</td><td><code>margin: 15px 10px;</code></td></tr>' +
    '<tr><td>3</td><td>Arriba · izquierda/derecha · abajo.</td><td><code>padding: 10px 20px 15px;</code></td></tr>' +
    '<tr><td>4</td><td>Arriba, derecha, abajo, izquierda (<b>sentido horario</b>).</td><td><code>margin: 20px 40px 10px 50px;</code></td></tr></table>',
    '<p><b>Centrar un bloque horizontalmente</b> (método clásico): darle un ancho y usar <code>margin: 0 auto;</code> (o margin-left y margin-right en auto).</p>'
  ]},
  { t: '3. content-box frente a border-box', c: [
    '<p>Con <b>content-box</b> (valor por defecto), width y height miden solo el contenido: el padding y el borde <b>se suman</b>. Con <b>border-box</b>, width y height <b>ya incluyen</b> contenido, padding y borde.</p>',
    { code: '/* content-box: 200 + 20·2 + 2·2 = 244px de ancho exterior */\n.elemento { width: 200px; padding: 20px; border: 2px solid; box-sizing: content-box; }\n\n/* border-box: el ancho total es 200px */\n.elemento { width: 200px; padding: 20px; border: 2px solid; box-sizing: border-box; }' },
    '<p>Para que los tamaños sean predecibles, muchas hojas empiezan con <code>* { box-sizing: border-box; }</code> (también la práctica).</p>',
    { ojo: 'Cálculo típico de examen: ancho exterior en content-box = width + padding izquierdo + padding derecho + borde izquierdo + borde derecho. ¡El margin no cuenta en el tamaño de la caja!' }
  ]},
  { t: '4. display, visibility y overflow', c: [
    '<table><tr><th>Propiedad</th><th>Valores y efecto</th></tr>' +
    '<tr><td><code>display</code></td><td><b>block</b> (ocupa toda la línea), <b>inline</b> (en línea, sin width/height), <b>inline-block</b> (en línea pero acepta medidas) o <b>none</b> (lo quita y <b>no reserva espacio</b>).</td></tr>' +
    '<tr><td><code>visibility</code></td><td><b>visible</b> o <b>hidden</b>. hidden lo oculta pero <b>mantiene el hueco</b>.</td></tr>' +
    '<tr><td><code>overflow</code></td><td><b>visible</b> (se sale), <b>hidden</b> (se recorta), <b>scroll</b> (barras siempre) o <b>auto</b> (barras solo si hace falta).</td></tr></table>'
  ]},
  { t: '5. position y z-index', c: [
    '<table><tr><th>Valor</th><th>Comportamiento</th></tr>' +
    '<tr><td><b>static</b></td><td>Por defecto. Sigue el flujo normal; top/left no lo mueven.</td></tr>' +
    '<tr><td><b>relative</b></td><td>Se desplaza desde su sitio original y <b>conserva su hueco</b>. Sirve de referencia a los hijos absolute.</td></tr>' +
    '<tr><td><b>absolute</b></td><td><b>Sale del flujo</b> y se coloca respecto al <b>ancestro posicionado más cercano</b> (si no hay, respecto al bloque inicial).</td></tr>' +
    '<tr><td><b>fixed</b></td><td>Se coloca respecto a la <b>ventana</b> y se queda fijo al hacer scroll.</td></tr></table>',
    '<p><b>z-index</b> controla el orden de apilamiento (eje Z): un número mayor suele quedar delante, <b>dentro del mismo contexto de apilamiento</b>. Un padre con z-index crea un contexto que puede impedir que un hijo pase detrás de él; la solución depende del caso (no memorices «z-index negativo» como solución universal).</p>',
    { code: '.tarjeta { position: relative; }\n.tarjeta .etiqueta {\n  position: absolute;   /* se coloca respecto a .tarjeta */\n  top: 10px;\n  right: 10px;\n}' }
  ]},
  { t: '6. float y clear', c: [
    '<p><b>float: left / right / none</b> se usaba para hacer columnas o para que el texto rodee una imagen. El elemento flotado sale en parte del flujo y el contenido lo rodea.</p>',
    '<p><b>clear: left / right / both</b> hace que un elemento no se vea afectado por los flotantes de ese lado. Hoy, para layouts completos, se prefieren <b>Flexbox y Grid</b>.</p>'
  ]},
  { t: '7. Flexbox: una dimensión', c: [
    '<p><b>Flexbox</b> (<i>Flexible Box Layout</i>) reparte elementos dentro de un contenedor flexible. Es <b>unidimensional</b>: trabaja sobre un <b>eje principal</b> y un <b>eje transversal</b>. Se activa con <code>display: flex</code> en el <b>padre</b>; sus hijos directos son <b>flex-items</b>.</p>',
    '<h4>Propiedades del contenedor (padre)</h4>',
    '<table><tr><th>Propiedad</th><th>Para qué</th><th>Valores</th></tr>' +
    '<tr><td><code>flex-direction</code></td><td>Define el eje principal.</td><td>row, column, row-reverse, column-reverse</td></tr>' +
    '<tr><td><code>flex-wrap</code></td><td>Si los ítems pueden saltar de línea.</td><td>wrap, nowrap</td></tr>' +
    '<tr><td><code>flex-flow</code></td><td>Atajo de dirección + salto.</td><td>row wrap</td></tr>' +
    '<tr><td><code>justify-content</code></td><td>Reparte en el <b>eje principal</b>.</td><td>flex-start, center, flex-end, space-between, space-around, space-evenly</td></tr>' +
    '<tr><td><code>align-items</code></td><td>Alinea en el <b>eje transversal</b>.</td><td>flex-start, center, flex-end, stretch</td></tr>' +
    '<tr><td><code>align-content</code></td><td>Reparte varias líneas (con wrap).</td><td>flex-start, center, space-between…</td></tr>' +
    '<tr><td><code>gap</code></td><td>Espacio entre ítems.</td><td>1rem, 16px…</td></tr></table>',
    '<h4>Propiedades de los hijos</h4>',
    '<ul><li><b>flex-basis:</b> tamaño inicial antes de repartir el espacio sobrante.</li><li><b>flex-grow:</b> cuánto crece para ocupar espacio libre (por defecto <b>0</b>).</li><li><b>flex: 1</b> → los ítems se reparten el espacio a partes iguales.</li><li><b>order:</b> cambia el orden visual sin tocar el HTML.</li><li><b>align-self:</b> cambia la alineación de un solo hijo.</li></ul>',
    { code: '.contenedor {\n  display: flex;\n  flex-direction: row;\n  flex-wrap: wrap;\n  justify-content: space-between;\n  align-items: center;\n  gap: 1rem;\n}\n.item { flex: 1; }' },
    { ojo: 'Con flex-direction: column el eje principal pasa a ser vertical: justify-content reparte en vertical y align-items alinea en horizontal.' }
  ]},
  { t: '8. CSS Grid: dos dimensiones', c: [
    '<p><b>Grid</b> organiza <b>filas y columnas a la vez</b>. Es ideal para el layout de la página y para galerías. Se activa con <code>display: grid</code> en el padre.</p>',
    '<ul><li><b>grid-template-columns:</b> número y ancho de columnas (<code>50% 50%</code>, <code>repeat(3, 1fr)</code>).</li>' +
    '<li><b>grid-template-rows:</b> altura de las filas.</li>' +
    '<li><b>gap</b> (row-gap, column-gap): separación entre celdas.</li>' +
    '<li><b>fr:</b> unidad fraccionaria que reparte el espacio libre de forma proporcional.</li>' +
    '<li><b>repeat(n, tamaño):</b> evita repetir la misma medida.</li>' +
    '<li><b>grid-auto-rows:</b> tamaño de las filas que se crean solas.</li>' +
    '<li><b>justify-items / align-items:</b> alinean dentro de las celdas; justify-self / align-self, un solo ítem.</li>' +
    '<li><b>grid-column / grid-row:</b> hacen que un elemento ocupe varias celdas.</li>' +
    '<li><b>grid-template-areas + grid-area:</b> nombran zonas y las asignan a los hijos.</li></ul>',
    { code: '.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 1rem;\n}\n.layout {\n  display: grid;\n  grid-template-columns: 180px 1fr;\n  grid-template-areas: "nav main";\n}\nnav  { grid-area: nav; }\nmain { grid-area: main; }' },
    '<table><tr><th>Flexbox</th><th>Grid</th></tr>' +
    '<tr><td>Unidimensional: una fila o una columna.</td><td>Bidimensional: filas y columnas a la vez.</td></tr>' +
    '<tr><td>Menús, alineación y componentes en línea.</td><td>Layouts de página, galerías y estructuras complejas.</td></tr>' +
    '<tr><td>justify-content, align-items, flex-wrap.</td><td>grid-template-columns, grid-template-rows, gap, grid-area.</td></tr></table>'
  ]}
],

/* ================= CAPÍTULO 5 ================= */
c5: [
  { t: '1. Qué es Bootstrap', c: [
    '<p><b>Bootstrap</b> es un <b>framework</b> para diseñar interfaces: trae estilos, un sistema de retícula (grid) y componentes ya hechos. Lo crearon <b>Mark Otto y Jacob Thornton en Twitter en 2011</b>. Usa HTML, CSS, <b>Sass</b> (LESS en la versión 3) y JavaScript.</p>',
    '<ul><li><b>Ventajas:</b> rapidez, componentes reutilizables, consistencia visual, mucha documentación y una gran comunidad.</li>' +
    '<li><b>Inconvenientes:</b> puede pesar si se incluye todo sin optimizar, y las webs se parecen entre sí si no se personaliza.</li></ul>'
  ]},
  { t: '2. Integración por CDN o en local', c: [
    '<table><tr><th>CDN (remoto)</th><th>Local</th></tr>' +
    '<tr><td>Se enlazan archivos alojados en una red de distribución de contenido. Es rápido para empezar y no guardas los archivos en el proyecto.</td>' +
    '<td>Se descargan los archivos y se guardan <b>dentro del proyecto</b>. Se recomiendan las versiones <b>minificadas</b> (.min.css y .min.js) y quitar lo que no se use.</td></tr></table>',
    '<p>En la práctica hay una carpeta <code>vendor/bootstrap/</code> con <code>bootstrap.min.css</code> y <code>bootstrap.bundle.min.js</code>, además de <code>bootstrap-icons.min.css</code>: es una <b>integración local</b>.</p>'
  ]},
  { t: '3. El grid de Bootstrap', c: [
    '<p>Bootstrap divide cada fila en <b>12 columnas</b> y usa <b>puntos de ruptura</b> (breakpoints) para cambiar la distribución: <b>xs</b> (tamaño base), <b>sm, md, lg, xl y xxl</b> → seis tamaños.</p>',
    '<table><tr><th>Clase</th><th>Significado</th></tr>' +
    '<tr><td><code>.container</code></td><td>Contenedor con un <b>ancho máximo</b> que cambia según el breakpoint; centra el contenido.</td></tr>' +
    '<tr><td><code>.container-fluid</code></td><td>Ocupa el <b>100 %</b> del ancho siempre.</td></tr>' +
    '<tr><td><code>.row</code></td><td>Fila que contiene las columnas.</td></tr>' +
    '<tr><td><code>.col-md-4</code></td><td>Ocupa <b>4 de 12</b> columnas desde md en adelante (un tercio).</td></tr>' +
    '<tr><td><code>.offset-md-2</code></td><td>Deja 2 columnas libres antes, desde md.</td></tr>' +
    '<tr><td><code>.order-1</code></td><td>Cambia el orden visual.</td></tr>' +
    '<tr><td><code>.g-4</code></td><td>Separación (gutter) entre columnas.</td></tr></table>',
    { code: '<div class="container">\n  <div class="row g-4">\n    <div class="col-12 col-md-6 col-lg-4">Tarjeta</div>\n    <div class="col-12 col-md-6 col-lg-4">Tarjeta</div>\n    <div class="col-12 col-md-6 col-lg-4">Tarjeta</div>\n  </div>\n</div>' },
    '<p>Cómo se lee <b>col-12 col-md-6 col-lg-4</b>: en móvil ocupa 12/12 (<b>1 por fila</b>), desde md ocupa 6/12 (<b>2 por fila</b>) y desde lg ocupa 4/12 (<b>3 por fila</b>).</p>',
    { ojo: 'Truco: columnas por fila = 12 ÷ número de la clase. col-3 → 4 por fila; col-4 → 3; col-6 → 2; col-12 → 1.' }
  ]},
  { t: '4. Clases utilitarias', c: [
    '<h4>Colores</h4>',
    '<p>Prefijos: <code>.bg-</code> (fondo), <code>.text-</code> (texto), <code>.border-</code> (borde). Colores: <b>primary</b> azul, <b>secondary</b> gris, <b>success</b> verde, <b>danger</b> rojo, <b>warning</b> amarillo, <b>info</b> cian, <b>light</b>, <b>dark</b>, <b>white</b> y <b>muted</b> (solo texto). Ejemplo: <code>bg-success text-white</code>.</p>',
    '<h4>Texto</h4>',
    '<ul><li><code>display-1</code> a <code>display-6</code>: títulos grandes. <code>lead</code>: párrafo de introducción. <code>small</code>: texto pequeño.</li><li>Alineación: <code>text-start</code>, <code>text-center</code>, <code>text-end</code>.</li><li>Transformación: <code>text-uppercase</code>, <code>text-lowercase</code>, <code>text-capitalize</code>.</li></ul>',
    '<h4>Espaciado</h4>',
    '<p>Patrón <b>{propiedad}{lado}-{tamaño}</b>. Propiedad: <b>m</b> margin, <b>p</b> padding. Lado: <b>t</b> arriba, <b>b</b> abajo, <b>s</b> inicio (izquierda), <b>e</b> final (derecha), <b>x</b> horizontal, <b>y</b> vertical, nada = todos. Tamaño de 0 a 5 (o auto).</p>',
    '<p>Ejemplos: <code>p-2</code> padding 2 en todos los lados · <code>mb-3</code> margin-bottom 3 · <code>py-5</code> padding arriba y abajo 5 · <code>mt-auto</code> margin-top automático.</p>',
    '<h4>Bordes y redondeo</h4>',
    '<p><code>border</code>, <code>border-top</code>, <code>border-bottom</code>, <code>border-start</code>, <code>border-end</code>; grosores <code>border-1</code> a <code>border-5</code>; <code>border-opacity-75/50/25/10</code>. Redondeo: <code>rounded</code>, <code>rounded-0</code> a <code>rounded-5</code>, <code>rounded-circle</code> (círculo) y <code>rounded-pill</code> (píldora).</p>'
  ]},
  { t: '5. Componentes', c: [
    '<table><tr><th>Componente</th><th>Para qué sirve</th></tr>' +
    '<tr><td><b>Navbar</b></td><td>Barra de navegación que se contrae en móvil (botón <code>navbar-toggler</code>).</td></tr>' +
    '<tr><td><b>Card</b></td><td>Tarjeta con imagen, título, texto y acciones (<code>card</code>, <code>card-body</code>).</td></tr>' +
    '<tr><td><b>Buttons</b></td><td>Botones: <code>btn btn-primary</code>.</td></tr>' +
    '<tr><td><b>Forms</b></td><td>Controles con <code>form-label</code> y <code>form-control</code>.</td></tr>' +
    '<tr><td><b>Carousel</b></td><td>Carrusel de imágenes o mensajes, con JavaScript.</td></tr>' +
    '<tr><td><b>List group</b></td><td>Lista de elementos con el mismo aspecto.</td></tr>' +
    '<tr><td><b>Alert</b></td><td>Aviso destacado para informar o advertir.</td></tr>' +
    '<tr><td><b>Accordion</b></td><td>Bloques desplegables, útiles para preguntas frecuentes.</td></tr>' +
    '<tr><td><b>Badge</b></td><td>Etiqueta pequeña para estados, categorías o descuentos.</td></tr>' +
    '<tr><td><b>Progress</b></td><td>Barra que muestra un porcentaje o avance.</td></tr></table>'
  ]},
  { t: '6. Bootstrap Icons', c: [
    '<p><b>Bootstrap Icons</b> es una <b>biblioteca de iconos SVG</b>, separada del framework. Los iconos se ponen con clases y se personalizan con <code>font-size</code> y <code>color</code>:</p>',
    { code: '<i class="bi bi-whatsapp"></i>\n<i class="bi bi-house"></i>\n<i class="bi bi-shop"></i>' },
    { ojo: 'No confundas: Bootstrap = framework de estilos y componentes; Bootstrap Icons = biblioteca de iconos. Y una utilidad (.text-center, .mb-3) no es un componente (navbar, carousel).' }
  ]}
],

/* ================= CAPÍTULO 6 ================= */
c6: [
  { t: 'Aviso sobre este capítulo', c: [
    { ojo: 'En tus apuntes no hay un tema 6 completo. Este capítulo es un complemento para RA3 y RA4: usa lo que sí aparece (img, alt, srcset, picture, iframe) y lo que se ve en la práctica. Compáralo con el aula virtual por si hay diapositivas de clase.' }
  ]},
  { t: 'RA3 · 1. Preparar archivos multimedia', c: [
    '<p>Preparar un recurso multimedia es: <b>elegir el archivo adecuado</b>, comprobar sus <b>dimensiones y calidad</b>, <b>optimizar su peso</b>, preparar <b>alternativas</b> cuando haga falta y darle un <b>nombre y ubicación</b> coherentes en el proyecto.</p>'
  ]},
  { t: 'RA3 · 2. Formatos de imagen', c: [
    '<table><tr><th>Formato</th><th>Características</th><th>Uso típico</th></tr>' +
    '<tr><td><b>JPEG / JPG</b></td><td>Compresión <b>con pérdida</b>. Sin transparencia.</td><td>Fotografías con muchos colores.</td></tr>' +
    '<tr><td><b>PNG</b></td><td>Compresión <b>sin pérdida</b>. Con <b>transparencia</b>. Puede pesar mucho.</td><td>Logos con transparencia, capturas, gráficos.</td></tr>' +
    '<tr><td><b>SVG</b></td><td><b>Vectorial</b>: escala sin perder calidad. Se define con XML.</td><td>Iconos y logotipos.</td></tr>' +
    '<tr><td><b>WebP</b></td><td>Moderno: buen equilibrio calidad/peso. Puede tener transparencia.</td><td>Imágenes web optimizadas.</td></tr>' +
    '<tr><td><b>GIF</b></td><td>Paleta limitada (pocos colores). Permite <b>animaciones</b> sencillas.</td><td>Animaciones simples.</td></tr></table>'
  ]},
  { t: 'RA3 · 3. Qué revisar antes de poner una imagen', c: [
    '<ul><li><b>Dimensiones:</b> adecuadas al hueco donde se mostrará; no descargar una imagen enorme para verla pequeña.</li>' +
    '<li><b>Peso:</b> comprimir y exportar al formato adecuado sin degradar demasiado la calidad.</li>' +
    '<li><b>Resolución:</b> suficiente para el tamaño y la densidad de pantalla.</li>' +
    '<li><b>Proporción:</b> decidir si se recorta o se ve entera → <code>object-fit: cover</code> (rellena recortando) o <code>contain</code> (se ve completa).</li>' +
    '<li><b>Accesibilidad:</b> alt descriptivo en las informativas; <code>alt=""</code> en las decorativas.</li>' +
    '<li><b>Organización:</b> carpetas claras como <code>img/</code> o <code>assets/img/</code>.</li></ul>'
  ]},
  { t: 'RA3 · 4. Imágenes adaptables: srcset, sizes y picture', c: [
    { code: '<img src="img/foto-800.webp"\n     srcset="img/foto-400.webp 400w,\n             img/foto-800.webp 800w,\n             img/foto-1200.webp 1200w"\n     sizes="(max-width: 600px) 100vw, 50vw"\n     alt="Grupo de personas jugando a un juego de mesa"\n     loading="lazy">' },
    '<ul><li><b>src:</b> la imagen por defecto.</li><li><b>srcset:</b> candidatos con su anchura (400w, 800w…).</li><li><b>sizes:</b> cuánto espacio ocupará la imagen según la pantalla (aquí: todo el ancho en móvil, la mitad en el resto).</li><li><b>loading="lazy":</b> no la descarga hasta que está cerca de verse.</li></ul>',
    { code: '<picture>\n  <source media="(max-width: 600px)" srcset="img/banner-movil.webp">\n  <source media="(min-width: 601px)" srcset="img/banner-escritorio.webp">\n  <img src="img/banner.webp" alt="Personas jugando juntas">\n</picture>' },
    '<p><b>picture</b> ofrece fuentes alternativas; cada <b>source</b> puede tener una condición <code>media</code> o un formato distinto. El <b>img</b> final es la alternativa por defecto y aporta el <b>alt</b>.</p>',
    { ojo: 'srcset = la MISMA imagen en varios tamaños. picture = imágenes DISTINTAS según la condición (por ejemplo, un banner recortado para móvil).' }
  ]},
  { t: 'RA4 · 5. Vídeo HTML5', c: [
    { code: '<video controls width="640" poster="img/miniatura.jpg">\n  <source src="video/demostracion.mp4" type="video/mp4">\n  Tu navegador no puede reproducir este vídeo.\n</video>' },
    '<ul><li><b>video</b> integra un reproductor nativo del navegador.</li><li><b>controls</b> muestra los botones de reproducir, pausa, volumen…</li><li><b>poster</b> es la imagen que se ve antes de reproducir.</li><li><b>source</b> permite dar formatos alternativos.</li><li>El <b>texto de dentro</b> se muestra si el navegador no puede reproducirlo.</li></ul>'
  ]},
  { t: 'RA4 · 6. Audio HTML5', c: [
    { code: '<audio controls>\n  <source src="audio/explicacion.mp3" type="audio/mpeg">\n  Tu navegador no puede reproducir este audio.\n</audio>' },
    '<p><b>audio</b> integra sonido nativo; <b>controls</b> permite iniciar, pausar y controlarlo. Se pueden poner varios <b>source</b> como alternativas. Un mp3 lleva <code>type="audio/mpeg"</code>.</p>'
  ]},
  { t: 'RA4 · 7. Contenido externo con iframe', c: [
    { code: '<div class="video-contenedor">\n  <iframe\n    src="https://www.youtube-nocookie.com/embed/ID_DEL_VIDEO"\n    title="Título descriptivo del vídeo"\n    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"\n    allowfullscreen>\n  </iframe>\n</div>' },
    '<p><b>iframe</b> incrusta otro documento o recurso externo dentro de la página. En la práctica se usa la URL de inserción de YouTube en el dominio <b>youtube-nocookie.com</b>. Lleva un <b>title</b> descriptivo y va dentro de un <b>contenedor responsive</b>.</p>',
    { ojo: 'No es lo mismo: iframe = reproductor de un proveedor externo (YouTube). video = un archivo tuyo alojado en el proyecto.' }
  ]},
  { t: 'RA4 · 8. Interactividad y buena experiencia', c: [
    '<ul><li>Los controles deben ser <b>evidentes y accesibles</b>. No reproducir audio de forma inesperada.</li>' +
    '<li>El vídeo debe encajar en el responsive y <b>mantener la proporción</b> (por ejemplo 16:9).</li>' +
    '<li>Para información importante, dar <b>alternativa textual</b>, subtítulos o transcripción.</li>' +
    '<li>Elegir bien la etiqueta: <b>img</b> imágenes · <b>audio</b> sonido · <b>video</b> vídeo propio · <b>iframe</b> contenido externo · <b>SVG</b>/iconos gráficos vectoriales.</li></ul>'
  ]}
],

/* ================= PRÁCTICAS ================= */
pr: [
  { t: '1. Las dos entregas', c: [
    '<p>Las dos prácticas giran en torno a <b>ComparteMiMesa</b>, una <b>tienda online de juegos de mesa</b>, y muestran la evolución desde el diseño inicial hasta la web terminada.</p>',
    '<table><tr><th>Entrega</th><th>Qué contiene</th><th>Qué demuestra</th></tr>' +
    '<tr><td><b>ComparteMiMesa</b> (inicial)</td><td>index, home, pedidos, guía de estilos, boceto y prototipo, con CSS común e imágenes.</td><td>Estructura, guía visual, wireframe de MockFlow, prototipo de Figma, tienda y panel de pedidos.</td></tr>' +
    '<tr><td><b>Practica2</b> (actualizada)</td><td>Añade landing <b>Black Friday</b>, página de <b>recursos/licencias</b>, CSS por página, <b>variables</b>, <b>Bootstrap</b> e iconos locales, prototipos de escritorio/tablet/móvil.</td><td>Entrega organizada, responsive, con Bootstrap y multimedia incrustada.</td></tr></table>'
  ]},
  { t: '2. Flujo completo de trabajo', c: [
    '<table><tr><th>Fase</th><th>En el proyecto</th><th>Por qué</th></tr>' +
    '<tr><td><b>1. Boceto</b></td><td>MockFlow: escritorio y versión responsive.</td><td>Definir zonas, navegación y distribución antes de programar.</td></tr>' +
    '<tr><td><b>2. Prototipo visual</b></td><td>Figma: diseño de la tienda y variantes responsive.</td><td>Concretar colores, tipografía, tamaños y aspecto final.</td></tr>' +
    '<tr><td><b>3. Guía de estilos</b></td><td>Colores, tipografías, botones, iconos, tarjetas, tablas y estados.</td><td>Coherencia entre páginas e implementación más sencilla.</td></tr>' +
    '<tr><td><b>4. Implementación</b></td><td>HTML5 (estructura) + CSS (presentación y responsive) + Bootstrap en Black Friday.</td><td>Convertir el diseño en páginas reales.</td></tr>' +
    '<tr><td><b>5. Revisión y recursos</b></td><td>Página de recursos y licencias; revisión en escritorio, tablet y móvil.</td><td>Comprobar fuentes, adaptación y coherencia final.</td></tr></table>',
    '<p>Orden visual de la evidencia: primero el <b>wireframe</b> (estructura básica), luego el <b>prototipo de escritorio</b> (ya con paleta, tipografía, imágenes y tarjetas) y por último la <b>versión móvil</b> (una sola columna y lectura vertical).</p>'
  ]},
  { t: '3. Organización de archivos', c: [
    { code: 'Practica2/\n├── index.html            # Presentación y enlaces del proyecto\n├── guia_de_estilos.html  # Identidad visual y reglas\n├── boceto.html           # Capturas de MockFlow\n├── prototipo.html        # Capturas escritorio/tablet/móvil\n├── home.html             # Página principal de la tienda\n├── pedidos.html          # Panel de administración de pedidos\n├── blackfriday.html      # Landing promocional con Bootstrap\n├── recursos.html         # Fuentes y licencias\n├── css/\n│   ├── variables.css     # Colores, fuentes, radios\n│   ├── comun.css         # Reglas compartidas\n│   ├── home.css\n│   ├── pedidos.css\n│   └── blackfriday.css\n├── img/                  # SVG y WebP\n└── vendor/\n    ├── bootstrap/css/bootstrap.min.css\n    ├── bootstrap/js/bootstrap.bundle.min.js\n    └── bootstrap-icons/bootstrap-icons.min.css' }
  ]},
  { t: '4. Para qué sirve cada página', c: [
    '<table><tr><th>Archivo</th><th>Función</th><th>Conceptos que demuestra</th></tr>' +
    '<tr><td>index.html</td><td>Presenta el proyecto, tecnologías, páginas y metodología.</td><td>HTML semántico, tablas, enlaces internos y externos.</td></tr>' +
    '<tr><td>guia_de_estilos.html</td><td>Identidad, paleta, tipografía, botones, iconos, tarjetas y tablas.</td><td>UI, guía visual, consistencia, estados.</td></tr>' +
    '<tr><td>boceto.html</td><td>Wireframes de escritorio y móvil.</td><td>MockFlow, wireframe, responsive inicial.</td></tr>' +
    '<tr><td>prototipo.html</td><td>Diseño para escritorio, tablet y móvil.</td><td>Figma, prototipado, adaptación.</td></tr>' +
    '<tr><td>home.html</td><td>Tienda, categorías, productos y carrito de muestra.</td><td>Grid, Flexbox, imágenes, alt, lazy loading.</td></tr>' +
    '<tr><td>pedidos.html</td><td>Panel de administración con resúmenes y tabla.</td><td>Tablas, Grid, responsive, etiquetas de estado.</td></tr>' +
    '<tr><td>blackfriday.html</td><td>Landing con carrusel, tarjetas, avisos, progreso, FAQ y vídeo.</td><td>Bootstrap, Bootstrap Icons, iframe, responsive.</td></tr>' +
    '<tr><td>recursos.html</td><td>Procedencia de imágenes y bibliotecas.</td><td>Licencias y organización de recursos.</td></tr></table>'
  ]},
  { t: '5. HTML semántico de home.html', c: [
    '<p><b>header</b> lleva la marca y la navegación; <b>nav</b> agrupa los enlaces; <b>main</b> el contenido principal; <b>aside</b> el menú lateral de categorías; <b>section</b> agrupa el hero, categorías, destacados y carrito; <b>article</b> es cada tarjeta de producto; <b>footer</b> cierra la página.</p>',
    { code: '<header class="cabecera-tienda">\n  <div class="contenedor cabecera-interior">\n    <a class="marca" href="home.html">...</a>\n    <nav aria-label="Menú principal">...</nav>\n  </div>\n</header>\n<main class="contenido-tienda home-layout">\n  <aside class="menu-categorias">...</aside>\n  <div class="home-contenido">\n    <section class="hero-home">...</section>\n    <section id="categorias">...</section>\n    <section id="destacados">\n      <article class="tarjeta-producto">...</article>\n    </section>\n  </div>\n</main>\n<footer class="pie-tienda">...</footer>' },
    '<p>Las tarjetas de producto tienen imagen con alt, título, precio y botón «Añadir al carrito». Las imágenes de categorías y productos llevan <code>loading="lazy"</code>.</p>'
  ]},
  { t: '6. Rutas y enlaces', c: [
    '<p>La práctica usa <b>rutas relativas</b>: <code>home.html</code>, <code>pedidos.html</code>, <code>css/home.css</code>, <code>img/catan.webp</code>. Los enlaces como <code>#destacados</code> o <code>#carrito</code> son <b>anclas</b> a secciones de la misma página. Si mueves un archivo de carpeta, hay que actualizar sus rutas o el recurso queda roto.</p>'
  ]},
  { t: '7. Variables CSS', c: [
    '<p>En <b>variables.css</b> se centralizan colores, fuentes, tamaños, radio de bordes y sombra. Se declaran en <b>:root</b> con <b>--nombre</b> y se usan con <b>var(--nombre)</b>. Así una decisión de diseño se cambia <b>una sola vez</b> y vale para todo el proyecto.</p>',
    { code: ':root {\n  --verde-bosque: #203C35;\n  --dorado: #E5B86B;\n  --crema: #F7F3E9;\n  --terracota: #C97858;\n  --gris-texto: #333333;\n  --blanco: #FFFFFF;\n  --gris-borde: #E2DED4;\n  --fuente-titulos: Georgia, serif;\n  --fuente-textos: Arial, sans-serif;\n  --tamano-texto: 16px;\n  --radio-borde: 9px;\n  --sombra-suave: 0 3px 12px rgba(32,60,53,.08);\n}\nbody { background: var(--crema); color: var(--gris-texto); }\nh1, h2, h3 { color: var(--verde-bosque); font-family: var(--fuente-titulos); }' },
    '<p><b>Paleta:</b> verde bosque #203C35, dorado #E5B86B, crema #F7F3E9, terracota #C97858, gris texto #333333, blanco #FFFFFF y gris borde #E2DED4. <b>Fuentes:</b> Georgia para titulares y Arial para textos.</p>'
  ]},
  { t: '8. CSS común (comun.css)', c: [
    '<ul><li><code>* { box-sizing: border-box; }</code> en todos los elementos.</li>' +
    '<li>Fondo, color, fuente, tamaño de texto y line-height del body.</li>' +
    '<li>Imágenes limitadas con <code>max-width: 100%</code>.</li>' +
    '<li>Colores de enlaces y su estado hover.</li>' +
    '<li>Estilos comunes de cabecera, marca, menú, botones y pie.</li>' +
    '<li><b>Flexbox</b> para alinear la marca y la navegación en la cabecera.</li></ul>',
    { ojo: 'Error real que hay en comun.css: line-height: 1,5; (con coma). En CSS los decimales van con punto: line-height: 1.5;' }
  ]},
  { t: '9. Home: layout con Grid', c: [
    '<p>Cuadrícula con menú lateral de <b>220px</b> y contenido de <b>1fr</b>. El hero usa dos columnas fraccionarias (<b>0.9fr 1.1fr</b>). Categorías en <b>4 columnas</b> y productos en <b>3</b>.</p>',
    { code: '.home-layout {\n  display: grid;\n  grid-template-columns: 220px 1fr;\n  gap: 25px;\n}\n.hero-home {\n  display: grid;\n  grid-template-columns: 0.9fr 1.1fr;\n  gap: 24px;\n}\n.grid-categorias { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }\n.grid-productos  { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }\n.tarjeta-producto { display: flex; flex-direction: column; }' },
    '<table><tr><th>Media query</th><th>Qué cambia</th></tr>' +
    '<tr><td><code>max-width: 1000px</code></td><td>home-layout pasa a <b>una columna</b>; el menú lateral se reparte con Flexbox; categorías y productos pasan a <b>2 columnas</b>.</td></tr>' +
    '<tr><td><code>max-width: 600px</code></td><td>El hero pasa a <b>una columna</b>; categorías siguen en 2; productos a <b>1 columna</b>, y cada tarjeta se reorganiza con una mini cuadrícula (112px 1fr) de imagen y texto.</td></tr></table>',
    { code: '@media (max-width: 1000px) {\n  .home-layout { grid-template-columns: 1fr; }\n  .grid-categorias, .grid-productos { grid-template-columns: repeat(2, 1fr); }\n}\n@media (max-width: 600px) {\n  .hero-home { grid-template-columns: 1fr; }\n  .grid-productos { grid-template-columns: 1fr; }\n  .tarjeta-producto { display: grid; grid-template-columns: 112px 1fr; }\n}' }
  ]},
  { t: '10. Panel de pedidos: tabla que se vuelve tarjetas', c: [
    '<p>El panel tiene tarjetas de resumen (4 columnas en escritorio) y una tabla de pedidos con <code>width: 100%</code>, <code>border-collapse: collapse</code>, padding, encabezado verde y filas pares con <code>nth-child(even)</code>. Los estados usan clases como <code>estado-enviado</code>, <code>estado-pendiente</code> y <code>estado-procesando</code>.</p>',
    '<ul><li><b>850px</b> (tablet): el resumen pasa a <b>2 columnas</b>.</li><li><b>650px</b> (móvil): la tabla se transforma: se oculta el thead; table, tbody, tr y td pasan a display:block; cada celda muestra su nombre con <b>data-label</b> y <b>td::before</b>.</li></ul>',
    { code: '<td data-label="Cliente">Ana López</td>\n\n@media (max-width: 650px) {\n  .tabla-pedidos thead { display: none; }\n  .tabla-pedidos tr { display: block; }\n  .tabla-pedidos td {\n    display: flex;\n    justify-content: space-between;\n  }\n  .tabla-pedidos td::before {\n    content: attr(data-label);\n    font-weight: bold;\n  }\n}' },
    { ojo: 'data-label guarda el nombre de la columna; content: attr(data-label) lo escribe delante del contenido de la celda.' }
  ]},
  { t: '11. Black Friday: Bootstrap en una página real', c: [
    '<p>blackfriday.html usa <b>Bootstrap 5.3.6 en local</b>, y un CSS propio para mantener la identidad verde y dorada.</p>',
    '<table><tr><th>Zona</th><th>Clases</th><th>Función</th></tr>' +
    '<tr><td>Navegación</td><td>navbar, navbar-expand-lg, navbar-dark, navbar-toggler</td><td>Menú que se contrae en pantallas pequeñas.</td></tr>' +
    '<tr><td>Promoción</td><td>carousel, carousel-inner, carousel-item, carousel-control-prev/next</td><td>Carrusel de tres mensajes.</td></tr>' +
    '<tr><td>Aviso</td><td>alert alert-warning alert-dismissible fade show</td><td>Aviso que se puede cerrar.</td></tr>' +
    '<tr><td>Etiquetas</td><td>badge, text-bg-warning, text-bg-danger, rounded-pill</td><td>Destacar descuentos.</td></tr>' +
    '<tr><td>Productos</td><td>row g-4, col-12 col-md-6 col-lg-4, card, card-body</td><td>Tarjetas de 1, 2 o 3 por fila según el ancho.</td></tr>' +
    '<tr><td>Acción</td><td>btn, btn-dorado, mt-auto</td><td>Botón personalizado al final de la tarjeta.</td></tr>' +
    '<tr><td>Progreso</td><td>progress, progress-bar, bg-success</td><td>Barra de porcentaje.</td></tr>' +
    '<tr><td>Preguntas frecuentes</td><td>accordion, accordion-item, accordion-button, accordion-collapse</td><td>Contenido desplegable.</td></tr></table>'
  ]},
  { t: '12. Multimedia e iconos en Black Friday', c: [
    '<p>Imágenes con <b>img</b>: <code>logo.svg</code>, <code>banner-juegos.webp</code> e imágenes de producto, con <b>alt</b> y a veces <b>title</b>. Algunas usan <code>object-fit: contain</code> (se ve el objeto entero) o <code>cover</code> (rellena recortando). Logo en <b>SVG</b> y fotos en <b>WebP</b>.</p>',
    '<p>Vídeo de YouTube en un <b>iframe</b> (<code>youtube-nocookie.com/embed/...</code>) con title, dentro de <b>.video-contenedor</b>:</p>',
    { code: '.video-contenedor {\n  position: relative;\n  overflow: hidden;\n  width: 100%;\n  aspect-ratio: 16 / 9;\n  border-radius: 10px;\n}\n.video-contenedor iframe {\n  width: 100%;\n  height: 100%;\n  border: 0;\n}' },
    '<p>Iconos: se importa <code>bootstrap-icons.min.css</code> desde <code>vendor/bootstrap-icons</code> y se usan clases como <code>bi bi-house</code>, <code>bi bi-shop</code>, <code>bi bi-clipboard-check</code> y <code>bi bi-tag</code>.</p>'
  ]},
  { t: '13. Guion para explicar o rehacer una interfaz', c: [
    '<ol><li><b>Leer el encargo y definir usuarios:</b> quién la usará, qué necesita hacer, qué páginas hay.</li>' +
    '<li><b>Wireframe:</b> cabecera, menú, contenido, bloques, controles y pie. Qué cambia en móvil.</li>' +
    '<li><b>Prototipo visual:</b> paleta, tipografías, imágenes, botones, tarjetas, espacios. Vistas de escritorio, tablet y móvil.</li>' +
    '<li><b>Guía de estilos:</b> colores, fuentes, tamaños, botones, estados, bordes, iconos y tarjetas.</li>' +
    '<li><b>HTML semántico:</b> header, nav, main, section, article, aside y footer.</li>' +
    '<li><b>CSS global y específico:</b> variables en :root, CSS común y hojas por página; Box Model, Grid/Flexbox.</li>' +
    '<li><b>Responsive:</b> unidades flexibles, max-width, Grid/Flexbox y media queries.</li>' +
    '<li><b>Multimedia:</b> imágenes optimizadas con alt, audio/vídeo con contenedor adaptable.</li>' +
    '<li><b>Bootstrap si procede:</b> container, row, col y componentes (navbar, card, carousel, accordion).</li>' +
    '<li><b>Revisar y validar:</b> enlaces, rutas, imágenes, navegación, estados, legibilidad y todos los tamaños.</li></ol>',
    { ojo: 'Para cada parte de la práctica explica 3 cosas: qué querías conseguir, qué herramienta o propiedad usaste y por qué era la adecuada. Sirve para el desarrollo y para leer código.' }
  ]}
]
};
