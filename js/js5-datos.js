/* =========================================================
   ASIGNATURA 2 · JAVASCRIPT · TEMA 5: EL DOM Y LOS EVENTOS
   Basado en el PDF "Modelo de objetos del documento en
   JavaScript" y en los 4 ejercicios de clase (5-01 a 5-04).
   Mismo formato que temario-interfaces.js:
     PREGUNTAS: m, q, code?, o (la correcta es o[0]), a, e
     TARJETAS: m, f, b
     DESARROLLOS: id, m, ra, q, puntos, modelo
       (+ codigo: true si es un ejercicio de programar,
          base: HTML de partida para el botón "Probar")
   El temario para leer está en js5-temario.js
   ========================================================= */

const JS5 = {};

JS5.ASIGNATURA = {
  id: 'js5',
  corto: 'JavaScript T5',
  nombre: 'JavaScript · Tema 5: DOM y eventos',
  examen: '2026-12-17T00:00:00',   // jueves 17 (la hora aún no la sabemos: cuenta hasta el inicio del día)
  fecha: 'jueves 17 dic',
  formato: '50 preguntas tipo test + parte práctica',
  reparto: 'Para la práctica, entrena con los ejercicios de código: escribir el JavaScript y probarlo.',
  fuente: 'tu PDF del tema 5 (Modelo de objetos del documento) y los ejercicios de clase 5-01 a 5-04',
  buscarEj: 'closest, dataset, burbujeo…',
  simN: 50, simMin: 50, simPorMod: 4,
  simNota: 'un minuto por pregunta (si te dicen cuánto dura de verdad el test, se cambia)',
  desaTitulo: 'Ejercicios de código',
  desaIntro: 'Para la parte práctica del examen. Ejercicios como los de clase: lee el enunciado, escribe el JavaScript y pulsa «Probar» para verlo funcionar. Después compara con la solución.'
};

JS5.MODULOS = [
  { id: 'a1', n: 1, titulo: 'Bases del DOM', sub: 'Qué es, W3C, niveles, objetos, árbol y tipos de nodos', prioridad: 'Alta' },
  { id: 'a2', n: 2, titulo: 'Acceder y modificar', sub: 'getElementById, querySelector, atributos, texto, classList y dataset', prioridad: 'Muy alta' },
  { id: 'a3', n: 3, titulo: 'Crear, sustituir y borrar', sub: 'createElement, append, insertBefore, replaceChild, cloneNode, remove', prioridad: 'Muy alta' },
  { id: 'a4', n: 4, titulo: 'Recorrer el DOM', sub: 'parentElement, closest, children, hermanos y nodos de texto', prioridad: 'Alta' },
  { id: 'a5', n: 5, titulo: 'Gestión de eventos', sub: 'Modelos de registro, captura y burbujeo, tipos y delegación', prioridad: 'Muy alta' },
  { id: 'a6', n: 6, titulo: 'Objeto Event, teclado y ratón', sub: 'target, preventDefault, stopPropagation, teclas y coordenadas', prioridad: 'Alta' },
  { id: 'a7', n: 7, titulo: 'Aplicaciones cross-browser', sub: 'Compatibilidad, detección de características y call()', prioridad: 'Media' },
  { id: 'pr', n: 8, titulo: 'Ejercicios de clase', sub: '5-01 a 5-04: acceso, creación, navegación y delegación', prioridad: 'Muy alta' }
];

/* ---------- RESUMEN POR CAPÍTULO ---------- */
JS5.TEORIA = {
  a1: [
    { t: 'Qué es el DOM', p: [
      'El <b>DOM</b> (Document Object Model) es una <b>API estándar</b> que representa un documento HTML o XML como un <b>árbol de objetos</b> (nodos).',
      'Gracias al DOM, JavaScript puede <b>acceder, modificar, añadir, borrar y recorrer</b> los elementos de la página en tiempo real.',
      'El responsable del estándar es el <b>W3C</b>. Tiene tres partes: <b>DOM Core</b> (cualquier documento estructurado), <b>DOM XML</b> y <b>DOM HTML</b> (cómo acceder, modificar, añadir o borrar elementos HTML).'
    ]},
    { t: 'Niveles del DOM', p: [
      '<b>Nivel 0</b>: el modelo de Netscape 3 / IE3, sin estándar publicado.',
      '<b>Nivel 1</b>: primer estándar; <b>no incluía eventos</b>.',
      '<b>Nivel 2</b>: añade estilos, eventos, recorrido e inspección. Es lo que más se usa hoy.',
      '<b>Nivel 3</b>: pensado para XHTML; por eso en la práctica se usa DOM 2 con extensiones de DOM 3 (y DOM 4).'
    ]},
    { t: 'Árbol y tipos de nodos', p: [
      'La raíz del árbol es <code>document</code>. Cada etiqueta es un nodo <b>Element</b> y cada texto un nodo <b>Text</b>.',
      'Hay <b>12 tipos</b> de nodos; los importantes: <b>Document</b> (9), <b>Element</b> (1), <b>Attr</b> (2), <b>Text</b> (3) y <b>Comment</b> (8).',
      'Solo los nodos Element tienen atributos. Los nodos tienen padre, hijos y hermanos.',
      'Para acceder a los nodos el árbol debe estar <b>cargado</b>: usa <code>DOMContentLoaded</code> o pon el script al final.'
    ], code: 'document.addEventListener("DOMContentLoaded", () => {\n  // aquí el árbol ya existe\n  const p = document.getElementById("parrafo1");\n});' }
  ],
  a2: [
    { t: 'Seleccionar elementos', p: [
      '<code>getElementById("id")</code> → <b>un</b> elemento (o <code>null</code>). El id debe ser único.',
      '<code>getElementsByTagName</code>, <code>getElementsByName</code> y <code>getElementsByClassName</code> → <b>colección viva</b> (HTMLCollection): se accede con <code>[0]</code>, <code>[1]</code>… y se actualiza sola.',
      '<code>querySelector("css")</code> → el <b>primero</b> que cumple el selector. <code>querySelectorAll("css")</code> → <b>NodeList estática</b> que se recorre con <code>forEach</code>.',
      'Una colección <b>no es un array</b>: no tiene <code>push</code> ni <code>pop</code>. Se puede acotar la búsqueda: <code>principal.querySelector("#p1")</code>.'
    ]},
    { t: 'Atributos', p: [
      'Colección <code>attributes</code>: cada atributo tiene <code>nodeName</code> (nombre) y <code>nodeValue</code> (valor).',
      '<code>getAttribute("type")</code>, <code>setAttribute("type","password")</code> y <code>removeAttribute("align")</code>. También como propiedad: <code>campo.type</code>.',
      'Atributos <code>data-*</code> → <code>elemento.dataset</code>: <code>data-estado</code> es <code>dataset.estado</code>; <code>data-fecha-alta</code> es <code>dataset.fechaAlta</code>.'
    ]},
    { t: 'Texto y clases', p: [
      '<code>textContent</code>: texto plano, <b>seguro</b> (no interpreta HTML, evita XSS). <code>innerHTML</code>: interpreta HTML. <code>outerHTML</code>: incluye la propia etiqueta.',
      'Nodo de texto: <code>childNodes[0]</code> o <code>firstChild</code>, y su contenido en <code>nodeValue</code>.',
      '<code>classList.add</code>, <code>remove</code>, <code>toggle</code> (pone o quita) y <code>contains</code> (true/false). <code>className</code> es la cadena completa de clases.',
      'Estilos en línea: <code>el.style.marginLeft = "4px"</code> (propiedades CSS en camelCase).'
    ], code: 'const p1 = document.getElementById("parrafo1");\np1.textContent = "Primer párrafo cambiado";\np1.dataset.estado = "modificado";\np1.classList.toggle("resaltado");' }
  ],
  a3: [
    { t: 'Crear e insertar', p: [
      '<code>document.createElement("p")</code> crea el elemento <b>en memoria</b>: no se ve hasta insertarlo. <code>createTextNode("texto")</code> crea un nodo de texto.',
      '<code>padre.appendChild(nodo)</code> lo añade como último hijo. Moderno: <code>append(...)</code> (varios nodos o textos) y <code>prepend(...)</code> (al principio).',
      '<code>padre.insertBefore(nuevo, referencia)</code> lo inserta antes de otro hijo. <code>nodo.before()</code> y <code>nodo.after()</code> insertan hermanos.',
      'Para muchos nodos: <code>document.createDocumentFragment()</code> y se insertan de una vez.'
    ]},
    { t: 'Sustituir, copiar y borrar', p: [
      '<code>padre.replaceChild(nuevo, viejo)</code> (¡primero el nuevo!). Moderno: <code>viejo.replaceWith(nuevo)</code>.',
      '<code>nodo.cloneNode(true)</code> copia con sus hijos (<code>false</code>: solo el nodo). La copia <b>no se inserta sola</b>.',
      '<code>padre.removeChild(hijo)</code>. Moderno: <code>nodo.remove()</code>. Con <code>?.</code> evitas errores si no existe: <code>cont.lastElementChild?.remove()</code>.',
      'Si haces appendChild de un nodo que ya está en la página, se <b>mueve</b>, no se copia.'
    ], code: 'const p = document.createElement("p");\np.textContent = "Nuevo";\np.classList.add("miClase");\ncontenedor.append(p);          // al final\ncontenedor.prepend(p);         // ahora se mueve al principio\ncontenedor.firstElementChild?.remove();' },
    { t: 'Propiedades y métodos del nodo (W3C)', p: [
      'Propiedades: <code>nodeName</code>, <code>nodeValue</code>, <code>nodeType</code>, <code>parentNode</code>, <code>childNodes</code>, <code>firstChild</code>, <code>lastChild</code>, <code>previousSibling</code>, <code>nextSibling</code>, <code>attributes</code>, <code>ownerDocument</code>, <code>innerHTML</code>.',
      'Métodos: <code>appendChild</code>, <code>cloneNode</code>, <code>hasChildNodes</code> (true/false), <code>insertBefore</code>, <code>removeChild</code>, <code>replaceChild</code>. <code>isSupported</code> está abandonado: no usarlo.'
    ]}
  ],
  a4: [
    { t: 'Subir, bajar y moverse a los lados', p: [
      'Subir: <code>parentNode</code> / <code>parentElement</code> (padre). <code>closest("selector")</code> sube por los ancestros (empezando por él mismo) hasta el primero que coincide, o <code>null</code>.',
      'Bajar: <code>children</code> (solo elementos) frente a <code>childNodes</code> (también textos y comentarios). <code>firstElementChild</code> / <code>lastElementChild</code>.',
      'Lados: <code>nextElementSibling</code> / <code>previousElementSibling</code> devuelven <code>null</code> en los extremos.',
      '<code>firstChild</code> y <code>nextSibling</code> pueden devolver el <b>nodo de texto</b> de un salto de línea. Por eso se prefieren las versiones <i>Element</i>.'
    ], code: 'let hijo = ul.firstElementChild;\nwhile (hijo !== null) {\n  provincias.push(hijo.textContent);\n  hijo = hijo.nextElementSibling;\n}' },
    { t: 'Mostrar resultados de forma segura', p: [
      '<code>salida.replaceChildren(...)</code> sustituye todos los hijos por los nodos o textos que le pases.',
      'Crear <code>&lt;strong&gt;</code> con <code>textContent</code> en vez de usar <code>innerHTML</code> evita inyecciones de HTML.',
      'Operadores útiles: <code>?.</code> (si es null no sigue) y <code>??</code> (valor por defecto si es null/undefined).'
    ]}
  ],
  a5: [
    { t: 'Los 4 modelos de registro de eventos', p: [
      '<b>En línea</b>: atributo HTML <code>onclick="alertar()"</code>. No recomendado: mezcla HTML y JavaScript.',
      '<b>Tradicional</b>: <code>elemento.onclick = alertar;</code> (sin paréntesis). Se quita con <code>= null</code>. Solo un manejador por evento.',
      '<b>Avanzado W3C</b>: <code>addEventListener("click", alertar, false)</code> y <code>removeEventListener</code>. Permite elegir captura o burbujeo. Es el estándar.',
      '<b>Microsoft</b> (IE antiguo): <code>attachEvent("onclick", f)</code> y <code>detachEvent</code>. Solo burbujeo y no se puede usar <code>this</code>.'
    ]},
    { t: 'Captura y burbujeo', p: [
      '<b>Captura</b>: el evento va de fuera hacia dentro (del padre al hijo).',
      '<b>Burbujeo</b>: de dentro hacia fuera (del hijo al padre).',
      '<b>W3C</b>: primero captura y luego burbujeo. Tercer parámetro: <code>true</code> = fase de captura, <code>false</code> (por defecto) = burbujeo.',
      '<code>preventDefault()</code> cancela la acción por defecto; <code>stopPropagation()</code> detiene la propagación.'
    ], code: 'divA.addEventListener("click", () => console.log("A"));\ndivB.addEventListener("click", () => console.log("B"));\n// clic en divB (dentro de divA) → "B" y luego "A"' },
    { t: 'Tipos de eventos y delegación', p: [
      'Categorías: ratón, teclado, frame/objetos, formulario, interfaz de usuario y mutación (cambios en la estructura del documento).',
      'Ratón: click, dblclick, mousedown, mouseup, mouseover, mousemove, mouseout. Teclado: keydown, keypress, keyup. Ventana: load, unload, abort, error, resize, scroll. Foco: focus, blur, focusin, focusout.',
      '<b>Delegación</b>: un solo listener en el padre que, gracias al burbujeo, atiende a todos los hijos (también a los creados después). Se identifica el botón con <code>e.target.closest(...)</code>.'
    ]}
  ],
  a6: [
    { t: 'El objeto Event', p: [
      'El navegador pasa el objeto Event como <b>parámetro</b> de la función manejadora (en el IE antiguo era <code>window.event</code>).',
      '<code>type</code> (tipo: "click"), <code>target</code> (dónde se originó), <code>currentTarget</code> (dónde está el listener), <code>eventPhase</code> (1 captura, 2 destino, 3 burbujeo), <code>bubbles</code>, <code>cancelable</code>, <code>timestamp</code>.',
      'Teclas modificadoras: <code>altKey</code>, <code>ctrlKey</code>, <code>shiftKey</code>, <code>metaKey</code> (true/false).'
    ]},
    { t: 'Teclado', p: [
      'Al pulsar una tecla: <b>keydown → keypress → keyup</b>.',
      'keydown y keyup: <code>keyCode</code> = código interno de la tecla; <code>charCode</code> no definido. keypress: <code>charCode</code> = carácter de teclas normales (0 en especiales).',
      'Enter tiene <code>keyCode</code> <b>13</b>. Teclas especiales: Shift, Alt, AltGr, Enter… Normales: letras, números y símbolos.',
      'Hoy keyCode, charCode y keypress están obsoletos: en código moderno se usa <code>e.key</code> ("Enter", "a").'
    ]},
    { t: 'Ratón', p: [
      'Un clic dispara <b>mousedown → mouseup → click</b>. Si pulsas en A y sueltas en B, no hay click.',
      '<code>button</code>: 0 izquierdo, 1 medio, 2 derecho (<code>which</code> es antiguo, de Netscape).',
      '<code>clientX/Y</code> ventana · <code>offsetX/Y</code> elemento destino · <code>pageX/Y</code> documento (las más usadas) · <code>screenX/Y</code> pantalla.',
      '<code>relatedTarget</code>: en mouseover, de dónde viene el ratón; en mouseout, a dónde va. mousemove se dispara muchísimo: úsalo solo cuando haga falta.'
    ]}
  ],
  a7: [
    { t: 'Qué es cross-browser', p: [
      'Una aplicación <b>cross-browser</b> (multi-cliente) se ve y funciona igual en cualquier navegador.',
      'Nace de la <b>guerra de navegadores</b> de finales de los 90: Netscape Navigator (JavaScript) contra Internet Explorer (JScript), que añadían funciones sin coordinarse.',
      'Se aplica a JavaScript, CSS y HTML. Para comprobar soporte se usan tablas de compatibilidad.'
    ]},
    { t: 'Cómo programarlo', p: [
      '<b>Detectar la característica</b>, no el navegador: <code>if (typeof el.addEventListener !== "undefined")</code>.',
      'Comprobarlo en cada llamada (5000 veces en un bucle) es lento. Mejor una función que decide <b>una sola vez</b> y devuelve la función adecuada: se ejecuta al momento con <code>}();</code> ("parte condicional de compilación").',
      'Con <code>attachEvent</code> se pierde <code>this</code>; se arregla con <code>mifuncion.call(elemento)</code>. Las funciones son objetos con métodos como <code>call()</code>, <code>apply()</code> y <code>toString()</code>.'
    ], code: 'function crearEvento(elemento, tipo, funcion) {\n  if (elemento.addEventListener) {\n    elemento.addEventListener(tipo, funcion, false);\n  } else if (elemento.attachEvent) {\n    elemento.attachEvent("on" + tipo, funcion);\n  } else {\n    elemento["on" + tipo] = funcion;\n  }\n}' }
  ],
  pr: [
    { t: '5-01 · Acceso y modificación', p: [
      'Todo dentro de <code>DOMContentLoaded</code>. Botones con <code>addEventListener("click", ...)</code>.',
      'Usa los cuatro tipos de selección: por id, por etiqueta, por clase y <code>querySelector</code> acotado a <code>#main</code>.',
      'Cambia textos con <code>textContent</code>, estado con <code>dataset.estado</code> y clases con <code>classList.add/toggle/remove</code>.'
    ]},
    { t: '5-02 · Crear, sustituir y borrar', p: [
      'Crea párrafos con el texto de un textarea (<code>append</code> al final o <code>prepend</code> al inicio) e imágenes con <code>src</code> y <code>alt</code>.',
      'Borra con <code>firstElementChild?.remove()</code> y <code>lastElementChild?.remove()</code>. Sustituye con <code>replaceWith</code>.'
    ]},
    { t: '5-03 · Navegación', p: [
      'Clic en un h2: <code>parentElement</code> (id de la zona), <code>nextElementSibling</code> (la ul), bucle <code>while</code> con los li y <code>children.length</code>.',
      'Clic en un li: <code>previousElementSibling</code>, <code>nextElementSibling</code> (con <code>?.</code> y <code>??</code>) y <code>closest("div[id]")</code>.'
    ]},
    { t: '5-04 · Delegación de eventos', p: [
      'Un único listener en la <code>ul</code>. Se busca el botón con <code>e.target.closest("button[data-accion]")</code> y su li con <code>boton.closest("li")</code>.',
      'Según <code>dataset.accion</code>: "completar" → <code>classList.toggle("completada")</code>; "eliminar" → <code>remove()</code>. Funciona también con tareas nuevas.'
    ]}
  ]
};

