/* =========================================================
   QUESTUDIA · app.js
   Toda la lógica de la app. Los datos (preguntas, teoría…)
   están en temario-interfaces.js, que se carga antes.

   Índice:
     1. Utilidades
     2. Estado guardado (progreso) y guardado en la nube
     3. Niveles, XP y misiones
     4. Navegación (rutas con #)
     5. Pantalla: Panel
     6. Pantalla: Capítulo (teoría, test, tarjetas)
     7. Motor de tests (práctica y simulacro)
     8. Pantalla: Tarjetas
     9. Pantalla: Desarrollo
    10. Arranque
   ========================================================= */
'use strict';

/* ---------- 0. ASIGNATURA ELEGIDA ----------
   Hay dos asignaturas. Los datos de Interfaces se cargan en variables
   globales (MODULOS, PREGUNTAS…); si eliges JavaScript, se cambian por
   los de JS5. Cambiar de asignatura guarda la elección y recarga la página.
   Cada asignatura tiene su propio progreso. */
const ASIGNATURAS = [
  { id: 'diw', corto: 'Interfaces' },
  { id: 'js5', corto: 'JavaScript T5' }
];
const CLAVE_ASIG = 'questudia-asignatura';
let asigElegida = 'diw';
try { asigElegida = localStorage.getItem(CLAVE_ASIG) || 'diw'; } catch (e) { /* nada */ }
if (asigElegida === 'js5' && typeof JS5 !== 'undefined') {
  ({ ASIGNATURA, MODULOS, TEORIA, PREGUNTAS, TARJETAS, DESARROLLOS, TEMARIO } = JS5);
}
document.title = 'Questudia · ' + ASIGNATURA.nombre;

function cambiarAsignatura(id) {
  if (id === ASIGNATURA.id) return;
  try { localStorage.setItem(CLAVE_ASIG, id); } catch (e) { /* nada */ }
  location.hash = 'panel';
  location.reload();
}

/* ---------- 1. UTILIDADES ---------- */
const app = document.getElementById('app');

// Escapa texto para meterlo en HTML sin que se interprete (las preguntas llevan "<nav>", etc.)
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Devuelve una copia de la lista desordenada (algoritmo de Fisher-Yates)
function barajar(lista) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const hoy = () => new Date().toLocaleDateString('sv');      // "2026-12-12"
const modulo = id => MODULOS.find(m => m.id === id);
const LETRAS = ['A', 'B', 'C', 'D'];

// Cada pregunta y tarjeta recibe un id fijo según su posición (p0, p1… / t0, t1…)
PREGUNTAS.forEach((p, i) => { p.id = 'p' + i; });
TARJETAS.forEach((t, i) => { t.id = 't' + i; });
const preguntaPorId = id => PREGUNTAS.find(p => p.id === id);

// Aviso pequeño abajo de la pantalla
let toastTimer;
function aviso(texto, tipo = '') {
  const el = document.getElementById('toast');
  el.textContent = texto;
  el.className = 'toast ' + tipo;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 2600);
}

/* ---------- 2. ESTADO GUARDADO ----------
   E guarda todo el progreso:
     xp      → experiencia total
     preg    → por pregunta: { ok: aciertos, ko: fallos, ultima: true/false, ganada: ya dio XP }
     tarj    → por tarjeta:  { sabida, vistas }
     desa    → por desarrollo: { texto, checks: [..], hecha }
     dias    → por fecha: { preg, tarj, desa, hechas: [misiones cumplidas] }
     sims    → historial de simulacros
     sim     → simulacro en curso (para no perderlo si recargas)
     ts      → fecha de la última modificación (para sincronizar móvil y PC) */
const CLAVE = 'questudia-' + ASIGNATURA.id + '-v1';   // Interfaces sigue siendo 'questudia-diw-v1'
const VACIO = () => ({ xp: 0, preg: {}, tarj: {}, desa: {}, dias: {}, sims: [], sim: null, leido: {}, ts: 0 });

function cargarLocal() {
  try {
    const texto = localStorage.getItem(CLAVE);
    if (texto) return Object.assign(VACIO(), JSON.parse(texto));
  } catch (e) { /* sin localStorage: empezamos de cero */ }
  return VACIO();
}

let E = cargarLocal();

function guardar() {
  E.ts = Date.now();
  try { localStorage.setItem(CLAVE, JSON.stringify(E)); } catch (e) { /* nada */ }
  nube.programar();
}

/* Guardado en la nube (solo cuando la app está publicada en Claude).
   Así el progreso es el mismo en el móvil y en el ordenador.
   Si no hay nube, la app funciona igual con el guardado local. */
const nube = {
  db: null, ruta: null, lista: false, escribiendo: false, pendiente: false, timer: null,

  async iniciar() {
    if (!window.claude || !window.claude.use) return;
    try {
      const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
      if (!db || !user) return;
      const id = await user.id();
      this.db = db;
      this.ruta = 'data/users/' + id + '/' + ASIGNATURA.id;   // documento privado de cada persona y asignatura
      const snap = await Promise.race([
        db.doc(this.ruta).get(),
        new Promise((_, no) => setTimeout(() => no(new Error('tiempo')), 10000))
      ]);
      if (snap.metadata && snap.metadata.fromCache) return;   // dato viejo: mejor no tocar nada
      this.lista = true;
      const remoto = snap.exists ? snap.data().estado : null;
      if (remoto && remoto.ts > E.ts) {
        E = Object.assign(VACIO(), JSON.parse(JSON.stringify(remoto)));
        try { localStorage.setItem(CLAVE, JSON.stringify(E)); } catch (e) { /* nada */ }
        pintar();
        aviso('Progreso sincronizado ☁');
      } else if (E.ts > 0 && (!remoto || E.ts > remoto.ts)) {
        this.programar();
      }
    } catch (e) { /* sin nube: seguimos en local */ }
  },

  // Espera 2 s sin cambios antes de subir, y nunca dos escrituras a la vez
  programar() {
    if (!this.lista) return;
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.subir(), 2000);
  },
  async subir() {
    if (this.escribiendo) { this.pendiente = true; return; }
    this.escribiendo = true;
    try { await this.db.doc(this.ruta).set({ estado: JSON.parse(JSON.stringify(E)) }); }
    catch (e) { /* se reintentará en el próximo cambio */ }
    this.escribiendo = false;
    if (this.pendiente) { this.pendiente = false; this.subir(); }
  }
};

/* ---------- 3. NIVELES, XP Y MISIONES ---------- */
const NIVELES = [[0, 'Novato'], [100, 'Aprendiz'], [250, 'Estudiante'], [500, 'Avanzado'], [800, 'Experto'], [1200, 'Maestro'], [1700, 'Leyenda']];

