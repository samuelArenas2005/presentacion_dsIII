/* =========================================================================
   Escena · Mensajería AWS SNS + SQS en Producción
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's15c_sns_sqs',
  num: '',
  phase: 'Fase 3 · Desarrollo',
  kicker: 'Fase 3 · Desarrollo · Mensajería AWS',
  title: 'Mensajería con AWS SNS + SQS',
  sub: 'Cómo se avisan los microservicios entre sí sin perder mensajes y datos para suscripción de compañeros.',
  pos: { x: 16800, y: 4650 },
  beats: [
    {
      caption: '<b>SNS avisa a todos y SQS guarda los mensajes</b> hasta que cada servicio los lee. Abajo dejamos nuestro <b>AWS ID y ARN</b> para que los compañeros se suscriban.',
      run(kit, tl, at) {
        kit.group('appGrp', {
          x: 84, y: 180, w: 650, h: 332,
          logo: 'docker', label: 'Nuestro servidor · AWS EC2', small: 'telemetria-app',
          color: '#bfdbfe', bg: 'rgba(239,246,255,0.45)',
        });
        kit.group('awsGrp', {
          x: 770, y: 180, w: 1066, h: 332,
          logo: 'aws', label: 'Servicios de AWS', small: 'us-east-2 (Ohio)',
          color: '#fde68a', bg: 'rgba(255,251,235,0.55)',
        });

        kit.node('m_out', { x: 112, y: 222, w: 280, h: 96, compact: true, logos: ['postgresql'], title: 'Outbox', sub: 'Eventos por enviar' });
        kit.node('m_pub', { x: 428, y: 222, w: 282, h: 96, compact: true, icon: 'send', iconColor: '#2563eb', iconBg: '#eff6ff', title: 'Publicador', sub: 'Envía a SNS cada 5 s' });
        kit.node('m_db', { x: 112, y: 392, w: 280, h: 96, compact: true, logos: ['postgresql'], title: 'PostgreSQL 16', sub: 'Guarda el resultado' });
        kit.node('m_con', { x: 428, y: 392, w: 282, h: 96, compact: true, icon: 'inbox', iconColor: '#059669', iconBg: '#ecfdf5', title: 'Consumidor', sub: 'Lee la cola SQS' });

        kit.node('m_sns', { x: 800, y: 222, w: 312, h: 96, compact: true, icon: 'radio', iconColor: '#d97706', iconBg: '#fffbeb', title: 'SNS', sub: 'Tópico fleetops-eventos' });
        kit.node('m_oth', { x: 1166, y: 222, w: 316, h: 96, compact: true, icon: 'truck', iconColor: '#0f2942', iconBg: '#f1f5f9', title: 'Otros servicios', sub: 'Vehículos · Asignaciones' });
        kit.node('m_iam', { x: 1518, y: 222, w: 290, h: 96, compact: true, icon: 'key-round', iconColor: '#7c3aed', iconBg: '#f5f3ff', title: 'Rol IAM', sub: 'Acceso sin contraseñas' });
        kit.node('m_sqs', { x: 800, y: 392, w: 312, h: 96, compact: true, icon: 'inbox', iconColor: '#d97706', iconBg: '#fffbeb', title: 'SQS', sub: 'Cola telemetria-eventos' });
        kit.node('m_dlq', { x: 1166, y: 392, w: 316, h: 96, compact: true, icon: 'octagon-alert', iconColor: '#dc2626', iconBg: '#fef2f2', title: 'DLQ', sub: 'Cola de mensajes fallidos' });
        kit.node('m_free', { x: 1518, y: 392, w: 290, h: 96, compact: true, icon: 'coins', iconColor: '#059669', iconBg: '#ecfdf5', title: 'Costo: $0', sub: 'Capa gratuita de AWS' });

        kit.link('ml1', 'm_out', 'm_pub', { fs: 'r50', ts: 'l50' });
        kit.link('ml2', 'm_pub', 'm_sns', { fs: 'r50', ts: 'l50', label: 'publica' });
        kit.link('ml3', 'm_sns', 'm_oth', { fs: 'r50', ts: 'l50', label: 'copia' });
        kit.link('ml4', 'm_sns', 'm_sqs', { fs: 'b50', ts: 't50', label: 'filtro', lx: 0 });
        kit.link('ml5', 'm_sqs', 'm_con', { fs: 'l50', ts: 'r50', label: 'lee' });
        kit.link('ml6', 'm_con', 'm_db', { fs: 'l50', ts: 'r50', label: 'guarda' });
        kit.link('ml7', 'm_sqs', 'm_dlq', { fs: 'r50', ts: 'l50', dashed: true, label: '5 fallos', labelColor: '#dc2626' });

        /* Apartado con ARN y AWS Account ID para integración con compañeros */
        kit.box('snsShare', {
          x: 84, y: 528, w: 1752, h: 98, cls: 'card',
          style: 'padding:16px 26px;background:#fff;border:1.5px solid var(--line);display:flex;align-items:center;justify-content:space-between;gap:20px',
          html: `
            <div style="min-width:0">
              <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">
                <span style="font:800 15px var(--sans);color:var(--ink);text-transform:uppercase;letter-spacing:.6px">Datos para Integración con Compañeros (SNS / SQS)</span>
                <span style="font:600 13px var(--mono);color:var(--muted)">AWS ID: 381999184349 · Región: us-east-2</span>
              </div>
              <div style="margin-top:6px;font:600 16.5px/1.25 var(--mono);color:var(--ink2);user-select:text">
                SNS_TOPIC_ARN=arn:aws:sns:us-east-2:381999184349:fleetops-eventos
              </div>
            </div>
            <button id="s15c-copy" class="interactive" style="flex:none;padding:9px 16px;font:600 13px var(--sans);background:var(--subtle);color:var(--ink2);border:1px solid var(--line2);border-radius:10px;cursor:pointer">
              <span>Copiar ARN</span>
            </button>`,
        });

        kit.show(tl, ['appGrp', 'awsGrp'], at, { stagger: 0.08 });
        kit.show(tl, ['m_out', 'm_pub', 'm_db', 'm_con', 'm_sns', 'm_oth', 'm_iam', 'm_sqs', 'm_dlq', 'm_free'], at + '+=0.15', { stagger: 0.05 });
        kit.show(tl, ['ml1', 'ml2', 'ml3', 'ml4', 'ml5', 'ml6', 'ml7'], at + '+=0.6', { stagger: 0.08 });
        kit.show(tl, 'snsShare', at + '+=0.85');

        kit.packet(tl, 'ml1', { at: at + '+=1.2', label: 'evento', color: '#2563eb' });
        kit.packet(tl, 'ml2', { at: at + '+=1.6', label: 'route_completed', color: '#d97706' });
        kit.packet(tl, 'ml3', { at: at + '+=2.3', label: '+18.45 km', icon: 'truck', color: '#0f2942' });
        kit.state(tl, 'm_oth', 'ok', at + '+=3.1');
        kit.packet(tl, 'ml4', { at: at + '+=2.9', label: 'interrupción', color: '#d97706' });
        kit.packet(tl, 'ml5', { at: at + '+=3.6', label: 'mensaje', color: '#059669' });
        kit.packet(tl, 'ml6', { at: at + '+=4.2', label: 'guardado', icon: 'database', color: '#059669' });
        kit.state(tl, 'm_db', 'ok', at + '+=4.9');

        tl.call(() => {
          const btn = kit.$('snsShare').querySelector('#s15c-copy');
          if (!btn || btn.dataset.bound) return;
          btn.dataset.bound = '1';
          btn.addEventListener('click', async (e) => {
            e.stopPropagation();
            const text = 'SNS_TOPIC_ARN=arn:aws:sns:us-east-2:381999184349:fleetops-eventos';
            try {
              await navigator.clipboard.writeText(text);
              const sp = btn.querySelector('span');
              if (sp) sp.textContent = 'Copiado ✓';
              setTimeout(() => { if (sp) sp.textContent = 'Copiar ARN'; }, 2000);
            } catch {
              const sp = btn.querySelector('span');
              if (sp) sp.textContent = 'Seleccionar texto';
            }
          });
        }, null, at + '+=0.9');
      },
    },
    {
      caption: '<b>Prueba en producción:</b> la suscripción SNS → SQS confirmada y un mensaje con error que se reintenta <b>5 veces</b> y pasa a la <b>DLQ</b>.',
      run(kit, tl, at) {
        kit.box('evSub', {
          x: 84, y: 642, w: 860, h: 274,
          html: window.Hx.evidence(
            'sns_suscripcion_filtro.png',
            'Suscripción SNS → SQS confirmada',
            'Tópico fleetops-eventos conectado a la cola telemetria-eventos, con su filtro.'
          ),
        });

        kit.code('evLog', {
          x: 976, y: 642, w: 860, h: 274,
          title: 'Logs del servidor · mensaje con error',
          fs: 13.5,
          typed: true,
          lines: [
            '<span class="tk-c">23:31:32</span>  Mensajería SNS/SQS iniciada',
            '<span class="tk-k">23:34:32</span>  Error en el mensaje · intento 1',
            '<span class="tk-k">23:35:02</span>  Error en el mensaje · intento 2',
            '<span class="tk-k">23:35:32</span>  Error en el mensaje · intento 3',
            '<span class="tk-k">23:36:02</span>  Error en el mensaje · intento 4',
            '<span class="tk-k">23:36:32</span>  Error en el mensaje · intento 5',
            '<span class="tk-c">          └─ pasa a la DLQ ✓</span>',
            '<span class="tk-c">GET /health</span> → { <span class="tk-f">"status"</span>: <span class="tk-s">"UP"</span>, <span class="tk-f">"broker"</span>: <span class="tk-s">"UP"</span> }',
          ],
        });

        kit.show(tl, ['evSub', 'evLog'], at, { stagger: 0.12 });
        kit.lines(tl, 'evLog', at + '+=0.15', { stagger: 0.07 });
        kit.packet(tl, 'ml7', { at: at + '+=0.9', label: 'error', icon: 'octagon-alert', color: '#dc2626' });
        kit.state(tl, 'm_dlq', 'err', at + '+=1.8');
      },
    },
  ],
});
