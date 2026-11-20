/* =========================================================================
   Escena 05 · Metodología Ágil Scrum (Jira, Sprints y Ceremonias)
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's05',
  num: '05',
  phase: 'Fase 1 · Análisis',
  kicker: 'Fase 1 · Análisis · Metodología Ágil',
  title: 'Gestión Ágil Scrum: Jira, Sprints y Ceremonias',
  sub: 'Organización iterativa del equipo de 6 integrantes con trazabilidad completa en Jira.',
  pos: { x: 4800, y: 1550 },
  beats: [
    {
      caption: '<b>Ciclo Scrum en el equipo:</b> refinamos el backlog en <b>Jira</b>, planificamos cada sprint y sincronizamos avances mediante ceremonias cortas.',
      run(kit, tl, at) {
        kit.node('sc1', {
          x: 84, y: 205, w: 310, h: 120, compact: true,
          logos: ['jira'],
          title: '1. Product Backlog', sub: 'Épicas, HUs y puntos en Jira',
        });
        kit.node('sc2', {
          x: 444, y: 205, w: 310, h: 120, compact: true,
          icon: 'calendar-clock', iconColor: '#2563eb', iconBg: '#eff6ff',
          title: '2. Sprint Planning', sub: 'Asignación por integrante y meta',
        });
        kit.node('sc3', {
          x: 804, y: 205, w: 310, h: 120, compact: true,
          icon: 'users', iconColor: '#059669', iconBg: '#ecfdf5',
          title: '3. Daily & Desarrollo', sub: 'Bloqueos, ramas feature/* y PRs',
        });
        kit.node('sc4', {
          x: 1164, y: 205, w: 310, h: 120, compact: true,
          icon: 'eye', iconColor: '#d97706', iconBg: '#fffbeb',
          title: '4. Sprint Review', sub: 'Demo de incremento y CI verde',
        });
        kit.node('sc5', {
          x: 1524, y: 205, w: 310, h: 120, compact: true,
          icon: 'refresh-cw', iconColor: '#7c3aed', iconBg: '#f5f3ff',
          title: '5. Retrospectiva', sub: 'Mejora continua para siguiente sprint',
        });

        kit.link('ls1', 'sc1', 'sc2', { fs: 'r50', ts: 'l50' });
        kit.link('ls2', 'sc2', 'sc3', { fs: 'r50', ts: 'l50' });
        kit.link('ls3', 'sc3', 'sc4', { fs: 'r50', ts: 'l50' });
        kit.link('ls4', 'sc4', 'sc5', { fs: 'r50', ts: 'l50' });

        kit.show(tl, ['sc1', 'sc2', 'sc3', 'sc4', 'sc5', 'ls1', 'ls2', 'ls3', 'ls4'], at, { stagger: 0.08 });
        kit.packet(tl, 'ls1', { at: at + '+=0.4', label: 'Sprint 1 & 2', color: '#2563eb' });
        kit.packet(tl, 'ls2', { at: at + '+=0.7', label: 'Daily 15m', color: '#059669' });
        kit.packet(tl, 'ls3', { at: at + '+=1.0', label: 'Incremento', color: '#d97706' });
        kit.packet(tl, 'ls4', { at: at + '+=1.3', label: 'Feedback', color: '#7c3aed' });
      },
    },
    {
      caption: '<b>Evidencias de seguimiento:</b> tablero activo de <b>Jira</b> (To Do · In Progress · Review · Done) y registro de reuniones del grupo.',
      run(kit, tl, at) {
        kit.box('evJira', {
          x: 84, y: 375, w: 860, h: 515,
          html: window.Hx.evidence(
            'jira_tablero_scrum.png',
            'Tablero Scrum y Backlog en Jira',
            'Captura del tablero Scrum o Backlog de Jira mostrando Sprints 1 y 2 y las HUs asignadas.'
          ),
        });
        kit.box('evMeet', {
          x: 976, y: 375, w: 860, h: 515,
          html: window.Hx.evidence(
            'reuniones_scrum.png',
            'Reuniones Scrum y Actas del Equipo',
            'Captura de reuniones (Meet/Discord/Drive) evidenciando Dailies, Planning o Retrospectivas.'
          ),
        });
        kit.show(tl, ['evJira', 'evMeet'], at, { stagger: 0.14 });
      },
    },
  ],
});
