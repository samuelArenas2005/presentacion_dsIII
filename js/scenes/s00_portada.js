/* =========================================================================
   Escena 01 · Portada Principal — Presentación del Equipo y Alcance
   ========================================================================= */
window.SCENES = window.SCENES || [];
window.SCENES.push({
  id: 's00_portada',
  num: '01',
  phase: 'Presentación',
  isCover: true,
  kicker: 'Universidad del Valle · Desarrollo de Software III',
  title: 'FleetOps — Telemetría y Rutas',
  sub: 'Presentación del Grupo 06, integrantes y recorrido del proyecto.',
  pos: { x: 0, y: -1550 },
  beats: [
    {
      caption: '',
      run(kit, tl, at) {
        kit.box('coverHome', {
          x: 0, y: 0, w: 1920, h: 1080,
          html: `
            <div style="position:absolute;inset:0;display:grid;grid-template-columns:1.12fr 0.88fr;align-items:center;padding:110px 110px;gap:76px">
              <!-- Columna izquierda: Identidad y alcance -->
              <div>
                <div style="display:inline-flex;align-items:center;gap:14px">
                  <img src="assets/logos/univalle.svg" alt="Universidad del Valle" style="height:68px;border-radius:6px">
                  <div>
                    <div style="font:700 14px var(--mono);color:var(--univalle);letter-spacing:1.8px;text-transform:uppercase">Universidad del Valle</div>
                    <div style="font:600 16px var(--sans);color:var(--muted);margin-top:4px">750027C · Desarrollo de Software III · 2026</div>
                  </div>
                </div>

                <div style="font:800 80px/1.03 var(--sans);letter-spacing:-2.8px;color:var(--ink);margin-top:38px">
                  FleetOps<br><span style="color:var(--accent)">Telemetría y Rutas</span>
                </div>

                <div style="font:500 24px/1.5 var(--sans);color:var(--ink2);margin-top:28px;max-width:740px">
                  Diseño, arquitectura y despliegue continuo de un microservicio backend distribuido para la gestión de rutas y telemetría de <b>FleetCorp S.A.</b>
                </div>

                <div style="width:96px;height:4px;background:var(--navy);border-radius:2px;margin-top:36px"></div>
              </div>

              <!-- Columna derecha: Integrantes del Grupo 06 -->
              <div style="background:rgba(255,255,255,0.96);border:1.5px solid var(--line);border-radius:22px;padding:34px 38px;box-shadow:var(--shadow-lg)">
                <div style="padding-bottom:18px;border-bottom:1.5px solid var(--line)">
                  <div style="font:700 13px var(--mono);color:var(--muted);letter-spacing:1.6px;text-transform:uppercase">Integrantes</div>
                  <div style="font:800 28px var(--sans);color:var(--ink);margin-top:4px">Grupo 06</div>
                </div>

                <div style="display:flex;flex-direction:column;margin-top:10px">
                  <div style="display:flex;justify-content:space-between;align-items:center;padding:14px 0;border-bottom:1px solid var(--line)">
                    <span style="font:600 19px var(--sans);color:var(--ink)">Sara Julissa Hernández</span>
                    <span class="mono" style="font-size:16px;font-weight:700;color:var(--muted)">2610102</span>
                  </div>
                  <div style="display:flex;justify-content:space-between;align-items:center;padding:14px 0;border-bottom:1px solid var(--line)">
                    <span style="font:600 19px var(--sans);color:var(--ink)">Ana Sofía Cantillo Bolaños</span>
                    <span class="mono" style="font-size:16px;font-weight:700;color:var(--muted)">2610112</span>
                  </div>
                  <div style="display:flex;justify-content:space-between;align-items:center;padding:14px 0;border-bottom:1px solid var(--line)">
                    <span style="font:600 19px var(--sans);color:var(--ink)">Juan David Rincón</span>
                    <span class="mono" style="font-size:16px;font-weight:700;color:var(--muted)">2342032</span>
                  </div>
                  <div style="display:flex;justify-content:space-between;align-items:center;padding:14px 0;border-bottom:1px solid var(--line)">
                    <span style="font:600 19px var(--sans);color:var(--ink)">Samuel Arenas Valencia</span>
                    <span class="mono" style="font-size:16px;font-weight:700;color:var(--muted)">2341928</span>
                  </div>
                  <div style="display:flex;justify-content:space-between;align-items:center;padding:14px 0;border-bottom:1px solid var(--line)">
                    <span style="font:600 19px var(--sans);color:var(--ink)">Miguel Ángel Castillo</span>
                    <span class="mono" style="font-size:16px;font-weight:700;color:var(--muted)">2341975</span>
                  </div>
                  <div style="display:flex;justify-content:space-between;align-items:center;padding:14px 0 4px">
                    <span style="font:600 19px var(--sans);color:var(--ink)">Juan Esteban Pereira</span>
                    <span class="mono" style="font-size:16px;font-weight:700;color:var(--muted)">2569259</span>
                  </div>
                </div>

                <div style="margin-top:20px;padding-top:16px;border-top:1px solid var(--line);font:500 14.5px var(--sans);color:var(--muted)">
                  Docente: <b style="color:var(--ink)">Manuel Alejandro Pastrana Pardo, PhD.</b>
                </div>
              </div>
            </div>`,
        });
        kit.show(tl, 'coverHome', at, { y: 20, dur: 0.55 });
      },
    },
  ],
});