function nivel(xp) {
  let i = 0;
  while (i + 1 < NIVELES.length && xp >= NIVELES[i + 1][0]) i++;
  const [min, nombre] = NIVELES[i];
  const sig = NIVELES[i + 1];
  return { n: i + 1, nombre, min, sig: sig ? sig[0] : null, pct: sig ? (xp - min) / (sig[0] - min) * 100 : 100 };
}

function sumarXP(cantidad) {
  if (cantidad <= 0) return;
  const antes = nivel(E.xp).n;
  E.xp += cantidad;
  const ahora = nivel(E.xp);
  if (ahora.n > antes) setTimeout(() => aviso('¡Subes de nivel! Ahora eres ' + ahora.nombre, 'xp'), 400);
  pintarChip();
}

const MISIONES = [
  { id: 'preg', texto: 'Responde 20 preguntas', meta: 20 },
  { id: 'tarj', texto: 'Repasa 10 tarjetas', meta: 10 },
  { id: 'desa', texto: 'Escribe 1 respuesta de desarrollo', meta: 1 }
];

function diaDeHoy() {
  const f = hoy();
  if (!E.dias[f]) E.dias[f] = { preg: 0, tarj: 0, desa: 0, hechas: [] };
  return E.dias[f];
}

// Suma actividad del día y da +20 XP la primera vez que se cumple cada misión
function contar(tipo, n = 1) {
  const d = diaDeHoy();
  d[tipo] += n;
  const m = MISIONES.find(x => x.id === tipo);
  if (d[tipo] >= m.meta && !d.hechas.includes(tipo)) {
    d.hechas.push(tipo);
    sumarXP(20);
    setTimeout(() => aviso('Misión cumplida: ' + m.texto + ' · +20 XP', 'xp'), 900);
  }
}

// % de preguntas de un módulo acertadas alguna vez
function progresoModulo(id) {
  const lista = PREGUNTAS.filter(p => p.m === id);
  const bien = lista.filter(p => E.preg[p.id] && E.preg[p.id].ok > 0).length;
  return Math.round(bien / lista.length * 100);
}
const fallosPendientes = () => PREGUNTAS.filter(p => E.preg[p.id] && E.preg[p.id].ultima === false);

function pintarChip() {
  const nv = nivel(E.xp);
  document.getElementById('chipNivel').innerHTML = `<span>${esc(nv.nombre)} · ${E.xp} XP</span><b>Nv ${nv.n}</b>`;
}

/* ---------- 4. NAVEGACIÓN ----------
   La dirección después de # dice qué pantalla ver:
   #panel, #simulacro, #tarjetas, #desarrollo, #fallos, #m-c1 (capítulo), #d-d1 (desarrollo) */
let pestana = 'teoria';   // pestaña abierta dentro de un capítulo
let pestanaSiguiente = null;   // pestaña con la que abrir el próximo capítulo (si se pide)

