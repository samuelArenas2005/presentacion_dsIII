/* =========================================================================
   Escena 17 (s13b) · Revisión Automática de PRs y Commits con PR-Agent + DeepSeek
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's13b_pr_agent',
  num: '17',
  phase: 'Fase 3 · Desarrollo',
  kicker: 'Fase 3 · Desarrollo · Revisión Inteligente con IA',
  title: 'PR-Agent + DeepSeek en GitHub Actions',
  sub: 'Revisión automática de cada commit y Pull Request hacia develop con indicaciones directas en código.',
  pos: { x: 7200, y: 4650 },
  beats: [
    {
      caption: '',
      run(kit, tl, at) {
        kit.group('paGrp', {
          x: 84, y: 178, w: 1752, h: 176,
          logo: 'githubactions',
          label: 'PR-Agent + DeepSeek · .github/workflows/pr_agent.yml',
          small: 'pull_request: [develop] · issue_comment',
          color: '#c4b5fd',
          bg: 'rgba(245,243,255,0.45)',
        });

        kit.node('pa1', {
          x: 112, y: 220, w: 290, h: 106, compact: true,
          logos: ['git'],
          title: '1. Commit & PR', sub: 'feature/* → develop',
        });
        kit.node('pa2', {
          x: 464, y: 220, w: 292, h: 106, compact: true,
          logos: ['githubactions'],
          title: '2. GitHub Actions', sub: 'pr_agent_job (no-Bot)',
        });
        kit.node('pa3', {
          x: 818, y: 220, w: 292, h: 106, compact: true,
          icon: 'sparkles', iconColor: '#2563eb', iconBg: '#eff6ff',
          title: '3. PR-Agent', sub: 'Lee diff y commits',
        });
        kit.node('pa4', {
          x: 1172, y: 220, w: 296, h: 106, compact: true,
          icon: 'brain', iconColor: '#7c3aed', iconBg: '#f5f3ff',
          title: '4. DeepSeek', sub: 'deepseek-chat',
        });
        kit.node('pa5', {
          x: 1530, y: 220, w: 278, h: 106, compact: true,
          icon: 'message-square', iconColor: '#059669', iconBg: '#ecfdf5',
          title: '5. Review en PR', sub: 'Sugerencias en código',
        });

        kit.link('pal1', 'pa1', 'pa2', { fs: 'r50', ts: 'l50' });
        kit.link('pal2', 'pa2', 'pa3', { fs: 'r50', ts: 'l50' });
        kit.link('pal3', 'pa3', 'pa4', { fs: 'r50', ts: 'l50' });
        kit.link('pal4', 'pa4', 'pa5', { fs: 'r50', ts: 'l50' });

        kit.show(tl, ['paGrp', 'pa1', 'pa2', 'pa3', 'pa4', 'pa5', 'pal1', 'pal2', 'pal3', 'pal4'], at, { stagger: 0.06 });

        kit.state(tl, 'pa1', 'active', at + '+=0.25');
        kit.packet(tl, 'pal1', { at: at + '+=0.35', dur: 1.1, label: 'PR opened', color: '#2563eb' });
        kit.state(tl, 'pa2', 'active', at + '+=1.35');
        kit.packet(tl, 'pal2', { at: at + '+=1.45', dur: 1.1, label: 'git diff', color: '#0f2942' });
        kit.state(tl, 'pa3', 'active', at + '+=2.45');
        kit.packet(tl, 'pal3', { at: at + '+=2.55', dur: 1.2, label: 'DeepSeek', icon: 'brain', color: '#7c3aed' });
        kit.state(tl, 'pa4', 'ai', at + '+=3.65');
        kit.packet(tl, 'pal4', { at: at + '+=3.8', dur: 1.15, label: 'Review', icon: 'sparkles', color: '#059669' });
        kit.state(tl, 'pa5', 'ok', at + '+=4.85');
      },
    },
    {
      caption: '',
      run(kit, tl, at) {
        // 1. Workflow compacto y legible (solo lo clave)
        kit.code('prYaml', {
          x: 84, y: 382, w: 540, h: 522,
          title: '.github/workflows/pr_agent.yml',
          fs: 14,
          typed: true,
          lines: [
            '<span class="tk-k">on:</span>',
            '  <span class="tk-f">pull_request:</span>',
            '    <span class="tk-k">branches:</span> [<span class="tk-s">develop</span>]',
            '    <span class="tk-k">types:</span> [<span class="tk-s">opened</span>, <span class="tk-s">reopened</span>, <span class="tk-s">ready_for_review</span>]',
            '  <span class="tk-f">issue_comment:</span> { <span class="tk-k">types:</span> [<span class="tk-s">created</span>] }',
            '',
            '<span class="tk-k">jobs:</span>',
            '  <span class="tk-f">pr_agent_job:</span>',
            '    <span class="tk-k">if:</span> <span class="tk-s">github.event.sender.type != \'Bot\'</span>',
            '    <span class="tk-k">steps:</span>',
            '      - <span class="tk-k">uses:</span> <span class="tk-s">the-pr-agent/pr-agent@c1451f9</span>',
            '        <span class="tk-k">env:</span>',
            '          <span class="tk-f">DEEPSEEK.KEY:</span> <span class="tk-s">${{ secrets.DEEPSEEK_KEY }}</span>',
            '          <span class="tk-f">GITHUB_TOKEN:</span> <span class="tk-s">${{ secrets.GITHUB_TOKEN }}</span>',
            '          <span class="tk-f">CONFIG.MODEL:</span> <span class="tk-s">"deepseek/deepseek-chat"</span>',
            '          <span class="tk-f">FALLBACK:</span> <span class="tk-s">"deepseek/deepseek-reasoner"</span>',
          ],
        });

        // 2. Preview corto y preciso de DeepSeek revisando el commit
        kit.box('prDemo', {
          x: 648, y: 382, w: 556, h: 522, cls: 'card',
          style: 'padding:22px 24px;display:flex;flex-direction:column;justify-content:space-between;gap:14px',
          html: `
            <div style="display:flex;align-items:center;justify-content:space-between;padding-bottom:12px;border-bottom:1px solid var(--line)">
              <div style="display:flex;align-items:center;gap:10px">
                <span style="color:var(--navy);display:grid;place-items:center">${window.I('brain')}</span>
                <div>
                  <div style="font:800 16.5px/1.15 var(--sans);color:var(--ink)">pr-agent[bot] · DeepSeek</div>
                  <div style="font:600 12px/1.2 var(--mono);color:var(--muted)">Feedback automático en PR</div>
                </div>
              </div>
              <div class="seg-tabs interactive" id="s13b-tabs" style="padding:3px">
                <button class="seg-tab active" data-tab="review" style="padding:6px 12px;font-size:12.5px">/review</button>
                <button class="seg-tab" data-tab="improve" style="padding:6px 12px;font-size:12.5px">/improve</button>
              </div>
            </div>

            <div style="display:flex;align-items:center;justify-content:space-between;background:var(--subtle);border:1px solid var(--line);border-radius:10px;padding:10px 14px;font:600 13.5px var(--mono)">
              <span style="color:var(--navy)">feat(HU-01): cliente Asignaciones</span>
              <span style="color:#059669;flex:none">+42 <span style="color:#dc2626">-8</span></span>
            </div>

            <div id="s13b-body" style="flex:1;display:flex;flex-direction:column;justify-content:space-between;gap:12px"></div>`,
        });

        const REVIEW_PANES = {
          review: `
            <div class="s13b-item" style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:14px 16px">
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
                <span style="font:700 12.5px var(--mono);color:var(--navy)">assignments_client.py : L42</span>
                <span style="font:700 12.5px var(--mono);color:var(--green)">Score 9/10</span>
              </div>
              <div style="font:600 13.5px/1.55 var(--mono);background:#0f172a;color:#e2e8f0;border-radius:10px;padding:11px 13px">
                <div style="color:#fca5a5">- timeout = 5.0</div>
                <div style="color:#86efac">+ timeout = settings.TIMEOUT_S  # 2.0s</div>
              </div>
              <div style="font:600 14.5px/1.35 var(--sans);color:var(--ink2);margin-top:9px">
                Leer timeout desde <code>.env</code> para respetar SLA de <b>2.0 s</b>.
              </div>
            </div>

            <div class="s13b-item" style="display:flex;flex-direction:column;gap:9px;font:600 15px/1.35 var(--sans)">
              <div style="background:var(--subtle);border:1px solid var(--line);color:var(--ink2);border-radius:10px;padding:11px 14px"><b style="color:var(--green)">✓</b> Clean Architecture · Sin credenciales expuestas</div>
              <div style="background:var(--subtle);border:1px solid var(--line);color:var(--ink2);border-radius:10px;padding:11px 14px"><b style="color:var(--orange-d)">⚠</b> Sugerencia: añadir test de Circuit Breaker (<code>503</code>)</div>
            </div>`,
          improve: `
            <div class="s13b-item" style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:14px 16px">
              <div style="font:700 12.5px var(--mono);color:var(--navy);margin-bottom:8px">start_route.py · Parche sugerido (1 clic)</div>
              <div style="font:600 13.5px/1.55 var(--mono);background:#0f172a;color:#e2e8f0;border-radius:10px;padding:11px 13px">
                <div style="color:#fca5a5">- except Exception:</div>
                <div style="color:#86efac">+ except (TimeoutException, CircuitOpen):</div>
                <div style="color:#86efac">+     raise DependencyUnavailableError()</div>
              </div>
              <div style="font:600 14.5px/1.35 var(--sans);color:var(--ink2);margin-top:9px">
                Capturar excepciones específicas en lugar de genéricas.
              </div>
            </div>

            <div class="s13b-item" style="display:flex;flex-direction:column;gap:9px;font:600 15px/1.35 var(--sans)">
              <div style="background:var(--subtle);border:1px solid var(--line);color:var(--navy);border-radius:10px;padding:11px 14px">Comandos en PR: <code>/review</code> · <code>/improve</code> · <code>/describe</code></div>
              <div style="background:var(--subtle);border:1px solid var(--line);color:var(--ink2);border-radius:10px;padding:11px 14px"><b style="color:var(--green)">✓</b> Detecta fallos antes de CI y SonarCloud</div>
            </div>`,
        };

        const renderDemoTab = (key) => {
          const box = kit.$('prDemo');
          const body = box.querySelector('#s13b-body');
          body.innerHTML = REVIEW_PANES[key];
          gsap.fromTo(
            body.querySelectorAll('.s13b-item'),
            { autoAlpha: 0, y: 12 },
            { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.14, ease: 'power2.out' }
          );
        };

        // 3. Espacio reservado grande para la captura real en GitHub
        kit.box('evPrAgent', {
          x: 1228, y: 382, w: 608, h: 522,
          html: window.Hx.evidence(
            'pr_agent_deepseek_review.png',
            'Muestra Real · PR-Agent + DeepSeek en PR',
            'Captura real de las indicaciones que deja PR-Agent sobre los commits en GitHub.'
          ),
        });

        kit.show(tl, ['prYaml', 'prDemo', 'evPrAgent'], at, { stagger: 0.12 });
        kit.lines(tl, 'prYaml', at + '+=0.15', { stagger: 0.04 });

        tl.call(() => {
          renderDemoTab('review');
          const tabs = kit.$('prDemo').querySelectorAll('.seg-tab');
          tabs.forEach((btn) => {
            if (btn.dataset.bound) return;
            btn.dataset.bound = '1';
            btn.addEventListener('click', (e) => {
              e.stopPropagation();
              tabs.forEach((x) => x.classList.remove('active'));
              btn.classList.add('active');
              renderDemoTab(btn.dataset.tab);
            });
          });
        }, null, at + '+=0.22');
      },
    },
  ],
});