/* ---------- PREGUNTAS TIPO TEST ---------- */
JS5.PREGUNTAS = [
  // ===== 1. Bases del DOM =====
  { m:'a1', q:'¿Qué es el DOM?', o:['Una interfaz estándar que representa el documento como un árbol de objetos','Un lenguaje de programación que sustituye a JavaScript','Una hoja de estilos del navegador','Una base de datos donde se guardan las páginas'], a:0, e:'El DOM (Document Object Model) es una API: un conjunto estándar de objetos para representar documentos HTML y XML y poder manipularlos.' },
  { m:'a1', q:'¿Qué organismo es el responsable del estándar DOM?', o:['El W3C','Microsoft','Netscape','Google'], a:0, e:'El W3C (World Wide Web Consortium) define el estándar DOM, igual que HTML y CSS.' },
  { m:'a1', q:'¿Cuáles son las tres partes del DOM según el W3C?', o:['DOM Core, DOM XML y DOM HTML','DOM 0, DOM 1 y DOM 2','DOM Texto, DOM Estilo y DOM Evento','DOM Cliente, DOM Servidor y DOM Red'], a:0, e:'DOM Core sirve para cualquier documento estructurado; DOM XML para XML; DOM HTML para HTML.' },
  { m:'a1', q:'¿Qué parte del DOM define cómo acceder, modificar, añadir o borrar elementos HTML?', o:['DOM HTML','DOM Core','DOM XML','DOM nivel 0'], a:0, e:'El tema lo define así: "DOM HTML es un estándar donde se define cómo acceder, modificar, añadir o borrar elementos HTML".' },
  { m:'a1', q:'¿Qué es el llamado "DOM nivel 0"?', o:['El modelo de los primeros navegadores (Netscape 3, IE3), sin estándar publicado','El primer estándar oficial del W3C','El DOM que se usa solo en XML','La versión del DOM para móviles'], a:0, e:'El nivel 0 nunca fue un estándar publicado: es el modelo que usaban Netscape Navigator 3 e IE3 (por ejemplo, el objeto image).' },
  { m:'a1', q:'¿Qué NO incluía el DOM nivel 1?', o:['El modelo de eventos','El acceso a los elementos','La estructura de árbol','Los nodos de texto'], a:0, e:'El nivel 1 omitió el modelo de eventos; se añadió en el nivel 2.' },
  { m:'a1', q:'Según el tema, ¿por qué hoy se usa sobre todo DOM 2 con algunas extensiones de DOM 3?', o:['Porque DOM 3 se creó pensando en XHTML','Porque DOM 3 no existe','Porque DOM 2 es más moderno que DOM 3','Porque los navegadores prohíben DOM 3'], a:0, e:'DOM 3 se creó para XHTML, así que en HTML se usa la funcionalidad de DOM 2 (a la espera de DOM 4).' },
  { m:'a1', q:'¿Cuál es la sintaxis general para usar un objeto del DOM HTML?', o:['document.getElementById(id).propiedad o .metodo()','document.propiedad(id).getElementById','getElementById.document(id)','window.id.propiedad()'], a:0, e:'Se localiza el objeto (por ejemplo con getElementById) y luego se usa una propiedad o se llama a un método.' },
  { m:'a1', q:'¿Cuál es el nodo raíz del árbol DOM?', o:['document','html','body','window'], a:0, e:'La raíz del árbol es el nodo document; de él cuelgan todos los demás (empezando por html).' },
  { m:'a1', q:'Al construir el árbol, ¿en qué se convierte cada etiqueta HTML?', o:['En un nodo de tipo Element','En un nodo de tipo Text','En un nodo de tipo Attr','En un nodo de tipo Comment'], a:0, e:'Cada etiqueta es un nodo Element; el texto que contiene es un nodo Text hijo.' },
  { m:'a1', q:'¿Cuántos tipos de nodos define la especificación del DOM?', o:['12','5','3','8'], a:0, e:'Hay 12 tipos, aunque los que más se usan son 5: Document, Element, Attr, Text y Comment.' },
  { m:'a1', q:'Según el tema, ¿qué tipo de nodo es el único que puede tener atributos?', o:['Element','Text','Document','Comment'], a:0, e:'Solo los nodos Element tienen atributos (que son nodos Attr).' },
  { m:'a1', q:'¿Qué tipo de nodo representa title="Texto de un párrafo"?', o:['Attr','Element','Text','Comment'], a:0, e:'Cada pareja atributo=valor es un nodo Attr.' },
  { m:'a1', q:'¿Qué tipo de nodo es <!-- menú principal -->?', o:['Comment','Text','Element','Document'], a:0, e:'Los comentarios HTML también forman parte del árbol como nodos Comment.' },
  { m:'a1', q:'¿Qué valor de nodeType tiene un nodo de tipo Element?', o:['1','3','9','2'], a:0, e:'Element = 1, Attr = 2, Text = 3, Comment = 8, Document = 9.' },
  { m:'a1', q:'¿Qué valor de nodeType tiene un nodo de texto?', o:['3','1','8','9'], a:0, e:'Text = 3. Truco: 1 elemento, 2 atributo, 3 texto.' },
  { m:'a1', q:'¿Cuántos nodos hijos tiene el párrafo?', code:'<p>Hola <b>mundo</b></p>', o:['2: el texto "Hola " y el elemento b','1: el elemento b','3: "Hola", b y "mundo"','Ninguno'], a:0, e:'Los hijos directos de p son el nodo de texto "Hola " y el nodo b. "mundo" es hijo de b, no de p.' },
  { m:'a1', q:'¿Por qué el código que accede al DOM se pone dentro de DOMContentLoaded (o al final del body)?', o:['Porque el árbol tiene que estar construido; si no, getElementById devuelve null','Porque JavaScript solo funciona al final de la página','Porque así la página carga las imágenes antes','Porque DOMContentLoaded hace el código más rápido'], a:0, e:'Para acceder a un nodo, el árbol DOM debe estar completamente cargado. Si el script se ejecuta antes, no encuentra los elementos.' },
  { m:'a1', q:'¿Qué objeto del DOM HTML representa una fila de una tabla?', o:['TableRow','TableCell','Table','Row'], a:0, e:'Table es la tabla, TableRow una fila (tr) y TableCell una celda (td/th).' },
  { m:'a1', q:'En el árbol DOM, ¿qué relación tienen dos li dentro de la misma ul?', o:['Son hermanos (siblings)','Uno es padre del otro','Son ancestros','No tienen relación'], a:0, e:'Los nodos con el mismo padre son hermanos; la ul es su padre.' },

  // ===== 2. Acceder y modificar =====
  { m:'a2', q:'¿Qué devuelve document.getElementById("apellidos")?', o:['Un único elemento, o null si no existe','Una colección con todos los elementos','Un array de textos','Siempre el primer input de la página'], a:0, e:'El id es único, así que devuelve un solo elemento. Es el método más usado.' },
  { m:'a2', q:'¿Qué devuelve document.getElementsByName("apellidos")?', o:['Una colección con los elementos que tienen name="apellidos"','Un único elemento','El valor escrito en el campo','Un booleano'], a:0, e:'Fíjate en la "s" de Elements: devuelve una colección. Para el primero: getElementsByName("apellidos")[0].' },
  { m:'a2', q:'Una colección del DOM (HTMLCollection) no es un array. ¿Qué NO puedes hacer con ella?', o:['Usar push o pop','Acceder con [0]','Consultar length','Recorrerla con un for'], a:0, e:'Puedes usar índices, length y bucles, pero no métodos de array como push o pop.' },
  { m:'a2', q:'¿Qué selecciona document.getElementsByTagName("input")[3]?', o:['El cuarto input de la página','El tercer input','Los tres primeros input','El input con id 3'], a:0, e:'Los índices empiezan en 0: [3] es el cuarto elemento.' },
  { m:'a2', q:'¿Qué selecciona este código?', code:'document.getElementById("datos").getElementsByTagName("td")', o:['Todas las celdas td que están dentro del elemento con id "datos"','Todas las celdas td de la página','El td con id "datos"','Solo la primera celda de la tabla'], a:0, e:'Se pueden combinar: primero se localiza #datos y luego se buscan los td solo dentro de él.' },
  { m:'a2', q:'¿Qué devuelve querySelector(".aviso")?', o:['El primer elemento con la clase aviso','Todos los elementos con la clase aviso','Un booleano','El último elemento con la clase aviso'], a:0, e:'querySelector acepta cualquier selector CSS y devuelve solo la primera coincidencia (o null).' },
  { m:'a2', q:'¿Qué devuelve querySelectorAll("#main p")?', o:['Una NodeList estática con todos los p dentro de #main, recorrible con forEach','Solo el primer p de #main','Una colección viva que se actualiza sola','El texto de los párrafos'], a:0, e:'querySelectorAll devuelve una NodeList estática (una foto del momento) que tiene forEach.' },
  { m:'a2', q:'¿Qué significa que getElementsByClassName devuelva una colección "viva"?', o:['Que se actualiza sola si cambian los elementos de la página','Que solo funciona mientras la página está abierta','Que se puede modificar con push','Que se borra al recargar'], a:0, e:'Una HTMLCollection viva refleja los cambios: si un elemento gana o pierde la clase, aparece o desaparece de la colección.' },
  { m:'a2', q:'¿Dónde busca este código?', code:'const principal = document.getElementById("main");\nconst p = principal.querySelector("#parrafo1");', o:['Solo dentro del elemento #main','En toda la página','Solo en el body','Fuera de #main'], a:0, e:'querySelector se puede llamar sobre un elemento para acotar la búsqueda a sus descendientes.' },
  { m:'a2', q:'En la colección attributes, ¿qué propiedad da el nombre del atributo?', o:['nodeName','nodeValue','nodeType','name()'], a:0, e:'nodeName es el nombre (por ejemplo "type") y nodeValue su valor (por ejemplo "text").' },
  { m:'a2', q:'¿Qué hace este código?', code:'campo.setAttribute("type", "password");', o:['Cambia el atributo type a password: el campo oculta lo que se escribe','Lee el valor del atributo type','Borra el atributo type','Crea un campo nuevo'], a:0, e:'setAttribute(nombre, valor) crea o cambia un atributo. Equivale a campo.type = "password".' },
  { m:'a2', q:'¿Qué método elimina un atributo de un elemento?', o:['removeAttribute("align")','deleteAttribute("align")','setAttribute("align", null)','attributes.pop("align")'], a:0, e:'removeAttribute quita el atributo por completo.' },
  { m:'a2', q:'¿Qué es equivalente a campo.getAttribute("type")?', o:['campo.type','campo.attributes.type()','campo.typeOf','campo.nodeName'], a:0, e:'Muchos atributos estándar se pueden leer y escribir como propiedad del objeto.' },
  { m:'a2', q:'Verdadero o falso: en XHTML los atributos se escriben siempre en minúsculas.', o:['Verdadero','Falso','Solo los de los formularios','Solo en las tablas'], a:0, e:'XHTML distingue mayúsculas y minúsculas y obliga a escribir etiquetas y atributos en minúsculas (pregunta de autoevaluación del tema).' },
  { m:'a2', q:'¿Por qué se recomienda textContent en lugar de innerHTML para poner texto?', o:['Porque trata el contenido como texto plano y evita inyecciones de HTML (XSS)','Porque es la única forma de cambiar texto','Porque permite meter etiquetas HTML','Porque es más antiguo y compatible'], a:0, e:'textContent no interpreta etiquetas: si el texto viene del usuario, no puede inyectar HTML o scripts.' },
  { m:'a2', q:'¿Qué se ve en la página después de este código?', code:'p.textContent = "<b>Hola</b>";', o:['El texto literal <b>Hola</b>, con las etiquetas visibles','Hola en negrita','Nada, da error','Hola sin negrita y sin etiquetas'], a:0, e:'textContent no interpreta HTML. Con innerHTML sí se vería "Hola" en negrita.' },
  { m:'a2', q:'¿Qué diferencia hay entre innerHTML y outerHTML?', o:['outerHTML incluye la etiqueta del propio elemento; innerHTML solo su contenido','innerHTML incluye la etiqueta del elemento','Son exactamente iguales','outerHTML solo devuelve texto'], a:0, e:'innerHTML: lo de dentro. outerHTML: el elemento entero con su etiqueta. Ambas nacieron en IE y son estándar desde HTML5.' },
  { m:'a2', q:'Con este HTML, ¿qué muestra la alerta?', code:'<p title="Texto">Esto es un ejemplo de <b>texto HTML<br>que puedes tener</b> en tu documento.</p>\n\nalert(document.getElementsByTagName("p")[0]\n  .childNodes[1].childNodes[0].nodeValue);', o:['texto HTML','Esto es un ejemplo de','que puedes tener','en tu documento.'], a:0, e:'childNodes[0] del p es el texto "Esto es un ejemplo de"; childNodes[1] es el b; y su primer hijo es el texto "texto HTML".' },
  { m:'a2', q:'¿Qué propiedad equivale a childNodes[0]?', o:['firstChild','lastChild','parentNode','nextSibling'], a:0, e:'firstChild devuelve el primer hijo de un nodo (puede ser un nodo de texto).' },
  { m:'a2', q:'¿Con qué propiedad se lee o cambia el contenido de un nodo de texto?', o:['nodeValue','nodeName','nodeType','tagName'], a:0, e:'Por ejemplo: b.firstChild.nodeValue = "Texto MODIFICADO".' },
  { m:'a2', q:'¿Qué hace classList.toggle("resaltado")?', o:['Añade la clase si no la tiene y la quita si ya la tiene','Siempre añade la clase','Siempre quita la clase','Comprueba si tiene la clase'], a:0, e:'toggle alterna la clase. Por eso en el ejercicio 5-01 el botón "Alternar resaltado" pone y quita el fondo amarillo.' },
  { m:'a2', q:'¿Qué devuelve classList.contains("miClase")?', o:['true o false','La lista de clases','El elemento','La posición de la clase'], a:0, e:'contains comprueba si el elemento tiene esa clase.' },
  { m:'a2', q:'¿Qué hace este código?', code:'parrafo.classList.remove("miClase", "resaltado");', o:['Quita las dos clases y deja el resto de clases del elemento','Quita todas las clases del elemento','Solo quita miClase','Da error: solo admite una clase'], a:0, e:'add y remove aceptan varias clases a la vez y respetan las demás clases del elemento.' },
  { m:'a2', q:'Con <p id="p1" data-estado="inicial">, ¿cómo se lee "inicial" en JavaScript?', o:['p1.dataset.estado','p1.data.estado','p1.getData("estado")','p1.estado'], a:0, e:'Los atributos data-* se leen y escriben con la propiedad dataset.' },
  { m:'a2', q:'¿Cómo se accede al atributo data-fecha-alta?', o:['elemento.dataset.fechaAlta','elemento.dataset["fecha-alta"]','elemento.dataset.fecha_alta','elemento.data.fechaalta'], a:0, e:'Los guiones se convierten en camelCase: data-fecha-alta → dataset.fechaAlta.' },
  { m:'a2', q:'¿Qué hace p1.dataset.estado = "modificado"?', o:['Cambia el atributo data-estado del HTML a "modificado"','Crea una variable global estado','Cambia la clase del párrafo','Cambia el texto del párrafo'], a:0, e:'Escribir en dataset modifica el atributo data-* del elemento.' },
  { m:'a2', q:'¿Cómo se escribe margin-left al cambiar el estilo desde JavaScript?', o:['el.style.marginLeft = "4px"','el.style.margin-left = "4px"','el.style["margin left"] = 4','el.css.marginLeft = 4'], a:0, e:'En la propiedad style, las propiedades CSS con guion se escriben en camelCase.' },
  { m:'a2', q:'¿Qué diferencia hay entre className y classList?', o:['className es la cadena con todas las clases; classList permite añadir y quitar clases sueltas','Son lo mismo','className solo funciona con una clase','classList solo existe en Internet Explorer'], a:0, e:'Con className tienes que manipular el texto completo; classList es más limpio. (IE antiguo solo tenía className.)' },

  // ===== 3. Crear, sustituir y borrar =====
  { m:'a3', q:'Después de const p = document.createElement("p"), ¿se ve el párrafo en la página?', o:['No: está solo en memoria hasta que lo insertes','Sí: aparece al final del body','Sí: aparece al principio del body','Solo si tiene texto'], a:0, e:'createElement crea el nodo en memoria. Hay que insertarlo con append, appendChild, prepend, insertBefore…' },
  { m:'a3', q:'¿Qué método crea un nodo de texto?', o:['document.createTextNode("Hola")','document.createText("Hola")','document.newText("Hola")','document.createElement("text")'], a:0, e:'createTextNode crea un nodo de tipo Text que luego se añade a un elemento.' },
  { m:'a3', q:'¿Dónde coloca el nodo padre.appendChild(nuevo)?', o:['Como último hijo del padre','Como primer hijo','Antes del padre','Sustituyendo al padre'], a:0, e:'appendChild añade al final de los hijos.' },
  { m:'a3', q:'¿Qué ventaja tiene append() frente a appendChild()?', o:['Admite varios nodos y también textos a la vez','Es más antiguo y compatible con IE','Inserta al principio','Devuelve una copia del nodo'], a:0, e:'li.append(span, grupoBotones) inserta los dos de una vez; append también acepta cadenas de texto.' },
  { m:'a3', q:'¿Qué hace contenedor.prepend(parrafo)?', o:['Inserta el párrafo como primer hijo del contenedor','Inserta el párrafo como último hijo','Inserta el párrafo antes del contenedor','Borra el primer hijo'], a:0, e:'prepend = al principio; append = al final.' },
  { m:'a3', q:'¿Qué hace nodo.after(nuevo)?', o:['Inserta nuevo como hermano justo después de nodo','Inserta nuevo dentro de nodo, al final','Sustituye nodo por nuevo','Inserta nuevo al final del documento'], a:0, e:'before() y after() insertan hermanos adyacentes, no hijos.' },
  { m:'a3', q:'¿Cómo se usa insertBefore?', o:['padre.insertBefore(nuevo, referencia)','nuevo.insertBefore(padre)','padre.insertBefore(referencia, nuevo)','referencia.insertBefore()'], a:0, e:'Se llama sobre el padre: inserta nuevo antes del hijo referencia.' },
  { m:'a3', q:'¿Dónde queda el li nuevo?', code:'ul.insertBefore(nuevoLi, ul.firstElementChild);', o:['Al principio de la lista','Al final de la lista','Fuera de la lista','En segunda posición'], a:0, e:'Se inserta antes del primer hijo, así que queda el primero.' },
  { m:'a3', q:'¿En qué orden van los parámetros de replaceChild?', o:['padre.replaceChild(nuevo, viejo)','padre.replaceChild(viejo, nuevo)','viejo.replaceChild(nuevo)','nuevo.replaceChild(padre, viejo)'], a:0, e:'Primero el nodo nuevo y después el que se sustituye. Es un clásico error de examen.' },
  { m:'a3', q:'¿Cuál es el equivalente moderno de contenedor.replaceChild(nuevo, primero)?', o:['primero.replaceWith(nuevo)','nuevo.replaceWith(primero)','contenedor.replace(nuevo)','primero.remove(nuevo)'], a:0, e:'replaceWith se llama sobre el nodo antiguo y lo sustituye en su misma posición.' },
  { m:'a3', q:'¿Qué hace nodo.cloneNode(true)?', o:['Crea una copia del nodo con todos sus hijos, que no se inserta sola','Mueve el nodo a otra parte','Copia el nodo y lo añade al final del documento','Copia solo el nodo, sin hijos'], a:0, e:'true = copia profunda (con hijos). La copia hay que insertarla después.' },
  { m:'a3', q:'¿Qué copia cloneNode(false)?', o:['Solo el nodo, sin sus hijos','El nodo y sus hijos','Solo los hijos','Nada, devuelve null'], a:0, e:'Con false se copia el elemento con sus atributos, pero vacío.' },
  { m:'a3', q:'¿Cómo se borra un hijo con el método clásico del DOM?', o:['padre.removeChild(hijo)','hijo.removeChild()','document.remove(hijo)','padre.delete(hijo)'], a:0, e:'removeChild se llama sobre el padre. La forma moderna es hijo.remove().' },
  { m:'a3', q:'¿Qué pasa si el contenedor está vacío?', code:'contenedor.lastElementChild?.remove();', o:['No hace nada y no da error','Da un error porque lastElementChild es null','Borra el contenedor','Borra el primer hijo'], a:0, e:'El encadenamiento opcional ?. detiene la expresión si lo de la izquierda es null o undefined.' },
  { m:'a3', q:'¿Para qué sirve document.createDocumentFragment()?', o:['Para agrupar muchos nodos en memoria e insertarlos en el DOM de una sola vez','Para borrar parte del documento','Para dividir la página en frames','Para copiar el documento'], a:0, e:'Insertar cientos de nodos uno a uno obliga a redibujar mucho; con un fragmento se hace en una sola operación.' },
  { m:'a3', q:'¿Qué devuelve hasChildNodes()?', o:['true o false según el nodo tenga hijos','La lista de hijos','El número de hijos','El primer hijo'], a:0, e:'Es un método del objeto nodo según el W3C; devuelve un booleano.' },
  { m:'a3', q:'Una ul tiene 2 li. ¿Cuántos li tiene después?', code:'const li = document.createElement("li");\nli.textContent = "Nuevo";\nul.append(li);\nul.append(li);', o:['3: el mismo nodo no se duplica, solo se mueve','4','2','Da error'], a:0, e:'Un nodo solo puede estar en un sitio. Volver a insertarlo lo mueve; para duplicarlo hay que usar cloneNode.' },
  { m:'a3', q:'Si haces appendChild de un elemento que ya está en la página, ¿qué ocurre?', o:['Se mueve a la nueva posición','Se copia y queda en los dos sitios','Da un error','No pasa nada'], a:0, e:'appendChild, append, insertBefore… mueven el nodo si ya estaba en el árbol.' },
  { m:'a3', q:'¿Qué propiedad del nodo contiene el objeto document al que pertenece?', o:['ownerDocument','parentNode','rootNode','documentElement'], a:0, e:'Está en la tabla de propiedades del nodo según el W3C: ownerDocument contiene el objeto document.' },
  { m:'a3', q:'¿Qué dice el tema sobre isSupported()?', o:['Que está prácticamente abandonado y no se recomienda usarlo','Que es el método más usado','Que sirve para crear nodos','Que es obligatorio antes de usar el DOM'], a:0, e:'isSupported(feature, version) apenas tiene soporte; el tema aconseja no usarlo.' },
  { m:'a3', q:'¿Por qué en aplicaciones reales se evita prompt() para pedir datos?', o:['Porque bloquea el navegador y empeora la accesibilidad; mejor usar input o textarea','Porque no existe en JavaScript','Porque solo funciona en Internet Explorer','Porque no devuelve texto'], a:0, e:'Es una nota de buenas prácticas del ejercicio 5-02: se usan controles de formulario en el propio HTML.' },
  { m:'a3', q:'¿Qué falta para que la imagen sea accesible?', code:'const img = document.createElement("img");\nimg.src = ruta;\ncontenedor.append(img);', o:['Ponerle un texto alternativo: img.alt = "…"','Ponerle un id','Usar appendChild','Nada, ya es accesible'], a:0, e:'En el ejercicio 5-02 la imagen lleva imagen.alt = "Imagen dinámica insertada en el DOM".' },
  { m:'a3', q:'¿Por qué al crear elementos se escriben los nombres en minúsculas (createElement("p"))?', o:['Porque XHTML distingue mayúsculas y minúsculas','Porque las mayúsculas dan error en HTML5','Porque así ocupa menos memoria','No importa nada, es igual'], a:0, e:'El tema lo indica: en XHTML se distingue entre mayúsculas y minúsculas, así que se usan minúsculas.' },

  // ===== 4. Recorrer el DOM =====
  { m:'a4', q:'¿Qué devuelve elemento.parentElement?', o:['El elemento padre inmediato','El primer hijo','El documento','El hermano siguiente'], a:0, e:'parentElement (o parentNode) sube un nivel en el árbol.' },
  { m:'a4', q:'¿Qué hace li.closest("div[id]")?', o:['Sube por sus ancestros hasta el primer div que tenga id','Busca el div con id más cercano hacia abajo','Devuelve el hermano más próximo','Cierra el elemento'], a:0, e:'closest empieza en el propio elemento y va subiendo hasta encontrar uno que cumpla el selector CSS.' },
  { m:'a4', q:'¿Qué devuelve closest() si ningún ancestro cumple el selector?', o:['null','undefined','El propio elemento','document'], a:0, e:'Por eso en el ejercicio 5-04 se comprueba if (!boton) return;' },
  { m:'a4', q:'¿Qué diferencia hay entre nextSibling y nextElementSibling?', o:['nextSibling puede devolver un nodo de texto (un salto de línea); nextElementSibling solo elementos','Son iguales','nextElementSibling devuelve el padre','nextSibling solo devuelve elementos'], a:0, e:'Los espacios y saltos de línea del HTML son nodos de texto. Las versiones "Element" los ignoran.' },
  { m:'a4', q:'¿Qué diferencia hay entre children y childNodes?', o:['children solo tiene elementos; childNodes incluye también textos y comentarios','Son iguales','childNodes solo tiene elementos','children incluye a los nietos'], a:0, e:'Por eso ul.children.length da el número exacto de li.' },
  { m:'a4', q:'Una ul tiene 4 li escritos en líneas distintas. ¿Qué da ul.children.length?', o:['4','8','9','1'], a:0, e:'children ignora los nodos de texto de los saltos de línea. Con childNodes saldrían más.' },
  { m:'a4', q:'¿Qué hace este bucle?', code:'let hijo = ul.firstElementChild;\nwhile (hijo !== null) {\n  provincias.push(hijo.textContent);\n  hijo = hijo.nextElementSibling;\n}', o:['Guarda en un array el texto de todos los hijos de la lista','Borra todos los li','Recorre solo el primer li','Es un bucle infinito'], a:0, e:'Empieza en el primer hijo y avanza al hermano siguiente hasta que llega a null (el final).' },
  { m:'a4', q:'¿Qué devuelve previousElementSibling en el primer li de una lista?', o:['null','El último li','La ul','undefined'], a:0, e:'En los extremos no hay hermano, así que devuelve null.' },
  { m:'a4', q:'¿Qué vale anterior si li es el primero de la lista?', code:'const anterior = li.previousElementSibling?.textContent ?? "Ninguna (es la primera)";', o:['"Ninguna (es la primera)"','null','undefined','Da error'], a:0, e:'?. corta y da undefined al ser null; ?? sustituye ese valor por el texto por defecto.' },
  { m:'a4', q:'Con este HTML, ¿qué es h2.nextElementSibling?', code:'<div id="norte">\n  <h2>Galicia</h2>\n  <ul class="lista">\n    <li>A Coruña</li> <li>Lugo</li>\n  </ul>\n</div>', o:['La ul','El div#norte','El primer li','null'], a:0, e:'El h2 y la ul son hermanos dentro del div; el siguiente elemento al h2 es la ul.' },
  { m:'a4', q:'Con el mismo HTML, ¿qué vale h2.parentElement.id?', code:'<div id="norte">\n  <h2>Galicia</h2>\n  <ul class="lista">...</ul>\n</div>', o:['"norte"','"lista"','"Galicia"','""'], a:0, e:'El padre del h2 es el div con id="norte".' },
  { m:'a4', q:'¿Qué muestra este código con la lista A Coruña, Lugo, Ourense, Pontevedra?', code:'ul.lastElementChild.previousElementSibling.textContent', o:['Ourense','Pontevedra','Lugo','A Coruña'], a:0, e:'lastElementChild es Pontevedra; su hermano anterior es Ourense.' },
  { m:'a4', q:'¿Qué hace salida.replaceChildren("Has elegido ", negrita)?', o:['Sustituye todo el contenido de salida por ese texto y ese nodo','Añade el texto al final','Sustituye solo el primer hijo','Borra la salida'], a:0, e:'replaceChildren vacía el elemento y pone los nodos o textos que le pasas.' },
  { m:'a4', q:'En el ejercicio 5-03, ¿por qué se crean nodos strong con textContent en vez de usar innerHTML?', o:['Para evitar inyecciones de HTML y mantener el texto seguro','Porque innerHTML no existe','Porque strong no se puede escribir en HTML','Porque es más corto'], a:0, e:'Así nunca se interpreta como HTML un texto que venga de la página o del usuario.' },
  { m:'a4', q:'¿Por qué puede fallar this.nextSibling.nextSibling si hay saltos de línea entre los campos?', o:['Porque nextSibling devolvería nodos de texto con el salto de línea en vez del campo','Porque nextSibling no existe en los input','Porque this no funciona en eventos','No falla nunca'], a:0, e:'Es el ejemplo del tema del Enter: el HTML del formulario se escribe sin saltos de línea por este motivo. Con nextElementSibling no pasa.' },
  { m:'a4', q:'¿Qué propiedad devuelve el último nodo hijo, sea del tipo que sea?', o:['lastChild','lastElementChild','children.last','endChild'], a:0, e:'lastChild puede ser un texto; lastElementChild solo un elemento.' },

  // ===== 5. Gestión de eventos =====
  { m:'a5', q:'¿Qué es un evento?', o:['Algo que ocurre (una acción del usuario o del navegador) a lo que JavaScript puede reaccionar','Una función que se ejecuta cada segundo','Un tipo de nodo del DOM','Un error de JavaScript'], a:0, e:'Clic, tecla, carga de la página (load)… Sin eventos prácticamente no hay scripts interactivos.' },
  { m:'a5', q:'¿Cuáles son los 4 modelos de registro de eventos?', o:['En línea, tradicional, avanzado W3C y Microsoft','Captura, burbujeo, W3C y destino','Ratón, teclado, formulario e interfaz','DOM 0, DOM 1, DOM 2 y DOM 3'], a:0, e:'Ojo: captura, burbujeo y W3C son los 3 modelos de DISPARO, no de registro.' },
  { m:'a5', q:'¿Qué modelo de registro es este?', code:'<a href="pagina.html" onclick="alertar()">Pulsa aquí</a>', o:['En línea','Tradicional','Avanzado W3C','Microsoft'], a:0, e:'El evento es un atributo más de la etiqueta HTML.' },
  { m:'a5', q:'¿Por qué no se recomienda el modelo en línea?', o:['Porque mezcla el JavaScript con el HTML y lo que se busca es separarlos','Porque no funciona en ningún navegador','Porque solo admite el evento click','Porque es más lento'], a:0, e:'Se busca separar estructura (HTML) y programación (JS).' },
  { m:'a5', q:'¿Qué modelo de registro es este?', code:'document.getElementById("mienlace").onclick = alertar;', o:['Tradicional','En línea','Avanzado W3C','Microsoft'], a:0, e:'El evento se asigna como propiedad del objeto, fuera del HTML.' },
  { m:'a5', q:'¿Qué error tiene este código?', code:'boton.onclick = alertar();', o:['Ejecuta alertar al momento y asigna lo que devuelve; debe ir sin paréntesis','Ninguno, está bien','Falta el tercer parámetro','onclick debe ir en mayúsculas'], a:0, e:'Con paréntesis se llama a la función. Hay que pasar la referencia: boton.onclick = alertar;' },
  { m:'a5', q:'En el modelo tradicional, ¿cómo se elimina el evento?', o:['elemento.onclick = null;','elemento.removeEventListener()','elemento.detachEvent()','delete elemento'], a:0, e:'Basta con asignar null a la propiedad del evento.' },
  { m:'a5', q:'¿Qué método asigna un evento en el modelo W3C?', o:['addEventListener','attachEvent','onEvent','setEvent'], a:0, e:'addEventListener(tipo, función, captura). Para quitarlo: removeEventListener.' },
  { m:'a5', q:'¿Qué métodos usa el modelo de Microsoft?', o:['attachEvent y detachEvent','addEventListener y removeEventListener','onclick y onload','bind y unbind'], a:0, e:'Era el modelo del Internet Explorer antiguo; el nombre del evento empieza por "on": attachEvent("onclick", f).' },
  { m:'a5', q:'¿En el modelo de Microsoft se puede hacer que un evento se dispare en la fase de captura?', o:['No: en ese modelo los eventos siempre burbujean','Sí, con true como tercer parámetro','Sí, con attachCapture','Solo en los formularios'], a:0, e:'Es la autoevaluación del tema: en el modelo de Microsoft no hay forma de captura. Además no se puede usar this.' },
  { m:'a5', q:'En el modelo de captura de eventos, ¿en qué orden se disparan?', o:['De fuera hacia dentro: primero el elemento exterior','De dentro hacia fuera: primero el interior','Todos a la vez','Al azar'], a:0, e:'Captura: del ancestro hacia el elemento interior.' },
  { m:'a5', q:'En el modelo de burbujeo, ¿en qué orden se disparan?', o:['De dentro hacia fuera: primero el elemento interior','De fuera hacia dentro','Solo se dispara en el exterior','Solo se dispara en el interior'], a:0, e:'Como una burbuja que sube: del elemento pulsado hacia sus ancestros.' },
  { m:'a5', q:'¿Cómo funciona el modelo W3C de disparo?', o:['Primero hace la fase de captura y, al terminar, la de burbujeo','Solo burbujeo','Solo captura','Elige uno al azar'], a:0, e:'Integra los dos y con el tercer parámetro de addEventListener eliges en qué fase quieres que salte tu función.' },
  { m:'a5', q:'¿Qué significa el true en addEventListener("click", f, true)?', o:['Que la función se ejecuta en la fase de captura','Que se ejecuta en la fase de burbujeo','Que solo se ejecuta una vez','Que cancela el evento'], a:0, e:'true = captura; false (o nada) = burbujeo.' },
  { m:'a5', q:'Si no pones el tercer parámetro de addEventListener, ¿en qué fase se ejecuta?', o:['En la de burbujeo (false por defecto)','En la de captura','En las dos','En ninguna'], a:0, e:'El valor por defecto es false.' },
  { m:'a5', q:'divB está dentro de divA. ¿Qué se muestra al hacer clic en divB?', code:'divA.addEventListener("click", () => console.log("A"));\ndivB.addEventListener("click", () => console.log("B"));', o:['B y luego A','A y luego B','Solo B','Solo A'], a:0, e:'Ambos están en burbujeo: primero el interior (B) y luego sube al exterior (A).' },
  { m:'a5', q:'divB está dentro de divA. ¿Qué se muestra al hacer clic en divB?', code:'divA.addEventListener("click", () => console.log("A"), true);\ndivB.addEventListener("click", () => console.log("B"));', o:['A y luego B','B y luego A','Solo A','Solo B'], a:0, e:'El de divA está en captura, que va antes y de fuera hacia dentro.' },
  { m:'a5', q:'En los modelos tradicional y W3C, ¿a qué hace referencia this dentro de la función del evento?', o:['Al elemento donde se programó el evento','Siempre a window','Al documento','A la función'], a:0, e:'this es el elemento que tiene el manejador (como e.currentTarget). En el modelo de Microsoft no se puede usar.' },
  { m:'a5', q:'¿Qué es la delegación de eventos?', o:['Poner un único listener en el padre que atiende a los hijos gracias al burbujeo','Poner un listener en cada hijo','Pasar el evento a otro documento','Cancelar los eventos de los hijos'], a:0, e:'Es la técnica del ejercicio 5-04 (lista de tareas).' },
  { m:'a5', q:'¿Qué ventaja tiene la delegación de eventos?', o:['Funciona también con los elementos que se crean después, sin añadir listeners nuevos','Hace que los eventos no burbujeen','Permite usar attachEvent','Evita usar funciones'], a:0, e:'Las tareas nuevas de la lista funcionan solas porque el listener está en la ul, que siempre existe.' },
  { m:'a5', q:'¿Qué diferencia hay entre DOMContentLoaded y load?', o:['DOMContentLoaded salta cuando el árbol HTML está listo; load cuando además se han cargado imágenes y demás recursos','Son el mismo evento','load salta antes','DOMContentLoaded solo existe en IE'], a:0, e:'Para manipular el DOM basta DOMContentLoaded, que llega antes.' },
  { m:'a5', q:'¿Qué evento se dispara cuando se ha terminado de cargar todo el contenido, incluidas imágenes y frames?', o:['load','unload','resize','focus'], a:0, e:'load se dispara automáticamente aunque el usuario no haga nada.' },
  { m:'a5', q:'¿Qué notifican los eventos de mutación?', o:['Cualquier cambio en la estructura del documento','Los movimientos del ratón','Los cambios de tamaño de la ventana','Los errores de carga'], a:0, e:'Es una de las categorías de eventos: ratón, teclado, frame, formulario, interfaz y mutación.' },
  { m:'a5', q:'¿Por qué se prefieren focusin y focusout a focus y blur?', o:['Porque son las versiones modernas y sí burbujean','Porque son más antiguos','Porque funcionan solo con el ratón','Porque cancelan el foco'], a:0, e:'focus y blur no burbujean; focusin y focusout sí, lo que permite delegarlos.' },
  { m:'a5', q:'¿Qué evento se dispara al redimensionar la ventana?', o:['resize','scroll','load','change'], a:0, e:'resize: al cambiar el tamaño. scroll: al desplazarse por el documento.' },
  { m:'a5', q:'¿Por qué este código no consigue quitar el evento?', code:'boton.addEventListener("click", () => alert("hola"));\nboton.removeEventListener("click", () => alert("hola"));', o:['Porque son dos funciones distintas; hay que guardar la función en una variable','Porque removeEventListener no existe','Porque falta el tercer parámetro','Sí lo quita'], a:0, e:'removeEventListener necesita la misma referencia de función que se usó al añadirlo.' },
  { m:'a5', q:'En la función cross-browser crearEvento, ¿qué intenta primero?', o:['addEventListener del W3C','attachEvent de Microsoft','El modelo en línea','El modelo tradicional'], a:0, e:'Primero el W3C; si falla, attachEvent; y si tampoco, elemento["on" + tipo] = funcion.' },
  { m:'a5', q:'¿Desde qué versión de Internet Explorer funciona addEventListener?', o:['Desde IE 9','Desde IE 6','Desde IE 8','Nunca funcionó en IE'], a:0, e:'IE 8 no lo tenía; IE 9 ya lo implementa.' },

  // ===== 6. Objeto Event, teclado y ratón =====
  { m:'a6', q:'En los navegadores W3C, ¿cómo se accede al objeto Event?', o:['Como parámetro de la función que gestiona el evento','Con window.event siempre','Con document.event','Con this.event'], a:0, e:'El navegador rellena automáticamente ese parámetro (miEvento, e, evt…). En el IE antiguo estaba en window.event.' },
  { m:'a6', q:'¿Qué muestra alert(miEvento.type) en un evento de clic?', o:['"click"','"mouse"','"onclick"','"event"'], a:0, e:'type es una cadena con el tipo del evento, sin el "on".' },
  { m:'a6', q:'¿Qué diferencia hay entre target y currentTarget?', o:['target es donde se originó el evento; currentTarget es el elemento que tiene el listener','Son iguales','target es el padre y currentTarget el hijo','currentTarget es el documento'], a:0, e:'Con delegación o burbujeo pueden ser distintos.' },
  { m:'a6', q:'El listener está en divA y haces clic en divB (hijo de divA). ¿Qué valen target y currentTarget?', o:['target = divB, currentTarget = divA','target = divA, currentTarget = divB','Los dos divA','Los dos divB'], a:0, e:'Es el ejemplo exacto de la tabla del tema.' },
  { m:'a6', q:'¿Qué valor tiene eventPhase en la fase de burbujeo?', o:['3','1','2','0'], a:0, e:'1 captura, 2 en el destino, 3 burbujeo.' },
  { m:'a6', q:'¿Qué hace e.preventDefault()?', o:['Cancela la acción que el navegador hace por defecto (seguir un enlace, enviar un formulario…)','Detiene la propagación del evento','Borra el elemento','Quita el listener'], a:0, e:'El evento sigue propagándose; solo se cancela la acción por defecto.' },
  { m:'a6', q:'¿Qué hace e.stopPropagation()?', o:['Evita que el evento siga propagándose (por ejemplo, que burbujee al padre)','Cancela la acción por defecto','Elimina el evento para siempre','Recarga la página'], a:0, e:'En el ejemplo del tema: un clic en divB no dispara también el evento de divA.' },
  { m:'a6', q:'Quieres que un enlace no navegue pero sí ejecute tu función. ¿Qué usas?', o:['e.preventDefault()','e.stopPropagation()','return true','e.target = null'], a:0, e:'preventDefault cancela la navegación del enlace.' },
  { m:'a6', q:'¿Qué valor de la propiedad button corresponde al botón derecho del ratón?', o:['2','0','1','3'], a:0, e:'0 izquierdo, 1 medio, 2 derecho.' },
  { m:'a6', q:'¿Qué coordenadas son relativas a la ventana del navegador?', o:['clientX y clientY','pageX y pageY','screenX y screenY','offsetX y offsetY'], a:0, e:'clientX/Y ventana · pageX/Y documento · screenX/Y pantalla · offsetX/Y elemento destino.' },
  { m:'a6', q:'Según el tema, ¿qué coordenadas del ratón son las más utilizadas?', o:['pageX y pageY (relativas al documento)','screenX y screenY','layerX y layerY','clientX y clientY'], a:0, e:'pageX/Y tienen en cuenta el scroll del documento.' },
  { m:'a6', q:'¿Qué coordenadas son relativas al elemento destino del evento?', o:['offsetX y offsetY','pageX y pageY','screenX y screenY','clientX y clientY'], a:0, e:'offsetX/Y miden desde la esquina del elemento que recibe el evento.' },
  { m:'a6', q:'¿Qué indica ctrlKey en el objeto Event?', o:['true si la tecla Ctrl estaba pulsada en ese momento','El código de la tecla Ctrl','Cuántas veces se pulsó Ctrl','Siempre false'], a:0, e:'altKey, ctrlKey, metaKey y shiftKey son booleanos.' },
  { m:'a6', q:'En un evento mouseover, ¿qué indica relatedTarget?', o:['El nodo que acaba de abandonar el ratón (de dónde viene)','El nodo hacia el que va','El elemento con el listener','El documento'], a:0, e:'En mouseover: de dónde viene. En mouseout: hacia dónde va.' },
  { m:'a6', q:'¿En qué orden se generan los eventos al pulsar una tecla?', o:['keydown, keypress, keyup','keypress, keydown, keyup','keyup, keydown, keypress','keydown, keyup, keypress'], a:0, e:'Bajar la tecla, "escribirla" y soltarla.' },
  { m:'a6', q:'¿Qué evento se produce al presionar una tecla y mantenerla presionada?', o:['keydown','keyup','keypress','click'], a:0, e:'keydown se comporta igual en todos los navegadores.' },
  { m:'a6', q:'¿Qué código de tecla (keyCode) tiene Enter?', o:['13','32','27','9'], a:0, e:'Lo usa el ejemplo del tema: if (evt.keyCode == 13). (32 es espacio, 27 Escape, 9 tabulador.)' },
  { m:'a6', q:'En keydown y keyup, ¿qué vale charCode?', o:['No está definido','El carácter de la tecla','0 siempre','El código interno de la tecla'], a:0, e:'En keydown/keyup se usa keyCode. charCode solo tiene sentido en keypress.' },
  { m:'a6', q:'En keypress, ¿qué devuelve charCode al pulsar una tecla especial como Shift?', o:['0','El código del carácter','13','undefined siempre'], a:0, e:'charCode da 0 en las especiales y el código del carácter en las normales.' },
  { m:'a6', q:'Según el tema, para saber qué carácter se ha pulsado, ¿qué evento es el más cómodo?', o:['keypress','keydown','keyup','change'], a:0, e:'Es lo que dice el tema. Ojo: hoy keypress y charCode están obsoletos y se usa e.key en keydown.' },
  { m:'a6', q:'En código moderno, ¿qué propiedad da la tecla como texto ("Enter", "a", "Escape")?', o:['e.key','e.keyCode','e.charCode','e.which'], a:0, e:'keyCode, charCode y which son antiguos; e.key es la forma actual.' },
  { m:'a6', q:'¿En qué orden se disparan los eventos de un clic de ratón?', o:['mousedown, mouseup, click','click, mousedown, mouseup','mouseup, mousedown, click','mousedown, click, mouseup'], a:0, e:'Primero se presiona, luego se suelta y por último se considera clic.' },
  { m:'a6', q:'Pulsas el botón sobre el elemento A y lo sueltas sobre el B. ¿Qué eventos se detectan?', o:['mousedown en A y mouseup en B, pero no click','click en A y en B','Solo click en B','mousedown, mouseup y click en A'], a:0, e:'El click necesita que se presione y se suelte sobre el mismo elemento.' },
  { m:'a6', q:'¿Qué consejo da el tema sobre click y dblclick?', o:['No registrar los dos a la vez sobre el mismo elemento','Usar siempre dblclick','Registrar siempre los dos','dblclick sustituye a click'], a:0, e:'Un doble clic también genera clics, así que se complican.' },
  { m:'a6', q:'¿Por qué hay que tener cuidado con mousemove?', o:['Se dispara con cada píxel que se mueve el ratón y puede ralentizar el sistema','Solo funciona en IE','No se puede quitar','Bloquea el teclado'], a:0, e:'Úsalo solo cuando haga falta y desactívalo al terminar.' },
  { m:'a6', q:'Tienes mouseover en divA, y divB y divC están dentro. ¿Por qué se sigue disparando al entrar en divB?', o:['Por el burbujeo: el evento de divB sube hasta divA','Porque mouseover no burbujea','Porque divB copia los eventos de divA','Es un error del navegador'], a:0, e:'Aunque divB no tenga listener, el evento burbujea hasta su padre divA.' },
  { m:'a6', q:'¿Qué propiedad propone el W3C para saber qué botón del ratón se ha pulsado?', o:['button','which','key','mouseKey'], a:0, e:'which es antigua (de Netscape); button es la del W3C. Mejor en mousedown o mouseup.' },
  { m:'a6', q:'¿Qué hace este código?', code:'function mostrarCoordenadas(elEvento) {\n  document.getElementById("coordenadas").value =\n    elEvento.clientX + " : " + elEvento.clientY;\n}\ndocument.addEventListener("mousemove", mostrarCoordenadas, false);', o:['Muestra en un campo las coordenadas del ratón cada vez que se mueve','Muestra dónde se hizo clic','Mueve el campo con el ratón','Da error porque falta el parámetro'], a:0, e:'Es el ejemplo del tema: en cada mousemove escribe "x : y" en el input.' },
  { m:'a6', q:'¿Qué hace este código del tema?', code:'function cambiar(evt) {\n  if (evt.keyCode == 13)\n    if (this.nextSibling.nextSibling.type == "text")\n      this.nextSibling.nextSibling.focus();\n}', o:['Al pulsar Enter en un campo, pasa el foco al siguiente campo de texto','Envía el formulario al pulsar Enter','Borra el campo al pulsar Enter','Cambia el tipo del campo'], a:0, e:'this es el input; nextSibling es el label siguiente y nextSibling.nextSibling el siguiente input.' },

  // ===== 7. Cross-browser =====
  { m:'a7', q:'¿Qué es una aplicación cross-browser?', o:['Una que se ve y funciona igual en cualquier navegador','Una que solo funciona en Chrome','Una que cruza datos entre navegadores','Un navegador que abre varias pestañas'], a:0, e:'También se llaman multi-cliente.' },
  { m:'a7', q:'¿Dónde empezó la historia del cross-browser?', o:['En la "guerra de navegadores" de finales de los 90 entre Netscape e Internet Explorer','En la creación de HTML5','Con la llegada de los móviles','Con Google Chrome'], a:0, e:'Cada empresa añadía funciones por su cuenta, sin coordinación.' },
  { m:'a7', q:'¿Qué lenguajes de scripting enfrentaba la guerra de navegadores?', o:['JavaScript (Netscape) y JScript (Microsoft)','Java y C#','PHP y ASP','Python y Ruby'], a:0, e:'JScript era la implementación de Microsoft para Internet Explorer.' },
  { m:'a7', q:'¿A qué tecnologías se aplican las soluciones cross-browser?', o:['A JavaScript, CSS y también HTML','Solo a JavaScript','Solo a CSS','Solo a imágenes'], a:0, e:'El objetivo es que las diferencias entre navegadores no las note el usuario.' },
  { m:'a7', q:'¿Cómo se comprueba si el navegador soporta addEventListener?', o:['if (typeof elemento.addEventListener !== "undefined")','if (navigator.addEventListener == true)','if (window.W3C)','if (elemento.isSupported())'], a:0, e:'Se detecta la característica: si existe, se usa; si no, se prueba otra opción.' },
  { m:'a7', q:'Llamas a una función crearEvento simple 5000 veces en un bucle. ¿Qué problema hay?', o:['Comprueba 5000 veces el mismo if del navegador: es una pérdida de tiempo','No hay ningún problema','Solo se crea un evento','El navegador se queda sin memoria siempre'], a:0, e:'Lo ideal es decidir una sola vez qué función usar.' },
  { m:'a7', q:'¿Qué consigue el }(); al final de esta declaración?', code:'var crearEvento = function() {\n  function w3c_crearEvento(el, ev, f) { el.addEventListener(ev, f, false); }\n  function ie_crearEvento(el, ev, f) { /* attachEvent */ }\n  if (typeof window.addEventListener !== "undefined") return w3c_crearEvento;\n  else if (typeof window.attachEvent !== "undefined") return ie_crearEvento;\n}();', o:['Ejecuta la función al momento, así la comprobación del navegador se hace una sola vez','Nada, es un error','Hace que la función no se pueda llamar','Borra la función al terminar'], a:0, e:'crearEvento recibe la función adecuada (W3C o IE). El tema lo llama la "parte condicional de compilación".' },
  { m:'a7', q:'¿Qué problema tiene attachEvent que se soluciona con call()?', o:['Dentro de la función no se puede usar this; call(elemento) fija this','No acepta el evento click','No burbujea','No se puede quitar el evento'], a:0, e:'mifuncion.call(elemento): el primer parámetro de call será el this de la función.' },
  { m:'a7', q:'¿Qué devuelve el método toString() de una función?', o:['Su código fuente como texto','Su nombre','El número de parámetros','true'], a:0, e:'En JavaScript las funciones son objetos con métodos como toString(), call() y apply().' },
  { m:'a7', q:'¿Qué objetos de JavaScript tienen los métodos call() y apply()?', o:['Las funciones (objeto Function)','Los arrays','Los nodos de texto','Los eventos'], a:0, e:'Cualquier función es un objeto con esos métodos.' },
  { m:'a7', q:'En el ejemplo del tema, ¿qué usa Internet Explorer antiguo en lugar de classList?', o:['className','classIE','styleClass','attributes.class'], a:0, e:'IE antiguo no tenía classList, así que se manipulaba la cadena className.' },
  { m:'a7', q:'¿Qué detecta este código?', code:'if (navigator.appName.indexOf("Explorer") != -1)', o:['Si el navegador es Internet Explorer','Si hay conexión a Internet','Si existe addEventListener','Si la página ha cargado'], a:0, e:'navigator.appName da el nombre del navegador. Detectar características suele ser mejor que detectar navegadores.' },
  { m:'a7', q:'¿Cuál es la mejor forma de saber si una propiedad o método funciona en todos los navegadores?', o:['Consultar tablas de compatibilidad entre navegadores','Probar solo en tu navegador','Preguntar al servidor','Usar siempre isSupported()'], a:0, e:'El tema recomienda tablas de compatibilidad (también para móviles).' },

  // ===== Ejercicios de clase =====
  { m:'pr', q:'Ejercicio 5-01: ¿por qué todo el código va dentro de document.addEventListener("DOMContentLoaded", …)?', o:['Para asegurar que el árbol HTML está cargado antes de buscar los elementos','Para que los botones se pulsen solos','Porque así el CSS carga antes','Porque addEventListener solo funciona ahí'], a:0, e:'El script está en el head: sin DOMContentLoaded, getElementById("cambiarTextos") devolvería null.' },
  { m:'pr', q:'Ejercicio 5-01: ¿qué párrafo cambia parrafos[1]?', code:'const parrafos = document.getElementsByTagName("p");\nif (parrafos[1]) {\n  parrafos[1].textContent = "Segundo párrafo cambiado";\n}', o:['El segundo párrafo (parrafo2)','El primero','El tercero','Ninguno'], a:0, e:'Los índices empiezan en 0, así que [1] es el segundo p de la página.' },
  { m:'pr', q:'Ejercicio 5-01: al empezar, ¿qué párrafo es document.getElementsByClassName("miClase")[0]?', o:['El tercer párrafo, que es el único con class="miClase"','El primer párrafo','El segundo párrafo','Ninguno'], a:0, e:'Al principio solo parrafo3 tiene la clase miClase.' },
  { m:'pr', q:'Ejercicio 5-01: pulsas primero "Añadir clase roja" y después "Cambiar texto". ¿Qué pasa con porClase[0]?', o:['Ahora es el primer párrafo, porque la colección es viva y ya tiene la clase','Sigue siendo el tercer párrafo','Da error','Está vacía'], a:0, e:'getElementsByClassName devuelve una colección viva: tras añadir miClase a p1 y p2, el primero de la colección es p1. Por eso p1 acabaría con "Tercer párrafo cambiado".' },
  { m:'pr', q:'Ejercicio 5-01: ¿qué hace el botón "Alternar resaltado"?', code:'document.querySelectorAll("#main p").forEach((parrafo) => {\n  parrafo.classList.toggle("resaltado");\n});', o:['Pone o quita la clase resaltado a cada párrafo de #main','Solo resalta el primer párrafo','Borra los párrafos','Cambia el texto de los párrafos'], a:0, e:'querySelectorAll + forEach recorre todos y toggle alterna la clase.' },
  { m:'pr', q:'Ejercicio 5-01: después de "Quitar todas las clases", ¿qué le pasa al tercer párrafo?', o:['Pierde también miClase, aunque la tenía desde el principio en el HTML','Mantiene miClase porque venía del HTML','Se borra','Vuelve al texto original'], a:0, e:'remove("miClase", "resaltado") se aplica a todos los p de #main, sin importar de dónde venga la clase.' },
  { m:'pr', q:'Ejercicio 5-01: después de cambiarTextos(), ¿qué atributo HTML tiene el primer párrafo?', code:'p1.dataset.estado = "modificado";', o:['data-estado="modificado"','estado="modificado"','data="modificado"','class="modificado"'], a:0, e:'dataset escribe en el atributo data-estado.' },
  { m:'pr', q:'Ejercicio 5-02: ¿qué hace crearParrafo(true)?', code:'if (alPrincipio) {\n  contenedor.prepend(parrafo);\n} else {\n  contenedor.append(parrafo);\n}', o:['Inserta el párrafo al principio del div','Inserta el párrafo al final del div','Borra el primer párrafo','Sustituye el primer párrafo'], a:0, e:'alPrincipio = true → prepend.' },
  { m:'pr', q:'Ejercicio 5-02: ¿para qué sirve esta línea?', code:'const contenido = areaTexto.value.trim();\nif (!contenido) return;', o:['Para no crear párrafos vacíos o solo con espacios','Para borrar el textarea','Para que el párrafo salga en negrita','Para contar las letras'], a:0, e:'trim quita los espacios de los extremos; si queda vacío, la función termina.' },
  { m:'pr', q:'Ejercicio 5-02: ¿por qué se registra así el botón?', code:'document.getElementById("crearParrafoFinal")\n  .addEventListener("click", () => crearParrafo(false));', o:['Porque hay que pasar una función; crearParrafo(false) sin flecha se ejecutaría al momento','Porque las flechas son obligatorias en addEventListener','Para que se ejecute dos veces','No hay motivo, es igual'], a:0, e:'La función flecha envuelve la llamada con su parámetro y se ejecutará solo al hacer clic.' },
  { m:'pr', q:'Ejercicio 5-02: ¿qué hace el botón "Sustituir primero"?', code:'const primerElemento = contenedor.firstElementChild;\nif (!primerElemento) return;\nconst parrafoVacio = document.createElement("p");\nparrafoVacio.textContent = "Elemento sustituido (Vacío)";\nprimerElemento.replaceWith(parrafoVacio);', o:['Cambia el primer elemento del div por un párrafo nuevo en la misma posición','Añade un párrafo al principio','Borra todos los elementos','Vacía el texto del primer párrafo'], a:0, e:'replaceWith; su equivalente clásico es contenedor.replaceChild(parrafoVacio, primerElemento).' },
  { m:'pr', q:'Ejercicio 5-02: ¿por qué se usa firstElementChild y no firstChild?', o:['Porque firstChild podría devolver un nodo de texto y no el párrafo o la imagen','Porque firstChild no existe','Porque firstElementChild borra el nodo','Es lo mismo'], a:0, e:'Las versiones Element ignoran los textos vacíos y saltos de línea.' },
  { m:'pr', q:'Ejercicio 5-03: al hacer clic en el h2 "Galicia", ¿qué número de provincias se muestra?', o:['4','2','6','1'], a:0, e:'ul.children.length cuenta los li de Galicia: A Coruña, Lugo, Ourense y Pontevedra.' },
  { m:'pr', q:'Ejercicio 5-03: haces clic en "Lugo". ¿Qué se muestra como anterior, siguiente y zona?', o:['Anterior: A Coruña · Siguiente: Ourense · Zona: norte','Anterior: Ourense · Siguiente: A Coruña · Zona: norte','Anterior: A Coruña · Siguiente: Ourense · Zona: Galicia','Anterior: ninguna · Siguiente: Ourense · Zona: sur'], a:0, e:'previousElementSibling, nextElementSibling y closest("div[id]").id, que es "norte".' },
  { m:'pr', q:'Ejercicio 5-03: haces clic en "Santa Cruz de Tenerife". ¿Qué se muestra como anterior?', o:['Ninguna (es la primera)','Las Palmas','Pontevedra','null'], a:0, e:'Es el primer li de su lista: previousElementSibling es null y ?? pone el texto por defecto.' },
  { m:'pr', q:'Ejercicio 5-03: en recorrerComunidad, ¿qué es e.currentTarget?', o:['El h2 que tiene el listener y se ha pulsado','La ul','El div#texto','El documento'], a:0, e:'Cada h2 tiene su propio listener, así que currentTarget es el h2 pulsado.' },
  { m:'pr', q:'Ejercicio 5-04: ¿cuántos listeners de clic gestionan los botones ✓ y ✕ de todas las tareas?', o:['Uno solo, en la ul#listaTareas','Uno por cada botón','Dos por cada tarea','Ninguno'], a:0, e:'Es delegación de eventos: un único listener en el padre estático.' },
  { m:'pr', q:'Ejercicio 5-04: ¿para qué sirve e.target.closest("button[data-accion]")?', o:['Para encontrar el botón pulsado aunque el clic caiga en algo de su interior','Para crear un botón','Para cerrar la lista','Para borrar el botón'], a:0, e:'Si el clic no está en un botón con data-accion, devuelve null y se sale con return.' },
  { m:'pr', q:'Ejercicio 5-04: ¿qué pasa al pulsar ✓ en una tarea?', code:'if (boton.dataset.accion === "completar") {\n  itemLi.classList.toggle("completada");\n}', o:['La tarea se tacha o se destacha (clase completada)','La tarea se borra','Se crea una tarea nueva','No pasa nada'], a:0, e:'El CSS .completada span pone el texto tachado y gris; toggle alterna.' },
  { m:'pr', q:'Ejercicio 5-04: añades una tarea nueva. ¿Funcionan sus botones?', o:['Sí, sin añadir listeners nuevos, porque el clic burbujea hasta la ul','No, habría que añadir un listener a cada botón nuevo','Solo el botón ✕','Solo si se recarga la página'], a:0, e:'Es la gran ventaja de la delegación.' },
  { m:'pr', q:'Ejercicio 5-04: ¿qué atributo HTML genera esta línea?', code:'btnEliminar.dataset.accion = "eliminar";', o:['data-accion="eliminar"','accion="eliminar"','class="eliminar"','id="eliminar"'], a:0, e:'Luego se lee con boton.dataset.accion para saber qué hacer.' }
];

