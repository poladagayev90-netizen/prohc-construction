(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) document.documentElement.classList.add('reduced');

  /* ---------- i18n ---------- */
  const ES = {
    demo: 'Demo conceptual de SpeakLab. Lo marcado <mark>por confirmar</mark> espera los datos del dueño.',
    'nav.services': 'Servicios', 'nav.finish': 'Niveles de acabado', 'nav.work': 'Trabajos', 'nav.area': 'Zona',
    'cta.estimate': 'Presupuesto gratis', 'cta.estimate2': 'Pida un presupuesto gratis', 'cta.call': 'Llamar al (516) 849-6454',
    'hero.where': 'Equipo de drywall de Jackson Heights, Queens',
    'hero.h1': 'Paredes tan lisas que la pintura no tiene nada que esconder.',
    'hero.lead': 'Pro HC Construction Corp instala, encinta y termina drywall para casas y locales comerciales en el área de la ciudad de Nueva York.',
    'hero.meta': 'Abierto de lunes a sábado, de 7 am a 8 pm. <b>Hablamos español.</b>',
    tbc: 'por confirmar',
    'svc.h2': 'Lo que hacemos', 'svc.note': 'Lista provisional. El dueño confirmará los servicios exactos.',
    'svc.1t': 'Instalación de drywall', 'svc.1p': 'Colocación de paneles de yeso en paredes y techos para obras nuevas, remodelaciones y locales.',
    'svc.2t': 'Encintado y acabado', 'svc.2p': 'Cinta, compuesto y lijado, hasta el nivel de acabado que piden su pintura y su luz.',
    'svc.3t': 'Skim coat', 'svc.3p': 'Una capa fina sobre toda la superficie para paredes parejas, antes de pintar o después de un daño.',
    'svc.4t': 'Techos', 'svc.4p': 'Techos de drywall y techos especiales, trabajados desde andamios en salas altas y pasillos.',
    'svc.5t': 'Reparaciones', 'svc.5p': 'Huecos, grietas y daños por agua reparados y difuminados para que no se noten.',
    'svc.6t': 'Entrega lista para pintar', 'svc.6p': 'Paredes limpias y listas para el pintor, o pintadas si lo necesita.',
    'fin.h2': '¿Qué acabado necesita? Deslice la pared.',
    'fin.sub': 'El drywall tiene seis niveles de acabado estándar, del panel sin tratar a un skim completo. Elija uno y pasa a su solicitud de presupuesto.',
    'fin.pick': 'Nivel de acabado', 'fin.use': 'Uso típico:', 'fin.cta': 'Usar este nivel en mi presupuesto',
    'fin.src': 'Las descripciones siguen el estándar común de la industria (GA-214). Explican las opciones y no son un presupuesto.',
    'work.h2': 'De nuestras obras', 'work.note': 'Nombres y lugares de los proyectos vendrán del dueño, con más fotos y pares de antes y después.',
    w1t: 'Encintado en proceso', w2t: 'Juntas en panel nuevo', w3t: 'Techo alto desde andamio', w4t: 'Listo para pintar',
    w5: 'Vea a nuestro especialista trabajando',
    'pr.h2': 'Cómo va un trabajo',
    'pr.1t': 'Usted envía los detalles', 'pr.1p': 'Use el formulario, llame o escriba por WhatsApp. Las fotos del espacio ayudan mucho.',
    'pr.2t': 'Le damos un presupuesto gratis', 'pr.2p': 'Vemos el trabajo y lo cotizamos gratis, en inglés o en español.',
    'pr.3t': 'Hacemos el trabajo', 'pr.3p': 'Instalar, encintar, terminar. Estamos en comunicación constante hasta terminar.',
    'pr.4t': 'Paredes listas para pintar', 'pr.4p': 'Paredes lisas con el nivel de acabado acordado.',
    'ar.h2': 'Con base en Queens, trabajando en toda la ciudad de Nueva York', 'ar.note': 'La zona exacta de servicio vendrá del dueño.',
    'tr.g': 'en Google, de 1 reseña por ahora', 'tr.inc': 'constituida en Nueva York como Pro HC Construction Corp.',
    'tr.es': 'Equipo que habla español.', 'tr.lic': 'Licencia y seguro',
    'es.h2': 'Cuéntenos del trabajo', 'es.sub': 'Toma un minuto. Le respondemos con un presupuesto gratis.',
    'es.type': 'Tipo de proyecto', 'es.res': 'Casa o apartamento', 'es.com': 'Local comercial', 'es.gc': 'Oferta de contratista',
    'es.work': '¿Qué necesita? Elija varios.', 'es.fin': 'Nivel de acabado', 'es.notsure': 'No estoy seguro',
    'es.where': 'Dónde y cuándo', 'es.zip': 'Código postal o barrio', 'es.when': 'Plazo',
    'es.asap': 'Lo antes posible', 'es.month': 'Este mes', 'es.plan': 'Solo planeando',
    'es.you': 'Cómo le contactamos', 'es.name': 'Nombre', 'es.phone': 'Teléfono',
    'es.notes': '¿Algo más? Tamaño, cuartos, fecha límite.', 'es.photos': 'Fotos del espacio (opcional)',
    'es.err': 'Elija el tipo de proyecto y escriba su nombre y teléfono.',
    'es.send': 'Enviar solicitud de presupuesto', 'es.tk': 'Su solicitud',
    'es.t1': 'Tipo', 'es.t2': 'Trabajo', 'es.t3': 'Acabado', 'es.t4': 'Dónde', 'es.t5': 'Cuándo', 'es.t6': 'Fotos',
    'es.or': 'O llámenos directamente',
    'ft.tag': 'Su especialista de confianza en drywall y acabados.', 'ft.contact': 'Contacto', 'ft.hours': 'Horario',
    'ft.cell': '(celular, WhatsApp)', 'ft.office': '(oficina)',
    'ft.h1': 'Lunes a sábado', 'ft.h2': 'Domingo', 'ft.find': 'Dónde estamos', 'ft.by': 'Demo conceptual de SpeakLab.',
    'mb.call': 'Llamar',
    'sn.h': 'Demo: no se envió nada', 'sn.t': 'Este es el mensaje que recibiría el equipo',
    'sn.p': 'En el sitio real esto llega a Pro HC por WhatsApp y correo, con sus fotos.',
    'sn.ok': 'Cerrar'
  };
  const EN = {};
  $$('[data-i18n]').forEach(el => { const k = el.dataset.i18n; if (!(k in EN)) EN[k] = el.innerHTML; });
  const HTML_KEYS = new Set(['demo']);

  const LEVELS = {
    en: [
      ['board only', 'Board hung, no tape or compound. Used for temporary walls or when the final finish is not decided yet.', 'temporary walls, undecided finish'],
      ['tape set', 'Tape set in compound at joints and corners. Fire-taping in spaces nobody will see.', 'above ceilings, plenums, service areas'],
      ['one coat', 'Tape plus one coat over joints and screws. Tool marks and ridges are fine.', 'garages, warehouses, behind tile'],
      ['two coats', 'Two coats over joints and screws. Made to take a medium or heavy texture.', 'textured walls and ceilings'],
      ['standard smooth', 'Three coats on flat joints, corners and fasteners. The usual choice under flat paint and light textures.', 'living rooms, offices, flat or eggshell paint'],
      ['full skim', 'Level 4 plus a thin skim coat over the whole surface. For gloss paint and strong side light.', 'gloss paint, long corridors, big windows, lobbies']
    ],
    es: [
      ['solo panel', 'Panel colocado, sin cinta ni compuesto. Para paredes temporales o cuando aún no se decide el acabado.', 'paredes temporales, acabado sin decidir'],
      ['cinta colocada', 'Cinta en compuesto en juntas y esquinas. Para espacios que nadie verá.', 'sobre techos falsos, áreas de servicio'],
      ['una capa', 'Cinta y una capa sobre juntas y tornillos. Marcas de herramienta aceptables.', 'garajes, almacenes, detrás de azulejo'],
      ['dos capas', 'Dos capas sobre juntas y tornillos. Pensado para textura media o gruesa.', 'paredes y techos con textura'],
      ['liso estándar', 'Tres capas en juntas planas, esquinas y tornillos. Lo habitual bajo pintura mate y texturas ligeras.', 'salas, oficinas, pintura mate o satinada'],
      ['skim completo', 'Nivel 4 más una capa fina sobre toda la superficie. Para pintura brillante y luz lateral fuerte.', 'pintura brillante, pasillos largos, ventanales, lobbies']
    ]
  };
  const LBL = {
    en: { type: { res: 'Home or apartment', com: 'Commercial space', gc: 'Contractor bid' }, when: { asap: 'ASAP', month: 'This month', plan: 'Planning' }, level: 'Level', notsure: 'Not sure' },
    es: { type: { res: 'Casa o apartamento', com: 'Local comercial', gc: 'Oferta de contratista' }, when: { asap: 'Lo antes posible', month: 'Este mes', plan: 'Planeando' }, level: 'Nivel', notsure: 'No estoy seguro' }
  };

  let lang = 'en';
  function setLang(l) {
    lang = l;
    document.documentElement.lang = l;
    const dict = l === 'es' ? ES : EN;
    $$('[data-i18n]').forEach(el => {
      const k = el.dataset.i18n; const v = dict[k] ?? EN[k];
      if (v == null) return;
      if (HTML_KEYS.has(k) || /<|&/.test(v)) el.innerHTML = v; else el.textContent = v;
    });
    $$('[data-i18n-aria]').forEach(el => { const k = el.dataset.i18nAria; if (!EN['aria:' + k]) EN['aria:' + k] = el.getAttribute('aria-label'); el.setAttribute('aria-label', l === 'es' ? (ES[k] || EN['aria:' + k]) : EN['aria:' + k]); });
    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
    $$('[data-name="level"] .chip').forEach(c => { if (c.dataset.v !== '?') c.textContent = `${LBL[l].level} ${c.dataset.v}`; });
    showLevel(+level.value, false);
    renderTicket();
    try { localStorage.setItem('prohc-lang', l); } catch (e) {}
  }
  $$('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

  /* ---------- finish-level wall ---------- */
  const level = $('#level'), wall = $('#wall');
  function showLevel(n, animate = true) {
    const [t, p, u] = LEVELS[lang][n];
    wall.dataset.level = n;
    const num = $('#wallNum'); if (num.textContent !== String(n)) { num.textContent = n; if (animate && !reduced && window.gsap) gsap.fromTo(num, { y: -6, opacity: .4 }, { y: 0, opacity: 1, duration: .25, ease: 'power2.out' }); }
    $('#levelTitle').textContent = t.charAt(0).toUpperCase() + t.slice(1); $('#levelText').textContent = p; $('#levelUse').textContent = u;
  }
  level.addEventListener('input', () => showLevel(+level.value));
  $('#useLevel').addEventListener('click', () => {
    const n = level.value;
    const v = n >= 3 ? n : '?';
    pick('level', v);
    if (n < 3) state.levelNote = n;
    else delete state.levelNote;
    renderTicket();
  });

  /* ---------- estimate builder ---------- */
  const state = { type: null, work: new Set(), level: '4' };
  function pick(name, v) {
    const group = $(`.chips[data-name="${name}"]`);
    $$('.chip', group).forEach(c => c.setAttribute('aria-pressed', String(c.dataset.v === v)));
    state[name] = v;
  }
  $$('.chips').forEach(group => {
    const name = group.dataset.name, multi = group.classList.contains('multi');
    group.addEventListener('click', e => {
      const c = e.target.closest('.chip'); if (!c) return;
      if (multi) {
        const on = c.getAttribute('aria-pressed') !== 'true';
        c.setAttribute('aria-pressed', String(on));
        on ? state.work.add(c.dataset.v) : state.work.delete(c.dataset.v);
      } else {
        pick(name, c.dataset.v);
        if (name === 'level') delete state.levelNote;
      }
      renderTicket();
    });
  });
  const form = $('#est');
  form.addEventListener('input', renderTicket);
  form.addEventListener('change', renderTicket);

  const workLabel = v => {
    const key = { install: 'svc.1t', tape: 'svc.2t', skim: 'svc.3t', ceil: 'svc.4t', repair: 'svc.5t' }[v];
    const raw = (lang === 'es' ? ES : EN)[key] || v;
    const d = document.createElement('div'); d.innerHTML = raw; return d.textContent;
  };
  function levelText() {
    if (state.levelNote != null) return `${LBL[lang].level} ${state.levelNote}`;
    return state.level === '?' ? LBL[lang].notsure : `${LBL[lang].level} ${state.level}`;
  }
  function data() {
    const f = new FormData(form);
    return {
      type: state.type ? LBL[lang].type[state.type] : '—',
      work: state.work.size ? [...state.work].map(workLabel).join(', ') : '—',
      level: levelText(),
      zip: (f.get('zip') || '').trim() || '—',
      when: LBL[lang].when[f.get('when')] || '—',
      photos: form.photos.files.length,
      name: (f.get('name') || '').trim(), phone: (f.get('phone') || '').trim(), notes: (f.get('notes') || '').trim()
    };
  }
  function renderTicket() {
    const d = data();
    $$('#ticket dd').forEach(dd => {
      const v = d[dd.dataset.k];
      if (dd.textContent !== String(v)) {
        dd.textContent = v;
        dd.classList.toggle('set', v !== '—' && v !== 0);
        if (!reduced && window.gsap) gsap.fromTo(dd, { opacity: .2 }, { opacity: 1, duration: .3 });
      }
    });
  }
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = data(), err = $('#estErr');
    if (!state.type || !d.name || !d.phone) { err.hidden = false; return; }
    err.hidden = true;
    const L = lang === 'es'
      ? ['Hola Pro HC, quiero un presupuesto gratis.', 'Tipo', 'Trabajo', 'Acabado', 'Dónde', 'Cuándo', 'Fotos', 'Nombre', 'Teléfono', 'Notas']
      : ['Hi Pro HC, I would like a free estimate.', 'Type', 'Work', 'Finish', 'Where', 'When', 'Photos', 'Name', 'Phone', 'Notes'];
    const msg = [L[0], '', `${L[1]}: ${d.type}`, `${L[2]}: ${d.work}`, `${L[3]}: ${d.level}`, `${L[4]}: ${d.zip}`, `${L[5]}: ${d.when}`, `${L[6]}: ${d.photos}`, `${L[7]}: ${d.name}`, `${L[8]}: ${d.phone}`]
      .concat(d.notes ? [`${L[9]}: ${d.notes}`] : []).join('\n');
    $('#sentMsg').textContent = msg;
    $('#sent').showModal();
  });
  $('#sentClose').addEventListener('click', () => $('#sent').close());

  /* ---------- motion ---------- */
  if (!reduced && window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    if (window.Lenis) {
      const lenis = new Lenis({ lerp: 0.12 });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
      $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
        const id = a.getAttribute('href'); if (id.length < 2) return;
        const t = $(id); if (!t) return; e.preventDefault(); lenis.scrollTo(t, { offset: -70 });
      }));
    }
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.hero-copy > *', { y: 24, opacity: 0, duration: .9, stagger: .07 })
      .from('.hero-photo img', { clipPath: 'inset(100% 0 0 0)', duration: 1.1, ease: 'expo.inOut' }, 0);
    // sweep through finish levels once when the wall enters view
    ScrollTrigger.create({
      trigger: '#wall', start: 'top 70%', once: true,
      onEnter: () => {
        let n = 0; const tick = () => { level.value = n; showLevel(n, false); if (n++ < 4) setTimeout(tick, 380); };
        tick();
      }
    });
  }

  let saved = 'en';
  try { saved = localStorage.getItem('prohc-lang') || (navigator.language || '').slice(0, 2); } catch (e) {}
  setLang(saved === 'es' ? 'es' : 'en');

  /* mobile sticky bar: reveal only after scrolling past hero */
  const mbar = $('.mbar'), heroEl = $('#hero');
  if (mbar && heroEl && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => mbar.classList.toggle('show', !e.isIntersecting), { threshold: 0.35 }).observe(heroEl);
  }
})();
