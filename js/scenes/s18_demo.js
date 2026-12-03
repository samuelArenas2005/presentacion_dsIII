window.SCENES.push({
  id: 's18_demo',
  phase: 'Demo',
  kicker: '',
  title: 'Demo del microservicio de Telemetría',
  isCover: true,
  pos: { x: 19200, y: 7750 },
  beats: [{
    caption: '',
    run(kit, tl, at) {
      kit.box('sectionTitle', {
        x: 84, y: 270, w: 1752, h: 540,
        html: `<h1 class="presentation-section-title">${kit.scene.title}</h1>`,
      });
      kit.show(tl, 'sectionTitle', at, { dur: 0.5 });
    },
  }],
});
