/* =========================================================================
   Escena 04 (s02) · Flujo Visual en Producción y Procesos BPMN
   3 Procesos claros con animaciones paso a paso:
     1. Iniciar Ruta (POST /route/start · HU-01)
     2. Finalizar Ruta (POST /route · HU-03)
     3. Incidente Grave (SQS severe_incident_reported_event · HU-04)
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's02',
  num: '02',
  phase: 'Introducción',
  kicker: 'Operación en Producción · Procesos BPMN',
  title: 'Flujo Visual en Producción y Procesos BPMN',
  sub: 'Simulación animada paso a paso de nuestros 3 flujos principales: iniciar ruta, finalizar ruta e interrupción por incidente.',
  pos: { x: 2400, y: 0 },
  beats: [
    {
      caption: '<b>Proceso 1 · Iniciar Ruta:</b> el conductor inicia desde su móvil, pasa por el API Gateway, validamos Asignaciones y Vehículos, guardamos en PostgreSQL y publicamos en AWS SNS/SQS.',
      run(kit, tl, at) {
        kit.box('tabs', {
          x: 84, y: 168, w: 1752, h: 52,
          html: `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:12px">
              <div class="seg-tabs interactive" id="s02-tabs">
                <button class="seg-tab active" data-p="start">1 · Iniciar Ruta (POST /route/start)</button>
                <button class="seg-tab" data-p="finish">2 · Finalizar Ruta (POST /route)</button>
                <button class="seg-tab" data-p="incident">3 · Incidente Grave (SQS · HU-04)</button>
              </div>
              <div style="display:flex;gap:8px" class="interactive">
                <button class="action-btn" id="s02-replay" style="padding:8px 14px">${window.I('rotate-ccw')} Repetir flujo</button>
                <button class="action-btn ghost" onclick="window.openLightbox('assets/diagrams/proceso_5.svg','BPMN · Ciclo de Rutas','Flujo BPMN de inicio y finalización de rutas (Telemetría)')">${window.I('maximize-2')} Ver BPMN · Rutas</button>
                <button class="action-btn ghost" onclick="window.openLightbox('assets/diagrams/proceso_2by.svg','BPMN · Incidente Grave (2B)','Flujo BPMN de reporte de siniestro grave e interrupción de ruta')">${window.I('maximize-2')} Ver BPMN · Incidentes</button>
              </div>
            </div>`,
        });

        kit.box('stageBox', {
          x: 84, y: 234, w: 1752, h: 682,
          html: `
            <div class="s02-stage" id="s02-stage">
              <div class="s02-narr">
                <div class="s02-narr-left">
                  <span class="s02-step-badge" id="s02-badge">PASO 1 / 6</span>
                  <span class="s02-step-title" id="s02-ntitle">Preparando flujo...</span>
                  <span class="s02-step-desc" id="s02-ndesc"></span>
                </div>
                <span class="mono" id="s02-evtag" style="font-size:12px;font-weight:700;color:var(--navy);background:#fff;border:1px solid var(--line);padding:6px 11px;border-radius:8px;flex:none"></span>
              </div>
              <div class="s02-canvas-wrap" id="s02-canvas"></div>
              <div class="s02-footer">
                <div class="s02-pills interactive" id="s02-pills"></div>
                <div class="s02-legend">
                  <span class="s02-lg-item"><i class="s02-lg-sw" style="background:#eff6ff;border:1.5px solid #2563eb"></i>Nuestro MS (Grupo 06)</span>
                  <span class="s02-lg-item"><i class="s02-lg-sw" style="background:#f8fafc;border:1.5px dashed #94a3b8"></i>Externo / Simulado</span>
                  <span class="s02-lg-item"><i class="s02-lg-sw" style="background:#fffbeb;border:1.5px solid #f59e0b"></i>AWS SNS / SQS</span>
                </div>
              </div>
            </div>`,
        });

        kit.show(tl, ['tabs', 'stageBox'], at, { stagger: 0.08 });

        /* ---------------- Helpers SVG y Animación Lenta ---------------- */
        const SVG_NS = 'http://www.w3.org/2000/svg';
        const defsHtml = `
          <defs>
            <filter id="s02-sh" x="-12%" y="-12%" width="124%" height="130%">
              <feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#0f172a" flood-opacity="0.07"/>
            </filter>
            <marker id="arr-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
              <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#94a3b8"/>
            </marker>
            <marker id="arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
              <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#2563eb"/>
            </marker>
            <marker id="arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
              <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#059669"/>
            </marker>
            <marker id="arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
              <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#d97706"/>
            </marker>
            <marker id="arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
              <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#dc2626"/>
            </marker>
            <marker id="arr-violet" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
              <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#7c3aed"/>
            </marker>
          </defs>`;

        // Ilustración minimalista de persona sosteniendo su celular
        function personWithPhoneSvg({ x, y, btnColor, btnText, topSub, idPrefix, badgeText }) {
          return `
            <g transform="translate(${x},${y})">
              <!-- Fondo suave -->
              <rect x="0" y="0" width="206" height="278" rx="20" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>
              <!-- Sombra del piso -->
              <ellipse cx="64" cy="216" rx="34" ry="7" fill="#e2e8f0"/>
              <!-- Personita minimalista -->
              <g id="${idPrefix}-person">
                <!-- Cabeza -->
                <circle cx="56" cy="96" r="19" fill="#1e293b"/>
                <circle cx="56" cy="94" r="16" fill="#0f2942"/>
                <!-- Torso redondeado -->
                <path d="M 28 164 C 28 134, 40 122, 56 122 C 72 122, 84 134, 84 164 L 84 186 C 84 192, 79 196, 73 196 L 39 196 C 33 196, 28 192, 28 186 Z" fill="#2563eb"/>
                <!-- Cuello / detalle chaleco -->
                <path d="M 48 122 L 56 135 L 64 122" fill="none" stroke="#bfdbfe" stroke-width="2.5" stroke-linecap="round"/>
                <!-- Piernas -->
                <rect x="38" y="192" width="13" height="22" rx="6" fill="#0f172a"/>
                <rect x="61" y="192" width="13" height="22" rx="6" fill="#0f172a"/>
                <!-- Brazo extendido tocando el celular -->
                <path d="M 76 144 Q 94 148 106 154" fill="none" stroke="#1d4ed8" stroke-width="9" stroke-linecap="round"/>
                <circle cx="107" cy="154" r="5" fill="#fde68a" stroke="#0f172a" stroke-width="1.2"/>
              </g>

              <!-- Smartphone minimalista -->
              <g id="${idPrefix}-phone" filter="url(#s02-sh)">
                <rect x="96" y="34" width="96" height="184" rx="16" fill="#0f172a"/>
                <rect x="102" y="42" width="84" height="168" rx="11" fill="#ffffff"/>
                <!-- Notch -->
                <rect x="128" y="45" width="32" height="5" rx="2.5" fill="#0f172a"/>
                <!-- Header app -->
                <rect x="102" y="54" width="84" height="22" fill="#f1f5f9"/>
                <text x="144" y="68" text-anchor="middle" font-family="Inter,sans-serif" font-size="8.5" font-weight="800" fill="#0f2942">FleetOps App</text>
                <!-- Badge unidad -->
                <rect x="112" y="83" width="64" height="18" rx="5" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1"/>
                <text x="144" y="95" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8.5" font-weight="700" fill="#1d4ed8">${badgeText}</text>
                <!-- Info dinámica -->
                <text id="${idPrefix}-phone-sub" x="144" y="117" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="7.8" font-weight="600" fill="#64748b">${topSub}</text>
                <text id="${idPrefix}-phone-st" x="144" y="133" text-anchor="middle" font-family="Inter,sans-serif" font-size="8.5" font-weight="700" fill="#0f172a">Listo para enviar</text>
                <!-- Botón CTA del celular -->
                <rect id="${idPrefix}-phone-btn" x="109" y="148" width="70" height="28" rx="8" fill="${btnColor}"/>
                <text id="${idPrefix}-phone-btntxt" x="144" y="165" text-anchor="middle" font-family="Inter,sans-serif" font-size="8.5" font-weight="700" fill="#ffffff">${btnText}</text>
                <!-- Indicador inferior -->
                <rect x="128" y="200" width="32" height="3.5" rx="2" fill="#cbd5e1"/>
                <!-- Ripple de toque -->
                <circle id="${idPrefix}-tap" cx="144" cy="162" r="8" fill="none" stroke="${btnColor}" stroke-width="3" opacity="0"/>
              </g>

              <text x="103" y="246" text-anchor="middle" font-family="Inter,sans-serif" font-size="13.5" font-weight="800" fill="#0f172a">Conductor</text>
              <text x="103" y="263" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="10.5" font-weight="600" fill="#64748b">App Móvil · JWT</text>
            </g>`;
        }

        // Ilustración minimalista de carro accidentado + persona reportando desde el móvil
        function crashedCarAndPersonSvg() {
          return `
            <g transform="translate(46,98)">
              <rect x="0" y="0" width="274" height="368" rx="18" fill="#ffffff" stroke="#fecaca" stroke-width="1.5" filter="url(#s02-sh)"/>
              <!-- Carretera -->
              <rect x="14" y="218" width="246" height="40" rx="10" fill="#f1f5f9"/>
              <line x1="28" y1="238" x2="246" y2="238" stroke="#cbd5e1" stroke-width="2.5" stroke-dasharray="10 8"/>

              <!-- Carro minimalista accidentado (ligeramente inclinado) -->
              <g id="f3-car" transform="translate(30,136) rotate(-5 72 46)">
                <!-- Sombra -->
                <ellipse cx="76" cy="84" rx="68" ry="8" fill="#cbd5e1" opacity="0.65"/>
                <!-- Carrocería -->
                <path d="M 14 54 L 26 24 C 30 16, 40 12, 54 12 L 104 12 C 118 12, 128 18, 136 30 L 152 40 C 160 44, 164 50, 164 58 L 164 70 C 164 75, 159 78, 153 78 L 18 78 C 12 78, 8 74, 8 68 L 8 60 C 8 56, 11 54, 14 54 Z" fill="#1e293b"/>
                <!-- Ventanas -->
                <path d="M 35 24 L 68 24 L 68 46 L 26 46 Z" fill="#93c5fd"/>
                <path d="M 76 24 L 106 24 L 122 46 L 76 46 Z" fill="#bfdbfe"/>
                <!-- Franja FleetOps -->
                <rect x="14" y="54" width="136" height="6" rx="3" fill="#3b82f6"/>
                <!-- Placa / unidad -->
                <text x="58" y="71" font-family="JetBrains Mono,monospace" font-size="8.5" font-weight="700" fill="#e2e8f0">VEH-501</text>
                <!-- Ruedas -->
                <circle cx="42" cy="78" r="14" fill="#0f172a" stroke="#e2e8f0" stroke-width="3"/>
                <circle cx="42" cy="78" r="5" fill="#94a3b8"/>
                <circle cx="130" cy="78" r="14" fill="#0f172a" stroke="#e2e8f0" stroke-width="3"/>
                <circle cx="130" cy="78" r="5" fill="#94a3b8"/>
                <!-- Destello de impacto en el frente -->
                <g id="f3-impact" transform="translate(160,44)">
                  <path d="M 0 -18 L 5 -6 L 18 -10 L 9 1 L 20 10 L 6 8 L 3 20 L -3 8 L -14 11 L -6 0 L -15 -9 L -3 -5 Z" fill="#ef4444" opacity="0.92"/>
                  <circle cx="1" cy="1" r="4.5" fill="#fef08a"/>
                </g>
                <!-- Humo minimalista -->
                <g id="f3-smoke" opacity="0.75">
                  <circle cx="146" cy="18" r="8" fill="#cbd5e1"/>
                  <circle cx="158" cy="6" r="11" fill="#e2e8f0"/>
                  <circle cx="171" cy="-5" r="7" fill="#f1f5f9"/>
                </g>
              </g>

              <!-- Triángulo de emergencia en la vía -->
              <g id="f3-hazard" transform="translate(216,196)">
                <polygon points="18,0 36,30 0,30" fill="#fef2f2" stroke="#dc2626" stroke-width="3" stroke-linejoin="round"/>
                <line x1="18" y1="10" x2="18" y2="19" stroke="#dc2626" stroke-width="2.8" stroke-linecap="round"/>
                <circle cx="18" cy="24" r="1.8" fill="#dc2626"/>
              </g>

              <!-- Separador y Conductor reportando desde su móvil -->
              <line x1="20" y1="274" x2="254" y2="274" stroke="#f1f5f9" stroke-width="1.5"/>
              <g transform="translate(26,284)">
                <!-- Persona -->
                <circle cx="24" cy="18" r="11" fill="#0f2942"/>
                <path d="M 8 60 C 8 42, 15 34, 24 34 C 33 34, 40 42, 40 60 Z" fill="#2563eb"/>
                <path d="M 36 44 Q 48 44 56 42" fill="none" stroke="#1d4ed8" stroke-width="5.5" stroke-linecap="round"/>
                <!-- Móvil reportando -->
                <rect x="54" y="6" width="164" height="60" rx="12" fill="#0f172a"/>
                <rect x="58" y="10" width="156" height="52" rx="9" fill="#fff"/>
                <rect x="66" y="17" width="140" height="22" rx="6" fill="#dc2626" id="f3-rep-btn"/>
                <text x="136" y="31.5" text-anchor="middle" font-family="Inter,sans-serif" font-size="9.5" font-weight="700" fill="#ffffff">⚠ Reportar Siniestro Grave</text>
                <text id="f3-rep-st" x="136" y="53" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8.5" font-weight="600" fill="#64748b">Vehículo detenido · km 7.8</text>
                <circle id="f3-tap" cx="136" cy="28" r="7" fill="none" stroke="#dc2626" stroke-width="2.5" opacity="0"/>
              </g>

              <text x="137" y="42" text-anchor="middle" font-family="Inter,sans-serif" font-size="14" font-weight="800" fill="#991b1b">Accidente en Ruta</text>
              <text x="137" y="60" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="10.5" font-weight="600" fill="#64748b">El conductor reporta el siniestro</text>
            </g>`;
        }

        // Tarjeta reutilizable dentro del SVG
        function svgCard({ id, x, y, w, h, title, sub, badge, badgeBg, badgeCol, accent, dashed, bg, stId, stText, extra }) {
          const stroke = dashed ? '#94a3b8' : '#cbd5e1';
          const dashAttr = dashed ? 'stroke-dasharray="6 5"' : '';
          const fill = bg || '#ffffff';
          const bar = accent && !dashed ? `<rect x="${x}" y="${y}" width="6" height="${h}" rx="3" fill="${accent}"/>` : '';
          const badgeEl = badge ? `
            <g transform="translate(${x + 12},${y - 11})">
              <rect x="0" y="0" width="${Math.max(82, badge.length * 6.8 + 16)}" height="21" rx="6" fill="${badgeBg || '#0f2942'}"/>
              <text x="${Math.max(82, badge.length * 6.8 + 16) / 2}" y="14" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.5" font-weight="700" fill="${badgeCol || '#ffffff'}">${badge}</text>
            </g>` : '';
          const stEl = stId ? `
            <rect id="${stId}-bg" x="${x + 14}" y="${y + h - 32}" width="${w - 28}" height="22" rx="6" fill="#f1f5f9"/>
            <text id="${stId}" x="${x + 22}" y="${y + h - 17.5}" font-family="JetBrains Mono,monospace" font-size="10.5" font-weight="700" fill="#475569">${stText || ''}</text>` : '';
          return `
            <g id="${id}" class="s02-node">
              <rect class="s02-ring" x="${x - 4}" y="${y - 4}" width="${w + 8}" height="${h + 8}" rx="18" fill="none" stroke="${accent || '#2563eb'}" stroke-width="3" opacity="0"/>
              <rect class="s02-bg" x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${fill}" stroke="${stroke}" stroke-width="1.6" ${dashAttr} filter="url(#s02-sh)"/>
              ${bar}
              ${badgeEl}
              <text x="${x + 16}" y="${y + (badge ? 34 : 28)}" font-family="Inter,sans-serif" font-size="15.5" font-weight="800" fill="#0f172a">${title}</text>
              ${sub ? `<text x="${x + 16}" y="${y + (badge ? 53 : 47)}" font-family="JetBrains Mono,monospace" font-size="11" font-weight="600" fill="#64748b">${sub}</text>` : ''}
              ${extra || ''}
              ${stEl}
            </g>`;
        }

        // Animación lenta y fluida de paquete con etiqueta viajando sobre un <path> SVG
        function createPacket(svg, pathId, label, color) {
          const g = document.createElementNS(SVG_NS, 'g');
          g.setAttribute('class', 's02-pkt');
          const tw = Math.max(76, label.length * 7.2 + 22);
          g.innerHTML = `
            <rect x="${-tw / 2}" y="-14" width="${tw}" height="28" rx="14" fill="#ffffff" stroke="${color}" stroke-width="2.2" filter="url(#s02-sh)"/>
            <circle cx="${-tw / 2 + 12}" cy="0" r="4" fill="${color}"/>
            <text x="5" y="4" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="11" font-weight="700" fill="${color}">${label}</text>`;
          svg.querySelector('.s02-fx').appendChild(g);
          gsap.set(g, { opacity: 0 });
          return g;
        }

        function travel(flowTl, svg, pathId, label, color, atTime, dur = 1.35, reverse = false) {
          const path = svg.querySelector('#' + pathId);
          if (!path) return;
          const len = path.getTotalLength();
          const pkt = createPacket(svg, pathId, label, color);
          const st = { t: reverse ? 1 : 0 };
          const move = () => {
            const p = path.getPointAtLength(st.t * len);
            pkt.setAttribute('transform', `translate(${p.x.toFixed(1)},${p.y.toFixed(1)})`);
          };
          move();
          const baseStroke = path.getAttribute('stroke') || '#cbd5e1';
          const baseW = path.getAttribute('stroke-width') || '2.2';
          flowTl.to(path, { attr: { stroke: color, 'stroke-width': 3.6 }, duration: 0.2 }, atTime);
          flowTl.to(pkt, { opacity: 1, duration: 0.18 }, atTime);
          flowTl.to(st, { t: reverse ? 0 : 1, duration: dur, ease: 'power1.inOut', onUpdate: move }, atTime);
          flowTl.to(pkt, { opacity: 0, duration: 0.22 }, atTime + dur - 0.16);
          flowTl.to(path, { attr: { stroke: baseStroke, 'stroke-width': baseW }, duration: 0.4 }, atTime + dur + 0.05);
        }

        function highlightNode(flowTl, svg, nodeId, color, atTime, hold = 1.6) {
          const g = svg.querySelector('#' + nodeId);
          if (!g) return;
          const ring = g.querySelector('.s02-ring');
          const bg = g.querySelector('.s02-bg');
          if (ring) {
            flowTl.to(ring, { attr: { stroke: color }, opacity: 0.85, duration: 0.25 }, atTime);
            if (hold > 0) flowTl.to(ring, { opacity: 0, duration: 0.45 }, atTime + hold);
          }
          if (bg) {
            flowTl.to(bg, { attr: { stroke: color }, duration: 0.25 }, atTime);
          }
        }

        function setStatus(flowTl, svg, stId, text, color, bgColor, atTime) {
          const txt = svg.querySelector('#' + stId);
          const bg = svg.querySelector('#' + stId + '-bg');
          flowTl.call(() => {
            if (txt) {
              txt.textContent = text;
              if (color) txt.setAttribute('fill', color);
            }
            if (bg && bgColor) bg.setAttribute('fill', bgColor);
          }, null, atTime);
        }

        function setText(flowTl, svg, elId, text, color, atTime) {
          const el = svg.querySelector('#' + elId);
          flowTl.call(() => {
            if (!el) return;
            el.textContent = text;
            if (color) el.setAttribute('fill', color);
          }, null, atTime);
        }

        function pulseTap(flowTl, svg, tapId, atTime) {
          const c = svg.querySelector('#' + tapId);
          if (!c) return;
          flowTl.fromTo(c, { attr: { r: 6 }, opacity: 0.95 }, { attr: { r: 24 }, opacity: 0, duration: 0.7, ease: 'power2.out' }, atTime);
        }

        /* =================================================================
           DEFINICIÓN DE LOS 3 PROCESOS (SVG + COREOGRAFÍA LENTA PASO A PASO)
           ================================================================= */
        const FLOWS = {
          /* ---------- PROCESO 1: INICIAR RUTA ---------- */
          start: {
            accent: '#2563eb',
            eventTag: 'POST /route/start → route_started_event (SNS/SQS)',
            steps: [
              { short: 'Móvil → Gateway', title: 'Conductor inicia la ruta desde su celular', desc: 'Toca "Iniciar Ruta"; la petición pasa por el API Gateway (simulado) hacia nuestro endpoint POST /route/start.' },
              { short: 'Validar REST', title: 'Consultas síncronas a Asignaciones y Vehículos', desc: 'Validamos que la asignación exista y esté PENDIENTE, y obtenemos odómetro (km) y ubicación actual del vehículo.' },
              { short: 'Guardar BD', title: 'Persistencia en nuestra BD (PostgreSQL / Supabase)', desc: 'Guardamos la ruta EN_CURSO con odómetro y ubicación inicial, y registramos route_started_event en outbox_events.' },
              { short: 'Publicar SNS', title: 'Outbox Worker publica en AWS SNS', desc: 'El evento viaja de forma garantizada al tópico SNS fleetops-events llevando ruta, odómetro inicial y coordenadas.' },
              { short: 'Fan-out SQS', title: 'AWS SNS distribuye a colas AWS SQS', desc: 'SNS replica automáticamente el mensaje en las colas SQS independientes de cada microservicio suscriptor.' },
              { short: 'Suscriptores', title: 'Asignaciones, Vehículos, Combustible y Reportes escuchan', desc: 'Asignaciones y Vehículos actualizan sus estados; Combustible y Reportes reciben toda la información en vivo (ECST).' },
            ],
            renderSvg() {
              return `
                <svg viewBox="0 0 1752 548" xmlns="${SVG_NS}">
                  ${defsHtml}

                  <!-- ZONA PROPIA: NUESTRO MICROSERVICIO -->
                  <rect x="492" y="160" width="600" height="366" rx="20" fill="#f4f8ff" stroke="#3b82f6" stroke-width="2"/>
                  <rect x="514" y="146" width="372" height="26" rx="8" fill="#1d4ed8"/>
                  <text x="700" y="163" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="11" font-weight="700" fill="#ffffff">NUESTRO MICROSERVICIO · TELEMETRÍA Y RUTAS (G06)</text>

                  <!-- ZONA AWS SNS + SQS -->
                  <rect x="1136" y="102" width="218" height="378" rx="18" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.8"/>
                  <rect x="1166" y="88" width="158" height="26" rx="8" fill="#d97706"/>
                  <text x="1245" y="105" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="11" font-weight="700" fill="#ffffff">AWS SNS  →  AWS SQS</text>

                  <!-- TÍTULO SUSCRIPTORES -->
                  <text x="1572" y="28" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="11" font-weight="700" fill="#475569">ESCUCHAN route_started_event (SQS)</text>

                  <!-- ENLACES (CAPA INFERIOR) -->
                  <g class="s02-links" fill="none">
                    <path id="f1-l-mg" d="M 230 296 L 272 296" stroke="#cbd5e1" stroke-width="2.4" marker-end="url(#arr-slate)"/>
                    <path id="f1-l-ga" d="M 448 296 L 514 296" stroke="#cbd5e1" stroke-width="2.4" marker-end="url(#arr-slate)"/>
                    <!-- REST Síncrono: FastAPI <-> Asignaciones -->
                    <path id="f1-l-asig-req" d="M 604 202 L 604 120" stroke="#93c5fd" stroke-width="2.2" marker-end="url(#arr-blue)"/>
                    <path id="f1-l-asig-res" d="M 648 120 L 648 202" stroke="#93c5fd" stroke-width="2.2" stroke-dasharray="5 4" marker-end="url(#arr-blue)"/>
                    <!-- REST Síncrono: FastAPI <-> Vehículos -->
                    <path id="f1-l-veh-req" d="M 712 202 C 712 146, 902 162, 902 120" stroke="#6ee7b7" stroke-width="2.2" marker-end="url(#arr-green)"/>
                    <path id="f1-l-veh-res" d="M 946 120 C 946 176, 750 156, 750 202" stroke="#6ee7b7" stroke-width="2.2" stroke-dasharray="5 4" marker-end="url(#arr-green)"/>
                    <!-- FastAPI -> BD -> Outbox -->
                    <path id="f1-l-adb" d="M 772 296 L 808 296" stroke="#93c5fd" stroke-width="2.4" marker-end="url(#arr-blue)"/>
                    <path id="f1-l-dbo" d="M 939 384 L 939 412" stroke="#fcd34d" stroke-width="2.4" marker-end="url(#arr-amber)"/>
                    <!-- Outbox -> AWS SNS -->
                    <path id="f1-l-osns" d="M 1070 458 C 1116 458, 1106 206, 1154 206" stroke="#fcd34d" stroke-width="2.6" stroke-dasharray="6 5" marker-end="url(#arr-amber)"/>
                    <!-- SNS -> SQS -->
                    <path id="f1-l-ss" d="M 1245 270 L 1245 322" stroke="#f59e0b" stroke-width="2.8" marker-end="url(#arr-amber)"/>
                    <!-- SQS -> 4 Suscriptores -->
                    <path id="f1-l-s1" d="M 1336 376 C 1384 376, 1372 93, 1418 93" stroke="#cbd5e1" stroke-width="2.2" stroke-dasharray="6 5" marker-end="url(#arr-slate)"/>
                    <path id="f1-l-s2" d="M 1336 382 C 1382 382, 1378 213, 1418 213" stroke="#cbd5e1" stroke-width="2.2" stroke-dasharray="6 5" marker-end="url(#arr-slate)"/>
                    <path id="f1-l-s3" d="M 1336 388 C 1380 388, 1378 333, 1418 333" stroke="#cbd5e1" stroke-width="2.2" stroke-dasharray="6 5" marker-end="url(#arr-slate)"/>
                    <path id="f1-l-s4" d="M 1336 394 C 1380 394, 1378 453, 1418 453" stroke="#cbd5e1" stroke-width="2.2" stroke-dasharray="6 5" marker-end="url(#arr-slate)"/>
                  </g>

                  <!-- PERSONA + MÓVIL -->
                  ${personWithPhoneSvg({
                    x: 24, y: 156, btnColor: '#2563eb', btnText: '▶ Iniciar Ruta',
                    topSub: 'Asig #f47a', idPrefix: 'f1', badgeText: 'VEH-501',
                  })}

                  <!-- API GATEWAY (SIMULADO) -->
                  ${svgCard({
                    id: 'f1-n-gw', x: 272, y: 218, w: 176, h: 156,
                    badge: 'EXTERNO · SIMULADO', badgeBg: '#64748b',
                    title: 'API Gateway', sub: 'Valida JWT · Enruta',
                    dashed: true, bg: '#f8fafc', accent: '#475569',
                    stId: 'f1-gw-st', stText: 'En espera...',
                    extra: `<text x="288" y="302" font-family="Inter,sans-serif" font-size="11" fill="#64748b">No está a cargo nuestro,</text><text x="288" y="317" font-family="Inter,sans-serif" font-size="11" fill="#64748b">se simula para el flujo.</text>`,
                  })}

                  <!-- CONSULTAS SÍNCRONAS EXTERNAS (ARRIBA) -->
                  ${svgCard({
                    id: 'f1-n-asig-r', x: 506, y: 20, w: 266, h: 100,
                    badge: 'EXTERNO · REST', badgeBg: '#475569',
                    title: 'MS Asignaciones', sub: 'GET /asignaciones/{id}',
                    dashed: true, bg: '#ffffff', accent: '#2563eb',
                    stId: 'f1-asig-r-st', stText: '¿Existe y PENDIENTE?',
                  })}
                  ${svgCard({
                    id: 'f1-n-veh-r', x: 806, y: 20, w: 280, h: 100,
                    badge: 'EXTERNO · REST', badgeBg: '#475569',
                    title: 'MS Vehículos', sub: 'GET /vehiculos/{id}',
                    dashed: true, bg: '#ffffff', accent: '#059669',
                    stId: 'f1-veh-r-st', stText: 'Odómetro y ubicación',
                  })}

                  <!-- SERVIDORES FASTAPI -->
                  ${svgCard({
                    id: 'f1-n-api', x: 514, y: 202, w: 258, h: 300,
                    badge: 'POST /route/start', badgeBg: '#2563eb',
                    title: 'Servidores FastAPI', sub: 'MS Telemetría · Clean Arch',
                    accent: '#2563eb',
                    stId: 'f1-api-st', stText: 'Esperando solicitud...',
                    extra: `
                      <g transform="translate(530,278)">
                        <rect x="0" y="0" width="226" height="44" rx="9" fill="#f8fafc" stroke="#e2e8f0"/>
                        <text x="10" y="18" font-family="Inter,sans-serif" font-size="11.5" font-weight="700" fill="#0f2942">1. Valida asignación</text>
                        <text x="10" y="34" font-family="JetBrains Mono,monospace" font-size="10" fill="#64748b">Verifica estado PENDIENTE</text>
                        <rect x="0" y="54" width="226" height="44" rx="9" fill="#f8fafc" stroke="#e2e8f0"/>
                        <text x="10" y="72" font-family="Inter,sans-serif" font-size="11.5" font-weight="700" fill="#0f2942">2. Lee vehículo</text>
                        <text x="10" y="88" font-family="JetBrains Mono,monospace" font-size="10" fill="#64748b">Odómetro (km) + GPS actual</text>
                        <rect x="0" y="108" width="226" height="44" rx="9" fill="#f8fafc" stroke="#e2e8f0"/>
                        <text x="10" y="126" font-family="Inter,sans-serif" font-size="11.5" font-weight="700" fill="#0f2942">3. Transacción ACID</text>
                        <text x="10" y="142" font-family="JetBrains Mono,monospace" font-size="10" fill="#64748b">Guarda ruta + Outbox</text>
                      </g>`,
                  })}

                  <!-- BASE DE DATOS POSTGRESQL / SUPABASE -->
                  <g id="f1-n-db" class="s02-node">
                    <rect class="s02-ring" x="804" y="198" width="270" height="190" rx="18" fill="none" stroke="#2563eb" stroke-width="3" opacity="0"/>
                    <rect class="s02-bg" x="808" y="202" width="262" height="182" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.6" filter="url(#s02-sh)"/>
                    <path d="M 808 216 Q 808 202 822 202 L 1056 202 Q 1070 202 1070 216 L 1070 236 L 808 236 Z" fill="#0f2942"/>
                    <text x="822" y="223" font-family="JetBrains Mono,monospace" font-size="11.5" font-weight="700" fill="#ffffff">PostgreSQL · Nuestra BD</text>
                    <text x="822" y="255" font-family="JetBrains Mono,monospace" font-size="10" font-weight="700" fill="#64748b">TABLA: routes</text>
                    <text x="822" y="274" font-family="JetBrains Mono,monospace" font-size="11" fill="#475569">estado:</text>
                    <text id="f1-db-est" x="886" y="274" font-family="JetBrains Mono,monospace" font-size="11.5" font-weight="800" fill="#94a3b8">—</text>
                    <text x="822" y="293" font-family="JetBrains Mono,monospace" font-size="11" fill="#475569">odómetro:</text>
                    <text id="f1-db-odo" x="894" y="293" font-family="JetBrains Mono,monospace" font-size="11" font-weight="700" fill="#94a3b8">—</text>
                    <text x="822" y="312" font-family="JetBrains Mono,monospace" font-size="11" fill="#475569">origen:</text>
                    <text id="f1-db-loc" x="880" y="312" font-family="JetBrains Mono,monospace" font-size="10.5" font-weight="700" fill="#94a3b8">—</text>
                    <line x1="820" y1="326" x2="1058" y2="326" stroke="#e2e8f0"/>
                    <text x="822" y="344" font-family="JetBrains Mono,monospace" font-size="10" font-weight="700" fill="#b45309">TABLA: outbox_events</text>
                    <rect id="f1-db-out-bg" x="820" y="352" width="238" height="22" rx="6" fill="#f1f5f9"/>
                    <text id="f1-db-out" x="828" y="366.5" font-family="JetBrains Mono,monospace" font-size="10" font-weight="700" fill="#64748b">Sin eventos pendientes</text>
                  </g>

                  <!-- OUTBOX WORKER -->
                  ${svgCard({
                    id: 'f1-n-out', x: 808, y: 412, w: 262, h: 90,
                    title: 'Outbox Worker', sub: 'Publica hacia AWS SNS',
                    accent: '#f59e0b',
                    stId: 'f1-out-st', stText: 'Esperando outbox...',
                  })}

                  <!-- AWS SNS & AWS SQS -->
                  ${svgCard({
                    id: 'f1-n-sns', x: 1154, y: 142, w: 182, h: 128,
                    badge: 'PUB / SUB', badgeBg: '#f59e0b',
                    title: 'AWS SNS', sub: 'fleetops-events',
                    accent: '#f59e0b',
                    stId: 'f1-sns-st', stText: 'Tópico de eventos',
                    extra: `<text x="1170" y="212" font-family="Inter,sans-serif" font-size="11" fill="#64748b">Recibe evento y lo</text><text x="1170" y="226" font-family="Inter,sans-serif" font-size="11" fill="#64748b">difunde (Fan-out).</text>`,
                  })}
                  <rect x="1208" y="284" width="74" height="20" rx="6" fill="#fef3c7" stroke="#fcd34d"/>
                  <text x="1245" y="297.5" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.5" font-weight="700" fill="#b45309">Fan-out</text>

                  ${svgCard({
                    id: 'f1-n-sqs', x: 1154, y: 322, w: 182, h: 136,
                    badge: 'COLAS', badgeBg: '#d97706',
                    title: 'AWS SQS', sub: 'Entrega asíncrona',
                    accent: '#d97706',
                    stId: 'f1-sqs-st', stText: '1 cola por servicio',
                    extra: `<text x="1170" y="396" font-family="Inter,sans-serif" font-size="11" fill="#64748b">Cada MS consume</text><text x="1170" y="410" font-family="Inter,sans-serif" font-size="11" fill="#64748b">a su propio ritmo.</text>`,
                  })}

                  <!-- 4 MICROSERVICIOS SUSCRIPTORES -->
                  ${svgCard({
                    id: 'f1-sub-1', x: 1418, y: 44, w: 308, h: 98,
                    title: 'MS Asignaciones', sub: 'Cola: q.asignaciones',
                    accent: '#2563eb', stId: 'f1-s1-st', stText: 'Estado actual: PENDIENTE',
                  })}
                  ${svgCard({
                    id: 'f1-sub-2', x: 1418, y: 164, w: 308, h: 98,
                    title: 'MS Vehículos', sub: 'Cola: q.vehiculos',
                    accent: '#059669', stId: 'f1-s2-st', stText: 'Estado actual: DISPONIBLE',
                  })}
                  ${svgCard({
                    id: 'f1-sub-3', x: 1418, y: 284, w: 308, h: 98,
                    title: 'MS Combustible', sub: 'Cola: q.combustible (ECST)',
                    accent: '#d97706', stId: 'f1-s3-st', stText: 'Escucha rutas activas',
                  })}
                  ${svgCard({
                    id: 'f1-sub-4', x: 1418, y: 404, w: 308, h: 98,
                    title: 'MS Reportes', sub: 'Cola: q.reportes (ECST)',
                    accent: '#7c3aed', stId: 'f1-s4-st', stText: 'Escucha toda la telemetría',
                  })}

                  <g class="s02-fx"></g>
                </svg>`;
            },
            buildTimeline(flowTl, svg, setStep) {
              // Paso 1 (0.0s -> 2.7s): Móvil -> Gateway -> POST /route/start
              flowTl.addLabel('step_0', 0);
              flowTl.call(() => setStep(0), null, 0);
              pulseTap(flowTl, svg, 'f1-tap', 0.2);
              setText(flowTl, svg, 'f1-phone-st', 'Enviando inicio...', '#2563eb', 0.35);
              travel(flowTl, svg, 'f1-l-mg', 'POST /route/start', '#2563eb', 0.45, 0.95);
              highlightNode(flowTl, svg, 'f1-n-gw', '#2563eb', 1.3, 1.3);
              setStatus(flowTl, svg, 'f1-gw-st', 'JWT válido ✓ → Enruta', '#1d4ed8', '#dbeafe', 1.45);
              travel(flowTl, svg, 'f1-l-ga', '/route/start + JWT', '#2563eb', 1.65, 1.0);
              highlightNode(flowTl, svg, 'f1-n-api', '#2563eb', 2.55, 2.8);
              setStatus(flowTl, svg, 'f1-api-st', 'Recibido · Validando...', '#1d4ed8', '#dbeafe', 2.65);

              // Paso 2 (2.9s -> 6.0s): Consultas REST a Asignaciones y Vehículos
              flowTl.addLabel('step_1', 2.9);
              flowTl.call(() => setStep(1), null, 2.9);
              travel(flowTl, svg, 'f1-l-asig-req', 'GET /asignaciones', '#2563eb', 3.05, 1.05);
              travel(flowTl, svg, 'f1-l-veh-req', 'GET /vehiculos', '#059669', 3.35, 1.15);
              highlightNode(flowTl, svg, 'f1-n-asig-r', '#2563eb', 4.05, 1.6);
              setStatus(flowTl, svg, 'f1-asig-r-st', '200 OK · Existe PENDIENTE ✓', '#1d4ed8', '#dbeafe', 4.15);
              highlightNode(flowTl, svg, 'f1-n-veh-r', '#059669', 4.45, 1.6);
              setStatus(flowTl, svg, 'f1-veh-r-st', '45,120 km · (3.45, -76.53) ✓', '#047857', '#d1fae5', 4.55);
              travel(flowTl, svg, 'f1-l-asig-res', 'PENDIENTE ✓', '#2563eb', 4.75, 1.05);
              travel(flowTl, svg, 'f1-l-veh-res', '45,120 km + GPS', '#059669', 4.95, 1.1);

              // Paso 3 (6.2s -> 8.6s): Guardado en nuestra BD + respuesta 201 al móvil
              flowTl.addLabel('step_2', 6.2);
              flowTl.call(() => setStep(2), null, 6.2);
              travel(flowTl, svg, 'f1-l-adb', 'INSERT ruta + outbox', '#2563eb', 6.35, 1.05);
              highlightNode(flowTl, svg, 'f1-n-db', '#059669', 7.3, 2.0);
              setText(flowTl, svg, 'f1-db-est', 'EN_CURSO', '#059669', 7.45);
              setText(flowTl, svg, 'f1-db-odo', '45,120 km', '#0f172a', 7.6);
              setText(flowTl, svg, 'f1-db-loc', '3.4516, -76.5320', '#0f172a', 7.75);
              setStatus(flowTl, svg, 'f1-db-out', 'route_started_event · PENDING', '#b45309', '#fef3c7', 7.9);
              setStatus(flowTl, svg, 'f1-api-st', '201 Created ✓', '#047857', '#d1fae5', 8.0);
              setText(flowTl, svg, 'f1-phone-st', '✓ Ruta EN_CURSO', '#059669', 8.15);

              // Paso 4 (8.7s -> 11.1s): Outbox Worker publica en AWS SNS
              flowTl.addLabel('step_3', 8.7);
              flowTl.call(() => setStep(3), null, 8.7);
              travel(flowTl, svg, 'f1-l-dbo', 'Lee evento', '#d97706', 8.85, 0.75);
              highlightNode(flowTl, svg, 'f1-n-out', '#f59e0b', 9.5, 1.5);
              setStatus(flowTl, svg, 'f1-out-st', 'Publicando en SNS...', '#b45309', '#fef3c7', 9.6);
              travel(flowTl, svg, 'f1-l-osns', 'route_started_event', '#d97706', 9.8, 1.25);
              highlightNode(flowTl, svg, 'f1-n-sns', '#f59e0b', 10.95, 1.8);
              setStatus(flowTl, svg, 'f1-sns-st', 'Recibido · route_started ✓', '#b45309', '#fef3c7', 11.0);
              setStatus(flowTl, svg, 'f1-db-out', 'route_started_event · SENT ✓', '#047857', '#d1fae5', 11.0);
              setStatus(flowTl, svg, 'f1-out-st', 'Publicado en SNS ✓', '#047857', '#d1fae5', 11.05);

              // Paso 5 (11.3s -> 13.0s): SNS Fan-out a AWS SQS
              flowTl.addLabel('step_4', 11.3);
              flowTl.call(() => setStep(4), null, 11.3);
              travel(flowTl, svg, 'f1-l-ss', 'Fan-out', '#d97706', 11.45, 0.95);
              highlightNode(flowTl, svg, 'f1-n-sqs', '#d97706', 12.35, 2.2);
              setStatus(flowTl, svg, 'f1-sqs-st', '4 colas SQS listas ✓', '#b45309', '#fef3c7', 12.45);

              // Paso 6 (13.0s -> 15.2s): 4 Microservicios escuchan y actualizan estado
              flowTl.addLabel('step_5', 13.0);
              flowTl.call(() => setStep(5), null, 13.0);
              travel(flowTl, svg, 'f1-l-s1', 'route_started', '#2563eb', 13.15, 1.25);
              travel(flowTl, svg, 'f1-l-s2', 'route_started', '#059669', 13.3, 1.25);
              travel(flowTl, svg, 'f1-l-s3', 'ECST ruta', '#d97706', 13.45, 1.25);
              travel(flowTl, svg, 'f1-l-s4', 'ECST telemetría', '#7c3aed', 13.6, 1.25);

              highlightNode(flowTl, svg, 'f1-sub-1', '#2563eb', 14.35, 0);
              setStatus(flowTl, svg, 'f1-s1-st', 'Estado → EN_CURSO ✓', '#1d4ed8', '#dbeafe', 14.4);
              highlightNode(flowTl, svg, 'f1-sub-2', '#059669', 14.5, 0);
              setStatus(flowTl, svg, 'f1-s2-st', 'Estado → EN_RUTA ✓', '#047857', '#d1fae5', 14.55);
              highlightNode(flowTl, svg, 'f1-sub-3', '#d97706', 14.65, 0);
              setStatus(flowTl, svg, 'f1-s3-st', 'Ruta activa sincronizada ✓', '#b45309', '#fef3c7', 14.7);
              highlightNode(flowTl, svg, 'f1-sub-4', '#7c3aed', 14.8, 0);
              setStatus(flowTl, svg, 'f1-s4-st', 'Info completa en Reportes ✓', '#6d28d9', '#ede9fe', 14.85);
            },
          },

          /* ---------- PROCESO 2: FINALIZAR RUTA ---------- */
          finish: {
            accent: '#059669',
            eventTag: 'POST /route → route_completed_event (SNS/SQS)',
            steps: [
              { short: 'Móvil → Gateway', title: 'Conductor termina la ruta e ingresa nuevo odómetro', desc: 'Desde su celular reporta el odómetro final (45,138.45 km); la petición cruza el API Gateway hacia POST /route.' },
              { short: 'Cálculo Interno', title: 'Cálculo interno de distancia recorrida', desc: 'Nuestro servidor toma el odómetro inicial guardado y calcula internamente la distancia (18.45 km · Haversine).' },
              { short: 'Actualizar BD', title: 'Cierre de ruta en PostgreSQL + Outbox', desc: 'Actualizamos el estado de EN_CURSO a FINALIZADA con la distancia final y registramos route_completed_event.' },
              { short: 'Publicar SNS', title: 'Outbox Worker publica route_completed_event', desc: 'Se envía el evento de ruta terminada con el kilometraje recorrido al tópico AWS SNS fleetops-events.' },
              { short: 'Fan-out SQS', title: 'AWS SNS distribuye a las colas SQS', desc: 'SNS entrega una copia independiente a cada cola SQS de los microservicios interesados.' },
              { short: 'Suscriptores', title: 'Los microservicios actualizan estados y odómetro', desc: 'Asignaciones cierra la asignación, Vehículos suma +18.45 km al odómetro, Combustible cierra ventana y Reportes consolida.' },
            ],
            renderSvg() {
              return `
                <svg viewBox="0 0 1752 548" xmlns="${SVG_NS}">
                  ${defsHtml}

                  <!-- ZONA PROPIA: NUESTRO MICROSERVICIO -->
                  <rect x="492" y="34" width="600" height="484" rx="20" fill="#f4f8ff" stroke="#3b82f6" stroke-width="2"/>
                  <rect x="514" y="20" width="372" height="26" rx="8" fill="#1d4ed8"/>
                  <text x="700" y="37" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="11" font-weight="700" fill="#ffffff">NUESTRO MICROSERVICIO · TELEMETRÍA Y RUTAS (G06)</text>

                  <!-- ZONA AWS SNS + SQS -->
                  <rect x="1136" y="102" width="218" height="378" rx="18" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.8"/>
                  <rect x="1166" y="88" width="158" height="26" rx="8" fill="#d97706"/>
                  <text x="1245" y="105" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="11" font-weight="700" fill="#ffffff">AWS SNS  →  AWS SQS</text>

                  <!-- TÍTULO SUSCRIPTORES -->
                  <text x="1572" y="28" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="11" font-weight="700" fill="#475569">ESCUCHAN route_completed_event (SQS)</text>

                  <!-- ENLACES -->
                  <g class="s02-links" fill="none">
                    <path id="f2-l-mg" d="M 230 296 L 272 296" stroke="#cbd5e1" stroke-width="2.4" marker-end="url(#arr-slate)"/>
                    <path id="f2-l-ga" d="M 448 296 C 484 296, 476 170, 514 170" stroke="#cbd5e1" stroke-width="2.4" marker-end="url(#arr-slate)"/>
                    <path id="f2-l-ac" d="M 643 246 L 643 286" stroke="#c4b5fd" stroke-width="2.4" marker-end="url(#arr-violet)"/>
                    <path id="f2-l-cdb" d="M 772 370 C 796 370, 786 226, 808 226" stroke="#6ee7b7" stroke-width="2.4" marker-end="url(#arr-green)"/>
                    <path id="f2-l-dbo" d="M 939 362 L 939 398" stroke="#fcd34d" stroke-width="2.4" marker-end="url(#arr-amber)"/>
                    <path id="f2-l-osns" d="M 1070 446 C 1116 446, 1106 206, 1154 206" stroke="#fcd34d" stroke-width="2.6" stroke-dasharray="6 5" marker-end="url(#arr-amber)"/>
                    <path id="f2-l-ss" d="M 1245 270 L 1245 322" stroke="#f59e0b" stroke-width="2.8" marker-end="url(#arr-amber)"/>
                    <path id="f2-l-s1" d="M 1336 376 C 1384 376, 1372 93, 1418 93" stroke="#cbd5e1" stroke-width="2.2" stroke-dasharray="6 5" marker-end="url(#arr-slate)"/>
                    <path id="f2-l-s2" d="M 1336 382 C 1382 382, 1378 213, 1418 213" stroke="#cbd5e1" stroke-width="2.2" stroke-dasharray="6 5" marker-end="url(#arr-slate)"/>
                    <path id="f2-l-s3" d="M 1336 388 C 1380 388, 1378 333, 1418 333" stroke="#cbd5e1" stroke-width="2.2" stroke-dasharray="6 5" marker-end="url(#arr-slate)"/>
                    <path id="f2-l-s4" d="M 1336 394 C 1380 394, 1378 453, 1418 453" stroke="#cbd5e1" stroke-width="2.2" stroke-dasharray="6 5" marker-end="url(#arr-slate)"/>
                  </g>

                  <!-- PERSONA + MÓVIL -->
                  ${personWithPhoneSvg({
                    x: 24, y: 156, btnColor: '#059669', btnText: '■ Finalizar',
                    topSub: '45,138.45 km', idPrefix: 'f2', badgeText: 'EN_CURSO',
                  })}

                  <!-- API GATEWAY -->
                  ${svgCard({
                    id: 'f2-n-gw', x: 272, y: 218, w: 176, h: 156,
                    badge: 'EXTERNO · SIMULADO', badgeBg: '#64748b',
                    title: 'API Gateway', sub: 'Valida JWT · Enruta',
                    dashed: true, bg: '#f8fafc', accent: '#475569',
                    stId: 'f2-gw-st', stText: 'En espera...',
                    extra: `<text x="288" y="302" font-family="Inter,sans-serif" font-size="11" fill="#64748b">Recibe nuevo odómetro</text><text x="288" y="317" font-family="Inter,sans-serif" font-size="11" fill="#64748b">y lo dirige a /route.</text>`,
                  })}

                  <!-- SERVIDORES FASTAPI -->
                  ${svgCard({
                    id: 'f2-n-api', x: 514, y: 88, w: 258, h: 158,
                    badge: 'POST /route', badgeBg: '#059669',
                    title: 'Servidores FastAPI', sub: 'Valida ruta EN_CURSO',
                    accent: '#059669',
                    stId: 'f2-api-st', stText: 'Esperando cierre...',
                    extra: `<text x="530" y="178" font-family="JetBrains Mono,monospace" font-size="10.5" fill="#475569">odóm_nuevo: 45,138.45 km</text><text x="530" y="196" font-family="JetBrains Mono,monospace" font-size="10.5" fill="#64748b">destino: (3.4372, -76.5225)</text>`,
                  })}

                  <!-- CÁLCULO INTERNO DE DISTANCIA -->
                  <g id="f2-n-calc" class="s02-node">
                    <rect class="s02-ring" x="510" y="282" width="266" height="218" rx="18" fill="none" stroke="#7c3aed" stroke-width="3" opacity="0"/>
                    <rect class="s02-bg" x="514" y="286" width="258" height="210" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.6" filter="url(#s02-sh)"/>
                    <rect x="514" y="286" width="6" height="210" rx="3" fill="#7c3aed"/>
                    <rect x="528" y="275" width="146" height="21" rx="6" fill="#7c3aed"/>
                    <text x="601" y="289" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.5" font-weight="700" fill="#ffffff">LÓGICA INTERNA</text>
                    <text x="532" y="320" font-family="Inter,sans-serif" font-size="15" font-weight="800" fill="#0f172a">Cálculo de Distancia</text>
                    <text x="532" y="338" font-family="JetBrains Mono,monospace" font-size="10.5" fill="#64748b">Δ Odómetro / Fórmula Haversine</text>
                    <rect x="530" y="352" width="226" height="74" rx="10" fill="#f5f3ff" stroke="#ddd6fe"/>
                    <text x="542" y="372" font-family="JetBrains Mono,monospace" font-size="11" fill="#475569">Odóm. fin:  45,138.45 km</text>
                    <text x="542" y="390" font-family="JetBrains Mono,monospace" font-size="11" fill="#475569">Odóm. ini:  45,120.00 km</text>
                    <line x1="542" y1="399" x2="744" y2="399" stroke="#c4b5fd"/>
                    <text x="542" y="418" font-family="JetBrains Mono,monospace" font-size="12" font-weight="800" fill="#6d28d9">Distancia:</text>
                    <text id="f2-dist-val" x="744" y="418" text-anchor="end" font-family="JetBrains Mono,monospace" font-size="15" font-weight="800" fill="#6d28d9">0.00 km</text>
                    <rect id="f2-calc-st-bg" x="528" y="460" width="230" height="22" rx="6" fill="#f1f5f9"/>
                    <text id="f2-calc-st" x="536" y="474.5" font-family="JetBrains Mono,monospace" font-size="10.5" font-weight="700" fill="#475569">Pendiente de cálculo...</text>
                  </g>

                  <!-- BASE DE DATOS POSTGRESQL / SUPABASE -->
                  <g id="f2-n-db" class="s02-node">
                    <rect class="s02-ring" x="804" y="84" width="270" height="282" rx="18" fill="none" stroke="#059669" stroke-width="3" opacity="0"/>
                    <rect class="s02-bg" x="808" y="88" width="262" height="274" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.6" filter="url(#s02-sh)"/>
                    <path d="M 808 102 Q 808 88 822 88 L 1056 88 Q 1070 88 1070 102 L 1070 124 L 808 124 Z" fill="#0f2942"/>
                    <text x="822" y="110" font-family="JetBrains Mono,monospace" font-size="11.5" font-weight="700" fill="#ffffff">PostgreSQL · Nuestra BD</text>
                    <text x="822" y="146" font-family="JetBrains Mono,monospace" font-size="10" font-weight="700" fill="#64748b">TABLA: routes (UPDATE)</text>
                    <text x="822" y="168" font-family="JetBrains Mono,monospace" font-size="11" fill="#475569">estado:</text>
                    <text id="f2-db-est" x="886" y="168" font-family="JetBrains Mono,monospace" font-size="11.5" font-weight="800" fill="#2563eb">EN_CURSO</text>
                    <text x="822" y="191" font-family="JetBrains Mono,monospace" font-size="11" fill="#475569">odóm_ini:</text>
                    <text x="896" y="191" font-family="JetBrains Mono,monospace" font-size="11" font-weight="700" fill="#0f172a">45,120.00 km</text>
                    <text x="822" y="214" font-family="JetBrains Mono,monospace" font-size="11" fill="#475569">odóm_fin:</text>
                    <text id="f2-db-odo" x="896" y="214" font-family="JetBrains Mono,monospace" font-size="11" font-weight="700" fill="#94a3b8">—</text>
                    <text x="822" y="237" font-family="JetBrains Mono,monospace" font-size="11" fill="#475569">distancia:</text>
                    <text id="f2-db-km" x="900" y="237" font-family="JetBrains Mono,monospace" font-size="12" font-weight="800" fill="#94a3b8">—</text>
                    <line x1="820" y1="262" x2="1058" y2="262" stroke="#e2e8f0"/>
                    <text x="822" y="284" font-family="JetBrains Mono,monospace" font-size="10" font-weight="700" fill="#b45309">TABLA: outbox_events</text>
                    <text x="822" y="304" font-family="Inter,sans-serif" font-size="11" fill="#64748b">Misma transacción ACID:</text>
                    <rect id="f2-db-out-bg" x="820" y="318" width="238" height="24" rx="6" fill="#f1f5f9"/>
                    <text id="f2-db-out" x="828" y="333.5" font-family="JetBrains Mono,monospace" font-size="10" font-weight="700" fill="#64748b">Esperando cierre...</text>
                  </g>

                  <!-- OUTBOX WORKER -->
                  ${svgCard({
                    id: 'f2-n-out', x: 808, y: 398, w: 262, h: 98,
                    title: 'Outbox Worker', sub: 'Envía route_completed_event',
                    accent: '#f59e0b',
                    stId: 'f2-out-st', stText: 'Esperando outbox...',
                  })}

                  <!-- AWS SNS & AWS SQS -->
                  ${svgCard({
                    id: 'f2-n-sns', x: 1154, y: 142, w: 182, h: 128,
                    badge: 'PUB / SUB', badgeBg: '#f59e0b',
                    title: 'AWS SNS', sub: 'fleetops-events',
                    accent: '#f59e0b',
                    stId: 'f2-sns-st', stText: 'Tópico de eventos',
                    extra: `<text x="1170" y="212" font-family="Inter,sans-serif" font-size="11" fill="#64748b">Difunde el fin de ruta</text><text x="1170" y="226" font-family="Inter,sans-serif" font-size="11" fill="#64748b">y km totales.</text>`,
                  })}
                  <rect x="1208" y="284" width="74" height="20" rx="6" fill="#fef3c7" stroke="#fcd34d"/>
                  <text x="1245" y="297.5" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.5" font-weight="700" fill="#b45309">Fan-out</text>

                  ${svgCard({
                    id: 'f2-n-sqs', x: 1154, y: 322, w: 182, h: 136,
                    badge: 'COLAS', badgeBg: '#d97706',
                    title: 'AWS SQS', sub: 'Entrega asíncrona',
                    accent: '#d97706',
                    stId: 'f2-sqs-st', stText: 'Colas de suscriptores',
                    extra: `<text x="1170" y="396" font-family="Inter,sans-serif" font-size="11" fill="#64748b">Desacopla la entrega</text><text x="1170" y="410" font-family="Inter,sans-serif" font-size="11" fill="#64748b">sin bloquear la API.</text>`,
                  })}

                  <!-- 4 MICROSERVICIOS SUSCRIPTORES -->
                  ${svgCard({
                    id: 'f2-sub-1', x: 1418, y: 44, w: 308, h: 98,
                    title: 'MS Asignaciones', sub: 'Cola: q.asignaciones',
                    accent: '#2563eb', stId: 'f2-s1-st', stText: 'Estado actual: EN_CURSO',
                  })}
                  ${svgCard({
                    id: 'f2-sub-2', x: 1418, y: 164, w: 308, h: 98,
                    title: 'MS Vehículos', sub: 'Cola: q.vehiculos',
                    accent: '#059669', stId: 'f2-s2-st', stText: 'Odómetro: 45,120 km (EN_RUTA)',
                  })}
                  ${svgCard({
                    id: 'f2-sub-3', x: 1418, y: 284, w: 308, h: 98,
                    title: 'MS Combustible', sub: 'Cola: q.combustible (ECST)',
                    accent: '#d97706', stId: 'f2-s3-st', stText: 'Ventana de tanqueo abierta',
                  })}
                  ${svgCard({
                    id: 'f2-sub-4', x: 1418, y: 404, w: 308, h: 98,
                    title: 'MS Reportes', sub: 'Cola: q.reportes (ECST)',
                    accent: '#7c3aed', stId: 'f2-s4-st', stText: 'Esperando métricas finales',
                  })}

                  <g class="s02-fx"></g>
                </svg>`;
            },
            buildTimeline(flowTl, svg, setStep) {
              // Paso 1 (0.0s -> 2.7s): Móvil -> Gateway -> POST /route
              flowTl.addLabel('step_0', 0);
              flowTl.call(() => setStep(0), null, 0);
              pulseTap(flowTl, svg, 'f2-tap', 0.2);
              setText(flowTl, svg, 'f2-phone-st', 'Enviando cierre...', '#059669', 0.35);
              travel(flowTl, svg, 'f2-l-mg', 'POST /route · 45,138.45', '#059669', 0.45, 0.95);
              highlightNode(flowTl, svg, 'f2-n-gw', '#059669', 1.3, 1.3);
              setStatus(flowTl, svg, 'f2-gw-st', 'JWT válido ✓ → /route', '#047857', '#d1fae5', 1.45);
              travel(flowTl, svg, 'f2-l-ga', 'POST /route + odóm', '#059669', 1.65, 1.0);
              highlightNode(flowTl, svg, 'f2-n-api', '#059669', 2.55, 1.8);
              setStatus(flowTl, svg, 'f2-api-st', 'Ruta EN_CURSO válida ✓', '#047857', '#d1fae5', 2.65);

              // Paso 2 (2.9s -> 5.6s): Cálculo interno de distancia
              flowTl.addLabel('step_1', 2.9);
              flowTl.call(() => setStep(1), null, 2.9);
              travel(flowTl, svg, 'f2-l-ac', '45,138.45 − 45,120', '#7c3aed', 3.05, 0.85);
              highlightNode(flowTl, svg, 'f2-n-calc', '#7c3aed', 3.8, 2.0);
              const cnt = { v: 0 };
              const distEl = svg.querySelector('#f2-dist-val');
              flowTl.to(cnt, {
                v: 18.45, duration: 1.3, ease: 'power2.out',
                onUpdate: () => { if (distEl) distEl.textContent = cnt.v.toFixed(2) + ' km'; },
              }, 3.9);
              setStatus(flowTl, svg, 'f2-calc-st', 'Calculado: 18.45 km ✓', '#6d28d9', '#ede9fe', 5.1);

              // Paso 3 (5.7s -> 8.2s): Actualizar BD + Outbox + 200 OK al móvil
              flowTl.addLabel('step_2', 5.7);
              flowTl.call(() => setStep(2), null, 5.7);
              travel(flowTl, svg, 'f2-l-cdb', 'UPDATE FINALIZADA', '#059669', 5.85, 1.05);
              highlightNode(flowTl, svg, 'f2-n-db', '#059669', 6.8, 2.0);
              setText(flowTl, svg, 'f2-db-est', 'FINALIZADA', '#059669', 6.95);
              setText(flowTl, svg, 'f2-db-odo', '45,138.45 km', '#0f172a', 7.15);
              setText(flowTl, svg, 'f2-db-km', '18.45 km', '#059669', 7.3);
              setStatus(flowTl, svg, 'f2-db-out', 'route_completed · PENDING', '#b45309', '#fef3c7', 7.45);
              setStatus(flowTl, svg, 'f2-api-st', '200 OK · 18.45 km ✓', '#047857', '#d1fae5', 7.6);
              setText(flowTl, svg, 'f2-phone-st', '✓ Fin · 18.45 km', '#059669', 7.75);

              // Paso 4 (8.3s -> 10.7s): Outbox Worker publica en AWS SNS
              flowTl.addLabel('step_3', 8.3);
              flowTl.call(() => setStep(3), null, 8.3);
              travel(flowTl, svg, 'f2-l-dbo', 'Lee evento', '#d97706', 8.45, 0.75);
              highlightNode(flowTl, svg, 'f2-n-out', '#f59e0b', 9.1, 1.5);
              setStatus(flowTl, svg, 'f2-out-st', 'Publicando en SNS...', '#b45309', '#fef3c7', 9.2);
              travel(flowTl, svg, 'f2-l-osns', 'route_completed_event', '#d97706', 9.4, 1.25);
              highlightNode(flowTl, svg, 'f2-n-sns', '#f59e0b', 10.55, 1.8);
              setStatus(flowTl, svg, 'f2-sns-st', 'route_completed (+18.45km)', '#b45309', '#fef3c7', 10.65);
              setStatus(flowTl, svg, 'f2-db-out', 'route_completed · SENT ✓', '#047857', '#d1fae5', 10.65);
              setStatus(flowTl, svg, 'f2-out-st', 'Publicado en SNS ✓', '#047857', '#d1fae5', 10.7);

              // Paso 5 (10.9s -> 12.6s): Fan-out a AWS SQS
              flowTl.addLabel('step_4', 10.9);
              flowTl.call(() => setStep(4), null, 10.9);
              travel(flowTl, svg, 'f2-l-ss', 'Fan-out', '#d97706', 11.05, 0.95);
              highlightNode(flowTl, svg, 'f2-n-sqs', '#d97706', 11.95, 2.2);
              setStatus(flowTl, svg, 'f2-sqs-st', '4 colas SQS listas ✓', '#b45309', '#fef3c7', 12.05);

              // Paso 6 (12.6s -> 14.9s): Suscriptores reciben cierre
              flowTl.addLabel('step_5', 12.6);
              flowTl.call(() => setStep(5), null, 12.6);
              travel(flowTl, svg, 'f2-l-s1', 'FINALIZADA', '#2563eb', 12.75, 1.25);
              travel(flowTl, svg, 'f2-l-s2', '+18.45 km', '#059669', 12.9, 1.25);
              travel(flowTl, svg, 'f2-l-s3', 'Cerrar ECST', '#d97706', 13.05, 1.25);
              travel(flowTl, svg, 'f2-l-s4', 'KPIs +18.45 km', '#7c3aed', 13.2, 1.25);

              highlightNode(flowTl, svg, 'f2-sub-1', '#2563eb', 13.95, 0);
              setStatus(flowTl, svg, 'f2-s1-st', 'Estado → FINALIZADA ✓', '#1d4ed8', '#dbeafe', 14.0);
              highlightNode(flowTl, svg, 'f2-sub-2', '#059669', 14.1, 0);
              setStatus(flowTl, svg, 'f2-s2-st', '45,138.45 km · DISPONIBLE ✓', '#047857', '#d1fae5', 14.15);
              highlightNode(flowTl, svg, 'f2-sub-3', '#d97706', 14.25, 0);
              setStatus(flowTl, svg, 'f2-s3-st', 'Ruta cerrada en caché ✓', '#b45309', '#fef3c7', 14.3);
              highlightNode(flowTl, svg, 'f2-sub-4', '#7c3aed', 14.4, 0);
              setStatus(flowTl, svg, 'f2-s4-st', 'Métricas consolidadas ✓', '#6d28d9', '#ede9fe', 14.45);
            },
          },

          /* ---------- PROCESO 3: INCIDENTE GRAVE ---------- */
          incident: {
            accent: '#dc2626',
            eventTag: 'SQS q.telemetria → INTERRUMPIDA → route_completed_event (SNS/SQS)',
            steps: [
              { short: 'Accidente', title: 'Siniestro en ruta y reporte al área de Incidentes', desc: 'El conductor reporta el accidente al servicio externo de Incidentes (ejemplo de contexto).' },
              { short: 'SNS → SQS In', title: 'MS Incidentes publica severe_incident_reported_event', desc: 'El evento viaja por AWS SNS hacia nuestra cola SQS q.telemetria (con respaldo DLQ).' },
              { short: 'Consumidor', title: 'Nuestro worker escucha y valida el evento', desc: 'MS Telemetría lee q.telemetria con Idempotent Consumer (evento_id) y Tolerant Reader.' },
              { short: 'BD Interrumpida', title: 'Marcamos la ruta como INTERRUMPIDA + Outbox', desc: 'Actualizamos routes a INTERRUMPIDA (7.80 km parcial), guardamos processed_events y outbox_events.' },
              { short: 'SNS → SQS Out', title: 'Publicamos route_completed_event (INTERRUMPIDA)', desc: 'Outbox Worker envía el mismo evento de cierre a AWS SNS y hace Fan-out hacia las colas SQS.' },
              { short: 'Suscriptores', title: 'Los 4 microservicios reciben el cierre INTERRUMPIDA', desc: 'Asignaciones, Vehículos (+7.80 km parcial), Combustible y Reportes sincronizan la interrupción.' },
            ],
            renderSvg() {
              return `
                <svg viewBox="0 0 1752 548" xmlns="${SVG_NS}">
                  ${defsHtml}

                  <!-- ZONA EXTERNA: ÁREA DE INCIDENTES (COMPACTA VERTICAL) -->
                  <rect x="16" y="42" width="356" height="474" rx="18" fill="#fffafa" stroke="#f87171" stroke-width="1.6" stroke-dasharray="7 6"/>
                  <rect x="30" y="28" width="276" height="24" rx="7" fill="#64748b"/>
                  <text x="168" y="43.5" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="10" font-weight="700" fill="#ffffff">ÁREA DE INCIDENTES · EXTERNO</text>

                  <!-- ZONA AWS ENTRADA (SNS -> SQS q.telemetria) -->
                  <rect x="404" y="102" width="194" height="378" rx="16" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.6"/>
                  <rect x="424" y="88" width="154" height="24" rx="7" fill="#d97706"/>
                  <text x="501" y="103.5" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="10" font-weight="700" fill="#ffffff">AWS SNS → SQS (IN)</text>

                  <!-- ZONA PROPIA: NUESTRO MICROSERVICIO -->
                  <rect x="630" y="42" width="494" height="474" rx="18" fill="#f4f8ff" stroke="#3b82f6" stroke-width="2"/>
                  <rect x="650" y="28" width="348" height="24" rx="7" fill="#1d4ed8"/>
                  <text x="824" y="43.5" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="10" font-weight="700" fill="#ffffff">NUESTRO MICROSERVICIO · TELEMETRÍA (G06)</text>

                  <!-- ZONA AWS SALIDA (SNS -> SQS Suscriptores) -->
                  <rect x="1156" y="102" width="194" height="378" rx="16" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.6"/>
                  <rect x="1172" y="88" width="162" height="24" rx="7" fill="#d97706"/>
                  <text x="1253" y="103.5" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="10" font-weight="700" fill="#ffffff">AWS SNS → SQS (OUT)</text>

                  <!-- TÍTULO SUSCRIPTORES -->
                  <text x="1576" y="26" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="10.5" font-weight="700" fill="#475569">route_completed (INTERRUMPIDA)</text>

                  <!-- ENLACES -->
                  <g class="s02-links" fill="none">
                    <path id="f3-l-ci" d="M 194 334 L 194 366" stroke="#fca5a5" stroke-width="2.4" marker-end="url(#arr-red)"/>
                    <path id="f3-l-isns" d="M 358 430 C 392 430, 384 202, 418 202" stroke="#fca5a5" stroke-width="2.4" stroke-dasharray="6 5" marker-end="url(#arr-red)"/>
                    <path id="f3-l-ss" d="M 501 264 L 501 322" stroke="#f59e0b" stroke-width="2.6" marker-end="url(#arr-amber)"/>
                    <path id="f3-l-sqw" d="M 584 388 C 618 388, 614 292, 646 292" stroke="#93c5fd" stroke-width="2.6" stroke-dasharray="6 5" marker-end="url(#arr-blue)"/>
                    <path id="f3-l-wdb" d="M 868 232 L 892 232" stroke="#93c5fd" stroke-width="2.4" marker-end="url(#arr-blue)"/>
                    <path id="f3-l-dbo" d="M 999 354 L 999 396" stroke="#fcd34d" stroke-width="2.4" marker-end="url(#arr-amber)"/>
                    <path id="f3-l-osns" d="M 1106 446 C 1142 446, 1134 202, 1170 202" stroke="#fcd34d" stroke-width="2.6" stroke-dasharray="6 5" marker-end="url(#arr-amber)"/>
                    <path id="f3-l-ss2" d="M 1253 264 L 1253 322" stroke="#f59e0b" stroke-width="2.6" marker-end="url(#arr-amber)"/>
                    <path id="f3-l-s1" d="M 1336 376 C 1384 376, 1372 93, 1418 93" stroke="#cbd5e1" stroke-width="2.2" stroke-dasharray="6 5" marker-end="url(#arr-slate)"/>
                    <path id="f3-l-s2" d="M 1336 382 C 1382 382, 1378 213, 1418 213" stroke="#cbd5e1" stroke-width="2.2" stroke-dasharray="6 5" marker-end="url(#arr-slate)"/>
                    <path id="f3-l-s3" d="M 1336 388 C 1380 388, 1378 333, 1418 333" stroke="#cbd5e1" stroke-width="2.2" stroke-dasharray="6 5" marker-end="url(#arr-slate)"/>
                    <path id="f3-l-s4" d="M 1336 394 C 1380 394, 1378 453, 1418 453" stroke="#cbd5e1" stroke-width="2.2" stroke-dasharray="6 5" marker-end="url(#arr-slate)"/>
                  </g>

                  <!-- CARRO ACCIDENTADO + CONDUCTOR (ESCALADO LIMPIO) -->
                  <g transform="translate(81,-2) scale(0.74)">
                    ${crashedCarAndPersonSvg()}
                  </g>

                  <!-- MS INCIDENTES (EXTERNO) -->
                  ${svgCard({
                    id: 'f3-n-inc', x: 30, y: 368, w: 328, h: 132,
                    badge: 'EXTERNO · POST /incidentes', badgeBg: '#dc2626',
                    title: 'MS Incidentes', sub: 'Registra siniestro GRAVE · cancela_ruta: true',
                    dashed: true, bg: '#ffffff', accent: '#dc2626',
                    stId: 'f3-inc-st', stText: 'Esperando reporte...',
                  })}

                  <!-- AWS SNS & SQS (ENTRADA) -->
                  ${svgCard({
                    id: 'f3-n-sns', x: 418, y: 140, w: 166, h: 124,
                    badge: 'SNS', badgeBg: '#f59e0b',
                    title: 'AWS SNS', sub: 'fleetops-events',
                    accent: '#f59e0b', stId: 'f3-sns-st', stText: 'Recibe incidente',
                  })}
                  <rect x="462" y="282" width="78" height="20" rx="6" fill="#fef3c7" stroke="#fcd34d"/>
                  <text x="501" y="295.5" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9" font-weight="700" fill="#b45309">Suscripción</text>
                  ${svgCard({
                    id: 'f3-n-sqs', x: 418, y: 322, w: 166, h: 136,
                    badge: 'COLA IN', badgeBg: '#d97706',
                    title: 'AWS SQS', sub: 'q.telemetria',
                    accent: '#d97706', stId: 'f3-sqs-st', stText: 'En espera...',
                    extra: `<text x="434" y="398" font-family="JetBrains Mono,monospace" font-size="9.5" fill="#64748b">DLQ: q.telemetria.dlq</text>`,
                  })}

                  <!-- CONSUMIDOR SQS (NUESTRO MICROSERVICIO) -->
                  <g id="f3-n-wrk" class="s02-node">
                    <rect class="s02-ring" x="642" y="102" width="230" height="394" rx="18" fill="none" stroke="#2563eb" stroke-width="3" opacity="0"/>
                    <rect class="s02-bg" x="646" y="106" width="222" height="386" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.6" filter="url(#s02-sh)"/>
                    <rect x="646" y="106" width="6" height="386" rx="3" fill="#2563eb"/>
                    <rect x="660" y="95" width="136" height="21" rx="6" fill="#2563eb"/>
                    <text x="728" y="109" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.5" font-weight="700" fill="#ffffff">LISTENER · HU-04</text>
                    <text x="662" y="142" font-family="Inter,sans-serif" font-size="15" font-weight="800" fill="#0f172a">Consumidor SQS</text>
                    <text x="662" y="160" font-family="JetBrains Mono,monospace" font-size="10.5" fill="#64748b">Lee q.telemetria</text>

                    <rect id="f3-ck1-bg" x="660" y="182" width="194" height="58" rx="9" fill="#f8fafc" stroke="#e2e8f0"/>
                    <text id="f3-ck1" x="670" y="204" font-family="Inter,sans-serif" font-size="11.5" font-weight="700" fill="#334155">1. Idempotent Consumer</text>
                    <text x="670" y="222" font-family="JetBrains Mono,monospace" font-size="9.5" fill="#64748b">Verifica evento_id</text>

                    <rect id="f3-ck2-bg" x="660" y="252" width="194" height="58" rx="9" fill="#f8fafc" stroke="#e2e8f0"/>
                    <text id="f3-ck2" x="670" y="274" font-family="Inter,sans-serif" font-size="11.5" font-weight="700" fill="#334155">2. Tolerant Reader</text>
                    <text x="670" y="292" font-family="JetBrains Mono,monospace" font-size="9.5" fill="#64748b">Solo exige asignacion_id</text>

                    <rect id="f3-ck3-bg" x="660" y="322" width="194" height="58" rx="9" fill="#f8fafc" stroke="#e2e8f0"/>
                    <text id="f3-ck3" x="670" y="344" font-family="Inter,sans-serif" font-size="11.5" font-weight="700" fill="#334155">3. Cierre + Outbox</text>
                    <text x="670" y="362" font-family="JetBrains Mono,monospace" font-size="9.5" fill="#64748b">Estado → INTERRUMPIDA</text>

                    <rect id="f3-wrk-st-bg" x="660" y="454" width="194" height="24" rx="6" fill="#f1f5f9"/>
                    <text id="f3-wrk-st" x="668" y="469.5" font-family="JetBrains Mono,monospace" font-size="9.5" font-weight="700" fill="#475569">Escuchando SQS...</text>
                  </g>

                  <!-- BASE DE DATOS POSTGRESQL / SUPABASE -->
                  <g id="f3-n-db" class="s02-node">
                    <rect class="s02-ring" x="888" y="102" width="222" height="256" rx="18" fill="none" stroke="#dc2626" stroke-width="3" opacity="0"/>
                    <rect class="s02-bg" x="892" y="106" width="214" height="248" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.6" filter="url(#s02-sh)"/>
                    <path d="M 892 120 Q 892 106 906 106 L 1092 106 Q 1106 106 1106 120 L 1106 140 L 892 140 Z" fill="#0f2942"/>
                    <text x="904" y="127" font-family="JetBrains Mono,monospace" font-size="11" font-weight="700" fill="#ffffff">PostgreSQL · Nuestra BD</text>

                    <text x="904" y="160" font-family="JetBrains Mono,monospace" font-size="9.5" font-weight="700" fill="#64748b">TABLA: routes</text>
                    <rect id="f3-db-est-bg" x="904" y="168" width="188" height="24" rx="6" fill="#dbeafe"/>
                    <text id="f3-db-est" x="998" y="184" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="11" font-weight="800" fill="#1d4ed8">EN_CURSO</text>
                    <text x="904" y="210" font-family="JetBrains Mono,monospace" font-size="10" fill="#475569">dist. parcial:</text>
                    <text id="f3-db-km" x="996" y="210" font-family="JetBrains Mono,monospace" font-size="10.5" font-weight="700" fill="#94a3b8">—</text>

                    <line x1="904" y1="224" x2="1094" y2="224" stroke="#e2e8f0"/>
                    <text x="904" y="242" font-family="JetBrains Mono,monospace" font-size="9.5" font-weight="700" fill="#1d4ed8">TABLA: processed_events</text>
                    <rect id="f3-db-proc-bg" x="904" y="250" width="188" height="22" rx="6" fill="#f1f5f9"/>
                    <text id="f3-db-proc" x="912" y="264.5" font-family="JetBrains Mono,monospace" font-size="9.5" font-weight="700" fill="#64748b">Sin evento aún</text>

                    <line x1="904" y1="284" x2="1094" y2="284" stroke="#e2e8f0"/>
                    <text x="904" y="302" font-family="JetBrains Mono,monospace" font-size="9.5" font-weight="700" fill="#b45309">TABLA: outbox_events</text>
                    <rect id="f3-db-out-bg" x="904" y="310" width="188" height="22" rx="6" fill="#f1f5f9"/>
                    <text id="f3-db-out" x="912" y="324.5" font-family="JetBrains Mono,monospace" font-size="9.5" font-weight="700" fill="#64748b">Sin eventos</text>
                  </g>

                  <!-- OUTBOX WORKER -->
                  ${svgCard({
                    id: 'f3-n-out', x: 892, y: 396, w: 214, h: 96,
                    title: 'Outbox Worker', sub: 'Publica INTERRUMPIDA',
                    accent: '#f59e0b', stId: 'f3-out-st', stText: 'En espera...',
                  })}

                  <!-- AWS SNS & SQS (SALIDA) -->
                  ${svgCard({
                    id: 'f3-n-sns2', x: 1170, y: 140, w: 166, h: 124,
                    badge: 'PUB / SUB', badgeBg: '#f59e0b',
                    title: 'AWS SNS', sub: 'fleetops-events',
                    accent: '#f59e0b', stId: 'f3-sns2-st', stText: 'Tópico de salida',
                  })}
                  <rect x="1216" y="282" width="74" height="20" rx="6" fill="#fef3c7" stroke="#fcd34d"/>
                  <text x="1253" y="295.5" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.5" font-weight="700" fill="#b45309">Fan-out</text>
                  ${svgCard({
                    id: 'f3-n-sqs2', x: 1170, y: 322, w: 166, h: 136,
                    badge: 'COLAS OUT', badgeBg: '#d97706',
                    title: 'AWS SQS', sub: '4 colas suscriptoras',
                    accent: '#d97706', stId: 'f3-sqs2-st', stText: 'Entrega asíncrona',
                  })}

                  <!-- MISMOS 4 MICROSERVICIOS SUSCRIPTORES -->
                  ${svgCard({
                    id: 'f3-sub-1', x: 1418, y: 44, w: 314, h: 98,
                    title: 'MS Asignaciones', sub: 'Cola: q.asignaciones',
                    accent: '#2563eb', stId: 'f3-s1-st', stText: 'Estado actual: EN_CURSO',
                  })}
                  ${svgCard({
                    id: 'f3-sub-2', x: 1418, y: 164, w: 314, h: 98,
                    title: 'MS Vehículos', sub: 'Cola: q.vehiculos',
                    accent: '#059669', stId: 'f3-s2-st', stText: 'Odómetro: 45,120 km (EN_RUTA)',
                  })}
                  ${svgCard({
                    id: 'f3-sub-3', x: 1418, y: 284, w: 314, h: 98,
                    title: 'MS Combustible', sub: 'Cola: q.combustible (ECST)',
                    accent: '#d97706', stId: 'f3-s3-st', stText: 'Ventana de tanqueo abierta',
                  })}
                  ${svgCard({
                    id: 'f3-sub-4', x: 1418, y: 404, w: 314, h: 98,
                    title: 'MS Reportes', sub: 'Cola: q.reportes (ECST)',
                    accent: '#7c3aed', stId: 'f3-s4-st', stText: 'Esperando estado final',
                  })}

                  <g class="s02-fx"></g>
                </svg>`;
            },
            buildTimeline(flowTl, svg, setStep) {
              // Paso 1 (0.0s -> 2.3s): Accidente + reporte a MS Incidentes
              flowTl.addLabel('step_0', 0);
              flowTl.call(() => setStep(0), null, 0);
              const impact = svg.querySelector('#f3-impact');
              const hazard = svg.querySelector('#f3-hazard');
              if (impact) flowTl.fromTo(impact, { scale: 0.85, transformOrigin: 'center' }, { scale: 1.18, duration: 0.45, repeat: 3, yoyo: true }, 0.1);
              if (hazard) flowTl.fromTo(hazard, { opacity: 0.45 }, { opacity: 1, duration: 0.4, repeat: 3, yoyo: true }, 0.1);
              pulseTap(flowTl, svg, 'f3-tap', 0.4);
              setText(flowTl, svg, 'f3-rep-st', 'Enviando reporte grave...', '#dc2626', 0.5);
              travel(flowTl, svg, 'f3-l-ci', 'POST /incidentes', '#dc2626', 0.65, 0.9);
              highlightNode(flowTl, svg, 'f3-n-inc', '#dc2626', 1.45, 1.8);
              setStatus(flowTl, svg, 'f3-inc-st', 'Siniestro GRAVE guardado ✓', '#b91c1c', '#fee2e2', 1.6);

              // Paso 2 (2.4s -> 5.4s): MS Incidentes -> AWS SNS -> SQS q.telemetria
              flowTl.addLabel('step_1', 2.4);
              flowTl.call(() => setStep(1), null, 2.4);
              travel(flowTl, svg, 'f3-l-isns', 'severe_incident', '#dc2626', 2.55, 1.15);
              highlightNode(flowTl, svg, 'f3-n-sns', '#f59e0b', 3.6, 1.5);
              setStatus(flowTl, svg, 'f3-sns-st', 'Evento en SNS ✓', '#b45309', '#fef3c7', 3.7);
              setStatus(flowTl, svg, 'f3-inc-st', 'Evento publicado ✓', '#047857', '#d1fae5', 3.7);
              travel(flowTl, svg, 'f3-l-ss', 'Encolar SQS', '#d97706', 4.1, 0.95);
              highlightNode(flowTl, svg, 'f3-n-sqs', '#d97706', 4.95, 1.6);
              setStatus(flowTl, svg, 'f3-sqs-st', '1 msg en cola ✓', '#b45309', '#fef3c7', 5.05);

              // Paso 3 (5.5s -> 8.1s): Consumidor SQS escucha y valida
              flowTl.addLabel('step_2', 5.5);
              flowTl.call(() => setStep(2), null, 5.5);
              travel(flowTl, svg, 'f3-l-sqw', 'Consume SQS', '#2563eb', 5.65, 1.1);
              highlightNode(flowTl, svg, 'f3-n-wrk', '#2563eb', 6.65, 2.2);
              setStatus(flowTl, svg, 'f3-wrk-st', 'Procesando incidente...', '#1d4ed8', '#dbeafe', 6.75);
              flowTl.call(() => {
                svg.querySelector('#f3-ck1-bg')?.setAttribute('fill', '#ecfdf5');
                svg.querySelector('#f3-ck1-bg')?.setAttribute('stroke', '#6ee7b7');
                const c1 = svg.querySelector('#f3-ck1');
                if (c1) { c1.textContent = '✓ 1. Idempotent Consumer'; c1.setAttribute('fill', '#047857'); }
              }, null, 6.95);
              flowTl.call(() => {
                svg.querySelector('#f3-ck2-bg')?.setAttribute('fill', '#ecfdf5');
                svg.querySelector('#f3-ck2-bg')?.setAttribute('stroke', '#6ee7b7');
                const c2 = svg.querySelector('#f3-ck2');
                if (c2) { c2.textContent = '✓ 2. Tolerant Reader'; c2.setAttribute('fill', '#047857'); }
              }, null, 7.35);
              flowTl.call(() => {
                svg.querySelector('#f3-ck3-bg')?.setAttribute('fill', '#fef2f2');
                svg.querySelector('#f3-ck3-bg')?.setAttribute('stroke', '#fca5a5');
                const c3 = svg.querySelector('#f3-ck3');
                if (c3) { c3.textContent = '✓ 3. Cierre + Outbox'; c3.setAttribute('fill', '#b91c1c'); }
              }, null, 7.75);

              // Paso 4 (8.2s -> 10.6s): Actualiza PostgreSQL -> INTERRUMPIDA + Outbox
              flowTl.addLabel('step_3', 8.2);
              flowTl.call(() => setStep(3), null, 8.2);
              travel(flowTl, svg, 'f3-l-wdb', 'UPDATE + Outbox', '#dc2626', 8.35, 0.9);
              highlightNode(flowTl, svg, 'f3-n-db', '#dc2626', 9.15, 2.0);
              setStatus(flowTl, svg, 'f3-db-est', 'INTERRUMPIDA', '#b91c1c', '#fee2e2', 9.3);
              setText(flowTl, svg, 'f3-db-km', '7.80 km', '#0f172a', 9.5);
              setStatus(flowTl, svg, 'f3-db-proc', 'b1d2c3e4 ✓ Guardado', '#047857', '#d1fae5', 9.7);
              setStatus(flowTl, svg, 'f3-db-out', 'route_completed · PENDING', '#b45309', '#fef3c7', 9.9);
              setStatus(flowTl, svg, 'f3-wrk-st', 'ACK SQS ✓', '#047857', '#d1fae5', 10.0);
              setText(flowTl, svg, 'f3-rep-st', '✓ Ruta INTERRUMPIDA', '#047857', 10.1);

              // Paso 5 (10.7s -> 13.8s): Outbox Worker -> AWS SNS -> Fan-out AWS SQS
              flowTl.addLabel('step_4', 10.7);
              flowTl.call(() => setStep(4), null, 10.7);
              travel(flowTl, svg, 'f3-l-dbo', 'Lee outbox', '#d97706', 10.8, 0.7);
              highlightNode(flowTl, svg, 'f3-n-out', '#f59e0b', 11.4, 1.5);
              setStatus(flowTl, svg, 'f3-out-st', 'Publicando en SNS...', '#b45309', '#fef3c7', 11.5);
              travel(flowTl, svg, 'f3-l-osns', 'route_completed (INTERR.)', '#dc2626', 11.65, 1.15);
              highlightNode(flowTl, svg, 'f3-n-sns2', '#f59e0b', 12.7, 1.5);
              setStatus(flowTl, svg, 'f3-sns2-st', 'INTERRUMPIDA (+7.8km)', '#b45309', '#fef3c7', 12.8);
              setStatus(flowTl, svg, 'f3-db-out', 'route_completed · SENT ✓', '#047857', '#d1fae5', 12.8);
              setStatus(flowTl, svg, 'f3-out-st', 'Publicado en SNS ✓', '#047857', '#d1fae5', 12.85);
              travel(flowTl, svg, 'f3-l-ss2', 'Fan-out', '#d97706', 13.0, 0.85);
              highlightNode(flowTl, svg, 'f3-n-sqs2', '#d97706', 13.8, 2.0);
              setStatus(flowTl, svg, 'f3-sqs2-st', '4 colas SQS listas ✓', '#b45309', '#fef3c7', 13.9);

              // Paso 6 (14.2s -> 16.4s): Los mismos 4 microservicios reciben el cierre INTERRUMPIDA
              flowTl.addLabel('step_5', 14.2);
              flowTl.call(() => setStep(5), null, 14.2);
              travel(flowTl, svg, 'f3-l-s1', 'INTERRUMPIDA', '#dc2626', 14.35, 1.2);
              travel(flowTl, svg, 'f3-l-s2', '+7.80 km parcial', '#059669', 14.5, 1.2);
              travel(flowTl, svg, 'f3-l-s3', 'Cerrar ECST', '#d97706', 14.65, 1.2);
              travel(flowTl, svg, 'f3-l-s4', 'KPIs Interrumpida', '#7c3aed', 14.8, 1.2);

              highlightNode(flowTl, svg, 'f3-sub-1', '#dc2626', 15.5, 0);
              setStatus(flowTl, svg, 'f3-s1-st', 'Estado → INTERRUMPIDA ✓', '#b91c1c', '#fee2e2', 15.55);
              highlightNode(flowTl, svg, 'f3-sub-2', '#059669', 15.65, 0);
              setStatus(flowTl, svg, 'f3-s2-st', '45,127.80 km · BLOQUEADO ✓', '#047857', '#d1fae5', 15.7);
              highlightNode(flowTl, svg, 'f3-sub-3', '#d97706', 15.8, 0);
              setStatus(flowTl, svg, 'f3-s3-st', 'Ruta interrumpida (ECST) ✓', '#b45309', '#fef3c7', 15.85);
              highlightNode(flowTl, svg, 'f3-sub-4', '#7c3aed', 15.95, 0);
              setStatus(flowTl, svg, 'f3-s4-st', 'Siniestro y km parcial ✓', '#6d28d9', '#ede9fe', 16.0);
            },
          },
        };

        let activeFlowKey = 'start';
        let activeFlowTl = null;
        kit.loop({ kill() { if (activeFlowTl) { activeFlowTl.kill(); activeFlowTl = null; } } });

        const mountAndPlay = (key, startStep = 0) => {
          const flow = FLOWS[key];
          if (!flow) return;
          activeFlowKey = key;
          if (activeFlowTl) { activeFlowTl.kill(); activeFlowTl = null; }

          // Actualizar pestañas activas
          const tabsEl = kit.$('tabs');
          tabsEl.querySelectorAll('.seg-tab').forEach((b) => {
            b.classList.toggle('active', b.dataset.p === key);
          });

          const stageEl = kit.$('stageBox');
          const badge = stageEl.querySelector('#s02-badge');
          const ntitle = stageEl.querySelector('#s02-ntitle');
          const ndesc = stageEl.querySelector('#s02-ndesc');
          const evtag = stageEl.querySelector('#s02-evtag');
          const canvas = stageEl.querySelector('#s02-canvas');
          const pillsWrap = stageEl.querySelector('#s02-pills');

          evtag.textContent = flow.eventTag;

          // Construir píldoras de paso clicables en el pie
          pillsWrap.innerHTML = flow.steps.map((s, idx) => `
            <button type="button" class="s02-pill${key === 'incident' ? ' is-red' : ''}" data-step="${idx}">
              <span class="sp-n">${idx + 1}</span>
              <span>${s.short}</span>
            </button>`).join('');

          const setStep = (idx) => {
            const st = flow.steps[idx];
            if (!st) return;
            badge.textContent = `PASO ${idx + 1} / ${flow.steps.length}`;
            ntitle.textContent = st.title;
            ndesc.textContent = st.desc;
            pillsWrap.querySelectorAll('.s02-pill').forEach((p, i) => {
              p.classList.toggle('active', i === idx);
              p.classList.toggle('done', i < idx);
            });
          };

          canvas.innerHTML = flow.renderSvg();
          const svg = canvas.querySelector('svg');
          setStep(0);

          const flowTl = gsap.timeline();
          activeFlowTl = flowTl;
          flow.buildTimeline(flowTl, svg, setStep);

          if (startStep > 0) {
            const lbl = `step_${startStep}`;
            if (flowTl.labels[lbl] != null) {
              flowTl.seek(lbl, false).play();
            }
          }

          // Permitir saltar o repetir desde cualquier píldora de paso limpiamente
          pillsWrap.querySelectorAll('.s02-pill').forEach((pill) => {
            pill.addEventListener('click', (e) => {
              e.stopPropagation();
              const idx = parseInt(pill.dataset.step, 10);
              mountAndPlay(activeFlowKey, idx);
            });
          });
        };

        // Registrar helpers en kit.data para los beats 1 y 2
        kit.data.selectFlow = mountAndPlay;

        tl.call(() => {
          const tabs = kit.$('tabs').querySelectorAll('.seg-tab');
          tabs.forEach((btn) => {
            if (btn.dataset.bound) return;
            btn.dataset.bound = '1';
            btn.addEventListener('click', (e) => {
              e.stopPropagation();
              mountAndPlay(btn.dataset.p);
            });
          });
          const replayBtn = kit.$('tabs').querySelector('#s02-replay');
          if (replayBtn && !replayBtn.dataset.bound) {
            replayBtn.dataset.bound = '1';
            replayBtn.addEventListener('click', (e) => {
              e.stopPropagation();
              mountAndPlay(activeFlowKey);
            });
          }
          mountAndPlay('start');
        }, null, at + '+=0.15');
      },
    },
    {
      caption: '<b>Proceso 2 · Finalizar Ruta:</b> el conductor ingresa el nuevo odómetro, calculamos la distancia internamente (18.45 km), cerramos la ruta y notificamos por AWS SNS/SQS.',
      run(kit, tl, at) {
        tl.call(() => kit.data.selectFlow && kit.data.selectFlow('finish'), null, at + '+=0.06');
      },
    },
    {
      caption: '<b>Proceso 3 · Incidente Grave:</b> ante un accidente reportado al área externa de Incidentes, escuchamos severe_incident_reported_event en SQS y marcamos la ruta como INTERRUMPIDA.',
      run(kit, tl, at) {
        tl.call(() => kit.data.selectFlow && kit.data.selectFlow('incident'), null, at + '+=0.06');
      },
    },
  ],
});
