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
  sub: 'Avance transparente del proyecto y aprendizajes clave de ingeniería de software.',
  pos: { x: 8400, y: 6200 },
  beats: [
    {
      caption: '<b>Avance transparente:</b> ya entregamos <b>HU-01</b>, <b>HU-03</b> y <b>HU-04</b> con mensajería <b>AWS SNS/SQS</b> en producción; continuamos con las HUs restantes e integración con el ecosistema.',
      run(kit, tl, at) {
        kit.box('doneCard', {
          x: 84, y: 210, w: 860, h: 430, cls: 'card',
          style: 'padding:28px 34px;display:flex;flex-direction:column;gap:22px',
          html: `
            <div style="display:flex;align-items:center;justify-content:space-between">
              <span style="font:800 22px var(--sans);color:var(--green)">Completado y Desplegado</span>
              <span class="st-dot done" style="font-size:14px">En Producción</span>
            </div>
            <div class="checks" id="s17-done" style="flex:1;justify-content:space-between;gap:14px">
              <div class="ck" style="font-size:18px;line-height:1.4;align-items:flex-start"><span class="bx" style="width:26px;height:26px;margin-top:2px">${window.I('check')}</span><span><b>Análisis y Diseño:</b> Product Backlog (6 HUs), ISO 25010, DAS y diagramas UML / Físico / Despliegue.</span></div>
              <div class="ck" style="font-size:18px;line-height:1.4;align-items:flex-start"><span class="bx" style="width:26px;height:26px;margin-top:2px">${window.I('check')}</span><span><b>Arquetipo Clean Architecture:</b> FastAPI, SQLAlchemy, Pydantic y Docker multi-stage.</span></div>
              <div class="ck" style="font-size:18px;line-height:1.4;align-items:flex-start"><span class="bx" style="width:26px;height:26px;margin-top:2px">${window.I('check')}</span><span><b>HU-01</b> (Iniciar ruta), <b>HU-03</b> (Finalizar ruta · Haversine) y <b>HU-04</b> (Interrupción) con eventos en <b>AWS SNS/SQS</b>.</span></div>
              <div class="ck" style="font-size:18px;line-height:1.4;align-items:flex-start"><span class="bx" style="width:26px;height:26px;margin-top:2px">${window.I('check')}</span><span><b>DevOps en vivo:</b> CI/CD, PR-Agent, SonarCloud y AWS EC2 con HTTPS (DuckDNS + Certbot).</span></div>
            </div>`,
        });

        kit.box('wipCard', {
          x: 976, y: 210, w: 860, h: 430, cls: 'card',
          style: 'padding:28px 34px;display:flex;flex-direction:column;gap:22px',
          html: `
            <div style="display:flex;align-items:center;justify-content:space-between">
              <span style="font:800 22px var(--sans);color:var(--orange-d)">En Desarrollo · Próximos Pasos</span>
              <span class="st-dot wip" style="font-size:14px">Sprint Actual</span>
            </div>
            <div style="flex:1;display:flex;flex-direction:column;justify-content:space-between;gap:12px;font:500 17.5px/1.4 var(--sans);color:var(--ink2)">
              <div>• <b>Historias pendientes:</b> completar <b>HU-02</b> (rutas JWT) y <b>HU-05</b> (historial).</div>
              <div>• <b>Contratos de eventos:</b> acordar con Asignaciones, Vehículos e Incidentes los eventos y sus suscripciones al tópico <code>fleetops-eventos</code>.</div>
              <div>• <b>Observabilidad:</b> configurar <b>Prometheus</b> y <b>Grafana</b> para métricas y alertas en producción.</div>
              <div>• <b>Integración y Gateway:</b> pruebas E2E con el ecosistema e integración detrás del <b>API Gateway</b> de FleetOps.</div>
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
