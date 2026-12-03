/* =========================================================================
   engine.js · Motor espacial 2D/3D (lienzo infinito, cámara GSAP, paso a paso)
   FleetOps · Telemetría y Rutas · Grupo 06 · Universidad del Valle
   ========================================================================= */
(function () {
  const W = 1920, H = 1080;
  const NS = 'http://www.w3.org/2000/svg';
  if (window.MotionPathPlugin) gsap.registerPlugin(MotionPathPlugin);

  window.SCENES = window.SCENES || [];

  const viewport = document.getElementById('viewport');
  const stage = document.getElementById('stage');
  const world = document.getElementById('world');

  const hudKicker = document.getElementById('hud-kicker');
  const hudTitle = document.getElementById('hud-title');
  const hudProgress = document.getElementById('hud-progress');
  const hudCounter = document.getElementById('hud-counter');
  const sceneMenu = document.getElementById('scene-menu');

  const lbEl = document.getElementById('lightbox');
  const lbTitle = document.getElementById('lb-title');
  const lbCap = document.getElementById('lb-cap');
  const lbBody = document.getElementById('lb-body');

  let sceneIdx = 0;
  let beatIdx = 0;
  let overview = false;
  let activeKit = null;
  let activeBoard = null;
  let activeTl = null;
  let stepTween = null;
  let camTween = null;

  function syncAnimState() {
    document.body.dataset.animating = (stepTween || camTween) ? '1' : '0';
  }

  const cam = { x: W / 2, y: H / 2, s: 1 };

  /* ---------------- Lightbox con Zoom HD + Mover/Arrastrar + Sync ---------------- */
  let lbZoom = 1;
  let lbLocal = false;
  let lbPanTimer = null;
  let lbSuppressScroll = false;

  function applyLbZoom() {
    const media = lbBody.querySelector('.lb-media');
    if (!media) return;
    if (lbZoom <= 1.01) {
      media.style.maxWidth = '100%';
      media.style.maxHeight = '100%';
      media.style.width = '';
      media.style.height = '';
      lbBody.style.placeItems = 'center';
      lbBody.style.cursor = 'default';
    } else {
      media.style.maxWidth = 'none';
      media.style.maxHeight = 'none';
      media.style.width = Math.round(lbZoom * 100) + '%';
      media.style.height = 'auto';
      lbBody.style.placeItems = 'start';
      lbBody.style.cursor = 'grab';
    }
  }
  function setLbZoom(nextZoom, broadcast = true) {
    lbZoom = Math.max(1, Math.min(3, +nextZoom.toFixed(2)));
    applyLbZoom();
    if (broadcast && !lbLocal) sendSync({ type: 'lb', action: 'zoom', zoom: lbZoom });
  }
  function openLightbox(src, title, caption) {
    lbZoom = 1;
    lbLocal = src.startsWith('blob:');
    lbTitle.textContent = title || '';
    lbCap.textContent = caption || '';
    const isSvg = /\.svg(\?|$)/i.test(src);
    if (isSvg) {
      lbBody.innerHTML = `<object data="${src}" type="image/svg+xml" class="lb-media lb-svg"><img src="${src}" alt="${title || ''}" class="lb-media" draggable="false"></object>`;
    } else {
      lbBody.innerHTML = `<img src="${src}" alt="${title || ''}" class="lb-media" draggable="false">`;
    }
    applyLbZoom();
    document.body.classList.add('show-lightbox');
    if (!lbLocal) sendSync({ type: 'lb', action: 'open', src, title: title || '', caption: caption || '' });
  }
  function closeLightbox() {
    if (!document.body.classList.contains('show-lightbox')) return;
    document.body.classList.remove('show-lightbox');
    lbBody.innerHTML = '';
    lbZoom = 1;
    if (!lbLocal) sendSync({ type: 'lb', action: 'close' });
    lbLocal = false;
  }
  window.openLightbox = openLightbox;
  window.closeLightbox = closeLightbox;

  lbEl?.addEventListener('click', (e) => {
    if (e.target === lbEl) closeLightbox();
  });
  document.getElementById('lb-close')?.addEventListener('click', (e) => {
    e.stopPropagation();
    closeLightbox();
  });
  document.getElementById('lb-zin')?.addEventListener('click', (e) => {
    e.stopPropagation();
    setLbZoom(lbZoom + 0.4);
  });
  document.getElementById('lb-zout')?.addEventListener('click', (e) => {
    e.stopPropagation();
    setLbZoom(lbZoom - 0.4);
  });
  document.getElementById('lb-zfit')?.addEventListener('click', (e) => {
    e.stopPropagation();
    setLbZoom(1);
  });
  lbBody?.addEventListener('wheel', (e) => {
    if (!e.ctrlKey && !e.shiftKey) return;
    e.preventDefault();
    setLbZoom(lbZoom + (e.deltaY < 0 ? 0.25 : -0.25));
  }, { passive: false });

  // Arrastrar imagen con el mouse cuando está con zoom
  let lbDragging = false;
  let lbDragStartX = 0, lbDragStartY = 0, lbStartLeft = 0, lbStartTop = 0;
  lbBody?.addEventListener('mousedown', (e) => {
    if (lbZoom <= 1.01 || e.button !== 0) return;
    lbDragging = true;
    lbDragStartX = e.clientX;
    lbDragStartY = e.clientY;
    lbStartLeft = lbBody.scrollLeft;
    lbStartTop = lbBody.scrollTop;
    lbBody.style.cursor = 'grabbing';
    e.preventDefault();
  });
  window.addEventListener('mousemove', (e) => {
    if (!lbDragging || !lbBody) return;
    lbBody.scrollLeft = lbStartLeft - (e.clientX - lbDragStartX);
    lbBody.scrollTop = lbStartTop - (e.clientY - lbDragStartY);
  });
  window.addEventListener('mouseup', () => {
    if (!lbDragging || !lbBody) return;
    lbDragging = false;
    lbBody.style.cursor = lbZoom > 1.01 ? 'grab' : 'default';
  });

  // Sincronizar desplazamiento (pan) de la imagen ampliada en tiempo real
  lbBody?.addEventListener('scroll', () => {
    if (lbLocal || lbSuppressScroll || suppressSync || !document.body.classList.contains('show-lightbox')) return;
    if (lbPanTimer) return;
    lbPanTimer = setTimeout(() => {
      lbPanTimer = null;
      if (lbLocal || !document.body.classList.contains('show-lightbox')) return;
      const maxX = Math.max(1, lbBody.scrollWidth - lbBody.clientWidth);
      const maxY = Math.max(1, lbBody.scrollHeight - lbBody.clientHeight);
      sendSync({
        type: 'lb',
        action: 'pan',
        rx: +(lbBody.scrollLeft / maxX).toFixed(4),
        ry: +(lbBody.scrollTop / maxY).toFixed(4),
      });
    }, 55);
  }, { passive: true });

  /* ---------------- escala del escenario ---------------- */
  function fitStage() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const scale = Math.min(vw / W, vh / H);
    stage.style.transform = `scale(${scale}) translate(${-W / 2}px, ${-H / 2}px)`;
  }
  window.addEventListener('resize', fitStage);

  function applyCam() {
    if (Math.abs(cam.s - 1) < 0.0005) {
      // Sin scale(1) en reposo para que Chromium rasterice imágenes en máxima nitidez
      world.style.transform = `translate(${Math.round(W / 2 - cam.x)}px, ${Math.round(H / 2 - cam.y)}px)`;
    } else {
      world.style.transform = `translate(${W / 2 - cam.x * cam.s}px, ${H / 2 - cam.y * cam.s}px) scale(${cam.s})`;
    }
    viewport.style.backgroundPosition = `${-cam.x * 0.14}px ${-cam.y * 0.14}px`;
  }

  /* ---------------- construcción del mapa mundial ---------------- */
  let phEls = [];
  let progBars = [];

  function buildWorldMap() {
    const scenes = window.SCENES;
    scenes.forEach((sc, idx) => { sc.num = String(idx + 1).padStart(2, '0'); });
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'world-map-links');
    svg.setAttribute('width', '28000');
    svg.setAttribute('height', '10500');
    world.appendChild(svg);

    for (let i = 0; i < scenes.length - 1; i++) {
      const a = scenes[i].pos, b = scenes[i + 1].pos;
      const ax = a.x + W / 2, ay = a.y + H / 2;
      const bx = b.x + W / 2, by = b.y + H / 2;
      const p = document.createElementNS(NS, 'path');
      let d;
      if (Math.abs(ay - by) < 10) {
        const dir = bx > ax ? 1 : -1;
        d = `M${ax + dir * (W / 2)},${ay} L${bx - dir * (W / 2)},${by}`;
      } else if (Math.abs(ax - bx) < 10) {
        d = `M${ax},${ay + H / 2} L${bx},${by - H / 2}`;
      } else {
        d = `M${ax},${ay + H / 2} C${ax},${ay + H / 2 + 280} ${bx},${by - H / 2 - 280} ${bx},${by - H / 2}`;
      }
      p.setAttribute('d', d);
      p.setAttribute('class', 'world-route');
      svg.appendChild(p);
    }

    phEls = scenes.map((sc, idx) => {
      const ph = document.createElement('div');
      ph.className = 'ph' + (sc.isCover ? ' ph-cover' : '');
      ph.style.left = sc.pos.x + 'px';
      ph.style.top = sc.pos.y + 'px';
      ph.innerHTML =
        `<div class="ph-n">${sc.num}</div>` +
        `<div class="ph-k">${sc.kicker}</div>` +
        `<div class="ph-t">${sc.title}</div>` +
        (sc.sub ? `<div class="ph-sub">${sc.sub}</div>` : '');
      ph.addEventListener('click', (e) => {
        if (!overview) return;
        e.stopPropagation();
        toggleOverview(false);
        goToScene(idx, 0);
      });
      world.appendChild(ph);
      return ph;
    });

    hudProgress.innerHTML = scenes.map(() => '<i><b></b></i>').join('');
    progBars = Array.from(hudProgress.querySelectorAll('i'));

    // menú agrupado por fase
    let lastPhase = '';
    const menuHtml = [];
    scenes.forEach((sc, idx) => {
      if (sc.phase && sc.phase !== lastPhase) {
        lastPhase = sc.phase;
        menuHtml.push(`<div class="sm-phase">${sc.phase}</div>`);
      }
      menuHtml.push(
        `<button class="sm-item${sc.isCover ? ' is-cover-item' : ''}" data-idx="${idx}"><span class="sm-n">${sc.num}</span><span>${sc.title}</span></button>`
      );
    });
    sceneMenu.innerHTML = menuHtml.join('');
    sceneMenu.querySelectorAll('.sm-item').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        document.body.classList.remove('show-menu');
        if (overview) toggleOverview(false);
        goToScene(parseInt(btn.dataset.idx, 10), 0);
      });
    });
  }

  /* ---------------- render y control de escena ---------------- */
  function teardownScene() {
    if (stepTween) { stepTween.kill(); stepTween = null; }
    if (activeTl) { activeTl.kill(); activeTl = null; }
    if (activeKit) { activeKit.destroy(); activeKit = null; }
    if (activeBoard) { activeBoard.remove(); activeBoard = null; }
  }

  function mountScene(idx) {
    teardownScene();
    const sc = window.SCENES[idx];
    const board = document.createElement('div');
    board.className = 'board';
    board.style.left = sc.pos.x + 'px';
    board.style.top = sc.pos.y + 'px';
    board.innerHTML = `<div class="content"><svg class="links" width="${W}" height="${H}"></svg><div class="layer nodes"></div><div class="layer fx"></div></div>`;
    world.appendChild(board);
    activeBoard = board;

    const kit = new window.Kit(board, sc, this);
    activeKit = kit;
    const tl = gsap.timeline({ paused: true });
    activeTl = tl;

    let cursor = 0;
    sc.beats.forEach((b, i) => {
      const startLbl = `beat_${i}`;
      tl.addLabel(startLbl, cursor);
      b.run(kit, tl, startLbl);
      cursor = Math.max(cursor + 0.12, tl.duration());
      tl.addLabel(`end_${i}`, cursor);
    });

    phEls.forEach((p, i) => p.classList.toggle('current', i === idx));
    sceneMenu.querySelectorAll('.sm-item').forEach((el, i) => el.classList.toggle('cur', i === idx));
    return tl;
  }

  function updateHUD() {
    const sc = window.SCENES[sceneIdx];
    document.body.classList.toggle('is-cover', !!sc.isCover);

    hudKicker.innerHTML = `<span class="num">${sc.num}</span><span>${sc.kicker}</span>`;
    hudTitle.textContent = sc.title;

    const totalB = sc.beats.length;
    hudCounter.textContent = `${sc.num}/${String(window.SCENES.length).padStart(2, '0')}`;

    progBars.forEach((bar, i) => {
      bar.classList.toggle('done', i < sceneIdx);
      const fill = bar.querySelector('b');
      if (i < sceneIdx) fill.style.width = '100%';
      else if (i > sceneIdx) fill.style.width = '0%';
      else fill.style.width = `${((beatIdx + 1) / totalB) * 100}%`;
    });
    pushLiveState();
  }

  function playBeat(targetIdx, instant = false) {
    beatIdx = targetIdx;
    updateHUD();
    const targetLabel = `end_${beatIdx}`;
    const targetTime = activeTl.labels[targetLabel];
    if (stepTween) { stepTween.kill(); stepTween = null; }
    if (instant) {
      activeTl.time(targetTime, false);
      syncAnimState();
      return;
    }
    const cur = activeTl.time();
    if (targetTime < cur) {
      const tl = mountScene(sceneIdx);
      tl.time(tl.labels[targetLabel], false);
      syncAnimState();
      return;
    }
    const dist = Math.max(0.22, targetTime - cur);
    stepTween = activeTl.tweenTo(targetLabel, {
      duration: dist,
      ease: 'none',
      onComplete: () => { stepTween = null; syncAnimState(); },
    });
    syncAnimState();
  }

  function flyTo(targetPos, onDone, quick = false) {
    if (camTween) { camTween.kill(); camTween = null; }
    const tx = targetPos.x + W / 2;
    const ty = targetPos.y + H / 2;
    const dist = Math.hypot(tx - cam.x, ty - cam.y);
    if (quick || dist < 10) {
      cam.x = tx; cam.y = ty; cam.s = 1;
      applyCam();
      syncAnimState();
      if (onDone) onDone();
      return;
    }
    const midX = (cam.x + tx) / 2;
    const midY = (cam.y + ty) / 2;
    const zoomMid = dist > 4500 ? 0.28 : (dist > 2800 ? 0.42 : 0.62);
    camTween = gsap.timeline({
      onUpdate: applyCam,
      onComplete: () => { camTween = null; syncAnimState(); if (onDone) onDone(); },
    });
    camTween
      .to(cam, { x: midX, y: midY, s: zoomMid, duration: 0.4, ease: 'power2.in' })
      .to(cam, { x: tx, y: ty, s: 1, duration: 0.52, ease: 'power2.out' });
    syncAnimState();
  }

  function goToScene(idx, startBeat = 0, instant = false) {
    const scenes = window.SCENES;
    sceneIdx = Math.max(0, Math.min(scenes.length - 1, idx));
    const sc = scenes[sceneIdx];
    const tl = mountScene(sceneIdx);
    const maxBeat = sc.beats.length - 1;
    const targetB = Math.max(0, Math.min(maxBeat, startBeat));
    beatIdx = targetB;
    updateHUD();

    if (instant) {
      cam.x = sc.pos.x + W / 2;
      cam.y = sc.pos.y + H / 2;
      cam.s = 1;
      applyCam();
      tl.time(tl.labels[`end_${targetB}`], false);
      return;
    }
    if (targetB > 0) {
      tl.time(tl.labels[`end_${targetB}`], false);
      flyTo(sc.pos);
    } else {
      flyTo(sc.pos, () => playBeat(0, false));
    }
  }

  function next() {
    if (document.body.classList.contains('show-lightbox')) { closeLightbox(); return; }
    if (overview) { toggleOverview(false); return; }
    document.body.classList.remove('show-help', 'show-menu');
    const sc = window.SCENES[sceneIdx];
    if (beatIdx < sc.beats.length - 1) {
      playBeat(beatIdx + 1, false);
    } else if (sceneIdx < window.SCENES.length - 1) {
      goToScene(sceneIdx + 1, 0, false);
    }
  }

  function prev() {
    if (document.body.classList.contains('show-lightbox')) { closeLightbox(); return; }
    if (overview) { toggleOverview(false); return; }
    document.body.classList.remove('show-help', 'show-menu');
    if (beatIdx > 0) {
      playBeat(beatIdx - 1, false);
    } else if (sceneIdx > 0) {
      const prevIdx = sceneIdx - 1;
      const lastBeat = window.SCENES[prevIdx].beats.length - 1;
      goToScene(prevIdx, lastBeat, false);
    }
  }

  function toggleOverview(force) {
    overview = force != null ? force : !overview;
    document.body.classList.toggle('overview', overview);
    document.body.classList.remove('show-menu', 'show-help');
    const btnOv = document.getElementById('btn-overview');
    if (btnOv) btnOv.classList.toggle('active', overview);
    if (camTween) camTween.kill();

    if (overview) {
      const scenes = window.SCENES;
      const xs = scenes.map((s) => s.pos.x);
      const ys = scenes.map((s) => s.pos.y);
      const minX = Math.min(...xs) - 260, maxX = Math.max(...xs) + W + 260;
      const minY = Math.min(...ys) - 260, maxY = Math.max(...ys) + H + 260;
      const sFit = Math.min(W / (maxX - minX), H / (maxY - minY));
      camTween = gsap.to(cam, {
        x: (minX + maxX) / 2,
        y: (minY + maxY) / 2,
        s: sFit,
        duration: 0.72,
        ease: 'power3.inOut',
        onUpdate: applyCam,
      });
    } else {
      const sc = window.SCENES[sceneIdx];
      camTween = gsap.to(cam, {
        x: sc.pos.x + W / 2,
        y: sc.pos.y + H / 2,
        s: 1,
        duration: 0.65,
        ease: 'power3.inOut',
        onUpdate: applyCam,
      });
    }
    sendSync({ type: 'ui', action: 'overview', value: overview });
  }

  /* ---------------- eventos de teclado, ratón y HUD ---------------- */
  viewport.addEventListener('click', (e) => {
    if (e.target.closest('.hud-controls, #help, #scene-menu, #lightbox, .interactive, a, button')) return;
    if (document.body.classList.contains('show-lightbox')) { closeLightbox(); return; }
    if (document.body.classList.contains('show-help')) { document.body.classList.remove('show-help'); return; }
    if (document.body.classList.contains('show-menu')) { document.body.classList.remove('show-menu'); return; }
    next();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (document.body.classList.contains('show-lightbox')) { closeLightbox(); return; }
      document.body.classList.remove('show-help', 'show-menu');
      if (overview) toggleOverview(false);
      return;
    }
    if (document.body.classList.contains('show-lightbox')) return;
    if (e.code === 'Tab' && window.SCENES[sceneIdx]?.captureKeyboard && !overview) return;
    if (e.code === 'Enter' && e.target.closest?.('a[href]')) return;

    if (e.code === 'Space' || e.code === 'ArrowRight' || e.code === 'PageDown' || e.code === 'Enter') {
      e.preventDefault();
      next();
    } else if (e.code === 'ArrowLeft' || e.code === 'Backspace' || e.code === 'PageUp') {
      e.preventDefault();
      prev();
    } else if (e.key === 'o' || e.key === 'O' || e.code === 'Tab') {
      e.preventDefault();
      toggleOverview();
    } else if (e.key === 'm' || e.key === 'M') {
      document.body.classList.toggle('show-menu');
    } else if (e.key === '?' || e.key === 'h' || e.key === 'H') {
      document.body.classList.toggle('show-help');
    }
  });

  document.getElementById('btn-prev')?.addEventListener('click', (e) => { e.stopPropagation(); prev(); });
  document.getElementById('btn-next')?.addEventListener('click', (e) => { e.stopPropagation(); next(); });
  document.getElementById('btn-overview')?.addEventListener('click', (e) => { e.stopPropagation(); toggleOverview(); });
  document.getElementById('btn-menu')?.addEventListener('click', (e) => { e.stopPropagation(); document.body.classList.toggle('show-menu'); });
  document.getElementById('btn-help')?.addEventListener('click', (e) => { e.stopPropagation(); document.body.classList.toggle('show-help'); });
  document.getElementById('help')?.addEventListener('click', () => document.body.classList.remove('show-help'));

  /* ---------------- sincronización en vivo (WebSocket opcional) ---------------- */
  let syncWs = null;
  let suppressSync = false;

  function sendSync(payload) {
    if (!syncWs || syncWs.readyState !== WebSocket.OPEN || suppressSync) return;
    syncWs.send(JSON.stringify(payload));
  }

  function getBoardPath(el) {
    if (!activeBoard || !el || !activeBoard.contains(el)) return null;
    const path = [];
    let cur = el;
    while (cur && cur !== activeBoard) {
      const parent = cur.parentElement;
      if (!parent) return null;
      path.unshift(Array.prototype.indexOf.call(parent.children, cur));
      cur = parent;
    }
    return path;
  }

  function resolveBoardPath(path) {
    if (!activeBoard || !Array.isArray(path)) return null;
    let cur = activeBoard;
    for (const idx of path) {
      if (!cur || !cur.children || idx < 0 || idx >= cur.children.length) return null;
      cur = cur.children[idx];
    }
    return cur;
  }

  // Sincronizar clics en controles interactivos dentro de la escena (pestañas, filtros, capas 3D, tarjetas)
  world.addEventListener('click', (e) => {
    if (!e.isTrusted || suppressSync || overview || !activeBoard) return;
    if (!activeBoard.contains(e.target)) return;
    const interactive = e.target.closest('button, .interactive, [role="button"]');
    if (!interactive || !activeBoard.contains(interactive)) return;
    const path = getBoardPath(interactive);
    if (!path) return;
    const clickedScene = sceneIdx;
    queueMicrotask(() => {
      // Si el clic abrió el lightbox, openLightbox() ya envió el evento 'lb:open'
      if (document.body.classList.contains('show-lightbox')) return;
      sendSync({ type: 'ui', action: 'click', sceneIdx: clickedScene, path });
    });
  }, true);

  function pushLiveState() {
    if (!syncWs || syncWs.readyState !== WebSocket.OPEN || suppressSync) return;
    const sc = window.SCENES[sceneIdx];
    if (!sc) return;
    syncWs.send(JSON.stringify({
      type: 'state',
      sceneIdx,
      beatIdx,
      totalScenes: window.SCENES.length,
      totalBeats: sc.beats.length,
      sceneNum: sc.num,
      sceneTitle: sc.title,
      scenes: window.SCENES.map((s) => ({ num: s.num, title: s.title, phase: s.phase || '' })),
    }));
  }

  function initLiveSync() {
    if (location.protocol !== 'http:' && location.protocol !== 'https:') return;
    const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${proto}//${location.host}/ws`;
    const connect = () => {
      try {
        syncWs = new WebSocket(wsUrl);
        syncWs.onopen = () => pushLiveState();
        syncWs.onclose = () => { setTimeout(connect, 2500); };
        syncWs.onmessage = (ev) => {
          const d = JSON.parse(ev.data);
          if (d.type === 'cmd') {
            if (d.action === 'next') next();
            else if (d.action === 'prev') prev();
            else if (d.action === 'goto' && typeof d.sceneIdx === 'number') {
              if (overview) toggleOverview(false);
              goToScene(d.sceneIdx, 0, false);
            } else if (d.action === 'overview') toggleOverview();
            else if (d.action === 'close_lightbox') closeLightbox();
          } else if (d.type === 'lb') {
            suppressSync = true;
            try {
              if (d.action === 'open' && d.src) {
                openLightbox(d.src, d.title || '', d.caption || '');
              } else if (d.action === 'close') {
                closeLightbox();
              } else if (d.action === 'zoom' && typeof d.zoom === 'number') {
                setLbZoom(d.zoom, false);
              } else if (d.action === 'pan' && lbBody && document.body.classList.contains('show-lightbox')) {
                lbSuppressScroll = true;
                const maxX = Math.max(0, lbBody.scrollWidth - lbBody.clientWidth);
                const maxY = Math.max(0, lbBody.scrollHeight - lbBody.clientHeight);
                lbBody.scrollLeft = Math.round((d.rx || 0) * maxX);
                lbBody.scrollTop = Math.round((d.ry || 0) * maxY);
                setTimeout(() => { lbSuppressScroll = false; }, 40);
              }
            } finally {
              suppressSync = false;
            }
          } else if (d.type === 'ui') {
            suppressSync = true;
            try {
              if (d.action === 'overview' && typeof d.value === 'boolean' && d.value !== overview) {
                toggleOverview(d.value);
              } else if (d.action === 'click' && d.sceneIdx === sceneIdx && Array.isArray(d.path)) {
                const target = resolveBoardPath(d.path);
                if (target) target.click();
              }
            } finally {
              suppressSync = false;
            }
          } else if (d.type === 'state' && typeof d.sceneIdx === 'number') {
            if (d.sceneIdx !== sceneIdx || d.beatIdx !== beatIdx) {
              suppressSync = true;
              try {
                if (d.sceneIdx !== sceneIdx) goToScene(d.sceneIdx, d.beatIdx || 0, false);
                else playBeat(d.beatIdx || 0, false);
              } finally {
                suppressSync = false;
              }
            }
          }
        };
      } catch {
        // Sin servidor activo: sigue funcionando 100% offline
      }
    };
    connect();
  }

  /* ---------------- inicio ---------------- */
  window.addEventListener('DOMContentLoaded', () => {
    fitStage();
    buildWorldMap();
    goToScene(0, 0, true);
    setTimeout(() => {
      playBeat(0, false);
      initLiveSync();
    }, 80);
  });

  window.Engine = { next, prev, goToScene, toggleOverview };
})();
