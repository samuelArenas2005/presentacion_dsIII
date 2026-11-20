/* =========================================================================
   Escena 01 · Portada, Contexto FleetCorp S.A. y Ecosistema FleetOps
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's01',
  num: '01',
  phase: 'Introducción',
  kicker: 'Introducción y Contexto · Universidad del Valle',
  title: 'FleetOps — Microservicio de Telemetría y Rutas',
  sub: 'Modernización distribuida de la operación de flotas de FleetCorp S.A. (+250 vehículos).',
  pos: { x: 0, y: 0 },
  beats: [
    {
      caption: '<b>FleetCorp S.A.</b> administra más de <b>250 vehículos</b> con hojas de cálculo y planillas mensuales; <b>FleetOps</b> moderniza la operación en 10 microservicios.',
      run(kit, tl, at) {
        kit.box('hero', {
          x: 84, y: 195, w: 720, h: 255, cls: 'card',
          style: 'padding:28px 30px;display:flex;flex-direction:column;justify-content:space-between',
          html: `
            <div style="display:flex;align-items:center;gap:18px">
              <img src="assets/logos/univalle.svg" alt="Univalle" style="height:64px;border-radius:6px">
              <div>
                <div style="font:700 12.5px var(--mono);color:var(--univalle);letter-spacing:1.4px;text-transform:uppercase">Desarrollo de Software III · 750027C</div>
                <div style="font:800 32px/1.1 var(--sans);color:var(--ink);margin-top:4px;letter-spacing:-1px">Telemetría y Rutas · Grupo 06</div>
                <div style="font:500 14px var(--sans);color:var(--muted);margin-top:5px">Sara · Sofía · Rincón · Samuel · Miguel · Juan Esteban</div>
              </div>
            </div>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;padding-top:16px;border-top:1px solid var(--line)">
              <div><div id="s01-c1" style="font:800 30px/1 var(--sans);color:var(--navy)">0</div><div style="font:500 12.5px var(--sans);color:var(--muted);margin-top:5px">Vehículos FleetCorp</div></div>
              <div><div id="s01-c2" style="font:800 30px/1 var(--sans);color:var(--accent)">0</div><div style="font:500 12.5px var(--sans);color:var(--muted);margin-top:5px">Microservicios FleetOps</div></div>
              <div><div id="s01-c3" style="font:800 30px/1 var(--sans);color:var(--green)">0</div><div style="font:500 12.5px var(--sans);color:var(--muted);margin-top:5px">HUs de Telemetría</div></div>
            </div>`,
        });

        kit.callout('prob', {
          x: 84, y: 478, w: 720, h: 192, variant: 'danger',
          icon: 'triangle-alert', head: 'Problemática Actual (As-Is)',
          text: `• <b>Planillas mensuales</b> desconectadas de cada recorrido.<br>
                 • <b>Sin trazabilidad en tiempo real</b> de rutas, odómetro ni bloqueos.<br>
                 • <b>Sobrecostos y sanciones</b> por reportes manuales inconsistentes.`,
        });

        kit.callout('sol', {
          x: 84, y: 696, w: 720, h: 192, variant: 'success',
          icon: 'compass', head: 'Telemetría y Rutas · Grupo 06',
          text: `• Ciclo de vida de rutas: <code>EN_CURSO</code>, <code>FINALIZADA</code>, <code>INTERRUMPIDA</code>.<br>
                 • Simulación de distancias con <b>Haversine</b> sin hardware GPS.<br>
                 • <b>REST síncrono</b> + eventos <b>AWS SNS/SQS</b> con BD propia.`,
        });

        kit.show(tl, ['hero', 'prob', 'sol'], at, { stagger: 0.14 });
        kit.counter(tl, kit.$('hero').querySelector('#s01-c1'), 0, 250, at + '+=0.2', { fmt: (v) => '+' + Math.round(v) });
        kit.counter(tl, kit.$('hero').querySelector('#s01-c2'), 0, 10, at + '+=0.25');
        kit.counter(tl, kit.$('hero').querySelector('#s01-c3'), 0, 6, at + '+=0.3');
      },
    },
    {
      caption: '<b>Mapa de relaciones:</b> Telemetría valida síncronamente con <code>Asignaciones</code>, soporta a <code>Combustible</code> y <code>Reportes</code>, y propaga eventos a <code>Vehículos</code>.',
      run(kit, tl, at) {
        kit.group('eco', {
          x: 855, y: 195, w: 980, h: 690,
          icon: 'network', label: 'Ecosistema FleetOps · Interacciones del Grupo 06', small: 'REST + AWS SNS/SQS',
        });

        kit.node('core', {
          x: 1170, y: 458, w: 350, h: 158,
          logos: ['fastapi', 'postgresql'],
          title: 'Telemetría y Rutas',
          sub: 'Ciclo de ruta · Haversine · Outbox',
        });

        kit.node('asig', {
          x: 890, y: 255, w: 280, h: 112, compact: true,
          icon: 'list-checks', iconColor: '#2563eb', iconBg: '#eff6ff',
          title: 'MS Asignaciones', sub: 'GET /asignaciones/{id}',
        });
        kit.node('inc', {
          x: 1525, y: 255, w: 280, h: 112, compact: true,
          icon: 'triangle-alert', iconColor: '#dc2626', iconBg: '#fef2f2',
          title: 'MS Incidentes', sub: 'severe_incident_reported',
        });
        kit.node('comb', {
          x: 890, y: 720, w: 280, h: 112, compact: true,
          icon: 'fuel', iconColor: '#d97706', iconBg: '#fffbeb',
          title: 'MS Combustible', sub: 'Recibe SNS (ECST local)',
        });
        kit.node('veh', {
          x: 1205, y: 720, w: 280, h: 112, compact: true,
          icon: 'truck', iconColor: '#059669', iconBg: '#ecfdf5',
          title: 'MS Vehículos', sub: 'Actualiza odómetro (km)',
        });
        kit.node('rep', {
          x: 1525, y: 720, w: 280, h: 112, compact: true,
          icon: 'layout-dashboard', iconColor: '#7c3aed', iconBg: '#f5f3ff',
          title: 'MS Reportes', sub: 'ECST + GET /route (KPIs)',
        });

        kit.link('l_asig', 'core', 'asig', { fs: 't25', ts: 'b70', label: 'REST 2s + CB', ly: -4 });
        kit.link('l_inc', 'inc', 'core', { fs: 'b30', ts: 't75', dashed: true, label: 'SQS q.telemetria', ly: -4 });
        kit.link('l_comb', 'core', 'comb', { fs: 'b20', ts: 't65', dashed: true, label: 'SNS (ECST)' });
        kit.link('l_veh', 'core', 'veh', { fs: 'b50', ts: 't50', dashed: true, label: 'route_completed' });
        kit.link('l_rep', 'rep', 'core', { fs: 't35', ts: 'b82', label: 'GET /route + ECST' });

        kit.show(tl, ['eco', 'core', 'asig', 'inc', 'comb', 'veh', 'rep', 'l_asig', 'l_inc', 'l_comb', 'l_veh', 'l_rep'], at, { stagger: 0.06 });
        kit.state(tl, 'core', 'active', at + '+=0.35');
        kit.packet(tl, 'l_asig', { at: at + '+=0.45', label: 'GET estado', icon: 'link', color: '#2563eb' });
        kit.packet(tl, 'l_inc', { at: at + '+=0.65', label: 'Incidente', icon: 'triangle-alert', color: '#dc2626' });
        kit.packet(tl, 'l_veh', { at: at + '+=0.85', label: '+18.45 km', icon: 'truck', color: '#059669' });
        kit.packet(tl, 'l_rep', { at: at + '+=1.05', label: 'GET /route', icon: 'search', color: '#7c3aed' });
      },
    },
  ],
});
