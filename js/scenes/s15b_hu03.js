/* =========================================================================
   Escena · HU-03 · Finalizar Ruta y Calcular la Distancia (POST /route)
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's15b_hu03',
  num: '',
  phase: 'Fase 3 · Historias de Usuario',
  kicker: 'Fase 3 · Desarrollo · Historia de Usuario HU-03',
  title: 'HU-03 · Finalizar Ruta y Calcular la Distancia',
  sub: 'El conductor termina su viaje y el sistema calcula los kilómetros recorridos.',
  pos: { x: 4800, y: 6200 },
  beats: [
    {
      caption: '<b>Finalizar ruta:</b> el conductor termina el viaje, calculamos los kilómetros con <b>Haversine</b> y cerramos la ruta.',
      run(kit, tl, at) {
        kit.group('hu3Grp', {
          x: 84, y: 185, w: 1752, h: 178,
          icon: 'route', label: 'Paso a paso de POST /route', small: 'HU-03',
          color: '#a7f3d0', bg: 'rgba(236,253,245,0.45)',
        });

        const Y = 226, H = 110, W = 258, G = 34, X0 = 108;
        const steps = [
          ['h1', { icon: 'send', iconColor: '#2563eb', iconBg: '#eff6ff', title: '1. Fin del viaje', sub: 'El conductor envía su asignación' }],
          ['h2', { icon: 'search', iconColor: '#d97706', iconBg: '#fffbeb', title: '2. Revisar ruta', sub: '¿Existe y sigue en curso?' }],
          ['h3', { icon: 'map-pin', iconColor: '#7c3aed', iconBg: '#f5f3ff', title: '3. Punto de llegada', sub: 'Enviado o simulado' }],
          ['h4', { icon: 'ruler', iconColor: '#0f2942', iconBg: '#f1f5f9', title: '4. Calcular km', sub: 'Fórmula de Haversine' }],
          ['h5', { icon: 'database', iconColor: '#059669', iconBg: '#ecfdf5', title: '5. Guardar', sub: 'Ruta FINALIZADA + evento' }],
          ['h6', { icon: 'circle-check', iconColor: '#059669', iconBg: '#ecfdf5', title: '6. 200 OK', sub: 'Resumen del viaje' }],
        ];
        steps.forEach(([id, o], i) => kit.node(id, { x: X0 + i * (W + G), y: Y, w: W, h: H, compact: true, ...o }));
        for (let i = 1; i < steps.length; i++) {
          kit.link('hl' + i, 'h' + i, 'h' + (i + 1), { fs: 'r50', ts: 'l50' });
        }

        kit.code('hu3Req', {
          x: 84, y: 392, w: 860, h: 508,
          title: 'POST /route · fleetops-telemetria.duckdns.org',
          fs: 15,
          typed: true,
          lines: [
            '<span class="tk-c"># Lo que envía el conductor</span>',
            '{ <span class="tk-f">"asignacion_id"</span>: <span class="tk-s">"asig-8472"</span> }',
            '',
            '<span class="tk-c"># Lo que responde el sistema (200 OK)</span>',
            '{',
            '  <span class="tk-f">"estado"</span>: <span class="tk-s">"FINALIZADA"</span>,',
            '  <span class="tk-f">"hora_inicio"</span>: <span class="tk-s">"08:00"</span>,',
            '  <span class="tk-f">"hora_fin"</span>: <span class="tk-s">"10:30"</span>,',
            '  <span class="tk-f">"distancia_recorrida_km"</span>: <span class="tk-n">18.45</span>,',
            '  <span class="tk-f">"origen"</span>: { <span class="tk-f">"latitud"</span>: <span class="tk-n">3.4516</span>, <span class="tk-f">"longitud"</span>: <span class="tk-n">-76.532</span> },',
            '  <span class="tk-f">"destino"</span>: { <span class="tk-f">"latitud"</span>: <span class="tk-n">3.6175</span>, <span class="tk-f">"longitud"</span>: <span class="tk-n">-76.532</span> }',
            '}',
            '',
            '<span class="tk-c"># Errores: 404 no existe · 409 ya finalizada · 503 BD caída</span>',
          ],
        });

        kit.box('hu3Rules', {
          x: 976, y: 392, w: 860, h: 268, cls: 'card',
          style: 'padding:20px 24px;display:flex;flex-direction:column;gap:12px',
          html: `
            <div style="display:flex;align-items:center;gap:10px;font:800 18.5px var(--sans);color:var(--ink)">
              ${window.I('list-checks')} Reglas de la HU-03
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;flex:1">
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:12px 15px">
                <div style="font:700 13px var(--mono);color:var(--accent)">HAVERSINE</div>
                <div style="font:500 15px/1.4 var(--sans);color:var(--ink2);margin-top:4px">Distancia sobre la curva de la Tierra.</div>
              </div>
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:12px 15px">
                <div style="font:700 13px var(--mono);color:var(--violet)">SIN GPS</div>
                <div style="font:500 15px/1.4 var(--sans);color:var(--ink2);margin-top:4px">Llegada simulada entre 5 y 25 km.</div>
              </div>
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:12px 15px">
                <div style="font:700 13px var(--mono);color:var(--orange-d)">VIAJE CORTO</div>
                <div style="font:500 15px/1.4 var(--sans);color:var(--ink2);margin-top:4px">Menos de 1 minuto = 0.50 km.</div>
              </div>
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:12px 15px">
                <div style="font:700 13px var(--mono);color:var(--green)">UN SOLO CIERRE</div>
                <div style="font:500 15px/1.4 var(--sans);color:var(--ink2);margin-top:4px">Dos órdenes a la vez: solo una gana.</div>
              </div>
            </div>`,
        });

        kit.show(tl, ['hu3Grp', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'hl1', 'hl2', 'hl3', 'hl4', 'hl5'], at, { stagger: 0.05 });
        kit.packet(tl, 'hl1', { at: at + '+=0.35', label: 'POST /route', color: '#2563eb' });
        kit.packet(tl, 'hl2', { at: at + '+=0.75', label: 'EN_CURSO ✓', color: '#d97706' });
        kit.packet(tl, 'hl3', { at: at + '+=1.15', label: 'llegada', icon: 'map-pin', color: '#7c3aed' });
        kit.packet(tl, 'hl4', { at: at + '+=1.55', label: '18.45 km', color: '#0f2942' });
        kit.packet(tl, 'hl5', { at: at + '+=1.95', label: 'guardado', icon: 'database', color: '#059669' });
        kit.state(tl, 'h6', 'ok', at + '+=2.5');
        kit.show(tl, ['hu3Req', 'hu3Rules'], at + '+=0.6', { stagger: 0.12 });
        kit.lines(tl, 'hu3Req', at + '+=0.8', { stagger: 0.05 });
      },
    },
    {
      caption: '<b>Aviso a los demás:</b> publicamos <code>route_completed_event</code> en AWS SNS para que Vehículos sume los km y Asignaciones cierre la asignación.',
      run(kit, tl, at) {
        kit.code('hu3Evt', {
          x: 976, y: 684, w: 560, h: 216,
          title: 'Evento · route_completed_event',
          fs: 14,
          typed: true,
          lines: [
            '{ <span class="tk-f">"tipo_evento"</span>: <span class="tk-s">"route_completed_event"</span>,',
            '  <span class="tk-f">"payload"</span>: {',
            '    <span class="tk-f">"vehiculo_id"</span>: <span class="tk-s">"veh-501"</span>,',
            '    <span class="tk-f">"estado"</span>: <span class="tk-s">"FINALIZADA"</span>,',
            '    <span class="tk-f">"distancia_recorrida_km"</span>: <span class="tk-n">18.45</span> } }',
          ],
        });

        kit.box('hu3Qa', {
          x: 1560, y: 684, w: 276, h: 216, cls: 'card',
          style: 'padding:16px 18px;display:flex;flex-direction:column;justify-content:space-between',
          html: `
            <div style="font:700 12.5px var(--mono);color:var(--muted);text-transform:uppercase;letter-spacing:.8px">Pruebas</div>
            <div>
              <div style="font:800 34px/1 var(--sans);color:var(--green)">188</div>
              <div style="font:600 13px var(--sans);color:var(--ink2)">pruebas en verde</div>
            </div>
            <div>
              <div style="font:800 34px/1 var(--sans);color:var(--accent)">93 %</div>
              <div style="font:600 13px var(--sans);color:var(--ink2)">de cobertura</div>
            </div>
            <a class="action-btn interactive" style="padding:8px 12px;font-size:13px;justify-content:center" href="https://fleetops-telemetria.duckdns.org/docs" target="_blank" rel="noopener">${window.I('external-link')} Swagger</a>`,
        });

        kit.show(tl, ['hu3Evt', 'hu3Qa'], at, { stagger: 0.12 });
        kit.lines(tl, 'hu3Evt', at + '+=0.15', { stagger: 0.06 });
        kit.pulse(tl, 'h5', at + '+=0.3', '#059669');
      },
    },
  ],
});
