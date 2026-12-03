/* =========================================================================
   Escena · Seguridad en AWS · Hallazgos con OWASP ZAP (tabla del curso)
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's16c_seguridad',
  num: '',
  phase: 'Fase 3 · Seguridad',
  kicker: 'Fase 3 · Desarrollo · Pruebas de Seguridad en AWS',
  title: 'Tabla de Hallazgos de Seguridad en AWS',
  sub: 'Revisamos el servidor de producción, encontramos un punto débil, lo corregimos y volvimos a revisar.',
  pos: { x: 12000, y: 6200 },
  beats: [
    /* ── Beat 1: Tabla de hallazgos del curso ── */
    {
      caption: '<b>Prueba de seguridad en AWS:</b> revisamos nuestro servidor con <b>OWASP ZAP</b> en modo pasivo (solo observa, no ataca) y llenamos la tabla de hallazgos del curso.',
      run(kit, tl, at) {
        const th = 'background:#0f2942;color:#fff;font:700 14.5px/1.3 var(--sans);text-align:left;padding:14px 14px;vertical-align:bottom';
        const td = 'padding:18px 14px;vertical-align:top;border-top:1px solid var(--line);font:500 16.5px/1.45 var(--sans);color:var(--ink2)';
        const pill = (bg, c, t) => `<span style="display:inline-block;font:700 14.5px var(--sans);border-radius:999px;padding:4px 13px;background:${bg};color:${c}">${t}</span>`;
        const code = (t) => `<code style="font:600 13.5px var(--mono);background:var(--subtle);border:1px solid var(--line);border-radius:5px;padding:1px 5px">${t}</code>`;

        kit.box('segTabla', {
          x: 84, y: 184, w: 1752, h: 500, cls: 'card',
          style: 'padding:20px 24px;display:flex;flex-direction:column;gap:14px',
          html: `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:16px">
              <span style="font:800 21px var(--sans);color:var(--ink);display:flex;align-items:center;gap:9px">${window.I('shield-check')} Tabla de hallazgos · Telemetría y Rutas</span>
              <span style="font:600 13px var(--mono);color:var(--muted)">fleetops-telemetria.duckdns.org · EC2 us-east-2</span>
            </div>
            <div style="border:1px solid var(--line2);border-radius:12px;overflow:hidden">
              <table style="width:100%;border-collapse:collapse;table-layout:fixed">
                <colgroup>
                  <col style="width:4%"><col style="width:15%"><col style="width:9%"><col style="width:8%"><col style="width:7.5%">
                  <col style="width:15%"><col style="width:14.5%"><col style="width:9%"><col style="width:18%">
                </colgroup>
                <tr>
                  <th style="${th}">ID</th><th style="${th}">Hallazgo</th><th style="${th}">Microservicio</th>
                  <th style="${th}">Detectado por</th><th style="${th}">Severidad</th><th style="${th}">¿Reproducido?</th>
                  <th style="${th}">Corrección aplicada</th><th style="${th}">Estado</th><th style="${th}">Segunda ejecución</th>
                </tr>
                <tr>
                  <td style="${td};font:800 24px var(--sans);color:var(--navy);text-align:center">1</td>
                  <td style="${td}">Al servidor le faltaba la cabecera <b>HSTS</b>, que obliga al navegador a usar siempre <b>HTTPS</b>. ${code('ZAP 10035')}</td>
                  <td style="${td}">Telemetría y Rutas</td>
                  <td style="${td}">${pill('#eff6ff', '#1d4ed8', 'ZAP')}</td>
                  <td style="${td}">${pill('#fef9c3', '#854d0e', 'Baja')}</td>
                  <td style="${td}"><b>Sí.</b> La respuesta del servidor llegaba sin la cabecera (captura de <i>antes</i> y reporte de ZAP).</td>
                  <td style="${td}">Una línea en Nginx.<br>${code('df7c506')} · PR #40</td>
                  <td style="${td}">${pill('#dcfce7', '#166534', 'Corregido')}</td>
                  <td style="${td}">ZAP marca la regla <b>10035 en PASS</b>. Las advertencias bajaron de <b>4 a 3</b>.</td>
                </tr>
                <tr>
                  <td style="${td};font:800 24px var(--sans);color:var(--navy);text-align:center">2</td>
                  <td style="${td}">A la API le faltaban las cabeceras <b>X-Content-Type-Options</b> y <b>Cross-Origin-Resource-Policy</b>. ${code('ZAP 10021')} ${code('ZAP 90004')}</td>
                  <td style="${td}">Telemetría y Rutas</td>
                  <td style="${td}">${pill('#eff6ff', '#1d4ed8', 'ZAP')}</td>
                  <td style="${td}">${pill('#fef9c3', '#854d0e', 'Baja')}</td>
                  <td style="${td}"><b>Sí.</b> ZAP las reportó en /health y /openapi.json (reporte de <i>antes</i>).</td>
                  <td style="${td}">Middleware de la API.<br>${code('aca39c0')} · PR #42<br>${code('9cf12d4')} · PR #43</td>
                  <td style="${td}">${pill('#dcfce7', '#166534', 'Corregido')}</td>
                  <td style="${td}">Las reglas <b>10021 y 90004</b> ya no aparecen. Las alertas bajas bajaron de <b>3 a 1</b>.</td>
                </tr>
              </table>
            </div>
            <div style="margin-top:auto;font:500 15px/1.4 var(--sans);color:var(--muted)">
              Fila 1: servidor de producción en la EC2. Fila 2: API corriendo en Docker (entorno local). Sin pruebas de saturación (DoS), como pide la política de AWS; SNS y SQS quedan fuera.
            </div>`,
        });

        kit.show(tl, 'segTabla', at, { y: 18, dur: 0.5 });
      },
    },
    /* ── Beat 2: Resumen en 3 pasos ── */
    {
      caption: '<b>En resumen:</b> revisamos, corregimos y volvimos a revisar. En las dos diapositivas siguientes está la evidencia de cada fila.',
      run(kit, tl, at) {
        const paso = (n, ico, color, t, d) => `
          <div style="flex:1;display:flex;align-items:center;gap:14px;background:#fff;border:1.5px solid var(--line);border-radius:16px;padding:14px 18px">
            <span style="flex:none;width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:${color}1a;color:${color}">${window.I(ico)}</span>
            <span style="min-width:0"><span style="font:700 12px var(--mono);color:${color}">PASO ${n}</span><br>
              <b style="font:800 19px var(--sans);color:var(--ink)">${t}</b>
              <span style="font:500 16px var(--sans);color:var(--muted)"> · ${d}</span></span>
          </div>`;
        kit.box('segPasos', {
          x: 84, y: 712, w: 1752, h: 116,
          style: 'display:flex;gap:16px;align-items:stretch',
          html: paso(1, 'search', '#2563eb', 'Revisar', 'escaneo pasivo del servidor')
              + paso(2, 'wrench', '#d97706', 'Corregir', 'cambio con su commit y PR')
              + paso(3, 'circle-check', '#059669', 'Volver a revisar', 'la segunda ejecución lo confirma'),
        });

        kit.show(tl, 'segPasos', at, { y: 14 });
      },
    },
  ],
});
