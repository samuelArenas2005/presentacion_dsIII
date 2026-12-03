/* =========================================================================
   Escena · HU-05 · Consulta Paginada, Detalle Histórico y Auditoría de Rutas
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's15d_hu05',
  num: '',
  phase: 'Fase 3 · Historias de Usuario',
  kicker: 'Fase 3 · Desarrollo · Historia de Usuario HU-05',
  title: 'HU-05 · Historial, Filtros y Detalle de Rutas',
  sub: 'Consulta paginada con filtros, detalle completo por ID (GET /route/{id}) y aislamiento automático por rol JWT.',
  pos: { x: 9600, y: 6200 },
  beats: [
    /* ── Beat 1: Flujo de la consulta GET /route ── */
    {
      caption: '<b>GET /route con filtros (HU-05):</b> Gerencia y MS Reportes Operativos consultan el historial paginado por estado, vehículo, asignación y fechas en &lt; 1.0 s.',
      run(kit, tl, at) {
        kit.group('hu5Grp', {
          x: 84, y: 185, w: 1752, h: 178,
          icon: 'search', label: 'Flujo de consulta · routes_query.py → RouteService → SqlAlchemyRouteRepository', small: 'HU-05',
          color: '#c4b5fd', bg: 'rgba(245,243,255,0.5)',
        });

        const Y = 226, H = 110, W = 258, G = 34, X0 = 108;
        const steps = [
          ['h1', { icon: 'search', iconColor: '#7c3aed', iconBg: '#f5f3ff', title: '1. Consulta REST', sub: 'GET /route o /route/{id}' }],
          ['h2', { icon: 'shield-check', iconColor: '#2563eb', iconBg: '#eff6ff', title: '2. Auth JWT', sub: 'resolve_driver_filter' }],
          ['h3', { icon: 'filter', iconColor: '#d97706', iconBg: '#fffbeb', title: '3. Validar query', sub: 'Fechas, estado, page/size' }],
          ['h4', { icon: 'database', iconColor: '#059669', iconBg: '#ecfdf5', title: '4. Índices BD', sub: '4 índices compuestos' }],
          ['h5', { icon: 'layers', iconColor: '#0f2942', iconBg: '#f1f5f9', title: '5. Orden estable', sub: 'hora_inicio DESC, id DESC' }],
          ['h6', { icon: 'circle-check', iconColor: '#059669', iconBg: '#ecfdf5', title: '6. 200 OK', sub: 'Paginado o detalle' }],
        ];
        steps.forEach(([id, o], i) => kit.node(id, { x: X0 + i * (W + G), y: Y, w: W, h: H, compact: true, ...o }));
        for (let i = 1; i < steps.length; i++) {
          kit.link('hl' + i, 'h' + i, 'h' + (i + 1), { fs: 'r50', ts: 'l50' });
        }

        /* Panel izquierdo: parámetros de consulta */
        kit.box('hu5Params', {
          x: 84, y: 392, w: 500, h: 508, cls: 'card',
          style: 'padding:20px 24px;display:flex;flex-direction:column;gap:12px',
          html: `
            <div style="font:800 17px var(--sans);color:var(--ink);display:flex;align-items:center;gap:8px">
              ${window.I('filter')} Query Params · GET /route
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;flex:1">
              ${[
                ['asignacion_id', 'texto (min 1)', '#7c3aed'],
                ['vehiculo_id', 'texto (min 1)', '#7c3aed'],
                ['estado', 'EN_CURSO | FINALIZADA | INTERRUMPIDA', '#d97706'],
                ['fecha_desde', 'AAAA-MM-DD (≤ fecha_hasta)', '#059669'],
                ['fecha_hasta', 'AAAA-MM-DD (hasta 23:59:59 UTC)', '#059669'],
                ['page', 'entero ≥ 0 (default: 0)', '#2563eb'],
                ['size', 'entero 1–100 (default: 20)', '#2563eb'],
              ].map(([k, v, c]) => `
                <div style="background:var(--subtle);border:1px solid var(--line);border-radius:10px;padding:9px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px">
                  <code style="font:700 13px var(--mono);color:${c}">${k}</code>
                  <span style="font:500 12.5px var(--sans);color:var(--muted);text-align:right">${v}</span>
                </div>`).join('')}
            </div>`,
        });

        /* Panel centro: respuesta 200 paginada */
        kit.code('hu5Resp', {
          x: 608, y: 392, w: 620, h: 508,
          title: 'GET /route · 200 OK — PaginatedResponse[RouteSummaryDTO]',
          fs: 13.5,
          typed: true,
          lines: [
            '<span class="tk-c"># Listado paginado (soporte Proceso 6 Reportes)</span>',
            '{',
            '  <span class="tk-f">"contenido"</span>: [',
            '    {',
            '      <span class="tk-f">"id"</span>: <span class="tk-s">"ruta-7291"</span>,',
            '      <span class="tk-f">"asignacion_id"</span>: <span class="tk-s">"asig-8472"</span>,',
            '      <span class="tk-f">"vehiculo_id"</span>: <span class="tk-s">"veh-501"</span>,',
            '      <span class="tk-f">"estado"</span>: <span class="tk-s">"FINALIZADA"</span>,',
            '      <span class="tk-f">"distancia_recorrida_km"</span>: <span class="tk-n">18.45</span>,',
            '      <span class="tk-f">"hora_inicio"</span>: <span class="tk-s">"2026-10-29T08:00Z"</span>,',
            '      <span class="tk-f">"hora_fin"</span>: <span class="tk-s">"2026-10-29T10:30Z"</span>',
            '    }',
            '  ],',
            '  <span class="tk-f">"page"</span>: <span class="tk-n">0</span>, <span class="tk-f">"size"</span>: <span class="tk-n">20</span>, <span class="tk-f">"total"</span>: <span class="tk-n">143</span>',
            '}',
            '',
            '<span class="tk-c"># 0 resultados → 200 { contenido: [], total: 0 } (nunca 404)</span>',
            '<span class="tk-c"># fecha_desde &gt; fecha_hasta → 400 DATOS_INVALIDOS</span>',
          ],
        });

        /* Panel derecho superior: reglas clave */
        kit.box('hu5Rules', {
          x: 1252, y: 392, w: 584, h: 244, cls: 'card',
          style: 'padding:18px 22px;display:flex;flex-direction:column;gap:10px',
          html: `
            <div style="font:800 17px var(--sans);color:var(--ink);display:flex;align-items:center;gap:8px">
              ${window.I('list-checks')} Reglas e Índices en PostgreSQL
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:9px;flex:1">
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:11px;padding:10px 12px">
                <div style="font:700 12px var(--mono);color:var(--violet)">ORDEN ESTABLE</div>
                <div style="font:500 13.5px/1.35 var(--sans);color:var(--ink2);margin-top:3px"><code>hora_inicio DESC, id DESC</code> sin saltos entre páginas.</div>
              </div>
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:11px;padding:10px 12px">
                <div style="font:700 12px var(--mono);color:var(--accent)">RENDIMIENTO &lt; 1 s</div>
                <div style="font:500 13.5px/1.35 var(--sans);color:var(--ink2);margin-top:3px">Índices compuestos por estado, vehículo, asignación y conductor.</div>
              </div>
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:11px;padding:10px 12px">
                <div style="font:700 12px var(--mono);color:var(--green)">SOLO LECTURA</div>
                <div style="font:500 13.5px/1.35 var(--sans);color:var(--ink2);margin-top:3px">Cero llamadas HTTP salientes; 503 si falla BD local.</div>
              </div>
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:11px;padding:10px 12px">
                <div style="font:700 12px var(--mono);color:var(--orange-d)">ANTI-IDOR (HU-02)</div>
                <div style="font:500 13.5px/1.35 var(--sans);color:var(--ink2);margin-top:3px">Si JWT es <code>CONDUCTOR</code>, filtra automáticamente por su ID.</div>
              </div>
            </div>`,
        });

        kit.show(tl, ['hu5Grp', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'hl1', 'hl2', 'hl3', 'hl4', 'hl5'], at, { stagger: 0.05 });
        kit.packet(tl, 'hl1', { at: at + '+=0.35', label: 'GET /route', color: '#7c3aed' });
        kit.packet(tl, 'hl2', { at: at + '+=0.75', label: 'JWT OK', color: '#2563eb' });
        kit.packet(tl, 'hl3', { at: at + '+=1.15', label: 'filtros OK', color: '#d97706' });
        kit.packet(tl, 'hl4', { at: at + '+=1.55', label: 'índices BD', icon: 'database', color: '#059669' });
        kit.packet(tl, 'hl5', { at: at + '+=1.95', label: 'page 0 / 20', color: '#0f2942' });
        kit.state(tl, 'h6', 'ok', at + '+=2.5');
        kit.show(tl, ['hu5Params', 'hu5Resp', 'hu5Rules'], at + '+=0.5', { stagger: 0.12 });
        kit.lines(tl, 'hu5Resp', at + '+=0.7', { stagger: 0.04 });
      },
    },
    /* ── Beat 2: Detalle por ID (GET /route/{id}) y enlace con asignación ── */
    {
      caption: '<b>Detalle completo:</b> <code>GET /route/{id}</code> retorna <code>RouteDetailDTO</code> con <code>conductor_id</code> y coordenadas; además <code>GET /route/assignment/{id}</code> atiende consultas del conductor (HU-02).',
      run(kit, tl, at) {
        kit.code('hu5Detail', {
          x: 1252, y: 656, w: 584, h: 244,
          title: 'GET /route/{route_id} · RouteDetailDTO (200 / 404)',
          fs: 13.2,
          typed: true,
          lines: [
            '{ <span class="tk-f">"id"</span>: <span class="tk-s">"ruta-7291"</span>, <span class="tk-f">"conductor_id"</span>: <span class="tk-s">"cond-101"</span>,',
            '  <span class="tk-f">"estado"</span>: <span class="tk-s">"FINALIZADA"</span>, <span class="tk-f">"distancia_recorrida_km"</span>: <span class="tk-n">18.45</span>,',
            '  <span class="tk-f">"coordenada_origen"</span>:  { <span class="tk-f">"latitud"</span>: <span class="tk-n">3.4516</span>, <span class="tk-f">"longitud"</span>: <span class="tk-n">-76.532</span> },',
            '  <span class="tk-f">"coordenada_destino"</span>: { <span class="tk-f">"latitud"</span>: <span class="tk-n">3.6175</span>, <span class="tk-f">"longitud"</span>: <span class="tk-n">-76.532</span> } }',
            '',
            '<span class="tk-c"># + GET /route/assignment/{id} (HU-02 · JWT CONDUCTOR · 403 Anti-IDOR)</span>',
          ],
        });

        kit.show(tl, 'hu5Detail', at);
        kit.lines(tl, 'hu5Detail', at + '+=0.15', { stagger: 0.05 });
        kit.pulse(tl, 'h4', at + '+=0.3', '#7c3aed');
      },
    },
  ],
});
