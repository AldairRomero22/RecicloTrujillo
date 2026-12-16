const KEY_DB = 'reciclo-db-v2';
const KEY_SESSION = 'reciclo-session-v1';

const svg = (d, s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const I = {
  logo: s => svg('<path d="M7 19H4.8a1.8 1.8 0 0 1-1.6-2.7L6.6 10"/><path d="M11 19h8.2a1.8 1.8 0 0 0 1.6-2.7l-1.2-2"/><path d="m14 16-3 3 3 3"/><path d="M8.3 13.6 7.2 9.8 3.4 10.9"/><path d="m9.3 5.6 1.1-1.9a1.8 1.8 0 0 1 3.1 0l3.9 6.7"/><path d="m13.4 9.6 3.9 1 1-3.9"/>', s),
  home: s => svg('<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>', s),
  scan: s => svg('<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><rect x="8" y="8" width="8" height="8" rx="1"/>', s),
  map: s => svg('<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15"/><path d="M15 6v15"/>', s),
  leaf: s => svg('<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z"/><path d="M2 21c0-3 1.9-5.4 5.1-6"/>', s),
  back: s => svg('<path d="m15 18-6-6 6-6"/>', s),
  swap: s => svg('<path d="M16 3h5v5"/><path d="M21 3l-7 7"/><path d="M8 21H3v-5"/><path d="M3 21l7-7"/>', s),
  truck: s => svg('<path d="M3 6h11v10H3z"/><path d="M14 9h4l3 3v4h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>', s),
  nav: s => svg('<path d="m3 11 19-9-9 19-2-8-8-2z"/>', s),
  phone: s => svg('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>', s),
  pin: s => svg('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>', s),
  cash: s => svg('<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>', s),
  camera: s => svg('<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>', s),
  check: s => svg('<path d="M20 6 9 17l-5-5"/>', s),
  logout: s => svg('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>', s),
  bldg: s => svg('<path d="M3 21h18"/><path d="M5 21V8l7-5 7 5v13"/><path d="M9 21v-6h6v6"/>', s),
  plus: s => svg('<path d="M12 5v14M5 12h14"/>', s),
  qr: s => svg('<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/>', s)
};

const USERS = [
  { email: 'carmen@reciclo.pe', role: 'ciudadano', name: 'Carmen Rojas', short: 'CR', place: 'Víctor Larco Herrera, Trujillo', label: 'Ciudadano', kind: 'hogar', addr: 'Av. Larco 1240 · Víctor Larco Herrera' },
  { email: 'manuel@reciclo.pe', role: 'reciclador', name: 'Manuel Rodríguez', short: 'MR', place: 'Asoc. Recicla Trujillo · Motofurgón', label: 'Reciclador' },
  { email: 'acopio@reciclo.pe', role: 'acopio', name: 'Marisol Díaz', short: 'MD', place: 'Centro de acopio SEGAT España', label: 'Centro de acopio' },
  { email: 'muni@reciclo.pe', role: 'muni', name: 'Ing. Patricia', short: 'IP', place: 'Programa Recicla Trujillo', label: 'Municipalidad' }
];
const PASSWORD = 'reciclo2026';

const RECYCLERS = {
  manuel: { name: 'Manuel Rodríguez', short: 'MR', asoc: 'Asoc. Recicla Trujillo', carnet: 'SEGAT #412', dist: '350 m', place: 'Urb. San Andrés', rating: '4,9', cap: 65, x: 205, y: 92 },
  carlos: { name: 'Carlos Medina', short: 'CM', asoc: 'Asoc. Los Laureles', carnet: 'SEGAT #388', dist: '850 m', place: 'Centro Histórico', rating: '4,7', cap: 40, x: 250, y: 150 },
  lucia: { name: 'Lucía Quispe', short: 'LQ', asoc: 'Asoc. San Martín', carnet: 'SEGAT #451', dist: '1,1 km', place: 'Víctor Larco', rating: '4,8', cap: 80, x: 92, y: 168 }
};

const MATS = {
  pet: { name: 'Plástico PET transparente', short: 'PET', cat: 'Reciclable de alta demanda', unit: 'envases', kgu: 0.04, pts: 5, ptsUnit: 'por envase', dest: 'Tacho verde', destSub: 'Residuos aprovechables', conf: 98, color: '#2d6a45', steps: [['Vaciar y enjuagar', 'Quita restos de líquido para evitar olores.'], ['Aplastar la botella', 'Reduce el volumen y facilita el transporte.'], ['Tapa separada o enroscada', 'Ambas partes son aprovechables en el acopio.']] },
  carton: { name: 'Cartón corrugado', short: 'Cartón', cat: 'Reciclable de alta demanda', unit: 'kg', kgu: 1, pts: 4, ptsUnit: 'por kg', dest: 'Amarrado aparte', destSub: 'Seco y plegado', conf: 94, color: '#8a5a2b', steps: [['Retirar cintas y restos', 'Quita plástico, grapas y comida.'], ['Plegar y aplanar', 'Ocupa menos espacio en el motofurgón.'], ['Mantener seco', 'El cartón mojado pierde valor.']] },
  vidrio: { name: 'Vidrio (botellas y frascos)', short: 'Vidrio', cat: 'Reciclable', unit: 'envases', kgu: 0.35, pts: 3, ptsUnit: 'por envase', dest: 'Caja o costal resistente', destSub: 'Separado del resto', conf: 91, color: '#3a7ca5', steps: [['Enjuagar', 'Sin restos de comida ni líquido.'], ['Retirar tapas', 'Las tapas metálicas van con metales.'], ['Entregar entero', 'El vidrio roto se marca para manejo seguro.']] },
  lata: { name: 'Latas de aluminio', short: 'Latas', cat: 'Reciclable de alto valor', unit: 'latas', kgu: 0.015, pts: 2, ptsUnit: 'por lata', dest: 'Bolsa de metales', destSub: 'Aplastadas', conf: 96, color: '#6b7280', steps: [['Vaciar y enjuagar', 'Evita insectos y malos olores.'], ['Aplastar', 'Más latas por bolsa.'], ['Juntar en bolsa', 'Entregar separadas de otros materiales.']] },
  papel: { name: 'Papel blanco y de oficina', short: 'Papel', cat: 'Reciclable', unit: 'kg', kgu: 1, pts: 4, ptsUnit: 'por kg', dest: 'Caja o bolsa seca', destSub: 'Sin arrugar', conf: 89, color: '#5b6bb5', steps: [['Separar del papel sucio', 'Servilletas y papel con grasa no van.'], ['No arrugar', 'Se valora mejor plano.'], ['Mantener seco', 'Proteger de la humedad.']] }
};

const STEPS = [
  ['Registro declarado', 'Material declarado con foto e IA'],
  ['Solicitud aceptada', 'El reciclador aceptó tu recojo'],
  ['Reciclador en camino', 'Ubicación en tiempo real'],
  ['Pesaje y confirmación', 'Peso real confirmado · EcoTicket QR emitido'],
  ['Entregado al centro de acopio', 'Centro SEGAT España · material valorizado']
];

function seed() {
  return {
    accounts: [],
    profiles: {
      'carmen@reciclo.pe': {
        badge: 'Vecina ejemplar',
        points: 340,
        kgReg: 12.4,
        kgConf: 8.6,
        pickups: 4,
        lote: [
          { mat: 'carton', qty: 5, label: 'Cartón · aprox. 5 kg', kg: 5 },
          { mat: 'pet', qty: 12, label: 'PET · 12 envases', kg: 0.5 }
        ],
        history: [
          { t: 'Vidrio · 3,2 kg confirmados', s: '12 nov · Lucía Quispe', st: 'Confirmado', pts: 18 },
          { t: 'Cartón · 6 kg confirmados', s: '5 nov · Manuel Rodríguez', st: 'Confirmado', pts: 24 }
        ],
        months: [['Jun', 4.1, 0.3], ['Jul', 5.2, 0.2], ['Ago', 6.0, 0.4], ['Set', 7.4, 0.5], ['Oct', 7.9, 0.4], ['Nov', 8.6, 3.8]],
        redeemed: []
      }
    },
    requests: [
      { id: 'RT-20481', owner: 'carmen@reciclo.pe', who: 'Carmen R. (hogar)', addr: 'Av. Larco 1240 · Víctor Larco Herrera', items: 'Cartón aprox. 5 kg · 12 envases PET', kg: 5.5, rec: 'manuel', day: 'Hoy', slot: '9:00–11:00', note: 'Limpio y amarrado', status: 2, real: null, near: 'A 250 m' },
      { id: 'RT-20475', owner: 'maria', who: 'María Flores · usuario verificado', addr: 'Urb. Los Pinos · Jr. Zepita 412', items: '15 kg cartón prensado · 5 kg botellas PET · amarrado', kg: 20, rec: null, day: 'Hoy', slot: 'Listo para entrega', note: '', status: 0, real: null, near: 'A 250 m' },
      { id: 'RT-20477', owner: 'golf', who: 'Edificio El Golf · usuario verificado', addr: 'Urb. California · Calle Las Begonias', items: 'Latas de aluminio (8 kg) · envases de vidrio', kg: 10, rec: null, day: 'Hoy', slot: '10:30–11:00', note: '', status: 0, real: null, near: 'A 950 m' }
    ],
    rec: { service: true, kg: 11.5, done: 1, total: 3, income: 5.17 },
    arrivals: [
      { id: null, time: '10:40', rec: 'Manuel Rodríguez', mat: 'Cartón y PET', kg: 16, st: 'Limpio', ok: true },
      { id: null, time: '11:15', rec: 'Lucía Quispe', mat: 'Vidrio', kg: 22.5, st: 'Limpio', ok: false },
      { id: null, time: '12:30', rec: 'Carlos Medina', mat: 'Plástico mixto', kg: 9, st: 'Con restos', ok: false },
      { id: null, time: '15:00', rec: 'Manuel Rodríguez', mat: 'Papel blanco', kg: 8, st: 'Limpio', ok: false }
    ],
    districts: [
      { n: 'Víctor Larco Herrera', c: 1120, d: 1240, h: 312, r: 9 },
      { n: 'El Porvenir', c: 790, d: 980, h: 268, r: 11 },
      { n: 'La Esperanza', c: 610, d: 860, h: 241, r: 6 },
      { n: 'Florencia de Mora', c: 470, d: 540, h: 153, r: 5 }
    ],
    scanCount: 0
  };
}

let db = load(KEY_DB) || seed();
let session = load(KEY_SESSION);
const ui = { scan: null, pick: 'manuel', day: 'Mañana', slot: '9:00–11:00', note: '', ticket: null, recPick: 'manuel' };

function load(k) {
  try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; }
}
function save() {
  try { localStorage.setItem(KEY_DB, JSON.stringify(db)); } catch (e) { }
}
function setSession(s) {
  session = s;
  try { s ? localStorage.setItem(KEY_SESSION, JSON.stringify(s)) : localStorage.removeItem(KEY_SESSION); } catch (e) { }
}
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = (n, d = 1) => {
  const [a, b] = Math.abs(Number(n)).toFixed(d).split('.');
  const int = a.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return (Number(n) < 0 ? '-' : '') + int + (b ? ',' + b : '');
};
const go = h => { location.hash = h; };
const cols = (a, b) => `<div class="cols"><div class="col">${a}</div><div class="col">${b}</div></div>`;
const $ = s => document.querySelector(s);

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(toast.h);
  toast.h = setTimeout(() => t.classList.add('hidden'), 2400);
}
function openModal(html) {
  const m = $('#modal');
  m.innerHTML = `<div class="sheet">${html}</div>`;
  m.classList.remove('hidden');
}
function closeModal() { $('#modal').classList.add('hidden'); }