function pintar() {
  const r = location.hash.slice(1) || 'panel';
  const seccion = r.startsWith('m-') ? 'panel' : r.startsWith('d-') ? 'desarrollo' : r.startsWith('t-') ? 'temario' : r;
  document.querySelectorAll('[data-v]').forEach(a => {
    if (a.dataset.v === seccion) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  pintarChip();

  if (r.startsWith('m-') && modulo(r.slice(2))) vistaModulo(r.slice(2));
  else if (r.startsWith('d-') && DESARROLLOS.find(d => d.id === r.slice(2))) vistaDesarrollo(r.slice(2));
  else if (r.startsWith('t-') && TEMARIO[r.slice(2)]) vistaLectura(r.slice(2));
  else if (r === 'temario') vistaTemario();
  else if (r === 'simulacro') vistaSimulacro();
  else if (r === 'tarjetas') vistaTarjetas(null);
  else if (r === 'desarrollo') vistaListaDesarrollo();
  else if (r === 'fallos') empezarTest('fallos', fallosPendientes().map(p => p.id));
  else vistaPanel();
}

window.addEventListener('hashchange', () => {
  T = null;                      // salir de un test de práctica lo descarta
  pestana = pestanaSiguiente || 'teoria';
  pestanaSiguiente = null;
  pintar();
  if (irASeccion) {             // venimos del buscador del temario: bajar hasta esa sección
    document.getElementById(irASeccion)?.scrollIntoView();
    irASeccion = null;
  } else window.scrollTo(0, 0);
});

/* ---------- 5. PANEL ---------- */
const ICO = {
  libro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5M9 7h6"/></svg>',
  reloj: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/></svg>',
  rayo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
  carta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/></svg>',
  lapiz: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16v4z"/></svg>'
};

function cuentaAtras() {
  if (!ASIGNATURA.examen) return 'Fecha <span>por confirmar</span>';
  const ms = new Date(ASIGNATURA.examen) - new Date();
  if (ms <= 0) return '¡Hoy es el examen!';
  const d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), m = Math.floor(ms % 36e5 / 6e4);
  return d > 0 ? `${d} <span>días</span> ${h} <span>h</span>` : `${h} <span>h</span> ${m} <span>min</span>`;
}

function vistaPanel() {
  const nv = nivel(E.xp);
  const d = diaDeHoy();
  const fallos = fallosPendientes().length;
  const vistas = Object.values(E.preg);
  const aciertos = vistas.reduce((s, x) => s + x.ok, 0), errores = vistas.reduce((s, x) => s + x.ko, 0);
  const precision = aciertos + errores ? Math.round(aciertos / (aciertos + errores) * 100) : 0;
  const dominadas = PREGUNTAS.filter(p => E.preg[p.id] && E.preg[p.id].ok > 0).length;
  const mejor = E.sims.length ? Math.max(...E.sims.map(s => s.nota)) : null;

  app.innerHTML = `
  <div class="asignaturas" role="group" aria-label="Asignatura">
    <span>Asignatura:</span>
    ${ASIGNATURAS.map(a => `<button data-asig="${a.id}" aria-pressed="${a.id === ASIGNATURA.id}">${esc(a.corto)}</button>`).join('')}
  </div>
  <section class="hero">
    <div class="saludo">
      <div>
        <h1>¡Hola, Juanjo!</h1>
        <p>${E.xp === 0 ? 'Empieza por un capítulo o lánzate al simulacro.' : 'Sigue así: cada pregunta nueva que aciertas suma 10 XP.'}</p>
      </div>
      <div class="nivel" title="Nivel">${nv.n}</div>
      <div class="xpbar">
        <div class="t"><span>${esc(nv.nombre)} · ${E.xp} XP</span><span>${nv.sig ? 'Siguiente nivel: ' + nv.sig + ' XP' : 'Nivel máximo'}</span></div>
        <div class="bar"><i style="width:${nv.pct}%"></i></div>
      </div>
    </div>
    <div class="examen">
      <small>Examen de ${esc(ASIGNATURA.nombre)} · ${esc(ASIGNATURA.fecha)}</small>
      <div class="cuenta" id="cuenta">${cuentaAtras()}</div>
      <p>${esc(ASIGNATURA.formato)}. ${esc(ASIGNATURA.reparto)}</p>
    </div>
  </section>

  <section class="sec">
    <h2>¿Qué hacemos?</h2>
    <div class="acciones">
      <a class="acc" href="#temario"><span class="ico">${ICO.libro}</span><b>Temario</b><span>${Object.keys(E.leido).length} de ${MODULOS.length} capítulos leídos</span></a>
      <a class="acc dest" href="#simulacro"><span class="ico">${ICO.reloj}</span><b>Simulacro de examen</b><span>${ASIGNATURA.simN} preguntas · ${ASIGNATURA.simMin} min</span></a>
      <a class="acc" href="#fallos"><span class="ico">${ICO.rayo}</span><b>Repasar fallos</b><span>${fallos ? fallos + ' preguntas por corregir' : 'No tienes fallos pendientes'}</span></a>
      <a class="acc" href="#tarjetas"><span class="ico">${ICO.carta}</span><b>Tarjetas</b><span>${TARJETAS.length} conceptos que se confunden</span></a>
      <a class="acc" href="#desarrollo"><span class="ico">${ICO.lapiz}</span><b>${esc(ASIGNATURA.desaTitulo)}</b><span>${DESARROLLOS.length} ${DESARROLLOS.some(d => d.codigo) ? 'ejercicios para programar y explicar' : 'preguntas para escribir'}</span></a>
    </div>
  </section>

  <section class="sec">
    <h2>Misiones de hoy <small>+20 XP cada una</small></h2>
    <div class="misiones">
      ${MISIONES.map(m => {
        const v = Math.min(d[m.id], m.meta);
        return `<div class="mision ${v >= m.meta ? 'hecha' : ''}">
          <div class="t">${esc(m.texto)}<em>${v} / ${m.meta}${v >= m.meta ? ' ✓' : ''}</em></div>
          <div class="bar"><i style="width:${v / m.meta * 100}%"></i></div></div>`;
      }).join('')}
    </div>
  </section>

  <section class="sec">
    <h2>Tus capítulos <small>${dominadas} de ${PREGUNTAS.length} preguntas dominadas</small></h2>
    <div class="modulos">
      ${MODULOS.map(m => {
        const pct = progresoModulo(m.id);
        return `<a class="mod ${m.id === 'pr' ? 'pr' : ''}" href="#m-${m.id}">
          <span class="num">${m.id === 'pr' ? '★' : m.n}</span>
          <b>${esc(m.titulo)}</b>
          <span>${esc(m.sub)}</span>
          <div><div class="bar"><i style="width:${pct}%"></i></div><span class="pct">${pct}% · prioridad ${esc(m.prioridad.toLowerCase())}</span></div>
        </a>`;
      }).join('')}
    </div>
  </section>

  <div class="pie">
    <span>Precisión: <b>${precision}%</b> (${aciertos} aciertos, ${errores} fallos)</span>
    <span>Simulacros: ${E.sims.length}${mejor !== null ? ' · mejor nota <b>' + mejor.toFixed(1) + '</b>' : ''}</span>
    <span>Fuente: ${esc(ASIGNATURA.fuente)}</span>
  </div>`;

  app.querySelectorAll('[data-asig]').forEach(b => b.onclick = () => cambiarAsignatura(b.dataset.asig));
}

// Actualiza la cuenta atrás cada 30 segundos si está a la vista
setInterval(() => { const c = document.getElementById('cuenta'); if (c) c.innerHTML = cuentaAtras(); }, 30000);

/* ---------- 6. CAPÍTULO ---------- */
function vistaModulo(id) {
  const m = modulo(id);
  const total = PREGUNTAS.filter(p => p.m === id).length;
  const sinDominar = PREGUNTAS.filter(p => p.m === id && !(E.preg[p.id] && E.preg[p.id].ok > 0)).length;

  let cuerpo = '';
  if (pestana === 'teoria') {
    cuerpo = `<div class="teoria">${TEORIA[id].map(b => `
      <article class="bloque">
        <h3>${esc(b.t)}</h3>
        <ul>${b.p.map(x => `<li>${x}</li>`).join('')}</ul>
        ${b.code ? `<pre><code>${esc(b.code)}</code></pre>` : ''}
      </article>`).join('')}</div>
      <div class="cta">
        <a class="btn" href="#t-${id}">${ICO.libro} Leer el temario completo</a>
        <button class="btn pri" data-pestana="test">Hacer el test</button>
      </div>`;
  } else if (pestana === 'test') {
    cuerpo = `<div class="vacio" style="text-align:left">
      <h3 style="color:var(--ink);margin-bottom:6px">Test del capítulo</h3>
      <p>Hay ${total} preguntas; te quedan ${sinDominar} por acertar. Ves la corrección y la explicación al momento.</p>
      <div class="cta">
        <button class="btn pri" id="t10">10 preguntas (primero las que no dominas)</button>
        <button class="btn" id="tTodas">Todas (${total})</button>
      </div></div>`;
  } else {
    cuerpo = '<div id="zonaTarjetas"></div>';
  }

  app.innerHTML = `
  <div class="vh">
    <a class="volver" href="#panel">← Panel</a>
    <div style="flex:1 1 260px"><h1>${m.id === 'pr' ? '' : 'Capítulo ' + m.n + ' · '}${esc(m.titulo)}</h1><p>${esc(m.sub)}</p></div>
  </div>
  <div class="tabs" role="tablist">
    ${[['teoria', 'Resumen'], ['test', 'Test'], ['tarjetas', 'Tarjetas']].map(([k, t]) =>
      `<button role="tab" aria-selected="${pestana === k}" data-pestana="${k}">${t}</button>`).join('')}
  </div>
  ${cuerpo}`;

  app.querySelectorAll('[data-pestana]').forEach(b => b.onclick = () => { pestana = b.dataset.pestana; vistaModulo(id); window.scrollTo(0, 0); });
  if (pestana === 'test') {
    const lista = PREGUNTAS.filter(p => p.m === id);
    document.getElementById('t10').onclick = () => {
      // primero las no dominadas, luego el resto, cada grupo desordenado
      const no = barajar(lista.filter(p => !(E.preg[p.id] && E.preg[p.id].ok > 0)));
      const si = barajar(lista.filter(p => E.preg[p.id] && E.preg[p.id].ok > 0));
      empezarTest('mod', [...no, ...si].slice(0, 10).map(p => p.id), id);
    };
    document.getElementById('tTodas').onclick = () => empezarTest('mod', barajar(lista).map(p => p.id), id);
  }
  if (pestana === 'tarjetas') vistaTarjetas(id, document.getElementById('zonaTarjetas'));
}

/* ---------- 7. MOTOR DE TESTS ----------
   T = test en curso:
     tipo   'mod' (capítulo), 'fallos' o 'sim' (simulacro)
     lista  ids de pregunta, orden de las opciones de cada una
     resp   respuesta elegida (índice ORIGINAL de la opción; la correcta es p.a)
     i      pregunta actual */
let T = null;

function empezarTest(tipo, ids, mod) {
  if (!ids.length) {
    app.innerHTML = `<div class="vh"><a class="volver" href="#panel">← Panel</a><h1>Repasar fallos</h1></div>
      <div class="vacio">No tienes fallos pendientes. Haz un test o un simulacro y aquí aparecerán las preguntas que falles.</div>`;
    return;
  }
  T = { tipo, mod, lista: ids, orden: {}, resp: {}, dudas: {}, i: 0, xp: 0 };
  ids.forEach(id => { T.orden[id] = barajar([0, 1, 2, 3]); });
  pintarPregunta();
}

// Guarda en el progreso si una pregunta se acertó o falló
function registrar(p, acierto) {
  const r = E.preg[p.id] || (E.preg[p.id] = { ok: 0, ko: 0, ultima: null, ganada: false });
  if (acierto) r.ok++; else r.ko++;
  r.ultima = acierto;
  let xp = 0;
  if (acierto && !r.ganada) { r.ganada = true; xp = 10; }   // XP solo la primera vez que la aciertas
  sumarXP(xp);
  contar('preg');
  return xp;
}

function pintarPregunta() {
  const p = preguntaPorId(T.lista[T.i]);
  const sim = T.tipo === 'sim';
  const elegida = T.resp[p.id];
  const contestada = elegida !== undefined;
  const corregir = !sim && contestada;          // en práctica se corrige al momento
  const n = T.lista.length;
  const hechas = Object.keys(T.resp).length;
  const titulo = sim ? 'Simulacro de examen' : T.tipo === 'fallos' ? 'Repasar fallos' : modulo(T.mod).titulo;

  const opciones = T.orden[p.id].map((orig, k) => {
    let clase = '';
    if (corregir) clase = orig === p.a ? 'bien' : orig === elegida ? 'mal' : '';
    else if (orig === elegida) clase = 'sel';
    return `<button class="op ${clase}" data-o="${orig}" ${corregir ? 'disabled' : ''}><span class="l">${LETRAS[k]}</span><span>${esc(p.o[orig])}</span></button>`;
  }).join('');

  const acerto = elegida === p.a;
  const explicacion = corregir ? `<div class="explica ${acerto ? 'bien' : 'mal'}">
      <b>${acerto ? '¡Correcto!' : 'Respuesta correcta: ' + esc(p.o[p.a])}</b>${esc(p.e)}</div>` : '';

  const ultima = T.i === n - 1;
  let botones;
  if (sim) {
    botones = `<button class="btn" id="ant" ${T.i === 0 ? 'disabled' : ''}>← Anterior</button>
      <div class="der">
        <button class="btn" id="duda">${T.dudas[p.id] ? '★ Marcada' : '☆ Marcar duda'}</button>
        ${ultima ? '' : '<button class="btn pri" id="sig">Siguiente →</button>'}
        <button class="btn ama" id="entregar">Entregar</button>
      </div>`;
  } else {
    botones = `<a class="btn" href="${T.tipo === 'mod' ? '#m-' + T.mod : '#panel'}">Salir</a>
      <div class="der">${corregir ? `<button class="btn pri" id="sig">${ultima ? 'Ver resultado' : 'Siguiente →'}</button>` : ''}</div>`;
  }

  app.innerHTML = `
  <div class="test">
    <div class="progreso">
      <span>${esc(titulo)} · ${T.i + 1}/${n}</span>
      <div class="bar"><i style="width:${(sim ? hechas : T.i + (corregir ? 1 : 0)) / n * 100}%"></i></div>
      ${sim ? '<span class="reloj" id="reloj"></span>' : ''}
    </div>
    <div class="pregunta">
      <span class="etq">${esc(modulo(p.m).titulo)}</span>
      <h2>${esc(p.q)}</h2>
      ${p.code ? `<pre><code>${esc(p.code)}</code></pre>` : ''}
      <div class="opciones">${opciones}</div>
      ${explicacion}
    </div>
    <div class="pasos">${botones}</div>
    ${sim ? `<div class="mapa">${T.lista.map((id, k) =>
      `<button data-ir="${k}" class="${T.resp[id] !== undefined ? 'resp' : ''} ${T.dudas[id] ? 'duda' : ''} ${k === T.i ? 'act' : ''}" aria-label="Pregunta ${k + 1}">${k + 1}</button>`).join('')}</div>` : ''}
    <p class="atajo">Atajos: teclas 1-4 o A-D para responder · Enter para seguir</p>
  </div>`;

  // Elegir opción
  app.querySelectorAll('.op').forEach(b => b.onclick = () => responder(Number(b.dataset.o)));
  const sig = document.getElementById('sig');
  if (sig) sig.onclick = siguiente;
  if (sim) {
    document.getElementById('ant').onclick = () => { T.i--; guardarSim(); pintarPregunta(); };
    document.getElementById('duda').onclick = () => { T.dudas[p.id] = !T.dudas[p.id]; guardarSim(); pintarPregunta(); };
    app.querySelectorAll('[data-ir]').forEach(b => b.onclick = () => { T.i = Number(b.dataset.ir); guardarSim(); pintarPregunta(); });
    const ent = document.getElementById('entregar');
    ent.onclick = () => {
      // Doble pulsación para confirmar (no se pueden usar ventanas de confirmación)
      if (ent.dataset.ok) return corregirSimulacro();
      const faltan = n - Object.keys(T.resp).length;
      ent.dataset.ok = '1';
      ent.textContent = faltan ? `Quedan ${faltan} sin responder. ¿Entregar?` : '¿Seguro? Pulsa otra vez';
    };
    actualizarReloj();
  }
}

function responder(orig) {
  const p = preguntaPorId(T.lista[T.i]);
  if (T.tipo === 'sim') {
    T.resp[p.id] = orig;
    guardarSim();
    pintarPregunta();
    return;
  }
  if (T.resp[p.id] !== undefined) return;     // ya corregida
  T.resp[p.id] = orig;
  T.xp += registrar(p, orig === p.a);
  guardar();
  pintarPregunta();
  document.getElementById('sig')?.focus();
}

function siguiente() {
  if (T.i < T.lista.length - 1) { T.i++; if (T.tipo === 'sim') guardarSim(); pintarPregunta(); window.scrollTo(0, 0); }
  else if (T.tipo !== 'sim') resultado();
}

// Teclado: 1-4 / A-D responden, Enter avanza
document.addEventListener('keydown', ev => {
  if (!T || ev.target.closest('textarea, input') || ev.ctrlKey || ev.metaKey || ev.altKey) return;
  const k = ev.key.toUpperCase();
  const pos = '1234'.includes(k) && k !== '' ? Number(k) - 1 : LETRAS.indexOf(k);
  if (pos >= 0 && pos < 4) {
    const p = preguntaPorId(T.lista[T.i]);
    if (T.tipo === 'sim' || T.resp[p.id] === undefined) { ev.preventDefault(); responder(T.orden[p.id][pos]); }
  } else if (ev.key === 'Enter' && document.getElementById('sig') && !ev.target.closest('button, a')) {
    ev.preventDefault(); siguiente();
  }
});

/* ----- Simulacro ----- */
const MIN_SIM = ASIGNATURA.simMin || 45;
const N_SIM = ASIGNATURA.simN || 30;
const POR_MOD = ASIGNATURA.simPorMod || 3;

function vistaSimulacro() {
  // Si hay uno a medias (por ejemplo, recargaste la página), se recupera
  if (E.sim && preguntaPorId(E.sim.lista[0])) {
    T = { tipo: 'sim', ...E.sim };
    if (Date.now() >= T.fin) return corregirSimulacro();
    return pintarPregunta();
  }
  const hist = E.sims.slice(-6).reverse();
  app.innerHTML = `
  <div class="vh"><a class="volver" href="#panel">← Panel</a>
    <div style="flex:1 1 260px"><h1>Simulacro de examen</h1><p>Como el día del examen: sin corrección hasta que entregues.</p></div></div>
  <div class="teoria">
    <article class="bloque"><h3>Cómo funciona</h3><ul>
      <li><b>${N_SIM} preguntas</b> al azar de todos los capítulos (al menos ${POR_MOD} de cada uno).</li>
      <li><b>${MIN_SIM} minutos</b>: ${esc(ASIGNATURA.simNota)}. Al acabar el tiempo se entrega solo.</li>
      <li>Puedes ir hacia atrás, cambiar respuestas y <b>marcar dudas</b> para revisarlas.</li>
      <li>Al final ves tu nota sobre 10, la nota si restaran los fallos y la corrección de cada pregunta.</li>
    </ul></article>
    <article class="bloque"><h3>Tus últimos simulacros</h3>
      ${hist.length ? `<ul>${hist.map(s => `<li>${esc(s.fecha)}: <b>${s.nota.toFixed(1)}</b> (${s.aciertos}/${s.total}) en ${Math.round(s.seg / 60)} min</li>`).join('')}</ul>`
        : '<p style="color:var(--muted);margin:0">Aún no has hecho ninguno. ¡El primero es el más útil para saber dónde estás!</p>'}
    </article>
  </div>
  <div class="cta"><button class="btn pri" id="empezar">Empezar simulacro</button></div>`;
  document.getElementById('empezar').onclick = empezarSimulacro;
}

function empezarSimulacro() {
  // Unas cuantas de cada capítulo y el resto al azar
  let elegidas = [];
  MODULOS.forEach(m => { elegidas.push(...barajar(PREGUNTAS.filter(p => p.m === m.id)).slice(0, POR_MOD)); });
  const resto = barajar(PREGUNTAS.filter(p => !elegidas.includes(p)));
  elegidas = barajar([...elegidas, ...resto.slice(0, N_SIM - elegidas.length)]);
  const ids = elegidas.map(p => p.id);
  T = { tipo: 'sim', lista: ids, orden: {}, resp: {}, dudas: {}, i: 0, inicio: Date.now(), fin: Date.now() + MIN_SIM * 60000 };
  ids.forEach(id => { T.orden[id] = barajar([0, 1, 2, 3]); });
  guardarSim();
  pintarPregunta();
}

function guardarSim() {
  const { tipo, ...resto } = T;
  E.sim = resto;
  guardar();
}

// Reloj del simulacro: se comprueba cada segundo
function actualizarReloj() {
  const el = document.getElementById('reloj');
  if (!el || !T || T.tipo !== 'sim') return;
  const s = Math.max(0, Math.round((T.fin - Date.now()) / 1000));
  el.textContent = '⏱ ' + String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  el.classList.toggle('poco', s < 300);
  if (s === 0) corregirSimulacro();
}
setInterval(actualizarReloj, 1000);

function corregirSimulacro() {
  let xp = 0, aciertos = 0, fallos = 0;
  T.lista.forEach(id => {
    const p = preguntaPorId(id), r = T.resp[id];
    if (r === undefined) return;               // en blanco: no cuenta como fallo
    if (r === p.a) aciertos++; else fallos++;
    xp += registrar(p, r === p.a);
  });
  const total = T.lista.length;
  const seg = Math.min(Math.round((Date.now() - T.inicio) / 1000), MIN_SIM * 60);
  E.sims.push({ fecha: hoy(), aciertos, fallos, total, nota: aciertos / total * 10, seg });
  E.sim = null;
  T.xp = xp;
  T.corregido = true;
  guardar();
  resultado();
}

/* ----- Resultado de cualquier test ----- */
function resultado() {
  const total = T.lista.length;
  const bien = T.lista.filter(id => T.resp[id] === preguntaPorId(id).a).length;
  const mal = T.lista.filter(id => T.resp[id] !== undefined && T.resp[id] !== preguntaPorId(id).a).length;
  const nota = bien / total * 10;
  const conResta = Math.max(0, (bien - mal / 3) / total * 10);

  // Aciertos por capítulo
  const porMod = MODULOS.map(m => {
    const ids = T.lista.filter(id => preguntaPorId(id).m === m.id);
    return { m, n: ids.length, ok: ids.filter(id => T.resp[id] === preguntaPorId(id).a).length };
  }).filter(x => x.n);

  const lista = T.lista.map((id, k) => {
    const p = preguntaPorId(id), r = T.resp[id], ok = r === p.a;
    return `<div class="item ${ok ? 'ok' : ''}">
      <b>${k + 1}. ${esc(p.q)}</b>
      ${p.code ? `<pre><code>${esc(p.code)}</code></pre>` : ''}
      ${ok ? `<p class="buena">✓ ${esc(p.o[p.a])}</p>`
           : `<p class="tuya">${r === undefined ? 'Sin responder' : '✗ Tu respuesta: ' + esc(p.o[r])}</p><p class="buena">✓ ${esc(p.o[p.a])}</p>`}
      <p>${esc(p.e)}</p></div>`;
  });
  const soloFallos = T.lista.some(id => T.resp[id] !== preguntaPorId(id).a);

  app.innerHTML = `
  <div class="vh"><a class="volver" href="#panel">← Panel</a><h1>Resultado</h1></div>
  <div class="res">
    <div class="nota">
      <div class="n ${nota >= 5 ? 'ok' : 'ko'}">${nota.toFixed(1)}</div>
      <p>${bien} de ${total} correctas${T.tipo === 'sim' ? ` · si restaran los fallos (−1/3): <b>${conResta.toFixed(1)}</b>` : ''}</p>
      ${T.xp ? `<span class="xp">+${T.xp} XP</span>` : '<p>Sin XP nueva: solo suma la primera vez que aciertas cada pregunta.</p>'}
    </div>
    <div class="porMod"><h3>Por capítulo</h3>
      ${porMod.map(x => `<div class="fila"><span>${esc(x.m.titulo)}</span><div class="bar"><i style="width:${x.ok / x.n * 100}%"></i></div><em>${x.ok}/${x.n}</em></div>`).join('')}
    </div>
  </div>
  <div class="cta">
    ${soloFallos ? '<button class="btn pri" id="repFallos">Repasar mis fallos</button>' : ''}
    ${T.tipo === 'mod' ? `<a class="btn" href="#m-${T.mod}">Volver al capítulo</a>` : ''}
    ${T.tipo === 'sim' ? '<button class="btn" id="otro">Otro simulacro</button>' : ''}
  </div>
  <h2 style="margin-top:26px;font-size:1.2rem">Corrección</h2>
  <div class="repaso">${lista.join('')}</div>`;

  document.getElementById('otro')?.addEventListener('click', empezarSimulacro);
  document.getElementById('repFallos')?.addEventListener('click', () => {
    if (location.hash === '#fallos') empezarTest('fallos', barajar(fallosPendientes()).map(p => p.id));
    else location.hash = 'fallos';
  });
  T = null;
  window.scrollTo(0, 0);
}

/* ---------- 8. TARJETAS ----------
   Primero se ven las que aún no te sabes. "¡La sabía!" la marca como sabida (+2 XP la primera vez). */
let D = null;   // mazo en curso: { filtro, lista, i, girada }

function vistaTarjetas(filtro, zona) {
  const dentro = !!zona;   // dentro de un capítulo o en la pantalla de Tarjetas
  zona = zona || app;
  const nuevas = barajar(TARJETAS.filter(t => (!filtro || t.m === filtro) && !(E.tarj[t.id] && E.tarj[t.id].sabida)));
  const sabidas = barajar(TARJETAS.filter(t => (!filtro || t.m === filtro) && E.tarj[t.id] && E.tarj[t.id].sabida));
  D = { filtro, lista: [...nuevas, ...sabidas], i: 0, girada: false, zona, dentro };
  pintarTarjeta();
}

function pintarTarjeta() {
  const { lista, i, girada, zona, dentro, filtro } = D;
  const t = lista[i];
  const sabidas = lista.filter(x => E.tarj[x.id] && E.tarj[x.id].sabida).length;

  const cabecera = dentro ? '' : `
    <div class="vh"><a class="volver" href="#panel">← Panel</a>
      <div style="flex:1 1 260px"><h1>Tarjetas de repaso</h1><p>Lee el concepto, piensa la respuesta y dale la vuelta.</p></div></div>
    <div class="filtro">
      <button aria-pressed="${!filtro}" data-f="">Todas</button>
      ${MODULOS.map(m => `<button aria-pressed="${filtro === m.id}" data-f="${m.id}">${m.id === 'pr' ? 'Prácticas' : 'Cap. ' + m.n}</button>`).join('')}
    </div>`;

  zona.innerHTML = `${cabecera}
  <div class="flash">
    <div class="progreso"><span>${i + 1}/${lista.length}</span><div class="bar"><i style="width:${sabidas / lista.length * 100}%"></i></div><span>${sabidas} sabidas</span></div>
    <div class="carta">
      <small>${esc(modulo(t.m).titulo)}</small>
      <div class="frente">${esc(t.f)}</div>
      ${girada ? `<div class="rev">${esc(t.b)}</div>` : ''}
    </div>
    <div class="pasos" style="justify-content:center">
      ${girada
        ? '<button class="btn" id="otraVez">↻ Repasar otra vez</button><button class="btn pri" id="sabia">✓ ¡La sabía!</button>'
        : '<button class="btn pri" id="girar">Ver respuesta</button>'}
    </div>
    <p class="atajo">Atajos: Espacio para girar · 1 repasar otra vez · 2 la sabía</p>
  </div>`;

  zona.querySelectorAll('[data-f]').forEach(b => b.onclick = () => vistaTarjetas(b.dataset.f || null));
  document.getElementById('girar')?.addEventListener('click', () => { D.girada = true; pintarTarjeta(); });
  document.getElementById('sabia')?.addEventListener('click', () => valorarTarjeta(true));
  document.getElementById('otraVez')?.addEventListener('click', () => valorarTarjeta(false));
}

function valorarTarjeta(sabia) {
  const t = D.lista[D.i];
  const r = E.tarj[t.id] || (E.tarj[t.id] = { sabida: false, vistas: 0 });
  r.vistas++;
  if (sabia && !r.sabida) sumarXP(2);
  r.sabida = sabia;
  if (!sabia) D.lista.push(t);           // la vuelves a ver al final del mazo
  contar('tarj');
  guardar();
  D.i = (D.i + 1) % D.lista.length;
  D.girada = false;
  pintarTarjeta();
}

document.addEventListener('keydown', ev => {
  if (!D || T || !document.querySelector('.carta') || ev.target.closest('textarea, input')) return;
  if (ev.key === ' ' && !D.girada) { ev.preventDefault(); D.girada = true; pintarTarjeta(); }
  else if (D.girada && ev.key === '1') valorarTarjeta(false);
  else if (D.girada && ev.key === '2') valorarTarjeta(true);
});

/* ---------- 9. DESARROLLO ---------- */
function vistaListaDesarrollo() {
  app.innerHTML = `
  <div class="vh"><a class="volver" href="#panel">← Panel</a>
    <div style="flex:1 1 260px"><h1>${DESARROLLOS.some(d => d.codigo) ? 'Ejercicios y desarrollo' : 'Preguntas de desarrollo'}</h1>
    <p>${esc(ASIGNATURA.desaIntro)}</p></div></div>
  <div class="dlista">
    ${DESARROLLOS.map(d => {
      const r = E.desa[d.id];
      const est = r && r.hecha ? `✓ ${r.checks.filter(Boolean).length}/${d.puntos.length} puntos` : r && r.texto ? 'Empezada' : 'Sin hacer';
      return `<a href="#d-${d.id}"><span class="ra">${esc(d.ra)}</span><span>${esc(d.q)}</span><span class="est ${r && r.hecha ? 'ok' : ''}">${est}</span></a>`;
    }).join('')}
  </div>`;
}

let cronoDesa = null;

function vistaDesarrollo(id) {
  const d = DESARROLLOS.find(x => x.id === id);
  const r = E.desa[id] || (E.desa[id] = { texto: '', checks: d.puntos.map(() => false), hecha: false, abierta: false });
  clearInterval(cronoDesa);

  app.innerHTML = `
  <div class="desa">
    <div class="vh"><a class="volver" href="#desarrollo">← Desarrollo</a></div>
    <div class="pregunta">
      <span class="etq">${esc(d.ra)} · ${esc(modulo(d.m).titulo)}</span>
      <h2>${esc(d.q)}</h2>
      ${d.base ? `<details class="base"><summary>Ver el HTML de partida</summary><pre><code>${esc(d.base)}</code></pre></details>` : ''}
    </div>
    <div style="margin-top:14px">
      <textarea id="texto" class="${d.codigo ? 'codigo' : ''}" spellcheck="${d.codigo ? 'false' : 'true'}"
        placeholder="${d.codigo ? 'Escribe aquí tu JavaScript (sin la etiqueta <script>)…' : 'Escribe aquí tu respuesta como si fuera el examen…'}" aria-label="Tu respuesta">${esc(r.texto)}</textarea>
      <div class="cont"><span id="palabras"></span>
        <span class="der">
          ${d.base ? '<button class="btn" id="probar" style="min-height:36px">▶ Probar mi código</button>' : ''}
          <button class="btn" id="crono" style="min-height:36px">⏱ Cronómetro ${d.codigo ? 15 : 7} min</button>
        </span></div>
      <div id="zonaPrueba"></div>
    </div>
    <div class="cta"><button class="btn pri" id="corregir">${r.abierta ? 'Ocultar corrección' : 'He terminado: ver corrección'}</button></div>
    <div id="correccion"></div>
  </div>`;

  const ta = document.getElementById('texto');
  const contarPalabras = () => {
    if (d.codigo) {
      const lineas = ta.value.trim() ? ta.value.trim().split('\n').length : 0;
      document.getElementById('palabras').textContent = lineas + ' líneas de código';
      return;
    }
    const n = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0;
    document.getElementById('palabras').textContent = n + ' palabras · objetivo: unas 120-180';
  };
  // En el textarea de código, el tabulador mete 2 espacios en vez de saltar al siguiente botón
  if (d.codigo) ta.addEventListener('keydown', ev => {
    if (ev.key !== 'Tab' || ev.shiftKey) return;
    ev.preventDefault();
    ta.setRangeText('  ', ta.selectionStart, ta.selectionEnd, 'end');
    ta.dispatchEvent(new Event('input'));
  });
  document.getElementById('probar')?.addEventListener('click', () => {
    r.texto = ta.value;
    guardar();
    probarCodigo(d.base, ta.value, document.getElementById('zonaPrueba'), 'Tu código');
  });
  contarPalabras();
  let t;
  ta.oninput = () => { contarPalabras(); clearTimeout(t); t = setTimeout(() => { r.texto = ta.value; guardar(); }, 600); };

  document.getElementById('crono').onclick = ev => {
    const b = ev.currentTarget;
    clearInterval(cronoDesa);
    const fin = Date.now() + (d.codigo ? 15 : 7) * 60000;
    const tic = () => {
      const s = Math.max(0, Math.round((fin - Date.now()) / 1000));
      b.textContent = s ? `⏱ ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : '⏱ ¡Tiempo!';
      if (!s || !document.body.contains(b)) clearInterval(cronoDesa);
    };
    tic();
    cronoDesa = setInterval(tic, 1000);
    ta.focus();
  };

  document.getElementById('corregir').onclick = () => {
    r.texto = ta.value;
    r.abierta = !r.abierta;
    guardar();
    vistaDesarrollo(id);
  };

  if (r.abierta) pintarCorreccion(d, r);
}

function pintarCorreccion(d, r) {
  const zona = document.getElementById('correccion');
  const marcados = r.checks.filter(Boolean).length;
  zona.innerHTML = `
  <div class="caja">
    <h3>¿Qué puntos clave has incluido? <small style="color:var(--muted)">${marcados}/${d.puntos.length}</small></h3>
    <div class="check">${d.puntos.map((p, k) =>
      `<label><input type="checkbox" data-k="${k}" ${r.checks[k] ? 'checked' : ''}><span>${esc(p)}</span></label>`).join('')}</div>
    <div class="cta">${r.hecha
      ? '<span style="color:var(--ok);font-weight:700">✓ Guardada como hecha</span>'
      : '<button class="btn pri" id="hecha">Guardar autoevaluación (+30 XP)</button>'}</div>
  </div>
  <div class="caja">
    <h3>${d.codigo ? 'Solución' : 'Respuesta modelo'}</h3>
    ${d.codigo
      ? `<pre><code>${esc(d.modelo)}</code></pre>${d.base ? '<div class="cta"><button class="btn" id="probarSol">▶ Probar la solución</button></div><div id="zonaSol"></div>' : ''}`
      : `<p style="margin:0">${esc(d.modelo)}</p>`}
  </div>`;
  document.getElementById('probarSol')?.addEventListener('click', () =>
    probarCodigo(d.base, d.modelo, document.getElementById('zonaSol'), 'La solución'));

  zona.querySelectorAll('input[type=checkbox]').forEach(c => c.onchange = () => {
    r.checks[Number(c.dataset.k)] = c.checked;
    guardar();
    zona.querySelector('h3 small').textContent = r.checks.filter(Boolean).length + '/' + d.puntos.length;
  });
  document.getElementById('hecha')?.addEventListener('click', () => {
    if (!r.hecha) { r.hecha = true; sumarXP(30); contar('desa'); aviso('+30 XP · respuesta de desarrollo guardada', 'xp'); }
    guardar();
    pintarCorreccion(d, r);
  });
}

/* Ejecuta un ejercicio de código: mete el HTML de partida y el JavaScript
   en un iframe aislado (sandbox), para ver si funciona sin tocar la app.
   Los errores y los console.log se muestran dentro de la propia prueba. */
function probarCodigo(base, codigo, zona, quien) {
  const antes = `<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8">
<style>body{font-family:system-ui,sans-serif;margin:12px;font-size:15px;color:#1a1f36}
.qs-salida{margin-top:14px;font:13px/1.45 monospace;white-space:pre-wrap;border-radius:6px;padding:6px 8px}
.qs-log{background:#eef2ff;color:#1e3a8a}.qs-err{background:#fde8e6;color:#b42318}</style>
<script>
(function(){
  function mostrar(texto, clase){
    var p = document.createElement('pre'); p.className = 'qs-salida ' + clase; p.textContent = texto;
    (document.body || document.documentElement).appendChild(p);
  }
  var log = console.log;
  console.log = function(){ log.apply(console, arguments);
    mostrar('console.log: ' + Array.prototype.map.call(arguments, function(x){ return typeof x === 'object' ? JSON.stringify(x) : String(x); }).join(' '), 'qs-log'); };
  window.addEventListener('error', function(e){
    var linea = e.lineno ? ' (línea ' + Math.max(1, e.lineno - window.QS_DESDE) + ' de tu código)' : '';
    mostrar('Error: ' + e.message + linea, 'qs-err');
  });
})();
<\/script></head><body>
${base}
<script>`;
  const desde = antes.split('\n').length;     // líneas antes de la primera línea de tu código
  const doc = antes.replace('window.QS_DESDE', String(desde)) + '\n' + codigo.replace(/<\/script/gi, '<\\/script') + '\n<\/script></body></html>';
  zona.innerHTML = `<div class="prueba">
    <div class="t"><span><b>${esc(quien)}</b> en marcha · usa esta mini página</span><button class="btn" data-cerrar>Cerrar</button></div>
    <iframe sandbox="allow-scripts allow-modals" title="Prueba del ejercicio"></iframe></div>`;
  zona.querySelector('iframe').srcdoc = doc;
  zona.querySelector('[data-cerrar]').onclick = () => { zona.innerHTML = ''; };
}

/* ---------- 9b. TEMARIO (para leer) ----------
   #temario  → índice de capítulos y buscador
   #t-c1     → leer un capítulo entero
   Marcar un capítulo como leído da +15 XP la primera vez. */
let irASeccion = null;     // id de la sección a la que bajar al abrir un capítulo

// Quita las etiquetas HTML para poder buscar en el texto
const soloTexto = html => html.replace(/<[^>]+>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const textoSeccion = s => s.t + ' ' + s.c.map(x => typeof x === 'string' ? soloTexto(x) : (x.code || x.ojo)).join(' ');
const minus = t => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');   // sin tildes

function vistaTemario() {
  const leidos = Object.keys(E.leido).length;
  app.innerHTML = `
  <div class="vh"><a class="volver" href="#panel">← Panel</a>
    <div style="flex:1 1 260px"><h1>Temario</h1><p>Todo lo que entra en el examen, explicado capítulo a capítulo. Llevas ${leidos} de ${MODULOS.length} leídos.</p></div></div>
  <input class="buscar" id="buscar" type="search" placeholder="Buscar en el temario: ${esc(ASIGNATURA.buscarEj)}" aria-label="Buscar en el temario">
  <div id="resultados"></div>
  <div class="modulos" id="indiceCap">
    ${MODULOS.map(m => `
      <a class="mod ${m.id === 'pr' ? 'pr' : ''}" href="#t-${m.id}">
        <span class="num">${E.leido[m.id] ? '✓' : m.id === 'pr' ? '★' : m.n}</span>
        <b>${esc(m.titulo)}</b>
        <span>${TEMARIO[m.id].length} apartados · ${E.leido[m.id] ? 'leído' : 'sin leer'}</span>
        <span>${esc(m.sub)}</span>
      </a>`).join('')}
  </div>`;

  const caja = document.getElementById('buscar');
  caja.oninput = () => {
    const q = minus(caja.value.trim());
    const zona = document.getElementById('resultados');
    document.getElementById('indiceCap').hidden = q.length >= 2;
    if (q.length < 2) { zona.innerHTML = ''; return; }
    const res = [];
    MODULOS.forEach(m => TEMARIO[m.id].forEach((s, k) => {
      const texto = textoSeccion(s);
      const pos = minus(texto).indexOf(q);
      if (pos >= 0) res.push({ m, s, k, trozo: texto.slice(Math.max(0, pos - 50), pos + 90) });
    }));
    zona.innerHTML = res.length
      ? `<div class="dlista">${res.map(r => `<a href="#t-${r.m.id}" data-sec="s-${r.m.id}-${r.k}"><span class="ra">${r.m.id === 'pr' ? 'Prácticas' : 'Cap. ' + r.m.n}</span><span><b>${esc(r.s.t)}</b><br><small style="color:var(--muted)">…${esc(r.trozo.replace(/\s+/g, ' '))}…</small></span><span></span></a>`).join('')}</div>`
      : '<div class="vacio">No encuentro nada con esa palabra. Prueba con otra.</div>';
    zona.querySelectorAll('[data-sec]').forEach(a => a.onclick = () => { irASeccion = a.dataset.sec; });
  };
}

function vistaLectura(id) {
  const m = modulo(id);
  const i = MODULOS.indexOf(m);
  const ant = MODULOS[i - 1], sig = MODULOS[i + 1];
  const letra = E.letra || 17;

  const contenido = TEMARIO[id].map((s, k) => `
    <section class="apartado" id="s-${id}-${k}">
      <h2>${esc(s.t)}</h2>
      ${s.c.map(x => typeof x === 'string' ? x
        : x.code ? `<pre><code>${esc(x.code)}</code></pre>`
        : `<div class="ojo"><b>Ojo:</b> ${esc(x.ojo)}</div>`).join('')}
    </section>`).join('');

  app.innerHTML = `
  <div class="vh">
    <a class="volver" href="#temario">← Temario</a>
    <div style="flex:1 1 260px"><h1>${m.id === 'pr' ? '' : 'Capítulo ' + m.n + ' · '}${esc(m.titulo)}</h1><p>${esc(m.sub)}</p></div>
    <div class="tamano"><button class="btn" id="menos" aria-label="Letra más pequeña">A−</button><button class="btn" id="mas" aria-label="Letra más grande">A+</button></div>
  </div>
  <div class="lectura">
    <details class="indice" ${innerWidth > 860 ? 'open' : ''}>
      <summary><b>Apartados (${TEMARIO[id].length})</b></summary>
      ${TEMARIO[id].map((s, k) => `<button data-ir="s-${id}-${k}">${esc(s.t)}</button>`).join('')}
    </details>
    <article class="texto" style="font-size:${letra}px">
      ${contenido}
      <div class="finCap">
        ${E.leido[id]
          ? '<p style="color:var(--ok);font-weight:700;margin:0">✓ Capítulo leído</p>'
          : '<button class="btn ama" id="leido">Marcar como leído (+15 XP)</button>'}
        <a class="btn pri" href="#m-${id}">Hacer el test de este capítulo</a>
      </div>
      <div class="pasos">
        ${ant ? `<a class="btn" href="#t-${ant.id}">← ${esc(ant.titulo)}</a>` : '<span></span>'}
        ${sig ? `<a class="btn" href="#t-${sig.id}">${esc(sig.titulo)} →</a>` : ''}
      </div>
    </article>
  </div>`;

  // Índice: bajar al apartado
  app.querySelectorAll('.indice [data-ir]').forEach(b => b.onclick = () => document.getElementById(b.dataset.ir).scrollIntoView({ behavior: 'smooth' }));
  // Tamaño de letra (se guarda)
  const cambiarLetra = d => { E.letra = Math.min(24, Math.max(14, letra + d)); guardar(); vistaLectura(id); };
  document.getElementById('menos').onclick = () => cambiarLetra(-1);
  document.getElementById('mas').onclick = () => cambiarLetra(1);
  // Marcar como leído
  document.getElementById('leido')?.addEventListener('click', () => {
    E.leido[id] = hoy();
    sumarXP(15);
    guardar();
    aviso('Capítulo leído · +15 XP', 'xp');
    const y = window.scrollY;
    vistaLectura(id);
    window.scrollTo(0, y);
  });
  // Al entrar desde "Hacer el test", abrir directamente la pestaña Test
  app.querySelector('.finCap a').onclick = () => { pestanaSiguiente = 'test'; };
}

/* ---------- 10. ARRANQUE ---------- */
pintar();
nube.iniciar();
