/* =========================================================
   TEMARIO PARA LEER · JAVASCRIPT TEMA 5 (DOM Y EVENTOS)
   Mismo formato que temario-texto.js:
     { t: título, c: [ 'HTML' | { code } | { ojo } ] }
   ========================================================= */

JS5.TEMARIO = {

/* ================= 1. BASES DEL DOM ================= */
a1: [
  { t: '1. Qué es el DOM', c: [
    '<p>El <b>DOM</b> (<i>Document Object Model</i>, Modelo de Objetos del Documento) es una <b>interfaz de programación (API)</b>: un conjunto estándar de objetos para representar documentos <b>HTML y XML</b>, un modelo de cómo se combinan esos objetos y una forma de acceder a ellos y manipularlos.</p>',
    '<p>Cuando el navegador carga una página, construye a partir del HTML un <b>árbol de objetos</b>. Gracias a él, JavaScript puede <b>acceder, modificar, añadir, borrar y recorrer</b> cualquier elemento en tiempo real: cambiar textos, atributos, estilos, crear elementos nuevos o reaccionar a lo que hace el usuario (eventos).</p>',
    '<p>El responsable del estándar es el <b>W3C</b>, el mismo organismo de HTML y CSS. El DOM se divide en tres partes:</p>',
    '<table><tr><th>Parte</th><th>Para qué sirve</th></tr>' +
    '<tr><td><b>DOM Core</b></td><td>Modelo para cualquier documento estructurado.</td></tr>' +
    '<tr><td><b>DOM XML</b></td><td>Modelo para documentos XML.</td></tr>' +
    '<tr><td><b>DOM HTML</b></td><td>Define cómo <b>acceder, modificar, añadir o borrar</b> elementos HTML: sus objetos, propiedades y métodos.</td></tr></table>'
  ]},
  { t: '2. Historia y niveles del DOM', c: [
    '<p>Los primeros navegadores (Netscape e Internet Explorer 4) tenían funciones propias que no estaban en el estándar. Con el tiempo, Mozilla implementó DOM 1 y casi todo DOM 2, y Microsoft lo hizo parcialmente. (Edge, el navegador de Windows 10, usaba el motor de JavaScript Chakra.)</p>',
    '<table><tr><th>Nivel</th><th>Qué aporta</th></tr>' +
    '<tr><td><b>DOM nivel 0</b></td><td>No es un estándar publicado: es el modelo de Netscape Navigator 3 / IE3 (por ejemplo, el objeto <code>image</code>).</td></tr>' +
    '<tr><td><b>DOM nivel 1</b></td><td>Primer estándar del W3C (después de Netscape 4 e IE4). <b>No incluía el modelo de eventos.</b></td></tr>' +
    '<tr><td><b>DOM nivel 2</b></td><td>Añade módulos para estilos, eventos, recorrido e inspección del documento.</td></tr>' +
    '<tr><td><b>DOM nivel 3</b></td><td>Más módulos (algunos como Recomendación y otros como Borrador).</td></tr></table>',
    '<p>Hoy se usa sobre todo <b>DOM 2 con algunas extensiones de DOM 3</b>. ¿Por qué? Porque DOM 3 se creó pensando en XHTML (y se espera a los cambios de DOM 4). Las incompatibilidades entre navegadores están casi resueltas desde Internet Explorer 9. Conviene evitar funciones específicas de DOM 1, que pueden dar problemas en XHTML.</p>'
  ]},
  { t: '3. Objetos del DOM HTML', c: [
    '<p>El DOM HTML define un objeto para cada tipo de elemento. La forma general de usarlos es localizar el objeto y después usar una propiedad o un método:</p>',
    { code: 'document.getElementById(objetoID).propiedad\ndocument.getElementById(objetoID).metodo([parametros])' },
    '<p>Algunos objetos: <b>Document</b>, <b>HTMLElement</b>, <b>Anchor</b> (enlace), <b>Area</b>, <b>Base</b>, <b>Body</b>, <b>Button</b>, <b>Event</b>, <b>Form</b>, <b>Frame/IFrame</b>, <b>Frameset</b>, <b>Image</b>, <b>Input</b> (Button, Checkbox, File, Hidden, Password, Radio, Reset, Submit, Text), <b>Link</b>, <b>Meta</b>, <b>Object</b>, <b>Option</b>, <b>Select</b>, <b>Style</b>, <b>Table</b>, <b>TableCell</b>, <b>TableRow</b> y <b>Textarea</b>.</p>'
  ]},
  { t: '4. El árbol DOM y los tipos de nodos', c: [
    '<p>El navegador transforma el documento en una estructura <b>jerárquica</b> de objetos. Cada objeto es un <b>nodo</b>, y el conjunto forma el <b>árbol de nodos</b>. La raíz es <code>document</code>. Cada etiqueta se convierte en un nodo <b>elemento</b> y cada texto en un nodo de <b>texto</b>. Los nodos tienen <b>padre</b>, <b>hijos</b> y <b>hermanos</b>.</p>',
    '<p>La especificación define <b>12 tipos de nodos</b>. Los que debes saber son estos cinco:</p>',
    '<table><tr><th>Tipo</th><th>nodeType</th><th>Qué es</th></tr>' +
    '<tr><td><b>Document</b></td><td>9</td><td>La raíz del árbol, de la que cuelgan todos los demás.</td></tr>' +
    '<tr><td><b>Element</b></td><td>1</td><td>Cada etiqueta HTML. Es el único que puede tener atributos, y puede contener otros nodos.</td></tr>' +
    '<tr><td><b>Attr</b></td><td>2</td><td>Cada pareja atributo = valor.</td></tr>' +
    '<tr><td><b>Text</b></td><td>3</td><td>El texto que hay dentro de una etiqueta.</td></tr>' +
    '<tr><td><b>Comment</b></td><td>8</td><td>Los comentarios <code>&lt;!-- --&gt;</code>.</td></tr></table>',
    '<p>Los otros siete son CdataSection, DocumentFragment, DocumentType, EntityReference, Entity, Notation y ProcessingInstruction.</p>',
    '<p>Ejemplo del tema:</p>',
    { code: '<p title="Texto de un párrafo">Esto es un ejemplo de <b>texto HTML<br>que puedes tener</b> en tu documento.</p>' },
    '<ul><li>El <code>p</code> es un nodo <b>Element</b> con un nodo <b>Attr</b> (<code>title</code>).</li>' +
    '<li>Sus hijos son: el texto "Esto es un ejemplo de", el elemento <code>b</code> y el texto "en tu documento.".</li>' +
    '<li>Dentro del <code>b</code> están el texto "texto HTML", el elemento <code>br</code> y el texto "que puedes tener".</li></ul>',
    { ojo: 'Los espacios y saltos de línea entre etiquetas también son nodos de texto. Por eso existen propiedades que los ignoran (children, firstElementChild, nextElementSibling…).' }
  ]},
  { t: '5. Esperar a que el árbol esté cargado', c: [
    '<p>Para acceder a un nodo, el árbol tiene que estar <b>completamente construido</b>. Si el script está en el <code>head</code> y se ejecuta antes, <code>getElementById</code> devolverá <code>null</code>. Hay dos soluciones: poner el script al final del <code>body</code>, o meter el código dentro del evento <b>DOMContentLoaded</b>, como en todos los ejercicios de clase:</p>',
    { code: 'document.addEventListener("DOMContentLoaded", () => {\n  // Aquí el árbol HTML ya está listo\n  const boton = document.getElementById("cambiarTextos");\n  boton.addEventListener("click", cambiarTextos);\n});' },
    '<p><code>DOMContentLoaded</code> salta cuando el HTML está leído; <code>load</code> espera además a imágenes, frames y demás recursos.</p>'
  ]}
],

/* ================= 2. ACCEDER Y MODIFICAR ================= */
a2: [
  { t: '1. Métodos de acceso directo', c: [
    '<p>Se puede llegar a un nodo recorriendo el árbol desde su padre, pero lo más habitual es usar los métodos de acceso directo:</p>',
    '<table><tr><th>Método</th><th>Devuelve</th><th>Ejemplo</th></tr>' +
    '<tr><td><code>getElementById("id")</code></td><td><b>Un</b> elemento (o null). El id debe ser único. Es el más usado.</td><td><code>document.getElementById("apellidos")</code></td></tr>' +
    '<tr><td><code>getElementsByName("n")</code></td><td>Colección de elementos con ese <code>name</code>.</td><td><code>document.getElementsByName("apellidos")[0]</code></td></tr>' +
    '<tr><td><code>getElementsByTagName("t")</code></td><td>Colección de elementos de esa etiqueta.</td><td><code>document.getElementsByTagName("input")[3]</code> (el cuarto)</td></tr>' +
    '<tr><td><code>getElementsByClassName("c")</code></td><td>Colección de elementos con esa clase.</td><td><code>document.getElementsByClassName("miClase")[0]</code></td></tr>' +
    '<tr><td><code>querySelector("css")</code></td><td>El <b>primer</b> elemento que cumple el selector CSS.</td><td><code>document.querySelector("#main p")</code></td></tr>' +
    '<tr><td><code>querySelectorAll("css")</code></td><td><b>NodeList estática</b> con todos.</td><td><code>document.querySelectorAll("li").forEach(…)</code></td></tr></table>',
    '<p>Los métodos se pueden <b>combinar</b> o llamar sobre un elemento para buscar solo dentro de él:</p>',
    { code: 'document.getElementById("datos").getElementsByTagName("td");   // los td de #datos\nconst principal = document.getElementById("main");\nprincipal.querySelector("#parrafo1");                            // solo dentro de #main' },
    { ojo: 'Una colección no es un array: puedes usar [0], length y un bucle for, pero NO push ni pop.' }
  ]},
  { t: '2. Colecciones vivas y estáticas', c: [
    '<p>Los métodos <code>getElementsBy…</code> devuelven una <b>HTMLCollection viva</b>: si la página cambia, la colección se actualiza sola. <code>querySelectorAll</code> devuelve una <b>NodeList estática</b>: es una foto del momento en que se llamó y tiene el método <code>forEach</code>.</p>',
    '<p>Ejemplo del ejercicio 5-01: <code>getElementsByClassName("miClase")</code> al principio solo contiene el tercer párrafo. Si antes se pulsa "Añadir clase roja", el primer párrafo también tiene la clase y pasa a ser el elemento [0] de la colección.</p>',
    { code: 'const parrafos = document.getElementsByTagName("p");\nfor (let i = 0; i < parrafos.length; i++) {\n  console.log(parrafos[i].textContent);\n}\n\ndocument.querySelectorAll("#main p").forEach((p) => p.classList.toggle("resaltado"));' }
  ]},
  { t: '3. Nodos de tipo atributo', c: [
    '<p>Cada elemento tiene la colección <code>attributes</code>. De cada atributo se puede leer <code>nodeName</code> (el nombre, en minúsculas en XHTML) y <code>nodeValue</code> (el valor):</p>',
    { code: 'const campo = document.getElementById("apellidos");\nfor (let i = 0; i < campo.attributes.length; i++) {\n  document.write(campo.attributes[i].nodeName + " = " + campo.attributes[i].nodeValue + "<br>");\n}\n\ncampo.attributes[0].nodeValue = "password";   // por posición\ncampo.attributes["type"].nodeValue = "password"; // por nombre\ncampo.type = "password";                       // como propiedad' },
    '<p>Los métodos más cómodos son:</p>',
    '<ul><li><code>getAttribute("type")</code>: lee el valor (equivale a <code>campo.type</code>).</li>' +
    '<li><code>setAttribute("value", "Cid Blanco")</code>: crea o cambia un atributo.</li>' +
    '<li><code>removeAttribute("align")</code>: lo elimina.</li></ul>',
    { ojo: 'Autoevaluación del tema: en XHTML los atributos se escriben siempre en minúsculas (Verdadero).' }
  ]},
  { t: '4. Atributos data-* y dataset', c: [
    '<p>Los atributos personalizados <code>data-*</code> sirven para guardar información en los elementos. En JavaScript se leen y escriben con <code>dataset</code>, quitando el <code>data-</code> y pasando los guiones a camelCase:</p>',
    { code: '<p id="parrafo1" data-estado="inicial" data-fecha-alta="2026">…</p>\n\nconst p1 = document.getElementById("parrafo1");\np1.dataset.estado;               // "inicial"\np1.dataset.estado = "modificado"; // ahora data-estado="modificado"\np1.dataset.fechaAlta;            // "2026"' }
  ]},
  { t: '5. Nodos de tipo texto', c: [
    '<p>El texto de un elemento es un nodo hijo. Con la colección <code>childNodes</code> se accede a los hijos (elementos y textos), y con <code>nodeValue</code> al contenido de un nodo de texto. Con el párrafo de ejemplo:</p>',
    { code: 'window.alert(document.getElementsByTagName("p")[0].childNodes[1].childNodes[0].nodeValue);\n// "texto HTML"' },
    '<ul><li><code>childNodes[1]</code>: el segundo hijo del p, que es el <code>b</code> (el primero es el texto "Esto es un ejemplo de").</li>' +
    '<li><code>childNodes[0]</code>: el primer hijo del b, el texto "texto HTML". Se puede escribir también <code>firstChild</code>.</li></ul>',
    '<p>Para modificar el texto se asigna otro valor a <code>nodeValue</code>. También se pueden mover trozos de texto:</p>',
    { code: 'document.getElementsByTagName("p")[0].childNodes[1].firstChild.nodeValue = "Texto MODIFICADO";\n\nconst p = document.getElementsByTagName("p")[0];\np.firstChild.nodeValue += p.childNodes[2].nodeValue;  // mueve "en tu documento."\np.childNodes[2].nodeValue = "";' },
    '<p>El tamaño máximo de un nodo de texto depende del navegador: un texto muy largo puede estar repartido en varios nodos.</p>'
  ]},
  { t: '6. textContent, innerHTML y outerHTML', c: [
    '<table><tr><th>Propiedad</th><th>Qué hace</th></tr>' +
    '<tr><td><code>textContent</code></td><td>Lee o cambia el <b>texto plano</b>. No interpreta etiquetas: es <b>seguro</b> frente a inyecciones de código (XSS).</td></tr>' +
    '<tr><td><code>innerHTML</code></td><td>Lee o cambia el <b>HTML de dentro</b> del elemento; las etiquetas se interpretan.</td></tr>' +
    '<tr><td><code>outerHTML</code></td><td>El HTML del elemento <b>incluida su propia etiqueta</b>.</td></tr></table>',
    '<p><code>innerHTML</code> y <code>outerHTML</code> aparecieron en Internet Explorer y no fueron estándar del W3C hasta HTML5.</p>',
    { code: 'p.textContent = "<b>Hola</b>";  // se ve literalmente <b>Hola</b>\np.innerHTML   = "<b>Hola</b>";  // se ve Hola en negrita' },
    { ojo: 'Si el texto viene del usuario, usa textContent. Con innerHTML podría meter etiquetas o scripts.' }
  ]},
  { t: '7. Clases y estilos', c: [
    '<p><code>classList</code> gestiona clases sueltas respetando las demás:</p>',
    '<ul><li><code>add("a", "b")</code>: añade una o varias.</li><li><code>remove("a", "b")</code>: quita una o varias.</li><li><code>toggle("a")</code>: la pone si no está y la quita si está.</li><li><code>contains("a")</code>: devuelve true o false.</li></ul>',
    '<p><code>className</code> es la cadena completa de clases (en el Internet Explorer antiguo no existía classList). Para estilos en línea se usa <code>style</code> con las propiedades en camelCase:</p>',
    { code: 'document.getElementById("parrafo1").classList.add("miClase");\nparrafo.classList.remove("miClase", "resaltado");\nbtnEliminar.style.marginLeft = "4px";' }
  ]}
],

/* ================= 3. CREAR, SUSTITUIR Y BORRAR ================= */
a3: [
  { t: '1. Crear nodos', c: [
    '<p>Para añadir un elemento a la página hay que crearlo, configurarlo e insertarlo:</p>',
    '<ul><li><code>document.createElement("p")</code>: crea un elemento <b>en memoria</b> (todavía no se ve).</li>' +
    '<li><code>document.createTextNode("texto")</code>: crea un nodo de texto.</li>' +
    '<li><code>padre.appendChild(nodo)</code>: lo añade como último hijo.</li></ul>',
    { code: 'const nuevoParrafo = document.createElement("p");\nconst texto = document.createTextNode("Soy un párrafo nuevo");\nnuevoParrafo.appendChild(texto);\ndocument.getElementById("parrafito").appendChild(nuevoParrafo);' },
    '<p>En el tema hay un ejemplo más grande que construye el párrafo con negrita y salto de línea nodo a nodo:</p>',
    { code: 'const p = document.createElement("p");\np.setAttribute("title", "Texto de un párrafo");\np.appendChild(document.createTextNode("Esto es un ejemplo de "));\nconst b = document.createElement("b");\nb.appendChild(document.createTextNode("texto HTML"));\nb.appendChild(document.createElement("br"));\nb.appendChild(document.createTextNode("que puedes tener"));\np.appendChild(b);\np.appendChild(document.createTextNode(" en tu documento."));\ndocument.body.appendChild(p);' },
    { ojo: 'Escribe los nombres de las etiquetas en minúsculas: XHTML distingue mayúsculas y minúsculas.' }
  ]},
  { t: '2. Insertar en el sitio correcto', c: [
    '<table><tr><th>Método</th><th>Dónde inserta</th></tr>' +
    '<tr><td><code>padre.appendChild(n)</code></td><td>Último hijo (solo un nodo).</td></tr>' +
    '<tr><td><code>padre.append(a, b, "texto")</code></td><td>Al final; admite varios nodos y textos.</td></tr>' +
    '<tr><td><code>padre.prepend(n)</code></td><td>Primer hijo.</td></tr>' +
    '<tr><td><code>padre.insertBefore(nuevo, ref)</code></td><td>Justo antes del hijo <code>ref</code>.</td></tr>' +
    '<tr><td><code>nodo.before(n)</code> / <code>nodo.after(n)</code></td><td>Como hermano, antes o después de <code>nodo</code>.</td></tr></table>',
    '<p>Si insertas un nodo que <b>ya está</b> en la página, no se copia: se <b>mueve</b>.</p>',
    '<p>Para insertar decenas o cientos de nodos, se preparan en un <code>document.createDocumentFragment()</code> y se añaden de una vez, que es más rápido.</p>',
    { code: 'const fragmento = document.createDocumentFragment();\nfor (let i = 1; i <= 100; i++) {\n  const li = document.createElement("li");\n  li.textContent = "Elemento " + i;\n  fragmento.append(li);\n}\nlista.append(fragmento);   // una sola inserción' }
  ]},
  { t: '3. Sustituir, copiar y borrar', c: [
    '<table><tr><th>Acción</th><th>Clásico (sobre el padre)</th><th>Moderno (sobre el nodo)</th></tr>' +
    '<tr><td>Sustituir</td><td><code>padre.replaceChild(nuevo, viejo)</code></td><td><code>viejo.replaceWith(nuevo)</code></td></tr>' +
    '<tr><td>Borrar</td><td><code>padre.removeChild(hijo)</code></td><td><code>hijo.remove()</code></td></tr></table>',
    '<p><code>nodo.cloneNode(true)</code> crea una copia con todos sus hijos (con <code>false</code>, solo el nodo). La copia <b>no se añade sola</b>: hay que insertarla.</p>',
    { code: 'const copia = lista.cloneNode(true);\ndocument.body.append(copia);\n\ncontenedor.firstElementChild?.remove();   // si no hay hijos, no hace nada' },
    { ojo: 'Error típico: en replaceChild el primer parámetro es el NUEVO y el segundo el que se quita.' }
  ]},
  { t: '4. Propiedades y métodos del nodo (W3C)', c: [
    '<table><tr><th>Propiedad</th><th>Valor</th><th>Descripción</th></tr>' +
    '<tr><td><code>nodeName</code></td><td>String</td><td>Varía según el tipo de nodo (nombre de etiqueta, de atributo…).</td></tr>' +
    '<tr><td><code>nodeValue</code></td><td>String</td><td>Varía según el tipo (el texto en los nodos de texto).</td></tr>' +
    '<tr><td><code>nodeType</code></td><td>Integer</td><td>Constante que representa cada tipo.</td></tr>' +
    '<tr><td><code>parentNode</code></td><td>Object</td><td>El contenedor inmediatamente exterior (padre).</td></tr>' +
    '<tr><td><code>childNodes</code></td><td>Array</td><td>Todos los nodos hijos, en orden.</td></tr>' +
    '<tr><td><code>firstChild</code> / <code>lastChild</code></td><td>Object</td><td>Primer / último nodo hijo.</td></tr>' +
    '<tr><td><code>previousSibling</code> / <code>nextSibling</code></td><td>Object</td><td>Hermano anterior / siguiente según el código fuente.</td></tr>' +
    '<tr><td><code>attributes</code></td><td>NodeMap</td><td>Los atributos del nodo.</td></tr>' +
    '<tr><td><code>ownerDocument</code></td><td>Object</td><td>El objeto document.</td></tr>' +
    '<tr><td><code>namespaceURI</code>, <code>prefix</code>, <code>localName</code></td><td>String</td><td>Datos del namespace.</td></tr>' +
    '<tr><td><code>innerHTML</code></td><td>String</td><td>El HTML de los hijos.</td></tr></table>',
    '<table><tr><th>Método</th><th>Descripción</th></tr>' +
    '<tr><td><code>appendChild(nuevo)</code></td><td>Añade un hijo al final.</td></tr>' +
    '<tr><td><code>cloneNode(deep)</code></td><td>Copia el nodo (opcionalmente con hijos).</td></tr>' +
    '<tr><td><code>hasChildNodes()</code></td><td>true o false según tenga hijos.</td></tr>' +
    '<tr><td><code>insertBefore(nuevo, ref)</code></td><td>Inserta un hijo antes de otro.</td></tr>' +
    '<tr><td><code>removeChild(viejo)</code></td><td>Borra un hijo.</td></tr>' +
    '<tr><td><code>replaceChild(nuevo, viejo)</code></td><td>Sustituye un hijo.</td></tr>' +
    '<tr><td><code>isSupported(feature, version)</code></td><td>Prácticamente abandonado: no usarlo.</td></tr></table>'
  ]},
  { t: '5. Buenas prácticas', c: [
    '<ul><li>Pon el texto con <code>textContent</code> y no con <code>innerHTML</code> cuando venga del usuario.</li>' +
    '<li>Las imágenes que crees deben llevar <code>alt</code>.</li>' +
    '<li>No pidas datos con <code>prompt()</code>: bloquea el navegador y empeora la accesibilidad. Usa <code>input</code> o <code>textarea</code>.</li>' +
    '<li>Comprueba que el nodo existe antes de borrarlo o sustituirlo (<code>if (!primero) return;</code> o <code>?.</code>).</li>' +
    '<li>Usa <code>firstElementChild</code>/<code>lastElementChild</code> para no tropezar con nodos de texto vacíos.</li></ul>'
  ]}
],

/* ================= 4. RECORRER EL DOM ================= */
a4: [
  { t: '1. Moverse por el árbol (traversing)', c: [
    '<p>Recorrer el DOM permite moverse por la jerarquía partiendo de un elemento (por ejemplo, el que ha pulsado el usuario) sin tener que poner un id a cada etiqueta.</p>',
    '<table><tr><th>Dirección</th><th>Incluye textos</th><th>Solo elementos</th></tr>' +
    '<tr><td>Arriba (padre)</td><td><code>parentNode</code></td><td><code>parentElement</code>, <code>closest("sel")</code></td></tr>' +
    '<tr><td>Abajo (hijos)</td><td><code>childNodes</code>, <code>firstChild</code>, <code>lastChild</code></td><td><code>children</code>, <code>firstElementChild</code>, <code>lastElementChild</code></td></tr>' +
    '<tr><td>A los lados</td><td><code>previousSibling</code>, <code>nextSibling</code></td><td><code>previousElementSibling</code>, <code>nextElementSibling</code></td></tr></table>',
    '<p>En los extremos (no hay hermano, no hay hijos) estas propiedades devuelven <code>null</code>.</p>'
  ]},
  { t: '2. closest()', c: [
    '<p><code>elemento.closest("selector")</code> empieza en el propio elemento y <b>sube por sus ancestros</b> hasta encontrar el primero que cumple el selector CSS. Si no lo encuentra, devuelve <code>null</code>. Es muy útil cuando hay varios niveles anidados:</p>',
    { code: 'const bloqueZona = li.closest("div[id]");   // el div con id que contiene al li\nconst itemLi = boton.closest("li");          // el li que contiene al botón' }
  ]},
  { t: '3. Por qué se prefieren las versiones "Element"', c: [
    '<p>Los saltos de línea y espacios entre etiquetas son <b>nodos de texto</b>. Por eso <code>firstChild</code> o <code>nextSibling</code> pueden devolver un texto vacío en vez del elemento que esperas.</p>',
    '<p>El tema lo explica con el ejemplo del Enter: el formulario se escribe <b>sin saltos de línea</b> entre los campos porque el código usa <code>this.nextSibling.nextSibling</code> (label siguiente → input siguiente). Si hubiera un salto de línea, ese nodo ya no sería el input sino un texto.</p>',
    '<p><code>ul.children.length</code> da el número exacto de <code>li</code>, sin contar espacios ni comentarios.</p>'
  ]},
  { t: '4. Recorrer todos los hijos con while', c: [
    '<p>Partiendo del primer hijo y saltando al hermano siguiente hasta llegar a <code>null</code>:</p>',
    { code: 'const provincias = [];\nlet hijo = ul.firstElementChild;\nwhile (hijo !== null) {\n  provincias.push(hijo.textContent);\n  hijo = hijo.nextElementSibling;\n}\n// ["A Coruña", "Lugo", "Ourense", "Pontevedra"]' }
  ]},
  { t: '5. Mostrar el resultado de forma segura', c: [
    '<p>Para escribir un mensaje con partes en negrita sin usar <code>innerHTML</code>, se crean nodos <code>strong</code> con <code>textContent</code> y se ponen con <code>replaceChildren</code>, que sustituye todo el contenido:</p>',
    { code: 'const crearNegrita = (texto) => {\n  const strong = document.createElement("strong");\n  strong.textContent = texto;\n  return strong;\n};\nsalida.replaceChildren("Provincia: ", crearNegrita(li.textContent));' },
    '<p>Dos operadores modernos que aparecen en el ejercicio 5-03:</p>',
    '<ul><li><code>?.</code> (encadenamiento opcional): si lo de la izquierda es null, no sigue y da undefined.</li>' +
    '<li><code>??</code> (fusión de nulos): si lo de la izquierda es null o undefined, usa el valor de la derecha.</li></ul>',
    { code: 'const anterior = li.previousElementSibling?.textContent ?? "Ninguna (es la primera)";' }
  ]}
],

/* ================= 5. GESTIÓN DE EVENTOS ================= */
a5: [
  { t: '1. Qué es un evento', c: [
    '<p>JavaScript se diseñó para añadir interactividad: el usuario hace algo y la página reacciona. Sin eventos prácticamente no hay scripts. Cuando el usuario hace algo se produce un <b>evento</b>; también hay eventos que no dependen del usuario, como <code>load</code>, que se dispara cuando el documento termina de cargar.</p>',
    '<p>JavaScript necesita detectar esas acciones y saber qué función ejecutar. El problema histórico es que cada navegador gestionaba los eventos a su manera, así que había que programar soluciones <b>cross-browser</b>:</p>',
    { code: 'function crearEvento(elemento, tipoEvento, funcion) {\n  if (elemento.addEventListener) {\n    elemento.addEventListener(tipoEvento, funcion, false);\n  } else if (elemento.attachEvent) {\n    elemento.attachEvent("on" + tipoEvento, funcion);\n  } else {\n    elemento["on" + tipoEvento] = funcion;\n  }\n}\nvar miparrafo = document.getElementById("parrafito");\ncrearEvento(miparrafo, "click", function () { alert("hola"); });' },
    '<p>La función intenta primero el método del W3C (<code>addEventListener</code>), si no el de Internet Explorer (<code>attachEvent</code>) y, por último, el evento como atributo del objeto. <code>addEventListener</code> no funcionaba en IE 8, pero sí desde IE 9.</p>'
  ]},
  { t: '2. Los 4 modelos de registro de eventos', c: [
    '<table><tr><th>Modelo</th><th>Cómo se registra</th><th>Características</th></tr>' +
    '<tr><td><b>En línea</b></td><td><code>&lt;a href="pagina.html" onclick="alertar()"&gt;</code></td><td>Atributo de la etiqueta. No recomendado: mezcla JS y HTML.</td></tr>' +
    '<tr><td><b>Tradicional</b></td><td><code>elemento.onclick = alertar;</code></td><td>Propiedad del objeto, fuera del HTML. No era estándar pero lo usaban Netscape y Microsoft. <code>this</code> = el elemento. Se quita con <code>elemento.onclick = null;</code></td></tr>' +
    '<tr><td><b>Avanzado W3C</b></td><td><code>addEventListener("click", alertar, false)</code></td><td>El estándar. Se quita con <code>removeEventListener</code>. Permite elegir captura o burbujeo. <code>this</code> = el elemento.</td></tr>' +
    '<tr><td><b>Microsoft</b></td><td><code>attachEvent("onclick", alertar)</code></td><td>Se quita con <code>detachEvent</code>. Siempre burbujea (sin captura). No se puede usar <code>this</code> (la función se copia). El evento empieza por "on".</td></tr></table>',
    { code: 'document.getElementById("mienlace").onclick = alertar;                       // tradicional\ndocument.getElementById("mienlace").addEventListener("click", alertar, false); // W3C\ndocument.getElementById("mienlace").attachEvent("onclick", alertar);          // Microsoft' },
    { ojo: 'En el modelo tradicional la función va SIN paréntesis: onclick = alertar. Con paréntesis se ejecutaría en ese momento.' }
  ]},
  { t: '3. Los 3 modelos de disparo: captura y burbujeo', c: [
    '<p>Cuando hay elementos <b>anidados</b> con eventos del mismo tipo, ¿cuál se dispara primero?</p>',
    '<ul><li><b>Captura</b>: de <b>fuera hacia dentro</b>. Primero el elemento exterior y se baja hasta el interior.</li>' +
    '<li><b>Burbujeo</b>: de <b>dentro hacia fuera</b>. Primero el elemento interior y se sube hasta el exterior.</li>' +
    '<li><b>W3C</b>: integra los dos: primero la fase de captura y, al terminar, la de burbujeo. Con el tercer parámetro de addEventListener eliges la fase: <code>true</code> = captura, <code>false</code> = burbujeo (por defecto).</li></ul>',
    { code: '// divB está dentro de divA\ndivA.addEventListener("click", () => console.log("A"));        // burbujeo\ndivB.addEventListener("click", () => console.log("B"));\n// clic en divB → B, A\n\ndivA.addEventListener("click", () => console.log("A"), true);  // captura\n// clic en divB → A, B' },
    '<p>El W3C añadió además <code>preventDefault()</code> para cancelar la acción por defecto y <code>stopPropagation()</code> para detener la propagación.</p>',
    { ojo: 'Autoevaluación del tema: en el modelo de Microsoft NO se puede hacer que un evento se dispare en la fase de captura.' }
  ]},
  { t: '4. Tipos de eventos', c: [
    '<p>Antiguamente los eventos se ponían en línea con "on" + tipo (<code>onClick</code>, <code>onSubmit</code>, <code>onChange</code>). Hoy se pueden aplicar a casi cualquier elemento. Categorías: <b>ratón</b>, <b>teclado</b>, <b>objetos frame</b>, <b>formulario</b>, <b>interfaz de usuario</b> y <b>mutación</b> (avisan de cambios en la estructura del documento).</p>',
    '<table><tr><th>Evento</th><th>Cuándo se dispara</th></tr>' +
    '<tr><td><code>click</code> / <code>dblclick</code></td><td>Al hacer clic / doble clic sobre un elemento.</td></tr>' +
    '<tr><td><code>mousedown</code> / <code>mouseup</code></td><td>Al presionar / soltar el botón del ratón sobre un elemento.</td></tr>' +
    '<tr><td><code>mouseover</code> / <code>mouseout</code></td><td>Al entrar el ratón en un elemento / al salir.</td></tr>' +
    '<tr><td><code>mousemove</code></td><td>Cuando el ratón se mueve sobre un elemento.</td></tr>' +
    '<tr><td><code>keydown</code> / <code>keypress</code> / <code>keyup</code></td><td>Al presionar / "escribir" / soltar una tecla.</td></tr>' +
    '<tr><td><code>load</code> / <code>unload</code></td><td>Al terminar de cargar todo (imágenes, frames…) / al salir del documento.</td></tr>' +
    '<tr><td><code>abort</code> / <code>error</code></td><td>Cuando se detiene o falla la carga de un objeto o imagen.</td></tr>' +
    '<tr><td><code>resize</code> / <code>scroll</code></td><td>Al redimensionar / al desplazarse por el documento.</td></tr>' +
    '<tr><td><code>focus</code> / <code>blur</code></td><td>Al recibir / perder el foco.</td></tr>' +
    '<tr><td><code>focusin</code> / <code>focusout</code></td><td>Versiones modernas de focus/blur que sí burbujean (preferibles).</td></tr></table>'
  ]},
  { t: '5. Delegación de eventos', c: [
    '<p>Si una interfaz crea y borra elementos (listas de tareas, carritos, tablas), poner un listener en cada botón nuevo es poco eficiente. La <b>delegación</b> aprovecha el <b>burbujeo</b>:</p>',
    '<ol><li>Se pone <b>un solo</b> <code>addEventListener</code> en el contenedor padre que siempre existe (por ejemplo la <code>ul</code>).</li>' +
    '<li>En el manejador se averigua qué se pulsó con <code>e.target.closest("button[data-accion]")</code>.</li>' +
    '<li>Se localiza el ítem con <code>boton.closest("li")</code> y se actúa según <code>boton.dataset.accion</code>.</li></ol>',
    { code: 'lista.addEventListener("click", (e) => {\n  const boton = e.target.closest("button[data-accion]");\n  if (!boton) return;\n  const itemLi = boton.closest("li");\n  if (boton.dataset.accion === "completar") itemLi.classList.toggle("completada");\n  else if (boton.dataset.accion === "eliminar") itemLi.remove();\n});' },
    '<p>Ventaja: funciona también con los elementos que se creen después, sin añadir listeners nuevos.</p>',
    { ojo: 'Para quitar un evento con removeEventListener necesitas la MISMA función. Una función anónima escrita dos veces son dos funciones distintas.' }
  ]}
],

/* ================= 6. OBJETO EVENT, TECLADO Y RATÓN ================= */
a6: [
  { t: '1. El objeto Event', c: [
    '<p>Los manejadores suelen necesitar información extra: qué tecla se pulsó, dónde estaba el ratón, si estaba pulsado Ctrl… Esa información está en el objeto <b>Event</b>.</p>',
    '<p>En el Internet Explorer antiguo era parte del objeto <code>window</code> (<code>window.event</code>). En Firefox, Chrome, etc., el navegador lo pasa automáticamente como <b>parámetro</b> de la función que gestiona el evento:</p>',
    { code: 'document.getElementById("unparrafo").addEventListener("click", gestionar, false);\n\nfunction gestionar(miEvento) {\n  alert(miEvento.type);   // "click"\n}' }
  ]},
  { t: '2. Propiedades y métodos del objeto Event', c: [
    '<table><tr><th>Propiedad</th><th>Descripción</th></tr>' +
    '<tr><td><code>altKey</code>, <code>ctrlKey</code>, <code>metaKey</code>, <code>shiftKey</code></td><td>Booleanos: si estaban pulsadas Alt, Ctrl, Meta o Shift.</td></tr>' +
    '<tr><td><code>bubbles</code></td><td>Booleano: si el evento burbujea.</td></tr>' +
    '<tr><td><code>button</code></td><td>Botón del ratón: 0 izquierdo, 1 medio, 2 derecho.</td></tr>' +
    '<tr><td><code>cancelable</code></td><td>Booleano: si el evento se puede cancelar.</td></tr>' +
    '<tr><td><code>charCode</code></td><td>Carácter Unicode de la tecla pulsada.</td></tr>' +
    '<tr><td><code>clientX</code>, <code>clientY</code></td><td>Posición del ratón en la ventana.</td></tr>' +
    '<tr><td><code>currentTarget</code></td><td>El elemento al que se asignó el evento.</td></tr>' +
    '<tr><td><code>eventPhase</code></td><td>Fase: captura (1), en destino (2) o burbujeo (3).</td></tr>' +
    '<tr><td><code>layerX</code>, <code>layerY</code></td><td>Posición relativa a un elemento posicionado.</td></tr>' +
    '<tr><td><code>pageX</code>, <code>pageY</code></td><td>Posición relativa a la esquina superior izquierda de la página.</td></tr>' +
    '<tr><td><code>relatedTarget</code></td><td>En mouseover, el nodo que ha abandonado el ratón; en mouseout, hacia el que va.</td></tr>' +
    '<tr><td><code>screenX</code>, <code>screenY</code></td><td>Posición relativa a la pantalla.</td></tr>' +
    '<tr><td><code>target</code></td><td>El elemento donde se originó el evento.</td></tr>' +
    '<tr><td><code>timestamp</code></td><td>Hora (ms desde epoch) en que se creó el evento.</td></tr>' +
    '<tr><td><code>type</code></td><td>Tipo: "click", "mouseout", "mouseover"…</td></tr>' +
    '<tr><td><code>which</code></td><td>Unicode de la tecla, como charCode (también en Netscape 4).</td></tr></table>',
    '<table><tr><th>Método</th><th>Descripción</th></tr>' +
    '<tr><td><code>preventDefault()</code></td><td>Cancela la acción asociada por defecto (seguir un enlace, enviar un formulario…).</td></tr>' +
    '<tr><td><code>stopPropagation()</code></td><td>Evita que el evento burbujee: con un clic en divB (hijo de divA) ya no se dispara también el de divA.</td></tr></table>',
    { ojo: 'target vs currentTarget: si el listener está en divA y pulsas divB (su hijo), target = divB (donde ocurrió) y currentTarget = divA (donde se asignó).' }
  ]},
  { t: '3. Eventos del teclado', c: [
    '<p>Son de los más complicados por las diferencias entre navegadores, teclados e idiomas. Hay tres eventos y dos tipos de teclas: <b>especiales</b> (Shift, Alt, AltGr, Enter…) y <b>normales</b> (letras, números y símbolos). Al pulsar una tecla se generan seguidos <b>keydown → keypress → keyup</b>.</p>',
    '<table><tr><th>Evento</th><th>Cuándo</th><th>keyCode</th><th>charCode</th></tr>' +
    '<tr><td><code>keydown</code></td><td>Al presionar (y mantener) la tecla. Igual en todos los navegadores.</td><td>Código interno de la tecla</td><td>No definido</td></tr>' +
    '<tr><td><code>keypress</code></td><td>En el instante de presionarla.</td><td>Código de las especiales; no definido en normales</td><td>0 en especiales; carácter en normales</td></tr>' +
    '<tr><td><code>keyup</code></td><td>Al soltarla. Igual en todos los navegadores.</td><td>Código interno de la tecla</td><td>No definido</td></tr></table>',
    '<p>Según el tema, para saber qué tecla se ha pulsado lo más cómodo es el evento <code>keypress</code>. (En IE, keyCode daba el carácter y charCode no estaba definido.) Ejemplo: pasar al siguiente campo al pulsar Enter (código 13):</p>',
    { code: 'function cambiar(evt) {\n  if (evt.keyCode == 13)   // tecla Enter\n    if (this.nextSibling.nextSibling.type == "text")\n      this.nextSibling.nextSibling.focus();\n}\nvar inputs = document.getElementsByTagName("input");\nfor (i = 0; i < inputs.length; i++) {\n  inputs[i].addEventListener("keypress", cambiar, false);\n}' },
    { ojo: 'Hoy keypress, keyCode y charCode están obsoletos. En código moderno: keydown y e.key ("Enter", "a", "Escape"). Para el examen, sabe las dos cosas.' }
  ]},
  { t: '4. Eventos del ratón', c: [
    '<p>Cada clic dispara al menos tres eventos, en este orden: <b>mousedown</b> (presionar), <b>mouseup</b> (soltar) y <b>click</b>. Si presionas sobre A y sueltas sobre B, solo hay mousedown en A y mouseup en B: <b>no hay click</b>. Por eso a menudo mousedown y mouseup son más útiles que click.</p>',
    '<ul><li><b>dblclick</b> se usa poco; no registres click y dblclick a la vez en el mismo elemento.</li>' +
    '<li><b>mousemove</b> se dispara con cada píxel que se mueve el ratón: puede ralentizar el sistema. Úsalo solo cuando haga falta y desactívalo después.</li>' +
    '<li><b>mouseover / mouseout</b>: al entrar y salir de un elemento. Si divA tiene mouseover y dentro están divB y divC, el evento se sigue disparando al entrar en ellos, por el <b>burbujeo</b>. <code>relatedTarget</code> dice de dónde viene o a dónde va el ratón.</li></ul>',
    '<p>Para saber el botón se usa <code>button</code> (la propuesta del W3C; <code>which</code> es antigua de Netscape), mejor en mousedown o mouseup: <b>0 izquierdo, 1 medio, 2 derecho</b>.</p>',
    '<table><tr><th>Propiedades</th><th>Coordenadas relativas a…</th></tr>' +
    '<tr><td><code>clientX</code>, <code>clientY</code></td><td>La ventana.</td></tr>' +
    '<tr><td><code>offsetX</code>, <code>offsetY</code></td><td>El objeto destino del evento.</td></tr>' +
    '<tr><td><code>pageX</code>, <code>pageY</code></td><td>El documento (las más utilizadas).</td></tr>' +
    '<tr><td><code>screenX</code>, <code>screenY</code></td><td>La pantalla.</td></tr></table>',
    { code: '<input type="text" id="coordenadas" size="12">\n<script>\nfunction mostrarCoordenadas(elEvento) {\n  document.getElementById("coordenadas").value = elEvento.clientX + " : " + elEvento.clientY;\n}\ndocument.addEventListener("mousemove", mostrarCoordenadas, false);\n</script>' }
  ]}
],

/* ================= 7. CROSS-BROWSER ================= */
a7: [
  { t: '1. Qué son las aplicaciones cross-browser', c: [
    '<p>Una aplicación <b>cross-browser</b> (multi-cliente) es la que se ve y funciona exactamente igual en cualquier navegador. Cada navegador lo hace una empresa con sus intereses: el W3C define los estándares de HTML, CSS y JavaScript, pero a veces se interpretan de forma distinta o se añaden funciones no permitidas.</p>',
    '<p>La historia empezó con la <b>"guerra de navegadores"</b> de finales de los 90 entre <b>Netscape Navigator</b> y <b>Microsoft Internet Explorer</b>, y por tanto entre <b>JavaScript y JScript</b>. Microsoft partió de Mosaic para crear IE 1.0. Ambos añadían novedades sin coordinarse, con fallos, bloqueos e incumplimientos del estándar.</p>',
    '<p>Los programadores han ido parcheando esas diferencias para que sus aplicaciones funcionen igual en todos: esas son las <b>soluciones cross-browser</b>, que se aplican a JavaScript, CSS y HTML. Para saber qué funciona en cada navegador existen <b>tablas de compatibilidad</b> (CSS 2, CSS 3, DOM, eventos…, también en móviles).</p>'
  ]},
  { t: '2. Detectar el navegador o la característica', c: [
    '<p>Ejemplo del tema: para quitar una clase, IE antiguo usaba <code>className</code> y los navegadores W3C <code>classList</code>:</p>',
    { code: 'if (navigator.appName.indexOf("Explorer") != -1) {   // es Internet Explorer\n  this.parentNode.childNodes[i].className =\n    this.parentNode.childNodes[i].className.replace(/\\bseleccionado\\b/, "");\n} else {                                                // es un navegador W3C\n  this.parentNode.childNodes[i].classList.remove("seleccionado");\n}' },
    '<p>Es mejor comprobar si existe la <b>característica</b> que vas a usar:</p>',
    { code: 'function crearEvento(elemento, evento, funcion) {\n  if (typeof elemento.addEventListener !== "undefined") {\n    // evento compatible con W3C\n  } else if (typeof elemento.attachEvent !== "undefined") {\n    // evento compatible con Internet Explorer\n  }\n}' }
  ]},
  { t: '3. Decidir solo una vez', c: [
    '<p>Si llamas a esa función dentro de un bucle con 5000 elementos, el navegador comprueba <b>5000 veces</b> el mismo <code>if</code>: una gran pérdida de tiempo. La solución es separar la lógica en funciones y envolverlas en otra que <b>devuelva la adecuada</b>. La parte externa se ejecuta <b>una sola vez</b>, la "parte condicional de compilación":</p>',
    { code: 'var crearEvento = function () {\n  function w3c_crearEvento(elemento, evento, mifuncion) {\n    elemento.addEventListener(evento, mifuncion, false);\n  }\n  function ie_crearEvento(elemento, evento, mifuncion) {\n    var fx = function () {\n      mifuncion.call(elemento);   // así this funciona con attachEvent\n    };\n    elemento.attachEvent("on" + evento, fx);\n  }\n  if (typeof window.addEventListener !== "undefined") {\n    return w3c_crearEvento;\n  } else if (typeof window.attachEvent !== "undefined") {\n    return ie_crearEvento;\n  }\n}();   // <= lo más importante: se ejecuta al momento' },
    '<p>El <code>}();</code> del final declara la función y la ejecuta inmediatamente, así que <code>crearEvento</code> guarda directamente la función W3C o la de IE. Con <code>alert(crearEvento.toString())</code> se ve el código que ha elegido tu navegador.</p>',
    '<p>Con <code>attachEvent</code> se pierde el acceso a <code>this</code>. Se arregla con el método <code>call()</code>: el primer parámetro será el <code>this</code> dentro de la función. En JavaScript las funciones son objetos y tienen métodos como <code>toString()</code> (su código fuente), <code>call()</code> y <code>apply()</code>.</p>'
  ]},
  { t: '4. Hoy en día', c: [
    '<p>El navegador nuevo de Microsoft es prácticamente compatible con WebKit/Chromium (Chrome, Opera, Safari), así que estas técnicas son cada vez menos necesarias, pero hay que conocerlas para el examen.</p>',
    '<p>Para ampliar (fuera del objetivo de la unidad): <b>Shadow DOM</b>, <b>PWA</b> (aplicaciones web progresivas) y los eventos táctiles y multitouch de los móviles.</p>'
  ]}
],

/* ================= EJERCICIOS DE CLASE ================= */
pr: [
  { t: '5-01 · Acceso y modificación de elementos', c: [
    '<p>Tres párrafos dentro de <code>#main</code> (el tercero ya tiene <code>class="miClase"</code>) y cuatro botones. Todo va dentro de <code>DOMContentLoaded</code>.</p>',
    { code: 'const cambiarTextos = () => {\n  // 1. Por id\n  const p1 = document.getElementById("parrafo1");\n  p1.textContent = "Primer párrafo cambiado";\n  p1.dataset.estado = "modificado";\n\n  // 2. Por etiqueta (HTMLCollection viva)\n  const parrafos = document.getElementsByTagName("p");\n  if (parrafos[1]) parrafos[1].textContent = "Segundo párrafo cambiado";\n\n  // 3. Por clase\n  const porClase = document.getElementsByClassName("miClase");\n  if (porClase[0]) porClase[0].textContent = "Tercer párrafo cambiado";\n\n  // 4. Búsqueda acotada a un contenedor\n  const principal = document.getElementById("main");\n  const parrafoInterno = principal.querySelector("#parrafo1");\n  console.log(parrafoInterno.textContent, parrafoInterno.dataset.estado);\n};\n\nconst cambiarClases = () => {\n  document.getElementById("parrafo1").classList.add("miClase");\n  document.getElementById("parrafo2").classList.add("miClase");\n};\nconst alternarResaltado = () => {\n  document.querySelectorAll("#main p").forEach((p) => p.classList.toggle("resaltado"));\n};\nconst quitarClases = () => {\n  document.querySelectorAll("#main p").forEach((p) => p.classList.remove("miClase", "resaltado"));\n};' },
    '<p><b>Cómo explicarlo:</b> usa los cuatro tipos de selección (id, etiqueta, clase y selector CSS acotado), cambia el texto de forma segura con <code>textContent</code>, guarda un estado en <code>data-estado</code> con <code>dataset</code> y gestiona las clases con <code>classList</code>.</p>',
    { ojo: 'Pregunta trampa: si pulsas antes "Añadir clase roja", porClase[0] pasa a ser el primer párrafo, porque la colección de getElementsByClassName es viva.' }
  ]},
  { t: '5-02 · Creación, sustitución y borrado', c: [
    '<p>Un <code>div#div1</code> vacío, un textarea, un campo con la URL de una imagen y botones para añadir, borrar y sustituir.</p>',
    { code: 'const crearParrafo = (alPrincipio = false) => {\n  const contenido = areaTexto.value.trim();\n  if (!contenido) return;                 // nada de párrafos vacíos\n  const parrafo = document.createElement("p");\n  parrafo.textContent = contenido;\n  parrafo.classList.add("miClase");\n  if (alPrincipio) contenedor.prepend(parrafo);\n  else contenedor.append(parrafo);\n  areaTexto.value = "";\n  areaTexto.focus();\n};\n\nconst crearImagen = () => {\n  const ruta = inputUrlImagen.value.trim();\n  if (!ruta) return;\n  const imagen = document.createElement("img");\n  imagen.src = ruta;\n  imagen.alt = "Imagen dinámica insertada en el DOM";\n  contenedor.append(imagen);\n};\n\nconst borrarUltimo = () => contenedor.lastElementChild?.remove();\nconst borrarPrimero = () => contenedor.firstElementChild?.remove();\n\nconst sustituirPrimero = () => {\n  const primerElemento = contenedor.firstElementChild;\n  if (!primerElemento) return;\n  const parrafoVacio = document.createElement("p");\n  parrafoVacio.textContent = "Elemento sustituido (Vacío)";\n  primerElemento.replaceWith(parrafoVacio);  // = contenedor.replaceChild(parrafoVacio, primerElemento)\n};\n\ndocument.getElementById("crearParrafoInicio").addEventListener("click", () => crearParrafo(true));' },
    '<p><b>Cómo explicarlo:</b> crea nodos en memoria con <code>createElement</code>, los configura y los inserta con <code>append</code>/<code>prepend</code>; borra con <code>remove</code> usando <code>?.</code> para que no falle con el div vacío, y sustituye con <code>replaceWith</code>. La función flecha <code>() => crearParrafo(true)</code> permite pasar el parámetro sin ejecutar la función en ese momento.</p>'
  ]},
  { t: '5-03 · Navegación entre elementos', c: [
    '<p>Dos <code>div</code> con id (<code>norte</code> y <code>sur</code>), cada uno con un <code>h2</code> (Galicia, Canarias) y una <code>ul</code> de provincias, y un <code>div#texto</code> para el resultado.</p>',
    { code: 'const recorrerComunidad = (e) => {\n  const h2 = e.currentTarget;            // el h2 pulsado\n  const padre = h2.parentElement;         // div#norte o div#sur\n  const ul = h2.nextElementSibling;       // su lista\n  const provincias = [];\n  let hijo = ul.firstElementChild;\n  while (hijo !== null) {\n    provincias.push(hijo.textContent);\n    hijo = hijo.nextElementSibling;\n  }\n  salida.replaceChildren(\n    "Has elegido ", crearNegrita(h2.textContent),\n    ", situada en el ", crearNegrita(padre.id), ". ",\n    "Número de provincias: ", crearNegrita(String(ul.children.length)),\n    " (" + provincias.join(", ") + ")."\n  );\n};\n\nconst inspeccionarProvincia = (e) => {\n  const li = e.currentTarget;\n  const anterior = li.previousElementSibling?.textContent ?? "Ninguna (es la primera)";\n  const siguiente = li.nextElementSibling?.textContent ?? "Ninguna (es la última)";\n  const bloqueZona = li.closest("div[id]");\n  salida.replaceChildren("Provincia: ", crearNegrita(li.textContent),\n    " | Zona (closest): ", crearNegrita(bloqueZona.id),\n    " | Anterior: ", crearNegrita(anterior),\n    " | Siguiente: ", crearNegrita(siguiente));\n};\n\ndocument.querySelectorAll("h2").forEach((t) => t.addEventListener("click", recorrerComunidad));\ndocument.querySelectorAll("li").forEach((i) => i.addEventListener("click", inspeccionarProvincia));' },
    '<p><b>Resultados de ejemplo:</b> clic en Galicia → "situada en el norte. Número de provincias: 4 (A Coruña, Lugo, Ourense, Pontevedra)". Clic en Lugo → zona norte, anterior A Coruña, siguiente Ourense. Clic en Santa Cruz de Tenerife → anterior "Ninguna (es la primera)".</p>',
    '<p><b>Cómo explicarlo:</b> navega hacia arriba (<code>parentElement</code>, <code>closest</code>), a los lados (<code>nextElementSibling</code>, <code>previousElementSibling</code>) y hacia abajo (<code>firstElementChild</code>, <code>children</code>), y muestra el resultado sin <code>innerHTML</code>.</p>'
  ]},
  { t: '5-04 · Delegación de eventos', c: [
    '<p>Una lista de tareas: un input, un botón "Añadir tarea" y una <code>ul#listaTareas</code>. Cada tarea es un <code>li</code> con un <code>span</code> y dos botones con <code>data-accion</code>.</p>',
    { code: 'const crearItemTarea = (texto) => {\n  const li = document.createElement("li");\n  const span = document.createElement("span");\n  span.textContent = texto;\n  const grupoBotones = document.createElement("div");\n  const btnCompletar = document.createElement("button");\n  btnCompletar.type = "button";\n  btnCompletar.textContent = "✓";\n  btnCompletar.dataset.accion = "completar";\n  const btnEliminar = document.createElement("button");\n  btnEliminar.type = "button";\n  btnEliminar.textContent = "✕";\n  btnEliminar.dataset.accion = "eliminar";\n  btnEliminar.style.marginLeft = "4px";\n  grupoBotones.append(btnCompletar, btnEliminar);\n  li.append(span, grupoBotones);\n  return li;\n};\n\n// Único listener delegado en el padre <ul>\nlista.addEventListener("click", (e) => {\n  const boton = e.target.closest("button[data-accion]");\n  if (!boton) return;\n  const itemLi = boton.closest("li");\n  if (!itemLi) return;\n  if (boton.dataset.accion === "completar") itemLi.classList.toggle("completada");\n  else if (boton.dataset.accion === "eliminar") itemLi.remove();\n});' },
    '<p><b>Cómo explicarlo:</b> en vez de un listener por botón, hay uno solo en la <code>ul</code>. Cuando pulsas un botón, el clic <b>burbujea</b> hasta la lista; ahí <code>closest</code> encuentra el botón y su <code>li</code>, y <code>dataset.accion</code> dice qué hacer. Por eso las tareas nuevas funcionan sin registrar más eventos. El CSS <code>.completada span</code> tacha el texto.</p>'
  ]}
]
};
