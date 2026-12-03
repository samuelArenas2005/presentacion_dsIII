/* =========================================================================
   Escenas · Evidencia de seguridad por fila de la tabla (ID 1 y ID 2)
   Alcance, resultado, corrección y capturas de antes/después.
   ========================================================================= */
window.SCENES = window.SCENES || [];
(function () {
  const FILA_1 = {
    id: 's16d_ev_fila1',
    titulo: 'Evidencia · Fila 1: Cabecera HSTS en el Nginx de la EC2',
    sub: 'OWASP ZAP (modo pasivo) sobre fleetops-telemetria.duckdns.org · Responsable: Ana Sofía',
    pos: { x: 24000, y: 7750 },
    metodoTitulo: 'Alcance de la revisión',
    metodo: ['OWASP ZAP Baseline · Nginx en EC2'],
    metodoNota: 'El informe del equipo registra la alerta de HSTS en las respuestas HTTPS revisadas.',
    antesRegla: 'WARN-NEW: Strict-Transport-Security Header Not Set [10035]',
    antesConteo: '<b>4</b> advertencias · 0 fallas',
    despuesRegla: 'PASS: Strict-Transport-Security Header [10035]',
    despuesConteo: '<b>3</b> advertencias · 0 fallas',
    correccionTitulo: 'Corrección en Nginx (EC2) · commit <code>df7c506</code> · PR #40',
    correccion: [
      '<span style="color:#94a3b8"># /etc/nginx/conf.d/security-headers.conf   (en el repo: deploy/nginx/security-headers.conf)</span>',
      'add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;',
      '',
      'sudo nginx -t &amp;&amp; sudo systemctl reload nginx   <span style="color:#94a3b8"># valida y recarga sin cortar el servicio</span>',
    ],
    antesTitulo: 'Antes: la respuesta no trae HSTS',
    antesImg: 'seguridad_hsts_antes.png',
    antesNota: '01:31 GMT · ninguna línea <code>Strict-Transport-Security</code>',
    despuesTitulo: 'Después: la respuesta ya trae HSTS',
    despuesImg: 'seguridad_hsts_despues.png',
    despuesNota: '01:38 GMT · última línea: <mark style="background:#fef08a;padding:1px 5px;border-radius:4px;font-family:var(--mono)">Strict-Transport-Security: max-age=31536000; includeSubDomains</mark>',
  };

  const FILA_2 = {
    id: 's16e_ev_fila2',
    titulo: 'Evidencia · Fila 2: Cabeceras de seguridad en la API',
    sub: 'OWASP ZAP (escaneo de API con openapi.json) en entorno local con Docker · Responsable: Sara',
    pos: { x: 21600, y: 7750 },
    metodoTitulo: 'Alcance de la revisión',
    metodo: ['OWASP ZAP · OpenAPI del microservicio en Docker local'],
    metodoNota: 'Esta evidencia corresponde al entorno local, no a la EC2. Se compararon las alertas de cabeceras antes y después del cambio.',
    antesRegla: 'WARN: X-Content-Type-Options [10021]<br>WARN: Cross-Origin-Resource-Policy [90004]',
    antesConteo: '<b>3</b> alertas bajas · 0 fallas',
    despuesRegla: 'Las reglas 10021 y 90004 ya no aparecen en el reporte',
    despuesConteo: '<b>1</b> alerta baja · 0 fallas',
    correccionTitulo: 'Corrección en el middleware de la API · commits <code>aca39c0</code> y <code>9cf12d4</code> · PR #42 y #43',
    correccion: [
      '<span style="color:#94a3b8"># app/presentation/middleware.py  (se agrega a todas las respuestas)</span>',
      'response.headers["X-Content-Type-Options"] = "nosniff"',
      'response.headers["Cross-Origin-Resource-Policy"] = "same-origin"',
    ],
    antesTitulo: 'Antes: ZAP reporta las cabeceras faltantes',
    antesImg: 'seguridad_fila2_antes.png',
    antesNota: 'Faltan <code>X-Content-Type-Options</code> y <code>Cross-Origin-Resource-Policy</code> en /health y /openapi.json',
    despuesTitulo: 'Después: reporte de ZAP actualizado',
    despuesImg: 'seguridad_fila2_despues.png',
    despuesBg: '#ffffff',
    despuesNota: 'Alertas bajas de 3 a 1. La que queda es un error 5xx en rutas de prueba, que no hace parte de este hallazgo.',
  };

  const badge = (n) => `<span style="flex:none;width:30px;height:30px;border-radius:50%;background:#0f2942;color:#fff;display:grid;place-items:center;font:800 15px var(--sans)">${n}</span>`;
  const head = (n, t) => `<div style="display:flex;align-items:center;gap:12px;font:800 18px var(--sans);color:var(--ink)">${badge(n)}<span>${t}</span></div>`;
  const dark = (lines, fs) => `<div style="background:#0f172a;color:#e2e8f0;border-radius:12px;padding:14px 18px;font:500 ${fs}px/1.55 var(--mono);white-space:pre;overflow:hidden">${lines.join('\n')}</div>`;
  const card = 'padding:18px 22px;display:flex;flex-direction:column;gap:12px';
  const foto = (file, titulo, bg) => `
    <div class="interactive" onclick="event.stopPropagation();window.openLightbox('assets/evidencias/${file}','${titulo}','')"
         style="flex:1;min-height:0;background:${bg || '#1e2433'};border:1px solid var(--line);border-radius:12px;overflow:hidden;display:grid;place-items:center;cursor:zoom-in">
      <img src="assets/evidencias/${file}" alt="${titulo}" draggable="false" style="width:100%;height:100%;object-fit:contain"
           onerror="this.replaceWith(Object.assign(document.createElement('div'),{style:'color:#94a3b8;font:600 14px var(--mono);padding:20px;text-align:center',textContent:'Captura pendiente · assets/evidencias/${file}'}))">
    </div>`;

  function escena(D) {
    const p = D.id;
    return {
      id: D.id,
      num: '',
      phase: 'Pruebas de seguridad',
      kicker: 'Fase 3 · Pruebas de Seguridad en AWS · Evidencia',
      title: D.titulo,
      sub: D.sub,
      pos: D.pos,
      beats: [
        {
          caption: '<b>Cómo lo encontramos y cómo lo corregimos:</b> el alcance, lo que reportó la herramienta antes y después, y el cambio aplicado.',
          run(kit, tl, at) {
            kit.box(p + '_1', {
              x: 84, y: 184, w: 960, h: 214, cls: 'card', style: card,
              html: head(1, D.metodoTitulo) + dark(D.metodo, 14.5)
                + `<div style="font:500 14.5px/1.4 var(--sans);color:var(--muted)">${D.metodoNota}</div>`,
            });
            const caja = (bg, bd, c, lbl, regla, conteo) => `
              <div style="flex:1;background:${bg};border:1.5px solid ${bd};border-radius:12px;padding:12px 16px;display:flex;flex-direction:column;gap:8px">
                <span style="font:800 13px var(--sans);letter-spacing:1px;color:${c}">${lbl}</span>
                <span style="font:500 14px/1.45 var(--mono);color:var(--ink)">${regla}</span>
                <span style="margin-top:auto;font:500 15px var(--sans);color:var(--ink2)">${conteo}</span>
              </div>`;
            kit.box(p + '_2', {
              x: 1068, y: 184, w: 768, h: 214, cls: 'card', style: card,
              html: head(2, 'Resultado de la herramienta')
                + `<div style="display:flex;gap:14px;flex:1;min-height:0">
                     ${caja('#fef2f2', '#fecaca', '#b91c1c', 'ANTES', D.antesRegla, D.antesConteo)}
                     ${caja('#f0fdf4', '#bbf7d0', '#15803d', 'DESPUÉS', D.despuesRegla, D.despuesConteo)}
                   </div>`,
            });
            kit.box(p + '_3', {
              x: 84, y: 416, w: 1752, h: 204, cls: 'card', style: card,
              html: head(3, D.correccionTitulo) + dark(D.correccion, 14.5),
            });
            kit.show(tl, [p + '_1', p + '_2', p + '_3'], at, { stagger: 0.15 });
          },
        },
        {
          caption: '<b>Antes y después:</b> hacé clic en las capturas para comparar la evidencia.',
          run(kit, tl, at) {
            const ev = (n, t, file, nota, bg) => head(n, t) + foto(file, t, bg)
              + `<div style="font:500 13.5px/1.4 var(--sans);color:var(--muted)">${nota}</div>`;
            kit.box(p + '_4', {
              x: 84, y: 638, w: 864, h: 278, cls: 'card', style: card,
              html: ev(4, D.antesTitulo, D.antesImg, D.antesNota),
            });
            kit.box(p + '_5', {
              x: 972, y: 638, w: 864, h: 278, cls: 'card', style: card,
              html: ev(5, D.despuesTitulo, D.despuesImg, D.despuesNota, D.despuesBg),
            });
            kit.show(tl, [p + '_4', p + '_5'], at, { stagger: 0.2 });
          },
        },
      ],
    };
  }

  window.SCENES.push(escena(FILA_1));
  window.SCENES.push(escena(FILA_2));
})();
