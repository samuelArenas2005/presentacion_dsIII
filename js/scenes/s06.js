/* =========================================================================
   Escena 06 · Portada de Fase 2: Diseño
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's06',
  num: '06',
  phase: 'Fase 2 · Diseño',
  isCover: true,
  kicker: 'Fase 2 · Diseño',
  title: 'Fase de Diseño',
  sub: 'Calidad ISO/IEC 25010, Documento de Arquitectura (DAS), contratos, UML, despliegue y arquetipo base.',
  pos: { x: 0, y: 3100 },
  beats: [
    {
      caption: '',
      run(kit, tl, at) {
        kit.box('cover', {
          x: 0, y: 0, w: 1920, h: 1080,
          html: window.Hx.phaseCover(
            '02',
            'Diseño',
            'Definición arquitectónica orientada a atributos de calidad, contratos de integración y desacople total mediante Clean Architecture.',
            [
              'Norma ISO/IEC 25010:2023 y tabla de Atributos de Calidad vs. Patrones del DAS',
              'Especificación Técnica: Endpoints REST, Eventos AWS SNS/SQS y Modelo Relacional',
              'Diagrama UML de Componentes, Tecnologías y Librerías del proyecto',
              'Diagrama Físico y Diagrama de Despliegue en AWS (EC2 + PostgreSQL + SNS/SQS)',
              'Arquetipo Inicial: estructura de carpetas y flujo entre capas',
            ],
            '#059669'
          ),
        });
        kit.show(tl, 'cover', at, { y: 24, dur: 0.6 });
      },
    },
  ],
});
