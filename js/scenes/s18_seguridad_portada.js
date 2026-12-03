window.SCENES.push({
  id: 's18_seguridad',
  phase: 'Pruebas de seguridad',
  kicker: '',
  title: 'Pruebas de seguridad con ZAP y Strix',
  isCover: true,
  pos: { x: 21600, y: 6200 },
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