const HOME = { ciudadano: '#/inicio', reciclador: '#/ruta', acopio: '#/acopio/resumen', muni: '#/muni/resumen' };
const ROUTES = {
  ciudadano: ['inicio', 'clasificar', 'rutas', 'solicitar', 'seguimiento', 'impacto'],
  reciclador: ['ruta', 'mapa', 'ingresos'],
  acopio: ['acopio', 'muni'],
  muni: ['muni', 'acopio']
};

let lastPage = null;
const motion = () => window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches;

function render() {
  const [, page = '', sub = 'resumen'] = location.hash.split('/');
  if (window.ScrollTrigger) ScrollTrigger.getAll().forEach(t => t.kill());
  const fresh = page + sub !== lastPage;
  lastPage = page + sub;
  if (!session) {
    window.scrollTo(0, 0);
    if (page === 'registro') { renderRegister(); return authMotion(); }
    if (page === 'login') { renderLogin(); return authMotion(); }
    return renderLanding();
  }
  if (page === 'login' || page === 'registro' || !ROUTES[session.role].includes(page)) return go(HOME[session.role]);
  window.scrollTo(0, 0);
  const view = {
    inicio: vInicio, clasificar: vClasificar, rutas: vRutas, solicitar: vSolicitar, seguimiento: vSeguimiento, impacto: vImpacto,
    ruta: vRuta, mapa: vMapaRec, ingresos: vIngresos
  }[page];
  if (fresh) window.scrollTo(0, 0);
  if (view) mobile(page, view());
  else panel(page, sub);
  if (fresh) viewMotion();
}

function countUp(el) {
  const txt = el.textContent;
  const m = txt.match(/^(\D*?)(\d[\d\s]*)(,(\d+))?(\D*)$/);
  if (!m) return;
  const target = parseFloat(m[2].replace(/\s/g, '') + (m[4] ? '.' + m[4] : ''));
  const dec = m[4] ? m[4].length : 0;
  const o = { v: 0 };
  gsap.to(o, { v: target, duration: 1.2, ease: 'power2.out', onUpdate: () => { el.textContent = m[1] + num(o.v, dec) + m[5]; } });
}

function viewMotion() {
  if (!motion()) return;
  gsap.from('.content .col > *, .content > :not(.cols), .main > section, .main .kpis .card', { y: 18, opacity: 0, duration: .5, stagger: .05, ease: 'power2.out', clearProps: 'all' });
  document.querySelectorAll('.stats3 b, .kpis .card b').forEach(countUp);
  gsap.from('.bars .stack', { scaleY: 0, transformOrigin: 'bottom', duration: .8, stagger: .08, ease: 'power3.out', delay: .2 });
  gsap.from('.dbar i, .progress i', { width: 0, duration: 1, stagger: .05, ease: 'power2.out', delay: .2 });
  gsap.from('.timeline li', { x: -12, opacity: 0, duration: .4, stagger: .08, delay: .2, clearProps: 'all' });
}

function authMotion() {
  if (!motion()) return;
  gsap.from('.login-hero > *', { y: 30, opacity: 0, duration: .8, stagger: .12, ease: 'power3.out' });
  gsap.from('.login-card > *', { y: 16, opacity: 0, duration: .5, stagger: .04, ease: 'power2.out', delay: .1 });
}

function renderLanding() {
  const steps = [
    [I.camera(26), 'Registra', 'Toma una foto: la IA sugiere el material y te dice cómo prepararlo. Tú confirmas.'],
    [I.truck(26), 'Solicita', 'Elige un reciclador formalizado cercano, el día y la franja horaria.'],
    [I.qr(26), 'Confirma', 'El reciclador pesa tu material, emite un EcoTicket QR y sumas EcoPuntos.']
  ];
  const actors = [
    ['carmen@reciclo.pe', 'Hogares y comercios', 'Saben qué separar, piden el recojo y ven qué pasó con su material.', I.home(24)],
    ['manuel@reciclo.pe', 'Recicladores', 'Reciben solicitudes cercanas, planifican su ruta y registran el peso real.', I.truck(24)],
    ['acopio@reciclo.pe', 'Centros de acopio', 'Conocen qué llega antes de que llegue y certifican el origen.', I.bldg(24)],
    ['muni@reciclo.pe', 'Municipalidad', 'Ve kilos declarados y confirmados por distrito para planificar rutas.', I.map(24)]
  ];
  const trace = ['Declarado', 'Aceptado', 'En camino', 'Pesado', 'Valorizado'];
  $('#app').innerHTML = `
  <div class="landing">
    <header class="lnav">
      <div class="brand"><div class="brand-logo">${I.logo(22)}</div><div><b>ReCiclo Trujillo</b></div></div>
      <nav class="lnav-links"><button data-scroll="problema">Problema</button><button data-scroll="como">Cómo funciona</button><button data-scroll="actores">Actores</button><button data-scroll="trazabilidad">Trazabilidad</button></nav>
      <div class="row"><button class="btn soft sm" data-go="#/login">Iniciar sesión</button><button class="btn sm" data-go="#/registro">Crear cuenta</button></div>
    </header>

    <section class="lhero">
      <div class="lhero-text">
        <span class="kicker hx">${I.leaf(14)} Plataforma de reciclaje inteligente · Trujillo</span>
        <h1 class="hx">Tus reciclables tienen valor. <em>Conéctalos</em> con quien los recupera.</h1>
        <p class="hx">ReCiclo Trujillo une a hogares y comercios con recicladores formalizados, centros de acopio y la municipalidad, con recojo programado y trazabilidad de cada kilo.</p>
        <div class="row hx" style="flex-wrap:wrap"><button class="btn big" data-go="#/registro">Crear cuenta gratis</button><button class="btn soft big" data-scroll="actores">Probar la demo</button></div>
        <div class="trust hx"><span>${I.check(14)} Recicladores formalizados</span><span>${I.check(14)} Trazabilidad QR</span><span>${I.check(14)} IA de apoyo</span></div>
      </div>
      <div class="lhero-art">
        <img src="img/hero.svg" alt="App ReCiclo Trujillo con materiales reciclables">
        <div class="fchip c1">${I.leaf(14)} +36 EcoPuntos</div>
        <div class="fchip c2">${I.truck(14)} Recojo 9:00–11:00</div>
        <div class="fchip c3">${I.scan(14)} PET · 98 %</div>
      </div>
      <img class="city" src="img/city.svg" alt="">
    </section>

    <section id="problema" class="lsec">
      <div class="lsec-head ru"><span class="kicker">El problema</span><h2>En Trujillo se recupera poco de lo mucho que se podría reciclar.</h2></div>
      <div class="lstats">
        <div class="lstat ru"><b class="count" data-to="342.05" data-dec="2">0</b><span>toneladas de residuos al día en el distrito de Trujillo</span><small>MINAM y MPT (2023)</small></div>
        <div class="lstat ru"><b class="count" data-to="29.68" data-dec="2" data-suf=" %">0</b><span>son inorgánicos aprovechables: botellas, cartón, latas, vidrio</span><small>MINAM y MPT (2023)</small></div>
        <div class="lstat ru"><b class="count" data-to="1.8" data-dec="1" data-suf=" %">0</b><span>de los residuos municipales del país llega a valorizarse</span><small>Andina (2024), cálculo propio</small></div>
      </div>
      <div class="pains">
        ${['«No sé qué se recicla»', '«No sé a quién entregarlo ni cuándo»', '«No sé si de verdad se aprovechó»'].map(t => `<div class="pain ru">${t}</div>`).join('')}
      </div>
    </section>

    <section id="como" class="lsec how">
      <div class="how-inner">
        <div class="lsec-head"><span class="kicker">Cómo funciona</span><h2>Reciclar en tres pasos, sin salir de casa.</h2></div>
        <div class="how-line"><i></i></div>
        <div class="how-steps">${steps.map(([ic, t, d], i) => `<div class="step"><div class="step-ic">${ic}</div><span class="step-n">0${i + 1}</span><b>${t}</b><p>${d}</p></div>`).join('')}</div>
      </div>
    </section>

    <section id="actores" class="lsec">
      <div class="lsec-head ru"><span class="kicker">Una plataforma, cuatro actores</span><h2>Cada uno ve lo que necesita. Pruébalo con una cuenta demo.</h2></div>
      <div class="actors">${actors.map(([email, t, d, ic]) => `<div class="actor ru"><div class="actor-ic">${ic}</div><b>${t}</b><p>${d}</p><button class="btn sm" data-demo="${email}">Probar como ${t.split(' ')[0].toLowerCase()}</button></div>`).join('')}</div>
    </section>

    <section id="trazabilidad" class="lsec trace-sec">
      <div class="lsec-head ru"><span class="kicker">Trazabilidad</span><h2>Lo declarado se confirma. Cada kilo deja huella.</h2></div>
      <div class="trace">
        <svg viewBox="0 0 1000 60" preserveAspectRatio="none"><path class="trace-path" d="M20 30 H980" stroke="#2d6a45" stroke-width="6" stroke-linecap="round" fill="none"/></svg>
        <div class="trace-nodes">${trace.map((t, i) => `<div class="tnode"><span>${i + 1}</span><b>${t}</b></div>`).join('')}</div>
      </div>
      <p class="trace-note ru">La IA solo sugiere el material; el reciclador confirma el peso real y el centro de acopio registra el ingreso. Así la municipalidad distingue lo declarado de lo confirmado.</p>
    </section>

    <section class="lcta">
      <img class="cta-truck" src="img/truck.svg" alt="">
      <h2 class="ru">Empieza a reciclar hoy.</h2>
      <p class="ru">Crea tu cuenta y recibe 50 EcoPuntos de bienvenida.</p>
      <div class="row ru" style="justify-content:center;flex-wrap:wrap"><button class="btn big light" data-go="#/registro">Crear cuenta</button><button class="btn big ghost" data-go="#/login">Iniciar sesión</button></div>
    </section>

    <footer class="lfoot">
      <div class="brand"><div class="brand-logo">${I.logo(20)}</div><div><b>ReCiclo Trujillo</b><small>Conectamos residuos con oportunidades de valorización</small></div></div>
      <p>Prototipo académico · Taller de Creatividad, Emprendimiento e Innovación · UPAO 2026. Aguirre Anampa, Romero Asmat y Rujel Alvarez. Datos ilustrativos; cifras de contexto: MINAM y MPT (2023), Andina (2024).</p>
    </footer>
  </div>`;
  bind();
  document.querySelectorAll('[data-scroll]').forEach(b => b.onclick = () => document.getElementById(b.dataset.scroll).scrollIntoView({ behavior: 'smooth' }));
  document.querySelectorAll('[data-demo]').forEach(b => b.onclick = () => login(b.dataset.demo, PASSWORD));
  const fmt = el => { el.textContent = num(+el.dataset.to, +el.dataset.dec) + (el.dataset.suf || ''); };
  if (!motion()) { document.querySelectorAll('.count').forEach(fmt); return; }
  gsap.registerPlugin(ScrollTrigger);
  gsap.from('.lnav', { y: -40, opacity: 0, duration: .6, ease: 'power2.out' });
  gsap.from('.hx', { y: 36, opacity: 0, duration: .9, stagger: .12, ease: 'power3.out', delay: .1 });
  gsap.from('.lhero-art img', { scale: .85, opacity: 0, duration: 1.2, ease: 'back.out(1.4)', delay: .2 });
  gsap.from('.fchip', { scale: 0, opacity: 0, duration: .6, stagger: .15, ease: 'back.out(2)', delay: .8 });
  gsap.to('.fchip', { y: -10, duration: 2.2, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: .4 });
  gsap.to('.lhero-art', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '.lhero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.city', { yPercent: 25, ease: 'none', scrollTrigger: { trigger: '.lhero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.set('.ru', { y: 40, opacity: 0 });
  ScrollTrigger.batch('.ru', { start: 'top 88%', onEnter: els => gsap.to(els, { y: 0, opacity: 1, duration: .8, stagger: .12, ease: 'power3.out' }) });
  document.querySelectorAll('.count').forEach(el => {
    const o = { v: 0 };
    ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => gsap.to(o, { v: +el.dataset.to, duration: 1.8, ease: 'power2.out', onUpdate: () => { el.textContent = num(o.v, +el.dataset.dec) + (el.dataset.suf || ''); } }) });
  });
  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px)', () => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: '.how', start: 'top top', end: '+=1400', scrub: 1, pin: true } });
    tl.from('.how-line i', { scaleX: 0, transformOrigin: 'left', ease: 'none', duration: 3 }, 0);
    document.querySelectorAll('.step').forEach((st, i) => tl.from(st, { y: 60, opacity: 0, scale: .9, duration: .8 }, i * 1));
  });
  mm.add('(max-width: 899px)', () => {
    gsap.from('.step', { y: 40, opacity: 0, stagger: .15, duration: .7, scrollTrigger: { trigger: '.how-steps', start: 'top 85%' } });
  });
  const path = document.querySelector('.trace-path');
  const len = path.getTotalLength();
  gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
  const tt = gsap.timeline({ scrollTrigger: { trigger: '.trace', start: 'top 80%', end: 'top 30%', scrub: 1 } });
  tt.to(path, { strokeDashoffset: 0, ease: 'none', duration: 5 }, 0);
  document.querySelectorAll('.tnode').forEach((n, i) => tt.from(n, { scale: .4, opacity: 0, duration: .6 }, i * 1.1));
  gsap.fromTo('.cta-truck', { xPercent: -120 }, { xPercent: 520, ease: 'none', scrollTrigger: { trigger: '.lcta', start: 'top bottom', end: 'bottom top', scrub: true } });
}

