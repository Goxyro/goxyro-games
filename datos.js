'use strict';
// Datos: copia local en IndexedDB y copia principal en un repositorio privado de GitHub.
// Cada juego lleva la fecha de su último cambio (m). Al sincronizar gana el cambio más reciente de cada juego.
const REPO='Goxyro/goxyro-games-datos',API=`https://api.github.com/repos/${REPO}`;
let J=[],BORR={},TOK='',listo=false;
const NUBE={estado:'',msg:'',cuando:0,sucio:false,v:0};
const URLS=new Map,SUBIR=new Set;
const bd=new Promise((ok,no)=>{const r=indexedDB.open('goxyro-games',1);r.onupgradeneeded=()=>{r.result.createObjectStore('kv');r.result.createObjectStore('cov')};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const op1=async(s,modo,f)=>{const t=(await bd).transaction(s,modo),q=f(t.objectStore(s));return new Promise((ok,no)=>{t.oncomplete=()=>ok(q?.result);t.onerror=t.onabort=()=>no(t.error)})};
const lee=k=>op1('kv','readonly',s=>s.get(k)),pone=(k,x)=>op1('kv','readwrite',s=>s.put(x,k));
const orden=()=>J.sort((a,b)=>a.t.localeCompare(b.t,'es',{numeric:true}));
const nuevoId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);

const limpiaJ=g=>({id:String(g.id),t:String(g.t),c:/^[\w.-]*$/.test(g.c||'')?g.c||'':'',vs:(Array.isArray(g.vs)?g.vs:[]).map(x=>({p:String(x.p),f:String(x.f),e:EST[x.e]?x.e:'P',y:String(x.y||'')})),m:+g.m||0});
const foto=()=>({v:1,juegos:J.map(limpiaJ),borrados:{...BORR},aspecto:U});
function mezcla(a,b){
  const borr={...a.borrados};for(const[k,m]of Object.entries(b.borrados||{}))borr[k]=Math.max(borr[k]||0,m);
  const js=new Map;for(const g of [...a.juegos,...b.juegos].map(limpiaJ)){const o=js.get(g.id);if(!g.vs.length)continue;if(!o||g.m>o.m||g.m==o.m&&JSON.stringify(g)>JSON.stringify(o))js.set(g.id,g)}
  const juegos=[...js.values()].filter(g=>!(borr[g.id]>=g.m)).sort((x,y)=>x.id<y.id?-1:1);
  const A=a.aspecto,B=b.aspecto;return{v:1,juegos,borrados:Object.fromEntries(Object.entries(borr).sort()),aspecto:!A?B:!B?A:(B.m||0)>(A.m||0)?B:A}}
// Texto con un juego por línea, para que el historial de GitHub se lea bien
const texto=d=>`{"v":1,\n"juegos":[\n${d.juegos.map(g=>JSON.stringify(g)).join(',\n')}\n],\n"borrados":${JSON.stringify(d.borrados)},\n"aspecto":${JSON.stringify(d.aspecto||null)}}\n`;
const usa=d=>{J=d.juegos.map(g=>structuredClone(g));orden();BORR=d.borrados;if(aspectoVale(d.aspecto))U={...DEF(),...d.aspecto}};

let tSync=0,tGuarda=Promise.resolve();
const persiste=()=>{const f=foto(),s=NUBE.sucio;return tGuarda=tGuarda.catch(()=>{}).then(()=>pone('datos',f)).then(()=>pone('sucio',s))};
function guarda(){NUBE.sucio=true;NUBE.v++;orden();persiste().catch(()=>toast('No se ha podido guardar en este dispositivo. Libera espacio.'));clearTimeout(tSync);tSync=setTimeout(sincroniza,1500);avisoNube()}
const toca=g=>{g.m=Math.max(Date.now(),(BORR[g.id]||0)+1,(g.m||0)+1);guarda()};
const quita=g=>{J=J.filter(x=>x!=g);BORR[g.id]=Math.max(Date.now(),(g.m||0)+1);guarda()};

// ---------- GitHub ----------
const b64=async b=>{const u=new Uint8Array(await b.arrayBuffer());let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)};
async function gh(ruta,o={},crudo){const c=new AbortController,t=setTimeout(()=>c.abort(),30000);
  try{const r=await fetch(API+ruta,{...o,cache:'no-store',signal:c.signal,headers:{Authorization:'Bearer '+(o.tok||TOK),Accept:crudo?'application/vnd.github.raw+json':'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'}});
    if(!r.ok)throw Object.assign(Error('GitHub '+r.status),{s:r.status});return crudo?await r.blob():await r.json()}finally{clearTimeout(t)}}
