/* Dos demos: publicación en SNS y consumo en SQS. */
(() => {
  const slots = [
    { id: 'sns-topico', title: 'Suscripciones de fleetops-eventos', file: 'sns_fleetops_suscripciones.svg', note: 'Transcripción de la captura de AWS: cuatro colas y una suscripción por correo. No muestra filtros ni entregas.' },
    { id: 'sqs-colas', title: 'Colas de Telemetría', file: 'sqs_telemetria_colas.png', note: 'Se ven la cola principal y la DLQ; no se ve la política de redrive.' },
    { id: 'sqs-politica', title: 'Política de acceso de la cola', file: 'sqs_telemetria_politica_acceso.png', note: 'La regla de suscripción aparece cortada. Revisá la condición completa.' },
  ];
  const icon = (name) => window.I(name);
  const node = (id, x, y, w, type, title, label) => ({ id, x, y, w, type, title, label });
  const frame = (active, title, text, edges = [], state = '', tone = '') =>
    ({ active, title, text, edges, state, tone });

  const rejectedGraph = {
    nodes: [
      node('send', 24, 138, 235, 'PRODUCTOR · G5', 'Incidentes', 'Evento de otro tipo'),
      node('topic', 380, 138, 258, 'TÓPICO SNS', 'SNS de Incidentes', 'Filtro por event_type'),
      node('queue', 853, 138, 272, 'DESTINO SQS · G6', 'Telemetría', 'telemetria-eventos'),
    ],
    paths: { published: 'M259 182 H380', accepted: 'M638 182 H853' },
  };

  const routeQueues = [
    node('g2', 912, 38, 225, 'COLA PROPIA · G2', 'Asignaciones', 'assignments_routes_queue'),
    node('g7', 912, 129, 225, 'COLA PROPIA · G7', 'Vehículos', 'vehicles_queue'),
    node('g10', 912, 220, 225, 'COLA PROPIA · G10', 'Reportes', 'reporting_queue'),
  ];

  function routeFlow(kind) {
    const incident = kind === 'incident';
    const started = kind === 'start';
    const method = started ? 'POST /route/start' : 'POST /route';
    const event = started ? 'route_started_event' : 'route_completed_event';
    const state = started ? 'EN_CURSO' : incident ? 'INTERRUMPIDA' : 'FINALIZADA';
    return {
      id: kind,
      label: started ? 'Iniciar ruta' : incident ? 'Incidente grave' : 'Finalizar ruta',
      nodes: [
        node('input', 18, 32, 166, incident ? 'PRODUCTOR · G5' : 'APP MÓVIL', incident ? 'Incidentes' : 'Conductor', incident ? 'Incidente grave' : method),
        node('edge', 221, 32, 168, incident ? 'SNS · ENTRADA' : 'HTTP · JWT', incident ? 'Tópico SNS' : 'API Gateway', incident ? 'Filtra por tipo' : 'Enruta la solicitud'),
        node('api', 426, 32, 178, incident ? 'SQS · ENTRADA' : 'FASTAPI · G6', incident ? 'Cola SQS' : 'Telemetría', incident ? 'telemetria-eventos' : started ? 'Valida asignación' : 'Valida la ruta activa'),
        node('db', 641, 32, 199, 'POSTGRESQL', state, 'Ruta + outbox'),
        node('outbox', 426, 220, 178, 'ASÍNCRONO', 'Publicador', 'Lee el outbox'),
        node('topic', 641, 220, 199, 'SNS · SALIDA', 'Tópico SNS', 'fleetops-eventos'),
        ...routeQueues,
      ],
      paths: {
        request: 'M184 76 H221',
        ingress: 'M389 76 H426',
        commit: 'M604 76 H641',
        pending: 'M740 120 V151 Q740 165 726 165 H529 Q515 165 515 179 V220',
        publish: 'M604 264 H641',
        g2: 'M840 264 H867 Q879 264 879 252 V94 Q879 82 891 82 H912',
        g7: 'M840 264 H867 Q879 264 879 252 V185 Q879 173 891 173 H912',
        g10: 'M840 264 H912',
      },
      steps: [
        incident
          ? frame(['input'], 'Incidentes avisa a Telemetría', 'G5 publica severe_incident_reported_event. Acá el disparador es un evento, no una petición del conductor.', [], 'EVENTO DE ENTRADA')
          : frame(['input'], started ? 'El conductor toca «Iniciar ruta»' : 'El conductor pide finalizar la ruta', started ? 'La app envía el asignacion_id. SNS y SQS todavía no participan.' : 'La app envía la petición de cierre por HTTP; SNS entra después de guardar la ruta.', [], 'SOLICITUD HTTP'),
        incident
          ? frame(['edge'], 'SNS evalúa la suscripción', 'Si el atributo coincide, el tópico puede entregar una copia a la cola autorizada.', ['request'], 'COINCIDE')
          : frame(['edge'], 'La solicitud pasa por el Gateway', `La petición llega a Telemetría por ${method}, con el JWT del conductor.`, ['request'], 'HTTP + JWT'),
        incident
          ? frame(['api'], 'La cola entrega el incidente al worker', 'El worker lee telemetria-eventos, deduplica el evento y busca la ruta activa de la asignación.', ['ingress'], 'RECEIVEMESSAGE')
          : frame(['api'], started ? 'Telemetría valida con Asignaciones' : 'Telemetría valida la ruta activa', started ? 'Consulta la asignación por REST: debe existir, estar PENDIENTE, pertenecer al conductor y no tener una ruta registrada. El vehiculo_id viene de Asignaciones.' : 'Verifica que la ruta esté activa y corresponda al conductor antes de calcular la distancia final.', ['ingress'], 'VALIDACIÓN'),
        frame(['db'], `La ruta queda ${state}`, incident ? 'Calcula la distancia parcial, guarda el cierre y deja route_completed_event en el outbox. Tras el commit puede confirmar la entrada en SQS.' : started ? 'Guarda la ruta con origen en el Centro de Operaciones y route_started_event en la misma transacción. Responde 201 sin esperar a SNS.' : 'Guarda el cierre y route_completed_event en la misma transacción. La respuesta HTTP no espera a que otros servicios consuman.', ['commit'], 'COMMIT'),
        frame(['outbox'], 'El publicador lee el outbox', `Toma ${event} y lo intenta publicar. Si el intento falla, el evento queda pendiente.`, ['pending'], 'PENDIENTE'),
        frame(['topic'], 'SNS recibe el evento de Telemetría', `El mensaje ${event} lleva su tipo como atributo. SNS evalúa el filtro de cada suscripción.`, ['publish'], 'PUBLICADO'),
        frame(['g2', 'g7', 'g10'], 'SNS entrega copias a las colas que coinciden', 'Asignaciones, Vehículos y Reportes tienen sus colas en el tópico. La captura confirma las suscripciones, no los filtros ni el consumo de este evento.', ['g2', 'g7', 'g10'], 'FAN-OUT'),
      ],
    };
  }

  const sns = {
    id: 's15c_sns_sqs', label: 'SNS', x: 16800, title: 'SNS: publicar, filtrar y distribuir',
    sub: 'El tópico evalúa cada suscripción y solo entrega a las que coinciden',
    captureIds: ['sns-topico'],
    intro: ['Del BPMN al evento en SNS', 'Compará el inicio y cierre por HTTP con el cierre disparado por un incidente.'],
    callout: ['Acceso al tópico vs. filtro', 'La política del tópico puede autorizar <code>sns:Publish</code> y <code>sns:Subscribe</code>. El filtro de cada suscripción decide qué eventos pasan.'],
    profiles: [
      routeFlow('start'),
      routeFlow('finish'),
      routeFlow('incident'),
      {
        id: 'reject', label: 'Sin coincidencia',
        ...rejectedGraph,
        steps: [
          frame(['send'], 'Incidentes publica otro evento', 'En este ejemplo, el tipo no es severe_incident_reported_event.', [], 'PUBLICADO'),
          frame(['topic'], 'SNS comprueba el filtro', 'Compara event_type con el valor permitido en la suscripción.', ['published'], 'EVALUANDO'),
          frame(['topic'], 'SNS no lo entrega a esta cola', 'No hay coincidencia. Telemetría no recibe ningún mensaje para este caso.', [], 'FILTRADO', 'warn'),
        ],
      },
    ],
  };

  const sqsGraph = {
    nodes: [
      node('queue', 22, 98, 211, 'SQS · ENTRADA', 'Disponible', 'telemetria-eventos'),
      node('worker', 308, 98, 226, 'WORKER · G6', 'En proceso', 'ReceiveMessage'),
      node('commit', 627, 98, 220, 'POSTGRESQL', 'Guardado', 'Ruta + outbox'),
      node('ack', 926, 98, 208, 'SQS · ACK', 'Eliminado', 'DeleteMessage'),
      node('expiry', 308, 237, 226, 'SIN ACK', 'Vence el plazo', 'Visibility timeout'),
    ],
    paths: {
      read: 'M233 142 H308',
      persist: 'M534 142 H627',
      delete: 'M847 142 H926',
      timeout: 'M421 186 V237',
      requeue: 'M308 281 H145 Q127 281 127 263 V186',
    },
  };
  const receive = (attempt) => frame(['worker'], 'El worker lee el mismo mensaje #01',
    'ReceiveMessage lo oculta temporalmente. Leer no equivale a borrar.', ['read'], 'ENTREGA ' + attempt);
  const finish = [
    frame(['commit'], 'Telemetría guarda el cambio', 'Persiste la ruta INTERRUMPIDA y el outbox en la misma transacción.', ['persist'], 'COMMIT'),
    frame(['ack'], 'SQS elimina el mensaje #01', 'Tras el commit, el worker confirma con DeleteMessage. La salida por SNS se publica aparte desde el outbox.', ['delete'], 'CONFIRMADO'),
  ];
  const ready = frame(['queue'], 'El mensaje #01 espera en la cola', 'SNS ya hizo la entrega. Ahora Telemetría puede leer el mensaje cuando esté lista.', [], 'DISPONIBLE');
  const startedDelivery = {
    id: 'start-delivery', label: 'Entrega de inicio',
    nodes: [
      node('topic', 22, 115, 216, 'SNS · SALIDA', 'fleetops-eventos', 'route_started_event'),
      node('queue', 298, 115, 237, 'SQS · ASIGNACIONES', 'Copia disponible', 'assignments_routes_queue'),
      node('worker', 595, 115, 238, 'WORKER · G2', 'Consume la copia', 'ReceiveMessage'),
      node('ack', 892, 115, 235, 'SQS · ASIGNACIONES', 'Copia eliminada', 'DeleteMessage'),
    ],
    paths: { deliver: 'M238 159 H298', receive: 'M535 159 H595', ack: 'M833 159 H892' },
    steps: [
      frame(['topic'], 'El inicio ya se publicó por SNS', 'Telemetría guardó la ruta y publicó route_started_event. Esta demo sigue una de las copias de salida.', [], 'EVENTO DE SALIDA'),
      frame(['queue'], 'La copia espera en la cola de Asignaciones', 'Si el filtro coincide, SNS entrega a assignments_routes_queue. No usa la cola de entrada de Telemetría.', ['deliver'], 'DISPONIBLE'),
      frame(['worker'], 'Asignaciones lee su copia', 'El worker recibe su mensaje y la copia queda temporalmente invisible. Las otras colas tienen su propio ciclo de lectura.', ['receive'], 'EN PROCESO'),
      frame(['ack'], 'El consumidor confirma su entrega', 'Si el procesamiento termina bien, el consumidor borra su copia. Eso no borra las entregas de otros equipos.', ['ack'], 'CONFIRMADO'),
    ],
  };

  const sqs = {
    id: 's15c_sqs', label: 'SQS', x: 19200, title: 'SQS: recibir, reintentar y borrar',
    sub: 'Cada cola conserva su entrega hasta que su consumidor la confirma',
    captureIds: ['sqs-colas', 'sqs-politica'],
    intro: ['¿Qué pasa después de la entrega?', 'Seguí una copia de inicio o compará el éxito y la reentrega del incidente.'],
    callout: ['¿Qué tópico puede enviar a la cola?', 'La política de la cola autoriza <code>sqs:SendMessage</code>. AWS recomienda limitarlo al ARN del tópico con <code>aws:SourceArn</code>.'],
    profiles: [
      startedDelivery,
      { id: 'success', label: 'Incidente sin fallo', ...sqsGraph, steps: [ready, receive(1), ...finish] },
      { id: 'retry', label: 'Incidente con reentrega', ...sqsGraph, steps: [
        ready, receive(1),
        frame(['expiry'], 'Vence la visibilidad sin confirmación', 'El worker no borró el mensaje. SQS puede ofrecerlo de nuevo.', ['timeout'], 'SIN ACK', 'warn'),
        frame(['queue'], 'El mensaje #01 reaparece', 'Es el mismo mensaje, no un evento nuevo de SNS. Telemetría deduplica por ID de evento.', ['requeue'], 'VISIBLE OTRA VEZ'),
        receive(2), ...finish,
      ] },
    ],
  };

  const marker = '<marker id="aws-arrowhead" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M1 1 L7 4 L1 7" fill="none" stroke="context-stroke" stroke-width="1.3"/></marker>';
  function diagram(profile) {
    return `
      <svg class="aws-wires" viewBox="0 0 1150 338" aria-hidden="true">
        <defs>${marker}</defs>
        ${Object.entries(profile.paths).map(([key, d]) => `<path data-wire="${key}" d="${d}" marker-end="url(#aws-arrowhead)"/>`).join('')}
        ${Array.from({length: 3}, () => '<circle class="aws-packet" r="8" cx="0" cy="0"/>').join('')}
      </svg>
      ${profile.nodes.map(({id, x, y, w, type, title, label}) => `
        <div class="aws-map-node" style="left:${x}px;top:${y}px;width:${w}px" data-flow-node="${id}">
          <span>${type}</span><strong>${title}</strong><small>${label}</small>
        </div>`).join('')}`;
  }

  function markup(model) {
    return `
      <div class="aws-comms interactive">
        <div class="aws-lesson">
          <header class="aws-heading"><span class="aws-kicker">${model.label} / SIMULACIÓN</span><h2>${model.intro[0]}</h2><p>${model.intro[1]}</p></header>
          <div class="aws-toolbar">
            <div class="aws-scenarios" aria-label="Iniciar un escenario">
              ${model.profiles.map(({id, label}) => `<button type="button" class="aws-btn aws-scenario" data-profile="${id}" aria-pressed="false">${icon('play')} ${label}</button>`).join('')}
            </div>
            <button type="button" class="aws-btn" data-pause disabled>Pausar</button>
          </div>
          <div class="aws-map" data-map aria-label="Diagrama del escenario">${diagram(model.profiles[0])}</div>
          <div class="aws-callout" role="status">
            <span class="aws-state" data-flow-state>LISTO</span>
            <strong data-flow-title>Elegí un escenario para iniciar</strong>
            <span data-flow-text>La simulación corre sola. No se envían mensajes a AWS.</span>
          </div>
          <footer class="aws-footer"><span>Un clic inicia o repite el escenario.</span><button type="button" class="aws-btn" data-evidence>Ver capturas de AWS →</button></footer>
        </div>
        <aside class="aws-side">
          <header><span class="aws-kicker">FLEETOPS EN AWS</span><h3>Política de acceso</h3></header>
          <section class="aws-rule"><strong>${model.callout[0]}</strong><p>${model.callout[1]}</p></section>
        </aside>
      </div>`;
  }

  function bindFlow(kit, model) {
    const root = kit.$('messaging');
    const find = (sel) => root.querySelector(sel);
    const map = find('[data-map]');
    const pause = find('[data-pause]');
    const state = find('[data-flow-state]');
    const title = find('[data-flow-title]');
    const text = find('[data-flow-text]');
    const controls = [...root.querySelectorAll('[data-profile]')];
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let playback;
    kit.loops.push({ kill: () => playback?.kill() });

    function play(profile) {
      playback?.kill();
      map.innerHTML = diagram(profile);
      const stops = [...map.querySelectorAll('[data-flow-node]')];
      const wires = new Map([...map.querySelectorAll('[data-wire]')].map((el) => [el.dataset.wire, el]));
      const packets = [...map.querySelectorAll('.aws-packet')];
      controls.forEach((control) => control.setAttribute('aria-pressed', String(control.dataset.profile === profile.id)));
      pause.disabled = false;
      pause.textContent = 'Pausar';
      function show(step) {
        for (const stop of stops) {
          const active = step.active.includes(stop.dataset.flowNode);
          if (stop.classList.contains('is-active')) stop.classList.add('is-visited');
          stop.classList.toggle('is-active', active);
          stop.classList.toggle('is-warn', active && step.tone === 'warn');
        }
        state.textContent = step.state;
        state.dataset.tone = step.tone;
        title.textContent = step.title;
        text.textContent = step.text;
      }

      const tl = playback = gsap.timeline({
        paused: true,
        onComplete() { pause.disabled = true; pause.textContent = 'Pausar'; },
      });
      const transit = reduced ? 0.1 : 0.64;
      const hold = reduced ? 1.0 : 1.25;
      show(profile.steps[0]);
      let start = hold;
      for (const step of profile.steps.slice(1)) {
        step.edges.forEach((edge, index) => {
          const wire = wires.get(edge);
          const dot = packets[index];
          tl.call(() => wire.classList.add('is-traced'), [], start);
          if (reduced) return;
          const total = wire.getTotalLength();
          const cursor = { distance: 0 };
          function update() {
            const {x, y} = wire.getPointAtLength(cursor.distance);
            dot.setAttribute('cx', x);
            dot.setAttribute('cy', y);
          }
          tl.to(cursor, {
            distance: total, duration: transit, ease: 'none',
            onStart() { update(); dot.classList.add('is-moving'); },
            onUpdate: update,
            onComplete() { dot.classList.remove('is-moving'); },
          }, start);
        });
        tl.call(() => show(step), [], start + (step.edges.length ? transit : 0));
        start += hold + (step.edges.length ? transit : 0);
      }
      tl.play(0);
    }

    for (const control of controls) {
      control.addEventListener('click', () => play(model.profiles.find(({id}) => id === control.dataset.profile)));
    }
    pause.addEventListener('click', () => {
      const paused = !playback.paused();
      playback.paused(paused);
      pause.textContent = paused ? 'Reanudar' : 'Pausar';
    });
    find('[data-evidence]').addEventListener('click', () => window.Engine.next());
    root.addEventListener('keydown', (event) => {
      if (event.target.closest('button') && ['Space', 'Enter'].includes(event.code)) event.stopPropagation();
    });
    return () => playback?.kill();
  }

  function mountEvidence(kit, tl, at, shownSlots) {
    const layout = shownSlots.length === 1
      ? [{ x: 230, y: 170, w: 1460, h: 750 }]
      : [{ x: 84, y: 170, w: 1752, h: 250 }, { x: 84, y: 438, w: 1752, h: 482 }];

    shownSlots.forEach(({ id, title, file, note }, index) => {
      kit.box(id, { ...layout[index], cls: 'aws-evidence-frame', html: window.Hx.evidence(file, title, note) });
      const frame = kit.$(id).querySelector('.ev-slot');
      frame.tabIndex = 0;
      frame.setAttribute('role', 'button');
      frame.setAttribute('aria-label', `Ampliar: ${title}`);
      frame.addEventListener('keydown', (event) => {
        if (!['Space', 'Enter'].includes(event.code)) return;
        event.preventDefault();
        event.stopPropagation();
        frame.click();
      });
    });

    tl.call(() => kit.data.stopFlow(), [], at);
    kit.hide(tl, 'messaging', at, { dur: 0.2 });
    kit.show(tl, shownSlots.map(({ id }) => id), at + '+=0.2', { dur: 0.3, stagger: 0.08 });
  }

  for (const model of [sns, sqs]) {
    const shownSlots = slots.filter(({id}) => model.captureIds.includes(id));
    window.SCENES.push({
      id: model.id,
      phase: 'Infraestructura y mensajería',
      kicker: 'FleetOps · Mensajería en AWS',
      title: model.title,
      sub: model.sub,
      pos: { x: model.x, y: 6200 },
      captureKeyboard: true,
      beats: [
        {
          caption: '',
          run(kit, tl, at) {
            kit.box('messaging', { x: 84, y: 170, w: 1752, h: 763, html: markup(model) });
            kit.data.stopFlow = bindFlow(kit, model);
            kit.show(tl, 'messaging', at);
          },
        },
        {
          caption: 'Capturas de la consola de AWS. Hacé clic para ampliar.',
          run(kit, tl, at) {
            mountEvidence(kit, tl, at, shownSlots);
          },
        },
      ],
    });
  }
})();