function renderLogin(err = '') {
  $('#app').innerHTML = `
  <div class="login">
    <section class="login-hero">
      <button class="brand" data-go="#/" title="Volver al inicio"><div class="brand-logo">${I.logo(24)}</div><div style="text-align:left"><b>ReCiclo Trujillo</b><small>← Volver al inicio</small></div></button>
      <div>
        <h1>Recicla fácil, con recojo programado y trazabilidad de principio a fin.</h1>
        <p>Plataforma que conecta hogares y comercios con recicladores formalizados, centros de acopio y la municipalidad de Trujillo.</p>
      </div>
      <img class="login-art" src="img/hero.svg" alt="">
      <div class="hero-stats">
        <div><b>342 t</b><span>residuos al día en Trujillo</span></div>
        <div><b>29,7 %</b><span>inorgánicos aprovechables</span></div>
        <div><b>4 roles</b><span>en una sola plataforma</span></div>
      </div>
    </section>
    <section class="login-form">
      <form class="login-card" id="loginForm">
        <h2>Iniciar sesión</h2>
        <p>Ingresa con tu cuenta o usa una cuenta de demostración.</p>
        <label class="field"><span>Correo</span><input id="email" type="email" placeholder="tucorreo@reciclo.pe" autocomplete="username" required></label>
        <label class="field"><span>Contraseña</span><input id="pass" type="password" placeholder="••••••••" autocomplete="current-password" required></label>
        ${err ? `<p class="error">${err}</p>` : ''}
        <button class="btn" type="submit">Ingresar</button>
        <p class="note">¿No tienes cuenta? <a href="#/registro" class="green strong">Crear cuenta</a></p>
        <div class="demo">
          <p>Cuentas de demostración · contraseña <b>${PASSWORD}</b></p>
          <div class="demo-grid">
            ${USERS.map(u => `<button type="button" data-demo="${u.email}"><b>${u.label}</b><small>${u.name}</small></button>`).join('')}
          </div>
        </div>
        <p class="note">Prototipo académico · datos ilustrativos · UPAO 2026</p>
      </form>
    </section>
  </div>`;
  bind();
  $('#loginForm').onsubmit = e => {
    e.preventDefault();
    login($('#email').value.trim().toLowerCase(), $('#pass').value);
  };
  document.querySelectorAll('[data-demo]').forEach(b => b.onclick = () => {
    $('#email').value = b.dataset.demo;
    $('#pass').value = PASSWORD;
    login(b.dataset.demo, PASSWORD);
  });
}

const DISTRICTS = ['Trujillo (Cercado)', 'Víctor Larco Herrera', 'La Esperanza', 'El Porvenir', 'Florencia de Mora', 'Huanchaco', 'Moche', 'Laredo', 'Alto Trujillo'];

function renderRegister(err = '', v = {}) {
  const val = k => esc(v[k] || '');
  $('#app').innerHTML = `
  <div class="login">
    <section class="login-hero">
      <button class="brand" data-go="#/" title="Volver al inicio"><div class="brand-logo">${I.logo(24)}</div><div style="text-align:left"><b>ReCiclo Trujillo</b><small>← Volver al inicio</small></div></button>
      <div>
        <h1>Crea tu cuenta y empieza a reciclar con recojo a tu puerta.</h1>
        <p>Registra tus residuos, coordina el recojo con un reciclador formalizado y sigue lo que pasa con tu material.</p>
      </div>
      <img class="login-art" src="img/hero.svg" alt="">
      <div class="hero-stats">
        <div><b>+50</b><span>EcoPuntos de bienvenida</span></div>
        <div><b>3 pasos</b><span>registrar, solicitar, confirmar</span></div>
      </div>
    </section>
    <section class="login-form">
      <form class="login-card" id="regForm" novalidate>
        <h2>Crear cuenta</h2>
        <p>Cuenta para hogares y comercios de Trujillo.</p>
        <label class="field"><span>Nombre y apellido</span><input id="rName" value="${val('name')}" placeholder="Ej.: Ana Torres" autocomplete="name"></label>
        <label class="field"><span>Correo</span><input id="rEmail" type="email" value="${val('email')}" placeholder="tucorreo@gmail.com" autocomplete="email"></label>
        <div class="two">
          <label class="field"><span>Tipo</span><select id="rKind"><option value="hogar" ${v.kind === 'comercio' ? '' : 'selected'}>Hogar</option><option value="comercio" ${v.kind === 'comercio' ? 'selected' : ''}>Comercio</option></select></label>
          <label class="field"><span>Distrito</span><select id="rDist">${DISTRICTS.map(d => `<option ${v.dist === d ? 'selected' : ''}>${d}</option>`).join('')}</select></label>
        </div>
        <label class="field"><span>Dirección de recojo</span><input id="rAddr" value="${val('addr')}" placeholder="Ej.: Calle Los Pinos 245"></label>
        <div class="two">
          <label class="field"><span>Contraseña</span><input id="rPass" type="password" placeholder="Mínimo 6 caracteres" autocomplete="new-password"></label>
          <label class="field"><span>Confirmar</span><input id="rPass2" type="password" placeholder="Repite la contraseña" autocomplete="new-password"></label>
        </div>
        <label class="row small" style="margin:4px 0 14px;align-items:flex-start"><input id="rOk" type="checkbox" style="margin-top:3px"><span>Acepto el uso de mis datos solo para coordinar recojos, según la Ley N.º 29733 de protección de datos personales.</span></label>
        ${err ? `<p class="error">${err}</p>` : ''}
        <button class="btn" type="submit">Crear cuenta</button>
        <p class="note">¿Ya tienes cuenta? <a href="#/login" class="green strong">Iniciar sesión</a></p>
        <p class="note">Recicladores, centros de acopio y la municipalidad se registran con validación de SEGAT; para la demo usa sus cuentas de prueba.</p>
      </form>
    </section>
  </div>`;
  bind();
  $('#regForm').onsubmit = e => {
    e.preventDefault();
    const f = { name: $('#rName').value.trim(), email: $('#rEmail').value.trim().toLowerCase(), kind: $('#rKind').value, dist: $('#rDist').value, addr: $('#rAddr').value.trim() };
    const pass = $('#rPass').value;
    let msg = '';
    if (f.name.split(/\s+/).length < 2) msg = 'Escribe tu nombre y apellido.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) msg = 'Escribe un correo válido.';
    else if (allUsers().some(u => u.email === f.email)) msg = 'Ese correo ya tiene una cuenta.';
    else if (!f.addr) msg = 'Escribe la dirección de recojo.';
    else if (pass.length < 6) msg = 'La contraseña debe tener al menos 6 caracteres.';
    else if (pass !== $('#rPass2').value) msg = 'Las contraseñas no coinciden.';
    else if (!$('#rOk').checked) msg = 'Debes aceptar el uso de tus datos para continuar.';
    if (msg) return renderRegister(msg, f);
    const parts = f.name.split(/\s+/);
    db.accounts.push({ email: f.email, pass, role: 'ciudadano', name: f.name, short: (parts[0][0] + parts[1][0]).toUpperCase(), place: `${f.dist}, Trujillo`, label: 'Ciudadano', kind: f.kind, addr: `${f.addr} · ${f.dist}` });
    db.profiles[f.email] = newProfile();
    save();
    setSession({ email: f.email, role: 'ciudadano' });
    go('#/inicio');
    toast(`¡Bienvenido, ${parts[0]}! Recibiste 50 EcoPuntos`);
  };
}