const falla=e=>e.s==401?'La clave de GitHub ya no vale. Desconecta este dispositivo y conecta una nueva.':e.s==403||e.s==404?'La clave no permite guardar en tu repositorio. Necesita el permiso Contents: Read and write.':e.s?`GitHub no responde bien (${e.s}). Se reintentará.`:'Sin conexión. Los cambios se subirán al volver.';
let enCurso=null;
const sincroniza=()=>enCurso||(enCurso=hazSync().finally(()=>{enCurso=null;if(NUBE.sucio&&NUBE.estado=='ok')tSync=setTimeout(sincroniza,1500)}));
async function hazSync(){if(!TOK||!listo)return;clearTimeout(tSync);NUBE.estado='va';avisoNube();
  try{for(let vez=0;;vez++){
      let rem={v:1,juegos:[],borrados:{},aspecto:null},sha;
      try{const r=await gh('/contents/datos.json');sha=r.sha;const bin=r.content?atob(r.content.replace(/\s/g,'')):await(await gh('/contents/datos.json',{},1)).text();
        rem=JSON.parse(r.content?new TextDecoder().decode(Uint8Array.from(bin,c=>c.charCodeAt())):bin)}
      catch(e){if(e.s!=404)throw e;await gh('')} // sin archivo aún: solo es válido si el repositorio sí se ve
      for(const n of [...SUBIR]){const b=await op1('cov','readonly',s=>s.get(n));
        if(b)try{await gh('/contents/caratulas/'+n,{method:'PUT',body:JSON.stringify({message:'Carátula',content:await b64(b)})})}catch(e){if(e.s!=422)throw e} // 422: ya estaba
        SUBIR.delete(n);await pone('subir',[...SUBIR])}
      const v=NUBE.v,m=mezcla(foto(),rem),t=texto(m);
      if(t!=texto(mezcla(rem,{juegos:[],borrados:{}}))||!sha){
        try{await gh('/contents/datos.json',{method:'PUT',body:JSON.stringify({message:'Actualizar juegos',sha,content:await b64(new Blob([t]))})})}
        catch(e){if((e.s==409||e.s==422)&&vez<4){await new Promise(r=>setTimeout(r,400*(vez+1)));continue}throw e}}
      const antes=texto(mezcla(foto(),{juegos:[],borrados:{}})),fin=mezcla(foto(),m),cambia=texto(fin)!=antes;
      NUBE.sucio=NUBE.v!=v;NUBE.estado='ok';NUBE.msg='';NUBE.cuando=Date.now();
      if(cambia){usa(fin);aspecto(1)}await persiste();if(cambia)refresca();break}
    avisoNube();bajaCaratulas()
  }catch(e){NUBE.estado='mal';NUBE.msg=falla(e);avisoNube();if(!e.s||e.s>=500||e.s==429){clearTimeout(tSync);tSync=setTimeout(sincroniza,60000)}}}
