/* =========================================================================
   Escena 10 (s08) · Endpoints REST y Eventos Asíncronos AWS SNS/SQS (DAS v3 §10)
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's08',
  num: '10',
  phase: 'Fase 2 · Diseño',
  kicker: 'Fase 2 · Diseño · Especificación Técnica (DAS v3 §10)',
  title: 'Endpoints REST y Eventos AWS SNS/SQS',
  sub: 'Contratos síncronos protegidos por JWT Cognito y bus de eventos asíncronos con Outbox/Inbox.',
  pos: { x: 4800, y: 3100 },
  beats: [
    {
      caption: '',
      run(kit, tl, at) {
        kit.box('epCard', {
          x: 84, y: 185, w: 1752, cls: 'card',
          style: 'padding:20px 28px;display:flex;flex-direction:column;gap:12px',
          html: `
            <div style="display:flex;align-items:center;justify-content:space-between">
              <span style="font:800 18px var(--sans);color:var(--ink)">Endpoints REST del Microservicio (DAS v3 §10.2)</span>
              <span class="mono" style="font-size:12.5px;color:var(--muted)">JWT Cognito · Respuestas JSON estandarizadas</span>
            </div>
            <table class="clean-tbl" style="font-size:15.5px">
              <thead><tr><th>Método</th><th>Ruta / Endpoint</th><th>HU</th><th>Rol / Auth</th><th>Timeout</th><th>Respuestas HTTP</th></tr></thead>
              <tbody>
                <tr><td><span class="method post">POST</span></td><td><code>/route/start</code></td><td>HU-01</td><td>CONDUCTOR</td><td class="mono">2.0 s</td><td class="mono">201 · 400 · 404 · 409 · 503</td></tr>
                <tr><td><span class="method post">POST</span></td><td><code>/route</code></td><td>HU-03</td><td>CONDUCTOR</td><td class="mono">2.0 s</td><td class="mono">200 · 400 · 404 · 409 · 503</td></tr>
                <tr><td><span class="method get">GET</span></td><td><code>/route</code></td><td>HU-05 / 02</td><td>GERENCIA / ADMIN / CONDUCTOR</td><td class="mono">1.0 s</td><td class="mono">200 · 400 · 503</td></tr>
                <tr><td><span class="method get">GET</span></td><td><code>/route/{id}</code></td><td>HU-05</td><td>GERENCIA / ADMIN</td><td class="mono">1.0 s</td><td class="mono">200 · 404 · 503</td></tr>
                <tr><td><span class="method get">GET</span></td><td><code>/route/assignment/{asignacion_id}</code></td><td>HU-01 / 02 / 03</td><td>CONDUCTOR (JWT)</td><td class="mono">1.0 s</td><td class="mono">200 · 404 · 503</td></tr>
                <tr><td><span class="method get">GET</span></td><td><code>/health</code></td><td>HU-06</td><td>Público (ALB / Probes)</td><td class="mono">150 ms</td><td class="mono">200 UP · 503 DOWN</td></tr>
              </tbody>
            </table>`,
        });

        kit.box('evCard', {
          x: 84, y: 592, w: 1752, cls: 'card',
          style: 'padding:20px 28px;display:flex;flex-direction:column;gap:12px',
          html: `
            <div style="display:flex;align-items:center;justify-content:space-between">
              <span style="display:flex;align-items:center;gap:10px;font:800 18px var(--sans);color:var(--ink)">${window.L('aws', 20)} Eventos Asíncronos · AWS SNS / SQS (DAS v3 §10.1)</span>
              <span class="mono" style="font-size:12.5px;color:var(--muted)">Sobre estándar: evento_id · tipo_evento · origen · timestamp · version · payload</span>
            </div>
            <table class="clean-tbl" style="font-size:15.5px">
              <thead><tr><th>Nombre del Evento</th><th>Tipo</th><th>Canal / Tópico / Cola</th><th>Origen → Destino</th><th>Patrón y DLQ</th></tr></thead>
              <tbody>
                <tr>
                  <td><code>route_started_event</code></td>
                  <td style="color:var(--navy);font-weight:700">Publicado</td>
                  <td class="mono">SNS fleetops-telemetria_events</td>
                  <td>Telemetría → Asig / Veh / Comb / Rep</td>
                  <td>Transactional Outbox · ECST</td>
                </tr>
                <tr>
                  <td><code>route_completed_event</code></td>
                  <td style="color:var(--navy);font-weight:700">Publicado</td>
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

        kit.show(tl, ['epCard', 'evCard'], at, { stagger: 0.12 });
      },
    },
  ],
});