function login(email, pass) {
  const u = allUsers().find(x => x.email === email);
  if (!u || pass !== (u.pass || PASSWORD)) return renderLogin('Correo o contraseña incorrectos.');
  setSession({ email: u.email, role: u.role });
  go(HOME[u.role]);
}
function logout() {
  setSession(null);
  go('#/');
}
function switchTo(role) {
  const u = USERS.find(x => x.role === role);
  setSession({ email: u.email, role: u.role });
  go(HOME[role]);
  toast(`Modo ${u.label.toLowerCase()} · ${u.name}`);
}
const allUsers = () => USERS.concat(db.accounts || []);
const me = () => allUsers().find(u => u.email === session.email);
const newProfile = () => ({ badge: 'Nuevo en ReCiclo', points: 50, kgReg: 0, kgConf: 0, pickups: 0, lote: [], history: [], months: [['Jun', 0, 0], ['Jul', 0, 0], ['Ago', 0, 0], ['Set', 0, 0], ['Oct', 0, 0], ['Nov', 0, 0]], redeemed: [] });
const P = () => db.profiles[session.email] || (db.profiles[session.email] = newProfile());

function mobile(page, v) {
  const tabs = session.role === 'ciudadano'
    ? [['inicio', 'Inicio', I.home], ['clasificar', 'Clasificar IA', I.scan], ['rutas', 'Rutas', I.map], ['impacto', 'Impacto', I.leaf]]
    : [['ruta', 'Ruta', I.map], ['mapa', 'Mapa', I.pin], ['ingresos', 'Ingresos', I.cash], ['__ciudadano', 'Ciudadano', I.swap]];
  const active = { solicitar: 'rutas', seguimiento: 'rutas' }[page] || page;
  $('#app').innerHTML = `
  <div class="phone">
    <header class="topbar">
      ${v.back ? `<button class="icon-btn" data-go="${v.back}">${I.back(20)}</button>` : `<div class="icon-btn">${v.icon || I.logo(20)}</div>`}
      <div class="title"><small>${v.kicker}</small><h1>${v.title}</h1></div>
      ${v.right || ''}
    </header>
    <main class="content">${v.html}</main>
    <nav class="tabbar"><div class="side-brand brand"><div class="brand-logo">${I.logo(22)}</div><div><b>ReCiclo Trujillo</b><small>${session.role === 'ciudadano' ? 'Modo ciudadano' : 'Modo reciclador'}</small></div></div>${tabs.map(([k, l, ic]) => `<button class="${active === k ? 'on' : ''}" data-tab="${k}"><i>${ic(20)}</i>${l}</button>`).join('')}<div class="side-user">${me().name}<br><button data-act="logout">Cerrar sesión</button></div></nav>
  </div>`;
  document.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => b.dataset.tab === '__ciudadano' ? switchTo('ciudadano') : go('#/' + b.dataset.tab));
  bind();
  if (v.after) v.after();
}

function bind() {
  document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => go(b.dataset.go));
  document.querySelectorAll('[data-act]').forEach(b => b.onclick = e => ACT[b.dataset.act](b.dataset.arg, e));
}

const myActive = () => db.requests.filter(r => r.owner === session.email && r.status < 4).slice(-1)[0];

function mapSvg(sel, onlyOne) {
  const pins = Object.entries(RECYCLERS).filter(([k]) => !onlyOne || k === onlyOne);
  return `<div class="map"><svg viewBox="0 0 340 210">
    <rect width="340" height="210" fill="#e7efe8"/>
    <path d="M0 40 C 90 60, 200 20, 340 50" stroke="#fff" stroke-width="10" fill="none"/>
    <path d="M0 130 C 100 120, 220 160, 340 130" stroke="#fff" stroke-width="12" fill="none"/>
    <path d="M60 0 L 120 210" stroke="#fff" stroke-width="8"/>
    <path d="M230 0 L 200 210" stroke="#fff" stroke-width="9"/>
    <path d="M0 190 C 60 170, 90 210, 140 210" fill="#cfe3f3"/>
    <rect x="150" y="60" width="60" height="40" rx="6" fill="#d7e8da"/>
    <text x="180" y="84" text-anchor="middle" font-size="9" fill="#5d7464" font-family="Inter">Centro Histórico</text>
    <text x="285" y="35" font-size="9" fill="#5d7464" font-family="Inter">El Porvenir</text>
    <text x="20" y="115" font-size="9" fill="#5d7464" font-family="Inter">Víctor Larco</text>
    <text x="280" y="190" font-size="9" fill="#5d7464" font-family="Inter">La Merced</text>
    <g><circle cx="150" cy="118" r="7" fill="#3a46a8"/><circle cx="150" cy="118" r="16" fill="#3a46a8" opacity=".15"/></g>
    <g><rect x="290" y="88" width="34" height="18" rx="5" fill="#fff"/><text x="307" y="100" text-anchor="middle" font-size="8" fill="#1f4d31" font-family="Inter" font-weight="700">SEGAT</text></g>
    ${pins.map(([k, r]) => `<g class="pin" data-act="pickRec" data-arg="${k}">
      <circle cx="${r.x}" cy="${r.y}" r="${sel === k ? 17 : 14}" fill="${sel === k ? '#1f4d31' : '#2d6a45'}" stroke="#fff" stroke-width="3"/>
      <text x="${r.x}" y="${r.y + 4}" text-anchor="middle" font-size="10" font-weight="800" fill="#fff" font-family="Inter">${r.short}</text>
      <rect x="${r.x - 34}" y="${r.y + 18}" width="68" height="16" rx="8" fill="#fff"/>
      <text x="${r.x}" y="${r.y + 29}" text-anchor="middle" font-size="8.5" fill="#16201a" font-family="Inter">${r.name.split(' ')[0]} · ${r.dist}</text></g>`).join('')}
  </svg><div class="addr">${I.pin(12)} Av. Larco 1240 · Víctor Larco Herrera</div></div>`;
}

function loteHtml(editable = true) {
  if (!P().lote.length) return `<div class="card"><div class="between"><b>Tu lote de recojo</b>${editable ? `<button class="green strong small" data-go="#/clasificar">+ Agregar</button>` : ''}</div><div class="empty">Tu lote está vacío. Clasifica un residuo para empezar.</div></div>`;
  return `<div class="card"><div class="between" style="margin-bottom:10px"><b>Tu lote de recojo</b>${editable ? `<button class="green strong small" data-go="#/clasificar">+ Agregar</button>` : ''}</div>
    <div class="chips">${P().lote.map(l => `<span class="chip-btn"><span class="dot" style="background:${MATS[l.mat].color}"></span> ${l.label}</span>`).join('')}<span class="chip-btn"><span class="dot" style="background:#3a46a8"></span> Limpio y amarrado</span></div></div>`;
}

