/* Reproductor Preview v8 (aspecto y lógica v5, disco con artwork completo): misma idea (el disco sale de la caja y entra
   en el reproductor), animación solo con transform/opacity (WAAPI).
   Sin Three, sin monkey-patch de requestAnimationFrame: nada aquí puede
   congelar la página ni sobrevivir a cerrar la ficha. */
(()=>{
window._cdPlayerActive=true;
const $=id=>document.getElementById(id),detail=$('detail'),dt=$('dt'),pv=$('pv'),back=$('back'),stage=$('stage'),au=$('au');
if(!detail||!pv||!stage)return;
const dw=detail.querySelector('.dwrap');
const norm=s=>(s||'').toLowerCase().replace(/[^a-z0-9]+/g,'');
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const box=()=>window.KBBox||null;
const wait=ms=>new Promise(r=>setTimeout(r,reduced?0:ms));

let DB={};
fetch('letras-sync.json').then(r=>r.ok?r.json():{}).then(d=>{DB=d||{}}).catch(()=>{});
const find=()=>{
  const t=norm(dt.textContent);
  for(const k in DB){const e=DB[k];if(e&&e.lines&&e.lines.length&&norm(e.title)===t){e.slug=k;return e}}
  return null;
};

const css=document.createElement('style');
css.textContent=`.dwrap{position:relative}.stage{z-index:2}
.cdf{position:absolute;z-index:5;border-radius:50%;pointer-events:none;will-change:transform,opacity;background-size:cover;background-position:center;-webkit-mask:radial-gradient(circle,transparent 8.5%,#000 9.3%);mask:radial-gradient(circle,transparent 8.5%,#000 9.3%);box-shadow:inset 0 0 0 1px rgba(255,255,255,.2);filter:drop-shadow(0 22px 26px rgba(0,0,0,.4))}
.cdf::before{content:'';position:absolute;left:50%;top:50%;width:19%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;border:2px solid rgba(255,255,255,.42);box-shadow:inset 0 0 0 5px rgba(0,0,0,.16),0 0 0 1px rgba(0,0,0,.18)}
.cdf::after{content:'';position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 210deg,rgba(255,255,255,.2),transparent 18%,rgba(255,255,255,.06) 36%,transparent 54%,rgba(255,255,255,.16) 74%,transparent 90%)}
.cdp{--h:150;--s:90%;--ac:hsl(var(--h) var(--s) 66%);--ac2:hsl(var(--h) var(--s) 42%);--acd:hsl(var(--h) 22% 10%);--acd2:hsl(var(--h) 22% 5%);display:none;flex-direction:column;align-items:center;gap:18px;width:min(560px,100%);margin-top:40px}
.cdp.on{display:flex;animation:up .55s both cubic-bezier(.2,.8,.2,1)}
.cdp-dev{position:relative;width:100%;display:grid;grid-template-columns:1fr 112px;align-items:center;gap:20px;padding:46px 26px 24px;border-radius:30px;background:var(--card);border:1px solid var(--line);box-shadow:0 24px 60px rgba(0,0,0,.12);transition:box-shadow .6s}
html[data-theme='dark'] .cdp-dev{box-shadow:0 24px 60px rgba(0,0,0,.55)}
.cdp.in .cdp-dev{box-shadow:0 24px 60px rgba(0,0,0,.14),0 0 48px hsl(var(--h) var(--s) 55%/.24)}
.cdp-slot{position:absolute;top:16px;left:26px;right:26px;height:12px;border-radius:10px;background:#050507;box-shadow:inset 0 2px 5px #000;overflow:hidden;transition:box-shadow .3s}
.cdp.ins .cdp-slot{box-shadow:inset 0 2px 5px #000,0 0 24px 5px var(--ac)}
.cdp-slot::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,transparent,var(--ac),transparent);transform:translateX(-100%);opacity:0}
.cdp.in .cdp-slot::after{opacity:1;animation:cdscan 2.4s ease-in-out infinite}@keyframes cdscan{to{transform:translateX(100%)}}
.cdp-lcd{display:flex;flex-direction:column;gap:9px;padding:14px 16px;border-radius:16px;background:linear-gradient(var(--acd),var(--acd2));box-shadow:0 0 0 1px hsl(var(--h) var(--s) 60%/.18),inset 0 2px 10px rgba(0,0,0,.5);color:var(--ac);font-family:ui-monospace,Menlo,monospace;min-width:0}
.cdp-ti{font-size:.74rem;letter-spacing:.14em;text-transform:uppercase;opacity:.75;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cdp-tm{font-size:.82rem;opacity:.85}.cdp-t{font-size:1.6rem;font-weight:600}
.cdp-bar{height:5px;border-radius:5px;background:hsl(var(--h) var(--s) 66%/.18);overflow:hidden}
.cdp-bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--ac2),var(--ac));border-radius:5px;will-change:width}
.cdp-eq{display:flex;gap:3px;align-items:flex-end;height:14px}
.cdp-eq u{display:block;width:4px;height:3px;border-radius:2px;background:var(--ac);text-decoration:none;transform-origin:bottom}
.cdp.run .cdp-eq u{animation:cdeq .7s ease-in-out infinite alternate}
.cdp-eq u:nth-child(2){animation-delay:-.2s}.cdp-eq u:nth-child(3){animation-delay:-.4s}.cdp-eq u:nth-child(4){animation-delay:-.1s}.cdp-eq u:nth-child(5){animation-delay:-.5s}
@keyframes cdeq{to{height:14px}}
.cdp-win{position:relative;width:112px;height:112px;border-radius:50%;background:radial-gradient(circle,#15151a,#050507);box-shadow:0 0 0 5px var(--soft),0 0 0 6px var(--line),inset 0 8px 22px rgba(0,0,0,.5)}
.cdp-win::before{content:'';position:absolute;left:50%;top:50%;width:19%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;border:2px solid rgba(255,255,255,.42);box-shadow:inset 0 0 0 4px rgba(0,0,0,.18),0 0 0 1px rgba(0,0,0,.2);z-index:2;pointer-events:none}
.cdp-win::after{content:'';position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 210deg,rgba(255,255,255,.14),transparent 22%,rgba(255,255,255,.05) 40%,transparent 58%,rgba(255,255,255,.1) 76%,transparent 90%);z-index:3;pointer-events:none}
.cdp-disc{position:absolute;inset:2px;border-radius:50%;background-size:cover;background-position:center;opacity:0;transition:opacity .45s;-webkit-mask:radial-gradient(circle,transparent 8.5%,#000 9.3%);mask:radial-gradient(circle,transparent 8.5%,#000 9.3%);box-shadow:inset 0 0 0 1px rgba(255,255,255,.2);animation:cdspin 2.4s linear infinite;animation-play-state:paused;will-change:transform}
.cdp.in .cdp-disc{opacity:1}.cdp.run .cdp-disc{animation-play-state:running}
@keyframes cdspin{to{transform:rotate(360deg)}}
.cdp-lc{position:relative;width:100%;padding:14px 20px;border-radius:26px;background:var(--card);border:1px solid var(--line);box-shadow:0 10px 30px rgba(0,0,0,.06);transition:opacity .35s}
.cdp.leaving .cdp-lc{opacity:0}
.cdp-lyr{height:190px;overflow:hidden;text-align:center}
.cdp-lyr .l{display:none;font-size:1.05rem;line-height:1.75;color:var(--muted);transition:color .3s,font-size .3s}
.cdp-lyr .l.s{display:block;animation:up .45s both}
.cdp-lyr .l.c{color:var(--text);font-weight:700;font-size:1.45rem;line-height:1.5}
.cdp-ctl{display:flex;gap:12px}.cdp .fbtn.main{background:var(--ac2)}
.cdp-att{color:var(--muted);font-size:.74rem;text-align:center}.cdp-att a{text-decoration:underline}
@media(max-width:480px){.cdp-dev{grid-template-columns:1fr 88px}.cdp-win{width:88px;height:88px}.cdp-t{font-size:1.3rem}}
@media(prefers-reduced-motion:reduce){.cdp-disc,.cdp-slot::after,.cdp.run .cdp-eq u{animation:none}}`;
document.head.appendChild(css);

const P=document.createElement('div');P.className='cdp';
P.innerHTML=`<div class='cdp-dev'><div class='cdp-slot'></div><div class='cdp-lcd'><span class='cdp-ti'></span><span class='cdp-tm'><b class='cdp-t'>0:00</b> / <span class='cdp-d'>0:30</span></span><div class='cdp-bar'><i></i></div><div class='cdp-eq'><u></u><u></u><u></u><u></u><u></u></div></div><div class='cdp-win'><div class='cdp-disc'></div></div></div><div class='cdp-lc'><div class='cdp-lyr'></div></div><div class='cdp-ctl'><button class='fbtn main cdp-pp' type='button'>Pausar</button><button class='fbtn cdp-x' type='button'>Salir</button></div><small class='cdp-att'>Vista previa de 30 s cortesía de iTunes · <a class='cdp-a' target='_blank' rel='noopener'>Escuchar completa en Apple Music</a></small>`;
dw.appendChild(P);

const q=s=>P.querySelector(s),T=q('.cdp-t'),D=q('.cdp-d'),BAR=q('.cdp-bar i'),TI=q('.cdp-ti'),L=q('.cdp-lyr'),SL=q('.cdp-slot'),DISC=q('.cdp-disc'),B1=q('.cdp-pp'),B2=q('.cdp-x'),A=q('.cdp-a');
const pa=new Audio();pa.preload='auto';
let cur=null,raf=0,busy=false,fly=null,idx=-1,els=[],gen=0;

function jsonp(url){
  return new Promise((res,rej)=>{
    const cb='_cb'+Math.random().toString(36).slice(2),s=document.createElement('script');
    const to=setTimeout(()=>{end();rej(new Error('timeout'))},7000);
    function end(){clearTimeout(to);delete window[cb];s.remove()}
    window[cb]=d=>{end();res(d)};
    s.onerror=()=>{end();rej(new Error('jsonp'))};
    s.src=url+'&callback='+cb;
    document.head.appendChild(s);
  });
}
async function preview(e){
  if(e.previewUrl)return e.previewUrl;
  for(const c of ['us','es','ng','zm','mx']){
    try{const d=await jsonp('https://itunes.apple.com/lookup?id='+e.appleId+'&country='+c);
      const r=(d.results||[]).find(x=>x.previewUrl);if(r)return r.previewUrl}catch(_){}
  }
  return null;
}
function accent(src){
  return new Promise(res=>{
    const im=new Image();
    im.onload=()=>{try{
      const c=document.createElement('canvas');c.width=c.height=24;
      const x=c.getContext('2d');x.drawImage(im,0,0,24,24);
      const d=x.getImageData(0,0,24,24).data;let sx=0,sy=0,W=0,S=0;
      for(let i=0;i<d.length;i+=4){
        const r=d[i]/255,g=d[i+1]/255,b=d[i+2]/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),df=mx-mn,s=mx?df/mx:0;
        if(mx<.15||!df)continue;
        let h=mx===r?((g-b)/df)%6:mx===g?(b-r)/df+2:(r-g)/df+4;
        h*=60*Math.PI/180;const w=s*s*mx+.001;
        sx+=Math.cos(h)*w;sy+=Math.sin(h)*w;S+=s*w;W+=w;
      }
      if(W<.8||S/W<.14){res({h:0,s:0});return}
      let h=Math.atan2(sy,sx)*180/Math.PI;if(h<0)h+=360;
      res({h:Math.round(h),s:Math.round(Math.min(90,Math.max(45,S/W*100)))});
    }catch(_){res(null)}};
    im.onerror=()=>res(null);im.src=src;
  });
}
const setAc=c=>{c=c||{h:150,s:90};P.style.setProperty('--h',c.h);P.style.setProperty('--s',c.s+'%')};
const coverOf=e=>e.cover||'assets/covers/'+e.slug+'.jpg';
const rel=el=>{const a=el.getBoundingClientRect(),b=dw.getBoundingClientRect();
  return{x:a.left-b.left+a.width/2,y:a.top-b.top+a.height/2,w:a.width,h:a.height}};

function makeDisc(e,s){
  const W=Math.max(s.w,s.h)*.96,d=document.createElement('div');
  d.className='cdf';
  d.style.cssText=`width:${W}px;height:${W}px;left:${s.x-W/2}px;top:${s.y-W/2}px;background-image:url("${coverOf(e)}")`;
  dw.appendChild(d);return d;
}
/* Vuelo disco→ranura: un solo WAAPI transform/opacity, sin layout. */
async function flyDisc(e,into){
  const st=rel(stage),t=rel(SL);let s=st;
  const bx=box();if(bx&&bx.discOrigin){const o=bx.discOrigin();s={x:st.x-st.w/2+o.x,y:st.y-st.h/2+o.y,w:o.w,h:o.h}}
  const dx=t.x-s.x,dy=t.y-s.y;
  const el=makeDisc(e,s);fly=el;
  const from=into
    ?[{transform:'translate(0,0) rotate(0deg) scale(.9)',opacity:0},
      {transform:'translate(0,-26px) rotate(70deg) scale(1)',opacity:1,offset:.28},
      {transform:`translate(${dx*.55}px,${dy*.55-70}px) rotate(190deg) scale(.86)`,opacity:1,offset:.62},
      {transform:`translate(${dx}px,${dy-8}px) rotate(300deg) scale(.62)`,opacity:1,offset:.86},
      {transform:`translate(${dx}px,${dy+16}px) rotate(330deg) scale(.55)`,opacity:0}]
    :[{transform:`translate(${dx}px,${dy+16}px) rotate(330deg) scale(.55)`,opacity:0},
      {transform:`translate(${dx}px,${dy-14}px) rotate(250deg) scale(.68)`,opacity:1,offset:.24},
      {transform:`translate(${dx*.5}px,${dy*.5-76}px) rotate(120deg) scale(.9)`,opacity:1,offset:.58},
      {transform:'translate(0,-24px) rotate(24deg) scale(1)',opacity:1,offset:.84},
      {transform:'translate(0,0) rotate(0deg) scale(.94)',opacity:0}];
  const a=el.animate(from,{duration:reduced?1:(into?1250:1050),easing:'cubic-bezier(.22,.9,.24,1)',fill:'forwards'});
  if(into)setTimeout(()=>P.classList.add('ins'),reduced?0:980);
  try{await a.finished}catch(_){}
  el.remove();if(fly===el)fly=null;
  setTimeout(()=>P.classList.remove('ins'),650);
}
function setLines(e){
  L.innerHTML='';els=e.lines.map(l=>{const d=document.createElement('div');d.className='l';d.textContent=l.text;L.appendChild(d);return d});
  idx=-1;DISC.style.backgroundImage='url("'+coverOf(e)+'")';
  TI.textContent=e.title+' · Keiri Blest';
  A.href='https://music.apple.com/song/'+e.appleId;
}
function show(n){idx=n;els.forEach((d,i)=>{d.classList.toggle('s',i<=n);d.classList.toggle('c',i===n)});L.scrollTop=L.scrollHeight}
function tick(){
  if(!cur)return;
  const c=pa.currentTime,du=pa.duration||30;
  T.textContent=fmt(c);D.textContent=fmt(du);
  BAR.style.width=Math.min(100,c/du*100)+'%';
  let n=-1;for(let i=0;i<cur.lines.length;i++)if(cur.lines[i].t<=c+.05)n=i;
  if(n!==idx)show(n);
  raf=requestAnimationFrame(tick);
}
const run=on=>P.classList.toggle('run',on);
function play(){pa.play().catch(()=>{});run(true);cancelAnimationFrame(raf);tick();B1.textContent='Pausar'}
pa.addEventListener('ended',()=>{cancelAnimationFrame(raf);run(false);BAR.style.width='100%';B1.textContent='Repetir'});
B1.addEventListener('click',()=>{
  if(!cur||busy)return;
  if(pa.ended||B1.textContent==='Repetir'){pa.currentTime=0;show(-1);play()}
  else if(!pa.paused){pa.pause();cancelAnimationFrame(raf);run(false);B1.textContent='Reanudar'}
  else play();
});
B2.addEventListener('click',()=>exit());

async function start(e){
  if(busy)return;busy=true;const g=++gen;cur=e;
  if(au)au.pause();
  setLines(e);T.textContent='0:00';BAR.style.width='0';B1.textContent='Pausar';
  P.classList.add('on');
  let url=null,ac=null;
  await Promise.all([preview(e).then(u=>{url=u}).catch(()=>{}),accent(coverOf(e)).then(c=>{ac=c})]);
  if(g!==gen||!cur)return;
  if(!url){quick();pv.dataset.fb='1';pv.click();delete pv.dataset.fb;return}
  setAc(ac);pa.src=url;
  const b=box();
  if(b){b.faceFront();b.openLid()}
  await wait(620);if(g!==gen||!cur)return;
  if(b)b.hideDisc();
  P.scrollIntoView({behavior:reduced?'auto':'smooth',block:'center'});
  await wait(480);if(g!==gen||!cur)return;
  await flyDisc(e,true);
  if(g!==gen||!cur)return;
  if(b)b.closeLid();
  P.classList.add('in');busy=false;pa.currentTime=0;play();
}
async function exit(){
  if(busy||!cur)return;busy=true;const g=++gen,e=cur;
  pa.pause();cancelAnimationFrame(raf);run(false);
  P.classList.remove('in');P.classList.add('leaving');
  const b=box();if(b){b.faceFront();b.openLid()}
  detail.scrollTo({top:0,behavior:reduced?'auto':'smooth'});
  await wait(420);if(g!==gen)return;
  await flyDisc(e,false);
  if(g!==gen)return;
  if(b){b.showDisc();await wait(260);b.closeLid()}
  quick();
}
function quick(){
  gen++;pa.pause();cancelAnimationFrame(raf);
  if(fly){fly.remove();fly=null}
  const b=box();if(b)b.reset();
  P.classList.remove('on','in','run','leaving','ins');
  cur=null;busy=false;
}
function attachPv(){
  pv.onclick=e=>{
    if(e.target&&e.target.dataset&&e.target.dataset.fb)return;
    const song=find();if(!song)return;
    e.preventDefault();e.stopImmediatePropagation();
    if(cur){B1.click();return}
    start(song);
  };
}
attachPv();
back.addEventListener('click',()=>{if(cur)quick()});
new MutationObserver(()=>{
  if(!detail.classList.contains('open')&&cur)quick();
  if(detail.classList.contains('open'))attachPv();
}).observe(detail,{attributes:true,attributeFilter:['class']});
})();
