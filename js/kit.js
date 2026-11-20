/* =========================================================================
   kit.js · Primitivas de dibujo y animación para cada escena (tablero).
   Todas las coordenadas son lógicas sobre un lienzo de 1920 × 1080.
   ========================================================================= */
(function () {
  const W = 1920, H = 1080;
  const NS = 'http://www.w3.org/2000/svg';

  /* ---------- iconos ---------- */
  function I(name, extra) {
    const inner = (window.LUCIDE || {})[name];
    if (!inner) { console.warn('icono no encontrado', name); return ''; }
    const cls = extra && extra.includes('class=') ? '' : 'class="lucide" ';
    return `<svg ${cls}${extra || ''} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
  }
  function L(name, h) {
    const file = name.includes('.') ? name : `${name}.svg`;
    return `<img src="assets/logos/${file}" alt="${name}" draggable="false"${h ? ` style="height:${h}px"` : ''}>`;
  }
  window.I = I;
  window.L = L;

  function div(cls, html) {
    const d = document.createElement('div');
    if (cls) d.className = cls;
    if (html != null) d.innerHTML = html;
    return d;
  }
  function place(el, o) {
    if (o.x != null) el.style.left = o.x + 'px';
    if (o.y != null) el.style.top = o.y + 'px';
    if (o.w != null) el.style.width = o.w + 'px';
    if (o.h != null) el.style.height = o.h + 'px';
    if (o.style) el.style.cssText += ';' + o.style;
  }
  function svgEl(tag, attrs) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }

  /* ---------- geometría de enlaces ---------- */
  const NORMAL = { l: [-1, 0], r: [1, 0], t: [0, -1], b: [0, 1] };

  function roundedPath(pts, r) {
    if (pts.length < 3) return `M${pts[0].x},${pts[0].y} L${pts[1].x},${pts[1].y}`;
    let d = `M${pts[0].x},${pts[0].y}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const p0 = pts[i - 1], p = pts[i], p1 = pts[i + 1];
      const d0 = Math.hypot(p.x - p0.x, p.y - p0.y), d1 = Math.hypot(p1.x - p.x, p1.y - p.y);
      const rr = Math.min(r, d0 / 2, d1 / 2);
      const a = { x: p.x - ((p.x - p0.x) / d0) * rr, y: p.y - ((p.y - p0.y) / d0) * rr };
      const b = { x: p.x + ((p1.x - p.x) / d1) * rr, y: p.y + ((p1.y - p.y) / d1) * rr };
      d += ` L${a.x},${a.y} Q${p.x},${p.y} ${b.x},${b.y}`;
    }
    const last = pts[pts.length - 1];
    return d + ` L${last.x},${last.y}`;
  }

  class Kit {
    constructor(board, scene, engine) {
      this.board = board;
      this.scene = scene;
      this.engine = engine;
      this.content = board.querySelector('.content');
      this.svg = board.querySelector('svg.links');
      this.nodes = board.querySelector('.layer.nodes');
      this.fx = board.querySelector('.layer.fx');
      this.r = {};
      this.loops = [];
      this.cam = { x: W / 2, y: H / 2, s: 1 };
      this.data = {};
    }

    /* ---------- registro ---------- */
    _add(id, el, o, type, layer) {
      (layer || this.nodes).appendChild(el);
      if (id) {
        if (this.r[id]) console.warn('id duplicado', id);
        this.r[id] = { el, o, type };
        el.dataset.id = id;
      }
      if (o.hidden !== false) gsap.set(el, { autoAlpha: 0 });
      return el;
    }
    $(id) {
      if (typeof id !== 'string') return id;
      const r = this.r[id];
      if (!r) throw new Error('Elemento inexistente: ' + id);
      return r.el;
    }
    els(ids) { return [].concat(ids).map((i) => this.$(i)); }
    has(id) { return !!this.r[id]; }

    /* ---------- elementos ---------- */
    box(id, o) {
      const el = div('abs ' + (o.cls || ''), o.html || '');
      place(el, o);
      return this._add(id, el, o, 'box', o.layer === 'fx' ? this.fx : null);
    }
    reg(id, el, hidden) {
      this.r[id] = { el, o: {}, type: 'box' };
      if (hidden) gsap.set(el, { autoAlpha: 0 });
      return el;
    }
    sub(id, parent, cls, html, o = {}) {
      const el = div(cls, html);
      place(el, o);
      this.$(parent).appendChild(el);
      this.r[id] = { el, o, type: 'box' };
      if (o.hidden) gsap.set(el, { autoAlpha: 0 });
      return el;
    }

    node(id, o) {
      const el = div('node' + (o.compact ? ' compact' : '') + (o.cls ? ' ' + o.cls : ''));
      place(el, o);
      const logos = (o.logos || []).map((n) => L(n, o.logoH)).join('') +
        (o.icon ? `<span class="ico" style="${o.iconColor ? 'color:' + o.iconColor + ';' : ''}${o.iconBg ? 'background:' + o.iconBg : ''}">${I(o.icon)}</span>` : '');
      el.innerHTML =
        (o.tag ? `<span class="n-tag"${o.tagColor ? ` style="background:${o.tagColor}"` : ''}>${o.tag}</span>` : '') +
        `<div class="n-top">${logos ? `<div class="n-logos">${logos}</div>` : ''}<div class="n-txt"><div class="n-title">${o.title || ''}</div>${o.sub ? `<div class="n-sub">${o.sub}</div>` : ''}</div></div>` +
        (o.body || '') + `<div class="n-status"></div>`;
      return this._add(id, el, o, 'node');
    }

    group(id, o) {
      const el = div('group' + (o.cls ? ' ' + o.cls : ''));
      place(el, o);
      if (o.label) {
        el.innerHTML = `<div class="g-label">${o.logo ? L(o.logo) : ''}${o.icon ? I(o.icon) : ''}<span>${o.label}</span>${o.small ? `<small>${o.small}</small>` : ''}</div>`;
      }
      if (o.color) el.style.borderColor = o.color;
      if (o.bg) el.style.background = o.bg;
      return this._add(id, el, o, 'group');
    }

    callout(id, o) {
      const el = div('callout ' + (o.variant || ''));
      place(el, o);
      el.innerHTML = (o.head ? `<div class="c-head">${o.icon ? I(o.icon) : ''}${o.head}</div>` : '') + (o.text || '');
      return this._add(id, el, o, 'callout');
    }

    code(id, o) {
      const el = div('code');
      place(el, o);
      const lines = (o.lines || []).map((l) => `<span class="ln">${l || ' '}</span>`).join('');
      el.innerHTML = (o.title !== false ? `<div class="cd-head"><i></i><i></i><i></i><span>${o.title || ''}</span></div>` : '') + `<pre${o.fs ? ` style="font-size:${o.fs}px"` : ''}>${lines}</pre>`;
      if (o.typed) gsap.set(el.querySelectorAll('.ln'), { autoAlpha: 0 });
      return this._add(id, el, o, 'code');
    }

    browser(id, o) {
      const el = div('browser');
      place(el, o);
      el.innerHTML = `<div class="bw-bar"><i></i><i></i><i></i><div class="bw-url">${I('lock')}<span>${o.url || ''}</span></div></div><div class="bw-body">${o.html || ''}</div>`;
      this._add(id, el, o, 'browser');
      return el;
    }
    body(id) { return this.$(id).querySelector('.bw-body'); }

    /* ---------- enlaces ---------- */
    _side(a, b) {
      const ra = this.r[a].o, rb = typeof b === 'string' ? this.r[b].o : { x: b.x, y: b.y, w: 0, h: 0 };
      const dx = rb.x + rb.w / 2 - (ra.x + ra.w / 2), dy = rb.y + rb.h / 2 - (ra.y + ra.h / 2);
      if (Math.abs(dx) * 0.75 > Math.abs(dy)) return dx > 0 ? 'r' : 'l';
      return dy > 0 ? 'b' : 't';
    }
    anchor(id, side) {
      const o = this.r[id].o;
      const s = side[0];
      const f = side.length > 1 ? parseFloat(side.slice(1)) / 100 : 0.5;
      switch (s) {
        case 'l': return { x: o.x, y: o.y + o.h * f };
        case 'r': return { x: o.x + o.w, y: o.y + o.h * f };
        case 't': return { x: o.x + o.w * f, y: o.y };
        case 'b': return { x: o.x + o.w * f, y: o.y + o.h };
        default: return { x: o.x + o.w / 2, y: o.y + o.h / 2 };
      }
    }
    link(id, a, b, o = {}) {
      let s1 = o.fs, s2 = o.ts;
      if (typeof a === 'string' && !s1) s1 = this._side(a, b);
      if (typeof b === 'string' && !s2) s2 = this._side(b, a);
      s1 = s1 || 'r';
      s2 = s2 || 'l';
      const p1 = typeof a === 'string' ? this.anchor(a, s1) : a;
      const p2 = typeof b === 'string' ? this.anchor(b, s2) : b;
      let d;
      if (o.d) d = o.d;
      else if (o.straight) d = `M${p1.x},${p1.y} L${p2.x},${p2.y}`;
      else if (o.pts) d = roundedPath([p1, ...o.pts, p2], o.r || 20);
      else if (o.orth) {
        const h1 = 'lr'.includes(s1[0]), h2 = 'lr'.includes(s2[0]);
        let pts;
        if (h1 && h2) { const xm = o.mid != null ? o.mid : (p1.x + p2.x) / 2; pts = [p1, { x: xm, y: p1.y }, { x: xm, y: p2.y }, p2]; }
        else if (!h1 && !h2) { const ym = o.mid != null ? o.mid : (p1.y + p2.y) / 2; pts = [p1, { x: p1.x, y: ym }, { x: p2.x, y: ym }, p2]; }
        else if (h1) pts = [p1, { x: p2.x, y: p1.y }, p2];
        else pts = [p1, { x: p1.x, y: p2.y }, p2];
        d = roundedPath(pts, o.r || 22);
      } else {
        const n1 = NORMAL[s1[0]] || [1, 0], n2 = NORMAL[s2[0]] || [-1, 0];
        const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
        const k = Math.max(40, dist * (o.curve != null ? o.curve : 0.42));
        d = `M${p1.x},${p1.y} C${p1.x + n1[0] * k},${p1.y + n1[1] * k} ${p2.x + n2[0] * k},${p2.y + n2[1] * k} ${p2.x},${p2.y}`;
      }
      const path = svgEl('path', { d, class: 'lk' + (o.dashed ? ' dashed' : '') });
      if (o.color) path.style.stroke = o.color;
      if (o.width) path.style.strokeWidth = o.width;
      this.svg.appendChild(path);
      const len = path.getTotalLength();
      const rec = { el: path, o, type: 'link', len, base: o.color || '#cbd5e1' };
      this.r[id] = rec;
      if (o.hidden !== false) {
        if (o.dashed) gsap.set(path, { autoAlpha: 0 });
        else { path.style.strokeDasharray = `${len} ${len}`; path.style.strokeDashoffset = len; }
      }
      if (o.label) {
        const m = path.getPointAtLength(len * (o.labelAt != null ? o.labelAt : 0.5));
        const lb = div('lk-label', o.label);
        lb.style.left = m.x + (o.lx || 0) + 'px';
        lb.style.top = m.y + (o.ly || 0) + 'px';
        if (o.labelColor) { lb.style.color = o.labelColor; lb.style.borderColor = o.labelColor + '55'; }
        this.nodes.appendChild(lb);
        rec.label = lb;
        if (o.hidden !== false) gsap.set(lb, { autoAlpha: 0 });
      }
      return path;
    }

    /* ---------- animación ---------- */
    draw(tl, ids, at, o = {}) {
      [].concat(ids).forEach((id, i) => {
        const r = this.r[id];
        const pos = i === 0 ? at : `<${o.stagger != null ? '+=' + o.stagger : ''}`;
        if (r.o.dashed) tl.to(r.el, { autoAlpha: 1, duration: 0.45 }, pos);
        else tl.to(r.el, { strokeDashoffset: 0, duration: o.dur || 0.65, ease: 'power2.inOut' }, pos);
        if (r.label) tl.to(r.label, { autoAlpha: 1, duration: 0.25 }, '<+0.25');
      });
      return tl;
    }

    show(tl, ids, at, o = {}) {
      const list = [].concat(ids);
      const links = list.filter((id) => typeof id === 'string' && this.r[id] && this.r[id].type === 'link');
      const others = list.filter((id) => !links.includes(id));
      if (others.length) {
        const els = this.els(others);
        tl.fromTo(els,
          { autoAlpha: 0, y: o.y != null ? o.y : 18, x: o.x || 0, scale: o.scale != null ? o.scale : 0.97 },
          { autoAlpha: 1, y: 0, x: 0, scale: 1, duration: o.dur || 0.5, ease: o.ease || 'back.out(1.25)', stagger: o.stagger != null ? o.stagger : 0.08 },
          at);
      }
      if (links.length) this.draw(tl, links, others.length ? '<0.12' : at, o);
      return tl;
    }

    fade(tl, ids, at, o = {}) {
      tl.fromTo(this.els(ids), { autoAlpha: 0 }, { autoAlpha: o.to != null ? o.to : 1, duration: o.dur || 0.4, stagger: o.stagger || 0 }, at);
      return tl;
    }

    hide(tl, ids, at, o = {}) {
      const els = [].concat(ids).map((id) => {
        const r = typeof id === 'string' ? this.r[id] : null;
        return r && r.label ? [r.el, r.label] : [this.$(id)];
      }).flat();
      tl.to(els, { autoAlpha: 0, duration: o.dur || 0.3, stagger: o.stagger || 0, y: o.y || 0 }, at);
      return tl;
    }

    dim(tl, ids, at, v = 0.28) { tl.to(this.els(ids), { autoAlpha: v, duration: 0.35 }, at); return tl; }
    undim(tl, ids, at) { tl.to(this.els(ids), { autoAlpha: 1, duration: 0.35 }, at); return tl; }

    state(tl, ids, cls, at) {
      const els = this.els(ids);
      tl.call(() => els.forEach((el) => {
        el.classList.remove('active', 'ok', 'err', 'warn', 'ai');
        if (cls) cls.split(' ').forEach((c) => el.classList.add(c));
      }), null, at);
      return tl;
    }

    status(tl, id, html, at, color) {
      const el = this.$(id).querySelector('.n-status');
      tl.call(() => { el.innerHTML = html || ''; el.style.color = color || ''; }, null, at);
      return tl;
    }

    pulse(tl, id, at, color, o = {}) {
      const r = this.r[id];
      const ob = r.o;
      const ring = div('ring');
      const pad = o.pad || 4;
      place(ring, { x: ob.x - pad, y: ob.y - pad, w: ob.w + pad * 2, h: ob.h + pad * 2 });
      ring.style.borderRadius = (o.radius || 24) + 'px';
      ring.style.borderColor = color || '#2563eb';
      this.fx.appendChild(ring);
      gsap.set(ring, { autoAlpha: 0, scale: 1 });
      tl.fromTo(ring, { autoAlpha: 0.85, scale: 1 }, { autoAlpha: 0, scale: o.scale || 1.1, duration: 0.75, ease: 'power2.out', immediateRender: false }, at);
      return tl;
    }

    packet(tl, linkId, o = {}) {
      const r = this.r[linkId];
      if (!r) throw new Error('enlace inexistente ' + linkId);
      const path = r.el, len = r.len;
      const color = o.color || '#2563eb';
      const el = div('packet' + (o.cls ? ' ' + o.cls : ''), (o.icon ? I(o.icon) : '') + (o.logo ? L(o.logo) : '') + (o.label ? `<span>${o.label}</span>` : ''));
      el.style.borderColor = color;
      el.style.color = color;
      el.style.boxShadow = `0 10px 24px -8px ${color}88`;
      if (o.bg) el.style.background = o.bg;
      if (o.dot) { el.classList.add('dot'); el.style.background = color; }
      this.fx.appendChild(el);
      const st = { t: o.reverse ? 1 : 0 };
      const put = () => { const p = path.getPointAtLength(st.t * len); gsap.set(el, { x: p.x, y: p.y }); };
      gsap.set(el, { xPercent: -50, yPercent: -50, autoAlpha: 0, scale: 1 });
      put();
      const dur = o.dur || 0.95;
      const sub = gsap.timeline();
      sub.to(el, { autoAlpha: 1, scale: 1, duration: 0.16 }, 0)
        .to(st, { t: o.reverse ? 0 : 1, duration: dur, ease: o.ease || 'power1.inOut', onUpdate: put }, 0);
      if (o.glow !== false) {
        sub.to(path, { stroke: color, strokeWidth: 4, duration: 0.2 }, 0)
          .to(path, { stroke: r.base, strokeWidth: r.o.width || 2.5, duration: 0.45 }, dur + 0.05);
      }
      if (!o.keep) sub.to(el, { autoAlpha: 0, scale: 0.6, duration: 0.18 }, Math.max(0.2, dur - 0.1));
      tl.add(sub, o.at);
      return el;
    }

    interactive(elOrId) {
      const el = this.$(elOrId);
      el.classList.add('interactive');
      el.addEventListener('click', (e) => e.stopPropagation());
      return el;
    }

    lines(tl, id, at, o = {}) {
      const lns = this.$(id).querySelectorAll('.ln');
      const sel = o.from != null ? Array.from(lns).slice(o.from, o.to) : lns;
      tl.fromTo(sel, { autoAlpha: 0, x: -8 }, { autoAlpha: 1, x: 0, duration: 0.28, stagger: o.stagger || 0.09 }, at);
      return tl;
    }

    counter(tl, id, from, to, at, o = {}) {
      const el = this.$(id);
      const st = { v: from };
      const fmt = o.fmt || ((v) => Math.round(v));
      tl.to(st, {
        v: to, duration: o.dur || 0.9, ease: o.ease || 'power1.out',
        onUpdate: () => { el.textContent = fmt(st.v); },
        onComplete: () => { el.textContent = fmt(to); },
      }, at);
      return tl;
    }

    check(tl, ids, at, o = {}) {
      const els = this.els(ids);
      els.forEach((el, i) => {
        tl.call(() => el.classList.add(o.bad ? 'bad' : 'on'), null, i === 0 ? at : `<+=${o.stagger != null ? o.stagger : 0.22}`);
        tl.fromTo(el.querySelector('.bx'), { scale: 0.6 }, { scale: 1, duration: 0.25, ease: 'back.out(3)' }, '<');
      });
      return tl;
    }

    camera(tl, to, at, dur) {
      const c = this.cam, content = this.content;
      const apply = () => {
        content.style.transform = `translate(${W / 2 - c.x * c.s}px, ${H / 2 - c.y * c.s}px) scale(${c.s})`;
      };
      tl.to(c, { x: to.x != null ? to.x : W / 2, y: to.y != null ? to.y : H / 2, s: to.s || 1, duration: dur || 1.0, ease: 'power3.inOut', onUpdate: apply, onComplete: apply }, at);
      return tl;
    }

    loop(t) { this.loops.push(t); return t; }
    destroy() { this.loops.forEach((t) => t.kill()); this.loops = []; }
  }

  /* ---------- ayudas para mini-interfaces, diagramas y evidencias ---------- */
  function escAttr(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;').replace(/</g, '&lt;');
  }

  const H_ = {
    checks(items) {
      return `<div class="checks">${items.map((t) => `<div class="ck"><span class="bx">${I('check')}</span><span>${t}</span></div>`).join('')}</div>`;
    },
    /** Visor clicable para diagramas reales del proyecto en assets/diagrams/ */
    diagram(file, title, desc) {
      const src = `assets/diagrams/${file}`;
      const t = escAttr(title);
      const d = escAttr(desc || '');
      return `
        <div class="diag-frame interactive" onclick="event.stopPropagation();window.openLightbox('${src}','${t}','${d}')">
          <div class="df-bar">
            <span class="df-title">${I('maximize-2')} ${title}</span>
            <span class="df-hint">Clic para ampliar</span>
          </div>
          <div class="df-img-wrap">
            <img src="${src}" alt="${t}" draggable="false">
          </div>
        </div>`;
    },
    /** Slot inteligente de evidencia en assets/evidencias/: muestra imagen real o guía minimalista si aún no existe */
    evidence(file, title, desc) {
      const src = `assets/evidencias/${file}`;
      const t = escAttr(title);
      const d = escAttr(desc || '');
      return `
        <div class="ev-slot interactive" data-src="${src}" onclick="event.stopPropagation();if(!this.classList.contains('is-empty'))window.openLightbox('${src}','${t}','${d}')">
          <div class="ev-bar">
            <span class="ev-title">${I('image')} ${title}</span>
            <span class="ev-file">${file}</span>
          </div>
          <div class="ev-body">
            <img src="${src}" alt="${t}" draggable="false"
                 onload="this.closest('.ev-slot').classList.add('has-img')"
                 onerror="this.style.display='none';this.closest('.ev-slot').classList.add('is-empty')">
            <div class="ev-fallback">
              <div class="ev-fb-ico">${I('image')}</div>
              <div class="ev-fb-t">${title}</div>
              <div class="ev-fb-d">${desc || ''}</div>
              <div class="ev-fb-path">assets/evidencias/${file}</div>
            </div>
            <div class="ev-zoom-tag">${I('maximize-2')} Ampliar captura</div>
          </div>
        </div>`;
    },
    /** Portada cinematográfica minimalista para transiciones de fase */
    phaseCover(phaseNum, phaseTitle, subtitle, topics, accentColor) {
      const col = accentColor || '#2563eb';
      const items = topics.map((t, idx) =>
        `<div class="pc-topic"><span class="pc-idx" style="color:${col}">${String(idx + 1).padStart(2, '0')}</span><span>${t}</span></div>`
      ).join('');
      return `
        <div class="phase-cover">
          <div class="pc-left">
            <div class="pc-kicker" style="color:${col}">
              FASE ${phaseNum} · FLEETOPS TELEMETRÍA Y RUTAS
            </div>
            <div class="pc-title">${phaseTitle}</div>
            <div class="pc-sub">${subtitle}</div>
            <div class="pc-line" style="background:${col}"></div>
          </div>
          <div class="pc-right">
            <div class="pc-card">
              <div class="pc-card-h">Contenido de la fase</div>
              ${items}
            </div>
          </div>
        </div>`;
    },
  };

  window.Hx = H_;
  window.Kit = Kit;
})();