function vInicio() {
  const u = me();
  const r = myActive();
  const rec = r && r.rec ? RECYCLERS[r.rec] : null;
  const pct = r ? [10, 35, 65, 85, 100][r.status] : 0;
  const statusTxt = r ? ['Esperando reciclador', 'Aceptado', 'En camino', 'Pesado', 'Entregado'][r.status] : '';
  return {
    kicker: 'ReCiclo Trujillo', title: 'Inicio',
    right: `<button class="avatar" data-act="logout" title="Cerrar sesión">${u.short}</button>`,
    html: cols(`
    <div class="mode"><div><span class="dot"></span> Modo: Ciudadano</div><button data-act="switch" data-arg="reciclador">${I.swap(14)} Cambiar a reciclador</button></div>
    <section class="hero">
      <div class="between"><span class="chip">✓ ${P().badge}</span><span class="pill gold">${P().points} EcoPuntos</span></div>
      <h2>¡Hola, ${u.name.split(' ')[0]}!</h2><div class="sub">${u.place}</div>
      <div class="label" style="color:#d9efe1;margin-top:14px">Tu impacto este mes</div>
      <div class="stats3"><div><b>${num(P().kgReg)}</b><span>kg registrados</span></div><div><b>${num(P().kgConf)}</b><span>kg confirmados</span></div><div><b>${P().pickups}</b><span>recojos</span></div></div>
    </section>
    ${r ? `<section class="card">
      <div class="between"><span class="label"><span class="dot"></span>Recojo programado</span><span class="pill">${statusTxt}</span></div>
      <div class="inner row" style="margin:12px 0">
        <div class="avatar g lg">${rec ? rec.short : '…'}</div>
        <div class="grow"><b>${rec ? rec.name : 'Buscando reciclador'}</b><div class="small muted">${rec ? rec.asoc + ' · Motofurgón' : 'Tu solicitud está visible en la zona'}</div><div class="small strong green">${r.day} · ${r.slot}</div></div>
      </div>
      <div class="progress"><i style="width:${pct}%"></i></div>
      <div class="btn-row" style="margin-top:12px"><button class="btn" data-go="#/seguimiento">${I.nav(16)} Seguir recojo</button><button class="btn soft" data-act="call">Llamar</button></div>
    </section>` : `<section class="card"><div class="label"><span class="dot"></span>Sin recojos activos</div><p class="small muted" style="margin:8px 0 12px">Clasifica tus residuos y solicita un recojo a domicilio.</p><button class="btn" data-go="#/solicitar">Solicitar recojo</button></section>`}`, `
    <div class="between"><span class="section-title">Acciones rápidas</span><span class="small muted">Servicios al instante</span></div>
    <div class="actions">
      <button class="action" data-go="#/clasificar"><div class="ic">${I.scan(20)}</div><b>Clasificar residuo</b><span>Identifícalo con la cámara</span></button>
      <button class="action" data-go="#/solicitar"><div class="ic">${I.truck(20)}</div><b>Solicitar recojo</b><span>Directo a tu puerta</span></button>
      <button class="action" data-go="#/rutas"><div class="ic">${I.pin(20)}</div><b>Recicladores</b><span>Cerca de ti hoy</span></button>
      <button class="action" data-go="#/impacto"><div class="ic">${I.leaf(20)}</div><b>Mi impacto</b><span>Kg, EcoPuntos y canjes</span></button>
    </div>
    <div class="banner">${I.leaf(18)}<span><b>Cada kilo dignifica el trabajo.</b> Tus entregas apoyan a recicladores formalizados de Trujillo.</span></div>`)
  };
}

function bottleData() {
  const s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 420"><defs><linearGradient id="b" x1="0" x2="1"><stop offset="0" stop-color="#9fc7e6" stop-opacity=".55"/><stop offset=".5" stop-color="#e8f4fb" stop-opacity=".9"/><stop offset="1" stop-color="#8bb8da" stop-opacity=".55"/></linearGradient><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b4a3a"/><stop offset="1" stop-color="#2e2620"/></linearGradient></defs><rect width="400" height="420" fill="url(#bg)"/><rect y="330" width="400" height="90" fill="#3b3028"/><rect x="170" y="60" width="60" height="30" rx="6" fill="#2c7be5"/><path d="M175 90 h50 v30 c0 10 25 25 25 55 v170 c0 14-10 20-24 20 h-52 c-14 0-24-6-24-20 V175 c0-30 25-45 25-55z" fill="url(#b)" stroke="#cfe6f5" stroke-width="2"/><rect x="152" y="200" width="96" height="60" rx="4" fill="#fff" opacity=".85"/><text x="200" y="228" text-anchor="middle" font-family="Arial" font-weight="700" font-size="16" fill="#2c7be5">AGUA</text><text x="200" y="248" text-anchor="middle" font-family="Arial" font-weight="700" font-size="14" fill="#2c7be5">CLARA</text></svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
}

function vClasificar() {
  const s = ui.scan;
  const m = s && s.mat ? MATS[s.mat] : null;
  let cam;
  if (!s) cam = `<div class="camera"><div class="placeholder">${I.camera(42)}<div class="strong">Toma o sube una foto del residuo</div><div class="xs">La IA sugiere el material; tú confirmas</div></div><div class="tag">● IA VISIÓN LISTA</div></div>`;
  else cam = `<div class="camera"><img src="${s.img}" alt="Residuo"><div class="frame"></div>${s.busy ? '<div class="scan"></div><div class="hint">Analizando…</div>' : `<div class="match">✓ ${s.conf} % coincidencia</div><div class="hint">Mantén el objeto dentro del recuadro</div>`}<div class="tag">● IA VISIÓN ACTIVA</div></div>`;
  return {
    kicker: 'Clasificador IA', title: 'Clasificar residuo', back: '#/inicio',
    right: `<span class="pill lav">Lote: ${P().lote.length}</span>`,
    html: cols(`
    ${cam}
    <input id="file" type="file" accept="image/*" capture="environment" class="hidden">
    <div class="btn-row"><button class="btn" data-act="pickFile">${I.camera(16)} Tomar o subir foto</button><button class="btn soft" data-act="sample">Usar ejemplo</button></div>`, `
    ${m && !s.busy ? `
    <section class="card">
      <div class="row"><div class="avatar g lg">${I.logo(22)}</div><div class="grow"><div class="label">Material detectado</div><b style="font-size:20px">${m.name}</b><div class="small muted">${m.cat}</div></div><span class="pill">${s.conf} % certeza</span></div>
      <div class="two" style="margin-top:12px">
        <div class="tile gold"><div class="xs strong" style="color:#7a5300">EcoValor</div><b style="font-size:22px;color:#7a5300">+${m.pts}</b> <span class="xs">pts ${m.ptsUnit}</span></div>
        <div class="tile lav"><div class="xs strong" style="color:#3a46a8">Destino en Trujillo</div><b>${m.dest}</b><div class="xs muted">${m.destSub}</div></div>
      </div>
    </section>
    <section class="card">
      <div class="between" style="margin-bottom:10px"><b>¿Es correcto? Elige el material</b></div>
      <div class="chips">${Object.entries(MATS).map(([k, v]) => `<button class="chip-btn ${s.mat === k ? 'on' : ''}" data-act="setMat" data-arg="${k}">${v.short}</button>`).join('')}</div>
      <div class="between" style="margin-top:14px"><div><b>Cantidad</b><div class="xs muted">${m.unit}</div></div><div class="stepper"><button data-act="qty" data-arg="-1">−</button><b>${s.qty}</b><button data-act="qty" data-arg="1">+</button></div></div>
    </section>
    <section class="card">
      <div class="between" style="margin-bottom:10px"><b>Preparación sugerida</b><span class="xs muted">Recicla Trujillo</span></div>
      <ol class="steps">${m.steps.map((st, i) => `<li><span class="n">${i + 1}</span><div><b class="small">${st[0]}</b><div class="xs muted">${st[1]}</div></div></li>`).join('')}</ol>
    </section>
    <button class="btn" data-act="addLote">${I.plus(16)} Agregar al lote de recojo</button>
    <p class="xs muted" style="text-align:center">La IA solo sugiere; el reciclador confirma el material y el peso.</p>` : `<div class="card empty desk-only">${I.scan(36)}<br><br>Toma o sube una foto, o usa el ejemplo, para ver el material detectado, su EcoValor y cómo prepararlo.</div>`}`),
    after: () => {
      const f = $('#file');
      if (f) f.onchange = () => {
        const file = f.files[0];
        if (!file) return;
        const rd = new FileReader();
        rd.onload = () => analyze(rd.result);
        rd.readAsDataURL(file);
      };
    }
  };
}

function analyze(img, forced) {
  const keys = Object.keys(MATS);
  const mat = forced || keys[db.scanCount % keys.length];
  db.scanCount++;
  save();
  ui.scan = { img, busy: true, mat, conf: MATS[mat].conf, qty: MATS[mat].unit === 'kg' ? 2 : 6 };
  render();
  setTimeout(() => { if (ui.scan) { ui.scan.busy = false; render(); } }, 1500);
}

function vRutas() {
  const sel = ui.pick;
  const r = RECYCLERS[sel];
  return {
    kicker: 'ReCiclo Trujillo', title: 'Recicladores y rutas',
    right: `<button class="avatar" data-act="logout" title="Cerrar sesión">${me().short}</button>`,
    html: cols(`
    ${mapSvg(sel)}`, `
    <section class="card sel">
      <div class="row"><div class="avatar g lg">${r.short}</div><div class="grow"><b>${r.name}</b><div class="small muted">${r.asoc}</div><div class="small strong green">A ${r.dist} · ${r.place}</div></div><span class="rating">★ ${r.rating}</span></div>
      <div class="inner" style="margin-top:12px">
        <div class="between small"><b>Capacidad del motofurgón</b><b class="green">${r.cap} % disponible</b></div>
        <div class="progress" style="margin:8px 0 10px"><i style="width:${r.cap}%"></i></div>
        <div class="chips"><span class="xs muted">Acepta:</span>${['Cartón', 'Plástico PET', 'Vidrio', 'Metales'].map(x => `<span class="pill lav">${x}</span>`).join('')}</div>
      </div>
      <button class="btn" style="margin-top:12px" data-act="requestFrom" data-arg="${sel}">Solicitar parada en mi puerta</button>
      <button class="btn soft" style="margin-top:8px" data-act="carnet" data-arg="${sel}">Ver perfil y carnet formal</button>
    </section>
    <div class="list">${Object.entries(RECYCLERS).filter(([k]) => k !== sel).map(([k, x]) => `
      <button class="card row" style="text-align:left" data-act="pickRec" data-arg="${k}"><div class="avatar g lg">${x.short}</div><div class="grow"><b>${x.name}</b><div class="small muted">${x.asoc}</div><div class="small strong green">A ${x.dist} · ${x.place}</div></div><span class="rating">★ ${x.rating}</span></button>`).join('')}</div>`)
  };
}

