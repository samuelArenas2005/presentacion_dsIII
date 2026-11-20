/* =========================================================================
   Escena 16 (s13a) · Pull Requests, Plantilla y Protección de Ramas
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's13a_pr_protegido',
  num: '16',
  phase: 'Fase 3 · Desarrollo',
  kicker: 'Fase 3 · Desarrollo · Pull Requests y Seguridad en GitHub',
  title: 'Plantilla de PR y Protección de Ramas',
  sub: 'Estándar obligatorio en cada Pull Request y reglas de protección aplicadas en main y develop.',
  pos: { x: 4800, y: 4650 },
  beats: [
    {
      caption: '',
      run(kit, tl, at) {
        // Arriba izquierda: Plantilla de PR (visual, grande, 4 pilares)
        kit.box('prTpl', {
          x: 84, y: 184, w: 936, h: 256, cls: 'card',
          style: 'padding:24px 28px;display:flex;flex-direction:column;justify-content:space-between;gap:14px',
          html: `
            <div style="display:flex;align-items:center;justify-content:space-between">
              <div style="display:flex;align-items:center;gap:10px;font:800 20px var(--sans);color:var(--ink)">
                <span style="color:var(--navy);display:grid;place-items:center">${window.I('git-pull-request')}</span>
                ¿Qué contiene nuestra Plantilla de PR?
              </div>
              <span class="mono" style="font-size:13px;font-weight:600;color:var(--muted)">.github/pull_request_template.md</span>
            </div>

            <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px">
              <div style="background:var(--subtle);border:1.5px solid var(--line);border-radius:13px;padding:13px 16px;display:flex;align-items:center;gap:12px">
                <span style="font:800 16px var(--mono);color:#2563eb">01</span>
                <div>
                  <div style="font:700 16.5px/1.2 var(--sans);color:var(--ink)">HU y Tipo de Cambio</div>
                  <div style="font:500 13.5px/1.25 var(--mono);color:var(--muted);margin-top:3px">Feature · Fix · Test · Docs</div>
                </div>
              </div>
              <div style="background:var(--subtle);border:1.5px solid var(--line);border-radius:13px;padding:13px 16px;display:flex;align-items:center;gap:12px">
                <span style="font:800 16px var(--mono);color:#059669">02</span>
                <div>
                  <div style="font:700 16.5px/1.2 var(--sans);color:var(--ink)">Capas Impactadas</div>
                  <div style="font:500 13.5px/1.25 var(--mono);color:var(--muted);margin-top:3px">Domain · App · Infra · API</div>
                </div>
              </div>
              <div style="background:var(--subtle);border:1.5px solid var(--line);border-radius:13px;padding:13px 16px;display:flex;align-items:center;gap:12px">
                <span style="font:800 16px var(--mono);color:#7c3aed">03</span>
                <div>
                  <div style="font:700 16.5px/1.2 var(--sans);color:var(--ink)">Checklist de Calidad</div>
                  <div style="font:500 13.5px/1.25 var(--mono);color:var(--muted);margin-top:3px">ruff · mypy · pytest ≥ 80%</div>
                </div>
              </div>
              <div style="background:var(--subtle);border:1.5px solid var(--line);border-radius:13px;padding:13px 16px;display:flex;align-items:center;gap:12px">
                <span style="font:800 16px var(--mono);color:#d97706">04</span>
                <div>
                  <div style="font:700 16.5px/1.2 var(--sans);color:var(--ink)">Evidencia de Prueba</div>
                  <div style="font:500 13.5px/1.25 var(--mono);color:var(--muted);margin-top:3px">curl · Swagger /docs</div>
                </div>
              </div>
            </div>`,
        });

        // Abajo izquierda: Reglas de Protección de Ramas (los 6 checks en texto grande y claro)
        kit.box('prRules', {
          x: 84, y: 462, w: 936, h: 446, cls: 'card',
          style: 'padding:24px 28px;display:flex;flex-direction:column;gap:22px',
          html: `
            <div style="display:flex;align-items:center;gap:10px;font:800 20px var(--sans);color:var(--ink)">
              <span style="color:var(--green);display:grid;place-items:center">${window.I('shield-check')}</span>
              Protección de Ramas en GitHub
            </div>

            <div class="checks" id="s13a-checks" style="flex:1;justify-content:space-between;gap:12px">
              <div class="ck" style="font-size:17.5px">
                <span class="bx" style="width:26px;height:26px;border-radius:7px">${window.I('check')}</span>
                <span><b>Require a pull request before merging</b> <span class="muted" style="font-size:15px">— Sin push directo</span></span>
              </div>
              <div class="ck" style="font-size:17.5px">
                <span class="bx" style="width:26px;height:26px;border-radius:7px">${window.I('check')}</span>
                <span><b>Require approvals (mínimo 1)</b> <span class="muted" style="font-size:15px">— Revisión de pares</span></span>
              </div>
              <div class="ck" style="font-size:17.5px">
                <span class="bx" style="width:26px;height:26px;border-radius:7px">${window.I('check')}</span>
                <span><b>Dismiss stale approvals on new commits</b> <span class="muted" style="font-size:15px">— Re-validar cambios</span></span>
              </div>
              <div class="ck" style="font-size:17.5px">
                <span class="bx" style="width:26px;height:26px;border-radius:7px">${window.I('check')}</span>
                <span><b>Require status checks to pass</b> <span class="muted" style="font-size:15px">— CI y SonarCloud en verde</span></span>
              </div>
              <div class="ck" style="font-size:17.5px">
                <span class="bx" style="width:26px;height:26px;border-radius:7px">${window.I('check')}</span>
                <span><b>Require branches to be up to date</b> <span class="muted" style="font-size:15px">— Sincronizado antes de merge</span></span>
              </div>
              <div class="ck" style="font-size:17.5px">
                <span class="bx" style="width:26px;height:26px;border-radius:7px">${window.I('check')}</span>
                <span><b>Do not allow bypassing the above settings</b> <span class="muted" style="font-size:15px">— Obligatorio para todos</span></span>
              </div>
            </div>`,
        });

        // Derecha: 1 sola imagen grande protagonista del PR protegido
        kit.box('evPrProt', {
          x: 1050, y: 184, w: 786, h: 724,
          html: window.Hx.evidence(
            'github_pr_protegido.png',
            'Pull Request Protegido y Reglas Activas en GitHub',
            'Captura real de Pull Request aplicando la plantilla y los checks obligatorios en main / develop.'
          ),
        });

        kit.show(tl, ['prTpl', 'prRules', 'evPrProt'], at, { stagger: 0.12 });
        kit.check(tl, Array.from(kit.$('prRules').querySelectorAll('.ck')), at + '+=0.35', { stagger: 0.16 });
      },
    },
  ],
});