/* ---------- TARJETAS ---------- */
JS5.TARJETAS = [
  { m:'a1', f:'¿Qué es el DOM?', b:'Una API estándar del W3C que representa el documento HTML/XML como un árbol de objetos (nodos) que JavaScript puede leer y modificar.' },
  { m:'a1', f:'Las 3 partes del DOM', b:'DOM Core (cualquier documento) · DOM XML · DOM HTML (acceder, modificar, añadir y borrar elementos HTML).' },
  { m:'a1', f:'Niveles del DOM', b:'Nivel 0 sin estándar (Netscape 3/IE3) · Nivel 1 sin eventos · Nivel 2 añade estilos y eventos · Nivel 3 pensado para XHTML.' },
  { m:'a1', f:'5 tipos de nodo principales y su nodeType', b:'Element 1 · Attr 2 · Text 3 · Comment 8 · Document 9 (hay 12 tipos en total).' },
  { m:'a2', f:'getElementById vs getElementsBy…', b:'Id → un elemento (o null). TagName, Name, ClassName → colección (HTMLCollection) con [0], [1]…' },
  { m:'a2', f:'querySelector vs querySelectorAll', b:'El primero que cumple el selector CSS / NodeList estática con todos, recorrible con forEach.' },
  { m:'a2', f:'Colección viva vs estática', b:'Viva (getElementsBy…): se actualiza sola al cambiar el DOM. Estática (querySelectorAll): foto del momento.' },
  { m:'a2', f:'getAttribute · setAttribute · removeAttribute', b:'Leer un atributo · crearlo o cambiarlo (nombre, valor) · quitarlo.' },
  { m:'a2', f:'textContent vs innerHTML vs outerHTML', b:'Texto plano y seguro · interpreta HTML (contenido) · HTML incluida la propia etiqueta.' },
  { m:'a2', f:'classList: add, remove, toggle, contains', b:'Añadir · quitar · alternar (pone o quita) · comprobar (true/false). Respetan las demás clases.' },
  { m:'a2', f:'dataset', b:'Lee/escribe atributos data-*: data-estado → dataset.estado; data-fecha-alta → dataset.fechaAlta.' },
  { m:'a3', f:'createElement + insertar', b:'createElement crea en memoria. Insertar: appendChild/append (final), prepend (inicio), insertBefore(nuevo, ref), before/after (hermanos).' },
  { m:'a3', f:'replaceChild vs replaceWith', b:'padre.replaceChild(NUEVO, viejo) — clásico. viejo.replaceWith(nuevo) — moderno.' },
  { m:'a3', f:'removeChild vs remove', b:'padre.removeChild(hijo) — clásico. hijo.remove() — moderno. Con ?. evitas error si no existe.' },
  { m:'a3', f:'cloneNode(true) / cloneNode(false)', b:'Copia con hijos / solo el nodo. La copia no se inserta sola.' },
  { m:'a3', f:'DocumentFragment', b:'Contenedor en memoria para preparar muchos nodos e insertarlos en el DOM de una sola vez.' },
  { m:'a4', f:'childNodes vs children', b:'childNodes incluye textos y comentarios. children solo elementos (children.length = nº exacto de elementos).' },
  { m:'a4', f:'nextSibling vs nextElementSibling', b:'El siguiente nodo (puede ser el texto de un salto de línea) / el siguiente elemento (null al final).' },
  { m:'a4', f:'parentElement vs closest()', b:'Padre inmediato / sube por los ancestros (empezando en él) hasta el primero que cumple un selector CSS, o null.' },
  { m:'a5', f:'4 modelos de registro de eventos', b:'En línea (onclick="") · Tradicional (el.onclick = f) · W3C (addEventListener) · Microsoft (attachEvent).' },
  { m:'a5', f:'3 modelos de disparo', b:'Captura: de fuera a dentro · Burbujeo: de dentro a fuera · W3C: captura y luego burbujeo.' },
  { m:'a5', f:'addEventListener(tipo, f, true/false)', b:'true = fase de captura · false (por defecto) = fase de burbujeo. Se quita con removeEventListener y la misma función.' },
  { m:'a5', f:'Modelo de Microsoft', b:'attachEvent("onclick", f) / detachEvent. Siempre burbujeo, sin captura y sin this.' },
  { m:'a5', f:'Delegación de eventos', b:'Un listener en el padre; con e.target.closest(...) se sabe qué hijo se pulsó. Sirve para elementos creados después.' },
  { m:'a5', f:'DOMContentLoaded vs load', b:'Árbol HTML listo / todo cargado (imágenes, frames…).' },
  { m:'a6', f:'target vs currentTarget', b:'Donde se originó el evento / donde está el listener.' },
  { m:'a6', f:'preventDefault vs stopPropagation', b:'Cancela la acción por defecto (enlace, envío) / detiene la propagación (que no burbujee al padre).' },
  { m:'a6', f:'eventPhase', b:'1 captura · 2 en el destino · 3 burbujeo.' },
  { m:'a6', f:'Orden de eventos de teclado', b:'keydown → keypress → keyup. Enter = keyCode 13. Moderno: e.key.' },
  { m:'a6', f:'keyCode vs charCode', b:'keyCode: código interno de la tecla (keydown/keyup). charCode: carácter en keypress (0 en teclas especiales).' },
  { m:'a6', f:'Orden de eventos de un clic', b:'mousedown → mouseup → click. Si sueltas en otro elemento no hay click.' },
  { m:'a6', f:'Propiedad button', b:'0 izquierdo · 1 medio · 2 derecho (which es la antigua de Netscape).' },
  { m:'a6', f:'clientX · offsetX · pageX · screenX', b:'Ventana · elemento destino · documento (las más usadas) · pantalla.' },
  { m:'a7', f:'Cross-browser', b:'Que funcione igual en todos los navegadores. Nace de la guerra Netscape (JavaScript) vs IE (JScript).' },
  { m:'a7', f:'Detección de características', b:'if (typeof el.addEventListener !== "undefined") → W3C; si no, attachEvent; si no, el["on"+tipo].' },
  { m:'a7', f:'call(), apply() y toString()', b:'Métodos de las funciones. call(obj) fija el this (arregla attachEvent). toString() da el código fuente.' },
  { m:'pr', f:'Ejercicio 5-01', b:'DOMContentLoaded · getElementById, getElementsByTagName, getElementsByClassName, querySelector · textContent · dataset · classList add/toggle/remove.' },
  { m:'pr', f:'Ejercicio 5-02', b:'createElement · append/prepend · img.src y alt · firstElementChild?.remove() · replaceWith.' },
  { m:'pr', f:'Ejercicio 5-03', b:'e.currentTarget · parentElement · nextElementSibling · while con hijos · children.length · closest · replaceChildren.' },
  { m:'pr', f:'Ejercicio 5-04', b:'Lista de tareas: un listener en la ul · closest("button[data-accion]") · closest("li") · toggle("completada") · remove().' }
];

