/* =========================================================================
   Escena 12 · Portada de Fase 3: Desarrollo
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's12',
  num: '12',
  phase: 'Fase 3 · Desarrollo',
  isCover: true,
  kicker: 'Fase 3 · Desarrollo',
  title: 'Fase de Desarrollo',
  sub: 'Gobernanza en GitHub, pipelines CI/CD, infraestructura AWS en producción, documentación y calidad continua.',
  pos: { x: 0, y: 4650 },
  beats: [
    {
      caption: '',
      run(kit, tl, at) {
        kit.box('cover', {
          x: 0, y: 0, w: 1920, h: 1080,
          html: window.Hx.phaseCover(
            '03',
            'Desarrollo',
            'Implementación de prácticas modernas de ingeniería de software y DevOps desde el primer commit hasta producción en AWS.',
            [
              'Gestión de versiones, sistema de ramas, PR protegidos y plantilla de PR en GitHub',
              'Revisión automática de commits y PRs con PR-Agent + DeepSeek en GitHub Actions',
              'Arquitectura CI/CD y flujos automatizados con GitHub Actions + Docker Hub',
              'Configuración del servidor AWS EC2 (Nginx + SSL) y endpoint /health en producción',
              'Mensajería AWS SNS + SQS en producción (ARN y datos de integración)',
              'README del proyecto, Licencia MIT y análisis estático con SonarCloud',
              'Desarrollo de las Historias de Usuario en orden: HU-01, HU-02, HU-03, HU-04 y HU-05',
            ],
            '#7c3aed'
          ),
        });
        kit.show(tl, 'cover', at, { y: 24, dur: 0.6 });
      },
    },
  ],
});
