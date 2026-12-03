/* =========================================================================
   Escena 17 · Estado Actual, Próximos Pasos y Conclusiones del Equipo
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's17',
  num: '17',
  phase: 'Cierre',
  kicker: 'Cierre de la Exposición · Grupo 06',
  title: 'Estado Actual, Próximos Pasos y Conclusiones',
  sub: 'Product Backlog completado al 100 % y pasos finales de integración con el ecosistema del curso.',
  pos: { x: 4800, y: 7750 },
  beats: [
    {
      caption: '<b>Estado actual:</b> las <b>6 Historias de Usuario (HU-01 a HU-06)</b> ya están desarrolladas y desplegadas; únicamente falta integrarnos con el <b>API Gateway</b> general e intercambiar credenciales <b>SNS/SQS</b> con los compañeros.',
      run(kit, tl, at) {
        kit.box('doneCard', {
          x: 84, y: 210, w: 860, h: 430, cls: 'card',
          style: 'padding:28px 34px;display:flex;flex-direction:column;gap:22px',
          html: `
            <div style="display:flex;align-items:center;justify-content:space-between">
              <span style="font:800 22px var(--sans);color:var(--green)">Completado y Desplegado</span>
              <span class="st-dot done" style="font-size:14px">6 / 6 HUs · 100 %</span>
            </div>
            <div class="checks" id="s17-done" style="flex:1;justify-content:space-between;gap:14px">
              <div class="ck" style="font-size:17.5px;line-height:1.4;align-items:flex-start"><span class="bx" style="width:26px;height:26px;margin-top:2px">${window.I('check')}</span><span><b>Análisis y Diseño:</b> Product Backlog (6 HUs · 44 pts), ISO 25010, DAS y diagramas UML / Físico / Despliegue.</span></div>
              <div class="ck" style="font-size:17.5px;line-height:1.4;align-items:flex-start"><span class="bx" style="width:26px;height:26px;margin-top:2px">${window.I('check')}</span><span><b>Todas las HUs entregadas:</b> <b>HU-01</b> (inicio + Circuit Breaker), <b>HU-02</b> (JWT Anti-IDOR), <b>HU-03</b> (cierre Haversine), <b>HU-04</b> (interrupción SQS), <b>HU-05</b> (historial/detalle) y <b>HU-06</b> (<code>/health</code>).</span></div>
              <div class="ck" style="font-size:17.5px;line-height:1.4;align-items:flex-start"><span class="bx" style="width:26px;height:26px;margin-top:2px">${window.I('check')}</span><span><b>Mensajería AWS SNS + SQS:</b> tópico <code>fleetops-eventos</code>, cola <code>telemetria-eventos</code>, DLQ, Outbox e idempotencia en producción.</span></div>
              <div class="ck" style="font-size:17.5px;line-height:1.4;align-items:flex-start"><span class="bx" style="width:26px;height:26px;margin-top:2px">${window.I('check')}</span><span><b>DevOps en vivo:</b> CI/CD, PR-Agent, SonarCloud y AWS EC2 con HTTPS (Nginx + DuckDNS + Certbot).</span></div>
            </div>`,
        });

        kit.box('wipCard', {
          x: 976, y: 210, w: 860, h: 430, cls: 'card',
          style: 'padding:28px 34px;display:flex;flex-direction:column;gap:22px',
          html: `
            <div style="display:flex;align-items:center;justify-content:space-between">
              <span style="font:800 22px var(--sans);color:var(--orange-d)">Únicamente Pendiente · Integración</span>
              <span class="st-dot wip" style="font-size:14px">Integración del Curso</span>
            </div>
            <div style="flex:1;display:flex;flex-direction:column;justify-content:space-between;gap:14px;font:500 17.5px/1.45 var(--sans);color:var(--ink2)">
              <div>• <b>API Gateway general del curso:</b> conectar y validar correctamente el enrutamiento de nuestros endpoints detrás del API Gateway central de todo FleetOps.</div>
              <div>• <b>Credenciales SNS / SQS de los compañeros:</b> configurar la conexión hacia los tópicos y colas de los demás grupos (Asignaciones, Vehículos, Incidentes y Reportes).</div>
              <div>• <b>Compartir nuestras credenciales y tópico:</b> entregar a los compañeros nuestro ARN <code>arn:aws:sns:us-east-2:381999184349:fleetops-eventos</code> (AWS ID <code>381999184349</code>) para que consuman nuestros eventos.</div>
            </div>`,
        });

        kit.show(tl, ['doneCard', 'wipCard'], at, { stagger: 0.14 });
        kit.check(tl, Array.from(kit.$('doneCard').querySelectorAll('.ck')), at + '+=0.3', { stagger: 0.18 });
      },
    },
    {
      caption: '',
      run(kit, tl, at) {
        kit.box('concl', {
          x: 84, y: 690, w: 1752, h: 170, cls: 'card',
          style: 'padding:0 42px;display:flex;align-items:center;justify-content:space-between',
          html: `
            <div style="display:flex;align-items:center;gap:22px">
              <img src="assets/logos/univalle.svg" alt="Universidad del Valle" style="height:64px;border-radius:6px">
              <div>
                <div style="font:800 36px/1.1 var(--sans);letter-spacing:-1px;color:var(--ink)">Muchas gracias</div>
                <div style="font:500 16px var(--sans);color:var(--muted);margin-top:6px">Grupo 06 · FleetOps Telemetría y Rutas — Sara · Sofía · Rincón · Samuel · Miguel · Juan Esteban</div>
              </div>
            </div>
            <a class="action-btn interactive" style="padding:13px 20px;font-size:15px" href="https://fleetops-telemetria.duckdns.org/docs" target="_blank" rel="noopener">
              ${window.I('external-link')} https://fleetops-telemetria.duckdns.org/docs
            </a>`,
        });
        kit.show(tl, 'concl', at);
        kit.pulse(tl, 'concl', at + '+=0.35', '#2563eb');
      },
    },
  ],
});
