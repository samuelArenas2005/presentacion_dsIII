/* =========================================================================
   Escena · HU-05 · Consulta y Auditoría del Historial de Rutas (GET /route)
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's15d_hu05',
  num: '',
  phase: 'Fase 3 · Desarrollo',
  kicker: 'Fase 3 · Desarrollo · Historia de Usuario HU-05',
  title: 'HU-05 · Historial y Auditoría de Rutas',
  sub: 'La Gerencia consulta rutas con filtros, paginación y orden estable para auditoría y KPIs.',
  pos: { x: 26400, y: 4650 },
  beats: [
    /* ── Beat 1: Flujo de la consulta GET /route ── */
    {
      caption: '<b>GET /route con filtros:</b> la Gerencia consulta el historial de rutas filtrando por estado, vehículo, asignación y fechas. El sistema responde paginado y ordenado.',
      run(kit, tl, at) {
        kit.group('hu5Grp', {
          x: 84, y: 185, w: 1752, h: 178,
          icon: 'search', label: 'Flujo de consulta GET /route', small: 'HU-05',
          color: '#7c3aed', bg: 'rgba(245,243,255,0.5)',
        });

        const Y = 226, H = 110, W = 258, G = 34, X0 = 108;
        const steps = [
          ['h1', { icon: 'building-2',  iconColor: '#7c3aed', iconBg: '#f5f3ff', title: '1. Gerencia', sub: 'Envía GET /route con filtros' }],
          ['h2', { icon: 'filter',      iconColor: '#2563eb', iconBg: '#eff6ff', title: '2. Validar params', sub: 'Tipos, rangos y formatos' }],
          ['h3', { icon: 'database',    iconColor: '#059669', iconBg: '#ecfdf5', title: '3. Consultar BD', sub: 'Índices en estado + hora_inicio' }],
          ['h4', { icon: 'arrow-down-a-z', iconColor: '#d97706', iconBg: '#fffbeb', title: '4. Ordenar', sub: 'Desc por hora_inicio' }],
          ['h5', { icon: 'layers',      iconColor: '#0f2942', iconBg: '#f1f5f9', title: '5. Paginar', sub: 'page / size (1-100)' }],
          ['h6', { icon: 'circle-check',iconColor: '#059669', iconBg: '#ecfdf5', title: '6. 200 OK', sub: 'contenido + total' }],
        ];
        steps.forEach(([id, o], i) => kit.node(id, { x: X0 + i * (W + G), y: Y, w: W, h: H, compact: true, ...o }));
        for (let i = 1; i < steps.length; i++) {
          kit.link('hl' + i, 'h' + i, 'h' + (i + 1), { fs: 'r50', ts: 'l50' });
        }

        /* Panel izquierdo: parámetros de consulta */
        kit.box('hu5Params', {
          x: 84, y: 392, w: 540, h: 508, cls: 'card',
          style: 'padding:20px 24px;display:flex;flex-direction:column;gap:14px',
          html: `
            <div style="font:800 17px var(--sans);color:var(--ink);display:flex;align-items:center;gap:8px">
              ${window.I('filter')} Parámetros opcionales
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;flex:1">
              ${[
                ['asignacion_id', 'texto', '#7c3aed'],
                ['vehiculo_id',   'texto', '#7c3aed'],
                ['estado',        'EN_CURSO | FINALIZADA | INTERRUMPIDA', '#d97706'],
                ['fecha_desde',   'AAAA-MM-DD', '#059669'],
                ['fecha_hasta',   'AAAA-MM-DD', '#059669'],
                ['page',          'entero ≥ 0 (default: 0)', '#2563eb'],
                ['size',          'entero 1-100 (default: 20)', '#2563eb'],
              ].map(([k, v, c]) => `
                <div style="background:var(--subtle);border:1px solid var(--line);border-radius:10px;padding:9px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px">
                  <code style="font:700 13.5px var(--mono);color:${c}">${k}</code>
                  <span style="font:500 12.5px var(--sans);color:var(--muted);text-align:right">${v}</span>
                </div>`).join('')}
            </div>`,
        });

        /* Panel centro: respuesta 200 */
        kit.code('hu5Resp', {
          x: 648, y: 392, w: 680, h: 508,
          title: 'GET /route · 200 OK — respuesta paginada',
          fs: 14,
          typed: true,
          lines: [
            '<span class="tk-c"># Respuesta estándar paginada</span>',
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
            '  <span class="tk-f">"page"</span>: <span class="tk-n">0</span>,',
            '  <span class="tk-f">"size"</span>: <span class="tk-n">20</span>,',
            '  <span class="tk-f">"total"</span>: <span class="tk-n">143</span>',
            '}',
          ],
        });

        /* Panel derecho: reglas clave */
        kit.box('hu5Rules', {
          x: 1352, y: 392, w: 484, h: 508, cls: 'card',
          style: 'padding:20px 24px;display:flex;flex-direction:column;gap:12px',
          html: `
            <div style="font:800 17px var(--sans);color:var(--ink);display:flex;align-items:center;gap:8px">
              ${window.I('list-checks')} Reglas clave
            </div>
            <div style="display:flex;flex-direction:column;gap:9px;flex:1">
              ${[
                ['ORDEN ESTABLE',   '#7c3aed', 'Siempre desc por hora_inicio. Sin cambios → misma página = mismos registros.'],
                ['LISTA VACÍA',     '#059669', '0 resultados → 200 con contenido:[] y total:0. Nunca 404.'],
                ['< 1 s',           '#2563eb', 'Respuesta en < 1,0 s bajo carga normal (índices en BD).'],
                ['400 inválido',    '#d97706', 'size=0 o fecha mal formateada → 400 DATOS_INVALIDOS + errores.'],
                ['503 sin BD',      '#ef4444', 'BD sin responder → 503 SERVICIO_NO_DISPONIBLE.'],
              ].map(([label, c, desc]) => `
                <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:11px 14px">
                  <div style="font:700 12.5px var(--mono);color:${c}">${label}</div>
                  <div style="font:500 14px/1.4 var(--sans);color:var(--ink2);margin-top:4px">${desc}</div>
                </div>`).join('')}
            </div>`,
        });

        kit.show(tl, ['hu5Grp', 'h1','h2','h3','h4','h5','h6','hl1','hl2','hl3','hl4','hl5'], at, { stagger: 0.05 });
        kit.packet(tl, 'hl1', { at: at + '+=0.35', label: 'GET /route', color: '#7c3aed' });
        kit.packet(tl, 'hl2', { at: at + '+=0.75', label: 'params OK', color: '#2563eb' });
        kit.packet(tl, 'hl3', { at: at + '+=1.15', label: 'query BD', icon: 'database', color: '#059669' });
        kit.packet(tl, 'hl4', { at: at + '+=1.55', label: 'hora_inicio ↓', color: '#d97706' });
        kit.packet(tl, 'hl5', { at: at + '+=1.95', label: 'page 0/20', color: '#0f2942' });
        kit.state(tl, 'h6', 'ok', at + '+=2.5');
        kit.show(tl, ['hu5Params', 'hu5Resp', 'hu5Rules'], at + '+=0.5', { stagger: 0.12 });
        kit.lines(tl, 'hu5Resp', at + '+=0.7', { stagger: 0.045 });
      },
    },

  ],
});
