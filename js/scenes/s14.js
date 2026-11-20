/* =========================================================================
   Escena 16 · Integración Continua (CI) — Flujo, Código ci.yml y Ejecución
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's14',
  num: '16',
  phase: 'Fase 3 · Desarrollo',
  kicker: 'Fase 3 · Desarrollo · Integración Continua (CI)',
  title: 'Integración Continua (CI) en GitHub Actions',
  sub: 'Validación automática de estilo, tipado, pruebas y Quality Gate en cada Pull Request.',
  pos: { x: 9600, y: 4650 },
  beats: [
    {
      caption: '',
      run(kit, tl, at) {
        kit.group('ciGrp', {
          x: 84, y: 185, w: 1752, h: 175,
          logo: 'githubactions', label: 'CI · .github/workflows/ci.yml', small: 'pull_request: [develop, main] · push: [main]',
          color: '#93c5fd', bg: 'rgba(239,246,255,0.45)',
        });

        kit.node('ci1', { x: 112, y: 226, w: 280, h: 108, compact: true, logos: ['python'], title: '1. Setup Python', sub: 'Python 3.12 + pip cache' });
        kit.node('ci2', { x: 462, y: 226, w: 280, h: 108, compact: true, logos: ['ruff'], title: '2. Ruff', sub: 'Lint y formato' });
        kit.node('ci3', { x: 812, y: 226, w: 280, h: 108, compact: true, icon: 'code-xml', iconColor: '#2563eb', iconBg: '#eff6ff', title: '3. Mypy', sub: 'Tipado estricto' });
        kit.node('ci4', { x: 1162, y: 226, w: 280, h: 108, compact: true, logos: ['pytest'], title: '4. Pytest', sub: 'Tests + cobertura XML' });
        kit.node('ci5', { x: 1512, y: 226, w: 296, h: 108, compact: true, logos: ['sonarcloud'], title: '5. SonarCloud', sub: 'Quality Gate bloqueante' });

        kit.link('cl1', 'ci1', 'ci2', { fs: 'r50', ts: 'l50' });
        kit.link('cl2', 'ci2', 'ci3', { fs: 'r50', ts: 'l50' });
        kit.link('cl3', 'ci3', 'ci4', { fs: 'r50', ts: 'l50' });
        kit.link('cl4', 'ci4', 'ci5', { fs: 'r50', ts: 'l50' });

        kit.show(tl, ['ciGrp', 'ci1', 'ci2', 'ci3', 'ci4', 'ci5', 'cl1', 'cl2', 'cl3', 'cl4'], at, { stagger: 0.06 });
        kit.packet(tl, 'cl1', { at: at + '+=0.3', dot: true, color: '#2563eb' });
        kit.packet(tl, 'cl2', { at: at + '+=0.55', dot: true, color: '#2563eb' });
        kit.packet(tl, 'cl3', { at: at + '+=0.8', dot: true, color: '#059669' });
        kit.packet(tl, 'cl4', { at: at + '+=1.05', label: 'coverage.xml', color: '#f59e0b' });
        kit.state(tl, 'ci5', 'ok', at + '+=1.55');
      },
    },
    {
      caption: '',
      run(kit, tl, at) {
        kit.code('ciCode', {
          x: 84, y: 392, w: 820, h: 500,
          title: '.github/workflows/ci.yml',
          fs: 14.5,
          typed: true,
          lines: [
            '<span class="tk-k">on:</span>',
            '  <span class="tk-f">push:</span>         { <span class="tk-k">branches:</span> [<span class="tk-s">main</span>] }',
            '  <span class="tk-f">pull_request:</span> { <span class="tk-k">branches:</span> [<span class="tk-s">develop</span>, <span class="tk-s">main</span>] }',
            '',
            '<span class="tk-k">jobs:</span>',
            '  <span class="tk-f">quality:</span>',
            '    <span class="tk-k">steps:</span>',
            '      - <span class="tk-k">run:</span> <span class="tk-s">ruff check . &amp;&amp; ruff format --check .</span>',
            '      - <span class="tk-k">run:</span> <span class="tk-s">mypy app</span>',
            '      - <span class="tk-k">run:</span> <span class="tk-s">pytest --cov=app --cov-report=xml</span>',
            '      - <span class="tk-k">uses:</span> <span class="tk-s">SonarSource/sonarqube-scan-action@v5</span>',
            '        <span class="tk-k">with:</span> { <span class="tk-f">args:</span> <span class="tk-s">-Dsonar.qualitygate.wait=true</span> }',
            '',
            '  <span class="tk-f">cd:</span> <span class="tk-c"># Solo si pasa quality y es merge a main</span>',
            '    <span class="tk-k">needs:</span> quality',
            '    <span class="tk-k">if:</span> <span class="tk-s">github.event_name == \'push\' &amp;&amp; github.ref == \'refs/heads/main\'</span>',
            '    <span class="tk-k">uses:</span> <span class="tk-s">./.github/workflows/cd.yml</span>',
          ],
        });

        kit.box('evAct', {
          x: 936, y: 392, w: 900, h: 500,
          html: window.Hx.evidence(
            'github_actions_ci_cd.png',
            'GitHub Actions — Pipeline CI Ejecutándose en Verde',
            'Corrida real de lint, mypy, pytest y Quality Gate en GitHub Actions.'
          ),
        });

        kit.show(tl, ['ciCode', 'evAct'], at, { stagger: 0.12 });
        kit.lines(tl, 'ciCode', at + '+=0.15', { stagger: 0.04 });
      },
    },
  ],
});