function vSolicitar() {
  return {
    kicker: 'Recojo a domicilio', title: 'Solicitar recojo', back: '#/inicio',
    html: cols(`
    ${loteHtml()}
    ${mapSvg(ui.pick)}`, `
    <div class="section-title" style="font-size:16px">Elige reciclador formalizado</div>
    <div class="list">${Object.entries(RECYCLERS).map(([k, r]) => `
      <button class="card row ${ui.pick === k ? 'sel' : ''}" style="text-align:left" data-act="pickRec" data-arg="${k}"><div class="avatar g lg">${r.short}</div><div class="grow"><b>${r.name}</b><div class="small muted">Carnet ${r.carnet} · ${r.dist} · ★ ${r.rating}</div></div><span class="radio ${ui.pick === k ? 'on' : ''}"></span></button>`).join('')}</div>
    <div class="section-title" style="font-size:16px">Día</div>
    <div class="seg">${['Hoy', 'Mañana', 'Sábado'].map(d => `<button class="${ui.day === d ? 'on' : ''}" data-act="day" data-arg="${d}">${d}</button>`).join('')}</div>
    <div class="section-title" style="font-size:16px">Franja horaria</div>
    <div class="seg">${['7:00–9:00', '9:00–11:00', '14:00–16:00'].map(d => `<button class="${ui.slot === d ? 'on' : ''}" data-act="slot" data-arg="${d}">${d}</button>`).join('')}</div>
    <label class="field"><span>Indicaciones para el reciclador</span><textarea id="note" rows="2" placeholder="Ej.: tocar el timbre del 2.º piso">${esc(ui.note)}</textarea></label>
    <button class="btn" data-act="confirmRequest" ${P().lote.length ? '' : 'disabled'}>${I.check(16)} Confirmar solicitud</button>`),
    after: () => { const n = $('#note'); if (n) n.oninput = () => { ui.note = n.value; }; }
  };
}

function vSeguimiento() {
  const r = myActive() || db.requests.filter(x => x.owner === session.email).slice(-1)[0];
  if (!r) return { kicker: 'Seguimiento', title: 'Tu recojo', back: '#/inicio', html: `<div class="card empty">No tienes recojos. <br><br><button class="btn" data-go="#/solicitar">Solicitar recojo</button></div>` };
  const rec = r.rec ? RECYCLERS[r.rec] : null;
  const tl = STEPS.map((s, i) => {
    const cls = i < r.status ? 'done' : i === r.status ? 'done now' : 'pending';
    let sub = s[1];
    if (i === 0) sub = r.items;
    if (i === 1 && rec) sub = `${rec.name} aceptó tu recojo`;
    if (i === 3 && r.real) sub = `Peso real ${num(r.real)} kg · EcoTicket QR emitido`;
    return `<li class="${cls}"><span class="b"></span><b>${s[0]}</b><span>${sub}</span></li>`;
  }).join('');
  return {
    kicker: 'Seguimiento', title: 'Tu recojo en curso', back: '#/inicio',
    html: cols(`
    <div class="card"><div class="between" style="margin-bottom:8px"><b>Tu lote de recojo</b><span class="xs muted">${r.id}</span></div><div class="small">${esc(r.items)}</div>${r.note ? `<div class="xs muted" style="margin-top:6px">Indicaciones: ${esc(r.note)}</div>` : ''}</div>
    ${mapSvg(r.rec || ui.pick, r.rec)}
    <section class="hero row" style="padding:16px"><div class="avatar lg" style="background:#fff;color:#1f4d31">${rec ? rec.short : '…'}</div><div class="grow"><div class="xs" style="opacity:.85">Código ${r.id} · ${r.day} · ${r.slot}</div><b style="font-size:18px">${rec ? rec.name : 'Esperando aceptación'}</b><div class="small" style="opacity:.85">${['Visible para recicladores de la zona', 'Solicitud aceptada', 'En camino a tu dirección', 'Recojo completado', 'Material valorizado'][r.status]}</div></div></section>`, `
    <section class="card"><b style="display:block;margin-bottom:14px">Trazabilidad del material</b><ul class="timeline">${tl}</ul></section>
    <div class="btn-row"><button class="btn soft" data-act="call">${I.phone(16)} Llamar</button>${r.status >= 3 ? `<button class="btn" data-act="showTicket" data-arg="${r.id}">${I.qr(16)} Ver EcoTicket</button>` : `<button class="btn" data-go="#/inicio">Volver al inicio</button>`}</div>
    <p class="xs muted" style="text-align:center">El estado se actualiza cuando el reciclador y el centro de acopio confirman cada paso.</p>`)
  };
}

function vImpacto() {
  const max = Math.max(1, ...P().months.map(m => m[1] + m[2]));
  const confirmed = P().months.reduce((a, m) => a + m[1], 0);
  const declared = P().months.reduce((a, m) => a + m[1] + m[2], 0);
  const mine = db.requests.filter(r => r.owner === session.email);
  const rewards = [['S/ 5 de descuento en bodega aliada', 200, 'Bodegas de Víctor Larco'], ['Kit de bolsas para separar', 300, 'Recicla Trujillo'], ['Planta nativa para tu casa', 500, 'Municipalidad de Trujillo']];
  return {
    kicker: 'ReCiclo Trujillo', title: 'Mi impacto', icon: I.leaf(20),
    right: `<span class="pill gold">${P().points} pts</span>`,
    html: cols(`
    <div class="kpi3"><div class="card dark"><b>${num(declared)}</b><span>kg recuperados</span></div><div class="card"><b>${P().pickups}</b><span>recojos</span></div><div class="card"><b>${declared ? Math.round(confirmed / declared * 100) : 0} %</b><span>confirmado</span></div></div>
    <section class="card">
      <div class="between"><b>Kg por mes</b><div class="legend"><span><i style="background:#2d6a45"></i>Confirmado</span><span><i style="background:#b9dcc4"></i>Declarado</span></div></div>
      <div class="bars">${P().months.map(m => `<div><div class="stack"><span class="d" style="height:${m[2] / max * 120}px"></span><span class="c" style="height:${m[1] / max * 120}px"></span></div><small>${m[0]}</small></div>`).join('')}</div>
    </section>
    <div class="banner">${I.bldg(18)}<span>Tu barrio va <b>2.º</b> en ${me().place.split(',')[0]} este mes. Tu aporte suma al avance de tu zona.</span></div>`, `
    <div class="section-title">Canjear beneficios</div>
    <div class="list">${rewards.map(([t, p, s], i) => {
      const done = P().redeemed.includes(i);
      return `<div class="card between"><div class="grow"><b>${t}</b><div class="small muted">${p} pts · ${s}</div></div>${done ? '<span class="pill">Canjeado</span>' : P().points >= p ? `<button class="btn sm" data-act="redeem" data-arg="${i}">Canjear</button>` : `<span class="small muted">Faltan ${p - P().points} pts</span>`}</div>`;
    }).join('')}</div>
    <div class="section-title">EcoTickets e historial</div>
    <div class="list">
      ${mine.slice().reverse().map(r => `<div class="card between"><div class="grow"><b>${esc(r.items)}</b><div class="small muted">${r.id} · ${r.rec ? RECYCLERS[r.rec].name : 'sin asignar'}</div></div>${r.status >= 3 ? `<button class="pill" data-act="showTicket" data-arg="${r.id}">EcoTicket</button>` : '<span class="pill warn">Pendiente</span>'}</div>`).join('')}
      ${P().history.map(h => `<div class="card between"><div class="grow"><b>${h.t}</b><div class="small muted">${h.s}</div></div><span class="pill">+${h.pts} pts</span></div>`).join('')}
    </div>
    <button class="btn soft mob-only" data-act="logout">${I.logout(16)} Cerrar sesión</button>`)
  };
}

function zoneRequests() {
  return db.requests.filter(r => r.status === 0 || (r.status < 4 && r.rec === 'manuel'));
}

function vRuta() {
  const u = me();
  const reqs = zoneRequests();
  const fresh = reqs.filter(r => r.status === 0).length;
  return {
    kicker: 'Modo reciclador', title: 'Mi ruta de hoy', icon: I.truck(20),
    right: `<button class="avatar g" data-act="logout" title="Cerrar sesión">${u.short}</button>`,
    html: cols(`
    <section class="card">
      <div class="row"><div class="avatar g lg">${u.short}</div><div class="grow"><b style="font-size:18px">${u.name}</b> <span class="pill dark" style="font-size:10px">SEGAT #412</span><div class="small muted">${u.place}</div></div></div>
      <div class="inner between" style="margin-top:12px"><div><b class="small"><span class="dot"></span> ${db.rec.service ? 'En servicio en ruta' : 'Fuera de servicio'}</b><div class="xs muted">${db.rec.service ? 'Recibiendo solicitudes de tu zona' : 'No recibirás nuevas solicitudes'}</div></div><button class="switch ${db.rec.service ? 'on' : ''}" data-act="service"></button></div>
    </section>
    <div class="kpi3"><div class="card"><b>${num(db.rec.kg)} <small class="xs">kg</small></b><span>pesados hoy</span></div><div class="card"><b>${db.rec.done}<small class="xs">/${db.rec.total}</small></b><span>recojos</span></div><div class="card"><b>S/ ${num(db.rec.income, 2)}</b><span>ingreso hoy</span></div></div>
    <div class="banner" style="background:var(--lav);color:var(--lav-ink)">${I.nav(16)}<span class="grow">Sector: <b>Víctor Larco · Urb. San Andrés</b></span><span class="pill dark">GPS activo</span></div>`, `
    <div class="between"><span class="section-title">Solicitudes en tu zona</span><span class="pill">${fresh} nuevas</span></div>
    <div class="list">${!db.rec.service ? '<div class="card empty">Activa el servicio para ver solicitudes.</div>' : reqs.length ? reqs.map(r => recCard(r)).join('') : '<div class="card empty">No hay solicitudes pendientes en tu zona.</div>'}</div>`)
  };
}

function recCard(r) {
  const actions = [
    `<button class="btn" data-act="accept" data-arg="${r.id}">${I.check(16)} Aceptar solicitud</button>`,
    `<button class="btn" data-act="navigate" data-arg="${r.id}">${I.nav(16)} Navegar al punto</button>`,
    `<button class="btn" data-act="weigh" data-arg="${r.id}">${I.qr(16)} Registrar pesaje y EcoTicket QR</button>`,
    r.delivered ? `<div class="banner warn">${I.truck(16)} Pre-aviso enviado al centro de acopio. Esperando registro de ingreso.</div>` : `<button class="btn" data-act="deliver" data-arg="${r.id}">${I.bldg(16)} Entregar en centro de acopio</button>`
  ][r.status];
  return `<section class="card">
    <div class="row" style="margin-bottom:8px"><span class="pill dark">${r.near}</span><span class="pill warn">${r.status === 0 ? r.slot : ['', 'Aceptada', 'En camino', 'Pesado'][r.status]}</span></div>
    <div class="between"><div class="grow"><b style="font-size:17px">${esc(r.addr)}</b><div class="small muted">${esc(r.who)}</div></div><div class="kg">${num(r.real || r.kg, 0)}<small>kg ${r.real ? 'real' : 'aprox.'}</small></div></div>
    <div class="inner small" style="margin:10px 0">${esc(r.items)}${r.note ? ` · ${esc(r.note)}` : ''}</div>
    <div class="row">${actions}${r.status < 3 ? `<button class="btn soft sm" style="padding:14px" data-act="call">${I.phone(16)}</button>` : ''}</div>
  </section>`;
}

