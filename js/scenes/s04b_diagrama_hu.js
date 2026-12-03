/* =========================================================================
   Escena 04b · Diagrama de Casos de Uso de las Historias de Usuario (UML)
   Se muestra justo después del Product Backlog (s04).
   Revelado en 5 pasos: Conductor → Dependencias → Incidentes → Gerencia/DevOps → Eventos.
   ========================================================================= */
window.SCENES = window.SCENES || [];
(function () {
  const C = {
    cond: '#2563eb', condBg: '#eff6ff',
    inc: '#d97706', incBg: '#fffbeb',
    ger: '#7c3aed', gerBg: '#f5f3ff',
    dev: '#059669', devBg: '#ecfdf5',
    ink: '#0f172a', muted: '#64748b', line: '#94a3b8', navy: '#0f2942',
  };
  const FONT = 'font-family:Montserrat,Segoe UI,system-ui,sans-serif';
  const MONO = 'font-family:JetBrains Mono,Consolas,monospace';

  // Geometría compartida
  const HU_X = 720, HU_RX = 250, HU_RY = 44;   // elipses de HU
  const INC_X = 1262, INC_RX = 188, INC_RY = 40; // elipses «include»
  const Y = { hu1: 262, hu2: 382, hu3: 502, hu4: 642, hu5: 772, hu6: 892, val: 262, hav: 572 };

  const svg = (inner) =>
    `<svg width="1920" height="1080" viewBox="0 0 1920 1080" style="position:absolute;inset:0;overflow:visible;pointer-events:none">
       <defs>
         <marker id="hu-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse">
           <path d="M0,0 L10,5 L0,10" fill="none" stroke="${C.muted}" stroke-width="1.6"/>
         </marker>
       </defs>${inner}</svg>`;

  // Monigote UML (actor humano)
  const stick = (cx, cy, col, name, sub, k = 1) => `
    <g stroke="${col}" stroke-width="3.2" fill="none" stroke-linecap="round" transform="translate(${cx},${cy}) scale(${k})">
      <circle cx="0" cy="-46" r="15" fill="#fff"/>
      <line x1="0" y1="-31" x2="0" y2="8"/>
      <line x1="-24" y1="-16" x2="24" y2="-16"/>
      <line x1="0" y1="8" x2="-18" y2="38"/>
      <line x1="0" y1="8" x2="18" y2="38"/>
    </g>
    <text x="${cx}" y="${cy + 66 * k}" text-anchor="middle" style="${FONT};font-weight:800;font-size:${k < 1 ? 18 : 20}px" fill="${C.ink}">${name}</text>
    ${sub ? `<text x="${cx}" y="${cy + 66 * k + 22}" text-anchor="middle" style="${FONT};font-weight:600;font-size:14px" fill="${C.muted}">${sub}</text>` : ''}`;

  // Actor sistema (rectángulo «microservicio»)
  const sysActor = (x, y, w, h, col, bg, stereo, name, sub) => `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${bg}" stroke="${col}" stroke-width="2.4"/>
    <text x="${x + w / 2}" y="${y + 26}" text-anchor="middle" style="${MONO};font-size:13px;font-weight:600" fill="${col}">«${stereo}»</text>
    <text x="${x + w / 2}" y="${y + 54}" text-anchor="middle" style="${FONT};font-weight:800;font-size:19px" fill="${C.ink}">${name}</text>
    ${sub ? `<text x="${x + w / 2}" y="${y + 76}" text-anchor="middle" style="${FONT};font-weight:600;font-size:13px" fill="${C.muted}">${sub}</text>` : ''}`;

  // Elipse de Historia de Usuario
  const hu = (id, y, col, bg, title, meta, evt) => `
    <ellipse cx="${HU_X}" cy="${y}" rx="${HU_RX}" ry="${HU_RY}" fill="${bg}" stroke="${col}" stroke-width="2.6"/>
    <text x="${HU_X}" y="${y - 6}" text-anchor="middle" style="${FONT};font-weight:800;font-size:19px" fill="${C.ink}"><tspan fill="${col}">${id}</tspan> · ${title}</text>
    <text x="${HU_X}" y="${y + 20}" text-anchor="middle" style="${MONO};font-size:13.5px;font-weight:600" fill="${C.muted}">${meta}</text>
    ${evt ? `<g transform="translate(${HU_X + HU_RX - 58},${y - HU_RY - 12})">
       <rect width="92" height="24" rx="12" fill="${C.navy}"/>
       <text x="46" y="16.5" text-anchor="middle" style="${FONT};font-size:12px;font-weight:700" fill="#fff">⚡ evento</text>
     </g>` : ''}`;

  // Elipse «include»
  const inc = (y, title, sub) => `
    <ellipse cx="${INC_X}" cy="${y}" rx="${INC_RX}" ry="${INC_RY}" fill="#fff" stroke="${C.navy}" stroke-width="2" stroke-dasharray="0"/>
    <text x="${INC_X}" y="${y - 3}" text-anchor="middle" style="${FONT};font-weight:800;font-size:17px" fill="${C.ink}">${title}</text>
    <text x="${INC_X}" y="${y + 19}" text-anchor="middle" style="${MONO};font-size:12.5px;font-weight:600" fill="${C.muted}">${sub}</text>`;

  const assoc = (x1, y1, x2, y2, col, dashed) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="2.4"${dashed ? ' stroke-dasharray="8 7"' : ''}/>`;

  const include = (x1, y1, x2, y2, lx, ly) => `
    <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.muted}" stroke-width="2" stroke-dasharray="7 6" marker-end="url(#hu-arr)"/>
    <text x="${lx}" y="${ly}" text-anchor="middle" style="${MONO};font-size:12.5px;font-weight:600" fill="${C.muted}">«include»</text>`;

  const HU_L = HU_X - HU_RX, HU_R = HU_X + HU_RX, INC_L = INC_X - INC_RX, INC_R = INC_X + INC_RX;

  window.SCENES.push({
    id: 's04b',
    num: '04b',
    phase: 'Fase 1 · Análisis',
    kicker: 'Fase 1 · Análisis · Diagrama de Casos de Uso (UML)',
    title: 'Historias de Usuario como Diagrama de Casos de Uso',
    sub: 'Quién usa el microservicio, qué puede hacer y con qué otros servicios se conecta.',
    pos: { x: 7200, y: 1550 },
    beats: [
      /* ── Paso 1: frontera del sistema + Conductor (HU-01, HU-02, HU-03) ── */
      {
        caption: '<b>El conductor</b> inicia, consulta y finaliza su ruta.',
        run(kit, tl, at) {
          kit.box('hu-boundary', {
            x: 0, y: 0, w: 1920, h: 1080,
            html: svg(`
              <rect x="420" y="190" width="1080" height="770" rx="22" fill="#f8fafc" stroke="${C.navy}" stroke-width="2.4"/>
              <text x="1474" y="912" text-anchor="end" style="${MONO};font-size:13px;font-weight:600" fill="${C.muted}">«sistema»</text>
              <text x="1474" y="938" text-anchor="end" style="${FONT};font-weight:800;font-size:21px" fill="${C.navy}">Microservicio Telemetría y Rutas</text>`),
          });
          kit.box('hu-cond', {
            x: 0, y: 0, w: 1920, h: 1080,
            html: svg(`
              ${assoc(268, Y.hu2 - 18, HU_L + 10, Y.hu1 + 12, C.cond)}
              ${assoc(268, Y.hu2 - 6, HU_L, Y.hu2, C.cond)}
              ${assoc(268, Y.hu2 + 6, HU_L + 10, Y.hu3 - 12, C.cond)}
              ${stick(190, Y.hu2 - 10, C.cond, 'Conductor', 'rol CONDUCTOR (JWT)')}
              ${hu('HU-01', Y.hu1, C.cond, C.condBg, 'Iniciar ruta', 'POST /route/start · 13 pts · S1', true)}
              ${hu('HU-02', Y.hu2, C.cond, C.condBg, 'Consultar mi ruta', 'GET /route/assignment/{id} · 5 pts · S2', false)}
              ${hu('HU-03', Y.hu3, C.cond, C.condBg, 'Finalizar ruta', 'POST /route · 13 pts · S1', true)}`),
          });
          kit.fade(tl, 'hu-boundary', at, { dur: 0.45 });
          kit.show(tl, 'hu-cond', at + '+=0.25', { y: 14 });
        },
      },

      /* ── Paso 2: «include» validar asignación (MS Asignaciones) y Haversine ── */
      {
        caption: 'Lo que el sistema hace por dentro: <b>validar la asignación</b> y <b>calcular la distancia</b>.',
        run(kit, tl, at) {
          kit.box('hu-inc', {
            x: 0, y: 0, w: 1920, h: 1080,
            html: svg(`
              ${include(HU_R, Y.hu1, INC_L, Y.val, (HU_R + INC_L) / 2, Y.val - 12)}
              ${include(HU_R - 8, Y.hu3 + 14, INC_L + 6, Y.hav - 14, (HU_R + INC_L) / 2 + 6, Y.hu3 + 24)}
              ${inc(Y.val, 'Validar asignación', 'Circuit Breaker · 2 s')}
              ${inc(Y.hav, 'Calcular distancia', 'Haversine (km)')}
              ${assoc(INC_R, Y.val, 1560, Y.val, C.navy)}
              ${sysActor(1560, Y.val - 52, 300, 104, C.navy, '#fff', 'microservicio', 'Asignaciones', 'GET /asignaciones/{id}')}`),
          });
          kit.show(tl, 'hu-inc', at, { y: 14 });
        },
      },

      /* ── Paso 3: MS Incidentes → HU-04 (asíncrono por SQS) ── */
      {
        caption: '<b>Incidentes</b> avisa por una cola de mensajes y la ruta se cierra sola.',
        run(kit, tl, at) {
          kit.box('hu-inc4', {
            x: 0, y: 0, w: 1920, h: 1080,
            html: svg(`
              ${assoc(330, Y.hu4, HU_L, Y.hu4, C.inc, true)}
              <text x="338" y="${Y.hu4 - 12}" text-anchor="start" style="${MONO};font-size:12px;font-weight:600" fill="${C.inc}">cola SQS</text>
              ${sysActor(40, Y.hu4 - 48, 290, 96, C.inc, C.incBg, 'microservicio', 'Incidentes', 'incidente grave')}
              ${hu('HU-04', Y.hu4, C.inc, C.incBg, 'Interrumpir ruta', 'consumidor SQS · 8 pts · S1', true)}
              ${include(HU_R - 8, Y.hu4 - 14, INC_L + 6, Y.hav + 16, (HU_R + INC_L) / 2 + 6, Y.hu4 - 8)}`),
          });
          kit.show(tl, 'hu-inc4', at, { y: 14 });
        },
      },

      /* ── Paso 4: Gerencia (HU-05) y DevOps (HU-06) ── */
      {
        caption: '<b>Gerencia</b> revisa el historial y <b>DevOps</b> vigila que el servicio esté vivo.',
        run(kit, tl, at) {
          kit.box('hu-ger', {
            x: 0, y: 0, w: 1920, h: 1080,
            html: svg(`
              ${assoc(250, Y.hu5 - 30, HU_L, Y.hu5, C.ger)}
              ${stick(190, Y.hu5 - 20, C.ger, 'Gerencia / Reportes', '', 0.8)}
              ${hu('HU-05', Y.hu5, C.ger, C.gerBg, 'Historial de rutas', 'GET /route · /route/{id} · 2 pts · S2', false)}`),
          });
          kit.box('hu-dev', {
            x: 0, y: 0, w: 1920, h: 1080,
            html: svg(`
              ${assoc(250, Y.hu6 - 30, HU_L, Y.hu6, C.dev)}
              ${stick(190, Y.hu6 - 20, C.dev, 'DevOps / Balanceador', '', 0.8)}
              ${hu('HU-06', Y.hu6, C.dev, C.devBg, 'Revisar salud', 'GET /health · 3 pts · S2', false)}`),
          });
          kit.show(tl, ['hu-ger', 'hu-dev'], at, { y: 14, stagger: 0.25 });
        },
      },

      /* ── Paso 5: eventos publicados en AWS SNS + leyenda ── */
      {
        caption: 'Las HU marcadas con <b>⚡ evento</b> avisan a los demás microservicios por AWS SNS.',
        run(kit, tl, at) {
          kit.box('hu-evt', {
            x: 0, y: 0, w: 1920, h: 1080,
            html: svg(`
              <line x1="1500" y1="742" x2="1556" y2="742" stroke="${C.navy}" stroke-width="2.4" stroke-dasharray="8 7" marker-end="url(#hu-arr)"/>
              <rect x="1560" y="650" width="300" height="200" rx="16" fill="${C.navy}"/>
              <text x="1584" y="682" style="${MONO};font-size:13px;font-weight:600" fill="#93c5fd">«AWS SNS» ⚡ eventos</text>
              <text x="1584" y="714" style="${FONT};font-weight:700;font-size:14.5px" fill="#fff">Ruta iniciada (HU-01)</text>
              <text x="1584" y="738" style="${FONT};font-weight:700;font-size:14.5px" fill="#fff">Ruta terminada (HU-03, HU-04)</text>
              <text x="1584" y="770" style="${FONT};font-weight:600;font-size:13px" fill="#cbd5e1">Los reciben:</text>
              <text x="1584" y="792" style="${FONT};font-weight:600;font-size:13px" fill="#cbd5e1">Asignaciones · Vehículos</text>
              <text x="1584" y="812" style="${FONT};font-weight:600;font-size:13px" fill="#cbd5e1">Combustible · Reportes</text>`),
          });
          kit.box('hu-legend', {
            x: 1540, y: 872, w: 330, h: 92, cls: 'card',
            style: 'padding:12px 16px;display:flex;flex-direction:column;gap:6px;font:600 13px var(--sans);color:var(--ink2)',
            html: `
              <div style="display:flex;align-items:center;gap:10px"><svg width="40" height="6"><line x1="0" y1="3" x2="40" y2="3" stroke="#64748b" stroke-width="2.4"/></svg>usa directamente (REST)</div>
              <div style="display:flex;align-items:center;gap:10px"><svg width="40" height="6"><line x1="0" y1="3" x2="40" y2="3" stroke="#64748b" stroke-width="2.4" stroke-dasharray="7 6"/></svg>asíncrono / «include»</div>
              <div style="font:700 12px var(--mono);color:var(--muted)">6 HU · 44 pts · 2 sprints</div>`,
          });
          kit.show(tl, ['hu-evt', 'hu-legend'], at, { y: 14, stagger: 0.2 });
        },
      },
    ],
  });
})();
