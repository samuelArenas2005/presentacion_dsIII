/* =========================================================================
   Escena 11 · Arquetipo Inicial (Clean Architecture Interactiva 3D)
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's11',
  num: '11',
  phase: 'Fase 2 · Diseño',
  kicker: 'Fase 2 · Diseño · Arquetipo Base',
  title: 'Arquetipo Inicial: Clean Architecture en Capas',
  sub: 'Estructura del repositorio y cómo se relacionan las capas sin acoplamiento.',
  pos: { x: 16800, y: 3100 },
  beats: [
    {
      caption: '<b>Arquetipo en capas:</b> haz clic sobre cualquier carpeta o capa 3D para extraerla y ver su rol en el flujo.',
      run(kit, tl, at) {
        kit.box('treeCard', {
          x: 84, y: 190, w: 690, h: 700, cls: 'card',
          style: 'padding:22px 24px;display:flex;flex-direction:column;gap:8px',
          html: `
            <div style="display:flex;align-items:center;justify-content:space-between;padding-bottom:12px;border-bottom:1px solid var(--line)">
              <span style="display:flex;align-items:center;gap:8px;font:700 17px var(--sans);color:var(--ink)">${window.I('folder-tree')} grupo_06_Telemetria/</span>
              <span class="mono" style="font-size:12.5px;color:var(--accent)">Interactivo</span>
            </div>
            <div id="s11-tree" class="interactive" style="display:flex;flex-direction:column;gap:6px;flex:1">
              <div class="tree-row selected" data-layer="pres" style="font-size:15px">${window.I('globe')} <span>app/presentation/</span><span class="tr-desc" style="font-size:13.5px">API REST + IoC</span></div>
              <div class="tree-row" data-layer="app" style="font-size:15px">${window.I('workflow')} <span>app/application/</span><span class="tr-desc" style="font-size:13.5px">DTOs + Casos de uso</span></div>
              <div class="tree-row" data-layer="dom" style="font-size:15px">${window.I('boxes')} <span>app/domain/</span><span class="tr-desc" style="font-size:13.5px">Modelos + Ports</span></div>
              <div class="tree-row" data-layer="inf" style="font-size:15px">${window.I('database')} <span>app/infrastructure/</span><span class="tr-desc" style="font-size:13.5px">ORM + Repos + SNS/SQS</span></div>
              <div class="tree-row" data-layer="core" style="font-size:15px">${window.I('shield')} <span>app/core/</span><span class="tr-desc" style="font-size:13.5px">Config + Circuit Breaker</span></div>
              <div style="height:1px;background:var(--line);margin:6px 0"></div>
              <div class="tree-row" data-layer="tests" style="font-size:15px">${window.I('list-checks')} <span>tests/ (unit &amp; integration)</span><span class="tr-desc" style="font-size:13.5px">pytest ≥ 80%</span></div>
              <div class="tree-row" data-layer="ops" style="font-size:15px">${window.I('container')} <span>Dockerfile · ci.yml · cd.yml</span><span class="tr-desc" style="font-size:13.5px">Docker + Actions</span></div>
            </div>
            <div id="s11-detail" style="background:var(--subtle);border:1px solid var(--line);border-radius:14px;padding:16px 18px;min-height:118px"></div>`,
        });

        // Pila 3D limpia y sin solapamiento (orden de arriba hacia abajo: Presentación -> Core)
        kit.box('iso3d', {
          x: 820, y: 185, w: 1015, h: 595,
          html: `
            <div class="iso-stage">
              <div class="iso-stack" id="s11-stack">
                <div class="iso-plane interactive" id="s11-pres" data-layer="pres" style="border-color:var(--line);background:#fff">
                  <div class="ip-head"><span class="ip-k" style="color:var(--navy);padding:0">1 · Presentación (API REST)</span><span class="mono" style="font-size:12.5px;color:var(--muted)">FastAPI + IoC</span></div>
                  <div class="ip-logos"><span class="iso-chip">${window.L('fastapi')} routes_start.py</span><span class="iso-chip">health.py</span><span class="iso-chip">dependencies.py</span><span class="iso-chip">middleware.py</span></div>
                </div>
                <div class="iso-plane interactive" id="s11-app" data-layer="app" style="border-color:var(--line);background:#fff">
                  <div class="ip-head"><span class="ip-k" style="color:var(--navy);padding:0">2 · Aplicación (Casos de Uso)</span><span class="mono" style="font-size:12.5px;color:var(--muted)">Orquesta transacción</span></div>
                  <div class="ip-logos"><span class="iso-chip">${window.L('pydantic')} dtos/</span><span class="iso-chip">start_service.py</span><span class="iso-chip">route_service.py</span></div>
                </div>
                <div class="iso-plane interactive" id="s11-dom" data-layer="dom" style="border-color:var(--line);background:#fff">
                  <div class="ip-head"><span class="ip-k" style="color:var(--green);padding:0">3 · Dominio (Núcleo Puro)</span><span class="mono" style="font-size:12.5px;color:var(--muted)">0 dependencias externas</span></div>
                  <div class="ip-logos"><span class="iso-chip">models/route.py</span><span class="iso-chip">models/events.py</span><span class="iso-chip">ports/repositories.py</span></div>
                </div>
                <div class="iso-plane interactive" id="s11-inf" data-layer="inf" style="border-color:var(--line);background:#fff">
                  <div class="ip-head"><span class="ip-k" style="color:var(--navy);padding:0">4 · Infraestructura (Adaptadores)</span><span class="mono" style="font-size:12.5px;color:var(--muted)">Implementa Ports</span></div>
                  <div class="ip-logos"><span class="iso-chip">${window.L('sqlalchemy')} orm_models</span><span class="iso-chip">repositories/</span><span class="iso-chip">${window.L('aws')} messaging/</span><span class="iso-chip">http_clients/</span></div>
                </div>
                <div class="iso-plane interactive" id="s11-core" data-layer="core" style="border-color:var(--line);background:#fff">
                  <div class="ip-head"><span class="ip-k" style="color:var(--ink);padding:0">5 · Core Transversal</span><span class="mono" style="font-size:12.5px;color:var(--muted)">app/core/</span></div>
                  <div class="ip-logos"><span class="iso-chip">config.py</span><span class="iso-chip">circuit_breaker.py</span><span class="iso-chip">exceptions.py</span><span class="iso-chip">logging.py</span></div>
                </div>
              </div>
            </div>`,
        });

        kit.box('depStrip', {
          x: 820, y: 800, w: 1015, h: 90, cls: 'card',
          style: 'padding:0 28px;display:flex;align-items:center;justify-content:space-between',
          html: `
            <div style="font:700 14px var(--mono);color:var(--muted)">DEPENDENCIAS</div>
            <div style="display:flex;align-items:center;gap:14px;font:700 16px var(--sans)">
              <span style="color:#1d4ed8">Presentation</span>${window.I('arrow-right', 'style="color:#94a3b8"')}
              <span style="color:#6d28d9">Application</span>${window.I('arrow-right', 'style="color:#94a3b8"')}
              <span style="color:#047857;background:var(--subtle);padding:7px 14px;border-radius:10px;border:1px solid var(--line)">Domain (Ports)</span>
              <span style="color:#94a3b8;font-family:var(--mono)">←</span>
              <span style="color:#b45309">Infrastructure</span>
            </div>`,
        });

        const INFO = {
          pres: ['app/presentation/', 'Routers FastAPI, middleware de correlación/JWT, manejo global de errores e inyección IoC.'],
          app: ['app/application/', 'Servicios de casos de uso y DTOs Pydantic que coordinan repositorios y UnitOfWork.'],
          dom: ['app/domain/', 'Entidad Route, estados, eventos e interfaces (ports) sin dependencias externas.'],
          inf: ['app/infrastructure/', 'Adaptadores concretos: SQLAlchemy, repositorios PostgreSQL, httpx y AWS SNS/SQS.'],
          core: ['app/core/', 'Configuración por variables de entorno, Circuit Breaker, logging estructurado y seguridad.'],
          tests: ['tests/', 'Pruebas unitarias (AAA con mocks) e integración end-to-end con cobertura mínima del 80%.'],
          ops: ['Docker & GitHub Actions', 'Imagen multi-stage sin privilegios (appuser) y pipelines automatizados CI/CD.'],
        };

        const layers = ['pres', 'app', 'dom', 'inf', 'core'];
        const selectLayer = (key) => {
          const tc = kit.$('treeCard');
          tc.querySelectorAll('.tree-row').forEach((r) => r.classList.toggle('selected', r.dataset.layer === key));
          const [h, d] = INFO[key] || INFO.pres;
          tc.querySelector('#s11-detail').innerHTML =
            `<div style="font:700 16px var(--mono);color:var(--navy)">${h}</div>` +
            `<div style="font:500 15.5px/1.45 var(--sans);color:var(--ink2);margin-top:6px">${d}</div>`;
          layers.forEach((k) => {
            const p = document.getElementById('s11-' + k);
            if (!p) return;
            const act = k === key;
            p.classList.toggle('active', act);
            gsap.to(p, { x: act ? -24 : 0, z: act ? 32 : 0, duration: 0.35, ease: 'power2.out' });
          });
        };

        kit.show(tl, ['treeCard', 'iso3d', 'depStrip'], at, { stagger: 0.1 });
        tl.fromTo(
          layers.map((k) => '#s11-' + k),
          { autoAlpha: 0, x: 40 },
          { autoAlpha: 1, x: 0, duration: 0.45, stagger: 0.08, ease: 'power2.out' },
          at + '+=0.15'
        );

        tl.call(() => {
          const bind = (el) => {
            if (!el || el.dataset.bound) return;
            el.dataset.bound = '1';
            el.addEventListener('click', (e) => {
              e.stopPropagation();
              selectLayer(el.dataset.layer);
            });
          };
          kit.$('treeCard').querySelectorAll('.tree-row').forEach(bind);
          layers.forEach((k) => bind(document.getElementById('s11-' + k)));
          selectLayer('pres');
        }, null, at + '+=0.5');
      },
    },
    {
      caption: '<b>Inversión de dependencias:</b> el <code>Dominio</code> define los puertos y la <code>Infraestructura</code> los implementa, permitiendo cambiar el broker a AWS SNS/SQS sin alterar el núcleo.',
      run(kit, tl, at) {
        tl.call(() => kit.$('treeCard').querySelector('[data-layer="dom"]')?.click(), null, at + '+=0.05');
        kit.pulse(tl, 'depStrip', at + '+=0.25', '#059669');
      },
    },
  ],
});
