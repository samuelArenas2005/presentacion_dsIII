/* =========================================================================
   Escena · Security Groups en AWS EC2 (Puertos, Reglas Stateful y Monitoreo)
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's15a_sg',
  num: '',
  phase: 'Infraestructura y mensajería',
  kicker: 'Fase 3 · Desarrollo · Seguridad de Red en AWS',
  title: 'Security Groups en AWS EC2',
  sub: 'Firewalls virtuales stateful que controlan el tráfico entrante y saliente de la instancia y sus puertos.',
  pos: { x: 14400, y: 6200 },
  beats: [
    /* ── Beat 1: Flujo de red + ¿Qué son? + Puertos ── */
    {
      caption: '<b>Firewall virtual stateful:</b> solo se definen reglas de permiso (<i>Allow</i>) por puerto, protocolo y origen/destino; la respuesta de una entrada permitida sale automáticamente.',
      run(kit, tl, at) {
        kit.group('sgGrp', {
          x: 84, y: 185, w: 1752, h: 192,
          icon: 'shield-check', label: 'AWS Security Group · Control de Tráfico EC2', small: 'Stateful · Solo reglas Allow',
          color: '#93c5fd', bg: 'rgba(239,246,255,0.45)',
        });

        kit.node('sg_gw', {
          x: 112, y: 230, w: 300, h: 122, compact: true,
          icon: 'network', iconColor: '#2563eb', iconBg: '#eff6ff',
          title: 'API Gateway & Monitoreo', sub: 'Tráfico entrante autorizado',
        });

        kit.node('sg_fw', {
          x: 500, y: 224, w: 340, h: 134, cls: 'ctr-3d',
          icon: 'shield-check', iconColor: '#059669', iconBg: '#ecfdf5',
          title: 'Security Group (EC2)', sub: 'Solo Allow · Stateful (entrada → salida auto)',
        });

        kit.node('sg_p8000', {
          x: 930, y: 230, w: 274, h: 122, compact: true,
          logos: ['docker'],
          title: 'Puerto 8000', sub: 'Contenedor Docker · API Gateway',
        });

        kit.node('sg_p19100', {
          x: 1236, y: 230, w: 274, h: 122, compact: true,
          icon: 'container', iconColor: '#7c3aed', iconBg: '#f5f3ff',
          title: 'cAdvisor · 19100', sub: 'Recursos por contenedor Docker',
        });

        kit.node('sg_p18080', {
          x: 1542, y: 230, w: 270, h: 122, compact: true,
          icon: 'cpu', iconColor: '#d97706', iconBg: '#fffbeb',
          title: 'Node Exporter · 18080', sub: 'CPU, RAM, swap, red, disco, uptime',
        });

        kit.link('sgl0', 'sg_gw', 'sg_fw', { fs: 'r50', ts: 'l50', label: 'Inbound' });
        kit.link('sgl1', 'sg_fw', 'sg_p8000', { fs: 'r35', ts: 'l50', label: ':8000' });
        kit.link('sgl2', 'sg_fw', 'sg_p19100', { fs: 'b75', ts: 'b50', orth: true, mid: 368, label: ':19100', ly: -12 });
        kit.link('sgl3', 'sg_fw', 'sg_p18080', { fs: 'b85', ts: 'b50', orth: true, mid: 382, dashed: true, label: ':18080', ly: 10 });

        /* Panel izquierdo: Concepto + Reglas + Puertos */
        kit.box('sgConcept', {
          x: 84, y: 404, w: 860, h: 492, cls: 'card',
          style: 'padding:20px 24px;display:flex;flex-direction:column;gap:14px',
          html: `
            <div style="display:flex;align-items:center;justify-content:space-between">
              <div style="display:flex;align-items:center;gap:10px;font:800 17.5px var(--sans);color:var(--ink)">
                ${window.I('shield')} ¿Qué son los Security Groups en AWS?
              </div>
              <span class="mono" style="font-size:12px;font-weight:700;color:var(--green);background:#ecfdf5;padding:4px 10px;border-radius:999px">STATEFUL</span>
            </div>

            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:12px 14px">
                <div style="font:700 12px var(--mono);color:#2563eb">FIREWALL VIRTUAL</div>
                <div style="font:500 13.5px/1.4 var(--sans);color:var(--ink2);margin-top:4px">Controla tráfico entrante y saliente a nivel de instancia EC2.</div>
              </div>
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:12px 14px">
                <div style="font:700 12px var(--mono);color:#059669">SOLO ALLOW</div>
                <div style="font:500 13.5px/1.4 var(--sans);color:var(--ink2);margin-top:4px">Se define puerto, protocolo y origen/destino. Sin reglas de denegación.</div>
              </div>
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:12px 14px">
                <div style="font:700 12px var(--mono);color:#7c3aed">RESPUESTA AUTO</div>
                <div style="font:500 13.5px/1.4 var(--sans);color:var(--ink2);margin-top:4px">Si entra una petición permitida, su respuesta sale sin regla extra.</div>
              </div>
            </div>

            <div style="font:800 16px var(--sans);color:var(--ink);display:flex;align-items:center;gap:8px;margin-top:2px">
              ${window.I('server')} Puertos habilitados en nuestra instancia EC2
            </div>

            <div style="display:flex;flex-direction:column;gap:9px;flex:1">
              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:11px 15px;display:flex;align-items:center;justify-content:space-between;gap:12px">
                <div>
                  <div style="font:700 14.5px var(--sans);color:var(--ink)">Contenedor Docker · FastAPI</div>
                  <div style="font:500 13.5px var(--sans);color:var(--muted)">Servicio principal consumido por el <b>API Gateway</b>.</div>
                </div>
                <code style="font:700 14px var(--mono);color:#2563eb;background:#eff6ff;padding:5px 11px;border-radius:8px;flex:none">:8000</code>
              </div>

              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:11px 15px;display:flex;align-items:center;justify-content:space-between;gap:12px">
                <div>
                  <div style="font:700 14.5px var(--sans);color:var(--ink)">cAdvisor</div>
                  <div style="font:500 13.5px var(--sans);color:var(--muted)">Consumo de recursos de cada contenedor Docker.</div>
                </div>
                <code style="font:700 14px var(--mono);color:#7c3aed;background:#f5f3ff;padding:5px 11px;border-radius:8px;flex:none">:19100</code>
              </div>

              <div style="background:var(--subtle);border:1px solid var(--line);border-radius:12px;padding:11px 15px;display:flex;align-items:center;justify-content:space-between;gap:12px">
                <div>
                  <div style="font:700 14.5px var(--sans);color:var(--ink)">Node Exporter</div>
                  <div style="font:500 13.5px var(--sans);color:var(--muted)">Métricas del host EC2: CPU, RAM, swap, red, disco y uptime.</div>
                </div>
                <code style="font:700 14px var(--mono);color:#d97706;background:#fffbeb;padding:5px 11px;border-radius:8px;flex:none">:18080</code>
              </div>
            </div>`,
        });

        kit.show(tl, ['sgGrp', 'sg_gw', 'sg_fw', 'sg_p8000', 'sg_p19100', 'sg_p18080', 'sgl0', 'sgl1', 'sgl2', 'sgl3'], at, { stagger: 0.055 });
        kit.packet(tl, 'sgl0', { at: at + '+=0.35', label: 'TCP Allow', icon: 'shield-check', color: '#2563eb' });
        kit.packet(tl, 'sgl1', { at: at + '+=0.85', label: 'API GW :8000', color: '#059669' });
        kit.packet(tl, 'sgl2', { at: at + '+=1.25', label: 'cAdvisor', color: '#7c3aed' });
        kit.packet(tl, 'sgl3', { at: at + '+=1.6', label: 'Host metrics', color: '#d97706' });
        kit.packet(tl, 'sgl0', { at: at + '+=1.95', reverse: true, label: 'Respuesta auto', color: '#059669' });
        kit.show(tl, 'sgConcept', at + '+=0.55', { dur: 0.55 });
      },
    },

    /* ── Beat 2: Captura real de puertos_sg ── */
    {
      caption: '<b>Reglas configuradas en AWS:</b> haz clic sobre la imagen de <b>Puertos de Security Groups</b> para ampliarla e inspeccionar cada regla.',
      run(kit, tl, at) {
        kit.box('sgDiag', {
          x: 976, y: 404, w: 860, h: 492,
          html: window.Hx.diagram(
            'puertos_sg.jpeg',
            'Security Groups — Puertos configurados en AWS EC2',
            'Reglas de entrada/salida y puertos habilitados (8000 Docker/API Gateway, 19100 cAdvisor, 18080 Node Exporter).'
          ),
        });

        kit.show(tl, 'sgDiag', at, { dur: 0.55 });
        kit.state(tl, 'sg_fw', 'ok', at + '+=0.15');
        kit.pulse(tl, 'sg_fw', at + '+=0.2', '#059669');
        kit.pulse(tl, 'sgDiag', at + '+=0.4', '#2563eb');
      },
    },
  ],
});
