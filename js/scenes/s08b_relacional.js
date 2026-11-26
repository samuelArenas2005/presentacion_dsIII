/* =========================================================================
   Escena 11 (s08b) · Modelo Relacional y Patrones de Diseño por Tabla
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's08b_relacional',
  num: '11',
  phase: 'Fase 2 · Diseño',
  kicker: 'Fase 2 · Diseño · Persistencia y Patrones (DAS §10.3)',
  title: 'Modelo Relacional y Patrones por Tabla',
  sub: 'Base de datos propia PostgreSQL 16 (contenedor Docker en la EC2) bajo el patrón Database-per-Service.',
  pos: { x: 9600, y: 3100 },
  beats: [
    {
      caption: '',
      run(kit, tl, at) {
        kit.box('relDiag', {
          x: 84, y: 185, w: 960, h: 715,
          html: window.Hx.diagram(
            'modelo_relacional.png',
            'Modelo Relacional · PostgreSQL 16',
            'Tablas routes, outbox_events, processed_events, events y logs bajo Database-per-Service.'
          ),
        });

        kit.box('dbNotes', {
          x: 1072, y: 185, w: 764, h: 715, cls: 'card',
          style: 'padding:24px 28px;display:flex;flex-direction:column;gap:14px',
          html: `
            <div style="display:flex;align-items:center;gap:10px;font:800 18.5px var(--sans);color:var(--ink)">
              <span style="width:36px;height:36px;border-radius:10px;background:var(--subtle2);color:var(--navy);display:grid;place-items:center">${window.I('database')}</span>
              Propósito y Patrones por Tabla
            </div>

            <div style="flex:1;display:flex;flex-direction:column;justify-content:space-between;gap:10px">
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:13px;padding:12px 16px">
                <div style="font:700 15.5px var(--sans);color:var(--ink)">1. <code>routes</code> · Aggregate Root + Máquina de Estados</div>
                <div style="font:500 14.5px/1.4 var(--sans);color:var(--ink2);margin-top:4px">
                  Ciclo de vida (<code>IN_PROGRESS</code>, <code>COMPLETED</code>, <code>INTERRUPTED</code>), llaves lógicas sin FKs externas e integridad cronológica.
                </div>
              </div>

              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:13px;padding:12px 16px">
                <div style="font:700 15.5px var(--sans);color:var(--ink)">2. <code>outbox_events</code> · Transactional Outbox</div>
                <div style="font:500 14.5px/1.4 var(--sans);color:var(--ink2);margin-top:4px">
                  Resuelve el <i>Dual-Write</i> guardando eventos en la misma transacción ACID con reintentos vía Worker (<code>PENDING</code> → <code>PUBLISHED</code>).
                </div>
              </div>

              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:13px;padding:12px 16px">
                <div style="font:700 15.5px var(--sans);color:var(--ink)">3. <code>processed_events</code> · Transactional Inbox (Idempotencia)</div>
                <div style="font:500 14.5px/1.4 var(--sans);color:var(--ink2);margin-top:4px">
                  <code>event_id</code> como PK para rechazar duplicados ante entrega <i>at-least-once</i> sin alterar el estado de negocio.
                </div>
              </div>

              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:13px;padding:12px 16px">
                <div style="font:700 15.5px var(--sans);color:var(--ink)">4. <code>events</code> · Event Ledger (Append-Only)</div>
                <div style="font:500 14.5px/1.4 var(--sans);color:var(--ink2);margin-top:4px">
                  Bitácora inmutable de auditoría (<code>INCOMING</code>/<code>OUTGOING</code>) con versión, <code>correlation_id</code> y payload en <code>jsonb</code>.
                </div>
              </div>

              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:13px;padding:12px 16px">
                <div style="font:700 15.5px var(--sans);color:var(--ink)">5. <code>logs</code> · Observabilidad y Distributed Tracing</div>
                <div style="font:500 14.5px/1.4 var(--sans);color:var(--ink2);margin-top:4px">
                  Diagnósticos estructurados con <code>correlation_id</code>, <code>route_id</code>, <code>event_id</code> y <code>context</code> (<code>jsonb</code>).
                </div>
              </div>
            </div>`,
        });

        kit.show(tl, ['relDiag', 'dbNotes'], at, { stagger: 0.14 });
      },
    },
  ],
});
