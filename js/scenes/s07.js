/* =========================================================================
   Escena 07 · Norma ISO/IEC 25010 & DAS (Atributos de Calidad y Patrones)
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's07',
  num: '07',
  phase: 'Fase 2 · Diseño',
  kicker: 'Fase 2 · Diseño · ISO/IEC 25010 & DAS',
  title: 'Norma ISO 25010 y Matriz de Atributos vs. Patrones',
  sub: 'Cómo cada atributo de calidad del DAS se materializa en patrones de diseño y arquitectura.',
  pos: { x: 2400, y: 3100 },
  beats: [
    {
      caption: '',
      run(kit, tl, at) {
        kit.box('isoCard', {
          x: 84, y: 185, w: 480, h: 715, cls: 'card',
          style: 'padding:26px 28px;display:flex;flex-direction:column;justify-content:space-between;gap:16px',
          html: `
            <div style="display:flex;align-items:center;gap:12px">
              <span style="color:var(--navy);display:grid;place-items:center;flex:none">${window.I('shield-check')}</span>
              <div>
                <div style="font:800 20px var(--sans);color:var(--ink)">Norma ISO/IEC 25010</div>
                <div style="font:600 13px var(--mono);color:var(--muted)">Modelo de Calidad de Producto</div>
              </div>
            </div>

            <div style="font:500 16px/1.5 var(--sans);color:var(--ink2)">
              Define las características medibles de calidad del software y guía qué <b>patrones de diseño</b> aplicamos en el DAS.
            </div>

            <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:18px 20px">
              <div style="font:700 13.5px var(--mono);color:var(--navy)">OBSERVABLES (CÓDIGO Y DOMINIO)</div>
              <div style="font:500 16px/1.48 var(--sans);color:var(--ink2);margin-top:8px">
                Funcionalidad, Fiabilidad, Seguridad, Mantenibilidad y Flexibilidad implementados en código, BD y pruebas.
              </div>
            </div>

            <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:18px 20px">
              <div style="font:700 13.5px var(--mono);color:var(--navy)">NO OBSERVABLES (INFRAESTRUCTURA)</div>
              <div style="font:500 16px/1.48 var(--sans);color:var(--ink2);margin-top:8px">
                Desempeño, Recuperación, Resistencia, Modularidad y Escalabilidad respaldados en Docker, AWS y CI/CD.
              </div>
            </div>

            <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:16px 20px">
              <div style="font:700 13px var(--mono);color:var(--navy)">TRAZABILIDAD EN TELEMETRÍA</div>
              <div style="font:500 15.5px/1.45 var(--sans);color:var(--ink2);margin-top:6px">
                Cada atributo se enlaza a un patrón verificable: <b>Outbox/Inbox</b>, <b>Circuit Breaker</b>, <b>Strategy</b>, <b>Aggregate Root</b> y <b>Clean Architecture</b>.
              </div>
            </div>`,
        });

        kit.box('dasTbl', {
          x: 594, y: 185, w: 1242, h: 715, cls: 'card',
          style: 'padding:22px 26px;display:flex;flex-direction:column;gap:14px',
          html: `
            <div style="display:flex;align-items:center;justify-content:space-between">
              <div style="font:800 18.5px var(--sans);color:var(--ink)">DAS · Atributos de Calidad y Patrones de Diseño</div>
              <div class="seg-tabs interactive" id="s07-tabs">
                <button class="seg-tab active" data-t="obs">Observables (Código y BD)</button>
                <button class="seg-tab" data-t="nobs">No Observables (Infraestructura)</button>
              </div>
            </div>
            <div style="flex:1;display:flex;flex-direction:column">
              <table class="clean-tbl" style="font-size:16px;height:100%">
                <thead>
                  <tr>
                    <th style="width:21%">Atributo ISO</th>
                    <th style="width:32%">Patrón de Diseño / Arquitectura</th>
                    <th>Aplicación en Telemetría</th>
                  </tr>
                </thead>
                <tbody id="s07-tbody"></tbody>
              </table>
            </div>`,
        });

        const DATA = {
          obs: [
            ['Integridad de datos', 'Aggregate Root + Máquina de Estados', 'Tabla routes como raíz con estados finitos (IN_PROGRESS, COMPLETED, INTERRUPTED) y llaves lógicas.'],
            ['Fiabilidad · Entrega', 'Transactional Outbox + Message Relay', 'Resuelve Dual-Write guardando outbox_events en la misma transacción ACID con reintentos hacia SNS.'],
            ['Fiabilidad · Idempotencia', 'Transactional Inbox + Tolerant Reader', 'processed_events usa event_id como PK para descartar duplicados at-least-once y envía fallos a DLQ.'],
            ['Fiabilidad · Tolerancia', 'Circuit Breaker + Unit of Work', 'Protege llamadas REST a Asignaciones (2 s / 5 fallos) y asegura atomicidad con Repository + UoW.'],
            ['Seguridad · Auditoría', 'Event Ledger (Append-Only) + JWT', 'Tabla events inmutable (INCOMING/OUTGOING) + aislamiento de rutas por conductor vía JWT.'],
            ['Mantenibilidad', 'Clean Architecture + DI + Tracing', 'Dominio desacoplado, inyección de dependencias y logs estructurados con correlation_id (jsonb).'],
            ['Flexibilidad', 'Patrón Strategy + DTOs Pydantic', 'Cálculo Haversine intercambiable por GPS real y contratos estrictos sin afectar otros servicios.'],
          ],
          nobs: [
            ['Desempeño', 'Índices Compuestos + Paginación', 'Índices (estado, hora_inicio) < 1 s y (asignacion_id, estado) + conductor_id < 200 ms.'],
            ['Recuperación', 'Volumen BD + AWS SQS Durable', 'Volumen persistente de PostgreSQL en Docker y persistencia de colas SQS + Dead Letter Queue.'],
            ['Resistencia', 'Rate Limiting + Tope size=100', 'Protección contra ráfagas en API Gateway y paginación acotada en consultas.'],
            ['Modularidad', 'Arquitectura Multicapa + Puertos', 'Capas presentation / application / domain / infrastructure / core con contratos claros.'],
            ['Adaptabilidad', 'Database-per-Service + Docker', 'Base PostgreSQL exclusiva sin FKs externas e imagen multi-stage idéntica en local y EC2.'],
            ['Escalabilidad', 'Stateless + Health Check (< 150 ms)', 'Servicio sin estado listo para réplicas horizontales y consumo paralelo desde q.telemetria.'],
            ['Calidad continua', 'CI/CD + SonarCloud + PR-Agent', 'Ruff, Mypy, Pytest (≥ 80%), Quality Gate bloqueante y revisión de PRs con DeepSeek.'],
          ],
        };

        const render = (k) => {
          kit.$('dasTbl').querySelector('#s07-tbody').innerHTML = DATA[k].map(([a, p, d]) => `
            <tr>
              <td style="padding:13px 14px;font-weight:700;color:var(--ink)">${a}</td>
              <td style="padding:13px 14px"><code style="font-size:14px">${p}</code></td>
              <td style="padding:13px 14px;line-height:1.38">${d}</td>
            </tr>`).join('');
        };

        kit.show(tl, ['isoCard', 'dasTbl'], at, { stagger: 0.14 });
        tl.call(() => {
          render('obs');
          const tabs = kit.$('dasTbl').querySelectorAll('.seg-tab');
          tabs.forEach((b) => {
            if (b.dataset.bound) return;
            b.dataset.bound = '1';
            b.addEventListener('click', (e) => {
              e.stopPropagation();
              tabs.forEach((x) => x.classList.remove('active'));
              b.classList.add('active');
              render(b.dataset.t);
            });
          });
        }, null, at + '+=0.15');
      },
    },
    {
      caption: '',
      run(kit, tl, at) {
        tl.call(() => kit.$('dasTbl').querySelector('[data-t="nobs"]')?.click(), null, at + '+=0.05');
        kit.pulse(tl, 'dasTbl', at + '+=0.15', '#059669');
      },
    },
  ],
});
