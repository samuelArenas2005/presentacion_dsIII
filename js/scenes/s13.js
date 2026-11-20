/* =========================================================================
   Escena 15 (s13) · Gestor de Versiones en GitHub: Ramas y Commits
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's13',
  num: '15',
  phase: 'Fase 3 · Desarrollo',
  kicker: 'Fase 3 · Desarrollo · Gestor de Versiones',
  title: 'Versiones, Ramas y Convención de Commits',
  sub: 'Flujo Git Flow controlado en GitHub con trazabilidad por Historia de Usuario.',
  pos: { x: 2400, y: 4650 },
  beats: [
    {
      caption: '',
      run(kit, tl, at) {
        // Flujo limpio de ramas arriba
        kit.node('g_feat', {
          x: 84, y: 184, w: 370, h: 112, compact: true,
          logos: ['git'],
          title: 'feature/hu-XX', sub: 'Desarrollo aislado por HU',
        });
        kit.node('g_pr1', {
          x: 534, y: 184, w: 350, h: 112, compact: true,
          icon: 'git-pull-request', iconColor: '#2563eb', iconBg: '#eff6ff',
          title: 'PR → develop', sub: 'Revisión + CI + PR-Agent',
        });
        kit.node('g_dev', {
          x: 964, y: 184, w: 340, h: 112, compact: true,
          icon: 'git-branch', iconColor: '#059669', iconBg: '#ecfdf5',
          title: 'Rama develop', sub: 'Integración continua',
        });
        kit.node('g_main', {
          x: 1384, y: 184, w: 452, h: 112, compact: true,
          logos: ['github'],
          title: 'Rama main (Producción)', sub: 'Solo releases verificados → CD',
        });

        kit.link('gl1', 'g_feat', 'g_pr1', { fs: 'r50', ts: 'l50' });
        kit.link('gl2', 'g_pr1', 'g_dev', { fs: 'r50', ts: 'l50', label: 'Merge' });
        kit.link('gl3', 'g_dev', 'g_main', { fs: 'r50', ts: 'l50', label: 'Release' });

        // Izquierda: Guía visual grande y clara de Commits + Ramas (sin muro de texto)
        kit.box('gitGuide', {
          x: 84, y: 334, w: 850, h: 572, cls: 'card',
          style: 'padding:28px 32px;display:flex;flex-direction:column;justify-content:space-between;gap:18px',
          html: `
            <div>
              <div style="font:700 13.5px var(--mono);color:var(--accent);text-transform:uppercase;letter-spacing:1px">Estándar de Mensajes de Commit</div>
              <div style="margin-top:12px;background:#0f172a;color:#f8fafc;border-radius:14px;padding:18px 22px;font:700 20px/1.3 var(--mono);letter-spacing:-0.3px">
                &lt;tipo&gt;(HU-XX): descripción corta
              </div>
            </div>

            <div>
              <div style="font:700 13px var(--mono);color:var(--muted);text-transform:uppercase;letter-spacing:1px;margin-bottom:12px">Prefijos Semánticos</div>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;font:700 16px var(--sans);color:var(--ink2)">
                <div style="background:var(--subtle);border:1px solid var(--line);border-radius:10px;padding:13px 15px"><span style="color:var(--navy);font-family:var(--mono)">feat</span> · Nueva función</div>
                <div style="background:var(--subtle);border:1px solid var(--line);border-radius:10px;padding:13px 15px"><span style="color:var(--navy);font-family:var(--mono)">fix</span> · Corrección</div>
                <div style="background:var(--subtle);border:1px solid var(--line);border-radius:10px;padding:13px 15px"><span style="color:var(--navy);font-family:var(--mono)">test</span> · Pruebas</div>
                <div style="background:var(--subtle);border:1px solid var(--line);border-radius:10px;padding:13px 15px"><span style="color:var(--navy);font-family:var(--mono)">refactor</span> · Mejora</div>
                <div style="background:var(--subtle);border:1px solid var(--line);border-radius:10px;padding:13px 15px"><span style="color:var(--navy);font-family:var(--mono)">docs</span> · Documentación</div>
                <div style="background:var(--subtle);border:1px solid var(--line);border-radius:10px;padding:13px 15px"><span style="color:var(--navy);font-family:var(--mono)">chore</span> · CI / Config</div>
              </div>
            </div>

            <div style="background:var(--subtle);border:1px solid var(--line);border-radius:14px;padding:18px 22px">
              <div style="font:700 13px var(--mono);color:var(--navy);text-transform:uppercase;letter-spacing:.8px;margin-bottom:10px">Commits Reales en el Repositorio</div>
              <div style="display:flex;flex-direction:column;gap:9px;font:600 16px/1.3 var(--mono);color:var(--ink)">
                <div><span style="color:#2563eb">62710fa</span> feat(HU-01): cliente HTTP con Circuit Breaker</div>
                <div><span style="color:#059669">a67639a</span> feat(HU-01): unidad de trabajo y Outbox</div>
                <div><span style="color:#d97706">d3e8dba</span> docs: contexto, backlog, DAS y contratos</div>
              </div>
            </div>`,
        });

        // Derecha: 1 sola imagen grande de ramas y commits en GitHub
        kit.box('evGitBranches', {
          x: 964, y: 334, w: 872, h: 572,
          html: window.Hx.evidence(
            'github_ramas_commits.png',
            'GitHub · Gestor de Versiones (Ramas y Commits)',
            'Historial real de ramas (main, develop, feature/*) y commits del Grupo 06.'
          ),
        });

        kit.show(tl, ['g_feat', 'g_pr1', 'g_dev', 'g_main', 'gl1', 'gl2', 'gl3', 'gitGuide', 'evGitBranches'], at, { stagger: 0.06 });
        kit.packet(tl, 'gl1', { at: at + '+=0.35', dur: 1.0, label: 'feat(HU-01)', color: '#2563eb' });
        kit.packet(tl, 'gl2', { at: at + '+=0.95', dur: 1.0, label: 'PR OK', color: '#059669' });
        kit.packet(tl, 'gl3', { at: at + '+=1.55', dur: 1.0, label: 'v1.0', color: '#7c3aed' });
        kit.state(tl, 'g_main', 'ok', at + '+=2.35');
      },
    },
  ],
});
