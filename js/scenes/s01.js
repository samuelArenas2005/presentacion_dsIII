/* =========================================================================
   Escena 03 (s01) · Visión General del Proyecto FleetOps y Telemetría y Rutas
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's01',
  num: '03',
  phase: 'Introducción',
  kicker: 'Introducción y Contexto · Universidad del Valle',
  title: 'FleetOps — Proyecto General y Nuestro Microservicio',
  sub: 'Contexto de FleetCorp S.A. y responsabilidades del microservicio de Telemetría y Rutas (Grupo 06).',
  pos: { x: 0, y: 0 },
  beats: [
    {
      caption: '',
      run(kit, tl, at) {
        /* Columna izquierda: El Proyecto FleetOps (FleetCorp S.A.) */
        kit.box('projCard', {
          x: 84, y: 192, w: 854, h: 706, cls: 'card',
          style: 'padding:32px 36px;display:flex;flex-direction:column;justify-content:space-between;gap:22px',
          html: `
            <div>
              <div style="font:700 12.5px var(--mono);color:var(--muted);letter-spacing:1.4px;text-transform:uppercase">01 · El Proyecto General</div>
              <div style="font:800 28px/1.15 var(--sans);color:var(--navy);margin-top:6px;letter-spacing:-0.6px">Plataforma FleetOps para FleetCorp S.A.</div>
              <p style="font:500 16.5px/1.6 var(--sans);color:var(--ink2);margin:14px 0 0">
                <b>FleetCorp S.A.</b> administra más de <b>250 vehículos</b> corporativos para logística liviana, soporte técnico en campo y transporte interno. Su operación actual depende de hojas de cálculo, correos y planillas mensuales en papel.
              </p>
            </div>

            <div style="background:var(--subtle);border:1px solid var(--line);border-radius:14px;padding:18px 22px">
              <div style="font:700 13px var(--mono);color:var(--navy);text-transform:uppercase;letter-spacing:.8px">Problemática que resuelve</div>
              <ul style="margin:10px 0 0;padding-left:20px;font:500 15.5px/1.6 var(--sans);color:var(--ink2);display:flex;flex-direction:column;gap:6px">
                <li>Falta de trazabilidad centralizada de rutas, odómetros y asignaciones.</li>
                <li>Incidentes y mantenimientos coordinados manualmente sin bloqueo automático.</li>
                <li>Consumos de combustible y reportes gerenciales construidos tarde y con errores.</li>
              </ul>
            </div>

            <div style="background:var(--subtle);border:1px solid var(--line);border-radius:14px;padding:18px 22px">
              <div style="font:700 13px var(--mono);color:var(--navy);text-transform:uppercase;letter-spacing:.8px">Solución arquitectónica</div>
              <p style="font:500 15.5px/1.55 var(--sans);color:var(--ink2);margin:8px 0 0">
                Ecosistema backend de <b>10 microservicios independientes</b> con base de datos propia (<i>Database-per-Service</i>), integrados mediante <b>API REST</b>, mensajería <b>AWS SNS/SQS</b> y despliegue continuo en la nube.
              </p>
            </div>

            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;padding-top:16px;border-top:1px solid var(--line)">
              <div>
                <div style="font:800 28px/1 var(--sans);color:var(--navy)">+250</div>
                <div style="font:500 13px var(--sans);color:var(--muted);margin-top:5px">Vehículos gestionados</div>
              </div>
              <div>
                <div style="font:800 28px/1 var(--sans);color:var(--navy)">10</div>
                <div style="font:500 13px var(--sans);color:var(--muted);margin-top:5px">Microservicios FleetOps</div>
              </div>
              <div>
                <div style="font:800 28px/1 var(--sans);color:var(--navy)">6 HUs</div>
                <div style="font:500 13px var(--sans);color:var(--muted);margin-top:5px">Alcance Grupo 06</div>
              </div>
            </div>`,
        });

        /* Columna derecha: Nuestro Microservicio (Telemetría y Rutas · Grupo 06) */
        kit.box('msCard', {
          x: 982, y: 192, w: 854, h: 706, cls: 'card',
          style: 'padding:32px 36px;display:flex;flex-direction:column;justify-content:space-between;gap:22px',
          html: `
            <div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:12px">
                <span style="font:700 12.5px var(--mono);color:var(--accent);letter-spacing:1.4px;text-transform:uppercase">02 · Nuestro Microservicio · Grupo 06</span>
                <span style="font:600 12.5px var(--mono);color:var(--muted)">FastAPI · PostgreSQL · AWS</span>
              </div>
              <div style="font:800 28px/1.15 var(--sans);color:var(--ink);margin-top:6px;letter-spacing:-0.6px">Telemetría y Rutas</div>
              <p style="font:500 16.5px/1.6 var(--sans);color:var(--ink2);margin:14px 0 0">
                Es el núcleo del <b>Proceso 5 (Combustible y Telemetría)</b> y participa directamente en el <b>Proceso 2B (Incidentes Graves)</b> y el <b>Proceso 6 (Reportes y KPIs)</b>.
              </p>
            </div>

            <div style="background:var(--subtle);border:1px solid var(--line);border-radius:14px;padding:18px 22px">
              <div style="font:700 13px var(--mono);color:var(--navy);text-transform:uppercase;letter-spacing:.8px">Responsabilidades principales (HU-01 a HU-06)</div>
              <ul style="margin:10px 0 0;padding-left:20px;font:500 15.5px/1.6 var(--sans);color:var(--ink2);display:flex;flex-direction:column;gap:6px">
                <li><b>Ciclo de vida de recorridos:</b> inicia, finaliza o interrumpe rutas (<code>EN_CURSO</code>, <code>FINALIZADA</code>, <code>INTERRUMPIDA</code>) conservando historial inmutable.</li>
                <li><b>Cálculo geoespacial sin GPS:</b> simula el destino y calcula kilómetros con la fórmula de <b>Haversine</b> para alimentar el odómetro oficial.</li>
                <li><b>Consultas seguras y salud:</b> historial paginado para Gerencia/Reportes, acceso aislado por JWT para conductores y diagnóstico <code>/health</code>.</li>
              </ul>
            </div>

            <div style="background:var(--subtle);border:1px solid var(--line);border-radius:14px;padding:18px 22px">
              <div style="font:700 13px var(--mono);color:var(--navy);text-transform:uppercase;letter-spacing:.8px">Integración con otros microservicios</div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:10px;font:500 14.5px/1.45 var(--sans);color:var(--ink2)">
                <div style="background:#fff;border:1px solid var(--line);border-radius:10px;padding:10px 13px">
                  <b style="color:var(--navy)">Consume</b><br>
                  Asignaciones (REST + Circuit Breaker) e Incidentes graves (SQS).
                </div>
                <div style="background:#fff;border:1px solid var(--line);border-radius:10px;padding:10px 13px">
                  <b style="color:var(--navy)">Notifica y sirve</b><br>
                  Eventos SNS hacia Vehículos, Asignaciones, Combustible y Reportes.
                </div>
              </div>
            </div>

            <div style="padding-top:14px;border-top:1px solid var(--line);font:500 13.5px var(--sans);color:var(--muted);display:flex;justify-content:space-between;align-items:center">
              <span>Equipo: Sara · Sofía · Rincón · Samuel · Miguel · Juan Esteban</span>
              <span style="font-family:var(--mono);color:var(--navy);font-weight:600">750027C · Univalle</span>
            </div>`,
        });

        kit.fade(tl, ['projCard', 'msCard'], at, { dur: 0.45, stagger: 0.08 });
      },
    },
  ],
});
