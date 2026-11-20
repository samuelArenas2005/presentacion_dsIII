/* =========================================================================
   Escena 17 · Entrega Continua (CD) — Flujo, Código cd.yml y Docker Hub
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's14b_cd',
  num: '17',
  phase: 'Fase 3 · Desarrollo',
  kicker: 'Fase 3 · Desarrollo · Entrega Continua (CD)',
  title: 'Entrega Continua (CD), Docker y Despliegue a EC2',
  sub: 'Construcción de imagen Docker multi-stage, versionamiento por SHA en Docker Hub y despliegue seguro.',
  pos: { x: 12000, y: 4650 },
  beats: [
    {
      caption: '',
      run(kit, tl, at) {
        kit.group('cdGrp', {
          x: 84, y: 185, w: 1752, h: 175,
          logo: 'docker', label: 'CD · .github/workflows/cd.yml (workflow_call solo en main)', small: 'concurrency: production',
          color: '#a7f3d0', bg: 'rgba(236,253,245,0.45)',
        });

        kit.node('cd1', { x: 112, y: 226, w: 360, h: 108, compact: true, logos: ['docker'], title: '1. Buildx Multi-stage', sub: 'Python 3.12 slim + appuser no-root' });
        kit.node('cd2', { x: 562, y: 226, w: 380, h: 108, compact: true, icon: 'cloud-upload', iconColor: '#2563eb', iconBg: '#eff6ff', title: '2. Push Docker Hub', sub: 'Tags :sha-<commit> y :latest' });
        kit.node('cd3', { x: 1032, y: 226, w: 350, h: 108, compact: true, logos: ['aws'], title: '3. SSH AWS EC2', sub: 'docker compose pull & up -d' });
        kit.node('cd4', { x: 1472, y: 226, w: 336, h: 108, compact: true, icon: 'heart-pulse', iconColor: '#059669', iconBg: '#ecfdf5', title: '4. Verify /health', sub: 'Local :8000 y HTTPS público UP' });

        kit.link('cdl1', 'cd1', 'cd2', { fs: 'r50', ts: 'l50' });
        kit.link('cdl2', 'cd2', 'cd3', { fs: 'r50', ts: 'l50' });
        kit.link('cdl3', 'cd3', 'cd4', { fs: 'r50', ts: 'l50' });

        kit.show(tl, ['cdGrp', 'cd1', 'cd2', 'cd3', 'cd4', 'cdl1', 'cdl2', 'cdl3'], at, { stagger: 0.06 });
        kit.packet(tl, 'cdl1', { at: at + '+=0.3', label: ':sha + :latest', logo: 'docker', color: '#2563eb' });
        kit.packet(tl, 'cdl2', { at: at + '+=0.7', label: 'SSH pull', color: '#0f2942' });
        kit.packet(tl, 'cdl3', { at: at + '+=1.1', label: '200 UP', icon: 'circle-check', color: '#059669' });
        kit.state(tl, 'cd4', 'ok', at + '+=1.6');
      },
    },
    {
      caption: '',
      run(kit, tl, at) {
        kit.code('cdCode', {
          x: 84, y: 392, w: 920, h: 500,
          title: '.github/workflows/cd.yml',
          fs: 14.2,
          typed: true,
          lines: [
            '<span class="tk-k">on:</span> <span class="tk-f">workflow_call</span>  <span class="tk-c"># Invocado solo tras Quality Gate en main</span>',
            '',
            '<span class="tk-k">jobs:</span>',
            '  <span class="tk-f">publish-image:</span>',
            '    - <span class="tk-k">uses:</span> <span class="tk-s">docker/build-push-action@v6</span>',
            '      <span class="tk-k">with:</span>',
            '        <span class="tk-f">push:</span> <span class="tk-n">true</span>',
            '        <span class="tk-f">tags:</span> |',
            '          <span class="tk-s">juanespereira/fleetops-telemetria:sha-${{ github.sha }}</span>',
            '          <span class="tk-s">juanespereira/fleetops-telemetria:latest</span>',
            '',
            '  <span class="tk-f">deploy:</span>  <span class="tk-c"># needs: publish-image · concurrency: production</span>',
            '    - <span class="tk-k">uses:</span> <span class="tk-s">appleboy/ssh-action@v1.2.0</span>',
            '      <span class="tk-k">script:</span> <span class="tk-s">sed -i "IMAGE_TAG" .env &amp;&amp; docker compose pull &amp;&amp; up -d</span>',
            '    - <span class="tk-k">run:</span> <span class="tk-s">curl -fsS https://fleetops-telemetria.duckdns.org/health</span>',
          ],
        });

        kit.box('cdExplain', {
          x: 1036, y: 392, w: 800, h: 500, cls: 'card',
          style: 'padding:26px 30px;display:flex;flex-direction:column;gap:20px',
          html: `
            <div style="display:flex;align-items:center;gap:12px;font:700 20px var(--sans);color:var(--ink)">
              ${window.L('docker', 28)} Docker Multi-stage, Versionamiento y Despliegue
            </div>

            <div style="display:flex;flex-direction:column;gap:16px;flex:1">
              <div style="flex:1;display:flex;flex-direction:column;justify-content:center;background:var(--subtle);border:1px solid var(--line);border-radius:14px;padding:16px 20px">
                <div style="font:700 13px var(--mono);color:var(--accent)">1 · CONSTRUCCIÓN MULTI-STAGE (DOCKERFILE)</div>
                <div style="font:500 15.5px/1.45 var(--sans);color:var(--ink2);margin-top:6px">
                  Etapa <code>builder</code> compila dependencias; etapa <code>runtime</code> corre ligera con usuario sin privilegios (<code>appuser</code>).
                </div>
              </div>

              <div style="flex:1;display:flex;flex-direction:column;justify-content:center;background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:16px 20px">
                <div style="font:700 13px var(--mono);color:var(--navy)">2 · VERSIONAMIENTO EN DOCKER HUB</div>
                <div style="font:500 15.5px/1.45 var(--sans);color:var(--ink2);margin-top:6px">
                  Cada release se etiqueta con <code>sha-&lt;commit&gt;</code> y <code>latest</code>, permitiendo trazabilidad exacta y rollback inmediato.
                </div>
              </div>

              <div style="flex:1;display:flex;flex-direction:column;justify-content:center;background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:16px 20px">
                <div style="font:700 13px var(--mono);color:var(--green)">3 · DESPLIEGUE Y VERIFICACIÓN EN AWS EC2</div>
                <div style="font:500 15.5px/1.45 var(--sans);color:var(--ink2);margin-top:6px">
                  Actualiza <code>.env</code> por SSH, reinicia el contenedor con <code>compose.prod.yml</code> y valida <code>/health</code> interno y HTTPS público.
                </div>
              </div>
            </div>`,
        });

        kit.show(tl, ['cdCode', 'cdExplain'], at, { stagger: 0.12 });
        kit.lines(tl, 'cdCode', at + '+=0.15', { stagger: 0.04 });
      },
    },
  ],
});
