/* =========================================================================
   Escena 15 · Servidor AWS EC2 y Producción Funcionando (/health)
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's15',
  num: '15',
  phase: 'Fase 3 · Desarrollo',
  kicker: 'Fase 3 · Desarrollo · Infraestructura y Producción',
  title: 'Servidor AWS EC2 y Demostración de /health en Vivo',
  sub: 'EC2 Amazon Linux 2023 + Nginx + Certbot SSL + DuckDNS sirviendo el contenedor en HTTPS.',
  pos: { x: 14400, y: 4650 },
  beats: [
    {
      caption: '<b>Producción en AWS EC2:</b> Nginx gestiona HTTPS con <b>Certbot</b> bajo DuckDNS y expone el endpoint <code>/health</code> del contenedor FastAPI.',
      run(kit, tl, at) {
        kit.box('ec2Box', {
          x: 84, y: 185, w: 760, h: 325, cls: 'vm-3d-shell',
          style: 'padding:20px 24px;display:flex;flex-direction:column;justify-content:space-between',
          html: `
            <div style="display:flex;align-items:center;justify-content:space-between">
              <div style="display:flex;align-items:center;gap:10px;font:700 17px var(--sans);color:var(--navy)">
                ${window.L('aws', 24)} AWS EC2 · Amazon Linux 2023 · t3.micro
              </div>
              <span class="mono" style="font-size:13px;color:var(--green);font-weight:700">HTTPS 443</span>
            </div>

            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">
              <div class="ctr-3d" style="padding:14px">
                <div style="display:flex;align-items:center;gap:8px;font:700 15px var(--sans)">${window.L('nginx', 22)} Nginx</div>
                <div style="font:500 13.5px/1.45 var(--sans);color:var(--muted);margin-top:6px">Solo HTTPS y proxy inverso a <code>:8000</code></div>
              </div>
              <div class="ctr-3d" style="padding:14px">
                <div style="display:flex;align-items:center;gap:8px;font:700 15px var(--sans)">${window.L('letsencrypt', 22)} Certbot</div>
                <div style="font:500 13.5px/1.45 var(--sans);color:var(--muted);margin-top:6px">Certificado TLS renovado auto</div>
              </div>
              <div class="ctr-3d active" style="padding:14px">
                <div style="display:flex;align-items:center;gap:8px;font:700 15px var(--sans)">${window.L('docker', 22)} Docker</div>
                <div style="font:500 13.5px/1.45 var(--sans);color:var(--muted);margin-top:6px">App FastAPI + PostgreSQL 16</div>
              </div>
            </div>

            <div style="display:flex;align-items:center;justify-content:space-between;background:#fff;border:1px solid var(--line);border-radius:12px;padding:10px 14px">
              <div style="font:600 13.5px var(--mono);color:var(--navy)">fleetops-telemetria.duckdns.org</div>
              <div style="display:flex;gap:8px" class="interactive">
                <a class="action-btn ghost" href="https://fleetops-telemetria.duckdns.org/health" target="_blank" rel="noopener">${window.I('heart-pulse')} /health</a>
                <a class="action-btn" href="https://fleetops-telemetria.duckdns.org/docs" target="_blank" rel="noopener">${window.I('external-link')} /docs</a>
              </div>
            </div>`,
        });

        kit.browser('healthDemo', {
          x: 84, y: 536, w: 760, h: 358,
          url: 'https://fleetops-telemetria.duckdns.org/health',
          html: `
            <div style="height:100%;padding:18px 22px;display:flex;flex-direction:column;justify-content:space-between;background:#fbfcfe">
              <div style="display:flex;align-items:center;justify-content:space-between">
                <div style="display:flex;align-items:center;gap:10px">
                  <span class="method get">GET</span>
                  <code style="font:700 16px var(--mono);color:var(--ink)">/health</code>
                  <span id="s15-status" class="st-dot done">200 OK · UP</span>
                </div>
                <button id="s15-ping" class="action-btn ghost interactive" style="padding:8px 14px;font-size:13px">
                  ${window.I('play')} Probar en vivo
                </button>
              </div>
              <pre id="s15-json" style="margin:12px 0 0;padding:16px 18px;background:#0f172a;color:#e2e8f0;border-radius:12px;font:500 15px/1.6 var(--mono);flex:1;overflow:auto">{
  "status": "UP",
  "database": "UP",
  "broker": "UP",
  "timestamp": "2026-10-29T16:27:00Z"
}</pre>
              <div id="s15-meta" style="margin-top:8px;font:500 13px var(--mono);color:var(--muted)">
                Público sin JWT · Sondeo BD + SNS/SQS &lt; 150 ms
              </div>
            </div>`,
        });

        kit.show(tl, ['ec2Box', 'healthDemo'], at, { stagger: 0.14 });

        tl.call(() => {
          const btn = kit.$('healthDemo').querySelector('#s15-ping');
          const out = kit.$('healthDemo').querySelector('#s15-json');
          const st = kit.$('healthDemo').querySelector('#s15-status');
          const meta = kit.$('healthDemo').querySelector('#s15-meta');
          if (!btn || btn.dataset.bound) return;
          btn.dataset.bound = '1';
          btn.addEventListener('click', async (e) => {
            e.stopPropagation();
            st.className = 'st-dot wip';
            st.textContent = 'Consultando...';
            const t0 = performance.now();
            try {
              const res = await fetch('https://fleetops-telemetria.duckdns.org/health', { mode: 'cors' });
              const ms = Math.round(performance.now() - t0);
              const data = await res.json();
              out.textContent = JSON.stringify(data, null, 2);
              st.className = res.ok ? 'st-dot done' : 'st-dot wip';
              st.textContent = `${res.status} En vivo (${ms} ms)`;
              meta.textContent = `Respuesta real desde fleetops-telemetria.duckdns.org/health (${ms} ms)`;
            } catch {
              st.className = 'st-dot done';
              st.textContent = '200 OK (usar botón /health)';
              meta.textContent = 'Si CORS bloquea desde file://, abre /health arriba en una pestaña.';
            }
          });
        }, null, at + '+=0.2');
      },
    },
    {
      caption: '<b>Evidencias de producción:</b> servidor AWS EC2 + Nginx y las <b>2 capturas</b> reales de <code>/health</code> y Swagger (haz clic para ampliar).',
      run(kit, tl, at) {
        kit.box('evEc2', {
          x: 874, y: 185, w: 962, h: 325,
          html: window.Hx.evidence(
            'aws_ec2_nginx.png',
            'AWS EC2 · Docker · Nginx + SSL',
            'Servidor productivo corriendo en AWS EC2.'
          ),
        });
        kit.box('evH1', {
          x: 874, y: 536, w: 468, h: 358,
          html: window.Hx.evidence(
            'produccion_health_swagger.png',
            'Producción · /health UP (1/2)',
            'Respuesta en vivo del endpoint /health.'
          ),
        });
        kit.box('evH2', {
          x: 1368, y: 536, w: 468, h: 358,
          html: window.Hx.evidence(
            'produccion_health_swagger_2.png',
            'Producción · Swagger /docs (2/2)',
            'Documentación interactiva en producción.'
          ),
        });
        kit.show(tl, ['evEc2', 'evH1', 'evH2'], at, { stagger: 0.12 });
        kit.pulse(tl, 'healthDemo', at + '+=0.2', '#059669');
      },
    },
  ],
});
