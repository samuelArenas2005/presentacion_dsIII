/* =========================================================================
   Escena · HU-01 · Iniciar Ruta Asociada a Asignación Activa (POST /routes/start)
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's16a_hu01',
  num: '',
  phase: 'Fase 3 · Historias de Usuario',
  kicker: 'Fase 3 · Desarrollo · Historia de Usuario HU-01',
  title: 'HU-01 · Iniciar Ruta Asociada a Asignación Activa',
  sub: 'El conductor inicia su recorrido validando la asignación con Circuit Breaker y publicando RutaIniciadaEvent vía Outbox.',
  pos: { x: 0, y: 6200 },
  beats: [
    /* ── Beat 1: Flujo paso a paso de POST /routes/start ── */
    {
      caption: '<b>Inicio de ruta (HU-01):</b> validamos unicidad local, consultamos el <b>MS de Asignaciones</b> protegido con <b>Circuit Breaker</b> y guardamos ruta + evento en una sola transacción.',
      run(kit, tl, at) {
        kit.group('hu1Grp', {
          x: 84, y: 185, w: 1752, h: 178,
          icon: 'play', label: 'Flujo de ejecución · POST /routes/start (StartRouteService)', small: 'HU-01',
          color: '#93c5fd', bg: 'rgba(239,246,255,0.5)',
        });

        const Y = 226, H = 110, W = 258, G = 34, X0 = 108;
        const steps = [
          ['h1', { icon: 'send', iconColor: '#2563eb', iconBg: '#eff6ff', title: '1. Orden inicio', sub: 'Solo envía asignacion_id' }],
          ['h2', { icon: 'fingerprint', iconColor: '#7c3aed', iconBg: '#f5f3ff', title: '2. Unicidad', sub: 'Índice UNIQUE local (409)' }],
          ['h3', { icon: 'shield-check', iconColor: '#d97706', iconBg: '#fffbeb', title: '3. Asignaciones', sub: 'GET + Circuit Breaker 2 s' }],
          ['h4', { icon: 'list-checks', iconColor: '#0f2942', iconBg: '#f1f5f9', title: '4. Validar estado', sub: 'Solo PENDIENTE + IDs' }],
          ['h5', { icon: 'database', iconColor: '#059669', iconBg: '#ecfdf5', title: '5. Outbox ACID', sub: 'rutas + outbox_eventos' }],
          ['h6', { icon: 'circle-check', iconColor: '#059669', iconBg: '#ecfdf5', title: '6. 201 Created', sub: 'Ruta EN_CURSO en Cali' }],
        ];
        steps.forEach(([id, o], i) => kit.node(id, { x: X0 + i * (W + G), y: Y, w: W, h: H, compact: true, ...o }));
        for (let i = 1; i < steps.length; i++) {
          kit.link('hl' + i, 'h' + i, 'h' + (i + 1), { fs: 'r50', ts: 'l50' });
        }

        kit.code('hu1Req', {
          x: 84, y: 392, w: 860, h: 508,
          title: 'POST /routes/start · routes_start.py → StartRouteService',
          fs: 14.5,
          typed: true,
          lines: [
            '<span class="tk-c"># Request · RouteStartDTO (el servidor fija origen y hora)</span>',
            '{ <span class="tk-f">"asignacion_id"</span>: <span class="tk-s">"f47ac10b-58cc-4372-a567-0e02b2c3d479"</span> }',
            '',
            '<span class="tk-c"># Response · 201 Created (origen: Centro de Operaciones)</span>',
            '{',
            '  <span class="tk-f">"id"</span>: <span class="tk-s">"c9bf9e57-1685-4c89-bafb-ff5af830be8a"</span>,',
            '  <span class="tk-f">"asignacion_id"</span>: <span class="tk-s">"f47ac10b-58cc-4372-a567-0e02b2c3d479"</span>,',
            '  <span class="tk-f">"vehiculo_id"</span>: <span class="tk-s">"a3bb189e-8bf9-3888-9912-ace4e6543001"</span>,',
            '  <span class="tk-f">"conductor_id"</span>: <span class="tk-s">"7c9e6679-7425-40de-944b-e07fc1f90ae7"</span>,',
            '  <span class="tk-f">"estado"</span>: <span class="tk-s">"EN_CURSO"</span>,',
            '  <span class="tk-f">"origen"</span>: { <span class="tk-f">"latitud"</span>: <span class="tk-n">3.4516</span>, <span class="tk-f">"longitud"</span>: <span class="tk-n">-76.532</span> }',
            '}',
            '',
            '<span class="tk-c"># Códigos controlados:</span>',
            '<span class="tk-c"># 400 DATOS_INVALIDOS · 404 ASIGNACION_NO_ENCONTRADA</span>',
            '<span class="tk-c"># 409 ASIGNACION_NO_PENDIENTE / RUTA_DUPLICADA · 503 Caída</span>',
          ],
        });

        kit.box('hu1Patterns', {
          x: 976, y: 392, w: 860, h: 268, cls: 'card',
          style: 'padding:20px 24px;display:flex;flex-direction:column;gap:12px',
          html: `
            <div style="display:flex;align-items:center;gap:10px;font:800 18.5px var(--sans);color:var(--ink)">
              ${window.I('shield-check')} Cómo se desarrolló (Patrones y Reglas)
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;flex:1">
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:12px 15px">
                <div style="font:700 13px var(--mono);color:var(--orange-d)">CIRCUIT BREAKER</div>
                <div style="font:500 14.5px/1.4 var(--sans);color:var(--ink2);margin-top:4px"><code>HttpAssignmentsClient</code>: timeout 2.0 s, 5 fallos abre 30 s → 503.</div>
              </div>
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:12px 15px">
                <div style="font:700 13px var(--mono);color:var(--accent)">TOLERANT READER</div>
                <div style="font:500 14.5px/1.4 var(--sans);color:var(--ink2);margin-top:4px">Lee <code>estado/status</code>, <code>vehiculo_id</code> y <code>conductor_id</code> propagando Correlation-Id.</div>
              </div>
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:12px 15px">
                <div style="font:700 13px var(--mono);color:var(--green)">TRANSACTIONAL OUTBOX</div>
                <div style="font:500 14.5px/1.4 var(--sans);color:var(--ink2);margin-top:4px"><code>UnitOfWork</code> confirma ruta y evento juntos; si falla BD, rollback total.</div>
              </div>
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:12px 15px">
                <div style="font:700 13px var(--mono);color:var(--violet)">CONCURRENCIA UNIQUE</div>
                <div style="font:500 14.5px/1.4 var(--sans);color:var(--ink2);margin-top:4px">2 peticiones simultáneas: 1 gana <code>201</code> y la otra recibe <code>409</code>.</div>
              </div>
            </div>`,
        });

        kit.show(tl, ['hu1Grp', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'hl1', 'hl2', 'hl3', 'hl4', 'hl5'], at, { stagger: 0.05 });
        kit.packet(tl, 'hl1', { at: at + '+=0.35', label: 'asignacion_id', color: '#2563eb' });
        kit.packet(tl, 'hl2', { at: at + '+=0.75', label: 'sin duplicado', color: '#7c3aed' });
        kit.packet(tl, 'hl3', { at: at + '+=1.15', label: 'GET /asignaciones', color: '#d97706' });
        kit.packet(tl, 'hl4', { at: at + '+=1.55', label: 'PENDIENTE ✓', color: '#0f2942' });
        kit.packet(tl, 'hl5', { at: at + '+=1.95', label: 'ACID commit', icon: 'database', color: '#059669' });
        kit.state(tl, 'h6', 'ok', at + '+=2.5');
        kit.show(tl, ['hu1Req', 'hu1Patterns'], at + '+=0.55', { stagger: 0.12 });
        kit.lines(tl, 'hu1Req', at + '+=0.75', { stagger: 0.045 });
      },
    },
    /* ── Beat 2: Evento publicado y capas Clean Architecture ── */
    {
      caption: '<b>Desacoplamiento asíncrono:</b> Telemetría no modifica Asignaciones directamente; publica <code>RutaIniciadaEvent</code> en AWS SNS para que los demás servicios reaccionen.',
      run(kit, tl, at) {
        kit.code('hu1Evt', {
          x: 976, y: 684, w: 540, h: 216,
          title: 'Outbox → SNS · RutaIniciadaEvent',
          fs: 13.5,
          typed: true,
          lines: [
            '{ <span class="tk-f">"tipo_evento"</span>: <span class="tk-s">"RutaIniciadaEvent"</span>,',
            '  <span class="tk-f">"routing_key"</span>: <span class="tk-s">"telemetria.ruta.iniciada"</span>,',
            '  <span class="tk-f">"datos"</span>: { <span class="tk-f">"ruta_id"</span>, <span class="tk-f">"asignacion_id"</span>,',
            '    <span class="tk-f">"vehiculo_id"</span>, <span class="tk-f">"conductor_id"</span>,',
            '    <span class="tk-f">"estado"</span>: <span class="tk-s">"EN_CURSO"</span> } }',
          ],
        });

        kit.box('hu1Arch', {
          x: 1536, y: 684, w: 300, h: 216, cls: 'card',
          style: 'padding:16px 18px;display:flex;flex-direction:column;justify-content:space-between',
          html: `
            <div style="font:700 12px var(--mono);color:var(--accent);text-transform:uppercase;letter-spacing:.8px">Módulos en app/</div>
            <div style="display:flex;flex-direction:column;gap:6px;font:600 12.5px/1.35 var(--mono);color:var(--ink2)">
              <div>• routes_start.py</div>
              <div>• start_service.py</div>
              <div>• assignments_clients.py</div>
              <div>• circuit_breaker.py</div>
              <div>• route.py · events.py</div>
            </div>
            <div style="font:600 12px var(--sans);color:var(--green)">✓ Pruebas unitarias e integración</div>`,
        });

        kit.show(tl, ['hu1Evt', 'hu1Arch'], at, { stagger: 0.12 });
        kit.lines(tl, 'hu1Evt', at + '+=0.15', { stagger: 0.06 });
        kit.pulse(tl, 'h5', at + '+=0.3', '#059669');
      },
    },
  ],
});
