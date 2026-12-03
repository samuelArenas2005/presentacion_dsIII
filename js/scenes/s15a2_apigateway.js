/* =========================================================================
   Escena · API Gateway, AWS Cognito, JWT, Rate Limiting y Rutas
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's15a2_apigateway',
  num: '',
  phase: 'Infraestructura y mensajería',
  kicker: 'Fase 3 · Desarrollo · Puerta de Entrada y Seguridad',
  title: 'API Gateway, Cognito y Enrutamiento',
  sub: 'Puerta de entrada única para todos los microservicios con Rate Limiting, validación JWT y roles en AWS Cognito.',
  pos: { x: 12000, y: 6200 },
  beats: [
    /* ── Beat 1: Flujo de petición + Concepto + Rutas ── */
    {
      caption: '<b>Puerta de entrada única:</b> el API Gateway aplica <b>Rate Limiting</b>, valida el <b>JWT</b> y los roles contra <b>AWS Cognito</b> antes de enrutar hacia nuestro backend.',
      run(kit, tl, at) {
        kit.group('agGrp', {
          x: 84, y: 185, w: 1752, h: 192,
          icon: 'network', label: 'Flujo de Petición · API Gateway Compartido', small: 'JWT + Cognito + Rate Limiting',
          color: '#a7f3d0', bg: 'rgba(236,253,245,0.45)',
        });

        kit.node('ag_cli', {
          x: 112, y: 230, w: 280, h: 122, compact: true,
          icon: 'globe', iconColor: '#2563eb', iconBg: '#eff6ff',
          title: 'Clientes / MS', sub: 'Petición + Token JWT',
        });

        kit.node('ag_gw', {
          x: 470, y: 224, w: 360, h: 134, cls: 'ctr-3d',
          logos: ['aws'],
          title: 'AWS API Gateway', sub: 'Entrada única · Rate Limiting · Enrutador',
        });

        kit.node('ag_cog', {
          x: 920, y: 230, w: 300, h: 122, compact: true,
          logos: ['jwt'],
          title: 'AWS Cognito', sub: 'Verifica JWT, usuarios y roles',
        });

        kit.node('ag_rt', {
          x: 1300, y: 230, w: 230, h: 122, compact: true,
          icon: 'route', iconColor: '#7c3aed', iconBg: '#f5f3ff',
          title: 'Rutas /route', sub: 'GET · POST · /start · /assignment',
        });

        kit.node('ag_be', {
          x: 1600, y: 230, w: 212, h: 122, compact: true,
          logos: ['fastapi'],
          title: 'Backend EC2', sub: 'Contenedor :8000',
        });

        kit.link('agl1', 'ag_cli', 'ag_gw', { fs: 'r50', ts: 'l50', label: 'Bearer JWT' });
        kit.link('agl2', 'ag_gw', 'ag_cog', { fs: 'r50', ts: 'l50', label: 'Auth + Roles' });
        kit.link('agl3', 'ag_cog', 'ag_rt', { fs: 'r50', ts: 'l50', label: 'Autorizado' });
        kit.link('agl4', 'ag_rt', 'ag_be', { fs: 'r50', ts: 'l50', label: 'Proxy :8000' });

        /* Panel izquierdo: Concepto + Seguridad + Rutas */
        kit.box('agInfo', {
          x: 84, y: 404, w: 860, h: 492, cls: 'card',
          style: 'padding:20px 24px;display:flex;flex-direction:column;gap:14px',
          html: `
            <div style="display:flex;align-items:center;justify-content:space-between">
              <div style="display:flex;align-items:center;gap:10px;font:800 17.5px var(--sans);color:var(--ink)">
                ${window.I('shield-check')} ¿Qué hace nuestro API Gateway?
              </div>
              <span class="mono" style="font-size:12px;font-weight:700;color:var(--accent);background:#eff6ff;padding:4px 10px;border-radius:999px">ENTRADA ÚNICA</span>
            </div>

            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:12px 14px">
                <div style="font:700 12px var(--mono);color:#2563eb">ÚNICO PARA TODOS</div>
                <div style="font:500 13.5px/1.4 var(--sans);color:var(--ink2);margin-top:4px">Un solo API Gateway recibe peticiones de clientes y otros MS.</div>
              </div>
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:12px 14px">
                <div style="font:700 12px var(--mono);color:#d97706">RATE LIMITING</div>
                <div style="font:500 13.5px/1.4 var(--sans);color:var(--ink2);margin-top:4px">Controla la tasa de peticiones para proteger el backend.</div>
              </div>
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:12px 14px">
                <div style="font:700 12px var(--mono);color:#059669">JWT + COGNITO</div>
                <div style="font:500 13.5px/1.4 var(--sans);color:var(--ink2);margin-top:4px">Valida token JWT, usuarios y roles en AWS Cognito.</div>
              </div>
            </div>

            <div style="font:800 16px var(--sans);color:var(--ink);display:flex;align-items:center;gap:8px;margin-top:2px">
              ${window.I('route')} Rutas expuestas para Telemetría
            </div>

            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;flex:1">
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:12px 14px;display:flex;flex-direction:column;justify-content:center;gap:4px">
                <div style="display:flex;align-items:center;gap:8px">
                  <span class="method get">GET</span><span class="method post">POST</span>
                  <code style="font:700 14px var(--mono);color:var(--ink)">/route</code>
                </div>
                <div style="font:500 13px var(--muted)">Listar historial y finalizar ruta.</div>
              </div>

              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:12px 14px;display:flex;flex-direction:column;justify-content:center;gap:4px">
                <div style="display:flex;align-items:center;gap:8px">
                  <span class="method get">GET</span>
                  <code style="font:700 14px var(--mono);color:var(--ink)">/route/{route_id}</code>
                </div>
                <div style="font:500 13px var(--muted)">Buscar detalle de ruta por su ID.</div>
              </div>

              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:12px 14px;display:flex;flex-direction:column;justify-content:center;gap:4px">
                <div style="display:flex;align-items:center;gap:8px">
                  <span class="method post">POST</span>
                  <code style="font:700 14px var(--mono);color:var(--ink)">/route/start</code>
                </div>
                <div style="font:500 13px var(--muted)">Iniciar un trayecto activo.</div>
              </div>

              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:12px 14px;display:flex;flex-direction:column;justify-content:center;gap:4px">
                <div style="display:flex;align-items:center;gap:8px">
                  <span class="method get">API</span>
                  <code style="font:700 14px var(--mono);color:var(--ink)">/assignment</code>
                </div>
                <div style="font:500 13px var(--muted)">Operaciones ligadas a asignaciones.</div>
              </div>
            </div>`,
        });

        kit.show(tl, ['agGrp', 'ag_cli', 'ag_gw', 'ag_cog', 'ag_rt', 'ag_be', 'agl1', 'agl2', 'agl3', 'agl4'], at, { stagger: 0.055 });
        kit.packet(tl, 'agl1', { at: at + '+=0.35', label: 'JWT + Rate Limit', icon: 'lock', color: '#2563eb' });
        kit.packet(tl, 'agl2', { at: at + '+=0.8', label: 'Cognito Roles', color: '#059669' });
        kit.packet(tl, 'agl3', { at: at + '+=1.25', label: '/route/*', color: '#7c3aed' });
        kit.packet(tl, 'agl4', { at: at + '+=1.65', label: 'EC2 :8000', color: '#0f2942' });
        kit.show(tl, 'agInfo', at + '+=0.55', { dur: 0.55 });
      },
    },

    /* ── Beat 2: Imagen de integración de API Gateway ── */
    {
      caption: '<b>Integración en AWS:</b> haz clic sobre la captura de <b>Integración API Gateway</b> para inspeccionar las rutas y la configuración en detalle.',
      run(kit, tl, at) {
        kit.box('agDiag', {
          x: 976, y: 404, w: 860, h: 492,
          html: window.Hx.diagram(
            'integracion_apigateway.jpeg',
            'Integración API Gateway — Rutas y Seguridad JWT / Cognito',
            'Configuración de rutas (/route, /{route_id}, /start, /assignment) e integración con el contenedor en AWS EC2.'
          ),
        });

        kit.show(tl, 'agDiag', at, { dur: 0.55 });
        kit.state(tl, 'ag_gw', 'ok', at + '+=0.15');
        kit.pulse(tl, 'ag_gw', at + '+=0.2', '#059669');
        kit.pulse(tl, 'agDiag', at + '+=0.4', '#2563eb');
      },
    },
  ],
});