function vMapaRec() {
  return {
    kicker: 'Modo reciclador', title: 'Mapa de la zona', icon: I.pin(20),
    html: cols(`${mapSvg('manuel', 'manuel')}`, `
    <div class="section-title">Puntos de la ruta</div>
    <div class="list">${zoneRequests().map(r => `<div class="card row"><div class="avatar">${I.pin(18)}</div><div class="grow"><b>${esc(r.addr)}</b><div class="small muted">${r.near} · ${num(r.real || r.kg, 0)} kg</div></div></div>`).join('') || '<div class="card empty">Sin puntos pendientes.</div>'}
      <div class="card row"><div class="avatar g">${I.bldg(18)}</div><div class="grow"><b>Centro de acopio SEGAT España</b><div class="small muted">Recepción 8:00–17:00 · cartón, PET, vidrio, metales</div></div></div>
    </div>`)
  };
}

function vIngresos() {
  const done = db.requests.filter(r => r.rec === 'manuel' && r.status >= 3);
  return {
    kicker: 'Modo reciclador', title: 'Ingresos', icon: I.cash(20),
    html: cols(`
    <div class="kpi3"><div class="card dark"><b>S/ ${num(db.rec.income, 2)}</b><span>hoy</span></div><div class="card"><b>S/ 412</b><span>este mes</span></div><div class="card"><b>${num(db.rec.kg)}</b><span>kg hoy</span></div></div>
    <div class="banner">${I.leaf(18)}<span>Precios referenciales por kg: cartón S/ 0,35 · PET S/ 0,80 · vidrio S/ 0,15 · aluminio S/ 3,20. El precio final lo acuerda el centro de acopio.</span></div>`, `
    <div class="section-title">EcoTickets emitidos</div>
    <div class="list">${done.length ? done.map(r => `<div class="card between"><div class="grow"><b>${r.id} · ${num(r.real)} kg</b><div class="small muted">${esc(r.who)}</div></div><button class="pill" data-act="showTicket" data-arg="${r.id}">Ver QR</button></div>`).join('') : '<div class="card empty">Aún no emites EcoTickets hoy.</div>'}</div>`)
  };
}

function qrHtml(id) {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const cells = [];
  for (let y = 0; y < 11; y++) for (let x = 0; x < 11; x++) {
    const corner = (x < 3 && y < 3) || (x > 7 && y < 3) || (x < 3 && y > 7);
    let on;
    if (corner) on = true;
    else { h = (h * 1103515245 + 12345) >>> 0; on = (h >> 16) % 2 === 0; }
    cells.push(`<i class="${on ? '' : 'w'}"></i>`);
  }
  return `<div class="qr">${cells.join('')}</div>`;
}

function ticketSheet(id) {
  const r = db.requests.find(x => x.id === id);
  const pts = Math.round(r.real * 8);
  openModal(`
    <h3>EcoTicket #${r.id.replace('RT-', 'T-')}</h3>
    <p class="small muted" style="text-align:center">El usuario escanea este código para confirmar la entrega y recibir sus EcoPuntos.</p>
    ${qrHtml(r.id)}
    <div class="inner between small"><span>${esc(r.who.split('·')[0])} · ${num(r.real)} kg</span><b>S/ ${num(r.real * 0.4, 2)} · +${pts} pts</b></div>
    <button class="btn" data-act="closeModal">Listo</button>`);
  bindModal();
}
function bindModal() {
  document.querySelectorAll('#modal [data-act]').forEach(b => b.onclick = e => ACT[b.dataset.act](b.dataset.arg, e));
}

function panel(view, sub) {
  const u = me();
  const isMuni = view === 'muni';
  const nav = isMuni
    ? [['resumen', 'Resumen'], ['zonas', 'Zonas y rutas'], ['llegadas', 'Llegadas al acopio'], ['recicladores', 'Recicladores'], ['reportes', 'Reportes MINAM']]
    : [['resumen', 'Resumen'], ['llegadas', 'Pre-avisos de llegada'], ['recicladores', 'Recicladores proveedores'], ['reportes', 'Exportar ingresos']];
  if (!nav.some(n => n[0] === sub)) sub = 'resumen';
  const body = (isMuni ? MUNI : ACOPIO)[sub]();
  $('#app').innerHTML = `
  <div class="panel">
    <aside class="side">
      <div class="brand"><div class="brand-logo">${I.logo(22)}</div><div><b>ReCiclo Trujillo</b><small>Panel de gestión</small></div></div>
      <nav>${nav.map(([k, l]) => `<button class="${sub === k ? 'on' : ''}" data-go="#/${view}/${k}">${l}</button>`).join('')}</nav>
      <div class="who">${u.name} · ${u.place}<br><button data-act="logout">Cerrar sesión</button></div>
    </aside>
    <main class="main">
      <div class="main-head">
        <div><h1>${body.title}</h1><p>Datos ilustrativos para el prototipo · actualizado hace 5 min</p></div>
        <div class="row" style="flex-wrap:wrap">
          <div class="panel-switch"><button class="${isMuni ? 'on' : ''}" data-go="#/muni/resumen">Municipalidad</button><button class="${!isMuni ? 'on' : ''}" data-go="#/acopio/resumen">Centro de acopio</button></div>
          <button class="btn sm" style="padding:12px 16px" data-act="${isMuni ? 'exportMuni' : 'exportAcopio'}">${isMuni ? 'Exportar reporte MINAM' : 'Exportar ingresos'}</button>
          <button class="btn soft sm" style="padding:12px 14px" data-act="logout" title="Cerrar sesión">${I.logout(16)}</button>
        </div>
      </div>
      ${body.html}
    </main>
  </div>`;
  bind();
}

function districtTable(extra) {
  return `<div class="scroll-x"><table class="table"><thead><tr><th>Distrito</th><th>Avance</th><th>Confirmado</th><th>Hogares activos</th><th>Recicladores</th>${extra ? '<th>Pendientes</th>' : ''}</tr></thead><tbody>
  ${db.districts.map((d, i) => `<tr><td class="strong">${d.n}</td><td><div class="dbar"><i class="dd" style="width:${d.d / 1300 * 100}%"></i><i class="cc" style="width:${d.c / 1300 * 100}%"></i></div></td><td>${num(d.c, 0)} kg <span class="muted">de ${num(d.d, 0)}</span></td><td>${d.h}</td><td>${d.r}</td>${extra ? `<td>${i === 0 ? db.requests.filter(r => r.status < 3).length : [3, 5, 2][i - 1]}</td>` : ''}</tr>`).join('')}
  </tbody></table></div>`;
}

const MUNI = {
  resumen: () => {
    const c = db.districts.reduce((a, d) => a + d.c, 0);
    const d = db.districts.reduce((a, x) => a + x.d, 0);
    return {
      title: 'Resumen de noviembre 2026', html: `
      <div class="kpis">
        <div class="card"><span>Kg confirmados en el mes</span><b>${num(c, 0)}</b><em>${Math.round(c / d * 100)} % de lo declarado</em></div>
        <div class="card"><span>Recojos con confirmación digital</span><b>91 %</b><em>Meta: 85 %</em></div>
        <div class="card"><span>Tiempo medio solicitud → recojo</span><b>19 h</b><em>Dentro de la franja: 88 %</em></div>
        <div class="card"><span>Hogares y negocios activos</span><b>974</b><em>64 % repite en el mes</em></div>
      </div>
      <section class="card"><div class="between" style="margin-bottom:8px"><b style="font-size:17px">Material por distrito: declarado frente a confirmado</b><div class="legend"><span><i style="background:#2d6a45"></i>Confirmado por reciclador</span><span><i style="background:#b9dcc4"></i>Solo declarado</span></div></div>
      ${districtTable()}
      <div class="banner warn" style="margin-top:12px"><span><b>Sugerencia de ruteo:</b> La Esperanza concentra solicitudes de 9:00 a 11:00 y tiene menos recicladores; conviene reforzar esa franja.</span></div></section>`
    };
  },
  zonas: () => ({
    title: 'Zonas y rutas', html: `<section class="card">${districtTable(true)}</section>
    <div class="kpis">${[['Víctor Larco', '9:00–11:00'], ['El Porvenir', '7:00–9:00'], ['La Esperanza', '9:00–11:00'], ['Florencia de Mora', '14:00–16:00']].map(([z, f]) => `<div class="card"><span>${z}</span><b style="font-size:22px">${f}</b><em>Franja con más solicitudes</em></div>`).join('')}</div>`
  }),
  llegadas: () => ({ title: 'Llegadas al centro de acopio', html: `<section class="card">${arrivalsTable(false)}</section>` }),
  recicladores: () => ({ title: 'Recicladores formalizados', html: `<section class="card">${recTable()}</section>` }),
  reportes: () => ({
    title: 'Reportes MINAM', html: `<section class="card"><b>Reporte mensual de valorización</b><p class="small muted" style="margin:8px 0 14px">Incluye kg declarados y confirmados por distrito, recicladores activos y hogares participantes, listo para el reporte del programa de segregación.</p><button class="btn sm" data-act="exportMuni">Descargar CSV</button></section>`
  })
};

