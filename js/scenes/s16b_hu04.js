/* =========================================================================
   Escena · HU-04 · Procesar Interrupción Imprevista por Incidente Grave (SQS)
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's16b_hu04',
  num: '',
  phase: 'Fase 3 · Historias de Usuario',
  kicker: 'Fase 3 · Desarrollo · Historia de Usuario HU-04',
  title: 'HU-04 · Interrupción de Ruta por Incidente Grave',
  sub: 'Consumo asíncrono desde AWS SQS con Idempotent Consumer, Tolerant Reader y cálculo geodésico parcial.',
  pos: { x: 7200, y: 6200 },
  beats: [
    /* ── Beat 1: Flujo asíncrono de interrupción vía SQS ── */
    {
      caption: '<b>Reacción a siniestros (HU-04):</b> el consumidor SQS valida el sobre, garantiza <b>idempotencia</b>, calcula la distancia parcial desde <code>planes_viaje</code> y cierra la ruta como <code>INTERRUMPIDA</code>.',
      run(kit, tl, at) {
        kit.group('hu4Grp', {
          x: 84, y: 185, w: 1752, h: 178,
          icon: 'triangle-alert', label: 'Flujo asíncrono · SqsAssignmentConsumer → process_assignment_event', small: 'HU-04',
          color: '#fca5a5', bg: 'rgba(254,242,242,0.52)',
        });

        const Y = 226, H = 110, W = 258, G = 34, X0 = 108;
        const steps = [
          ['h1', { icon: 'inbox', iconColor: '#d97706', iconBg: '#fffbeb', title: '1. Cola SQS', sub: 'Long polling 20 s + unwrap SNS' }],
          ['h2', { icon: 'filter', iconColor: '#2563eb', iconBg: '#eff6ff', title: '2. Pydantic DTO', sub: 'Tolerant Reader (extra=ignore)' }],
          ['h3', { icon: 'fingerprint', iconColor: '#7c3aed', iconBg: '#f5f3ff', title: '3. Idempotencia', sub: 'claim_event en BD (PK)' }],
          ['h4', { icon: 'compass', iconColor: '#0f2942', iconBg: '#f1f5f9', title: '4. Km parcial', sub: 'TravelPlan + Haversine' }],
          ['h5', { icon: 'octagon-alert', iconColor: '#dc2626', iconBg: '#fef2f2', title: '5. Cierre atómico', sub: 'UPDATE → INTERRUMPIDA' }],
          ['h6', { icon: 'send', iconColor: '#059669', iconBg: '#ecfdf5', title: '6. Outbox + ACK', sub: 'RutaFinalizadaEvent + Delete' }],
        ];
        steps.forEach(([id, o], i) => kit.node(id, { x: X0 + i * (W + G), y: Y, w: W, h: H, compact: true, ...o }));
        for (let i = 1; i < steps.length; i++) {
          kit.link('hl' + i, 'h' + i, 'h' + (i + 1), { fs: 'r50', ts: 'l50' });
        }

        kit.code('hu4Events', {
          x: 84, y: 392, w: 860, h: 508,
          title: 'Eventos procesados y emitidos · assignment_handler.py',
          fs: 14,
          typed: true,
          lines: [
            '<span class="tk-c"># 1. Entrada SQS · AsignacionInterrumpidaEvent (extra=ignore)</span>',
            '{',
            '  <span class="tk-f">"evento_id"</span>: <span class="tk-s">"7b4d...-uuid"</span>,',
            '  <span class="tk-f">"tipo_evento"</span>: <span class="tk-s">"AsignacionInterrumpidaEvent"</span>,',
            '  <span class="tk-f">"datos"</span>: { <span class="tk-f">"asignacion_id"</span>: <span class="tk-s">"asig-8472"</span> }',
            '}',
            '<span class="tk-c"># También almacena PlanViajeAsignacionEvent en planes_viaje</span>',
            '',
            '<span class="tk-c"># 2. Salida Outbox → AWS SNS · RutaFinalizadaEvent</span>',
            '{',
            '  <span class="tk-f">"tipo_evento"</span>: <span class="tk-s">"RutaFinalizadaEvent"</span>,',
            '  <span class="tk-f">"routing_key"</span>: <span class="tk-s">"telemetria.ruta.finalizada"</span>,',
            '  <span class="tk-f">"datos"</span>: {',
            '    <span class="tk-f">"asignacion_id"</span>: <span class="tk-s">"asig-8472"</span>, <span class="tk-f">"vehiculo_id"</span>: <span class="tk-s">"veh-501"</span>,',
            '    <span class="tk-f">"estado_ruta"</span>: <span class="tk-s">"INTERRUMPIDA"</span>,',
            '    <span class="tk-f">"distancia_recorrida_km"</span>: <span class="tk-n">9.62</span>',
            '  }',
            '}',
          ],
        });

        kit.box('hu4Patterns', {
          x: 976, y: 392, w: 860, h: 268, cls: 'card',
          style: 'padding:20px 24px;display:flex;flex-direction:column;gap:12px',
          html: `
            <div style="display:flex;align-items:center;gap:10px;font:800 18.5px var(--sans);color:var(--ink)">
              ${window.I('shield')} Cómo se desarrolló (Resiliencia y Mensajería)
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;flex:1">
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:12px 15px">
                <div style="font:700 13px var(--mono);color:var(--violet)">IDEMPOTENT CONSUMER</div>
                <div style="font:500 14.5px/1.4 var(--sans);color:var(--ink2);margin-top:4px"><code>ON CONFLICT DO NOTHING</code> en <code>eventos_procesados</code> evita reprocesar duplicados.</div>
              </div>
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:12px 15px">
                <div style="font:700 13px var(--mono);color:var(--accent)">GEODESIA PARCIAL</div>
                <div style="font:500 14.5px/1.4 var(--sans);color:var(--ink2);margin-top:4px"><code>TravelPlan.distance_at()</code> estima km recorridos según el tiempo transcurrido.</div>
              </div>
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:12px 15px">
                <div style="font:700 13px var(--mono);color:var(--red)">HISTORIAL INMUTABLE</div>
                <div style="font:500 14.5px/1.4 var(--sans);color:var(--ink2);margin-top:4px">Nunca borra la ruta; cierre condicional <code>WHERE estado = EN_CURSO</code>.</div>
              </div>
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:12px 15px">
                <div style="font:700 13px var(--mono);color:var(--orange-d)">REINTENTO + DLQ</div>
                <div style="font:500 14.5px/1.4 var(--sans);color:var(--ink2);margin-top:4px">Solo borra de SQS tras commit; sin plan o fallo BD reintenta y pasa a DLQ.</div>
              </div>
            </div>`,
        });

        kit.show(tl, ['hu4Grp', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'hl1', 'hl2', 'hl3', 'hl4', 'hl5'], at, { stagger: 0.05 });
        kit.packet(tl, 'hl1', { at: at + '+=0.35', label: 'SQS JSON', color: '#d97706' });
        kit.packet(tl, 'hl2', { at: at + '+=0.75', label: 'válido ✓', color: '#2563eb' });
        kit.packet(tl, 'hl3', { at: at + '+=1.15', label: 'evento nuevo', color: '#7c3aed' });
        kit.packet(tl, 'hl4', { at: at + '+=1.55', label: '9.62 km', color: '#0f2942' });
        kit.packet(tl, 'hl5', { at: at + '+=1.95', label: 'INTERRUMPIDA', color: '#dc2626' });
        kit.state(tl, 'h6', 'ok', at + '+=2.5');
        kit.show(tl, ['hu4Events', 'hu4Patterns'], at + '+=0.55', { stagger: 0.12 });
        kit.lines(tl, 'hu4Events', at + '+=0.75', { stagger: 0.04 });
      },
    },
    /* ── Beat 2: Transacción única y módulos en app/ ── */
    {
      caption: '<b>Una sola transacción ACID:</b> <code>SqlAlchemyAssignmentMessageStore</code> coordina <code>eventos_procesados</code>, <code>planes_viaje</code>, <code>rutas</code> y <code>outbox_eventos</code> sin commits parciales.',
      run(kit, tl, at) {
        kit.box('hu4Tx', {
          x: 976, y: 684, w: 540, h: 216, cls: 'card',
          style: 'padding:18px 22px;display:flex;flex-direction:column;justify-content:space-between',
          html: `
            <div style="display:flex;align-items:center;justify-content:space-between">
              <span style="font:800 16px var(--sans);color:var(--ink)">Transacción única (session.begin)</span>
              <span class="st-dot done" style="font-size:12.5px">0 llamadas HTTP</span>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font:600 12.5px var(--mono);color:var(--ink2)">
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:9px;padding:9px 11px"><span style="color:var(--violet)">1.</span> eventos_procesados</div>
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:9px;padding:9px 11px"><span style="color:var(--accent)">2.</span> planes_viaje</div>
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:9px;padding:9px 11px"><span style="color:var(--red)">3.</span> rutas (UPDATE)</div>
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:9px;padding:9px 11px"><span style="color:var(--green)">4.</span> outbox_eventos</div>
            </div>
            <div style="font:500 13px var(--sans);color:var(--muted)">Si no hay ruta activa, registra el evento y confirma en SQS sin error.</div>`,
        });

        kit.box('hu4Arch', {
          x: 1536, y: 684, w: 300, h: 216, cls: 'card',
          style: 'padding:16px 18px;display:flex;flex-direction:column;justify-content:space-between',
          html: `
            <div style="font:700 12px var(--mono);color:var(--red);text-transform:uppercase;letter-spacing:.8px">Módulos en app/</div>
            <div style="display:flex;flex-direction:column;gap:6px;font:600 12.5px/1.35 var(--mono);color:var(--ink2)">
              <div>• sqs_consumer.py</div>
              <div>• assignment_handler.py</div>
              <div>• assignment_message_service</div>
              <div>• assignment_message_store</div>
              <div>• travel_plan.py</div>
            </div>
            <div style="font:600 12px var(--sans);color:var(--green)">✓ Flujo E2E con SQS/DLQ</div>`,
        });

        kit.show(tl, ['hu4Tx', 'hu4Arch'], at, { stagger: 0.12 });
        kit.pulse(tl, 'h5', at + '+=0.3', '#dc2626');
      },
    },
  ],
});