let bajando=false;
async function bajaCaratulas(){if(bajando||!TOK)return;bajando=true;
  try{const f=[...new Set(J.map(g=>g.c))].filter(n=>n&&!URLS.has(n)&&!n.includes(':'));let hechas=0;
    await Promise.all(Array.from({length:6},async()=>{for(let n;n=f.pop();)try{const r=await gh('/contents/caratulas/'+encodeURIComponent(n),{},1),b=r.slice(0,r.size,'image/'+(n.endsWith('png')?'png':n.endsWith('webp')?'webp':'jpeg'));await op1('cov','readwrite',s=>s.put(b,n));URLS.set(n,URL.createObjectURL(b));if(++hechas%24==0)refresca()}catch{}}));
    if(hechas)refresca()}finally{bajando=false}}

// ---------- Carátulas ----------
const nativo=typeof Android=='object'?u=>new Promise((ok,no)=>{const k=nuevoId();(window.resp??={})[k]=s=>{delete window.resp[k];s?ok(Uint8Array.from(atob(s),c=>c.charCodeAt())):no(Error('red'))};Android.pide(k,u)}):null;
async function fijaCaratula(c){ // de una dirección o una foto a un archivo propio; devuelve su nombre
  if(!c||!c.includes(':'))return c;let b;
  if(/^https:\/\/[\w.]*steamstatic\.com\//.test(c))b=new Blob([await nativo(c)]);else{const r=await fetch(c,{referrerPolicy:'no-referrer'});if(!r.ok)throw Error('red');b=await r.blob()}
  const im=await createImageBitmap(b),k=Math.min(1,400/im.width),cv=document.createElement('canvas');cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);x.drawImage(im,0,0,cv.width,cv.height);
  b=await new Promise(r=>cv.toBlob(r,'image/jpeg',.87));const h=[...new Uint8Array(await crypto.subtle.digest('SHA-1',await b.arrayBuffer()))].slice(0,8).map(n=>n.toString(16).padStart(2,'0')).join(''),n=h+'.jpg';
  await op1('cov','readwrite',s=>s.put(b,n));SUBIR.add(n);await pone('subir',[...SUBIR]);URLS.set(n,URL.createObjectURL(b));return n}
const srcDe=c=>!c?'':c.includes(':')?c:URLS.get(c)||'';

async function arranca(){
  try{const d=await lee('datos');if(d)usa(d);TOK=await lee('clave')||'';NUBE.sucio=!!await lee('sucio');for(const n of await lee('subir')||[])SUBIR.add(n);
    const t=(await bd).transaction('cov'),s=t.objectStore('cov'),[ks,bs]=await Promise.all([s.getAllKeys(),s.getAll()].map(q=>new Promise((ok,no)=>{q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)})));ks.forEach((k,i)=>URLS.set(k,URL.createObjectURL(bs[i])))}
  catch(e){NUBE.estado='mal';NUBE.msg='Este navegador no deja guardar datos. Sal del modo privado y vuelve a entrar.'}
  listo=true;aspecto(1);route();sincroniza()}
async function conecta(k){k=k.trim();if(!k)throw Error('Pega la clave de GitHub.');
  try{await gh('',{tok:k})}catch(e){throw Error(e.s==401?'GitHub no reconoce esa clave. Cópiala entera, desde «github_pat_».':e.s==404||e.s==403?'La clave es válida, pero no da acceso a «goxyro-games-datos». Elige ese repositorio al crearla.':'No hay conexión con GitHub. Inténtalo de nuevo.')}
  TOK=k;await pone('clave',k);location.hash='#/';route();await sincroniza()}
async function desconecta(){TOK='';J=[];BORR={};U=DEF();SUBIR.clear();URLS.forEach(u=>URL.revokeObjectURL(u));URLS.clear();NUBE.sucio=false;NUBE.estado='';await op1('kv','readwrite',s=>s.clear());await op1('cov','readwrite',s=>s.clear());aspecto(1);location.hash='#/';route()}
addEventListener('online',()=>sincroniza());document.addEventListener('visibilitychange',()=>{if(listo&&(!document.hidden||NUBE.sucio))sincroniza()});
