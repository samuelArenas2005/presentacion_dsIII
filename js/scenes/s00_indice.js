/* =========================================================================
   Escena 02 · Índice Interactivo de la Presentación (Por Fases)
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's00_indice',
  num: '02',
  phase: 'Presentación',
  kicker: 'Agenda · Recorrido de la Exposición',
  title: 'Índice de la Presentación',
  sub: 'Estructura organizada por fases del ciclo de ingeniería de software (haz clic en cualquier sección para saltar).',
  pos: { x: 2400, y: -1550 },
  beats: [
    {
      caption: '',
      run(kit, tl, at) {
        const block = (num, title, color, items, cols = 1) => `
          <div style="background:#fff;border:1.5px solid var(--line);border-radius:22px;padding:18px 22px;box-shadow:var(--shadow);display:flex;flex-direction:column;gap:10px">
            <div style="padding-bottom:9px;border-bottom:1.5px solid var(--line)">
              <div style="font:700 12px var(--mono);color:${color};letter-spacing:1.4px;text-transform:uppercase">${num}</div>
              <div style="font:800 22px var(--sans);color:var(--ink);margin-top:2px">${title}</div>
            </div>
            <div style="display:grid;grid-template-columns:repeat(${cols},1fr);gap:6px" class="interactive">
              ${items.map(([idx, lbl]) => `
                <button onclick="event.stopPropagation();window.Engine.goToScene(${idx},0)"
                        style="display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;text-align:left;border:1px solid transparent;background:var(--subtle);border-radius:10px;padding:${cols > 1 ? '7px 11px' : '7px 13px'};cursor:pointer;font:600 ${cols > 1 ? '13.5px' : '14px'}/1.25 var(--sans);color:var(--ink2);transition:all .16s"
                        onmouseenter="this.style.borderColor='${color}';this.style.color='#0f172a';this.style.background='#fff'"
                        onmouseleave="this.style.borderColor='transparent';this.style.color='#334155';this.style.background='#f8fafc'">
                  <span>${lbl}</span>
                  <span style="color:${color};font-family:var(--mono);font-size:12px;flex:none">${String(idx + 1).padStart(2, '0')} →</span>
                </button>`).join('')}
            </div>
          </div>`;

        kit.box('idxGrid', {
          x: 84, y: 184, w: 1752, h: 750,
          html: `
            <div style="display:grid;grid-template-columns:repeat(2,1fr);grid-template-rows:auto 1fr;gap:18px;height:100%">
              ${block('01 · Contexto', 'Introducción & BPMN', '#0f2942', [
                [2, 'FleetOps — Proyecto General y Nuestro Microservicio'],
                [3, 'Flujo Visual en Producción (Iniciar, Finalizar e Incidente)'],
              ])}
              ${block('02 · Fase 1', 'Análisis', '#0f2942', [
                [5, 'Product Backlog: 6 HUs (100 %), MoSCoW y Estimación'],
                [6, 'Historias de Usuario: Diagrama de Casos de Uso'],
                [7, 'Metodología Ágil Scrum: Jira, Sprints y Reuniones'],
              ])}
              ${block('03 · Fase 2', 'Diseño', '#0f2942', [
                [9, 'Norma ISO/IEC 25010 y DAS (Atributos de Calidad y Patrones)'],
                [10, 'Especificación Técnica: Endpoints REST y Eventos AWS SNS/SQS'],
                [11, 'Estructura JSON de los Eventos Publicados (SNS)'],
                [12, 'Modelo Relacional y Patrones por Tabla (PostgreSQL)'],
                [13, 'Diagrama UML de Componentes, Tecnologías y Librerías'],
                [14, 'Diagrama Físico y Diagrama de Despliegue en Nube'],
                [15, 'Arquetipo Inicial: Clean Architecture en Capas'],
              ])}
              ${block('04 · Fase 3, HUs & Cierre', 'Desarrollo, Historias de Usuario y Conclusiones', '#2563eb', [
                [17, 'GitHub: Ramas y Commits'],
                [18, 'Plantilla PR y Protección'],
                [19, 'PR-Agent + DeepSeek'],
                [20, 'CI en GitHub Actions'],
                [21, 'CD, Docker Hub y EC2'],
                [22, 'AWS EC2 y /health en Vivo'],
                [23, 'Mensajería AWS SNS + SQS'],
                [24, 'README, MIT y SonarCloud'],
                [25, 'HU-01: Iniciar Ruta'],
                [26, 'HU-02: Ruta del Conductor (JWT)'],
                [27, 'HU-03: Finalizar Ruta'],
                [28, 'HU-04: Interrupción (SQS)'],
                [29, 'HU-05: Historial y Detalle'],
                [30, 'Seguridad AWS: Tabla de Hallazgos'],
                [31, 'Evidencia · Fila 1 (HSTS)'],
                [32, 'Evidencia · Fila 2 (cabeceras API)'],
                [33, 'Estado Actual y Conclusiones'],
              ], 2)}
            </div>`,
        });

        kit.show(tl, 'idxGrid', at, { y: 18, dur: 0.5 });
      },
    },
  ],
});
