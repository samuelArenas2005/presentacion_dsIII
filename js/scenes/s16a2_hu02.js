/* =========================================================================
   Escena · HU-02 · Consultar Ruta Activa e Historial Propio del Conductor (JWT)
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's16a2_hu02',
  num: '',
  phase: 'Fase 3 · Historias de Usuario',
  kicker: 'Fase 3 · Desarrollo · Historia de Usuario HU-02',
  title: 'HU-02 · Ruta Activa e Historial Propio del Conductor',
  sub: 'Consulta de solo lectura con autorización JWT (rol CONDUCTOR) y aislamiento Anti-IDOR sobre PostgreSQL local.',
  pos: { x: 2400, y: 6200 },
  beats: [
    /* ── Beat 1: Flujo de autorización JWT + Anti-IDOR y respuesta ── */
    {
      caption: '<b>Seguridad y solo lectura (HU-02):</b> el <code>conductor_id</code> siempre se extrae del <b>JWT</b>, nunca del cliente, bloqueando accesos a rutas ajenas con <code>403 ACCESO_DENEGADO</code>.',
      run(kit, tl, at) {
        kit.group('hu2Grp', {
          x: 84, y: 185, w: 1752, h: 178,
          icon: 'shield-check', label: 'Flujo de ejecución · require_driver_authorization → RouteService (solo lectura)', small: 'HU-02',
          color: '#cbd5e1', bg: 'rgba(248,250,252,0.75)',
        });

        const Y = 226, H = 110, W = 258, G = 34, X0 = 108;
        const steps = [
          ['h1', { icon: 'key-round', iconColor: '#0f2942', iconBg: '#f1f5f9', title: '1. Token JWT', sub: 'Firma HS256 y vigencia (401)' }],
          ['h2', { icon: 'user', iconColor: '#0f2942', iconBg: '#f1f5f9', title: '2. Rol e identidad', sub: 'CONDUCTOR + conductor_id' }],
          ['h3', { icon: 'filter', iconColor: '#0f2942', iconBg: '#f1f5f9', title: '3. Validar formato', sub: 'asignacion_id regex (400)' }],
          ['h4', { icon: 'database', iconColor: '#0f2942', iconBg: '#f1f5f9', title: '4. BD local', sub: '0 llamadas HTTP · P95 < 200 ms' }],
          ['h5', { icon: 'shield', iconColor: '#2563eb', iconBg: '#eff6ff', title: '5. Anti-IDOR', sub: 'Valida dueño de ruta (403)' }],
          ['h6', { icon: 'circle-check', iconColor: '#0f2942', iconBg: '#f1f5f9', title: '6. 200 OK', sub: 'Ruta activa o historial' }],
        ];
        steps.forEach(([id, o], i) => kit.node(id, { x: X0 + i * (W + G), y: Y, w: W, h: H, compact: true, ...o }));
        for (let i = 1; i < steps.length; i++) {
          kit.link('hl' + i, 'h' + i, 'h' + (i + 1), { fs: 'r50', ts: 'l50' });
        }

        kit.code('hu2Resp', {
          x: 84, y: 392, w: 860, h: 508,
          title: 'GET /route/assignment/{asignacion_id} · DriverAssignmentRouteDTO',
          fs: 14,
          typed: true,
          lines: [
            '<span class="tk-c"># Header obligatorio: Authorization: Bearer &lt;jwt_conductor&gt;</span>',
            '<span class="tk-c"># Response · 200 OK (ruta EN_CURSO: fin y destino en null)</span>',
            '{',
            '  <span class="tk-f">"id"</span>: <span class="tk-s">"c9bf9e57-1685-4c89-bafb-ff5af830be8a"</span>,',
            '  <span class="tk-f">"asignacion_id"</span>: <span class="tk-s">"asig-8472"</span>,',
            '  <span class="tk-f">"vehiculo_id"</span>: <span class="tk-s">"veh-501"</span>,',
            '  <span class="tk-f">"conductor_id"</span>: <span class="tk-s">"cond-101"</span>,',
            '  <span class="tk-f">"estado"</span>: <span class="tk-s">"EN_CURSO"</span>,',
            '  <span class="tk-f">"hora_inicio"</span>: <span class="tk-s">"2026-10-29T08:00:00Z"</span>,',
            '  <span class="tk-f">"hora_fin"</span>: <span class="tk-k">null</span>, <span class="tk-f">"distancia_recorrida_km"</span>: <span class="tk-k">null</span>,',
            '  <span class="tk-f">"origen"</span>: { <span class="tk-f">"latitud"</span>: <span class="tk-n">3.4516</span>, <span class="tk-f">"longitud"</span>: <span class="tk-n">-76.532</span> },',
            '  <span class="tk-f">"destino"</span>: <span class="tk-k">null</span>',
            '}',
            '',
            '<span class="tk-c"># Códigos controlados:</span>',
            '<span class="tk-c"># 400 DATOS_INVALIDOS · 401 NO_AUTENTICADO · 403 ACCESO_DENEGADO</span>',
            '<span class="tk-c"># 404 RUTA_NO_ENCONTRADA · 503 SERVICIO_NO_DISPONIBLE</span>',
          ],
        });

        kit.box('hu2Rules', {
          x: 976, y: 392, w: 860, h: 268, cls: 'card',
          style: 'padding:20px 24px;display:flex;flex-direction:column;gap:12px',
          html: `
            <div style="display:flex;align-items:center;gap:10px;font:800 18px var(--sans);color:var(--ink)">
              ${window.I('lock')} Cómo se desarrolló (Seguridad y Rendimiento)
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;flex:1">
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:12px 15px">
                <div style="font:700 12.5px var(--mono);color:var(--navy)">JWT + ROL CONDUCTOR</div>
                <div style="font:500 14.5px/1.4 var(--sans);color:var(--ink2);margin-top:4px"><code>require_driver_authorization</code> valida firma/expiración y extrae <code>conductor_id</code> o <code>sub</code>.</div>
              </div>
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:12px 15px">
                <div style="font:700 12.5px var(--mono);color:var(--accent)">AISLAMIENTO ANTI-IDOR</div>
                <div style="font:500 14.5px/1.4 var(--sans);color:var(--ink2);margin-top:4px">Verifica <code>route.conductor_id == token.conductor_id</code>; si no coincide responde <code>403</code>.</div>
              </div>
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:12px 15px">
                <div style="font:700 12.5px var(--mono);color:var(--navy)">SOLO LECTURA LOCAL</div>
                <div style="font:500 14.5px/1.4 var(--sans);color:var(--ink2);margin-top:4px">Cero llamadas HTTP salientes y sin acoplamiento con Combustible (ECST).</div>
              </div>
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:12px 15px">
                <div style="font:700 12.5px var(--mono);color:var(--navy)">ÍNDICES P95 &lt; 200 ms</div>
                <div style="font:500 14.5px/1.4 var(--sans);color:var(--ink2);margin-top:4px">Índices <code>(asignacion_id, estado)</code> y <code>(conductor_id, hora_inicio)</code>.</div>
              </div>
            </div>`,
        });

        kit.show(tl, ['hu2Grp', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'hl1', 'hl2', 'hl3', 'hl4', 'hl5'], at, { stagger: 0.05 });
        kit.packet(tl, 'hl1', { at: at + '+=0.35', label: 'Bearer JWT', color: '#0f2942' });
        kit.packet(tl, 'hl2', { at: at + '+=0.75', label: 'cond-101', color: '#0f2942' });
        kit.packet(tl, 'hl3', { at: at + '+=1.15', label: 'formato OK', color: '#0f2942' });
        kit.packet(tl, 'hl4', { at: at + '+=1.55', label: 'SELECT local', icon: 'database', color: '#0f2942' });
        kit.packet(tl, 'hl5', { at: at + '+=1.95', label: 'dueño ✓', color: '#2563eb' });
        kit.state(tl, 'h6', 'ok', at + '+=2.5');
        kit.show(tl, ['hu2Resp', 'hu2Rules'], at + '+=0.55', { stagger: 0.12 });
        kit.lines(tl, 'hu2Resp', at + '+=0.75', { stagger: 0.04 });
      },
    },
    /* ── Beat 2: Historial propio en GET /route + módulos implementados ── */
    {
      caption: '<b>Historial propio en <code>GET /route</code>:</b> <code>resolve_driver_filter(auth)</code> filtra automáticamente por el conductor del token, con paginación y filtro por estado.',
      run(kit, tl, at) {
        kit.box('hu2Hist', {
          x: 976, y: 684, w: 540, h: 216, cls: 'card',
          style: 'padding:18px 22px;display:flex;flex-direction:column;justify-content:space-between',
          html: `
            <div style="display:flex;align-items:center;justify-content:space-between">
              <span style="font:800 16px var(--sans);color:var(--ink)">Historial propio · GET /route</span>
              <span style="font:700 12px var(--mono);color:var(--navy);background:var(--subtle2);padding:4px 9px;border-radius:7px">resolve_driver_filter</span>
            </div>
            <div style="font:500 14.5px/1.5 var(--sans);color:var(--ink2)">
              • Si el JWT tiene rol <code>CONDUCTOR</code>, inyecta automáticamente <code>conductor_id</code> en la consulta.<br>
              • Soporta filtro opcional por <code>estado</code> y paginación (<code>page</code>, <code>size</code>) ordenada descendentemente.<br>
              • Sin rutas registradas devuelve <code>200 OK</code> con <code>contenido: []</code> y <code>total: 0</code>.
            </div>`,
        });

        kit.box('hu2Arch', {
          x: 1536, y: 684, w: 300, h: 216, cls: 'card',
          style: 'padding:16px 18px;display:flex;flex-direction:column;justify-content:space-between',
          html: `
            <div style="font:700 12px var(--mono);color:var(--navy);text-transform:uppercase;letter-spacing:.8px">Módulos en app/</div>
            <div style="display:flex;flex-direction:column;gap:6px;font:600 12.5px/1.35 var(--mono);color:var(--ink2)">
              <div>• core/security.py</div>
              <div>• routes_query.py</div>
              <div>• route_service.py</div>
              <div>• route_query.py</div>
              <div>• route_repository.py</div>
            </div>
            <div style="font:600 12px var(--sans);color:var(--ink2)">✓ Pruebas JWT, Anti-IDOR y API</div>`,
        });

        kit.show(tl, ['hu2Hist', 'hu2Arch'], at, { stagger: 0.12 });
        kit.pulse(tl, 'h5', at + '+=0.3', '#2563eb');
      },
    },
  ],
});