/* ---------- EJERCICIOS Y PREGUNTAS DE DESARROLLO ---------- */
JS5.DESARROLLOS = [
  { id:'e1', m:'pr', ra:'Ejercicio 5-01', codigo:true,
    q:'Acceso y modificación. Programa los 4 botones: "Cambiar textos" cambia el texto de los tres párrafos (usando getElementById, getElementsByTagName y getElementsByClassName) y pone data-estado="modificado" al primero; "Añadir clase roja" añade miClase a parrafo1 y parrafo2; "Alternar resaltado" pone y quita la clase resaltado a todos los párrafos de #main; "Quitar clases" les quita miClase y resaltado.',
    base:`<style>
  .miClase { color: #c0392b; font-weight: bold; }
  .resaltado { background: #fef9e7; border-left: 4px solid #f1c40f; padding-left: 8px; }
</style>
<div id="main">
  <p id="parrafo1" data-estado="inicial">Este es el primer párrafo</p>
  <p id="parrafo2" data-estado="inicial">Este es el segundo párrafo</p>
  <p id="parrafo3" class="miClase" data-estado="inicial">Este es el tercer párrafo</p>
</div>
<button type="button" id="cambiarTextos">Cambiar textos</button>
<button type="button" id="cambiarClases">Añadir clase roja</button>
<button type="button" id="alternarResaltado">Alternar resaltado</button>
<button type="button" id="quitarClases">Quitar clases</button>`,
    puntos:['Código dentro de DOMContentLoaded (o al final)','getElementById para el primer párrafo y textContent para cambiar el texto','dataset.estado = "modificado"','getElementsByTagName("p")[1] para el segundo','getElementsByClassName("miClase")[0] para el tercero','classList.add("miClase") en parrafo1 y parrafo2','querySelectorAll("#main p").forEach con classList.toggle("resaltado")','classList.remove("miClase", "resaltado")','addEventListener("click", …) en cada botón'],
    modelo:`document.addEventListener("DOMContentLoaded", () => {
  const cambiarTextos = () => {
    const p1 = document.getElementById("parrafo1");
    p1.textContent = "Primer párrafo cambiado";
    p1.dataset.estado = "modificado";

    const parrafos = document.getElementsByTagName("p");
    if (parrafos[1]) parrafos[1].textContent = "Segundo párrafo cambiado";

    const porClase = document.getElementsByClassName("miClase");
    if (porClase[0]) porClase[0].textContent = "Tercer párrafo cambiado";

    const principal = document.getElementById("main");
    const interno = principal.querySelector("#parrafo1");
    console.log(interno.textContent, interno.dataset.estado);
  };

  const cambiarClases = () => {
    document.getElementById("parrafo1").classList.add("miClase");
    document.getElementById("parrafo2").classList.add("miClase");
  };

  const alternarResaltado = () => {
    document.querySelectorAll("#main p").forEach((p) => p.classList.toggle("resaltado"));
  };

  const quitarClases = () => {
    document.querySelectorAll("#main p").forEach((p) => p.classList.remove("miClase", "resaltado"));
  };

  document.getElementById("cambiarTextos").addEventListener("click", cambiarTextos);
  document.getElementById("cambiarClases").addEventListener("click", cambiarClases);
  document.getElementById("alternarResaltado").addEventListener("click", alternarResaltado);
  document.getElementById("quitarClases").addEventListener("click", quitarClases);
});` },

  { id:'e2', m:'pr', ra:'Ejercicio 5-02', codigo:true,
    q:'Crear, sustituir y borrar. Con el texto del textarea crea un párrafo (clase miClase) al final o al principio de #div1, sin crear párrafos vacíos. El botón "Insertar imagen" crea una img con la URL del campo y un alt. Programa también "Borrar primero", "Borrar último" y "Sustituir primero" (por un párrafo "Elemento sustituido (Vacío)").',
    base:`<style>
  .miClase { color: #c0392b; margin: 4px 0; }
  #div1 { min-height: 28px; padding: 8px; border: 1px dashed #bdc3c7; margin-bottom: 10px; }
  #div1 img { max-width: 110px; display: block; margin: 8px 0; }
</style>
<div id="div1"></div>
<textarea id="texto" rows="2" cols="40" placeholder="Texto del nuevo párrafo"></textarea><br>
<button type="button" id="crearParrafoFinal">Añadir al final</button>
<button type="button" id="crearParrafoInicio">Añadir al inicio</button><br><br>
<input type="text" id="urlImagen" size="40" value="https://www.w3.org/html/logo/downloads/HTML5_Badge_128.png">
<button type="button" id="crearImagen">Insertar imagen</button><br><br>
<button type="button" id="borrarPrimero">Borrar primero</button>
<button type="button" id="borrarUltimo">Borrar último</button>
<button type="button" id="sustituirPrimeroVacio">Sustituir primero</button>`,
    puntos:['Leer el textarea con value.trim() y salir si está vacío','createElement("p"), textContent y classList.add("miClase")','append para el final y prepend para el principio','Vaciar el textarea y devolverle el foco','createElement("img") con src y alt','firstElementChild?.remove() y lastElementChild?.remove()','replaceWith (o replaceChild(nuevo, viejo)) para sustituir','Pasar el parámetro con una función flecha: () => crearParrafo(true)'],
    modelo:`document.addEventListener("DOMContentLoaded", () => {
  const contenedor = document.getElementById("div1");
  const areaTexto = document.getElementById("texto");
  const inputUrl = document.getElementById("urlImagen");

  const crearParrafo = (alPrincipio = false) => {
    const contenido = areaTexto.value.trim();
    if (!contenido) return;
    const parrafo = document.createElement("p");
    parrafo.textContent = contenido;
    parrafo.classList.add("miClase");
    if (alPrincipio) contenedor.prepend(parrafo);
    else contenedor.append(parrafo);
    areaTexto.value = "";
    areaTexto.focus();
  };

  const crearImagen = () => {
    const ruta = inputUrl.value.trim();
    if (!ruta) return;
    const imagen = document.createElement("img");
    imagen.src = ruta;
    imagen.alt = "Imagen dinámica insertada en el DOM";
    contenedor.append(imagen);
  };

  const sustituirPrimero = () => {
    const primero = contenedor.firstElementChild;
    if (!primero) return;
    const vacio = document.createElement("p");
    vacio.textContent = "Elemento sustituido (Vacío)";
    primero.replaceWith(vacio);   // clásico: contenedor.replaceChild(vacio, primero)
  };

  document.getElementById("crearParrafoFinal").addEventListener("click", () => crearParrafo(false));
  document.getElementById("crearParrafoInicio").addEventListener("click", () => crearParrafo(true));
  document.getElementById("crearImagen").addEventListener("click", crearImagen);
  document.getElementById("borrarPrimero").addEventListener("click", () => contenedor.firstElementChild?.remove());
  document.getElementById("borrarUltimo").addEventListener("click", () => contenedor.lastElementChild?.remove());
  document.getElementById("sustituirPrimeroVacio").addEventListener("click", sustituirPrimero);
});` },

  { id:'e3', m:'pr', ra:'Ejercicio 5-03', codigo:true,
    q:'Navegación por el árbol. Al pulsar un h2, muestra en #texto la comunidad, el id de su zona (su padre), el número de provincias y la lista de provincias (recórrelas con un while). Al pulsar un li, muestra la provincia, la zona (con closest), la provincia anterior y la siguiente ("Ninguna" si no hay).',
    base:`<style>
  h2 { cursor: pointer; color: #1a5276; margin-bottom: 4px; }
  li { cursor: pointer; }
  #texto { margin-top: 12px; padding: 8px; background: #f4f6f7; border-left: 4px solid #1a5276; }
</style>
<div id="norte">
  <h2>Galicia</h2>
  <ul class="lista">
    <li>A Coruña</li>
    <li>Lugo</li>
    <li>Ourense</li>
    <li>Pontevedra</li>
  </ul>
</div>
<div id="sur">
  <h2>Canarias</h2>
  <ul class="lista">
    <li>Santa Cruz de Tenerife</li>
    <li>Las Palmas</li>
  </ul>
</div>
<div id="texto">Pulsa sobre una comunidad o una provincia.</div>`,
    puntos:['querySelectorAll("h2") y querySelectorAll("li") con forEach y addEventListener','e.currentTarget para saber qué se ha pulsado','parentElement para la zona (id)','nextElementSibling para llegar de h2 a ul','Bucle while con firstElementChild y nextElementSibling hasta null','ul.children.length para contar','previousElementSibling / nextElementSibling con ?. y ??','closest("div[id]") para la zona del li','Mostrar el resultado sin innerHTML (textContent o replaceChildren con strong)'],
    modelo:`document.addEventListener("DOMContentLoaded", () => {
  const salida = document.getElementById("texto");

  const crearNegrita = (texto) => {
    const strong = document.createElement("strong");
    strong.textContent = texto;
    return strong;
  };

  const recorrerComunidad = (e) => {
    const h2 = e.currentTarget;
    const padre = h2.parentElement;
    const ul = h2.nextElementSibling;
    const provincias = [];
    let hijo = ul.firstElementChild;
    while (hijo !== null) {
      provincias.push(hijo.textContent);
      hijo = hijo.nextElementSibling;
    }
    salida.replaceChildren(
      "Has elegido ", crearNegrita(h2.textContent),
      ", situada en el ", crearNegrita(padre.id), ". ",
      "Número de provincias: ", crearNegrita(String(ul.children.length)),
      " (" + provincias.join(", ") + ")."
    );
  };

  const inspeccionarProvincia = (e) => {
    const li = e.currentTarget;
    const anterior = li.previousElementSibling?.textContent ?? "Ninguna (es la primera)";
    const siguiente = li.nextElementSibling?.textContent ?? "Ninguna (es la última)";
    const zona = li.closest("div[id]");
    salida.replaceChildren(
      "Provincia: ", crearNegrita(li.textContent),
      " | Zona: ", crearNegrita(zona.id),
      " | Anterior: ", crearNegrita(anterior),
      " | Siguiente: ", crearNegrita(siguiente)
    );
  };

  document.querySelectorAll("h2").forEach((h) => h.addEventListener("click", recorrerComunidad));
  document.querySelectorAll("li").forEach((li) => li.addEventListener("click", inspeccionarProvincia));
});` },

  { id:'e4', m:'pr', ra:'Ejercicio 5-04', codigo:true,
    q:'Delegación de eventos. El botón "Añadir tarea" crea un li con un span (el texto) y dos botones: ✓ (data-accion="completar") y ✕ (data-accion="eliminar"). Con UN SOLO listener en la ul: ✓ tacha o destacha la tarea (clase completada) y ✕ la elimina. Debe funcionar también con las tareas nuevas.',
    base:`<style>
  #listaTareas { list-style: none; padding: 0; max-width: 420px; }
  #listaTareas li { display: flex; justify-content: space-between; align-items: center;
    padding: 6px 10px; margin-bottom: 6px; border: 1px solid #d5d8dc; border-radius: 4px; }
  .completada span { text-decoration: line-through; color: #7f8c8d; }
</style>
<input type="text" id="nuevaTarea" placeholder="Nueva tarea...">
<button type="button" id="agregarTarea">Añadir tarea</button>
<ul id="listaTareas">
  <li>
    <span>Repasar selectores CSS en el DOM</span>
    <div>
      <button type="button" data-accion="completar">✓</button>
      <button type="button" data-accion="eliminar">✕</button>
    </div>
  </li>
</ul>`,
    puntos:['Función que crea el li con createElement (li, span, div, 2 botones)','span.textContent con el texto de la tarea','dataset.accion = "completar" / "eliminar" en los botones','append para montar el li y añadirlo a la lista','No añadir tareas vacías (trim) y vaciar el input','Un único addEventListener("click") en la ul','e.target.closest("button[data-accion]") y salir si es null','boton.closest("li") para la tarea','toggle("completada") o remove() según dataset.accion'],
    modelo:`document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("nuevaTarea");
  const lista = document.getElementById("listaTareas");

  const crearItemTarea = (texto) => {
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = texto;
    const grupo = document.createElement("div");

    const btnCompletar = document.createElement("button");
    btnCompletar.type = "button";
    btnCompletar.textContent = "✓";
    btnCompletar.dataset.accion = "completar";

    const btnEliminar = document.createElement("button");
    btnEliminar.type = "button";
    btnEliminar.textContent = "✕";
    btnEliminar.dataset.accion = "eliminar";
    btnEliminar.style.marginLeft = "4px";

    grupo.append(btnCompletar, btnEliminar);
    li.append(span, grupo);
    return li;
  };

  document.getElementById("agregarTarea").addEventListener("click", () => {
    const texto = input.value.trim();
    if (!texto) return;
    lista.append(crearItemTarea(texto));
    input.value = "";
    input.focus();
  });

  // Un único listener en el padre (delegación)
  lista.addEventListener("click", (e) => {
    const boton = e.target.closest("button[data-accion]");
    if (!boton) return;
    const itemLi = boton.closest("li");
    if (!itemLi) return;
    if (boton.dataset.accion === "completar") itemLi.classList.toggle("completada");
    else if (boton.dataset.accion === "eliminar") itemLi.remove();
  });
});` },

  { id:'e5', m:'a6', ra:'Práctica teclado', codigo:true,
    q:'Formulario con Enter. Al pulsar Enter en un campo de texto, el foco debe pasar al siguiente campo (sin enviar el formulario). En el último campo, Enter pone el foco en el botón Enviar. Usa un único listener en el formulario.',
    base:`<form id="formulario">
  <label for="nombre">Nombre:</label> <input type="text" id="nombre"><br><br>
  <label for="apellidos">Apellidos:</label> <input type="text" id="apellidos"><br><br>
  <label for="provincia">Provincia:</label> <input type="text" id="provincia"><br><br>
  <button type="submit" id="enviar">Enviar</button>
</form>`,
    puntos:['Listener de keydown en el formulario (delegación)','Comprobar la tecla: e.key === "Enter" (o keyCode 13)','Comprobar que el destino es un input de texto','e.preventDefault() para que no se envíe el formulario','Buscar el siguiente campo (lista de inputs e índice, o recorrer hermanos con nextElementSibling)','focus() en el siguiente campo o en el botón'],
    modelo:`document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formulario");
  const campos = form.querySelectorAll("input[type=text]");

  form.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;              // antes: e.keyCode == 13
    if (!e.target.matches("input[type=text]")) return;
    e.preventDefault();                         // que no se envíe

    const lista = Array.from(campos);
    const pos = lista.indexOf(e.target);
    if (pos < lista.length - 1) lista[pos + 1].focus();
    else document.getElementById("enviar").focus();
  });
});` },

  { id:'e6', m:'a6', ra:'Práctica ratón', codigo:true,
    q:'Coordenadas y botones. Al mover el ratón sobre la caja #zona, muestra en #info las coordenadas relativas a la caja (offsetX, offsetY) y a la ventana (clientX, clientY). Al pulsar un botón del ratón en la caja, muestra cuál ha sido (izquierdo, medio o derecho). Al salir de la caja, borra la información.',
    base:`<style>
  #zona { width: 260px; height: 160px; background: #eaf2fb; border: 2px solid #2457e6; }
  #info { margin-top: 10px; font-family: monospace; }
</style>
<div id="zona"></div>
<p id="info">Mueve el ratón por la caja</p>`,
    puntos:['addEventListener("mousemove") en la caja','Leer e.offsetX / e.offsetY y e.clientX / e.clientY','addEventListener("mousedown") y la propiedad e.button','0 izquierdo, 1 medio, 2 derecho (con un array o un switch)','mouseout o mouseleave para borrar el texto','Escribir con textContent'],
    modelo:`document.addEventListener("DOMContentLoaded", () => {
  const zona = document.getElementById("zona");
  const info = document.getElementById("info");
  const botones = ["izquierdo", "medio", "derecho"];

  zona.addEventListener("mousemove", (e) => {
    info.textContent = "Caja: " + e.offsetX + ", " + e.offsetY +
      " | Ventana: " + e.clientX + ", " + e.clientY;
  });

  zona.addEventListener("mousedown", (e) => {
    info.textContent = "Has pulsado el botón " + botones[e.button];
  });

  zona.addEventListener("mouseout", () => {
    info.textContent = "Mueve el ratón por la caja";
  });
});` },

  { id:'e7', m:'a5', ra:'Práctica eventos', codigo:true,
    q:'Burbujeo y acciones por defecto. #divA contiene a #divB. Añade un clic a cada uno que escriba su nombre en #registro, para comprobar el orden del burbujeo. Si la casilla "Parar en B" está marcada, el clic en B no debe llegar a A. Además, el enlace no debe navegar: solo escribe "Enlace cancelado".',
    base:`<style>
  #divA { padding: 24px; background: #fde7c4; }
  #divB { padding: 24px; background: #c9e8d4; }
</style>
<div id="divA">divA
  <div id="divB">divB (pulsa aquí)</div>
</div>
<label><input type="checkbox" id="parar"> Parar en B (stopPropagation)</label><br>
<a href="https://example.com" id="enlace">Enlace que no navega</a>
<p id="registro"></p>`,
    puntos:['addEventListener("click") en divA y en divB','Añadir texto al registro (textContent +=)','Comprobar el orden: primero B y luego A (burbujeo)','Si la casilla está marcada (checked), e.stopPropagation() en B','En el enlace, e.preventDefault() para que no navegue','Explicar que con true como tercer parámetro en A, A iría primero (captura)'],
    modelo:`document.addEventListener("DOMContentLoaded", () => {
  const registro = document.getElementById("registro");
  const anotar = (texto) => { registro.textContent += texto + " → "; };

  document.getElementById("divA").addEventListener("click", () => anotar("A"));

  document.getElementById("divB").addEventListener("click", (e) => {
    anotar("B");
    if (document.getElementById("parar").checked) {
      e.stopPropagation();          // el clic ya no sube a divA
    }
  });

  document.getElementById("enlace").addEventListener("click", (e) => {
    e.preventDefault();             // no se sigue el enlace
    anotar("Enlace cancelado");
  });
});
// Sin la casilla: "B → A →" (burbujeo).
// Con addEventListener("click", f, true) en divA saldría "A → B →" (captura).` },

  { id:'t1', m:'a5', ra:'Teoría',
    q:'Explica los modelos de registro de eventos y los modelos de disparo (captura, burbujeo y W3C), con un ejemplo de cada uno.',
    puntos:['Qué es un evento y por qué hace falta','En línea: atributo onclick en el HTML; no recomendado porque mezcla HTML y JS','Tradicional: elemento.onclick = funcion; se quita con null','W3C: addEventListener / removeEventListener; permite elegir fase; this es el elemento','Microsoft: attachEvent("onclick") / detachEvent; solo burbujeo y sin this','Captura: de fuera hacia dentro','Burbujeo: de dentro hacia fuera','W3C: captura y después burbujeo; tercer parámetro true/false','preventDefault y stopPropagation'],
    modelo:'Un evento es algo que ocurre en la página, por una acción del usuario (un clic, una tecla) o del navegador (la carga del documento), y que JavaScript puede detectar para reaccionar. Hay cuatro modelos de registro. En el modelo en línea el evento es un atributo de la etiqueta, por ejemplo <a onclick="alertar()">; no se recomienda porque mezcla JavaScript con HTML. En el modelo tradicional el evento se asigna como propiedad del objeto: document.getElementById("mienlace").onclick = alertar; y se elimina asignando null. El modelo avanzado del W3C, que es el estándar, usa addEventListener("click", alertar, false) y removeEventListener, permite elegir la fase y this hace referencia al elemento. El modelo de Microsoft usaba attachEvent("onclick", alertar) y detachEvent; los eventos siempre burbujean y no se puede usar this. En cuanto al disparo, cuando hay elementos anidados, en el modelo de captura el evento se dispara de fuera hacia dentro, y en el de burbujeo de dentro hacia fuera. El modelo W3C hace primero la captura y después el burbujeo, y el tercer parámetro de addEventListener indica la fase: true captura, false burbujeo. Además, preventDefault() cancela la acción por defecto y stopPropagation() detiene la propagación.' },

  { id:'t2', m:'a1', ra:'Teoría',
    q:'Explica qué es el DOM, cómo se organiza el árbol de nodos y qué métodos se usan para acceder a los elementos y modificarlos.',
    puntos:['API estándar del W3C para HTML y XML','Partes: DOM Core, DOM XML y DOM HTML','El navegador convierte el documento en un árbol; la raíz es document','Tipos de nodo principales: Document, Element, Attr, Text, Comment','Relaciones padre, hijos y hermanos','Esperar a que el árbol esté cargado (DOMContentLoaded)','getElementById, getElementsByTagName/Name/ClassName (colecciones), querySelector/All','Modificar: textContent/innerHTML, setAttribute, classList, dataset','Crear y borrar: createElement, append, replaceWith/replaceChild, remove/removeChild'],
    modelo:'El DOM (Document Object Model) es una interfaz estándar, definida por el W3C, que representa un documento HTML o XML como un conjunto de objetos. Se divide en DOM Core, DOM XML y DOM HTML, que define cómo acceder, modificar, añadir o borrar elementos HTML. Al cargar una página, el navegador la transforma en un árbol de nodos cuya raíz es document. Cada etiqueta es un nodo Element, cada texto un nodo Text, cada atributo un nodo Attr y cada comentario un nodo Comment; entre ellos hay relaciones de padre, hijos y hermanos. Para trabajar con el árbol este debe estar cargado, por eso el código se pone dentro de DOMContentLoaded. Para acceder a los elementos se usa getElementById, que devuelve un único elemento; getElementsByTagName, getElementsByName y getElementsByClassName, que devuelven colecciones a las que se accede por índice; y querySelector y querySelectorAll, que usan selectores CSS. Para modificar se usan textContent o innerHTML para el contenido, getAttribute, setAttribute y removeAttribute para los atributos, classList para las clases y dataset para los atributos data-*. También se pueden crear nodos con createElement e insertarlos con append, prepend o insertBefore, sustituirlos con replaceWith o replaceChild y eliminarlos con remove o removeChild.' }
];
