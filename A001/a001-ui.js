try{
(()=>{const W=2880,s=document.getElementById('wv'),N='http://www.w3.org/2000/svg';
const mk=(a,k,f,y)=>{let d='';for(let x=0;x<=W;x+=16)d+=(x?'L':'M')+x+' '+(y+a*Math.sin(x/1440*Math.PI*2*k+f)).toFixed(1);return d};
[[34,1,0,60],[22,2,1.4,62],[14,3,2.6,58],[40,1,3.2,64]].forEach(a=>{const p=document.createElementNS(N,'path');p.setAttribute('d',mk(...a));s.append(p)})})();
}catch(e){console.error('[A001 ui]',e);}
;
try{
(()=>{
 const c=document.getElementById('chatForm'),ta=document.getElementById('prompt'),xp=document.getElementById('xp'),mic=document.getElementById('micBtn');
 if(!c||!ta||!xp)return;
 const body=document.body;let down=false,tm=0;
 const collapsed=()=>!body.classList.contains('chatting')&&!c.classList.contains('open');
 const sync=()=>xp.toggleAttribute('inert',collapsed());
 const setOpen=v=>{c.classList.toggle('open',v);sync();};
 const settle=()=>{clearTimeout(tm);tm=setTimeout(()=>{
  if(down||c.contains(document.activeElement)||c.classList.contains('menu-open')||ta.value.trim()||mic.classList.contains('on'))return;
  setOpen(false);
 },220);};
 c.addEventListener('focusin',()=>{clearTimeout(tm);setOpen(true);});
 c.addEventListener('focusout',settle);
 c.addEventListener('pointerdown',()=>{down=true;clearTimeout(tm);});
 const up=()=>{if(!down)return;down=false;if(!c.contains(document.activeElement))settle();};
 addEventListener('pointerup',up);addEventListener('pointercancel',up);
 c.addEventListener('click',e=>{if(e.target.closest('button,a,select,label'))return;if(document.activeElement!==ta)ta.focus();});
 ta.addEventListener('keydown',e=>{if(e.key==='Escape'&&!ta.value.trim())ta.blur();});
 new MutationObserver(sync).observe(body,{attributes:true,attributeFilter:['class']});
 sync();
 // brillo especular que sigue al puntero, con inercia
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
  let tx=.5,ty=0,cx=.5,cy=0,raf=0;
  const tick=()=>{cx+=(tx-cx)*.1;cy+=(ty-cy)*.1;c.style.setProperty('--mx',(cx*100).toFixed(1)+'%');c.style.setProperty('--my',(cy*100).toFixed(1)+'%');raf=(Math.abs(tx-cx)>.003||Math.abs(ty-cy)>.003)?requestAnimationFrame(tick):0;};
  c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();tx=(e.clientX-r.left)/r.width;ty=(e.clientY-r.top)/r.height;if(!raf)raf=requestAnimationFrame(tick);});
  c.addEventListener('pointerleave',()=>{tx=.5;ty=0;if(!raf)raf=requestAnimationFrame(tick);});
 }
})();
}catch(e){console.error('[A001 ui]',e);}
;
try{
(()=>{
 const el=document.getElementById('intro');if(!el)return;
 let done=false;
 const close=()=>{if(done)return;done=true;el.classList.add('out');setTimeout(()=>el.remove(),1300);};
 const t=setTimeout(close,3600);
 el.addEventListener('click',()=>{clearTimeout(t);close();});
 addEventListener('keydown',e=>{if(!done){clearTimeout(t);close();}},{once:true});
})();
}catch(e){console.error('[A001 ui]',e);}
;
try{
(()=>{
 const $=id=>document.getElementById(id),KEY='a001-install-dismissed';
 const box=$('install'),go=$('installGo'),no=$('installNo'),copy=$('installCopy'),side=$('installSide');
 if(!box)return;
 const standalone=()=>matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches||navigator.standalone===true;
 const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 const dismissed=()=>{try{return Date.now()-Number(localStorage.getItem(KEY)||0)<7*864e5;}catch{return false;}};
 const remember=()=>{try{localStorage.setItem(KEY,String(Date.now()));}catch{}};
 let dp=null,timer=0;
 const hide=()=>box.classList.remove('show');
 const show=force=>{
  if(standalone())return;
  if(!force&&dismissed())return;
  if(!dp&&!ios)return;
  if(ios&&!dp){copy.textContent='Tocá Compartir y después «Agregar a pantalla de inicio».';go.textContent='Entendido';}
  box.classList.add('show');
 };
 const schedule=()=>{clearTimeout(timer);const wait=document.getElementById('intro')?5200:1200;timer=setTimeout(()=>show(false),wait);};
 const install=async()=>{
  if(dp){
   const ev=dp;dp=null;hide();side.hidden=true;
   try{ev.prompt();const r=await ev.userChoice;if(r.outcome!=='accepted')remember();}catch{}
  }else{hide();remember();}
 };
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e;if(!standalone()){side.hidden=false;schedule();}});
 addEventListener('appinstalled',()=>{dp=null;hide();side.hidden=true;remember();});
 go.onclick=install;
 no.onclick=()=>{hide();remember();};
 side.onclick=()=>{const sh=$('shade');if(sh)sh.click();if(dp)install();else setTimeout(()=>show(true),350);};
 if(ios&&!standalone()){side.hidden=false;schedule();}
 // service worker
 if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){
  addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
 }
 // el teclado en móvil: ajustar la altura al viewport visible
 const vv=window.visualViewport;
 if(vv){
  let kbBase=Math.max(innerHeight,vv.height);
  const typing=()=>/^(TEXTAREA|INPUT)$/.test((document.activeElement||{}).tagName||'');
  const fit=()=>{
   if(vv.scale>1.01){document.documentElement.style.removeProperty('--vvh');return;}
   document.documentElement.style.setProperty('--vvh',Math.round(vv.height)+'px');
   if(vv.offsetTop>0)scrollTo(0,0);
   // teclado abierto: el viewport visible es bastante más bajo que el normal (y se está escribiendo)
   if(!typing())kbBase=Math.max(innerHeight,vv.height);
   else if(vv.height>kbBase)kbBase=vv.height;
   document.body.classList.toggle('kb',typing()&&matchMedia('(pointer:coarse)').matches&&kbBase-vv.height>140);
  };
  addEventListener('focusout',()=>setTimeout(fit,60));addEventListener('focusin',()=>setTimeout(fit,60));
  addEventListener('orientationchange',()=>setTimeout(()=>{kbBase=Math.max(innerHeight,vv.height);fit();},450));
  vv.addEventListener('resize',fit);vv.addEventListener('scroll',fit);fit();
 }
})();
}catch(e){console.error('[A001 ui]',e);}
;
try{
/* Conexiones: navegación entre secciones del panel */
(function(){
 var ps=document.getElementById('plugs');if(!ps)return;
 var nav=[].slice.call(ps.querySelectorAll('.pn'));
 function go(n){
  nav.forEach(function(b){b.setAttribute('aria-selected',String(b.dataset.pt===n));});
  [].forEach.call(ps.querySelectorAll('[data-pane]'),function(p){p.hidden=p.dataset.pane!==n;});
  var c=ps.querySelector('.pcontent');if(c)c.scrollTop=0;
 }
 ps.addEventListener('click',function(e){var b=e.target.closest('[data-pt]');if(b)go(b.dataset.pt);});
 go('home');
})();
}catch(e){console.error('[A001 ui]',e);}
;
try{
/* Personalizar: pestañas y selector de voces con esferas */
(()=>{
const pn=document.getElementById('panel');if(!pn)return;
pn.addEventListener('click',e=>{const b=e.target.closest('[data-sp]');if(!b)return;const n=b.dataset.sp;
 pn.querySelectorAll('[data-sp]').forEach(x=>x.setAttribute('aria-selected',String(x.dataset.sp===n)));
 pn.querySelectorAll('[data-spane]').forEach(s=>{s.hidden=s.dataset.spane!==n;});const c=pn.querySelector('.pcontent');if(c)c.scrollTop=0;});
const hash=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;};
const grad=n=>{const h=hash(n),a=h%360,b=(a+70+((h>>8)%110))%360,c=(a+200+((h>>16)%80))%360;
 return `radial-gradient(62% 62% at 26% 22%,hsl(${a} 92% 80%),transparent 72%),radial-gradient(74% 74% at 80% 84%,hsl(${b} 86% 56%),transparent 72%),hsl(${c} 55% 36%)`;};
const short=t=>t.replace(/^(Microsoft|Google|Apple)\s+/i,'').split(/\s+·\s+|\s+-\s+|\s*\(/)[0].trim().slice(0,16)||t;
const sub=t=>{const m=t.match(/·\s*(.+)$/)||t.match(/[-–]\s*(.+)$/)||t.match(/\(([^)]+)\)\s*$/);return m?m[1].trim():'';};
function build(sel){
 const grid=sel.nextElementSibling;if(!grid||!grid.classList.contains('vgrid'))return;
 const opts=[...sel.options],sig=opts.map(o=>o.value+'|'+o.textContent).join('~')+'#'+sel.value;
 if(grid._sig===sig)return;grid._sig=sig;grid.replaceChildren();
 opts.forEach(o=>{
  const b=document.createElement('button');b.type='button';b.className='vc';b.setAttribute('role','radio');b.setAttribute('aria-checked',String(o.value===sel.value));
  const v=document.createElement('span');v.className='vo';v.style.setProperty('--g',grad(o.textContent||o.value));
  const n=document.createElement('b');n.textContent=short(o.textContent||o.value);
  b.append(v,n);const s=sub(o.textContent||'');if(s){const m=document.createElement('small');m.textContent=s;b.append(m);}
  b.onclick=()=>{
   if(sel.value!==o.value){sel.value=o.value;sel.dispatchEvent(new Event('change',{bubbles:true}));}
   grid.querySelectorAll('.vc').forEach(x=>x.classList.remove('say'));b.classList.add('say');setTimeout(()=>b.classList.remove('say'),2800);
   setTimeout(()=>{const t=document.getElementById('vTest');if(t)t.click();},140);};
  grid.append(b);});
}
const sels=['vSel','elVoice'].map(i=>document.getElementById(i)).filter(Boolean);
const tick=()=>sels.forEach(build);
sels.forEach(s=>{new MutationObserver(tick).observe(s,{childList:true});s.addEventListener('change',tick);});
setInterval(()=>{if(pn.classList.contains('open'))tick();},350);
if('speechSynthesis' in window)speechSynthesis.addEventListener('voiceschanged',()=>setTimeout(tick,200));
tick();
})();
}catch(e){console.error('[A001 ui]',e);}
