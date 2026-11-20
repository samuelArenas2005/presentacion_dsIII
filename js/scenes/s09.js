/* =========================================================================
   Escena 09 · Diagrama UML de Componentes, Tecnologías y Librerías
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's09',
  num: '09',
  phase: 'Fase 2 · Diseño',
  kicker: 'Fase 2 · Diseño · UML y Stack Tecnológico',
  title: 'Diagrama UML de Componentes, Tecnologías y Librerías',
  sub: 'Estructura modular de componentes y propósito de cada librería usada en código y CI.',
  pos: { x: 9600, y: 3100 },
  beats: [
    {
      caption: '<b>Diagrama UML de Componentes:</b> ilustra el desacoplamiento entre Frontend, API Gateway, las 5 capas de FastAPI, PostgreSQL y AWS SNS/SQS.',
      run(kit, tl, at) {
        kit.box('umlDiag', {
          x: 84, y: 185, w: 860, h: 710,
          html: window.Hx.diagram(
            'diagrama_componentes.jpg',
            'Diagrama UML de Componentes — FleetOps Telemetría',
            'Frontend Next.js, API Gateway, capas Clean Architecture en FastAPI, Tests, Supabase PostgreSQL y AWS SNS/SQS.'
          ),
        });

        kit.box('stackPanel', {
          x: 976, y: 185, w: 860, h: 710, cls: 'card',
          style: 'padding:22px 24px;display:flex;flex-direction:column;gap:14px',
          html: `
            <div style="display:flex;align-items:center;justify-content:space-between">
              <div style="font:700 17px var(--sans);color:var(--ink)">Tecnologías y Librerías · Propósito de Uso</div>
              <div class="seg-tabs interactive" id="s09-tabs">
                <button class="seg-tab active" data-g="all">Todo</button>
                <button class="seg-tab" data-g="core">Backend &amp; Datos</button>
                <button class="seg-tab" data-g="qa">Calidad &amp; Cloud</button>
              </div>
            </div>
            <div id="s09-grid" style="display:grid;grid-template-columns:1fr 1fr;gap:11px;flex:1;align-content:start"></div>`,
        });

        const LIBS = [
          { g: 'core', lg: 'python', name: 'Python 3.12', desc: 'Lenguaje backend con tipado estricto.' },
          { g: 'core', lg: 'fastapi', name: 'FastAPI + Uvicorn', desc: 'API REST asíncrona + Swagger.' },
          { g: 'core', lg: 'pydantic', name: 'Pydantic v2', desc: 'DTOs y configuración por .env.' },
          { g: 'core', lg: 'sqlalchemy', name: 'SQLAlchemy + Alembic', desc: 'ORM ACID y migraciones.' },
          { g: 'core', lg: 'postgresql', name: 'PostgreSQL / Supabase', desc: 'Base de datos propia del servicio.' },
          { g: 'core', lg: 'jwt', name: 'PyJWT + httpx', desc: 'Auth JWT + cliente HTTP con CB.' },
          { g: 'qa', lg: 'aws', name: 'AWS EC2 + SNS/SQS', desc: 'Producción y bus de eventos.' },
          { g: 'qa', lg: 'docker', name: 'Docker Multi-stage', desc: 'Contenedor slim no-root.' },
          { g: 'qa', lg: 'ruff', name: 'Ruff + Mypy', desc: 'Lint, formato y tipos en CI.' },
          { g: 'qa', lg: 'pytest', name: 'Pytest + Coverage', desc: 'Tests automatizados (≥ 80%).' },
          { g: 'qa', lg: 'sonarcloud', name: 'SonarCloud', desc: 'Quality Gate bloqueante por PR.' },
          { g: 'qa', lg: 'nginx', name: 'Nginx + Certbot', desc: 'Proxy inverso HTTPS / TLS.' },
        ];

        const render = (g) => {
          const list = g === 'all' ? LIBS : LIBS.filter((x) => x.g === g);
          kit.$('stackPanel').querySelector('#s09-grid').innerHTML = list.map((x) => `
            <div style="display:flex;align-items:center;gap:14px;background:var(--subtle);border:1px solid var(--line);border-radius:14px;padding:13px 15px">
              <div style="width:44px;height:44px;border-radius:10px;background:#fff;border:1px solid var(--line);display:grid;place-items:center;flex:none">
                ${window.L(x.lg, 26)}
              </div>
              <div>
                <div style="font:700 15.5px/1.2 var(--sans);color:var(--ink)">${x.name}</div>
                <div style="font:500 13.5px/1.35 var(--sans);color:var(--muted);margin-top:3px">${x.desc}</div>
              </div>
            </div>`).join('');
        };

        kit.show(tl, ['umlDiag', 'stackPanel'], at, { stagger: 0.14 });
        tl.call(() => {
          render('all');
          const tabs = kit.$('stackPanel').querySelectorAll('.seg-tab');
          tabs.forEach((b) => {
            if (b.dataset.bound) return;
            b.dataset.bound = '1';
            b.addEventListener('click', (e) => {
              e.stopPropagation();
              tabs.forEach((x) => x.classList.remove('active'));
              b.classList.add('active');
              render(b.dataset.g);
            });
          });
        }, null, at + '+=0.15');
      },
    },
    {
      caption: '<b>Stack alineado con CI/CD:</b> las mismas herramientas de calidad (<code>Ruff</code>, <code>Mypy</code>, <code>Pytest</code> y <code>SonarCloud</code>) validan cada Pull Request automáticamente.',
      run(kit, tl, at) {
        kit.pulse(tl, 'umlDiag', at + '+=0.1', '#2563eb');
      },
    },
  ],
});
