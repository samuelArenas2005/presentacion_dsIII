/* =========================================================================
   Escena 04 · Product Backlog (HUs, Priorización MoSCoW, Estimación y Encargados)
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's04',
  num: '04',
  phase: 'Fase 1 · Análisis',
  kicker: 'Fase 1 · Análisis · Product Backlog',
  title: 'Product Backlog: Historias de Usuario y Estimación',
  sub: '6 Historias de Usuario · 44 puntos Fibonacci · 2 Sprints · Priorización MoSCoW y responsables.',
  pos: { x: 2400, y: 1550 },
  beats: [
    {
      caption: '',
      run(kit, tl, at) {
        // KPIs superiores minimalistas
        kit.box('kpis', {
          x: 84, y: 185, w: 1752, h: 108,
          html: `
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:18px;height:100%">
              <div style="background:#fff;border:1.5px solid var(--line);border-radius:16px;padding:18px 22px;display:flex;align-items:center;justify-content:space-between;box-shadow:var(--shadow)">
                <div><div style="font:600 12px var(--mono);color:var(--muted);text-transform:uppercase">Total Historias</div><div id="s04-k1" style="font:800 34px/1.1 var(--sans);color:var(--ink);margin-top:4px">0</div></div>
                <span style="width:40px;height:40px;color:var(--navy);display:grid;place-items:center">${window.I('list-checks')}</span>
              </div>
              <div style="background:#fff;border:1.5px solid var(--line);border-radius:16px;padding:18px 22px;display:flex;align-items:center;justify-content:space-between;box-shadow:var(--shadow)">
                <div><div style="font:600 12px var(--mono);color:var(--muted);text-transform:uppercase">Puntos Fibonacci</div><div id="s04-k2" style="font:800 34px/1.1 var(--sans);color:var(--accent);margin-top:4px">0</div></div>
                <span style="width:40px;height:40px;color:var(--navy);display:grid;place-items:center">${window.I('gauge')}</span>
              </div>
              <div style="background:#fff;border:1.5px solid var(--line);border-radius:16px;padding:18px 22px;display:flex;align-items:center;justify-content:space-between;box-shadow:var(--shadow)">
                <div><div style="font:600 12px var(--mono);color:var(--muted);text-transform:uppercase">Prioridad MoSCoW</div><div style="font:800 28px/1.15 var(--sans);color:var(--navy);margin-top:4px">5 Must · 1 Should</div></div>
                <span style="width:40px;height:40px;color:var(--navy);display:grid;place-items:center">${window.I('target')}</span>
              </div>
              <div style="background:#fff;border:1.5px solid var(--line);border-radius:16px;padding:18px 22px;display:flex;align-items:center;justify-content:space-between;box-shadow:var(--shadow)">
                <div><div style="font:600 12px var(--mono);color:var(--muted);text-transform:uppercase">Avance Funcional</div><div style="font:800 28px/1.15 var(--sans);color:var(--green);margin-top:4px">HU-01 · HU-04</div></div>
                <span style="width:40px;height:40px;color:var(--green);display:grid;place-items:center">${window.I('circle-check')}</span>
              </div>
            </div>`,
        });

        // Tabla interactiva a ancho completo con Encargado de cada HU
        kit.box('tblCard', {
          x: 84, y: 318, w: 1752, h: 580, cls: 'card',
          style: 'padding:24px 28px;display:flex;flex-direction:column;gap:16px',
          html: `
            <div style="display:flex;align-items:center;justify-content:space-between">
              <div style="font:800 19px var(--sans);color:var(--ink)">Detalle del Product Backlog (G06_ProductBacklog_V1.0)</div>
              <div class="seg-tabs interactive" id="s04-filters">
                <button class="seg-tab active" data-sp="all">Todas (6)</button>
                <button class="seg-tab" data-sp="1">Sprint 1 · 34 pts</button>
                <button class="seg-tab" data-sp="2">Sprint 2 · 10 pts</button>
              </div>
            </div>
            <div style="flex:1;overflow:hidden">
              <table class="clean-tbl" style="font-size:17px">
                <thead>
                  <tr>
                    <th style="width:8%">ID</th>
                    <th style="width:36%">Historia de Usuario</th>
                    <th style="width:14%">Actor</th>
                    <th style="width:12%">Responsable</th>
                    <th style="width:8%">MoSCoW</th>
                    <th style="width:6%">Pts</th>
                    <th style="width:6%">Sprint</th>
                    <th style="width:10%">Estado</th>
                  </tr>
                </thead>
                <tbody id="s04-tbody"></tbody>
              </table>
            </div>`,
        });

        const ROWS = [
          { id: 'HU-01', title: 'Iniciar ruta asociada a asignación activa', actor: 'Conductor', owner: 'Juanes', moscow: 'Must', pts: 13, sp: 1, done: true, st: 'Entregada' },
          { id: 'HU-02', title: 'Consultar ruta activa e historial propio del conductor (JWT)', actor: 'Conductor', owner: 'Samuel', moscow: 'Must', pts: 5, sp: 2, done: false, st: 'En desarrollo' },
          { id: 'HU-03', title: 'Finalizar ruta y calcular distancia Haversine', actor: 'Conductor', owner: 'Sofía', moscow: 'Must', pts: 13, sp: 1, done: false, st: 'En desarrollo' },
          { id: 'HU-04', title: 'Procesar interrupción por incidente grave', actor: 'MS Incidentes', owner: 'Juan', moscow: 'Must', pts: 8, sp: 1, done: true, st: 'Entregada' },
          { id: 'HU-05', title: 'Consultar listado y detalle histórico de rutas', actor: 'Gerencia / Reportes', owner: 'Miguel', moscow: 'Must', pts: 2, sp: 2, done: false, st: 'En desarrollo' },
          { id: 'HU-06', title: 'Endpoint de salud y diagnóstico /health', actor: 'DevOps / ALB', owner: 'Sara', moscow: 'Should', pts: 3, sp: 2, done: false, st: 'En desarrollo' },
        ];

        const renderRows = (sp) => {
          const list = sp === 'all' ? ROWS : ROWS.filter((r) => String(r.sp) === sp);
          kit.$('tblCard').querySelector('#s04-tbody').innerHTML = list.map((r) => `
            <tr>
              <td style="padding:18px 14px"><code>${r.id}</code></td>
              <td style="padding:18px 14px;font-weight:600;color:var(--ink)">${r.title}</td>
              <td style="padding:18px 14px">${r.actor}</td>
              <td style="padding:18px 14px;font-weight:700;color:var(--navy)">${r.owner}</td>
              <td style="padding:18px 14px;font-family:var(--mono);font-weight:700;color:${r.moscow === 'Must' ? 'var(--navy)' : 'var(--muted)'}">${r.moscow}</td>
              <td style="padding:18px 14px;font-family:var(--mono);font-weight:700;color:var(--accent)">${r.pts}</td>
              <td style="padding:18px 14px;font-family:var(--mono)">S${r.sp}</td>
              <td style="padding:18px 14px"><span class="st-dot ${r.done ? 'done' : 'wip'}">${r.st}</span></td>
            </tr>`).join('');
        };

        kit.show(tl, ['kpis', 'tblCard'], at, { stagger: 0.12 });
        kit.counter(tl, kit.$('kpis').querySelector('#s04-k1'), 0, 6, at + '+=0.15');
        kit.counter(tl, kit.$('kpis').querySelector('#s04-k2'), 0, 44, at + '+=0.2');

        tl.call(() => {
          renderRows('all');
          const tabs = kit.$('tblCard').querySelectorAll('.seg-tab');
          tabs.forEach((b) => {
            if (b.dataset.bound) return;
            b.dataset.bound = '1';
            b.addEventListener('click', (e) => {
              e.stopPropagation();
              tabs.forEach((x) => x.classList.remove('active'));
              b.classList.add('active');
              renderRows(b.dataset.sp);
            });
          });
        }, null, at + '+=0.15');
      },
    },
  ],
});
