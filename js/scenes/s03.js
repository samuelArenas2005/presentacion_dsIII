/* =========================================================================
   Escena 03 · Portada de Fase 1: Análisis
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's03',
  num: '03',
  phase: 'Fase 1 · Análisis',
  isCover: true,
  kicker: 'Fase 1 · Análisis',
  title: 'Fase de Análisis',
  sub: 'Product Backlog, priorización MoSCoW, estimación Fibonacci y gestión ágil con Scrum.',
  pos: { x: 0, y: 1550 },
  beats: [
    {
      caption: '',
      run(kit, tl, at) {
        kit.box('cover', {
          x: 0, y: 0, w: 1920, h: 1080,
          html: window.Hx.phaseCover(
            '01',
            'Análisis',
            'Transformación de los procesos BPMN de FleetOps en historias de usuario refinadas, estimadas y planificadas bajo Scrum.',
            [
              'Product Backlog: 6 Historias de Usuario, priorización MoSCoW y estimación Fibonacci',
              'Distribución en 2 Sprints y estado actual de entrega (HU-01 y HU-04)',
              'Metodología Ágil Scrum: Jira, planificación de sprints y ceremonias del equipo',
            ],
            '#2563eb'
          ),
        });
        kit.show(tl, 'cover', at, { y: 24, dur: 0.6 });
      },
    },
  ],
});
