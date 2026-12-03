/* =========================================================================
   Escena 16 · README del Proyecto, Licencia MIT y SonarCloud
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's16',
  num: '16',
  phase: 'Fase 3 · Desarrollo',
  kicker: 'Fase 3 · Desarrollo · Documentación y Calidad Estática',
  title: 'README, Licencia MIT y Análisis Estático SonarCloud',
  sub: 'Onboarding claro del repositorio, licenciamiento abierto y Quality Gate continuo.',
  pos: { x: 28800, y: 4650 },
  beats: [
    {
      caption: '',
      run(kit, tl, at) {
        kit.box('rmCard', {
          x: 84, y: 185, w: 860, h: 248, cls: 'card',
          style: 'padding:20px 24px;display:flex;flex-direction:column;gap:14px',
          html: `
            <div style="display:flex;align-items:center;justify-content:space-between">
              <div style="display:flex;align-items:center;gap:10px;font:700 18px var(--sans);color:var(--ink)">
                ${window.L('github', 24)} README.md &amp; Licencia MIT
              </div>
              <span class="mono" style="font-size:13px;color:var(--accent);font-weight:700">MIT License · 2026</span>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;flex:1">
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:14px 16px">
                <div style="font:700 13px var(--mono);color:var(--navy)">README.MD</div>
                <div style="font:500 15px/1.55 var(--sans);color:var(--ink2);margin-top:6px">
                  • Badges CI, CD, Coverage y MIT<br>
                  • Arquetipo, HUs y endpoints<br>
                  • Inicio rápido y monitoreo
                </div>
              </div>
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:14px 16px">
                <div style="font:700 13px var(--mono);color:var(--accent)">LICENCIA MIT</div>
                <div style="font:500 15px/1.55 var(--sans);color:var(--ink2);margin-top:6px">
                  <b>Copyright (c) 2026 FleetOpsProject</b><br>
                  Permite uso, copia y modificación preservando el aviso de licencia.
                </div>
              </div>
            </div>`,
        });

        kit.box('evRm', {
          x: 84, y: 458, w: 860, h: 438,
          html: window.Hx.evidence(
            'github_readme_mit.png',
            'README.md Renderizado y Archivo LICENSE (MIT)',
            'Captura del README en GitHub mostrando badges, documentación y archivo LICENSE MIT.'
          ),
        });

        kit.show(tl, ['rmCard', 'evRm'], at, { stagger: 0.14 });
      },
    },
    {
      caption: '',
      run(kit, tl, at) {
        kit.box('sonarCard', {
          x: 976, y: 185, w: 860, h: 248, cls: 'card',
          style: 'padding:20px 24px;display:flex;flex-direction:column;justify-content:space-between',
          html: `
            <div style="display:flex;align-items:center;justify-content:space-between">
              <div style="display:flex;align-items:center;gap:10px;font:700 18px var(--sans);color:var(--ink)">
                ${window.L('sonarcloud', 24)} SonarCloud · Quality Gate
              </div>
              <span class="st-dot done">Quality Gate Passed</span>
            </div>
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px">
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:12px;text-align:center">
                <div id="s16-cov" style="font:800 30px/1 var(--sans);color:var(--green)">0%</div>
                <div style="font:600 11.5px var(--mono);color:var(--muted);margin-top:6px">COBERTURA MIN</div>
              </div>
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:12px;text-align:center">
                <div style="font:800 30px/1 var(--sans);color:var(--ink)">0</div>
                <div style="font:600 11.5px var(--mono);color:var(--muted);margin-top:6px">BUGS</div>
              </div>
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:12px;text-align:center">
                <div style="font:800 30px/1 var(--sans);color:var(--ink)">0</div>
                <div style="font:600 11.5px var(--mono);color:var(--muted);margin-top:6px">VULNERAB.</div>
              </div>
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:12px;text-align:center">
                <div style="font:800 30px/1 var(--sans);color:var(--accent)">A</div>
                <div style="font:600 11.5px var(--mono);color:var(--muted);margin-top:6px">MANTENIBILIDAD</div>
              </div>
            </div>
            <div style="font:500 13px/1.3 var(--mono);color:var(--muted);padding-top:8px;border-top:1px solid var(--line)">
              sonar.projectKey=FleetOpsProyect_grupo_06_Telemetria · coverage.xml (pytest-cov)
            </div>`,
        });

        kit.box('evSonar', {
          x: 976, y: 458, w: 860, h: 438,
          html: window.Hx.evidence(
            'sonarcloud_dashboard.png',
            'Panel de SonarCloud — Métricas y Cobertura',
            'Captura del dashboard de SonarCloud mostrando Quality Gate Passed, cobertura y métricas.'
          ),
        });

        kit.show(tl, ['sonarCard', 'evSonar'], at, { stagger: 0.14 });
        kit.counter(tl, kit.$('sonarCard').querySelector('#s16-cov'), 0, 80, at + '+=0.2', { fmt: (v) => '≥' + Math.round(v) + '%' });
      },
    },
  ],
});
