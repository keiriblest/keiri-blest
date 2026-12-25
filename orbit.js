/* Órbita de Lanzamientos — sustituye solo la presentación de #discografia.
   Reutiliza las tarjetas existentes de #track (datos y apertura de ficha)
   y no toca el detalle ni los objetos 3D. */
(() => {
  const track = document.getElementById('track');
  const vp = document.getElementById('vp');
  const detail = document.getElementById('detail');
  if (!track || !vp) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const css = document.createElement('style');
  css.textContent = `
.orb-on #vp,.orb-on #discografia .head .arrows{display:none}
.orb-on #discografia{overflow-x:clip}
.orb{position:relative;margin:2px 0 4px;background:transparent;color:var(--text);overflow:hidden;overflow-x:clip;isolation:isolate}
.orb::before{content:'';position:absolute;inset:-4% -12%;z-index:0;background:radial-gradient(52% 46% at 50% 48%,var(--amb,rgba(0,113,227,.3)),transparent 72%);-webkit-mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent),linear-gradient(180deg,transparent,#000 12%,#000 88%,transparent);-webkit-mask-composite:source-in;mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent),linear-gradient(180deg,transparent,#000 12%,#000 88%,transparent);mask-composite:intersect;transition:background .8s ease;pointer-events:none}
.orb-title{position:relative;z-index:2;margin:0;padding:12px 18px 4px;text-align:center;font-size:clamp(2.3rem,6.5vw,4.3rem);font-weight:850;letter-spacing:-.038em;line-height:1.04;text-transform:uppercase;text-wrap:balance;overflow-wrap:break-word;background:linear-gradient(180deg,#48484c 0%,#1d1d1f 52%,#55555b 100%);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;-webkit-text-stroke:1px rgba(29,29,31,.28);filter:drop-shadow(0 10px 26px var(--amb,rgba(0,113,227,.3)))}
html[data-theme='dark'] .orb-title{background:linear-gradient(180deg,#fff 0%,#f5f5f7 48%,#a7a7ae 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-stroke-color:rgba(245,245,247,.34);filter:drop-shadow(0 0 22px var(--amb,rgba(0,113,227,.3))) drop-shadow(0 8px 30px rgba(0,0,0,.45))}
.orb-title.long{font-size:clamp(1.9rem,5vw,3.35rem)}
.orb-stage{position:relative;z-index:1;height:min(52vw,470px);min-height:370px;perspective:1150px;touch-action:pan-y;cursor:grab}
.orb-stage:active{cursor:grabbing}
.orb-item{position:absolute;left:50%;top:47%;width:var(--size,280px);height:var(--size,280px);margin:calc(var(--size,280px)/-2) 0 0 calc(var(--size,280px)/-2);padding:0;border-radius:22px;background:#1c1c1e;box-shadow:0 34px 70px rgba(0,0,0,.55),0 4px 16px rgba(0,0,0,.4);transform-style:preserve-3d;will-change:transform,opacity;-webkit-tap-highlight-color:transparent}
.orb-item img{width:100%;height:100%;display:block;object-fit:cover;border-radius:22px;pointer-events:none;user-select:none;-webkit-user-drag:none}
.orb-item::after{content:'';position:absolute;inset:0;border-radius:22px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.14);pointer-events:none}
.orb-item:focus-visible{outline:3px solid var(--blue);outline-offset:5px}
.orb-item[aria-hidden='true']{pointer-events:none}
.orb-ui{position:relative;z-index:2;display:grid;grid-template-columns:50px minmax(0,1fr) 50px;align-items:center;gap:14px;padding:8px 22px 12px}
.orb-info{min-width:0;text-align:center}
.orb-info b{display:block;font-size:clamp(1.05rem,2.4vw,1.35rem);letter-spacing:-.02em;line-height:1.22;text-wrap:balance;overflow-wrap:break-word}
.orb-info span{display:block;margin-top:11px;color:var(--muted);font-size:.92rem;line-height:1.35}
.orb-btn{width:50px;height:50px;border-radius:50%;display:grid;place-items:center;background:var(--soft);color:var(--text);font-size:1.55rem;line-height:1;transition:background .2s,transform .2s}
.orb-btn:hover{background:var(--hover2);transform:scale(1.06)}
.orb-btn:focus-visible{outline:3px solid var(--blue);outline-offset:3px}
.orb-index{position:relative;z-index:2;display:flex;gap:6px;padding:8px 22px 18px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain}
.orb-index::-webkit-scrollbar{display:none}
.orb-chip{flex:none;padding:7px 12px;border-radius:999px;background:var(--soft);color:var(--muted);font-size:.78rem;transition:background .2s,color .2s}
.orb-chip:hover{background:var(--hover2);color:var(--text)}
.orb-chip.on{background:var(--text);color:var(--bg);font-weight:700}
.orb-chip:focus-visible{outline:3px solid var(--blue);outline-offset:2px}
.orb-fly{position:fixed;z-index:130;border-radius:22px;object-fit:cover;pointer-events:none;box-shadow:0 40px 90px rgba(0,0,0,.5);will-change:transform,opacity;transform-origin:center}
.orb-veil{position:fixed;inset:0;z-index:90;background:var(--bg);pointer-events:none;will-change:opacity}
.orb-item.orb-away{opacity:0!important}
@media(max-width:640px){
  .orb-title{padding:8px 10px 2px;font-size:clamp(2rem,10.5vw,2.9rem)}
  .orb-title.long{font-size:clamp(1.7rem,8.6vw,2.35rem)}
  .orb-stage{height:400px;min-height:400px}
  .orb-ui{grid-template-columns:46px minmax(0,1fr) 46px;padding:4px 12px 8px}
  .orb-info span{margin-top:7px}
  .orb-index{padding:6px 12px 16px}
  .orb-btn{width:46px;height:46px}
}
@media(prefers-reduced-motion:reduce){
  .orb::before,.orb-btn,.orb-chip{transition:none}
}`;
  document.head.appendChild(css);

  let items = [];
  let built = false;
  let rot = 0;          // posición continua (índice fraccionario al frente)
  let target = 0;       // destino entero
  let raf = 0;
  let suppressClickUntil = 0;
  let openedFromOrbit = -1;
  let frontIndex = 0;

  const panel = document.createElement('div');
  panel.className = 'orb';
  panel.innerHTML = `
    <h3 class="orb-title"></h3>
    <div class="orb-stage" role="group" aria-label="Órbita de lanzamientos. Arrastra o usa las flechas para girar."></div>
    <div class="orb-ui">
      <button class="orb-btn" type="button" data-dir="-1" aria-label="Lanzamiento anterior">‹</button>
      <div class="orb-info" aria-live="polite"><b></b><span></span></div>
      <button class="orb-btn" type="button" data-dir="1" aria-label="Lanzamiento siguiente">›</button>
    </div>
    <div class="orb-index" role="group" aria-label="Índice de lanzamientos"></div>`;

  const stage = panel.querySelector('.orb-stage');
  const titleEl = panel.querySelector('.orb-title');
  const infoB = panel.querySelector('.orb-info b');
  const infoS = panel.querySelector('.orb-info span');
  const indexBox = panel.querySelector('.orb-index');

  const wrapIndex = i => ((i % items.length) + items.length) % items.length;
  const offsetOf = i => {
    const n = items.length;
    let d = (i - rot) % n;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    return d;
  };

  /* Geometría anti-superposición:
     - móvil: solo 3 portadas visibles (centro + laterales), separadas por
       hueco real incluso a mitad de giro;
     - escritorio: 5 visibles con hueco entre cada par.
     Las demás se desvanecen antes de poder tapar a las visibles. */
  function geometry() {
    const w = panel.clientWidth || innerWidth;
    if (w < 640) {
      return { size: Math.min(149, w * 0.416), x1: w * 0.37, x2: w * 0.74, range: 1.62, shrink: 0.62 };
    }
    const size = Math.min(292, w * 0.27);
    return { size, x1: Math.min(272, w * 0.25), x2: Math.min(478, w * 0.44), range: 2.38, shrink: 0.5 };
  }

  function xFor(d, g) {
    const a = Math.abs(d);
    const anchors = [0, g.x1, g.x2, g.x2 + (g.x2 - g.x1) * 0.8];
    const i = Math.min(2, Math.floor(a));
    const t = Math.min(1, a - i);
    const x = anchors[i] + (anchors[i + 1] - anchors[i]) * t;
    return Math.sign(d) * x;
  }

  function render() {
    if (!built) return;
    const g = geometry();
    panel.style.setProperty('--size', g.size + 'px');
    const front = wrapIndex(Math.round(rot));
    if (front !== frontIndex) {
      frontIndex = front;
      paintFront();
    }
    for (const it of items) {
      const d = offsetOf(it.i);
      const a = Math.abs(d);
      const visible = a <= g.range;
      const scale = 1 / (1 + g.shrink * a);
      const fade = a <= g.range - 0.55 ? 1 : Math.max(0, (g.range - a) / 0.55);
      const opacity = visible ? Math.min(1, fade) * (1 - Math.min(0.38, a * 0.16)) : 0;
      it.el.style.transform =
        `translate3d(${xFor(d, g).toFixed(1)}px, ${(a * a * 9).toFixed(1)}px, ${(-a * 110).toFixed(1)}px)` +
        ` rotateY(${(-d * 23).toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      it.el.style.opacity = opacity.toFixed(3);
      it.el.style.zIndex = String(100 - Math.round(a * 10));
      it.el.style.visibility = visible ? 'visible' : 'hidden';
      it.el.setAttribute('aria-hidden', visible ? 'false' : 'true');
      it.el.tabIndex = visible ? 0 : -1;
      const isFront = it.i === front && Math.abs(rot - Math.round(rot)) < 0.02;
      it.el.setAttribute('aria-label', isFront
        ? `${it.title}. Abrir lanzamiento`
        : `${it.title}. Traer al frente`);
    }
  }

  function paintFront() {
    const it = items[frontIndex];
    if (!it) return;
    titleEl.textContent = it.title;
    titleEl.classList.toggle('long', it.title.length > 12);
    infoB.textContent = it.title;
    infoS.textContent = [it.sub, it.year].filter(Boolean).join(' · ');
    panel.style.setProperty('--amb', it.amb || 'rgba(0,113,227,.3)');
    indexBox.querySelectorAll('.orb-chip').forEach((c, k) => {
      c.classList.toggle('on', k === frontIndex);
      if (k === frontIndex) c.setAttribute('aria-current', 'true');
      else c.removeAttribute('aria-current');
    });
    /* Solo se desplaza el contenedor interno del índice. Nunca
       scrollIntoView: desplaza también ancestros/página y el
       corrimiento se acumulaba al avanzar con las flechas. */
    const chip = indexBox.children[frontIndex];
    if (chip && indexBox.clientWidth) {
      const left = chip.offsetLeft - (indexBox.clientWidth - chip.offsetWidth) / 2;
      indexBox.scrollTo({ left: Math.max(0, left), behavior: reduced ? 'auto' : 'smooth' });
    }
  }

  function animateTo(dest) {
    target = dest;
    cancelAnimationFrame(raf);
    if (reduced) { rot = dest; render(); return; }
    const step = () => {
      const diff = target - rot;
      if (Math.abs(diff) < 0.0015) { rot = target; render(); return; }
      rot += diff * 0.085;
      render();
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  }

  function goTo(i) {
    const n = items.length;
    const cur = Math.round(rot);
    let delta = (wrapIndex(i) - wrapIndex(cur) + n) % n;
    if (delta > n / 2) delta -= n;
    animateTo(cur + delta);
  }

  /* --- Transición órbita → ficha 3D (y vuelta) ---
     La ficha ya traía View Transition desde la tarjeta oculta de #track,
     que al estar oculta por la órbita no tiene rectángulo útil: el morph
     salía roto y el clon anterior llegaba tarde y se desvanecía encima.
     Aquí se orquesta desde orbit.js sin tocar el objeto 3D: mientras la
     ficha se abre/cierra desde la órbita se sustituye startViewTransition
     por una ejecución síncrona (solo en ese intervalo) y un clon FLIP
     vuela de la portada frontal al escenario 3D, aterriza exacto y se
     cruza en fundido con el objeto real. Al cerrar, el camino inverso
     con un velo del color de fondo. Todo con red de seguridad: si algo
     falla, el clon se retira y la ficha queda como siempre. */
  let vtPatched = false;
  let vtOriginal = null;
  let lastStageRect = null;
  let flightSeq = 0;

  function suppressVT() {
    if (reduced || vtPatched || !document.startViewTransition) return;
    vtOriginal = document.startViewTransition;
    try {
      document.startViewTransition = cb => {
        let r;
        try { r = cb && cb(); } catch (_) { /* la ficha manda */ }
        const done = Promise.resolve(r).catch(() => {});
        return { ready: done, updateCallbackDone: done, finished: done, skipTransition() {}, types: new Set() };
      };
      vtPatched = document.startViewTransition !== vtOriginal;
    } catch (_) { vtPatched = false; }
  }
  function restoreVT() {
    if (!vtPatched) return;
    vtPatched = false;
    try { delete document.startViewTransition; } catch (_) { /* sigue abajo */ }
    if (document.startViewTransition !== vtOriginal) {
      try { document.startViewTransition = vtOriginal; } catch (_) { /* sin VT */ }
    }
  }
  function clearVTNames() {
    const st = document.getElementById('stage');
    if (st) st.style.viewTransitionName = '';
    track.querySelectorAll('.art').forEach(a => { a.style.viewTransitionName = ''; });
  }
  function rememberStage() {
    const st = document.getElementById('stage');
    if (st && detail && detail.classList.contains('open')) {
      const r = st.getBoundingClientRect();
      if (r.width) lastStageRect = r;
    }
  }

  function flyClone(src, fromRect, toRect, ms, opts) {
    opts = opts || {};
    const done = () => { if (opts.done) opts.done(); };
    if (reduced || !fromRect || !toRect || !fromRect.width || !toRect.width || !document.body.animate) { done(); return false; }
    const seq = ++flightSeq;
    document.querySelectorAll('.orb-fly,.orb-veil').forEach(n => n.remove());
    let veil = null;
    if (opts.veil) {
      veil = document.createElement('div');
      veil.className = 'orb-veil';
      document.body.appendChild(veil);
      veil.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ms, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' });
    }
    const img = document.createElement('img');
    img.className = 'orb-fly';
    img.src = src;
    img.alt = '';
    img.style.left = fromRect.left + 'px';
    img.style.top = fromRect.top + 'px';
    img.style.width = fromRect.width + 'px';
    img.style.height = fromRect.height + 'px';
    document.body.appendChild(img);
    if (opts.hideEl) opts.hideEl.classList.add('orb-away');
    const dx = (toRect.left + toRect.width / 2) - (fromRect.left + fromRect.width / 2);
    const dy = (toRect.top + toRect.height / 2) - (fromRect.top + fromRect.height / 2);
    const sx = toRect.width / fromRect.width;
    const sy = toRect.height / fromRect.height;
    const lift = Math.min(38, Math.hypot(dx, dy) * 0.07);
    const tilt = (dx >= 0 ? -1.3 : 1.3) * (opts.reverse ? -1 : 1);
    const fadeAt = opts.reverse ? 0.8 : 0.76;
    const anim = img.animate([
      { transform: 'translate3d(0,0,0) rotate(0deg) scale(1,1)', opacity: 1, borderRadius: '22px', offset: 0 },
      { transform: `translate3d(${dx * 0.52}px,${dy * 0.52 - lift}px,0) rotate(${tilt}deg) scale(${(1 + sx) / 2},${(1 + sy) / 2})`, opacity: 1, borderRadius: '26px', offset: 0.52 },
      { transform: `translate3d(${dx}px,${dy}px,0) rotate(0deg) scale(${sx},${sy})`, opacity: 1, borderRadius: '28px', offset: fadeAt },
      { transform: `translate3d(${dx}px,${dy}px,0) rotate(0deg) scale(${sx},${sy})`, opacity: 0, borderRadius: '28px', offset: 1 }
    ], { duration: ms, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' });
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      if (opts.hideEl) opts.hideEl.classList.remove('orb-away');
      img.remove();
      if (veil) veil.remove();
      done();
    };
    /* La portada destino reaparece justo cuando el clon empieza a
       fundirse: ni doble portada ni hueco. */
    setTimeout(() => { if (seq === flightSeq && opts.hideEl) opts.hideEl.classList.remove('orb-away'); }, ms * fadeAt);
    anim.finished.then(finish).catch(finish);
    setTimeout(finish, ms + 300);
    return true;
  }

  function openItem(it) {
    openedFromOrbit = it.i;
    const from = it.el.getBoundingClientRect();
    if (reduced || !document.body.animate) { it.card.click(); return; }
    suppressVT();
    it.card.click(); // flujo existente: ficha + objeto 3D intactos
    clearVTNames();
    if (!detail || !detail.classList.contains('open')) { restoreVT(); openedFromOrbit = -1; return; }
    const stageEl = document.getElementById('stage');
    const to = stageEl ? stageEl.getBoundingClientRect() : null;
    lastStageRect = to && to.width ? to : lastStageRect;
    /* La ficha entra en fundido con una escala mínima mientras el clon
       viaja; el clon aterriza sobre el escenario y se funde con el 3D,
       disimulando lo que tarde en montar. */
    try {
      detail.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 560, easing: 'ease-out', fill: 'backwards' });
      const wrap = detail.querySelector('.dwrap');
      if (wrap) wrap.animate(
        [{ transform: 'translateY(20px) scale(.985)' }, { transform: 'translateY(0) scale(1)' }],
        { duration: 840, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
    } catch (_) { /* sin animación de fondo */ }
    flyClone(it.src, from, to, 840, { hideEl: it.el });
  }

  function onItemActivate(it) {
    if (performance.now() < suppressClickUntil) return;
    const front = wrapIndex(Math.round(rot));
    if (it.i !== front || Math.abs(rot - Math.round(rot)) > 0.02) {
      goTo(it.i);
      return;
    }
    openItem(it);
  }

  function sampleAmbient(it) {
    const im = new Image();
    im.onload = () => {
      try {
        const c = document.createElement('canvas');
        c.width = c.height = 16;
        const x = c.getContext('2d');
        x.drawImage(im, 0, 0, 16, 16);
        const d = x.getImageData(0, 0, 16, 16).data;
        let r = 0, g = 0, b = 0, n = 0;
        for (let k = 0; k < d.length; k += 4) { r += d[k]; g += d[k + 1]; b += d[k + 2]; n++; }
        it.amb = `rgba(${r / n | 0},${g / n | 0},${b / n | 0},.3)`;
        if (it.i === frontIndex) paintFront();
      } catch (_) { /* color por defecto */ }
    };
    im.src = it.src;
  }

  function build() {
    const cards = [...track.querySelectorAll('.item .card')];
    if (!cards.length || built) return;
    built = true;
    items = cards.map((card, i) => {
      const img = card.querySelector('.art img');
      const title = (card.querySelector('.meta b') || {}).textContent || '';
      const sub = (card.querySelector('.meta span') || {}).textContent || '';
      const year = (card.querySelector('.meta em') || {}).textContent || '';
      const src = img ? (img.getAttribute('src') || '') : '';
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'orb-item';
      el.innerHTML = `<img src="${src}" alt="" draggable="false">`;
      stage.appendChild(el);
      const it = { i, card, el, title: title.trim(), sub: sub.trim(), year: year.trim(), src, amb: '' };
      el.addEventListener('click', () => onItemActivate(it));
      el.addEventListener('focus', () => {
        if (wrapIndex(Math.round(rot)) !== i) goTo(i);
      });
      sampleAmbient(it);
      return it;
    });
    indexBox.innerHTML = items.map(it =>
      `<button class="orb-chip" type="button" data-i="${it.i}">${it.title}</button>`).join('');
    indexBox.querySelectorAll('.orb-chip').forEach(chip => {
      chip.addEventListener('click', () => goTo(+chip.dataset.i));
    });
    vp.after(panel);
    document.documentElement.classList.add('orb-on');
    frontIndex = -1;
    render();
    paintFront();
  }

  panel.querySelectorAll('.orb-btn').forEach(btn => {
    btn.addEventListener('click', () => animateTo(Math.round(rot) + (+btn.dataset.dir)));
  });

  panel.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); animateTo(Math.round(rot) + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); animateTo(Math.round(rot) - 1); }
  });

  /* Arrastre horizontal; el vertical sigue siendo scroll de la página
     gracias a touch-action:pan-y. Un arrastre nunca abre la ficha. */
  let drag = null;
  stage.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, rot, moved: false, t: performance.now(), vx: 0, lx: e.clientX, lt: performance.now() };
    cancelAnimationFrame(raf);
  });
  stage.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    if (!drag.moved && Math.abs(dx) < 9 && Math.abs(dy) < 9) return;
    if (!drag.moved && Math.abs(dy) > Math.abs(dx)) { drag = null; return; } // scroll vertical
    drag.moved = true;
    const now = performance.now();
    if (now > drag.lt) drag.vx = (e.clientX - drag.lx) / (now - drag.lt);
    drag.lx = e.clientX; drag.lt = now;
    const g = geometry();
    rot = drag.rot - dx / Math.max(90, g.x1);
    render();
  });
  const endDrag = e => {
    if (!drag || e.pointerId !== drag.id) return;
    const wasDrag = drag.moved;
    const vx = drag.vx;
    drag = null;
    if (wasDrag) {
      suppressClickUntil = performance.now() + 350;
      const g = geometry();
      const fling = Math.abs(vx) > 0.45 ? -Math.sign(vx) : 0;
      animateTo(Math.round(rot) + fling);
    }
  };
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);

  /* Al cerrar la ficha, la portada vuelve volando a su sitio en la órbita.
     El rectángulo del escenario se recuerda mientras está abierta (scroll,
     resize, toque en Volver) porque al cerrar ya no se puede medir bien. */
  if (detail) {
    detail.addEventListener('scroll', rememberStage, { passive: true });
    document.addEventListener('pointerdown', e => {
      if (e.target.closest && e.target.closest('#back')) rememberStage();
    }, true);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') rememberStage(); }, true);
    let wasOpen = detail.classList.contains('open');
    new MutationObserver(() => {
      const open = detail.classList.contains('open');
      if (open && !wasOpen) rememberStage();
      if (wasOpen && !open) {
        clearVTNames();
        const idx = openedFromOrbit;
        openedFromOrbit = -1;
        restoreVT();
        if (idx >= 0 && items[idx] && !reduced) {
          const it = items[idx];
          if (wrapIndex(Math.round(rot)) !== it.i) { rot = target = it.i; render(); }
          const stageEl = document.getElementById('stage');
          const from = lastStageRect || (stageEl ? stageEl.getBoundingClientRect() : null);
          flyClone(it.src, from, it.el.getBoundingClientRect(), 760,
            { veil: true, reverse: true, hideEl: it.el });
        }
      }
      wasOpen = open;
    }).observe(detail, { attributes: true, attributeFilter: ['class'] });
  }

  addEventListener('resize', () => { render(); rememberStage(); });
  new MutationObserver(() => build()).observe(track, { childList: true });
  build();
})();
