window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's00_indice',
  phase: 'Presentación',
  kicker: 'Agenda de la exposición',
  title: 'Contenido',
  sub: 'Del backlog a la demo de Telemetría',
  pos: { x: 2400, y: -1550 },
  beats: [{
    caption: '',
    run(kit, tl, at) {
      const groups = [
        ['Alcance y diseño', [
          ['s04', 'Product backlog y estimación'],
          ['s04b', 'Diagrama de casos de uso'],
          ['s08', 'Endpoints REST y eventos'],
        ]],
        ['Infraestructura y mensajería', [
          ['s15a2_apigateway', 'API Gateway, Cognito y enrutamiento'],
          ['s15a_sg', 'Security Groups en AWS EC2'],
          ['s15c_sns_sqs', 'SNS: publicar, filtrar y distribuir'],
          ['s15c_sqs', 'SQS: recibir, reintentar y borrar'],
        ]],
        ['Seguridad y demo', [
          ['s18_seguridad', 'Pruebas de seguridad con ZAP y Strix'],
          ['s16c_seguridad', 'Hallazgos de OWASP ZAP'],
          ['s16d_ev_fila1', 'Evidencia: HSTS en Nginx'],
          ['s16e_ev_fila2', 'Evidencia: cabeceras de la API'],
          ['s18_demo', 'Demo de Telemetría'],
        ]],
      ];
      const sceneById = new Map(window.SCENES.map((scene, idx) => [scene.id, idx]));
      kit.box('idxGrid', {
        x: 84, y: 180, w: 1752, h: 708,
        html: `<div class="presentation-agenda interactive">${groups.map(([title, entries], n) => `
          <section><span class="presentation-label">BLOQUE 0${n + 1}</span><h2>${title}</h2>
            <ul>${entries.filter(([id]) => sceneById.has(id)).map(([id, label]) => `
              <li><button type="button" data-agenda-scene="${id}">
                <span>${label}</span><span class="presentation-agenda-num">${String(sceneById.get(id) + 1).padStart(2, '0')} →</span>
              </button></li>`).join('')}</ul>
          </section>`).join('')}</div>`,
      });
      const grid = kit.$('idxGrid');
      grid.addEventListener('click', (event) => {
        const id = event.target.closest('[data-agenda-scene]')?.dataset.agendaScene;
        if (id) window.Engine.goToScene(sceneById.get(id), 0);
      });
      grid.addEventListener('keydown', (event) => {
        if (['Enter', 'Space'].includes(event.code) && event.target.matches('button')) event.stopPropagation();
      });
      kit.show(tl, 'idxGrid', at, { y: 18, dur: 0.5 });
    },
  }],
  captureKeyboard: true,
});
