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
.orb{position:relative;margin:6px 0 4px;border-radius:34px;background:#070708;color:#f5f5f7;overflow:hidden;isolation:isolate;box-shadow:0 30px 80px rgba(0,0,0,.28)}
.orb::before{content:'';position:absolute;inset:0;z-index:0;background:radial-gradient(58% 52% at 50% 46%,var(--amb,rgba(0,113,227,.34)),transparent 72%);transition:background .8s ease;pointer-events:none}
.orb::after{content:'';position:absolute;left:8%;right:8%;bottom:118px;height:1px;z-index:0;background:linear-gradient(90deg,transparent,rgba(255,255,255,.22),transparent);pointer-events:none}
.orb-ghost{position:absolute;inset:0;z-index:0;display:grid;place-items:center;padding:0 12px;font-weight:800;letter-spacing:-.045em;line-height:.9;text-align:center;text-transform:uppercase;color:transparent;-webkit-text-stroke:1px rgba(255,255,255,.13);font-size:clamp(4.2rem,13vw,10.5rem);pointer-events:none;user-select:none;overflow:hidden;white-space:nowrap}
.orb-stage{position:relative;z-index:1;height:min(58vw,520px);min-height:400px;perspective:1150px;touch-action:pan-y;cursor:grab}
.orb-stage:active{cursor:grabbing}
.orb-item{position:absolute;left:50%;top:47%;width:var(--size,280px);height:var(--size,280px);margin:calc(var(--size,280px)/-2) 0 0 calc(var(--size,280px)/-2);padding:0;border-radius:22px;background:#1c1c1e;box-shadow:0 34px 70px rgba(0,0,0,.55),0 4px 16px rgba(0,0,0,.4);transform-style:preserve-3d;will-change:transform,opacity;-webkit-tap-highlight-color:transparent}
.orb-item img{width:100%;height:100%;display:block;object-fit:cover;border-radius:22px;pointer-events:none;user-select:none;-webkit-user-drag:none}
.orb-item::after{content:'';position:absolute;inset:0;border-radius:22px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.14);pointer-events:none}
.orb-item:focus-visible{outline:3px solid #fff;outline-offset:5px}
.orb-item[aria-hidden='true']{pointer-events:none}
.orb-ui{position:relative;z-index:2;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:0 22px 8px}
.orb-info{min-width:0;text-align:left}
.orb-info b{display:block;font-size:clamp(1.35rem,3vw,2rem);letter-spacing:-.03em;line-height:1.05;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.orb-info span{display:block;margin-top:5px;color:rgba(245,245,247,.66);font-size:.92rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.orb-nav{display:flex;gap:10px;flex:none}
.orb-btn{width:50px;height:50px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.1);color:#fff;font-size:1.55rem;line-height:1;transition:background .2s,transform .2s}
.orb-btn:hover{background:rgba(255,255,255,.2);transform:scale(1.06)}
.orb-btn:focus-visible{outline:3px solid #fff;outline-offset:3px}
.orb-hint{position:relative;z-index:2;margin:0;padding:2px 22px 16px;color:rgba(245,245,247,.52);font-size:.8rem}
.orb-index{position:relative;z-index:2;display:flex;gap:6px;padding:0 22px 20px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.orb-index::-webkit-scrollbar{display:none}
.orb-chip{flex:none;padding:7px 12px;border-radius:999px;background:rgba(255,255,255,.07);color:rgba(245,245,247,.72);font-size:.78rem;transition:background .2s,color .2s}
.orb-chip:hover{background:rgba(255,255,255,.16);color:#fff}
.orb-chip.on{background:#f5f5f7;color:#0b0b0d;font-weight:700}
.orb-chip:focus-visible{outline:3px solid #fff;outline-offset:2px}
.orb-fly{position:fixed;z-index:130;border-radius:22px;object-fit:cover;pointer-events:none;box-shadow:0 40px 90px rgba(0,0,0,.5);will-change:transform,opacity}
@media(max-width:640px){
  .orb{border-radius:28px}
  .orb-stage{height:430px;min-height:430px}
  .orb::after{bottom:132px}
  .orb-ui{padding:0 16px 8px}
  .orb-hint{padding:2px 16px 14px}
  .orb-index{padding:0 16px 18px}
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
    <div class="orb-ghost" aria-hidden="true"></div>
    <div class="orb-stage" role="group" aria-label="Órbita de lanzamientos. Arrastra o usa las flechas para girar."></div>
    <div class="orb-ui">
      <div class="orb-info" aria-live="polite"><b></b><span></span></div>
      <div class="orb-nav">
        <button class="orb-btn" type="button" data-dir="-1" aria-label="Lanzamiento anterior">‹</button>
        <button class="orb-btn" type="button" data-dir="1" aria-label="Lanzamiento siguiente">›</button>
      </div>
    </div>
    <p class="orb-hint">Arrastra para girar · Toca una portada para traerla al frente y otra vez para abrirla</p>
    <div class="orb-index" role="group" aria-label="Índice de lanzamientos"></div>`;

  const stage = panel.querySelector('.orb-stage');
  const ghost = panel.querySelector('.orb-ghost');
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
    ghost.textContent = it.title;
    infoB.textContent = it.title;
    infoS.textContent = [it.sub, it.year].filter(Boolean).join(' · ');
    panel.style.setProperty('--amb', it.amb || 'rgba(0,113,227,.34)');
    indexBox.querySelectorAll('.orb-chip').forEach((c, k) => {
      c.classList.toggle('on', k === frontIndex);
      if (k === frontIndex) c.setAttribute('aria-current', 'true');
      else c.removeAttribute('aria-current');
    });
    const chip = indexBox.children[frontIndex];
    if (chip) chip.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduced ? 'auto' : 'smooth' });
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

  function flyClone(src, fromRect, toRect, ms, done) {
    if (reduced || !fromRect || !toRect || !fromRect.width || !toRect.width || !document.body.animate) { done && done(); return; }
    const img = document.createElement('img');
    img.className = 'orb-fly';
    img.src = src;
    img.alt = '';
    img.style.left = fromRect.left + 'px';
    img.style.top = fromRect.top + 'px';
    img.style.width = fromRect.width + 'px';
    img.style.height = fromRect.height + 'px';
    document.body.appendChild(img);
    const dx = (toRect.left + toRect.width / 2) - (fromRect.left + fromRect.width / 2);
    const dy = (toRect.top + toRect.height / 2) - (fromRect.top + fromRect.height / 2);
    const sx = toRect.width / fromRect.width;
    const sy = toRect.height / fromRect.height;
    const anim = img.animate([
      { transform: 'translate(0,0) scale(1,1)', opacity: 1, borderRadius: '22px' },
      { transform: `translate(${dx * 0.55}px,${dy * 0.55 - 26}px) scale(${(1 + sx) / 2},${(1 + sy) / 2})`, opacity: 1, offset: 0.55 },
      { transform: `translate(${dx}px,${dy}px) scale(${sx},${sy})`, opacity: 0.12, borderRadius: '28px' }
    ], { duration: ms, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' });
    const finish = () => { img.remove(); done && done(); };
    anim.finished.then(finish).catch(finish);
    setTimeout(() => { if (img.isConnected) finish(); }, ms + 250);
  }

  function openItem(it) {
    openedFromOrbit = it.i;
    const from = it.el.getBoundingClientRect();
    it.card.click(); // flujo existente: ficha + objeto 3D intactos
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const stageEl = document.getElementById('stage');
      const to = stageEl ? stageEl.getBoundingClientRect() : null;
      flyClone(it.src, from, to, 680);
    }));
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
        it.amb = `rgba(${r / n | 0},${g / n | 0},${b / n | 0},.42)`;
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

  /* Al cerrar la ficha, la portada vuelve volando a su sitio en la órbita. */
  if (detail) {
    let wasOpen = detail.classList.contains('open');
    new MutationObserver(() => {
      const open = detail.classList.contains('open');
      if (wasOpen && !open && openedFromOrbit >= 0 && items[openedFromOrbit]) {
        const it = items[openedFromOrbit];
        openedFromOrbit = -1;
        if (wrapIndex(Math.round(rot)) !== it.i) { rot = Math.round(rot); goTo(it.i); }
        const stageEl = document.getElementById('stage');
        const from = stageEl ? stageEl.getBoundingClientRect() : null;
        requestAnimationFrame(() => {
          flyClone(it.src, from, it.el.getBoundingClientRect(), 600);
        });
      }
      wasOpen = open;
    }).observe(detail, { attributes: true, attributeFilter: ['class'] });
  }

  addEventListener('resize', render);
  new MutationObserver(() => build()).observe(track, { childList: true });
  build();
})();
