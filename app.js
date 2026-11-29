(() => {
  const D = window.TABLERO;
  D.esferas = window.ESFERAS || [];
  D.conceptos = window.CONCEPTOS || [];
  D.videos = window.VIDEOS || {};
  const app = document.getElementById('app');
  const hoja = document.getElementById('hoja');
  const velo = document.getElementById('velo');
  const hojaCuerpo = document.getElementById('hoja-cuerpo');
  const bloque = id => D.bloques.find(b => b.id === id);
  const esfera = n => D.esferas.find(e => e.n === n);
  // Una esfera cita varios minutos del mismo video: se cuentan los videos distintos.
  const nVideos = e => new Set((e.videos || []).map(v => v.id)).size;
  const reducido = matchMedia('(prefers-reduced-motion: reduce)');
  // Alto real de la ventana: 100dvh no siempre coincide (vistas embebidas, barras del navegador).
  const fijarAlto = () => document.documentElement.style.setProperty('--alto', innerHeight + 'px');
  fijarAlto(); addEventListener('resize', fijarAlto);

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const parrafos = s => esc(s).split(/\n{2,}/).map(p => `<p>${p.replace(/\n/g, '<br>')}</p>`).join('');
  const TEMA = () => D.tema.nombre;

  // Lo estudiado es de cada quien: vive solo en su navegador.
  const CLAVE = 'tablero-ecommerce-estudiadas';
  const leerEstudiadas = () => { try { return JSON.parse(localStorage.getItem(CLAVE)) || []; } catch { return []; } };
  const guardarEstudiadas = l => { try { localStorage.setItem(CLAVE, JSON.stringify(l)); } catch { /* sin almacenamiento */ } };

  const avisar = (() => {
    const el = document.createElement('div');
    el.className = 'aviso-copiado'; el.setAttribute('role', 'status');
    document.body.appendChild(el);
    let t;
    return msg => { el.textContent = msg; el.classList.add('ver'); clearTimeout(t); t = setTimeout(() => el.classList.remove('ver'), 1800); };
  })();

  // ---------- Videos ----------
  const video = id => (D.videos || {})[id] || { titulo: 'Video', canal: '' };
  const seg = t => { if (!t) return 0; const p = String(t).split(':').map(Number); return p.length === 2 ? p[0] * 60 + p[1] : p[0] * 3600 + p[1] * 60 + p[2]; };
  const urlVideo = (id, t) => `https://www.youtube.com/watch?v=${id}${t ? `&t=${seg(t)}s` : ''}`;
  const cita = c => {
    const v = video(c.id);
    return `<li><a href="${urlVideo(c.id, c.t)}" target="_blank" rel="noopener">
      <img src="https://i.ytimg.com/vi/${c.id}/mqdefault.jpg" alt="" loading="lazy" width="96" height="54">
      <span><strong>${esc(c.nota || v.titulo)}</strong><small>${esc(v.canal)}${c.t ? ' · min ' + esc(c.t) : ''}</small></span></a></li>`;
  };

  // ---------- Markdown para NotebookLM ----------
  function fichaMarkdown(e) {
    const b = bloque(e.bloque);
    const l = [`# Esfera ${e.n}: ${e.titulo}`, '', `Tema: ${TEMA()}. Bloque: ${b.nombre} (${b.idea}).`, '', `## La pregunta`, e.pregunta, ''];
    if (e.esencial?.length) l.push('## Lo esencial', ...e.esencial.map(x => `- ${x}`), '');
    if (e.porque) l.push('## Por qué importa', e.porque, '');
    if (e.paraque) l.push('## Para qué sirve', e.paraque, '');
    if (e.como) l.push('## Cómo se hace', e.como, '');
    if (e.contenido) l.push('## Explicación completa', e.contenido, '');
    if (e.preguntas?.length) { l.push('## Preguntas con respuesta'); e.preguntas.forEach(p => l.push(`- Pregunta: ${p.p}`, `  Respuesta: ${p.r}`)); l.push(''); }
    if (e.videos?.length) l.push('## Dónde se dice', ...e.videos.map(c => `- ${video(c.id).titulo} (${video(c.id).canal})${c.t ? ' min ' + c.t : ''}: ${urlVideo(c.id, c.t)}`), '');
    return l.join('\n');
  }
  const prompt = e => `Enfócate solo en la esfera ${e.n} de ${TEMA()}: "${e.titulo}".
Explícamelo como a alguien que va a montar su propio e-commerce en Colombia: simple pero con rigor y con números.
Responde: ${e.pregunta}
Usa solo lo que dicen las fuentes; si algo no está en ellas, dilo.
Termina con 3 preguntas de práctica y sus respuestas.`;
  function descargar(nombre, texto) {
    const url = URL.createObjectURL(new Blob([texto], { type: 'text/markdown;charset=utf-8' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: nombre });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  async function copiar(texto, msg = 'Copiado') {
    try { await navigator.clipboard.writeText(texto); avisar(msg); } catch { avisar('No se pudo copiar. Selecciónalo a mano.'); }
  }

  // ---------- Conceptos ----------
  const CONC = D.conceptos;
  const concepto = id => CONC.find(c => c.id === id);
  const frasesDe = t => t.split(/(?<=[.:])\s+(?=[A-ZÁÉÍÓÚÑ0-9"(¿])/).map(x => x.trim()).filter(Boolean);
  const conceptoMarkdown = c => [`## ${c.nombre}`, '', `Qué es: ${c.que}`, '', `Analogía: ${c.analogia}`, '', `En e-commerce: ${c.enTema}`, '',
    `Pregunta: ${c.pregunta.p}`, `Respuesta: ${c.pregunta.r}`, ...(c.video ? ['', `Video: ${video(c.video.id).titulo} ${urlVideo(c.video.id, c.video.t)}`] : [])].join('\n');
  const conceptosMarkdown = () => [`# Conceptos clave de ${TEMA()}`, '', ...(D.gruposConceptos || []).flatMap(g =>
    [`# ${g.nombre}: ${g.idea}`, '', ...CONC.filter(c => c.grupo === g.id).map(c => conceptoMarkdown(c) + '\n')])].join('\n');

  function vistaConceptos() {
    const grupos = (D.gruposConceptos || []).map((g, gi) => {
      const items = CONC.filter(c => c.grupo === g.id).map((c, i) => `
        <li class="entra" style="--i:${gi + i}"><a class="concepto-card texto" href="#/concepto/${c.id}">
          <span class="concepto-txt"><strong>${esc(c.nombre)}</strong><small>${esc(c.que)}</small></span>
          <i class="ph-bold ph-arrow-up-right concepto-ir" aria-hidden="true"></i></a></li>`).join('');
      return items ? `<section class="bloque"><div class="bloque-cab"><h2>${esc(g.nombre)}</h2><p>${esc(g.idea)}</p></div><ul class="conceptos">${items}</ul></section>` : '';
    }).join('');
    return `<section class="entra"><h1>Conceptos clave</h1>
        <p class="bajada">El vocabulario del e-commerce en una frase cada uno, con una analogía y el minuto exacto del video donde se explica.</p>
        <div class="acciones"><button class="btn btn-2" data-conceptos>Descargar para NotebookLM <i class="ph-bold ph-download-simple"></i></button></div></section>
      ${grupos || '<div class="vacio"><i class="ph-bold ph-hourglass"></i><p>Los conceptos llegan a medida que se procesan los videos.</p></div>'}`;
  }

  function vistaConcepto(id) {
    const c = concepto(id);
    if (!c) return `<section><h1>Ese concepto no existe</h1><div class="acciones"><a class="btn btn-1" href="#/conceptos">Ver conceptos</a></div></section>`;
    const g = (D.gruposConceptos || []).find(x => x.id === c.grupo);
    const enEsferas = D.esferas.filter(e => (e.conceptos || []).includes(c.id));
    const i = CONC.indexOf(c), ant = CONC[i - 1], sig = CONC[i + 1];
    return `<nav class="migas" aria-label="Ubicación"><a href="#/conceptos">Conceptos</a><span aria-hidden="true">/</span><span>${esc(g ? g.nombre : '')}</span></nav>
      <section class="ficha-cab entra"><h1>${esc(c.nombre)}</h1><p class="pregunta">${esc(c.que)}</p></section>
      <div class="concepto-ficha"><div>
          <div class="panel entra" style="--i:1"><h3>Para entenderlo fácil</h3><p class="frase">${esc(c.analogia)}</p></div>
          <div class="panel entra esencial" style="--i:2"><h3>En e-commerce, concretamente</h3><ol class="puntos">${frasesDe(c.enTema).map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>
          <div class="panel entra" style="--i:3"><h3>Pregunta de práctica</h3><div class="acordeon"><details><summary>${esc(c.pregunta.p)}</summary><ul><li>${esc(c.pregunta.r)}</li></ul></details></div></div>
        </div><aside>
          ${c.video ? `<div class="panel entra" style="--i:2"><h3>Dónde se explica</h3><ul class="citas">${cita(c.video)}</ul></div>` : ''}
          ${enEsferas.length ? `<div class="panel entra" style="--i:3"><h3>Aparece en</h3><div class="chips">${enEsferas.map(e => `<a class="chip" href="#/esfera/${e.n}">${e.n}. ${esc(e.titulo)}</a>`).join('')}</div></div>` : ''}
        </aside></div>
      <nav class="nav-esferas" aria-label="Recorrido de conceptos">
        ${ant ? `<a href="#/concepto/${ant.id}"><small><i class="ph-bold ph-arrow-left"></i> Anterior</small><span>${esc(ant.nombre)}</span></a>` : '<span></span>'}
        ${sig ? `<a class="sig" href="#/concepto/${sig.id}"><small>Siguiente <i class="ph-bold ph-arrow-right"></i></small><span>${esc(sig.nombre)}</span></a>` : `<a class="sig" href="#/conceptos"><small>Terminaste</small><span>Volver a conceptos</span></a>`}
      </nav>`;
  }

  // ---------- El mapa ----------
  // Los bloques van en círculo alrededor del centro y sus esferas se abren en abanico hacia afuera.
  // Valores buscados por fuerza bruta para que ningún nodo se encime aunque los 7 bloques tengan 5 esferas
  // (nodos de hasta 186×130 px): separación fija de 220 px en el arco de cada abanico.
  const W = 2260, H = 2120, C = { x: 1130, y: 1060 }, R_BLOQUE = 800, R_ESFERA = 240, ARCO = 220;
  function geometria() {
    const pb = {}, pe = {}, k = D.bloques.length;
    D.bloques.forEach((b, i) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / k;
      pb[b.id] = { x: C.x + Math.cos(a) * R_BLOQUE, y: C.y + Math.sin(a) * R_BLOQUE * 0.92 };
      const es = D.esferas.filter(e => e.bloque === b.id), m = es.length;
      const r = R_ESFERA, paso = ARCO / r;
      es.forEach((e, j) => {
        const ang = a + (j - (m - 1) / 2) * paso;
        pe[e.n] = { x: pb[b.id].x + Math.cos(ang) * r, y: pb[b.id].y + Math.sin(ang) * r };
      });
    });
    return { pb, pe };
  }
  const curva = (a, b) => {
    const cx = (a.x + b.x) / 2 + (b.y - a.y) * 0.12, cy = (a.y + b.y) / 2 - (b.x - a.x) * 0.12;
    return `M${a.x},${a.y} Q${cx},${cy} ${b.x},${b.y}`;
  };
  let zoom = 1;
  const ZOOMS = [0.45, 0.55, 0.7, 0.85, 1, 1.2];
  const siguientePendiente = () => { const h = leerEstudiadas(); return D.esferas.find(e => !h.includes(e.n)) || D.esferas[0]; };

  function vistaMapa() {
    const { pb, pe } = geometria(), hechas = leerEstudiadas();
    let lineas = '';
    for (const b of D.bloques) {
      lineas += `<path class="l-centro" d="${curva(C, pb[b.id])}"/>`;
      D.esferas.filter(e => e.bloque === b.id).forEach(e => { lineas += `<path class="l-${b.color}" d="${curva(pb[b.id], pe[e.n])}"/>`; });
    }
    const bloquesHtml = D.bloques.map(b => `<div class="n-bloque c-${b.color}" style="left:${pb[b.id].x}px;top:${pb[b.id].y}px"><strong>${esc(b.nombre)}</strong><span>${esc(b.idea)}</span></div>`).join('');
    const esferasHtml = D.esferas.map(e => {
      const p = pe[e.n], b = bloque(e.bloque), hecha = hechas.includes(e.n);
      return `<a class="n-esfera ${hecha ? 'hecha' : ''}" href="#/esfera/${e.n}" data-n="${e.n}" style="left:${p.x}px;top:${p.y}px">
        <span class="n-num c-${b.color}">${hecha ? '<i class="ph-bold ph-check" aria-label="estudiada"></i>' : e.n}</span>
        <span class="n-tit">${esc(e.titulo)}</span></a>`;
    }).join('');
    const sig = siguientePendiente();
    return `
      <div class="mapa" id="mapa" aria-label="Mapa del tema. Desliza para recorrerlo y toca una esfera para abrirla.">
        <div class="lienzo" id="lienzo"><div class="escena" id="escena" style="width:${W}px;height:${H}px">
          <svg class="lineas" width="${W}" height="${H}" aria-hidden="true">${lineas}</svg>
          <div class="n-centro" style="left:${C.x}px;top:${C.y}px">
            <span class="n-centro-lbl">${esc(D.tema.etiqueta)}</span><strong>${esc(TEMA())}</strong>
            <span class="n-centro-preg">${esc(D.tema.pregunta)}</span>
            <a class="n-centro-lbl" href="#/referentes" style="margin-top:12px;display:block">${D.referentes.reduce((s, r) => s + r.procesados, 0)} de ${D.referentes.reduce((s, r) => s + r.total, 0)} videos aprendidos · ${D.esferas.length} esferas</a></div>
          ${bloquesHtml}${esferasHtml}
        </div></div></div>
      <div class="mapa-ui">
        ${sig ? `<a class="btn btn-1 seguir" href="#/esfera/${sig.n}"><i class="ph-bold ph-play"></i>${hechas.length ? 'Seguir' : 'Empezar'}: esfera ${sig.n}</a>` : ''}
        <div class="zoom" role="group" aria-label="Acercar o alejar el mapa">
          <button class="icono" data-zoom="-1" aria-label="Alejar"><i class="ph-bold ph-minus"></i></button>
          <button class="icono" data-centrar aria-label="Centrar el mapa"><i class="ph-bold ph-crosshair"></i></button>
          <button class="icono" data-zoom="1" aria-label="Acercar"><i class="ph-bold ph-plus"></i></button>
        </div></div>
      <p class="mapa-pista" id="pista">Desliza para recorrer el mapa. Toca una esfera para abrirla.</p>`;
  }

  function aplicarZoom(z, foco) {
    const m = document.getElementById('mapa'), lienzo = document.getElementById('lienzo'), escena = document.getElementById('escena');
    if (!m) return;
    const fx = foco ? foco.x : m.scrollLeft + m.clientWidth / 2, fy = foco ? foco.y : m.scrollTop + m.clientHeight / 2;
    const cx = fx / zoom, cy = fy / zoom;
    zoom = z;
    lienzo.style.width = W * z + 'px'; lienzo.style.height = H * z + 'px';
    escena.style.transform = `scale(${z})`;
    m.scrollLeft = cx * z - m.clientWidth / 2; m.scrollTop = cy * z - m.clientHeight / 2;
  }
  function centrar() {
    const m = document.getElementById('mapa');
    if (m) m.scrollTo({ left: C.x * zoom - m.clientWidth / 2, top: C.y * zoom - m.clientHeight / 2, behavior: reducido.matches ? 'auto' : 'smooth' });
  }
  function montarMapa() {
    app.innerHTML = vistaMapa();
    app.dataset.vista = 'mapa';
    document.body.classList.add('en-mapa');
    const m = document.getElementById('mapa');
    const inicial = innerWidth < 768 ? 0.55 : 0.7;
    zoom = inicial;
    aplicarZoom(inicial, { x: C.x * inicial, y: C.y * inicial });
    m.scrollLeft = C.x * zoom - m.clientWidth / 2; m.scrollTop = C.y * zoom - m.clientHeight / 2;
    const ocultarPista = () => document.getElementById('pista')?.classList.add('oculta');
    m.addEventListener('pointerdown', ocultarPista, { once: true, passive: true });
    setTimeout(ocultarPista, 5000);
    let arr = null, movio = false;
    m.addEventListener('pointerdown', ev => { if (ev.pointerType !== 'mouse' || ev.button !== 0) return; arr = { x: ev.clientX, y: ev.clientY, l: m.scrollLeft, t: m.scrollTop }; movio = false; });
    addEventListener('pointermove', ev => {
      if (!arr) return;
      const dx = ev.clientX - arr.x, dy = ev.clientY - arr.y;
      if (Math.abs(dx) + Math.abs(dy) > 5) { movio = true; m.classList.add('arrastrando'); }
      m.scrollLeft = arr.l - dx; m.scrollTop = arr.t - dy;
    });
    addEventListener('pointerup', () => { arr = null; m.classList.remove('arrastrando'); });
    m.addEventListener('click', ev => { if (movio) { ev.preventDefault(); ev.stopPropagation(); movio = false; } }, true);
    m.addEventListener('wheel', ev => {
      if (!ev.ctrlKey) return;
      ev.preventDefault();
      const r = m.getBoundingClientRect(), z = Math.min(1.4, Math.max(0.4, zoom * (ev.deltaY < 0 ? 1.1 : 0.9)));
      aplicarZoom(z, { x: m.scrollLeft + ev.clientX - r.left, y: m.scrollTop + ev.clientY - r.top });
    }, { passive: false });
  }
  function refrescarNodos() {
    const hechas = leerEstudiadas();
    document.querySelectorAll('.n-esfera').forEach(a => {
      const n = Number(a.dataset.n), hecha = hechas.includes(n);
      a.classList.toggle('hecha', hecha);
      a.querySelector('.n-num').innerHTML = hecha ? '<i class="ph-bold ph-check" aria-label="estudiada"></i>' : n;
    });
    const s = document.querySelector('.seguir'), sig = siguientePendiente();
    if (s && sig) { s.href = `#/esfera/${sig.n}`; s.innerHTML = `<i class="ph-bold ph-play"></i>${hechas.length ? 'Seguir' : 'Empezar'}: esfera ${sig.n}`; }
  }

  // ---------- La hoja de cada esfera ----------
  function contenidoEsfera(e) {
    const b = bloque(e.bloque), ant = esfera(e.n - 1), sig = esfera(e.n + 1);
    const estudiada = leerEstudiadas().includes(e.n);
    const ppc = [['Por qué importa', e.porque], ['Para qué sirve', e.paraque], ['Cómo se hace', e.como]].filter(x => x[1]);
    return `
      <div class="ficha-cab">
        <span class="tag c-${b.color}">${esc(b.nombre)}</span>
        <h2 id="hoja-titulo">${esc(e.titulo)}</h2>
        <p class="pregunta">${esc(e.pregunta)}</p>
        <div class="ficha-datos"><span class="tag c-gris">${nVideos(e)} ${nVideos(e) === 1 ? 'video' : 'videos'} de fuente</span></div>
      </div>
      ${e.esencial?.length ? `<div class="panel esencial"><h3>Lo esencial</h3><ol class="puntos">${e.esencial.map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>` : ''}
      ${ppc.length ? `<div class="panel"><dl class="ppc">${ppc.map(([t, v]) => `<div><dt>${t}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div>` : ''}
      ${e.preguntas?.length ? `<div class="panel"><h3>Preguntas para ponerte a prueba</h3><div class="acordeon">${e.preguntas.map(p => `<details><summary>${esc(p.p)}</summary><ul><li>${esc(p.r)}</li></ul></details>`).join('')}</div></div>` : ''}
      ${(e.conceptos || []).length ? `<div class="panel"><h3>Conceptos para repasar</h3><div class="chips">${e.conceptos.map(concepto).filter(Boolean).map(c => `<a class="chip" href="#/concepto/${c.id}"><i class="ph-bold ph-book-open-text"></i>${esc(c.nombre)}</a>`).join('')}</div></div>` : ''}
      ${e.contenido ? `<details class="panel plegable"><summary>Explicación completa</summary><div class="contenido">${parrafos(e.contenido)}</div></details>` : ''}
      ${(e.videos || []).length ? `<details class="panel plegable"><summary>Dónde lo dicen (minuto exacto)</summary><ul class="citas">${e.videos.map(cita).join('')}</ul></details>` : ''}
      <details class="panel plegable"><summary>Estudiar con NotebookLM</summary>
        <pre class="prompt">${esc(prompt(e))}</pre>
        <div class="fila-btn"><button class="btn btn-2 btn-chico" data-copiar>Copiar prompt</button><button class="btn btn-2 btn-chico" data-ficha>Descargar ficha</button></div>
      </details>
      <label class="check panel"><input type="checkbox" data-estudiada ${estudiada ? 'checked' : ''}> Ya la estudié y la puedo explicar sin mirar</label>
      <nav class="nav-esferas" aria-label="Secuencia">
        ${ant ? `<a href="#/esfera/${ant.n}"><small><i class="ph-bold ph-arrow-left"></i> Anterior</small><span>${esc(ant.titulo)}</span></a>` : '<span></span>'}
        ${sig ? `<a class="sig" href="#/esfera/${sig.n}"><small>Siguiente <i class="ph-bold ph-arrow-right"></i></small><span>${esc(sig.titulo)}</span></a>` : `<a class="sig" href="#/mapa"><small>Terminaste la secuencia</small><span>Volver al mapa</span></a>`}
      </nav>
      <p class="pista-hoja">Desliza a los lados para pasar de esfera.</p>`;
  }

  let abierta = null, ultimoFoco = null;
  function abrirHoja(n, dir = 0) {
    const e = esfera(n);
    if (!e) { location.hash = '#/mapa'; return; }
    document.getElementById('hoja-pos').textContent = `Esfera ${n} de ${D.esferas.length}`;
    hojaCuerpo.innerHTML = contenidoEsfera(e);
    hojaCuerpo.scrollTop = 0;
    if (dir && !reducido.matches) { hojaCuerpo.classList.remove('de-der', 'de-izq'); void hojaCuerpo.offsetWidth; hojaCuerpo.classList.add(dir > 0 ? 'de-der' : 'de-izq'); }
    document.querySelectorAll('.n-esfera.activa').forEach(a => a.classList.remove('activa'));
    document.querySelector(`.n-esfera[data-n="${n}"]`)?.classList.add('activa');
    if (abierta === null) {
      ultimoFoco = document.activeElement;
      hoja.hidden = false; velo.hidden = false;
      // Forzar el layout antes de agregar la clase hace que la transición corra sin depender de
      // requestAnimationFrame, que el navegador pausa en pestañas en segundo plano.
      void hoja.offsetWidth;
      hoja.classList.add('abierta'); velo.classList.add('abierto');
      document.getElementById('hoja-cerrar').focus({ preventScroll: true });
    }
    abierta = n;
    document.title = `${e.titulo} · ${TEMA()}`;
  }
  function cerrarHoja() {
    if (abierta === null) return;
    abierta = null;
    hoja.classList.remove('abierta'); velo.classList.remove('abierto'); hoja.style.transform = '';
    const fin = () => { if (abierta === null) { hoja.hidden = true; velo.hidden = true; } };
    if (reducido.matches) fin(); else setTimeout(fin, 320);
    document.querySelectorAll('.n-esfera.activa').forEach(a => a.classList.remove('activa'));
    if (ultimoFoco && document.contains(ultimoFoco)) ultimoFoco.focus({ preventScroll: true });
  }
  const irA = n => { if (esfera(n)) location.hash = `#/esfera/${n}`; };
  (() => {
    let ini = null;
    hojaCuerpo.addEventListener('pointerdown', ev => { if (ev.pointerType !== 'mouse') ini = { x: ev.clientX, y: ev.clientY, t: Date.now() }; });
    hojaCuerpo.addEventListener('pointerup', ev => {
      if (!ini) return;
      const dx = ev.clientX - ini.x, dy = ev.clientY - ini.y, rapido = Date.now() - ini.t < 600;
      ini = null;
      if (rapido && Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.6) irA(abierta + (dx < 0 ? 1 : -1));
    });
    hojaCuerpo.addEventListener('pointercancel', () => { ini = null; });
    const asa = document.getElementById('hoja-asa');
    let y0 = null;
    asa.addEventListener('pointerdown', ev => { y0 = ev.clientY; asa.setPointerCapture(ev.pointerId); hoja.classList.add('sin-trans'); });
    asa.addEventListener('pointermove', ev => { if (y0 !== null) hoja.style.transform = `translateY(${Math.max(0, ev.clientY - y0)}px)`; });
    asa.addEventListener('pointerup', ev => {
      if (y0 === null) return;
      const dy = ev.clientY - y0; y0 = null; hoja.classList.remove('sin-trans');
      if (dy > 90) location.hash = '#/mapa'; else hoja.style.transform = '';
    });
  })();
  document.getElementById('hoja-cerrar').addEventListener('click', () => { location.hash = '#/mapa'; });
  velo.addEventListener('click', () => { location.hash = '#/mapa'; });
  addEventListener('keydown', ev => {
    if (abierta === null) return;
    if (ev.key === 'Escape') location.hash = '#/mapa';
    if (ev.target.closest('input, textarea, pre')) return;
    if (ev.key === 'ArrowRight') irA(abierta + 1);
    if (ev.key === 'ArrowLeft') irA(abierta - 1);
  });
  hojaCuerpo.addEventListener('click', ev => {
    const e = esfera(abierta);
    if (ev.target.closest('[data-copiar]')) copiar(prompt(e), 'Prompt copiado');
    if (ev.target.closest('[data-ficha]')) descargar(`Esfera ${String(e.n).padStart(2, '0')} - ${e.titulo}.md`, fichaMarkdown(e));
  });
  hojaCuerpo.addEventListener('change', ev => {
    if (!ev.target.matches('[data-estudiada]')) return;
    const l = leerEstudiadas().filter(x => x !== abierta);
    if (ev.target.checked) l.push(abierta);
    guardarEstudiadas(l); refrescarNodos();
    avisar(ev.target.checked ? 'Marcada como estudiada' : 'Desmarcada');
  });

  // ---------- Practicar ----------
  const CLAVE_P = 'tablero-ecommerce-practica';
  const leerP = () => { try { return JSON.parse(localStorage.getItem(CLAVE_P)) || {}; } catch { return {}; } };
  const guardarP = m => { try { localStorage.setItem(CLAVE_P, JSON.stringify(m)); } catch { /* sin almacenamiento */ } };
  function mazo() {
    const t = [];
    D.esferas.forEach(e => (e.preguntas || []).forEach((q, i) => t.push({ id: `e${e.n}-${i}`, grupo: e.bloque, origen: `Esfera ${e.n} · ${e.titulo}`, p: q.p, r: q.r })));
    CONC.forEach(c => t.push({ id: `c-${c.id}`, grupo: 'conceptos', origen: `Concepto · ${c.nombre}`, p: c.pregunta.p, r: c.pregunta.r }));
    (D.dificiles || []).forEach((q, i) => t.push({ id: `d${i}`, grupo: 'dificiles', origen: 'Pregunta difícil', p: q.p, r: q.r }));
    return t;
  }
  const filtros = () => [['todas', 'Todas'], ['repasar', 'Para repasar'], ...D.bloques.map(b => [b.id, b.nombre]), ['conceptos', 'Conceptos'], ['dificiles', 'Difíciles']];
  const P = { filtro: 'todas', cola: [], actual: null, visible: false };
  function armarCola() {
    const m = leerP();
    let t = mazo();
    if (P.filtro === 'repasar') t = t.filter(x => m[x.id] === 'repasar');
    else if (P.filtro !== 'todas') t = t.filter(x => x.grupo === P.filtro);
    const desorden = a => a.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    P.cola = [...desorden(t.filter(x => m[x.id] !== 'sabida')), ...desorden(t.filter(x => m[x.id] === 'sabida'))];
    P.actual = P.cola.shift() || null; P.visible = false;
  }
  function tarjetaHtml() {
    const m = leerP(), todas = mazo(), sabidas = todas.filter(x => m[x.id] === 'sabida').length;
    const prog = `<div class="progreso" role="progressbar" aria-valuemin="0" aria-valuemax="${todas.length}" aria-valuenow="${sabidas}" aria-label="Preguntas dominadas"><div style="transform:scaleX(${todas.length ? sabidas / todas.length : 0})"></div></div>
      <p class="progreso-txt">Dominas ${sabidas} de ${todas.length} preguntas en este celular.</p>`;
    if (!P.actual) return `${prog}<div class="panel tarjeta-p"><p class="tarjeta-preg">No quedan preguntas en este grupo.</p><div class="fila-btn"><button class="btn btn-1" data-p-filtro="todas">Practicar todas</button></div></div>`;
    const a = P.actual;
    return `${prog}<div class="panel tarjeta-p"><span class="tag c-gris">${esc(a.origen)}</span><p class="tarjeta-preg">${esc(a.p)}</p>
      ${P.visible
        ? `<div class="tarjeta-resp">${esc(a.r)}</div><div class="fila-btn"><button class="btn btn-1" data-p-sabia><i class="ph-bold ph-check"></i>La sabía</button><button class="btn btn-2" data-p-repasar><i class="ph-bold ph-arrow-counter-clockwise"></i>Repasar</button></div>`
        : `<p class="tarjeta-pista">Respóndela en voz alta antes de mirar.</p><div class="fila-btn"><button class="btn btn-1" data-p-ver>Ver respuesta</button></div>`}
      <p class="tarjeta-quedan">${P.cola.length} más en este grupo</p></div>`;
  }
  function vistaPracticar() {
    armarCola();
    return `<section class="entra"><h1>Practicar</h1><p class="bajada">Recordar sin mirar es la forma de estudiar con más evidencia. Las que marques "Repasar" vuelven a salir.</p></section>
      <div class="chips" style="margin-top:20px">${filtros().map(([id, n]) => `<button class="chip ${P.filtro === id ? 'chip-activo' : ''}" data-p-filtro="${id}">${esc(n)}</button>`).join('')}</div>
      <div id="practica" style="margin-top:20px">${tarjetaHtml()}</div>`;
  }
  const pintarPractica = () => { const el = document.getElementById('practica'); if (el) el.innerHTML = tarjetaHtml(); };
  function marcar(valor) {
    const m = leerP(); m[P.actual.id] = valor; guardarP(m);
    if (valor === 'repasar') P.cola.splice(Math.min(3, P.cola.length), 0, P.actual);
    P.actual = P.cola.shift() || null; P.visible = false; pintarPractica();
  }

  // ---------- Repaso en una página ----------
  function vistaRepaso() {
    const porBloque = D.bloques.map(b => {
      const es = D.esferas.filter(e => e.bloque === b.id);
      return `<section class="seccion"><h2><span class="tag c-${b.color}">${esc(b.nombre)}</span></h2>
        ${es.map(e => `<div class="panel esencial"><h3><a href="#/esfera/${e.n}">${e.n}. ${esc(e.titulo)}</a></h3><ol class="puntos">${(e.esencial || []).map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>`).join('')}</section>`;
    }).join('');
    const dif = (D.dificiles || []).length ? `<section class="seccion"><h2>Preguntas difíciles</h2><p>Las que separan al que repite del que entiende. Incluye lo que los referentes no saben o no dicen.</p>
      <div class="acordeon">${D.dificiles.map(q => `<details><summary>${esc(q.p)}</summary><ul><li>${esc(q.r)}</li></ul></details>`).join('')}</div></section>` : '';
    return `<section class="entra"><h1>Todo en una página</h1><p class="bajada">Lo esencial de cada esfera, una debajo de otra, para repasar en 10 minutos.</p>
        <div class="acciones"><button class="btn btn-2" data-todo>Descargar todo para NotebookLM <i class="ph-bold ph-download-simple"></i></button></div></section>
      ${porBloque}${dif}`;
  }
  const todoMarkdown = () => [`# ${TEMA()}: todo el tablero`, '', D.tema.frase, '', ...D.esferas.map(e => fichaMarkdown(e) + '\n'), conceptosMarkdown(),
    '', '# Preguntas difíciles', ...(D.dificiles || []).flatMap(q => [`- Pregunta: ${q.p}`, `  Respuesta: ${q.r}`])].join('\n');

  // ---------- Referentes ----------
  function vistaReferentes() {
    const refs = D.referentes.map((r, i) => {
      const vids = Object.entries(D.videos || {}).filter(([, v]) => v.canal === r.nombre);
      return `<article class="panel referente entra" style="--i:${i}">
        <span class="tag ${r.estado === 'aprendido' ? 'c-verde' : r.estado === 'en curso' ? 'c-azul' : 'c-gris'}">${esc(r.estado)}</span>
        <h3><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.nombre)}</a></h3>
        <p>${esc(r.quien)}</p>
        <p class="estado-ref">${r.procesados} de ${r.total} videos aprendidos</p>
        ${vids.length ? `<details class="plegable"><summary>Ver los videos</summary><ul class="lista-videos">${vids.map(([id, v]) => `<li><a href="${urlVideo(id)}" target="_blank" rel="noopener">${esc(v.titulo)}</a><span class="mono">${esc(v.dur || '')}</span></li>`).join('')}</ul></details>` : ''}
      </article>`;
    }).join('');
    return `<section class="entra"><h1>Referentes</h1><p class="bajada">De quién sale lo que dice el tablero. Cuando se termina uno, se busca el siguiente y el tablero sigue creciendo.</p></section>
      <div class="metodos refs" style="margin-top:20px">${refs}</div>
      ${(D.siguientes || []).length ? `<section class="seccion"><h2>Los siguientes en la fila</h2><ul class="lista-videos">${D.siguientes.map(s => `<li><span><strong>${esc(s.nombre)}</strong> · ${esc(s.por)}</span></li>`).join('')}</ul></section>` : ''}
      <p class="fuentes-link">Actualizado ${esc(D.actualizado)}.</p>`;
  }

  // ---------- NotebookLM ----------
  function bloqueMarkdown(id) {
    const b = bloque(id), es = D.esferas.filter(e => e.bloque === id);
    const ids = [...new Set(es.flatMap(e => e.conceptos || []))];
    return [`# ${TEMA()}, ${b.nombre} (${b.idea})`, '', ...es.map(e => fichaMarkdown(e) + '\n'),
      ...(ids.length ? ['# Conceptos de este bloque', '', ...ids.map(concepto).filter(Boolean).map(c => conceptoMarkdown(c) + '\n')] : [])].join('\n');
  }
  function vistaNotebook() {
    const N = D.notebooklm;
    const botones = D.bloques.map((b, i) => `<button class="btn btn-2 btn-chico" data-bloque="${b.id}"><i class="ph-bold ph-download-simple"></i>${i + 1} · ${esc(b.nombre)}</button>`).join('')
      + `<button class="btn btn-2 btn-chico" data-conceptos><i class="ph-bold ph-download-simple"></i>Conceptos</button>`;
    const studio = N.studio.map((x, i) => `<li><div><strong>${esc(x.boton)}</strong><p>${esc(x.instruccion)}</p></div><button class="btn btn-2 btn-chico" data-copiar-studio="${i}">Copiar</button></li>`).join('');
    return `<section class="entra"><h1>Estudiar con NotebookLM</h1><p class="bajada">Un cuaderno por bloque. Cada uno se vuelve audio, video, tarjetas y cuestionario.</p></section>
      <section class="seccion"><h2>Las fuentes, una por cuaderno</h2><p>Toca el bloque y súbelo como fuente. Funciona desde el celular.</p><div class="fila-btn">${botones}</div></section>
      <section class="seccion"><h2>Paso a paso</h2><ol class="numerada">${N.pasos.map(p => `<li><span>${esc(p)}</span></li>`).join('')}</ol></section>
      <section class="seccion"><h2>Qué generar en Studio</h2><p>Toca el lápiz de cada botón y pega su instrucción.</p><ul class="studio">${studio}</ul></section>`;
  }

  // ---------- Enrutador ----------
  let previa = null;
  function render() {
    const partes = location.hash.replace(/^#\/?/, '').split('/');
    const ruta = partes[0] || 'mapa';
    const activa = ruta === 'esfera' ? 'mapa' : ruta === 'concepto' ? 'conceptos' : ruta;
    document.querySelectorAll('.tabs a').forEach(a => { if (a.dataset.ruta === activa) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (ruta === 'mapa' || ruta === 'esfera') {
      if (app.dataset.vista !== 'mapa') montarMapa();
      if (ruta === 'esfera') { const n = Number(partes[1]); abrirHoja(n, previa ? Math.sign(n - previa) : 0); previa = n; }
      else { cerrarHoja(); previa = null; document.title = `Mapa · ${TEMA()}`; }
      return;
    }
    cerrarHoja(); previa = null;
    document.body.classList.remove('en-mapa');
    app.dataset.vista = ruta;
    const vistas = { conceptos: vistaConceptos, concepto: () => vistaConcepto(partes[1]), practicar: vistaPracticar, repaso: vistaRepaso, referentes: vistaReferentes, notebooklm: vistaNotebook };
    app.innerHTML = (vistas[ruta] || (() => `<section><h1>Esta página no existe</h1><div class="acciones"><a class="btn btn-1" href="#/mapa">Ir al mapa</a></div></section>`))();
    const h1 = app.querySelector('h1');
    document.title = `${h1 ? h1.textContent : 'Tablero'} · ${TEMA()}`;
    window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
  }

  app.addEventListener('click', ev => {
    const z = ev.target.closest('[data-zoom]');
    if (z) {
      const i = ZOOMS.findIndex(v => v >= zoom - 0.01);
      aplicarZoom(ZOOMS[Math.min(ZOOMS.length - 1, Math.max(0, (i < 0 ? ZOOMS.length - 1 : i) + Number(z.dataset.zoom)))]);
    }
    if (ev.target.closest('[data-centrar]')) centrar();
    if (ev.target.closest('[data-todo]')) descargar(`${TEMA()} - todo el tablero.md`, todoMarkdown());
    if (ev.target.closest('[data-p-ver]')) { P.visible = true; pintarPractica(); }
    if (ev.target.closest('[data-p-sabia]')) marcar('sabida');
    if (ev.target.closest('[data-p-repasar]')) marcar('repasar');
    const pf = ev.target.closest('[data-p-filtro]');
    if (pf) { P.filtro = pf.dataset.pFiltro; document.querySelectorAll('[data-p-filtro]').forEach(b => b.classList.toggle('chip-activo', b.dataset.pFiltro === P.filtro)); armarCola(); pintarPractica(); }
    if (ev.target.closest('[data-conceptos]')) descargar(`${TEMA()} - conceptos.md`, conceptosMarkdown());
    const bq = ev.target.closest('[data-bloque]');
    if (bq) { const i = D.bloques.findIndex(b => b.id === bq.dataset.bloque); descargar(`${TEMA()} ${i + 1} - ${D.bloques[i].nombre}.md`, bloqueMarkdown(bq.dataset.bloque)); }
    const cs = ev.target.closest('[data-copiar-studio]');
    if (cs) copiar(D.notebooklm.studio[Number(cs.dataset.copiarStudio)].instruccion, 'Instrucción copiada');
  });

  window.addEventListener('hashchange', render);
  render();
})();
