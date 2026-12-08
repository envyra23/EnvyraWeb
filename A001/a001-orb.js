
(()=>{
const R=document.documentElement,box=document.getElementById('a1body'),cv=document.getElementById('a1c');
if(!box||!cv)return;
const KEY='envyra_a001_body',A=window.A001Body={};
let on=true,ok=false,src={l:()=>0,b:()=>0,s:()=>0};
try{on=localStorage.getItem(KEY)!=='0';}catch{}
A.bind=o=>{src=o;};A.enabled=()=>on&&ok;
/* La respuesta decide la forma, el ánimo y el movimiento */
const RX=(s,g,w)=>[new RegExp(s,'g'),g,w||1];
const T=[
 RX('amor|cari[nñ]o|te quiero|coraz[oó]n|abrazo|pareja|novi[oa]\\b|romanti','❤️',2),
 RX('\\bidea|creativ|inspir|innov|propuesta|ocurr|brainstorm','💡',2),
 RX('c[oó]digo|program|javascript|python|html|css|funci[oó]n|\\bbug|\\bapi\\b|script|```|desarroll|framework','</>',2),
 RX('matem|ecuaci|calcul|f[oó]rmula|integral|derivad|[aá]lgebra|probabilid|porcentaje','∑',2),
 RX('f[ií]sica|energ[ií]a|el[eé]ctric|fuerza|cu[aá]ntic|voltaje|rayo|bater[ií]a|apag[oó]n','⚡',2),
 RX('m[uú]sica|canci[oó]n|melod|cantar|guitarra|ritmo|[aá]lbum|playlist','🎵',2),
 RX('\\bhoras?\\b|reloj|temporizador|alarma|minutos?\\b|cron[oó]metro|recordatorio','⏰',1.5),
 RX('calendario|fecha|cumplea|evento|reuni[oó]n|turno|agenda','📅',1.5),
 RX('luna|noche|dormir|sue[nñ]o|descans|madrugada','🌙',1.5),
 RX('\\bsol\\b|soleado|calor|verano|playa|vacaciones','☀️',1.5),
 RX('lluvia|llover|paraguas|nublado|clima|pron[oó]stico','☔',1.5),
 RX('nieve|fr[ií]o|invierno|helad','❄️',1.5),
 RX('estrella|[eé]xito|logro|felicit|excelente|premio|genial|ganaste','⭐',1.5),
 RX('trofeo|ganador|victoria|torneo|competenc|campe[oó]n','🏆',2),
 RX('fuego|asado|parrilla|quemar|encender|picante','🔥',2),
 RX('comida|receta|cocin|hornear|cena\\b|almuerzo|pizza|restaurante|men[uú]\\b|catering|plato','🍴',2),
 RX('caf[eé]\\b|desayuno|\\bmate\\b','☕',1.5),
 RX('[aá]rbol|naturaleza|bosque|planta|jard[ií]n|ecolog|sustentab|ambiente','🌳',1.5),
 RX('\\bcasa\\b|hogar|vivienda|alquiler|inmueble|departamento|mudanza','🏠',2),
 RX('dinero|precio|costo|pesos|d[oó]lar|inversi|ahorr|presupuesto|ganancia|cobrar|factura|impuesto','💰',2),
 RX('crecimiento|ventas|m[eé]trica|gr[aá]fico|tendencia|an[aá]lisis|kpi|reporte|estad[ií]st','📈',2),
 RX('seguridad|contrase[nñ]a|privacidad|candado|proteg|cifrad|hackeo|phishing|virus','🔒',2),
 RX('llave|permiso|autoriz|credencial|acceso','🔑',1.5),
 RX('salud|m[eé]dic|doctor|enfermedad|s[ií]ntoma|hospital|dolor|medicina','✚',2),
 RX('correo|e-?mail|gmail|mensaje enviado|bandeja','✉️',2),
 RX('cohete|lanzamiento|startup|despegar|emprend|escalar','🚀',2),
 RX('libro|leer\\b|aprend|estudi|curso|explic|tutorial|clase|ense[nñ]','📚',1.2),
 RX('graduaci|universidad|examen|facultad|escuela|t[ií]tulo','🎓',1.5),
 RX('busc|investig|encontr|fuentes|rastre|averigu','🔍',1.2),
 RX('lugar|ubicaci|mapa|ciudad|direcci[oó]n|viaj|ruta|c[oó]mo llegar','📍',1.5),
 RX('avi[oó]n|vuelo|aeropuerto|pasaje|turismo','✈️',2),
 RX('\\bauto\\b|coche|manej|transporte|nafta|tr[aá]nsito|\\bmoto\\b','🚗',1.5),
 RX('gato|perro|animal|mascota|veterinari','🐾',2),
 RX('foto|imagen|c[aá]mara|fotograf','📷',1.5),
 RX('dise[nñ]o|\\barte\\b|dibuj|paleta|ilustra|logo|marca\\b','🎨',1.5),
 RX('juego|jugar|videojuego|gamer|consola','🎮',2),
 RX('trabajo|empresa|negocio|cliente|oficina|proyecto|equipo|b2b|emplead','💼',1.2),
 RX('\\bia\\b|inteligencia artificial|neuron|machine learning|algoritmo|a001','🧠',1.5),
 RX('config|ajuste|par[aá]metro|instal|opci[oó]n','⚙️',1.2),
 RX('celular|tel[eé]fono|\\bapp\\b|aplicaci[oó]n|m[oó]vil','📱',1.3),
 RX('computadora|notebook|\\bpc\\b|laptop|servidor|\\bcompu\\b','💻',1.3),
 RX('enlace|\\blink\\b|\\burl\\b|p[aá]gina web|sitio','🔗',1.2),
 RX('archivo|documento|\\bpdf\\b|adjunt|carpeta|planilla|excel','📎',1.2),
 RX('notific|aviso|alerta|recordame|avisar','🔔',1.5),
 RX('\\bhola\\b|buen d[ií]a|buenas|saludos|bienvenid|qu[eé] tal|chau|hasta luego','👋',2),
 RX('gracias|de nada|con gusto|un placer|agradec','🤝',1.2),
 RX('error|fallo|problema|no pude|no puedo|lo siento|disculp|lamentablemente|no funciona','!',2),
 RX('listo|hecho|completad|guardad|correcto|perfecto|confirmad|exitos|ya est[aá]','✔',1.8),
 RX('\\?|duda|pregunta|no s[eé]\\b|quiz[aá]s|depende|tal vez','?',0.8)
];
A.pick=(t,u)=>{
 t=(t||'').toLowerCase();const head=t.slice(0,180),tail=t.slice(-160),uq=(u||'').toLowerCase().slice(0,200);
 const tr=t.trim();
 if(tr.length<40){if(/^(s[ií]|claro|por supuesto|dale|obvio|exacto)\b/.test(tr))return'✔';if(/^no\b/.test(tr))return'✕';}
 const num=tr.length<90&&(tr.match(/(?:^|[^\w])(-?\d[\d.,:]*%?)(?!\w)/)||[])[1];
 if(num&&num.length<=5&&!/^\d{1,2}[./]\d{1,2}$/.test(num))return num;
 let b=0,g='';
 T.forEach(([re,x,w])=>{const c=(t.match(re)||[]).length,h=(head.match(re)||[]).length,l=(tail.match(re)||[]).length,q=(uq.match(re)||[]).length,s=(Math.min(c,4)+h*1.5+l*.7+q*1.2)*w;if(s>b){b=s;g=x;}});
 if(g)return g;
 const e=(t.match(/\p{Extended_Pictographic}/u)||[])[0];return e||(t.length>40?'✨':'');};
const MOODS=['alegre','calmo','triste','urgente','curioso'];
A.mood=t=>{t=(t||'').toLowerCase();
 if(/lo siento|disculp|lamentablemente|no pude|no puedo|desafortunad|perd[oó]n|triste/.test(t))return'triste';
 if(/error|urgente|cuidado|atenci[oó]n|peligro|alerta|inmediat|cr[ií]tic/.test(t)||(t.match(/!/g)||[]).length>3)return'urgente';
 if(/\?\s*$/.test(t.trim())||(t.match(/¿/g)||[]).length>1)return'curioso';
 if(/jaj|😄|😂|😍|🎉|🥳|genial|excelente|felicit|buen[ií]simo|incre[ií]ble|¡/.test(t))return'alegre';
 return t.length>260?'calmo':'';};
A.take=t=>{let s='',m='';
 const x=t.replace(/\[\s*forma\s*:\s*([^\]\n]{1,12})\]/gi,(_,v)=>{s=s||v.trim();return'';}).replace(/\[\s*[aá]nimo\s*:\s*([^\]\n]{1,12})\]/gi,(_,v)=>{m=m||v.trim().toLowerCase();return'';}).replace(/\[\s*(forma|[aá]nimo)\s*:[^\]]{0,12}$/i,'').trim();
 if(s&&/\p{L}{2}/u.test(s))s=A.pick(s);
 m=({alegre:'alegre',alegria:'alegre',calmo:'calmo',calma:'calmo',triste:'triste',urgente:'urgente',curioso:'curioso',curiosa:'curioso'})[m]||'';
 return{text:x,shape:s.slice(0,6),mood:m};};
