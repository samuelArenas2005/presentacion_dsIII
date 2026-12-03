/* =========================================================================
   Escena 10 · Diagrama Físico y Diagrama de Despliegue (3D + Reales)
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's10',
  num: '10',
  phase: 'Fase 2 · Diseño',
  kicker: 'Fase 2 · Diseño · Vista Física y Despliegue',
  title: 'Arquitectura Física y Despliegue en Nube',
  sub: 'Topología de red: AWS EC2 con la app y PostgreSQL 16 en Docker, y mensajería con AWS SNS/SQS.',
  pos: { x: 14400, y: 3100 },
  beats: [
    {
      caption: '<b>Flujo de red en producción:</b> tráfico cifrado HTTPS desde clientes vía DNS/Gateway hasta el contenedor FastAPI en <b>AWS EC2</b>, con <b>PostgreSQL 16</b> en Docker en la misma EC2 y <b>AWS SNS/SQS</b>.',
      run(kit, tl, at) {
        // Banda superior: topología animada 3D
        kit.node('d_usr', {
          x: 84, y: 205, w: 230, h: 120, compact: true,
          icon: 'globe', iconColor: '#2563eb', iconBg: '#eff6ff',
          title: 'Clientes & DNS', sub: 'DuckDNS · HTTPS',
        });
        kit.node('d_gw', {
          x: 380, y: 205, w: 280, h: 120, compact: true,
          logos: ['nginx', 'letsencrypt'],
          title: 'Nginx', sub: 'Solo HTTPS (Certbot) y proxy inverso',
        });
        kit.node('d_ec2', {
          x: 730, y: 192, w: 420, h: 146, cls: 'ctr-3d',
          logos: ['aws', 'docker', 'fastapi'],
          title: 'AWS EC2 · Docker Container', sub: 'FastAPI Telemetría · Puerto 8000 interno',
        });
        kit.node('d_supa', {
          x: 1230, y: 192, w: 280, h: 146, compact: true,
          logos: ['postgresql', 'docker'],
          title: 'PostgreSQL 16', sub: 'Contenedor Docker · misma EC2',
        });
        kit.node('d_sns', {
          x: 1556, y: 192, w: 280, h: 146, compact: true,
          logos: ['aws'],
          title: 'AWS SNS + SQS', sub: 'fleetops-eventos · telemetria-eventos',
        });

        kit.link('dl1', 'd_usr', 'd_gw', { fs: 'r50', ts: 'l50', label: 'HTTPS 443' });
        kit.link('dl2', 'd_gw', 'd_ec2', { fs: 'r50', ts: 'l50', label: 'Proxy interno' });
        kit.link('dl3', 'd_ec2', 'd_supa', { fs: 'r40', ts: 'l40', label: 'SQLAlchemy' });
        kit.link('dl4', 'd_ec2', 'd_sns', { fs: 'b80', ts: 'b30', dashed: true, label: 'Outbox / SQS', ly: 16 });

        kit.show(tl, ['d_usr', 'd_gw', 'd_ec2', 'd_supa', 'd_sns', 'dl1', 'dl2', 'dl3', 'dl4'], at, { stagger: 0.06 });
        kit.packet(tl, 'dl1', { at: at + '+=0.35', label: 'TLS 1.3', icon: 'lock', color: '#059669' });
        kit.packet(tl, 'dl2', { at: at + '+=0.7', label: '/route', color: '#2563eb' });
        kit.packet(tl, 'dl3', { at: at + '+=1.05', label: 'ACID TX', icon: 'database', color: '#059669' });
        kit.packet(tl, 'dl4', { at: at + '+=1.25', label: 'SNS Event', color: '#d97706' });
      },
    },
    {
      caption: '<b>Diagramas oficiales del DAS:</b> haz clic sobre el <b>Diagrama Físico</b> o el <b>Diagrama de Despliegue</b> para inspeccionarlos en detalle.',
      run(kit, tl, at) {
        kit.box('fisDiag', {
          x: 84, y: 392, w: 860, h: 500,
          html: window.Hx.diagram(
            'diagrama_fisico.png',
            'Diagrama Físico — Red, DNS, EC2, PostgreSQL y SNS/SQS',
            'Topología de hardware y conectividad de red del microservicio en AWS.'
          ),
        });
        kit.box('desDiag', {
          x: 976, y: 392, w: 860, h: 500,
          html: window.Hx.diagram(
            'diagrama_despliegue.png',
            'Diagrama de Despliegue — VPC Privada, Contenedor Docker y Servicios',
            'Separación entre hosting cliente, API Gateway, Subnet Privada AWS EC2, SNS/SQS y PostgreSQL 16 en contenedor Docker.'
          ),
        });
        kit.show(tl, ['fisDiag', 'desDiag'], at, { stagger: 0.14 });
        kit.state(tl, 'd_ec2', 'ok', at + '+=0.2');
      },
    },
  ],
});
