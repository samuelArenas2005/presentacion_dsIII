/* =========================================================================
   Escena 11 (s08a) · Contratos JSON de los Dos Eventos Publicados (DAS v3 §10.1)
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's08a_eventos_json',
  num: '',
  phase: 'Fase 2 · Diseño',
  kicker: 'Fase 2 · Diseño · Especificación de Eventos (DAS v3 §10.1)',
  title: 'Estructura JSON de los Eventos Publicados',
  sub: 'Contratos del sobre estándar (Event Envelope) para los dos únicos eventos que publica Telemetría en AWS SNS.',
  pos: { x: 7200, y: 3100 },
  beats: [
    {
      caption: '<b>Dos únicos eventos salientes:</b> tanto <code>route_started_event</code> como <code>route_completed_event</code> usan el mismo sobre estándar y se despachan vía <b>Transactional Outbox</b>.',
      run(kit, tl, at) {
        /* Tarjeta izquierda: route_started_event */
        kit.box('evStartCard', {
          x: 84, y: 185, w: 860, h: 582, cls: 'card',
          style: 'padding:22px 26px;display:flex;flex-direction:column;gap:14px',
          html: `
            <div style="display:flex;align-items:center;justify-content:space-between;padding-bottom:12px;border-bottom:1px solid var(--line)">
              <div>
                <div style="font:700 12px var(--mono);color:var(--muted);text-transform:uppercase;letter-spacing:1px">Evento 01 · HU-01 · Inicio de Ruta</div>
                <div style="font:800 22px var(--mono);color:var(--navy);margin-top:4px">route_started_event</div>
              </div>
              <span style="font:700 12px var(--mono);color:var(--navy);background:var(--subtle2);border:1px solid var(--line);padding:6px 11px;border-radius:8px">AWS SNS · Outbox</span>
            </div>
            <pre style="margin:0;padding:18px 20px;background:#f8fafc;border:1px solid var(--line);border-radius:12px;font:500 14.5px/1.62 var(--mono);color:var(--ink2);flex:1;overflow:hidden">{
  <span class="tk-f">"evento_id"</span>: <span class="tk-s">"3b29a1f4-90e8-4c12-b34e-89a1c89f0123"</span>,
  <span class="tk-f">"tipo_evento"</span>: <span class="tk-s">"route_started_event"</span>,
  <span class="tk-f">"origen"</span>: <span class="tk-s">"fleetops-telemetria"</span>,
  <span class="tk-f">"timestamp"</span>: <span class="tk-s">"2026-10-29T08:00:00Z"</span>,
  <span class="tk-f">"version"</span>: <span class="tk-s">"1.0"</span>,
  <span class="tk-f">"payload"</span>: {
    <span class="tk-f">"ruta_id"</span>: <span class="tk-s">"c9bf9e57-1685-4c89-bafb-ff5af830be8a"</span>,
    <span class="tk-f">"asignacion_id"</span>: <span class="tk-s">"f47ac10b-58cc-4372-a567-0e02b2c3d479"</span>,
    <span class="tk-f">"vehiculo_id"</span>: <span class="tk-s">"a3bb189e-8bf9-3888-9912-ace4e6543001"</span>,
    <span class="tk-f">"conductor_id"</span>: <span class="tk-s">"7c9e6679-7425-40de-944b-e07fc1f90ae7"</span>,
    <span class="tk-f">"estado"</span>: <span class="tk-s">"EN_CURSO"</span>,
    <span class="tk-f">"hora_inicio"</span>: <span class="tk-s">"2026-10-29T08:00:00Z"</span>
  }
}</pre>
            <div style="font:500 14px/1.45 var(--sans);color:var(--ink2);padding-top:4px">
              <b>Consumidores:</b> Asignaciones (pasa a <code>EN_CURSO</code>), Vehículos, Combustible y Reportes Operativos (<i>Event-Carried State Transfer</i>).
            </div>`,
        });

        /* Tarjeta derecha: route_completed_event */
        kit.box('evDoneCard', {
          x: 976, y: 185, w: 860, h: 582, cls: 'card',
          style: 'padding:22px 26px;display:flex;flex-direction:column;gap:14px',
          html: `
            <div style="display:flex;align-items:center;justify-content:space-between;padding-bottom:12px;border-bottom:1px solid var(--line)">
              <div>
                <div style="font:700 12px var(--mono);color:var(--muted);text-transform:uppercase;letter-spacing:1px">Evento 02 · HU-03 / HU-04 · Cierre o Interrupción</div>
                <div style="font:800 22px var(--mono);color:var(--navy);margin-top:4px">route_completed_event</div>
              </div>
              <span style="font:700 12px var(--mono);color:var(--navy);background:var(--subtle2);border:1px solid var(--line);padding:6px 11px;border-radius:8px">AWS SNS · Outbox</span>
            </div>
            <pre style="margin:0;padding:18px 20px;background:#f8fafc;border:1px solid var(--line);border-radius:12px;font:500 14.5px/1.52 var(--mono);color:var(--ink2);flex:1;overflow:hidden">{
  <span class="tk-f">"evento_id"</span>: <span class="tk-s">"7f8a912b-10c9-4b34-89d1-02b4d5e6f789"</span>,
  <span class="tk-f">"tipo_evento"</span>: <span class="tk-s">"route_completed_event"</span>,
  <span class="tk-f">"origen"</span>: <span class="tk-s">"fleetops-telemetria"</span>,
  <span class="tk-f">"timestamp"</span>: <span class="tk-s">"2026-10-29T10:30:00Z"</span>,
  <span class="tk-f">"version"</span>: <span class="tk-s">"1.0"</span>,
  <span class="tk-f">"payload"</span>: {
    <span class="tk-f">"ruta_id"</span>: <span class="tk-s">"c9bf9e57-1685-4c89-bafb-ff5af830be8a"</span>,
    <span class="tk-f">"asignacion_id"</span>: <span class="tk-s">"f47ac10b-58cc-4372-a567-0e02b2c3d479"</span>,
    <span class="tk-f">"vehiculo_id"</span>: <span class="tk-s">"a3bb189e-8bf9-3888-9912-ace4e6543001"</span>,
    <span class="tk-f">"conductor_id"</span>: <span class="tk-s">"7c9e6679-7425-40de-944b-e07fc1f90ae7"</span>,
    <span class="tk-f">"estado"</span>: <span class="tk-s">"FINALIZADA"</span>, <span class="tk-c">// o "INTERRUMPIDA"</span>
    <span class="tk-f">"hora_inicio"</span>: <span class="tk-s">"2026-10-29T08:00:00Z"</span>,
    <span class="tk-f">"hora_fin"</span>: <span class="tk-s">"2026-10-29T10:30:00Z"</span>,
    <span class="tk-f">"distancia_recorrida_km"</span>: <span class="tk-n">18.45</span>
  }
}</pre>
            <div style="font:500 14px/1.45 var(--sans);color:var(--ink2);padding-top:4px">
              <b>Consumidores:</b> Vehículos (suma odómetro), Asignaciones (cierra asignación), Combustible y Reportes Operativos (ECST).
            </div>`,
        });

        /* Franja inferior: explicación del sobre estándar */
        kit.box('envBar', {
          x: 84, y: 788, w: 1752, h: 112, cls: 'card',
          style: 'padding:16px 28px;background:#f8fafc;display:grid;grid-template-columns:repeat(4,1fr);gap:22px;align-items:center',
          html: `
            <div>
              <div style="font:700 12.5px var(--mono);color:var(--navy)">evento_id</div>
              <div style="font:500 13.5px/1.4 var(--sans);color:var(--muted);margin-top:3px">UUID v4 único; clave de idempotencia en consumidores.</div>
            </div>
            <div>
              <div style="font:700 12.5px var(--mono);color:var(--navy)">tipo_evento &amp; version</div>
              <div style="font:500 13.5px/1.4 var(--sans);color:var(--muted);margin-top:3px">Enrutamiento por filtro SNS y evolución de contratos (<code>1.0</code>).</div>
            </div>
            <div>
              <div style="font:700 12.5px var(--mono);color:var(--navy)">origen &amp; timestamp</div>
              <div style="font:500 13.5px/1.4 var(--sans);color:var(--muted);margin-top:3px">Emisor <code>fleetops-telemetria</code> y marca temporal ISO-8601 UTC.</div>
            </div>
            <div>
              <div style="font:700 12.5px var(--mono);color:var(--navy)">Transactional Outbox</div>
              <div style="font:500 13.5px/1.4 var(--sans);color:var(--muted);margin-top:3px">Guardado en <code>outbox_eventos</code> en la misma transacción ACID.</div>
            </div>`,
        });

        kit.show(tl, ['evStartCard', 'evDoneCard', 'envBar'], at, { stagger: 0.1 });
      },
    },
  ],
});