A.note=()=>'[CUERPO DE A001]\nTenés un cuerpo de cristal líquido (Living Glass) que se transforma. Al final de cada respuesta agregá dos etiquetas, en una línea aparte: [forma:X] con UN solo emoji o símbolo cuya silueta represente el tema (ej. ❤️ 💡 ⚡ 🔍 ∑ </> ? !, o el número si la respuesta es un número) y [ánimo:Y] con una sola palabra entre alegre, calmo, triste, urgente o curioso. No las menciones ni las expliques.';
/* WebGL */
const gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});
const fail=()=>{box.classList.add('nogl');ok=false;};
if(!gl){fail();return;}
const sh=(ty,s)=>{const o=gl.createShader(ty);gl.shaderSource(o,s);gl.compileShader(o);return gl.getShaderParameter(o,gl.COMPILE_STATUS)?o:null;};
const vs=sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'),fs=sh(gl.FRAGMENT_SHADER,`precision highp float;
uniform vec2 uR,uTilt,uOff,uVel;uniform float uT,uM,uAmp,uTh,uLi,uP,uJig,uDim,uBr,uLoad;uniform sampler2D uA,uB;uniform vec3 uPa,uPb,uC1,uC2,uC3;
float sd(sampler2D s,vec2 p){return (texture2D(s,vec2(p.x,-p.y)*.5+.5).r-.5)+length(max(abs(p)-1.,0.));}
mat2 rt(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float map(vec3 p){
 p.xy-=uOff;float sp=length(uVel);vec2 dv=sp>.001?uVel/sp:vec2(1.,0.);float kk=min(sp*.05,.3);vec2 aa=dv*dot(p.xy,dv);p.xy=aa/(1.+kk)+(p.xy-aa)*sqrt(1.+kk);
 p.xz*=rt(uTilt.x);p.yz*=rt(uTilt.y);
 float s=1.+uAmp*.05+uBr;p/=s;p.x*=1.-uP*.08;p.y*=1.+uP*.1;
 float rp=length(p.xy);
 float dA=uPa.z>.5?rp-.8:sd(uA,p.xy),dB=uPb.z>.5?rp-.8:sd(uB,p.xy);
 float d2=mix(dA,dB,uM),h=mix(uPa.x,uPb.x,uM),r=mix(uPa.y,uPb.y,uM);
 vec2 q=vec2(d2+r,abs(p.z)-h+r);
 float d=min(max(q.x,q.y),0.)+length(max(q,0.))-r;
 d+=uJig*(.05*cos(2.*atan(p.y,p.x+.0001))+.03*cos(3.*atan(p.y,p.x+.0001)+1.));
 d+=(.016+.05*uAmp+.012*uTh)*sin(p.x*4.+uT*1.3+uTh*uT)*sin(p.y*4.3-uT*1.1)*sin(p.z*4.1+uT*.9);
 d+=uAmp*.022*sin(length(p)*11.-uT*7.)+uLi*.012*sin(rp*14.-uT*5.);
 return d*s*.85;
}
vec3 nrm(vec3 p){vec2 e=vec2(.004,-.004);return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}
vec3 env(vec3 d){
 d.xz*=rt(uT*(.12+.5*uTh));
 float g=smoothstep(.15,-.85,d.y);
 vec3 c=uC2*.02+uC1*g*.7+uC3*pow(g,2.5)*1.25;
 c+=smoothstep(.55,.92,dot(d,normalize(vec3(-.45,.85,.35))))*1.5;
 c+=vec3(.9,.95,1.)*smoothstep(.9,.985,dot(d,normalize(vec3(.95,.15,.3))))*1.3;
 c+=smoothstep(.96,.995,dot(d,normalize(vec3(-.7,-.1,.7))))*.9;
 return c;
}
vec3 rf(vec3 i,vec3 n,float e){vec3 r=refract(i,n,e);return dot(r,r)<.001?reflect(i,n):r;}
void main(){
 vec2 uv=(gl_FragCoord.xy*2.-uR)/uR.y;
 vec3 ro=vec3(0.,0.,5.),rd=normalize(vec3(uv*1.32,-5.));
 float b=dot(ro,rd),c=dot(ro,ro)-2.1,h=b*b-c,px=2.64/uR.y,md=9.;vec4 o=vec4(0.);
 if(h>0.){
  float t=-b-sqrt(h),te=-b+sqrt(h);bool hit=false;
  for(int i=0;i<56;i++){float d=map(ro+rd*t);md=min(md,d);if(d<.002){hit=true;break;}t+=d;if(t>te)break;}
  if(hit){
   vec3 p=ro+rd*t,n=nrm(p);
   float f=pow(1.-max(dot(n,-rd),0.),3.);
   vec3 ri=refract(rd,n,1./1.45),q=p-n*.01;float ti=.03;
   for(int i=0;i<18;i++){float d=-map(q+ri*ti);if(d<.004)break;ti+=max(d,.02);}
   vec3 n2=-nrm(q+ri*ti);
   vec3 col=vec3(env(rf(ri,n2,1.40)).r,env(rf(ri,n2,1.45)).g,env(rf(ri,n2,1.52)).b);
   col*=mix(vec3(1.),vec3(.9,.95,1.),clamp(ti*.7,0.,1.));
   vec3 R=reflect(rd,n);
   col=col*(1.-f*.5)+env(R)*(.12+f*.85);
   col+=pow(max(dot(R,normalize(vec3(-.5,.8,.6))),0.),160.)*2.+pow(max(dot(R,normalize(vec3(.8,.2,.5))),0.),90.)*.5;
   col+=uC3*pow(1.-max(dot(n,-rd),0.),4.)*(.3+.5*uAmp);
   col+=vec3(.85,.93,1.)*uLoad*(.2+.1*sin(uT*3.))*(1.-f*.6);
   col=(1.-exp(-col*1.2))*uDim;
   float a=mix(.86,1.,f);o=vec4(col*a,a);
  }else{
   float e=1.-smoothstep(0.,px*1.5,md),hl=exp(-md*6.)*(.03+.12*uAmp+.05*uLi),a=max(e*.85,hl);
   o=vec4(mix(uC1,uC3,.5)*a+vec3(.24)*e,a);
  }
 }
 gl_FragColor=o;
}`);
if(!vs||!fs){fail();return;}
const pg=gl.createProgram();gl.attachShader(pg,vs);gl.attachShader(pg,fs);gl.linkProgram(pg);
if(!gl.getProgramParameter(pg,gl.LINK_STATUS)){fail();return;}
gl.useProgram(pg);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
const al=gl.getAttribLocation(pg,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
const U={};['uR','uT','uM','uAmp','uTh','uLi','uP','uA','uB','uPa','uPb','uC1','uC2','uC3','uTilt','uOff','uVel','uJig','uDim','uBr','uLoad'].forEach(n=>U[n]=gl.getUniformLocation(pg,n));
const W=128,mkTex=d=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,W,W,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,d);
 [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(([p,v])=>gl.texParameteri(gl.TEXTURE_2D,p,v));return t;};
/* silueta → campo de distancias (EDT exacto) → cuerpo de vidrio inflado */
function edt(f){const v=new Int32Array(W),z=new Float32Array(W+1),o=new Float32Array(W*W),c=new Float32Array(W),d=new Float32Array(W);
 const run=()=>{let k=0;v[0]=0;z[0]=-1e20;z[1]=1e20;for(let q=1;q<W;q++){let s;for(;;){const p=v[k];s=((c[q]+q*q)-(c[p]+p*p))/(2*q-2*p);if(s<=z[k])k--;else break;}k++;v[k]=q;z[k]=s;z[k+1]=1e20;}k=0;for(let q=0;q<W;q++){while(z[k+1]<q)k++;d[q]=(q-v[k])*(q-v[k])+c[v[k]];}};
 for(let y=0;y<W;y++){for(let x=0;x<W;x++)c[x]=f[y*W+x];run();for(let x=0;x<W;x++)o[y*W+x]=d[x];}
 for(let x=0;x<W;x++){for(let y=0;y<W;y++)c[y]=o[y*W+x];run();for(let y=0;y<W;y++)o[y*W+x]=d[y];}
 return o;}
const SPH={t:null,h:.8,r:.8,s:1},cache=new Map(),dummy=mkTex(new Uint8Array(W*W));
function glyph(g){
 if(cache.has(g))return cache.get(g);
 const S=256,c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d',{willReadFrequently:true});
 x.font='700 190px Geist,system-ui,"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(g,S/2,S/2);
 const im=x.getImageData(0,0,S,S).data;let x0=S,y0=S,x1=-1,y1=-1;
 for(let i=0;i<S*S;i++)if(im[i*4+3]>60){const px=i%S,py=i/S|0;if(px<x0)x0=px;if(px>x1)x1=px;if(py<y0)y0=py;if(py>y1)y1=py;}
 if(x1<0)return null;
 const c2=document.createElement('canvas');c2.width=c2.height=W;const y2=c2.getContext('2d',{willReadFrequently:true}),bw=x1-x0+1,bh=y1-y0+1,k=W*.8/Math.max(bw,bh);
 y2.drawImage(c,x0,y0,bw,bh,(W-bw*k)/2,(W-bh*k)/2,bw*k,bh*k);
 const a=y2.getImageData(0,0,W,W).data,fi=new Float32Array(W*W),fo=new Float32Array(W*W),u=new Uint8Array(W*W);
 for(let i=0;i<W*W;i++){const m=a[i*4+3]>110;fi[i]=m?1e9:0;fo[i]=m?0:1e9;}
 const dIn=edt(fi),dOut=edt(fo);
 for(let i=0;i<W*W;i++)u[i]=Math.max(0,Math.min(255,127.5+(Math.sqrt(dOut[i])-Math.sqrt(dIn[i]))/(W/2)*255));
 const s={t:mkTex(u),h:.32,r:.29,s:0};if(cache.size>24){const k0=cache.keys().next().value;gl.deleteTexture(cache.get(k0).t);cache.delete(k0);}
 cache.set(g,s);return s;}
/* estado y animación */
let SA=SPH,SB=SPH,m=1,mv=0,cur='',hold=0,t=0,last=performance.now(),amp=0,th=0,li=0,pr=0,q=1,ema=16,fc=0,size=0,tt=[0,0],tl=[0,0],col=[[1,1,1],[0,0,0],[1,1,1]];
function to(g){if(g===cur)return;const s=g?glyph(g):SPH;if(!s)return;cur=g;SA=m>.5?SB:SA;SB=s;m=0;mv=0;kick(0,.45,.5);}
A.react=o=>{if(!on||!ok)return;const g=o.error?'!':(o.shape||A.pick(o.content,A.ctx)),md=o.error?'urgente':(o.mood||A.mood(o.content));if(away){const h=peers.find(x=>x.has);if(h)sendTo('react',{to:h.id,shape:g,mood:md});return;}to(g);hold=performance.now()+6500;setMood(md);};
const hexc=v=>{v=v.trim();if(v[0]!=='#')return null;if(v.length===4)v='#'+v[1]+v[1]+v[2]+v[2]+v[3]+v[3];return[1,3,5].map(i=>parseInt(v.slice(i,i+2),16)/255);};
function theme(){const cs=getComputedStyle(R);[['--gb',0],['--ga',1],['--hz',2]].forEach(([n,i])=>{const c=hexc(cs.getPropertyValue(n));if(c)col[i]=c;});}
function szSync(){const v=(window.visualViewport&&visualViewport.height)||innerHeight,z=v<420?'off':v<560?'sm':'';if((box.dataset.sz||'')!==z){if(z)box.dataset.sz=z;else delete box.dataset.sz;}}
function hsync(){const bh=box.clientHeight;if(bh&&box._h!==bh){box._h=bh;box.style.setProperty('--h',bh+'px');}}
function fit(){const d=Math.min(devicePixelRatio||1,matchMedia('(pointer:coarse)').matches?1.5:1.75),h=cv.clientHeight||box.clientHeight,k=document.body.classList.contains('chatting')?1.7:1,px=Math.max(96,Math.min(720,Math.round(h*k*d*q/16)*16));if(px!==size){size=px;cv.width=cv.height=px;gl.viewport(0,0,px,px);}}
const mq=matchMedia('(prefers-reduced-motion:reduce)');
let ox=0,oy=0,ovx=0,ovy=0,jA=0,jP=0,jv=0,dim=1,dimT=1,br=0,gy=[0,0],lsx=null,lsy=null,vwx=0,vwy=0,mood={n:'',t:0,k:0};
const kick=(x,y,j)=>{ovx+=x;ovy+=y;jA=Math.min(1,jA+j);},boop=()=>{pr=1;kick(0,-.8,.6);},setMood=m=>{if(MOODS.includes(m)){mood.n=m;mood.t=performance.now();mood.k=0;}};
addEventListener('deviceorientation',e=>{if(e.gamma==null)return;gy[0]=Math.max(-1,Math.min(1,e.gamma/40))*.16;gy[1]=-Math.max(-1,Math.min(1,((e.beta||0)-50)/40))*.12;},{passive:true});
addEventListener('devicemotion',e=>{const a=e.acceleration;if(a&&a.x!=null){ovx-=a.x*.035;ovy-=a.y*.035;}},{passive:true});
function bindTex(i,s,u){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,s.t||dummy);gl.uniform1i(u,i);}
function loop(now){
 requestAnimationFrame(loop);
 if(document.hidden||!on||!ok||away||!box.offsetHeight){last=now;return;}
 const dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;
 ema+=(dt*1000-ema)*.05;fc++;
 if(fc%45===0){if(ema>26&&q>.55){q-=.15;size=0;}else if(ema<13&&q<1){q=Math.min(1,q+.1);size=0;}}
 if(fc%4===0)hsync();
 if(fc%20===1||!size){fit();theme();}
 if(rem.t&&now>rem.t)rem.s=rem.b=rem.l=rem.t=0;
 const calm=mq.matches||R.dataset.anim==='off',sp=(src.s()||rem.s)?1:0,bz=(src.b()||rem.b)?1:0,ls=(src.l()||rem.l)?1:0;
 if(bz&&cur)to('');
 if(sp)hold=Math.max(hold,now+1500);
 if(cur&&now>hold)to('');
 box.classList.toggle('a1x',!!cur);
 const K=calm?220:70,C=calm?30:11;mv+=((1-m)*K-mv*C)*dt;m+=mv*dt;
 amp+=((sp&&!calm?.3+.35*Math.abs(Math.sin(t*5.3))*Math.abs(Math.sin(t*2.1+1))+.2*Math.abs(Math.sin(t*11.7)):0)-amp)*Math.min(1,dt*10);
 th+=((calm?0:bz)-th)*Math.min(1,dt*4);li+=((calm?0:ls)-li)*Math.min(1,dt*6);pr*=Math.exp(-dt*6);
 tl[0]+=((tt[0]+(calm?0:Math.sin(t*.4)*.14))-tl[0])*Math.min(1,dt*4);tl[1]+=((tt[1]+(calm?0:Math.cos(t*.33)*.09))-tl[1])*Math.min(1,dt*4);
 stepDrag(dt);
 {const wp=2.64/Math.max(60,cv.getBoundingClientRect().width);
  if(lsx!==null){ovx-=(screenX-lsx)*.012;ovy+=(screenY-lsy)*.012;}lsx=screenX;lsy=screenY;
  let tx=tt[0]*.5+gy[0],ty=-tt[1]*.5+gy[1];if(!calm){tx+=Math.sin(t*.7)*.04;ty+=Math.cos(t*.53)*.04;}
  if(mood.n&&calm)mood.n='';
  if(mood.n){const e=(now-mood.t)/1000;
   if(e>(mood.n==='calmo'?6:4.2)){mood.n='';dimT=1;br=0;}
   else if(mood.n==='alegre'){if(e<2.4&&Math.floor(e/.55)>mood.k){mood.k=Math.floor(e/.55);ovy+=1.5;jA=Math.min(1,jA+.45);}}
   else if(mood.n==='urgente'){if(e<1.4)ox+=Math.sin(e*46)*.018*(1-e/1.4);amp=Math.max(amp,.35*(1-e/4.2));}
   else if(mood.n==='triste'){ty-=.15;dimT=.7;}
   else if(mood.n==='curioso'){tx+=.1;ty+=.08;}
   else if(mood.n==='calmo'){br=Math.sin(e*2.2)*.03;}
  }
  const K=calm?90:34,C=calm?18:5.2;
  ovx+=((tx-ox)*K-ovx*C)*dt;ovy+=((ty-oy)*K-ovy*C)*dt;ox+=ovx*dt;oy+=ovy*dt;
  ox=Math.max(-.32,Math.min(.32,ox));oy=Math.max(-.32,Math.min(.32,oy));
  jA*=Math.exp(-dt*1.8);jP+=dt*15;jv=calm?0:jA*Math.cos(jP);dim+=(dimT-dim)*Math.min(1,dt*3);
  ld+=((cargo.length?1:0)-ld)*Math.min(1,dt*4);vwx=ovx*2.5+dp.vx*wp;vwy=ovy*2.5-dp.vy*wp;}
 gl.uniform2f(U.uR,size,size);gl.uniform1f(U.uT,calm?0:t);gl.uniform1f(U.uM,Math.max(-.05,Math.min(1.1,m)));gl.uniform1f(U.uAmp,amp);gl.uniform1f(U.uTh,th);gl.uniform1f(U.uLi,li);gl.uniform1f(U.uP,pr);
 gl.uniform2f(U.uTilt,tl[0],tl[1]);gl.uniform2f(U.uOff,ox,oy);gl.uniform2f(U.uVel,vwx,vwy);gl.uniform1f(U.uJig,jv);gl.uniform1f(U.uDim,dim);gl.uniform1f(U.uBr,br);gl.uniform1f(U.uLoad,ld);gl.uniform3f(U.uC1,...col[0]);gl.uniform3f(U.uC2,...col[1]);gl.uniform3f(U.uC3,...col[2]);
 gl.uniform3f(U.uPa,SA.h,SA.r,SA.s);gl.uniform3f(U.uPb,SB.h,SB.r,SB.s);bindTex(0,SA,U.uA);bindTex(1,SB,U.uB);
 gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3);
}
addEventListener('pointermove',e=>{tt[0]=(e.clientX/innerWidth-.5)*.7;tt[1]=(e.clientY/innerHeight-.5)*.5;},{passive:true});

addEventListener('resize',()=>{size=0;szSync();hsync();});
if(window.visualViewport)visualViewport.addEventListener('resize',szSync);
if(window.ResizeObserver)new ResizeObserver(hsync).observe(box);
szSync();
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();fail();});
box.hidden=!on;
const tb=document.getElementById('tBody');if(tb){tb.checked=on;tb.onchange=()=>{on=tb.checked;box.hidden=!on;try{localStorage.setItem(KEY,on?'1':'0');}catch{}};}

/* ── viaje entre dispositivos: la bolita sale por el borde de una pantalla y entra por la otra (Supabase Realtime) ── */
var pending=false,cargo=[],ld=0,recvAt=0,away=false,rem={s:0,b:0,l:0,t:0},ch=null,uid=null,ready=false,lastK=0,lastS=0,peers=[],claimT=0,flying=0,dr=null,nopeT=0;
const dev=(()=>{let i='';try{i=sessionStorage.getItem('envyra_a001_dev')||'';if(!i){i=Math.random().toString(36).slice(2,10);sessionStorage.setItem('envyra_a001_dev',i);}}catch{i=Math.random().toString(36).slice(2,10);}return i;})();
const meta={id:dev,kind:matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<820?'phone':'desktop',joined:Date.now(),has:true,ep:0};
const nm=k=>k==='phone'?'celu':'compu',say=m=>{try{src.t&&src.t(m);}catch{}};
const SV=(b)=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+b+'</svg>';
const IC={phone:SV('<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>'),desktop:SV('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>')};
const PORTAL='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">'+'<ellipse cx="12" cy="12" rx="5.2" ry="9.2"/><ellipse cx="12" cy="12" rx="2.1" ry="5.4" opacity=".65"/><path d="M1.8 12h3.4M18.8 12h3.4" opacity=".75"/>'+'</svg>';
function setBs(t){bs.replaceChildren();bs.insertAdjacentHTML('afterbegin',PORTAL);bs.append(document.createTextNode(' '+t));}
function portalAt(x,y,sz){sz=Math.max(80,Math.min(220,sz));const e=document.createElement('div');e.className='a1portal';e.style.cssText=`left:${x-sz/2}px;top:${y-sz/2}px;width:${sz}px`;document.body.append(e);
 const a=e.animate([{transform:'scale(.2) rotate(0deg)',opacity:0},{transform:'scale(1) rotate(160deg)',opacity:1,offset:.35},{transform:'scale(1.05) rotate(300deg)',opacity:.9,offset:.7},{transform:'scale(.1) rotate(520deg)',opacity:0}],{duration:900,easing:'ease-in-out'});a.onfinish=()=>e.remove();}
box.removeAttribute('aria-hidden');cv.setAttribute('aria-hidden','true');
const fly=document.createElement('div');fly.className='a1fly';box.insertBefore(fly,cv);fly.append(cv);
const grab=document.createElement('div');grab.className='a1grab';fly.append(grab);
const ghost=document.createElement('button');ghost.type='button';ghost.className='a1ghost';ghost.hidden=true;box.append(ghost);
const bs=document.getElementById('bodySend');
const holder=()=>peers.find(x=>x.has)||null,other=()=>peers.slice().sort((a,b)=>b.joined-a.joined)[0]||null;
const flyOn=()=>{const r=box.getBoundingClientRect();fly.style.cssText=`position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;right:auto;bottom:auto;z-index:30`;};
const flyOff=()=>{fly.style.cssText='';};
function paint(){
 document.body.classList.toggle('lg-peers',!!other());paintPlan();
 box.classList.toggle('away',away);const h=holder();ghost.hidden=!away||pending;
 if(h){ghost.innerHTML=IC[h.kind]||IC.desktop;const t='Tu bolita está en tu '+nm(h.kind)+'. Tocá para traerla';ghost.title=t;ghost.setAttribute('aria-label',t);}
 if(bs){const o=other();bs.disabled=!o||(!away&&!meta.has);setBs(!o?'Teleport: abrí A001 en otro dispositivo':away?'Teleport: traer la bolita acá':'Teleport: mandar la bolita a mi '+nm(o.kind));}
}
function setAway(v){away=v;if(v){cargo.splice(0);paintCargo();}paint();}
const D0=()=>Math.hypot(innerWidth,innerHeight)*.9;
const tf=(th,x,y,sx,sy,s)=>`translate(${x}px,${y}px) rotate(${th}rad) scale(${sx},${sy}) rotate(${-th}rad) scale(${s})`;
function launch(ux,uy,ox,oy,cb){
 if(!fly.style.cssText)flyOn();flying=1;{const r=cv.getBoundingClientRect();portalAt(r.left+r.width/2,r.top+r.height/2,r.width*.7);}const th=Math.atan2(uy,ux),D=D0();
 const a=fly.animate([{transform:tf(th,ox,oy,1,1,1),opacity:1,filter:'brightness(1) blur(0px)'},{transform:tf(th,ox+ux*D*.3,oy+uy*D*.3,1.9,.6,.8),opacity:1,filter:'brightness(1.8) blur(2px)',offset:.35},{transform:tf(th,ox+ux*D,oy+uy*D,3.2,.3,.4),opacity:0,filter:'brightness(2.6) blur(8px)'}],{duration:720,easing:'cubic-bezier(.5,0,.8,.5)',fill:'forwards'});
 a.onfinish=()=>{setAway(true);a.cancel();flyOff();flying=0;cb&&cb();};
}
function arrive(ux,uy){
 setAway(false);flyOn();flying=1;{const r=box.getBoundingClientRect();setTimeout(()=>portalAt(r.left+r.width/2,r.top+r.height/2,r.height*.8),320);}const th=Math.atan2(uy,ux),D=D0(),f=(b)=>'brightness('+b+') blur('+(b>1.5?8:b>1.2?1:0)+'px)';
 const a=fly.animate([{transform:tf(th,-ux*D,-uy*D,3.2,.3,.4),opacity:0,filter:f(2.6)},{transform:tf(th,ux*16,uy*16,1.25,.8,1),opacity:1,filter:f(1.3),offset:.62},{transform:tf(th,-ux*5,-uy*5,.95,1.05,1),opacity:1,filter:f(1),offset:.82},{transform:tf(th,0,0,1,1,1),opacity:1,filter:f(1)}],{duration:950,easing:'cubic-bezier(.2,.7,.3,1)',fill:'both'});
 a.onfinish=()=>{a.cancel();flyOff();flying=0;kick(0,-.5,.8);};
}
const sendTo=(ev,p)=>{if(ch&&ready)ch.send({type:'broadcast',event:ev,payload:Object.assign({from:dev},p)});};
const track=()=>{if(ch&&ready)ch.track(meta);};
function sendOrb(ux,uy,ox,oy,toId){
 const o=toId?peers.find(x=>x.id===toId):other();if(!o||!meta.has||away||flying||pending)return false;
 ux=ux==null?.35:ux;uy=uy==null?-.94:uy;const l=Math.hypot(ux,uy)||1;ux/=l;uy/=l;
 const items=cargo.splice(0),ep=meta.ep+1;meta.has=false;meta.ep=ep;track();dp.on=false;paintCargo();
 const go=list=>sendTo('send',{to:o.id,ux,uy,shape:cur,ep,cargo:list});
 if(!items.length)go([]);
 else{say('La bolita se lleva '+(items.length>1?items.length+' cosas':'«'+String(items[0].name||'el texto').slice(0,40)+'»')+'…');
  Promise.allSettled(items.map(i=>i.up||Promise.resolve(i))).then(rs=>{const ok=rs.filter(r=>r.status==='fulfilled'&&r.value).map(r=>r.value),bad=rs.length-ok.length;if(bad)say('No pude cargar '+bad+(bad>1?' archivos.':' archivo.'));go(ok);});}
 launch(ux,uy,ox||0,oy||0);return true;
}
function pull(){const h=holder();if(h&&away)sendTo('pull',{to:h.id});}
const rank=(a,b)=>(b.ep||0)-(a.ep||0)||a.joined-b.joined||(a.id<b.id?-1:1);
const presAll=()=>{const l=[];if(ch)Object.values(ch.presenceState()).forEach(a=>a.forEach(m=>l.push(m)));return l;};
function appear(){fly.animate([{opacity:0,transform:'scale(.55)'},{opacity:1,transform:'scale(1)'}],{duration:800,easing:'cubic-bezier(.2,.7,.3,1)'});kick(0,.4,.7);}
function claim(){
 const l=presAll();if(meta.has||l.some(m=>m.has))return;
 l.sort((a,b)=>a.joined-b.joined||(a.id<b.id?-1:1));if(!l.length||l[0].id!==dev)return;
 meta.ep=Math.max(0,...l.map(m=>m.ep||0))+1;meta.has=true;track();pending=false;
 if(away){setAway(false);appear();}
}
function sync(){
 const all=presAll(),had=peers.length;peers=all.filter(m=>m.id!==dev);
 const hs=all.filter(m=>m.has).sort(rank);
 if(meta.has&&hs.length>1&&hs[0].id!==dev&&performance.now()-recvAt>3000){meta.has=false;track();setAway(true);}
 else if(!meta.has){clearTimeout(claimT);
  if(hs.length){pending=false;if(!away&&!flying)setAway(true);}
  else claimT=setTimeout(claim,pending?500:1500);}
 paint();
 if(!had&&peers.length){let n=0;try{n=+localStorage.getItem('envyra_a001_hint')||0;if(n<3)localStorage.setItem('envyra_a001_hint',n+1);}catch{}if(n<3)say('Teleport activo con tu '+nm(other().kind)+': arrastrá un archivo a la bolita y tirala hacia arriba para mandárselo.');}
}
A.link=(cl,id)=>{
 if(id===uid)return;if(ch&&cl){try{cl.removeChannel(ch);}catch{}}
 ch=null;ready=false;peers=[];uid=id||null;sync.n=0;sb=cl||null;pro=false;clearTimeout(claimT);pending=!!(cl&&id);if(pending){meta.has=false;setAway(true);}
 if(cl&&id){try{cl.auth.getSession().then(r=>{const u=r&&r.data&&r.data.session&&r.data.session.user,m=u&&Object.assign({},u.user_metadata,u.app_metadata),pl=m&&m.teleport_plan;pro=pl==='pro'||pl==='team';paintPlan();});}catch{}setTimeout(sweep,4000);}
 if(!cl||!id){meta.has=true;if(away)setAway(false);paint();return;}
 ch=cl.channel('a001-orb:'+id,{config:{presence:{key:dev},broadcast:{self:false}}});
 const n=v=>Number.isFinite(+v)?Math.max(-1,Math.min(1,+v)):0;
 ch.on('presence',{event:'sync'},sync)
  .on('broadcast',{event:'send'},({payload:p})=>{if(p.to!==dev)return;meta.has=true;meta.ep=Math.max(meta.ep,+p.ep||0);pending=false;recvAt=performance.now();track();const cg=Array.isArray(p.cargo)?p.cargo.slice(0,10):[];setTimeout(()=>{arrive(n(p.ux),n(p.uy)||-1);if(cg.length)setTimeout(()=>{cg.forEach(it=>inboxAdd(Object.assign({},it,{from:p.from})));},700);if(typeof p.shape==='string'&&p.shape.length<7&&p.shape){to(p.shape);hold=performance.now()+5000;}},380);})
  .on('broadcast',{event:'drop'},({payload:p})=>{if(p&&p.to===dev)inboxAdd(p);})
  .on('broadcast',{event:'pull'},({payload:p})=>{if(p.to===dev&&meta.has&&!away)sendOrb(.35,-.94,0,0,p.from);})
  .on('broadcast',{event:'react'},({payload:p})=>{if(p.to===dev&&!away&&typeof p.shape==='string'&&p.shape.length<7){to(p.shape);hold=performance.now()+6500;setMood(p.mood);}})
  .on('broadcast',{event:'state'},({payload:p})=>{if(p.to===dev){const k=p.k|0;rem.s=k&1;rem.b=(k>>1)&1;rem.l=(k>>2)&1;rem.t=k?performance.now()+6000:0;}})
  .subscribe(s=>{if(s==='SUBSCRIBED'){ready=true;track();}else if(s==='CHANNEL_ERROR'||s==='TIMED_OUT'){if(pending){pending=false;meta.has=true;if(away){setAway(false);appear();}}}});
 setTimeout(()=>{if(pending){pending=false;if(!peers.some(x=>x.has)){meta.has=true;meta.ep=1;track();if(away){setAway(false);appear();}}}},5500);
};
setInterval(()=>{if(!away||!ch||!ready)return;const k=(src.s()?1:0)|(src.b()?2:0)|(src.l()?4:0),t=Date.now();if(k!==lastK||(k&&t-lastS>3000)){lastK=k;lastS=t;const h=holder();if(h)sendTo('state',{to:h.id,k});}},300);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)track();});
/* gesto: agarrar, arrastrar y soltar con envión */
const dp={x:0,y:0,vx:0,vy:0,on:false};
const stepDrag=dt=>{if(!dp.on)return;const tx=dr?dr.dx:0,ty=dr?dr.dy:0;
 dp.vx+=((tx-dp.x)*230-dp.vx*21)*dt;dp.vy+=((ty-dp.y)*230-dp.vy*21)*dt;dp.x+=dp.vx*dt;dp.y+=dp.vy*dt;
 fly.style.transform=`translate(${dp.x}px,${dp.y}px)`;
 if(!dr&&Math.abs(dp.x)+Math.abs(dp.y)+(Math.abs(dp.vx)+Math.abs(dp.vy))*.02<.6){dp.on=false;dp.x=dp.y=dp.vx=dp.vy=0;flyOff();}};
grab.addEventListener('pointerdown',e=>{if(away||flying||dr)return;e.preventDefault();try{grab.setPointerCapture(e.pointerId);}catch{}if(!dp.on)flyOn();dp.on=true;dr={x0:e.clientX,y0:e.clientY,t0:performance.now(),s:[],dx:0,dy:0};});
grab.addEventListener('pointermove',e=>{if(!dr)return;const k=peers.length?1:.3;dr.dx=(e.clientX-dr.x0)*k;dr.dy=(e.clientY-dr.y0)*k;dr.s.push([performance.now(),e.clientX,e.clientY]);if(dr.s.length>8)dr.s.shift();});
const end=e=>{if(!dr)return;const d=dr,n=performance.now();dr=null;const a=d.s.find(s=>n-s[0]<110)||d.s[d.s.length-1];let vx=0,vy=0;
 if(a&&n-a[0]>8){vx=(e.clientX-a[1])/(n-a[0]);vy=(e.clientY-a[2])/(n-a[0]);}
 const sp=Math.hypot(vx,vy),dist=Math.hypot(d.dx,d.dy);
 if(dist<8&&n-d.t0<400){boop();return;}
 if(e.type!=='pointercancel'&&(sp>.7||dist>150)){const f=sp>.3,l=(f?sp:dist)||1;
  if(peers.length&&sendOrb((f?vx:d.dx)/l,(f?vy:d.dy)/l,dp.x,dp.y))return;
  if(!peers.length&&n-nopeT>15000){nopeT=n;say(uid?'No encuentro otro dispositivo con tu Envyra ID abierto. Abrí A001 en tu celu o tu compu.':'Iniciá sesión con tu Envyra ID para mandar la bolita a otro dispositivo.');}kick(0,0,.7);}};
grab.addEventListener('pointerup',end);grab.addEventListener('pointercancel',end);
grab.addEventListener('click',()=>{if(A._perm)return;A._perm=1;try{if(typeof DeviceMotionEvent!=='undefined'&&DeviceMotionEvent.requestPermission)DeviceMotionEvent.requestPermission().catch(()=>{});if(typeof DeviceOrientationEvent!=='undefined'&&DeviceOrientationEvent.requestPermission)DeviceOrientationEvent.requestPermission().catch(()=>{});}catch{}});
ghost.addEventListener('click',pull);
if(bs)bs.addEventListener('click',()=>{const sh=document.getElementById('shade');if(sh)sh.click();setTimeout(()=>{if(away)pull();else sendOrb();},280);});

/* ── Teleport: archivos, links y texto entre dispositivos (Supabase Storage + Realtime) ── */
var sb=null,pro=false;
const LG=A.config={freeMB:5,proMB:100,freeDay:10,bucket:'teleport',keepH:24,upgrade:''};
const fmt=b=>b>=1048576?(b/1048576).toFixed(1)+' MB':Math.max(1,Math.round(b/1024))+' KB';
const dayKey=()=>'envyra_a001_tp_'+new Date().toISOString().slice(0,10);
const quota=()=>{try{return +localStorage.getItem(dayKey())||0;}catch{return 0;}};
const bump=()=>{try{localStorage.setItem(dayKey(),quota()+1);}catch{}};
const noPeer=()=>say(uid?'No encuentro otro dispositivo con tu Envyra ID abierto. Abrí A001 en tu celu o tu compu.':'Iniciá sesión con tu Envyra ID para usar Teleport.');
const flash=g=>{if(away||!on)return;to(g);hold=performance.now()+2200;};
function paintPlan(){const e=document.getElementById('tpPlan');if(!e)return;e.replaceChildren(document.createTextNode(pro?'Teleport Pro · archivos hasta '+LG.proMB+' MB':'Teleport Free · hasta '+LG.freeMB+' MB y '+LG.freeDay+' envíos por día'));
 if(!pro&&LG.upgrade){const a=document.createElement('a');a.href=LG.upgrade+(LG.upgrade.includes('?')?'&':'?')+'uid='+encodeURIComponent(uid||'');a.target='_blank';a.rel='noopener';a.textContent=' · Pasate a Pro';e.append(a);}}
const target=()=>holder()||other();
async function upFile(f){
 if(!sb||!uid)throw new Error('Iniciá sesión con tu Envyra ID para usar Teleport.');
 const max=pro?LG.proMB:LG.freeMB;
 if(f.size>max*1048576)throw new Error('«'+f.name+'» pesa '+fmt(f.size)+'. Tu plan permite hasta '+max+' MB'+(pro||!LG.upgrade?'.':'. Pasate a Pro para enviar hasta '+LG.proMB+' MB.'));
 if(!pro&&quota()>=LG.freeDay)throw new Error('Llegaste al límite de '+LG.freeDay+' envíos por día del plan Free.');
 const path=uid+'/'+Date.now()+'-'+f.name.replace(/[^\w.\-]+/g,'_').slice(-60);
 const r=await sb.storage.from(LG.bucket).upload(path,f,{contentType:f.type||'application/octet-stream'});
 if(r.error)throw new Error('No pude subir «'+f.name+'»: '+r.error.message);
 bump();return{k:'file',path,name:f.name.slice(0,80),size:f.size,type:(f.type||'').slice(0,60)};
}
async function sendFile(f){const o=target();if(!o){noPeer();return false;}
 try{say('Teleportando «'+f.name+'»…');const it=await upFile(f);sendTo('drop',Object.assign({to:o.id},it));flash('📎');say('«'+f.name+'» ya está en tu '+nm(o.kind)+'.');return true;}catch(e){say(e.message);return false;}}
function sendText(t){const o=target();if(!o){noPeer();return;}t=String(t||'').trim();if(!t)return;
 sendTo('drop',{to:o.id,k:'text',text:t.slice(0,6000)});flash('💬');say('Enviado a tu '+nm(o.kind)+'.');}
const here=()=>meta.has&&!away&&!flying&&!pending;
function absorb(list){
 let n=0;
 list.forEach(x=>{if(cargo.length>=10)return;
  if(typeof x==='string'){const t=x.trim();if(t){cargo.push({k:'text',text:t.slice(0,6000)});n++;}}
  else{const it={name:x.name,size:x.size};it.up=upFile(x);it.up.catch(e=>{const i=cargo.indexOf(it);if(i>-1)cargo.splice(i,1);paintCargo();say(e.message);});cargo.push(it);n++;}});
 if(!n)return;paintCargo();kick(0,.35,.9);flash(list.some(x=>typeof x!=='string')?'📎':'💬');
 say('La bolita absorbió '+(n>1?n+' cosas':'«'+(typeof list[0]==='string'?'el texto':list[0].name).slice(0,40)+'»')+'. Tirala hacia arriba para mandarlo.');
}
function offer(list){if(!other()){noPeer();return;}if(here())absorb(list);else list.forEach(x=>typeof x==='string'?sendText(x):sendFile(x));}
const badge=document.createElement('div');badge.className='a1cargo';badge.hidden=true;box.append(badge);
function paintCargo(){badge.replaceChildren();if(!cargo.length){badge.hidden=true;return;}
 const t=document.createElement('span'),f0=cargo[0];t.textContent=(f0.k==='text'?'💬 ':'📎 ')+(cargo.length>1?cargo.length+' cosas':String(f0.name||'texto')).slice(0,28);
 const x=document.createElement('button');x.type='button';x.setAttribute('aria-label','Soltar lo que lleva la bolita');x.textContent='×';x.onclick=()=>{cargo.splice(0);paintCargo();kick(0,-.3,.5);};
 badge.append(t,x);badge.hidden=false;}
async function signed(p,inline){
 if(!sb||!uid||typeof p.path!=='string'||!p.path.startsWith(uid+'/')||p.path.includes('..')){say('Archivo no válido.');return null;}
 const r=await sb.storage.from(LG.bucket).createSignedUrl(p.path,300,inline?undefined:{download:String(p.name||true)});
 if(r.error||!r.data){say('No pude abrir el archivo: '+(r.error?r.error.message:'error'));return null;}return r.data.signedUrl;}
async function sweep(){if(!sb||!uid)return;try{const r=await sb.storage.from(LG.bucket).list(uid,{limit:100});if(r.error||!r.data)return;
 const old=r.data.filter(f=>f.created_at&&Date.now()-new Date(f.created_at)>LG.keepH*36e5).map(f=>uid+'/'+f.name);if(old.length)await sb.storage.from(LG.bucket).remove(old);}catch{}}
const inbox=document.createElement('div');inbox.id='a1inbox';inbox.setAttribute('role','status');inbox.setAttribute('aria-live','polite');document.body.append(inbox);
function inboxAdd(p){
 const txt=String(p.text||''),kind=p.k==='file'?'file':(/^https?:\/\/\S+$/.test(txt.trim())?'link':'text');
 const card=document.createElement('div');card.className='a1card';
 const ic=document.createElement('div');ic.className='a1ic';ic.textContent=kind==='file'?'📎':kind==='link'?'🔗':'💬';
 const tx=document.createElement('div');tx.className='a1tx';const b=document.createElement('b'),s=document.createElement('small');
 const from=(peers.find(x=>x.id===p.from)||{}).kind;
 b.textContent=kind==='file'?String(p.name||'archivo'):txt.slice(0,90);s.textContent=(kind==='file'?fmt(+p.size||0)+' · ':'')+(from?'de tu '+nm(from):'Teleport');tx.append(b,s);
 const act=document.createElement('div');act.className='a1act';
 const btn=(t,fn)=>{const x=document.createElement('button');x.type='button';x.textContent=t;x.onclick=fn;act.append(x);};
 if(kind==='file'){
  btn('Guardar',async e=>{const x=e.currentTarget;x.disabled=true;const u=await signed(p);if(u){const a=document.createElement('a');a.href=u;a.download=String(p.name||'archivo');document.body.append(a);a.click();a.remove();}x.disabled=false;});
  if(/^image\/(png|jpe?g|webp|gif)$/.test(p.type||'')&&src.f)btn('Mirar con A001',async()=>{const u=await signed(p,true);if(!u)return;try{const bl=await(await fetch(u)).blob();await src.f([new File([bl],String(p.name||'imagen'),{type:p.type})]);say('Imagen adjunta al chat.');card.remove();}catch{say('No pude adjuntar la imagen.');}});
 }else{
  btn('Copiar',async()=>{try{await navigator.clipboard.writeText(txt);say('Copiado.');}catch{say('No pude copiar.');}});
  if(kind==='link')btn('Abrir',()=>{window.open(txt.trim(),'_blank','noopener');});
 }
 const x=document.createElement('button');x.type='button';x.className='a1x1';x.setAttribute('aria-label','Descartar');x.textContent='×';x.onclick=()=>card.remove();
 card.append(ic,tx,act,x);inbox.prepend(card);while(inbox.children.length>4)inbox.lastChild.remove();
 flash(kind==='file'?'📎':'💬');
}
A.msgBtn=(m,body)=>{const b=document.createElement('button');b.type='button';b.className='tpbtn';b.title='Teleport: cargar esta respuesta en la bolita';b.setAttribute('aria-label','Cargar esta respuesta en la bolita');
 b.innerHTML='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="12" rx="5.2" ry="9.2"/><ellipse cx="12" cy="12" rx="2.1" ry="5.4" opacity=".65"/><path d="M1.8 12h3.4M18.8 12h3.4" opacity=".75"/></svg>';b.onclick=()=>offer([m.content]);body.append(b);};
const fi=document.createElement('input');fi.type='file';fi.multiple=true;fi.hidden=true;document.body.append(fi);
fi.onchange=()=>{offer([...fi.files].slice(0,5));fi.value='';};
const tpb=document.getElementById('tpBtn');if(tpb)tpb.addEventListener('click',()=>{if(!other()){noPeer();return;}fi.click();});
[grab,ghost].forEach(el=>{el.addEventListener('dragover',e=>{e.preventDefault();box.classList.add('a1over');});el.addEventListener('dragleave',()=>box.classList.remove('a1over'));
 el.addEventListener('drop',e=>{e.preventDefault();box.classList.remove('a1over');const d=e.dataTransfer;if(!d)return;
  if(d.files&&d.files.length)offer([...d.files].slice(0,5));
  else{const t=d.getData('text/uri-list')||d.getData('text/plain');const l=(t||'').split(/\r?\n/).find(x=>x&&x[0]!=='#');if(l)offer([l]);}});});
paintPlan();
ok=true;requestAnimationFrame(loop);
})();
