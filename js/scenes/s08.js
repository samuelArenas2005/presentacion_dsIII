/* =========================================================================
   Escena 10 (s08) · Endpoints REST y Eventos Asíncronos AWS SNS/SQS (DAS §10)
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's08',
  num: '10',
  phase: 'Fase 2 · Diseño',
  kicker: 'Fase 2 · Diseño · Especificación Técnica (DAS §10)',
  title: 'Endpoints REST y Eventos AWS SNS/SQS',
  sub: 'Contratos síncronos protegidos por JWT y bus de eventos asíncronos con Outbox/Inbox.',
  pos: { x: 4800, y: 3100 },
  beats: [
    {
      caption: '',
      run(kit, tl, at) {
        kit.box('epCard', {
          x: 84, y: 185, w: 1752, h: 364, cls: 'card',
          style: 'padding:22px 28px;display:flex;flex-direction:column;gap:14px',
          html: `
            <div style="display:flex;align-items:center;justify-content:space-between">
              <span style="font:800 18.5px var(--sans);color:var(--ink)">Endpoints REST del Microservicio</span>
              <span class="mono" style="font-size:13px;color:var(--muted)">JWT Cognito · Respuestas JSON estandarizadas</span>
            </div>
            <table class="clean-tbl" style="font-size:17px">
              <thead><tr><th>Método</th><th>Ruta</th><th>HU</th><th>Rol / Auth</th><th>Timeout</th><th>Respuestas HTTP</th></tr></thead>
              <tbody>
                <tr><td><span class="method post">POST</span></td><td><code>/route/start</code></td><td>HU-01</td><td>CONDUCTOR</td><td class="mono">2.0 s</td><td class="mono">201 · 400 · 404 · 409 · 503</td></tr>
                <tr><td><span class="method get">GET</span></td><td><code>/route/assignment/{id}</code></td><td>HU-02</td><td>CONDUCTOR (JWT)</td><td class="mono">1.0 s</td><td class="mono">200 · 401 · 403 · 404 · 503</td></tr>
                <tr><td><span class="method post">POST</span></td><td><code>/route</code></td><td>HU-03</td><td>CONDUCTOR</td><td class="mono">2.0 s</td><td class="mono">200 · 400 · 404 · 409 · 503</td></tr>
                <tr><td><span class="method get">GET</span></td><td><code>/route</code> · <code>/route/{id}</code></td><td>HU-02/05</td><td>CONDUCTOR / ADMIN</td><td class="mono">&lt; 1.0 s</td><td class="mono">200 · 400 · 404 · 503</td></tr>
                <tr><td><span class="method get">GET</span></td><td><code>/health</code></td><td>HU-06</td><td>Público (ALB)</td><td class="mono">150 ms</td><td class="mono">200 UP · 503 DOWN</td></tr>
              </tbody>
            </table>`,
        });

        kit.box('evCard', {
          x: 84, y: 574, w: 1752, h: 326, cls: 'card',
          style: 'padding:22px 28px;display:flex;flex-direction:column;gap:14px',
          html: `
            <div style="display:flex;align-items:center;justify-content:space-between">
              <span style="display:flex;align-items:center;gap:10px;font:800 18.5px var(--sans);color:var(--ink)">${window.L('aws', 22)} Eventos Asíncronos · AWS SNS / SQS (DAS §10.1)</span>
              <span class="mono" style="font-size:13px;color:var(--muted)">Sobre estándar: evento_id · tipo_evento · origen · timestamp · payload</span>
            </div>
            <table class="clean-tbl" style="font-size:17px">
              <thead><tr><th>Evento</th><th>Tipo</th><th>Canal AWS</th><th>Flujo</th><th>Patrón y DLQ</th></tr></thead>
              <tbody>
                <tr>
                  <td><code>route_started_event</code></td>
                  <td style="color:var(--green);font-weight:700">Publicado</td>
                  <td class="mono">SNS fleetops-telemetria_events</td>
                  <td>Telemetría → Asig / Veh / Comb / Rep</td>
                  <td>Transactional Outbox · ECST</td>
                </tr>
                <tr>
                  <td><code>route_completed_event</code></td>
                  <td style="color:var(--green);font-weight:700">Publicado</td>
                  <td class="mono">SNS fleetops-telemetria_events</td>
                  <td>Telemetría → Veh / Asig / Comb / Rep</td>
                  <td>Transactional Outbox · ECST (Fin / Interr.)</td>
                </tr>
                <tr>
                  <td><code>severe_incident_reported_event</code></td>
                  <td style="color:var(--accent);font-weight:700">Consumido</td>
                  <td class="mono">SQS q.telemetria</td>
                  <td>Incidentes → Telemetría</td>
                  <td>Idempotent + Tolerant · DLQ <code>q.telemetria.dlq</code></td>
                </tr>
              </tbody>
            </table>`,
        });

        kit.show(tl, ['epCard', 'evCard'], at, { stagger: 0.14 });
      },
    },
  ],
});