const ACOPIO = {
  resumen: () => {
    const pre = db.arrivals.filter(a => !a.ok);
    return {
      title: 'Resumen de noviembre 2026', html: `
      <div class="kpis">
        <div class="card"><span>Llegadas pre-avisadas hoy</span><b>${db.arrivals.length}</b><em>${num(pre.reduce((a, x) => a + x.kg, 0))} kg por recibir</em></div>
        <div class="card"><span>Material limpio recibido</span><b>87 %</b><em>Mejor calidad que el mes pasado</em></div>
        <div class="card"><span>Ingresos con origen trazado</span><b>100 %</b><em>Listos para certificado</em></div>
        <div class="card"><span>Recicladores proveedores</span><b>18</b><em>12 con entregas semanales</em></div>
      </div>
      <section class="card"><b style="font-size:17px;display:block;margin-bottom:6px">Pre-avisos de llegada · Centro de acopio SEGAT España</b>${arrivalsTable(true)}
      <div class="banner" style="margin-top:12px">Cada ingreso queda vinculado al hogar o negocio de origen, para emitir certificados de trazabilidad a las comercializadoras.</div></section>`
    };
  },
  llegadas: () => ({ title: 'Pre-avisos de llegada', html: `<section class="card">${arrivalsTable(true)}</section>` }),
  recicladores: () => ({ title: 'Recicladores proveedores', html: `<section class="card">${recTable()}</section>` }),
  reportes: () => ({ title: 'Exportar ingresos', html: `<section class="card"><b>Ingresos del día</b><p class="small muted" style="margin:8px 0 14px">Descarga los ingresos registrados con su reciclador, material, peso y origen.</p><button class="btn sm" data-act="exportAcopio">Descargar CSV</button></section>` })
};

function arrivalsTable(actions) {
  return `<div class="scroll-x"><table class="table"><thead><tr><th>Llega</th><th>Reciclador</th><th>Material</th><th>Cantidad</th><th>Estado</th><th>Acción</th></tr></thead><tbody>
  ${db.arrivals.map((a, i) => `<tr><td class="strong">${a.time}</td><td>${a.rec}${a.id ? ` <span class="pill lav">${a.id}</span>` : ''}</td><td>${a.mat}</td><td>${num(a.kg)} kg</td><td><span class="pill ${a.st === 'Limpio' ? '' : 'warn'}">${a.st}</span></td>
  <td>${a.ok ? '<b class="green small">Recibido · trazado</b>' : actions ? `<button class="btn sm" data-act="receive" data-arg="${i}">Registrar ingreso</button>` : '<span class="small muted">En camino</span>'}</td></tr>`).join('')}
  </tbody></table></div>`;
}

function recTable() {
  const rows = Object.values(RECYCLERS).map(r => [r.name, r.asoc, r.carnet, r.rating]).concat([['Rosa Chávez', 'Asoc. Recicla Trujillo', 'SEGAT #402', '4,6'], ['Jorge Vargas', 'Asoc. El Porvenir Limpio', 'SEGAT #367', '4,5']]);
  return `<div class="scroll-x"><table class="table"><thead><tr><th>Reciclador</th><th>Asociación</th><th>Carnet</th><th>Calificación</th><th>Estado</th></tr></thead><tbody>
  ${rows.map((r, i) => `<tr><td class="strong">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td><span class="rating">★ ${r[3]}</span></td><td><span class="pill ${i < 3 ? '' : 'lav'}">${i < 3 ? 'En ruta' : 'Disponible'}</span></td></tr>`).join('')}
  </tbody></table></div>`;
}

function downloadCsv(name, rows) {
  const csv = '﻿' + rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(';')).join('\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  a.download = name;
  a.click();
  URL.revokeObjectURL(a.href);
  toast('Reporte descargado');
}

const nowTime = () => new Date().toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit', hour12: false });

const ACT = {
  logout,
  switch: role => switchTo(role),
  call: () => toast('Llamando al reciclador… (simulado)'),
  closeModal,
  pickFile: () => $('#file').click(),
  sample: () => analyze(bottleData(), 'pet'),
  setMat: k => { ui.scan.mat = k; ui.scan.conf = MATS[k].conf; ui.scan.qty = MATS[k].unit === 'kg' ? 2 : 6; render(); },
  qty: d => { ui.scan.qty = Math.max(1, ui.scan.qty + Number(d)); render(); },
  addLote: () => {
    const m = MATS[ui.scan.mat];
    const q = ui.scan.qty;
    const kg = +(q * m.kgu).toFixed(2);
    const label = m.unit === 'kg' ? `${m.short} · aprox. ${q} kg` : `${m.short} · ${q} ${m.unit}`;
    const ex = P().lote.find(l => l.mat === ui.scan.mat);
    if (ex) { ex.qty += q; ex.kg = +(ex.kg + kg).toFixed(2); ex.label = m.unit === 'kg' ? `${m.short} · aprox. ${ex.qty} kg` : `${m.short} · ${ex.qty} ${m.unit}`; }
    else P().lote.push({ mat: ui.scan.mat, qty: q, label, kg });
    P().kgReg = +(P().kgReg + kg).toFixed(1);
    save();
    ui.scan = null;
    toast(`${label} agregado al lote`);
    go('#/solicitar');
  },
  pickRec: k => { ui.pick = k; render(); },
  requestFrom: k => { ui.pick = k; go('#/solicitar'); },
  carnet: k => {
    const r = RECYCLERS[k];
    openModal(`<h3>Carnet de reciclador formalizado</h3><div class="row"><div class="avatar g lg">${r.short}</div><div class="grow"><b>${r.name}</b><div class="small muted">${r.asoc}</div></div><span class="rating">★ ${r.rating}</span></div>
      <div class="inner small"><div class="between"><span>Carnet</span><b>${r.carnet}</b></div><div class="between" style="margin-top:6px"><span>Acreditación</span><b>SEGAT Trujillo · vigente</b></div><div class="between" style="margin-top:6px"><span>EPP y balanza</span><b>Calibrada</b></div></div>
      <button class="btn" data-act="closeModal">Cerrar</button>`);
    bindModal();
  },
  day: d => { ui.day = d; render(); },
  slot: s => { ui.slot = s; render(); },
  confirmRequest: () => {
    if (!P().lote.length) return;
    const id = 'RT-' + (20482 + db.requests.length);
    db.requests.push({
      id, owner: session.email, who: `${me().name.split(' ')[0]} ${(me().name.split(' ')[1] || '').charAt(0)}. (${me().kind || 'hogar'})`, addr: me().addr || 'Trujillo',
      items: P().lote.map(l => l.label.replace(' · ', ' ')).join(' · '), kg: +P().lote.reduce((a, l) => a + l.kg, 0).toFixed(1),
      rec: ui.pick, day: ui.day, slot: ui.slot, note: ui.note.trim(), status: 0, real: null, near: 'A 250 m'
    });
    P().lote = [];
    ui.note = '';
    save();
    toast(`Solicitud ${id} enviada a ${RECYCLERS[ui.pick].name}`);
    go('#/seguimiento');
  },
  showTicket: id => ticketSheet(id),
  redeem: i => {
    const cost = [200, 300, 500][i];
    if (P().points < cost) return;
    P().points -= cost;
    P().redeemed.push(Number(i));
    save();
    toast('Beneficio canjeado');
    render();
  },
  service: () => { db.rec.service = !db.rec.service; save(); render(); },
  accept: id => { const r = db.requests.find(x => x.id === id); r.status = 1; r.rec = 'manuel'; db.rec.total++; save(); toast('Solicitud aceptada'); render(); },
  navigate: id => { const r = db.requests.find(x => x.id === id); r.status = 2; save(); toast('Navegando al punto… el usuario ve que vas en camino'); render(); },
  weigh: id => {
    const r = db.requests.find(x => x.id === id);
    openModal(`<h3>Pesaje y confirmación</h3><p class="small muted" style="text-align:center">${esc(r.items)}</p>
      <label class="field"><span>Peso real en balanza (kg)</span><input id="kgReal" type="number" step="0.1" min="0.1" value="${num(r.kg).replace(',', '.')}"></label>
      <label class="field"><span>Estado del material</span><select id="cond"><option>Limpio</option><option>Con restos</option></select></label>
      <button class="btn" data-act="confirmWeigh" data-arg="${id}">${I.qr(16)} Confirmar y emitir EcoTicket</button><button class="btn soft" data-act="closeModal">Cancelar</button>`);
    bindModal();
  },
  confirmWeigh: id => {
    const r = db.requests.find(x => x.id === id);
    const kg = parseFloat($('#kgReal').value);
    if (!(kg > 0)) return toast('Ingresa un peso válido');
    r.real = +kg.toFixed(1);
    r.cond = $('#cond').value;
    r.status = 3;
    db.rec.kg = +(db.rec.kg + r.real).toFixed(1);
    db.rec.done++;
    db.rec.income = +(db.rec.income + r.real * 0.4).toFixed(2);
    const op = db.profiles[r.owner];
    if (op) {
      op.points += Math.round(r.real * 8);
      op.kgConf = +(op.kgConf + r.real).toFixed(1);
      op.pickups++;
      op.months[5][1] = +(op.months[5][1] + r.real).toFixed(1);
    }
    save();
    closeModal();
    render();
    ticketSheet(id);
  },
  deliver: id => {
    const r = db.requests.find(x => x.id === id);
    r.delivered = true;
    db.arrivals.push({ id: r.id, time: nowTime(), rec: 'Manuel Rodríguez', mat: r.items.split(' · ')[0], kg: r.real, st: r.cond || 'Limpio', ok: false });
    save();
    toast('Pre-aviso enviado al centro de acopio');
    render();
  },
  receive: i => {
    const a = db.arrivals[i];
    a.ok = true;
    if (a.id) {
      const r = db.requests.find(x => x.id === a.id);
      if (r) r.status = 4;
      db.districts[0].c += a.kg;
      db.districts[0].d += a.kg;
    }
    save();
    toast('Ingreso registrado y vinculado al origen');
    render();
  },
  exportMuni: () => downloadCsv('reporte-minam-reciclo.csv', [['Distrito', 'Kg declarados', 'Kg confirmados', 'Hogares activos', 'Recicladores']].concat(db.districts.map(d => [d.n, d.d, d.c, d.h, d.r]))),
  exportAcopio: () => downloadCsv('ingresos-acopio-reciclo.csv', [['Hora', 'Reciclador', 'Codigo', 'Material', 'Kg', 'Estado', 'Recibido']].concat(db.arrivals.map(a => [a.time, a.rec, a.id || '', a.mat, a.kg, a.st, a.ok ? 'Si' : 'No'])))
};

$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
window.addEventListener('hashchange', render);
render();
