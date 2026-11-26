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
        const block = (num, title, color, items) => `
          <div style="background:#fff;border:1.5px solid var(--line);border-radius:22px;padding:20px 24px;box-shadow:var(--shadow);display:flex;flex-direction:column;gap:10px">
            <div style="padding-bottom:10px;border-bottom:1.5px solid var(--line)">
              <div style="font:700 12.5px var(--mono);color:${color};letter-spacing:1.4px;text-transform:uppercase">${num}</div>
              <div style="font:800 23px var(--sans);color:var(--ink);margin-top:3px">${title}</div>
            </div>
            <div style="display:flex;flex-direction:column;gap:6px" class="interactive">
              ${items.map(([idx, lbl]) => `
                <button onclick="event.stopPropagation();window.Engine.goToScene(${idx},0)"
                        style="display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;text-align:left;border:1px solid transparent;background:var(--subtle);border-radius:10px;padding:8px 13px;cursor:pointer;font:600 14.5px/1.25 var(--sans);color:var(--ink2);transition:all .16s"
                        onmouseenter="this.style.borderColor='${color}';this.style.color='#0f172a';this.style.background='#fff'"
                        onmouseleave="this.style.borderColor='transparent';this.style.color='#334155';this.style.background='#f8fafc'">
                  <span>${lbl}</span>
                  <span style="color:${color};font-family:var(--mono);font-size:12.5px;flex:none">${String(idx + 1).padStart(2, '0')} →</span>
                </button>`).join('')}
            </div>
          </div>`;

        kit.box('idxGrid', {
          x: 84, y: 184, w: 1752, h: 750,
          html: `
            <div style="display:grid;grid-template-columns:repeat(2,1fr);grid-template-rows:auto 1fr;gap:18px;height:100%">
              ${block('01 · Contexto', 'Introducción & BPMN', '#0f2942', [
                [2, 'Contexto FleetCorp S.A. y Ecosistema FleetOps'],
                [3, 'Flujo Visual en Producción (Iniciar, Finalizar e Incidente)'],
              ])}
              ${block('02 · Fase 1', 'Análisis', '#2563eb', [
                [5, 'Product Backlog: 6 HUs, Priorización MoSCoW y Estimación'],
                [6, 'Metodología Ágil Scrum: Jira, Sprints y Reuniones'],
              ])}
              ${block('03 · Fase 2', 'Diseño', '#059669', [
                [8, 'Norma ISO/IEC 25010 y DAS (Atributos de Calidad y Patrones)'],
                [9, 'Especificación Técnica: Endpoints REST y Eventos AWS SNS/SQS'],
                [10, 'Modelo Relacional y Patrones por Tabla (PostgreSQL)'],
                [11, 'Diagrama UML de Componentes, Tecnologías y Librerías'],
                [12, 'Diagrama Físico y Diagrama de Despliegue en Nube'],
                [13, 'Arquetipo Inicial: Clean Architecture en Capas'],
              ])}
              ${block('04 · Fase 3 & Cierre', 'Desarrollo y Conclusiones', '#7c3aed', [
                [15, 'GitHub: Versiones, Ramas y Convención de Commits'],
                [16, 'Plantilla de PR y Protección de Ramas (main y develop)'],
                [17, 'Revisión Automática de PRs con PR-Agent + DeepSeek'],
                [18, 'Integración Continua (CI) en GitHub Actions'],
                [19, 'Entrega Continua (CD), Docker Hub y Despliegue'],
                [20, 'Servidor AWS EC2 y Endpoint /health en Producción'],
                [21, 'HU-03: Finalizar Ruta y Calcular la Distancia'],
                [22, 'Mensajería con AWS SNS + SQS'],
                [23, 'README, Licencia MIT y SonarCloud Quality Gate'],
                [24, 'Estado Actual, Próximos Pasos y Conclusiones'],
              ])}
            </div>`,
        });

        kit.show(tl, 'idxGrid', at, { y: 18, dur: 0.5 });
      },
    },
  ],
});
