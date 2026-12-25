'use strict';
const PLAT={PS5:['#f3f4f6','#1a2fd0'],PS4:['#3f82f0','#08152e'],Switch:['#ee4034','#1d0403'],PC:['#c3dbe1','#17505f'],PSP:['#a593e0','#120a2b'],'PS Vita':['#5cc7c0','#06211f'],'Xbox Series S':['#6cc24a','#0b2204'],'Móvil':['#e0a3c8','#33081f']};
const FORM=['Físico','Digital','Steam','Epic','Battle.net','EA','Game Pass','Pirata'];
const EST={P:['Pendiente','Pendientes'],E:['En curso','En curso'],C:['Completado','Completados']};
const SVG={C:'<circle cx="7" cy="7" r="7" style="fill:var(--ok)"/><path d="M3.8 7.2 6 9.4l4.2-4.6" fill="none" style="stroke:var(--bg)" stroke-width="1.8"/>',E:'<circle cx="7" cy="7" r="6" fill="none" style="stroke:var(--run)" stroke-width="2"/><path d="M7 1a6 6 0 0 1 0 12z" style="fill:var(--run)"/>',P:'<circle cx="7" cy="7" r="6" fill="none" style="stroke:var(--mut)" stroke-width="2"/>'};
const v=(p,f,e,y='')=>({p,f,e,y});
const $=(s,r=document)=>r.querySelector(s),app=$('#app'),dlg=$('#dlg');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
// Personalización. En la app final viaja con los datos; aquí se guarda en este navegador.
const SALA={petroleo:['Petróleo','#16262e','#203540','#2b4450','#6f8d98','#3a5661','#b3c5c8','#f2c14e'],ciruela:['Ciruela','#2a1a33','#382443','#493156','#a487b3','#5d4070','#d3c0dc','#ff9db0'],bosque:['Bosque','#1a2a1f','#25392b','#324a39','#7f9e87','#46654f','#bacdbf','#ffb86b'],nogal:['Nogal','#2b1f1a','#3a2a23','#4b372e','#a89081','#6b4d3c','#d6c6bc','#8fd0c4'],granate:['Granate','#2c171c','#3b2127','#4e2e35','#ad8089','#70424c','#dcbfc5','#f0b35a'],noche:['Noche','#000000','#161a20','#262c36','#7b8694','#38414e','#b4bcc7','#7db7ff'],
  // nombre, fondo, panel, panel activo, borde, separador, texto suave, acento, texto (solo en salas claras)
  cielo:['Cielo','#cfeefb','#f2fbff','#d5effa','#3f7f9f','#8cc9e4','#2c5266','#07599c','#0b2a3b'],pradera:['Pradera','#e3f7cf','#f8fff0','#ddf3c6','#4f7f35','#a5d67c','#34522a','#256a0e','#16300c'],aurora:['Aurora','#06283d','#0d3a52','#155070','#6fa9c4','#1f6d8f','#b5d9e6','#5fe0c0'],
  autopista:['Autopista','#150726','#26103f','#3a1a5c','#a277d6','#5b2b86','#d3bdf0','#ffe14d'],recreativa:['Recreativa','#060b1f','#0f1a3a','#1a2a57','#6f8fd8','#2a417f','#b9c9ee','#ff7ac6'],
  cromo:['Cromo','#d9dde3','#f3f5f8','#e2e6ec','#6b7480','#a9b1bc','#454d58','#005a9e','#14181f'],atomico:['Morado atómico','#2e1d4f','#3e2a68','#523a85','#a993d6','#6a4fa6','#d5c8f0','#7df0e0'],chicle:['Chicle','#ffd6ea','#fff1f8','#ffe0ef','#a34a78','#f29ac4','#6f3352','#b01262','#3a0d26'],
  amarillo:['Amarillo','#ffd93b','#ffffff','#fff0a8','#000000','#000000','#3d3510','#e0234e','#000000'],menta:['Menta','#8ce8c5','#ffffff','#d0f7e8','#000000','#000000','#153d2f','#5b3df0','#000000'],tinta:['Tinta','#23203a','#332e54','#463f70','#f4f0ff','#f4f0ff','#cfc8ee','#ffcf33'],
  negro:['Negro','#000000','#1d1d1d','#2f2f2f','#8a8a8a','#3a3a3a','#c4c4c4','#00b7b5'],blanco:['Blanco','#ffffff','#f0f0f0','#e0e0e0','#6e6e6e','#bdbdbd','#4d4d4d','#0063b1','#111111'],
  cartucho:['Cartucho','#1b1b3a','#29295a','#3a3a7a','#8f8fd8','#5c5cb8','#c6c6f0','#ff8a7a'],portatil:['Portátil','#c4cfa1','#d3dcb4','#b3bf8c','#4d5a2e','#6b7a3f','#333f1c','#285228','#14240c'],
  melocoton:['Melocotón','#ffe3d3','#fff4ec','#ffd5bf','#a2654a','#f0aa8a','#6a3f2f','#b03c1c','#3b1f14'],lavanda:['Lavanda','#dcd6ff','#f3f0ff','#cdc4ff','#6a5cb0','#a99cf0','#453b7a','#5a30d0','#201846'],arandano:['Arándano','#232544','#33365f','#454980','#8f94cf','#5a5fa5','#c5c8ec','#ffb3c7'],
  galeria:['Galería','#ffd1f0','#fff0fb','#ffe0f5','#8a4f9e','#e79bd8','#5e3a70','#8a2fc0','#2e1440'],medianoche:['Medianoche','#241a4d','#33266b','#46358a','#a596e0','#6a55b8','#d3c9f5','#7ef2e6'],
  legendaria:['Legendaria','#14161f','#20232f','#2f3344','#8b91a8','#454b60','#c3c8d8','#a9f0ff'],perla:['Perla','#eef0f7','#ffffff','#e3e6f2','#6a708c','#bcc2d8','#474c63','#5a3fc0','#171a2b']};
// id: nombre, descripción, salas, material inicial
const ESTILO={gg:['Estantería','Cajas de juego en su balda',['petroleo','ciruela','bosque','nogal','granate','noche'],'lisa'],aero:['Frutiger Aero','Cristal, cielo y burbujas',['cielo','pradera','aurora'],'cristal'],synth:['Synthwave','Neón y recreativas de los 80',['autopista','recreativa'],'lisa'],y2k:['Y2K','Cromo y plástico translúcido',['cromo','atomico','chicle'],'cristal'],bits:['8 bits','Píxeles y pantalla verde',['cartucho','portatil'],'lisa'],comic:['Cómic','Tinta gruesa y color plano',['amarillo','menta','tinta'],'lisa'],metro:['Mosaico','Azulejos planos y letra fina',['negro','blanco'],'lisa'],clay:['Plastilina','Blandito y redondeado',['melocoton','lavanda','arandano'],'madera'],vapor:['Vaporwave','Ventanas de los 90 y atardecer pastel',['galeria','medianoche'],'lisa'],holo:['Holográfico','Brilla como un cromo raro',['legendaria','perla'],'cristal']};
const BALDA={lisa:['Lisa'],madera:['Madera'],cristal:['Cristal']};
const TAM={p:['Pequeñas','112px'],m:['Medianas','148px'],g:['Grandes','196px']};
const DEF=()=>({estilo:'gg',por:{},sala:'petroleo',acc:'',balda:'lisa',tam:'m',gris:'si',col:{},baldas:[{t:'',e:'E',p:'',f:'',y:'',on:1},{t:'',e:'C',p:'',f:'',y:'last',on:1},{t:'',e:'P',p:'',f:'',y:'',on:1}]});
let U=DEF();
const aspectoVale=s=>!!(s&&ESTILO[s.estilo]?.[2].includes(s.sala)&&BALDA[s.balda]&&TAM[s.tam]&&Array.isArray(s.baldas)&&s.col&&s.por);
let Uant='';const sinM=u=>JSON.stringify({...u,m:0});
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const lum=h=>{const [r,g,b]=rgb(h).map(c=>(c/=255)<=.04045?c/12.92:((c+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b};
const con=(a,b)=>{const [x,y]=[lum(a),lum(b)].sort((m,n)=>n-m);return (x+.05)/(y+.05)};
const ink=h=>con(h,'#0b1114')>=con(h,'#ffffff')?'#0b1114':'#ffffff';
const claro=(h,bg,min)=>{const sube=lum(bg)<.2;for(let i=0;i<60&&con(h,bg)<min;i++)h='#'+rgb(h).map(c=>Math.max(0,Math.min(255,Math.round(sube?c+(255-c)*.12+1:c*.88-1))).toString(16).padStart(2,'0')).join('');return h}; // aclara u oscurece hasta que se distinga del fondo
function aspecto(carga){const s=SALA[U.sala],r=document.documentElement,a=claro(U.acc||s[7],s[3],3);
  Object.entries({bg:s[1],card:s[2],raise:s[3],line:s[4],shelf:s[5],mut:s[6],acc:a,on:ink(a),fg:s[8]||'#edf3f2',ok:s[8]?'#0b6b2f':'#7be098',run:s[8]?'#7a4a00':'#ffd166',bad:s[8]?'#a01818':'#ff9d8f',hs:TAM[U.tam][1]}).forEach(([k,x])=>r.style.setProperty('--'+k,x));
  r.className=`t-${U.estilo} s-${U.sala} b-${U.balda} ${U.gris=='si'?'gris':''}`;r.style.colorScheme=s[8]?'light':'dark';$('meta[name=theme-color]').content=s[1];if(typeof Android=='object')Android.color(s[1],!!s[8]);
  if(carga)Uant=sinM(U);else if(sinM(U)!=Uant){Uant=sinM(U);U.m=Math.max(Date.now(),(U.m||0)+1);guarda()}}
const pcol=p=>U.col[p]?[U.col[p],ink(U.col[p])]:PLAT[p]||['#dfe6e6','#1b2b31'];
const col=p=>{const c=pcol(p);return `style="--c:${c[0]};--t:${c[1]}"`};
const ultimo=()=>J.flatMap(g=>g.vs).filter(x=>x.e=='C').map(x=>x.y).sort((a,b)=>yr(b)-yr(a))[0]||'';
const bf=b=>({...b,y:b.y=='last'?ultimo():b.y});
const auto=b=>{const f=bf(b);return (f.e?EST[f.e][1]:'Juegos')+(f.p?` en ${f.p}`:'')+(f.f?`, ${f.f}`:'')+(f.y?f.p||f.f?`, ${f.y}`:` en ${f.y}`:'')};
const bt=b=>b.t||auto(b);
const enB=(g,b)=>{const f=bf(b);return g.vs.some(x=>['e','p','f','y'].every(k=>!f[k]||x[k]==f[k]))};
const st=e=>`<svg class="st" viewBox="0 0 14 14" aria-hidden="true">${SVG[e]}</svg>`;
const ANTES='2020 o antes',yr=y=>(parseInt(y)||0)-(/antes/.test(y)?.5:0),now=()=>String(new Date().getFullYear());
const F={q:'',e:'',p:'',f:'',y:''};
const hit=x=>(!F.e||x.e==F.e)&&(!F.p||x.p==F.p)&&(!F.f||x.f==F.f)&&(!F.y||x.y==F.y);
const uniq=k=>[...new Set(J.flatMap(g=>g.vs.map(x=>x[k])))].filter(Boolean);
const count=e=>J.reduce((n,g)=>n+g.vs.filter(x=>x.e==e).length,0);
const cov=g=>{const u=srcDe(g.c);return u?`<img src="${esc(u)}" alt="" loading="lazy" referrerpolicy="no-referrer">`:`<span class="nocov" aria-hidden="true">${esc(g.t||'Sin carátula')}</span>`};
const desc=g=>`${g.t}. ${g.vs.map(x=>`${x.p}, ${EST[x.e][0]}`).join('; ')}`;
const box=(g,link)=>{const a=link?'a':'div';return `<${a} class="box ${g.vs.every(x=>x.e=='P')?'pend':''}" ${link?`href="#/juego/${g.id}" aria-label="${esc(desc(g))}"`:''}>${g.vs.map(x=>`<span class="sp" ${col(x.p)}><i>${esc(x.p)}</i></span>`).join('')}${cov(g)}</${a}>`};
const back='<button class="btn txt sq" data-a="back" aria-label="Volver"><svg class="ic" aria-hidden="true" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>';
const row=g=>`<li><a class="li" href="#/juego/${g.id}">${srcDe(g.c)?cov(g):'<span class="nocov"></span>'}<div><strong>${esc(g.t)}</strong><div class="vs">${g.vs.map(x=>`<span><b class="pl" ${col(x.p)}>${esc(x.p)}</b>${st(x.e)}${x.e=='C'?esc(x.y||'Completado'):EST[x.e][0]}</span>`).join('')}</div></div></a></li>`;
const seg=(e,i)=>`<div class="seg" role="group" aria-label="Estado">${Object.keys(EST).map(k=>`<button type="button" data-a="est" data-i="${i}" data-e="${k}" aria-pressed="${k==e}">${st(k)}${EST[k][0]}</button>`).join('')}</div>`;

function results(){
  const act=F.q||F.e||F.p||F.f||F.y;
  if(!act){
    return U.baldas.map((b,i)=>{const gs=b.on?J.filter(g=>enB(g,b)):[],t=esc(bt(b));return gs.length?`<section><div class="sh"><h2>${t}</h2><button class="btn txt" data-a="ver" data-i="${i}">Ver todos<span class="sr">: ${t}</span></button></div><div class="shelf">${gs.map(g=>box(g,1)).join('')}</div></section>`:''}).join('')||'<div class="empty"><p>'+(J.length?'No hay baldas con juegos a la vista.':NUBE.estado=='va'?'Trayendo tus juegos de GitHub…':'Todavía no hay juegos.')+'</p>'+(J.length?'<a class="btn" href="#/personalizar">Elegir baldas</a>':'<a class="btn" href="#/nuevo">Añadir juego</a>')+'</div>';
  }
  const best=g=>Math.max(...g.vs.filter(hit).map(x=>yr(x.y)));
  const gs=J.filter(g=>norm(g.t).includes(norm(F.q))&&g.vs.some(hit)).sort((a,b)=>(F.e=='C'?best(b)-best(a):0)||a.t.localeCompare(b.t,'es'));
  const act2=['e','p','f','y'].filter(k=>F[k]),nom=k=>k=='e'?EST[F.e][1]:F[k];
  return `<div class="sh"><h2 role="status">${gs.length} ${gs.length==1?'juego':'juegos'}<span class="sr">${act2.map(k=>', '+esc(nom(k))).join('')}</span></h2><button class="btn txt" data-a="clear">Quitar todo</button></div>${act2.length?`<div class="chips act" role="group" aria-label="Filtros activos">${act2.map(k=>`<button data-a="sinf" data-k="${k}" aria-label="Quitar filtro ${esc(nom(k))}">${esc(nom(k))}<svg aria-hidden="true" viewBox="0 0 12 12"><path d="m2 2 8 8M10 2l-8 8"/></svg></button>`).join('')}</div>`:''}${gs.length&&!F.q&&!U.baldas.some(b=>['e','p','f','y'].every(k=>bf(b)[k]==F[k]))?'<button class="btn" style="margin-bottom:8px" data-a="nbalda">Guardar como balda</button>':''}`+(gs.length?`<ul class="list">${gs.map(row).join('')}</ul>`:`<div class="empty"><p>${F.q&&act2.length&&J.some(g=>norm(g.t).includes(norm(F.q)))?`«${esc(F.q)}» está en tu biblioteca, pero no con estos filtros.</p><button class="btn" data-a="soloq">Quitar solo los filtros</button>`:F.q?`No tienes ningún juego que se llame «${esc(F.q)}».</p><a class="btn" href="#/nuevo">Añadir juego</a>`:'Ningún juego coincide con estos filtros.</p><button class="btn" data-a="clear">Quitar filtros</button>'}</div>`);
}
const tots=()=>Object.keys(EST).map(k=>`<button class="tot" data-a="tot" data-e="${k}" aria-pressed="${F.e==k}"><b>${count(k)}</b><span>${st(k)}${EST[k][1]}</span></button>`).join('');
const hace=t=>{const m=Math.round((Date.now()-t)/6e4);return m<1?'ahora mismo':m<60?`hace ${m} min`:new Date(t).toLocaleString('es',{dateStyle:'medium',timeStyle:'short'})};
function avisoNube(){const a=$('#nube'),b=$('#nubep');if(a){a.hidden=NUBE.estado!='mal';a.textContent=NUBE.estado=='mal'?NUBE.msg:''}if(b)b.textContent=NUBE.estado=='va'?'Sincronizando…':NUBE.estado=='mal'?NUBE.msg:NUBE.sucio?'Hay cambios por subir.':NUBE.cuando?`Todo guardado en GitHub, ${hace(NUBE.cuando)}.`:''}
// Vuelve a pintar tras recibir datos, sin molestar si se está escribiendo
function refresca(){const h=location.hash.split('/')[1];if($('form')||dlg.open||h=='personalizar')return;const y=scrollY,f=document.activeElement,q=f?.id=='q'?[f.selectionStart,f.selectionEnd]:0,sx=[...document.querySelectorAll('.shelf')].map(e=>e.scrollLeft);
  if(h=='juego'){const g=J.find(g=>g.id==location.hash.split('/')[2]);g?game(g):lib()}else if(h=='resumen')sum();else lib();
  document.querySelectorAll('.shelf').forEach((e,i)=>e.scrollLeft=sx[i]||0);scrollTo(0,y);if(q){$('#q').focus({preventScroll:true});$('#q').setSelectionRange(...q)}}
const URLCLAVE='https://github.com/settings/personal-access-tokens/new?name=Goxyro+Games&description=Guardar+mis+juegos&expires_in=none&contents=write';
function entrada(err=''){document.body.classList.add('fuera');const k=$('#clave')?.value||'';app.innerHTML=`<div class="narrow"><h1 class="logo" style="margin:24px auto 28px">${LOGO(U.estilo)}<span class="sr">Goxyro Games</span></h1><h2>Conecta tu biblioteca</h2><p style="margin:8px 0 16px">Tus juegos están en tu repositorio privado de GitHub. Hace falta una clave, solo una vez en cada dispositivo.</p>
  <ol class="pasos"><li><a href="${URLCLAVE}" target="_blank" rel="noopener noreferrer">Abre GitHub para crear la clave</a>.</li><li>En «Repository access» elige «Only select repositories» y marca <b>goxyro-games-datos</b>.</li><li>En «Permissions», comprueba que <b>Contents</b> esté en «Read and write».</li><li>Crea la clave, cópiala y pégala aquí.</li></ol>
  <form id="fcon" novalidate><label class="f"><span>Clave de GitHub</span><input id="clave" type="password" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="github_pat_…" value="${esc(k)}" ${err?'aria-invalid="true" aria-describedby="ec"':''}></label><div class="err" id="ec" role="alert" style="margin:-10px 0 16px" ${err?'':'hidden'}>${esc(err)}</div><button class="btn pri" style="width:100%">Conectar</button></form></div>`}
async function enviaClave(f){const b=$('.pri',f);if(b.disabled)return;b.disabled=true;b.textContent='Conectando…';try{await conecta($('#clave').value)}catch(e){entrada(e.message);$('#clave').focus()}}
// Botón Atrás de Android: true si ya se ha atendido aquí
function atras(){if(dlg.open){dlg.close();return true}if(B.l.length){cierra();return true}const h=location.hash;if(!h||h=='#/'){if(F.q||F.e||F.p||F.f||F.y){A.clear();return true}return false}return 'volver'}
function lib(){const n=[F.e,F.p,F.f,F.y].filter(Boolean).length;
  app.innerHTML=`<div class="bar"><h1 class="logo">${LOGO(U.estilo)}<span class="sr">Goxyro Games, tu biblioteca</span></h1><a class="btn per" href="#/personalizar" aria-label="Personalizar" title="Personalizar"><svg class="ic" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18c1.500 0 2-1 2-2 0-1.700-1-1.500-1-2.800 0-1 .8-1.700 2-1.700h2.500A3.500 3.500 0 0 0 21 11c0-4.500-4-8-9-8zM7.500 11.500h.01M10 7.500h.01M15 7.500h.01"/></svg><span aria-hidden="true">Personalizar</span></a></div><p id="nube" role="status" hidden></p><div class="find"><label><span class="sr">Buscar juego</span><svg class="ic" aria-hidden="true" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4 4"/></svg><input id="q" type="search" placeholder="Buscar juego" value="${esc(F.q)}"></label><button class="btn" data-a="filt">Filtros${n?` (${n})`:''}</button></div><div class="tots">${tots()}</div><div id="res">${results()}</div>`;avisoNube()}
function game(g){app.innerHTML=`<div class="narrow"><div class="bar">${back}<span style="flex:1"></span><a class="btn" href="#/editar/${g.id}">Editar</a></div><div class="hero">${box(g)}<h1>${esc(g.t)}</h1></div>${g.vs.map((x,i)=>`<div class="ver" ${col(x.p)}><p><span><strong>${esc(x.p)}</strong><br><small>${esc(x.f)}</small></span>${x.e=='C'?`<strong>${esc(x.y)}</strong>`:''}</p>${seg(x.e,i)}</div>`).join('')}<a class="btn" style="width:100%" href="#/editar/${g.id}/version">Añadir versión</a></div>`}
function sum(){const m={};J.forEach(g=>g.vs.forEach(x=>{if(x.e=='C')m[x.y]=(m[x.y]||0)+1}));const mx=Math.max(1,...Object.values(m));
  app.innerHTML=`<div class="narrow"><div class="bar"><h1>Resumen</h1><button class="btn" data-a="csv">Exportar CSV</button></div><div class="tots">${tots()}</div><h2>Completados por año</h2>${Object.entries(m).sort((a,b)=>yr(b[0])-yr(a[0])).map(([y,n])=>`<a class="y" href="#/" data-a="anyo" data-y="${esc(y)}"><span>${esc(y)}</span><span aria-hidden="true"><i style="width:${n/mx*100}%"></i></span><b>${n}</b></a>`).join('')}</div>`}

const op=(k,o,cls)=>`<div class="seg" style="grid-template-columns:repeat(${o.length},1fr)" role="group">${o.map(([v,t])=>`<button data-a="set" data-k="${k}" data-v="${v}" aria-pressed="${U[k]==v}">${t}</button>`).join('')}</div>`;
const muestra=()=>{const gs=[...J].sort((a,b)=>b.vs.length-a.vs.length||new Set(b.vs.map(x=>x.p)).size-new Set(a.vs.map(x=>x.p)).size),v=[],p=new Set;gs.forEach(g=>{if(g.vs.some(x=>!p.has(x.p))){v.push(g);g.vs.forEach(x=>p.add(x.p))}});const s=J.find(g=>g.c&&g.vs.every(x=>x.e=='P'));if(s&&!v.includes(s))v.splice(1,0,s);return v.map(g=>box(g)).join('')};
function pers(){const s=SALA[U.sala];
  app.innerHTML=`<div class="narrow"><div class="bar">${back}<h1>Personalizar</h1></div><div class="prev" role="img" aria-label="Vista previa de tu estantería"><div class="shelf">${muestra()}</div></div>
  <section class="pz"><h2>Estilo</h2><p>Cambia toda la app: letra, formas y fondo. Cada estilo recuerda su sala, su material y su color.</p><div class="ests">${Object.entries(ESTILO).map(([k,x])=>{const q=k==U.estilo?U.sala:U.por[k]?.sala||x[2][0],z=SALA[q];return `<button class="est t-${k} s-${q}" data-a="estilo" data-v="${k}" aria-pressed="${U.estilo==k}" style="--bg:${z[1]};--card:${z[2]};--line:${z[4]};--shelf:${z[5]};--acc:${z[7]};--fg:${z[8]||'#edf3f2'};--mut:${z[6]}"><span class="esc">${LOGO(k)}</span><span class="etx"><strong>${x[0]}</strong><small>${x[1]}</small></span></button>`}).join('')}</div></section>
  <section class="pz"><h2>Sala</h2><p>Los colores de este estilo.</p><div class="rooms">${ESTILO[U.estilo][2].map(k=>[k,SALA[k]]).map(([k,x])=>`<button data-a="set" data-k="sala" data-v="${k}" aria-pressed="${U.sala==k}" style="--rb:${x[1]};--rf:${x[8]||"#edf3f2"};--rs:${x[5]};--rl:${x[6]};--ra:${x[7]}"><span class="mini"><i></i><i></i><i></i></span><span>${x[0]}</span></button>`).join('')}</div>
  <h3>Color de los botones</h3><div class="rowp" style="border:0;padding:0"><input type="color" id="acc" aria-label="Color de los botones" value="${U.acc||s[7]}"><span class="nm"></span>${U.acc?'<button class="btn" data-a="set" data-k="acc" data-v="">Usar el de la sala</button>':''}</div></section>
  <section class="pz"><h2>Estantería</h2><h3>Material</h3><div class="mats">${Object.entries(BALDA).map(([k,x])=>`<button data-a="set" data-k="balda" data-v="${k}" aria-pressed="${U.balda==k}">${x[0]}<i class="b-${k}"></i></button>`).join('')}</div>
  <h3>Tamaño de las cajas</h3>${op('tam',Object.entries(TAM).map(([k,x])=>[k,x[0]]))}<h3>Carátulas de los pendientes</h3>${op('gris',[['si','En gris'],['no','A color']])}</section>
  <section class="pz"><h2>Baldas de inicio</h2><p>Cámbiales el nombre, el orden o escóndelas. Para crear otra, filtra tu biblioteca y toca «Guardar como balda».</p>${U.baldas.map((b,i)=>{const t=esc(bt(b));return `<div class="bal ${b.on?'':'off'}"><input data-b="${i}" aria-label="Nombre de la balda ${i+1}" value="${esc(b.t)}" placeholder="${esc(auto(b))}"><div><button class="btn" data-a="mv" data-i="${i}" data-d="-1" ${i?'':'disabled'}>Subir<span class="sr"> ${t}</span></button><button class="btn" data-a="mv" data-i="${i}" data-d="1" ${i<U.baldas.length-1?'':'disabled'}>Bajar<span class="sr"> ${t}</span></button><button class="btn" data-a="ojo" data-i="${i}">${b.on?'Esconder':'Mostrar'}<span class="sr"> ${t}</span></button><button class="btn bad txt" data-a="qb" data-i="${i}">Quitar<span class="sr"> ${t}</span></button></div></div>`}).join('')}</section>
  <section class="pz"><h2>Colores de plataforma</h2><p>El lomo de cada caja. El color del texto se ajusta solo para que se lea.</p>${[...new Set([...uniq('p'),...Object.keys(PLAT)])].map(p=>`<div class="rowp"><input type="color" data-p="${esc(p)}" aria-label="Color de ${esc(p)}" value="${pcol(p)[0]}"><b class="pl" ${col(p)}>${esc(p)}</b><span class="nm"></span>${U.col[p]?`<button class="btn" data-a="pcr" data-v="${esc(p)}">Color original</button>`:''}</div>`).join('')}</section>
  <section class="pz"><h2>Copia en GitHub</h2><p id="nubep" role="status"></p><div class="acts" style="margin-top:0">${TOK?'<button class="btn" data-a="sinc">Sincronizar ahora</button><button class="btn bad" data-a="desc">Desconectar</button>':''}</div></section>
  <button class="btn bad" style="margin-top:20px" data-a="reset">Restablecer el aspecto</button></div>`;avisoNube()}
const repers=q=>{const y=scrollY,x=$('.prev .shelf')?.scrollLeft;aspecto();pers();scrollTo(0,y);$('.prev .shelf').scrollLeft=x;(q&&[...app.querySelectorAll(q)].find(b=>!b.disabled)||app).focus({preventScroll:true})};
// Buscador de juegos: Wikipedia (título, año, carátula) y Wikidata (plataformas). Sin claves.
const WP={Q63184502:'PS5',Q5014725:'PS4',Q10683:'PS3',Q10680:'PS2',Q10677:'PS1',Q170325:'PSP',Q188808:'PS Vita',Q122761124:'Switch 2',Q19610114:'Switch',Q1406:'PC',Q16338:'PC',Q388:'PC',Q14116:'PC',Q98973368:'Xbox Series S',Q64513817:'Xbox Series S',Q13361286:'Xbox One',Q48263:'Xbox 360',Q94:'Móvil',Q48493:'Móvil'};
const B={l:[],i:-1,q:'',n:0,t:0,m:'',ab:null,hasta:0,cache:new Map};
const wiki=async(h,p,signal)=>{const r=await fetch(`https://${h}/w/api.php?`+new URLSearchParams({format:'json',formatversion:2,origin:'*',...p}),{signal,referrerPolicy:'no-referrer'});
  if(r.status==429||r.status==503){B.hasta=Date.now()+1000*Math.min(60,+r.headers.get('retry-after')||15);throw Error('espera')}if(!r.ok)throw Error('red');const d=await r.json();if(d.error)throw Error('red');return d};
const limpio=t=>t.replace(/ \((video ?game|videojuego|\d{4} video game|videojuego de \d{4})\)$/i,'');
async function buscar(q,signal){const k=norm(q);if(B.cache.has(k))return B.cache.get(k);
  const d=await wiki('en.wikipedia.org',{action:'query',generator:'prefixsearch',gpssearch:q,gpsprofile:'fuzzy',gpslimit:10,redirects:1,prop:'description|pageimages|pageprops|langlinks',piprop:'thumbnail',pithumbsize:330,pilimit:10,pilicense:'any',ppprop:'wikibase_item',lllang:'es',lllimit:20},signal);
  const l=(d.query?.pages||[]).filter(p=>/\b(video ?game|visual novel)\b/i.test(p.description||'')&&!/\b(series|franchise|soundtrack|characters?|developer|company|publisher|consoles?|genre|film|magazine|awards?|designer|expansion)\b/i.test(p.description)).sort((a,b)=>a.index-b.index).slice(0,6)
    .map(p=>{const u=p.thumbnail?.source||'';return{en:limpio(p.title),t:limpio(p.langlinks?.[0]?.title||p.title),y:(p.description.match(/\b(19|20)\d\d\b/)||[''])[0],c:u.startsWith('https://upload.wikimedia.org/')?u:'',w:p.pageprops?.wikibase_item||''}});
  if(nativo&&l.length<4)try{const s=JSON.parse(new TextDecoder().decode(await nativo('https://store.steampowered.com/api/storesearch/?'+new URLSearchParams({term:q,l:'spanish',cc:'ES'}))));
    const js=(s.items||[]).filter(x=>x.type=='app'&&!/\b(soundtrack|demo|dlc|artbook|pack|ost|playtest)\b/i.test(x.name)).slice(0,6-l.length).map(x=>({id:+x.id,t:x.name.replace(/[™®©]/g,'').trim()})).filter(x=>!l.some(o=>norm(o.t)==norm(x.t)||norm(o.en)==norm(x.t)));
    if(js.length){const d=JSON.parse(new TextDecoder().decode(await nativo('https://api.steampowered.com/IStoreBrowseService/GetItems/v1?input_json='+encodeURIComponent(JSON.stringify({ids:js.map(x=>({appid:x.id})),context:{language:'spanish',country_code:'ES'},data_request:{include_assets:true}})))));
      for(const x of js){const a=d.response?.store_items?.find(i=>i.appid==x.id)?.assets,f=a?.library_capsule;l.push({en:x.t,t:x.t,y:'',c:f?'https://shared.fastly.steamstatic.com/store_item_assets/'+a.asset_url_format.replace('${FILENAME}',f):'',w:'',pc:1})}}}catch{}
  B.cache.set(k,l);return l}
async function salidas(w){const d=await wiki('www.wikidata.org',{action:'wbgetentities',props:'claims',ids:w});return [...new Set((d.entities[w]?.claims?.P400||[]).map(c=>WP[c.mainsnak.datavalue?.value.id]).filter(Boolean))]}
const tengo=x=>J.find(g=>g.id!=D.id&&[x.t,x.en].some(t=>norm(t)==norm(g.t)));
function pinta(){const ul=$('#sug'),inp=$('[name=t]');if(!ul)return;
  ul.innerHTML=B.l.map((x,i)=>`<li role="option" id="s${i}" data-s="${i}" aria-selected="${i==B.i}">${x.c?`<img src="${esc(x.c)}" alt="" referrerpolicy="no-referrer">`:'<span class="nocov"></span>'}<span><strong>${esc(x.t)}</strong><small>${[x.y,x.en!=x.t?esc(x.en):'',tengo(x)?'Ya lo tienes':''].filter(Boolean).map(s=>`<span>${s}</span>`).join('')}</small></span></li>`).join('');
  ul.hidden=!B.l.length;inp.setAttribute('aria-expanded',String(!ul.hidden));B.i<0?inp.removeAttribute('aria-activedescendant'):inp.setAttribute('aria-activedescendant','s'+B.i);
  $(`#s${B.i}`)?.scrollIntoView({block:'nearest'});$('#sm').textContent=B.m}
function cierra(m=''){clearTimeout(B.t);B.ab?.abort();B.n++;B.l=[];B.i=-1;B.m=m;pinta()}
function teclea(q,pausa=400){clearTimeout(B.t);B.ab?.abort();const n=++B.n;B.q=q=q.trim();if(q.length<3)return cierra();
  const ya=B.cache.has(norm(q));B.m=ya?'':'Buscando…';pinta();
  B.t=setTimeout(async()=>{B.ab=new AbortController;const corta=setTimeout(()=>B.ab.abort('lento'),8000);
    try{const l=await buscar(q,B.ab.signal);if(n!=B.n)return;B.l=l;B.i=-1;B.m=l.length?'':'No aparece ningún juego con ese título. Puedes seguir a mano.';pinta()}
    catch(e){if(n!=B.n)return;B.l=[];B.i=-1;B.m='No se puede buscar ahora. Puedes seguir a mano.';if(e.message=='espera'){B.m='Buscando…';B.t=setTimeout(()=>n==B.n&&teclea(q,0),B.hasta-Date.now()+200)}pinta()}finally{clearTimeout(corta)}},ya?0:Math.max(pausa,B.hasta-Date.now()))}
async function elige(x){const d=D,ya=tengo(x);cierra();if(ya&&!D.id)return location.hash=`#/editar/${ya.id}/version`;
  D.t=x.t;if(x.c)D.c=x.c;errs={};B.m='Cargando plataformas…';form();$('[name=p0]').focus({preventScroll:true});
  let l=[];try{if(x.w)l=await salidas(x.w);else if(x.pc)l=['PC']}catch{}
  if(D!=d||!$('form'))return;D.sal=l;
  if(l.length&&!D.id&&D.vs.length==1&&!D.toc){const mias=J.flatMap(g=>g.vs.map(v=>v.p)),n=p=>mias.filter(m=>m==p).length;D.vs[0].p=[...l].sort((a,b)=>n(b)-n(a))[0]}
  B.m=l.length?`Salió en ${new Intl.ListFormat('es').format(l)}. Revisa tu plataforma y formato.`:'Título y carátula rellenados. Elige tu plataforma y formato.';const f=document.activeElement?.name;form();if(f)$(`[name="${f}"]`)?.focus({preventScroll:true})}
const plats=s=>{const l=D.sal||[],o=[...new Set([...Object.keys(PLAT),...uniq('p'),s])].filter(p=>p&&!l.includes(p));return l.length?`<optgroup label="Salió en">${opts(l,l.includes(s)?s:'')}</optgroup><optgroup label="Otras">${opts(o,o.includes(s)?s:'')}`+'<option value="+">Otra…</option></optgroup>':opts(o,s)+'<option value="+">Otra…</option>'};
let D,errs={};
const opts=(l,s)=>[...new Set([...l,s])].filter(Boolean).map(o=>`<option ${o==s?'selected':''}>${esc(o)}</option>`).join('');
function form(){
  const h=errs;app.innerHTML=`<form class="narrow" novalidate><div class="bar">${back}<h1>${D.id?'Editar juego':'Añadir juego'}</h1></div>
  <div class="f bus"><label for="ti">Título</label><input id="ti" name="t" value="${esc(D.t)}" placeholder="Escribe para buscar el juego" autocomplete="off" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="sug" ${h.t?'aria-invalid="true" aria-describedby="et"':''}><ul id="sug" role="listbox" aria-label="Juegos encontrados" hidden></ul><p id="sm" role="status">${esc(B.m)}</p></div><div class="err" id="et" style="margin:-10px 0 16px" ${h.t?'':'hidden'}>${h.t||''}</div>
  <div class="cov">${box(D)}<button type="button" class="btn" data-a="cov">${D.c?'Cambiar carátula':'Elegir carátula'}</button></div>
  ${D.vs.map((x,i)=>`<fieldset><legend class="sr">Versión ${i+1}</legend><div class="two"><label class="f"><span>Plataforma</span><select name="p${i}">${plats(x.p)}</select></label><label class="f"><span>Formato</span><select name="f${i}">${opts([...FORM,...uniq('f')],x.f)}<option value="+">Otro…</option></select></label></div><span class="lg">Estado</span>${seg(x.e,i)}
  ${x.e=='C'?`<label class="f" style="margin:16px 0 0"><span>Año en que lo completaste</span><select name="y${i}">${opts(anyos(x.y),x.y)}</select></label>`:''}
  ${D.vs.length>1?`<button type="button" class="btn bad txt" style="margin-top:10px" data-a="delv" data-i="${i}">Quitar versión</button>`:''}</fieldset>`).join('')}
  <button type="button" class="btn" style="width:100%" data-a="addv">Añadir versión</button>
  <div class="acts"><button class="btn pri" style="flex:1">Guardar juego</button>${D.id?'<button type="button" class="btn bad" data-a="del">Borrar juego</button>':''}</div></form>`}
// Del año actual a 2021 y «2020 o antes»; conserva cualquier otro año que ya tenga el juego
const anyos=s=>[...new Set([...Array.from({length:Math.max(1,now()-2020)},(_,i)=>String(now()-i)),ANTES,s])].filter(Boolean).sort((a,b)=>yr(b)-yr(a));
const nv=()=>v('PC','Steam','P');
function route(){
  if(!listo)return;if(!TOK&&!J.length)return entrada();document.body.classList.remove('fuera');
  const [,a,id,x]=location.hash.split('/');const g=J.find(g=>g.id==id);if(dlg.open)dlg.close();cierra();
  document.querySelectorAll('nav [data-n]').forEach(n=>n.dataset.n==(a=='resumen'?'sum':'lib')&&a!='nuevo'?n.setAttribute('aria-current','page'):n.removeAttribute('aria-current'));
  a=='nuevo'?$('nav .add').setAttribute('aria-current','page'):$('nav .add').removeAttribute('aria-current');
  if(a=='juego'&&g)game(g);else if(a=='editar'&&g){D=structuredClone(g);if(x)D.vs.push(nv());errs={};form();if(x)$(`[name=p${D.vs.length-1}]`).focus()}else if(a=='nuevo'){D={t:F.q,c:'',vs:[nv()]};errs={};form()}else if(a=='resumen')sum();else if(a=='personalizar')pers();else lib();
  if(!x){scrollTo(0,0);app.focus({preventScroll:true})}
}
let tt;function toast(m,undo){clearTimeout(tt);const t=$('#toast');t.textContent=m;if(undo){const b=document.createElement('button');b.textContent='Deshacer';b.onclick=()=>{undo();t.textContent='';route()};t.append(b)}tt=setTimeout(()=>t.textContent='',6000)}
const sheet=(h,label,cls='')=>{dlg.className=cls;dlg.innerHTML=h;dlg.setAttribute('aria-label',label);if(!dlg.open)dlg.showModal()};
// Cuántos juegos quedarían al elegir cada opción, respetando los demás filtros
const cuantos=(k,o)=>{const f={...F,[k]:o};if(k=='y'&&f.e!='C')f.e='';if(k=='e'&&o!='C')f.y='';return J.filter(g=>norm(g.t).includes(norm(f.q))&&g.vs.some(x=>['e','p','f','y'].every(c=>!f[c]||x[c]==f[c]))).length};
function filt(){const y0=dlg.open?dlg.scrollTop:0,g=(t,k,l)=>`<h2>${t}</h2><div class="chips" role="group" aria-label="${t}">${l.map(o=>{const n=cuantos(k,o),on=F[k]==o,t=k=='e'?EST[o][1]:o;return`<button data-a="chip" data-k="${k}" data-v="${esc(o)}" aria-pressed="${on}" ${n||on?'':'disabled'}>${esc(t)}<small>${n}<span class="sr"> ${n==1?'juego':'juegos'}</span></small></button>`}).join('')}</div>`;
  const n=J.filter(g=>norm(g.t).includes(norm(F.q))&&g.vs.some(hit)).length,mas=k=>uniq(k).sort((a,b)=>J.filter(g=>g.vs.some(x=>x[k]==b)).length-J.filter(g=>g.vs.some(x=>x[k]==a)).length);
  sheet(g('Estado','e',Object.keys(EST))+g('Plataforma','p',mas('p'))+g('Formato','f',mas('f'))+g('Año en que lo completaste','y',uniq('y').sort((a,b)=>yr(b)-yr(a)))+`<div class="acts pie"><button class="btn" data-a="clear" ${F.q||F.e||F.p||F.f||F.y?'':'disabled'}>Quitar todo</button><button class="btn pri" style="flex:1" data-a="close">Ver ${n} ${n==1?'juego':'juegos'}</button></div>`,'Filtros');dlg.scrollTop=y0}
// ---------- ¿A qué juego? ----------
// Saca un pendiente al azar. No repite hasta que han salido todos los de la plataforma elegida.
const R={p:'',id:'',i:0,vistos:new Set};
const pendientes=p=>J.filter(g=>g.vs.some(x=>x.e=='P'&&(!p||x.p==p)));
const alguno=l=>l[Math.floor(Math.random()*l.length)];
function tira(){
  if(R.p&&!pendientes(R.p).length)R.p='';const l=pendientes(R.p);if(!l.length)return dlg.close();
  let q=l.filter(g=>!R.vistos.has(g.id));if(!q.length){l.forEach(g=>R.vistos.delete(g.id));q=l.filter(g=>g.id!=R.id||l.length==1)}
  const g=alguno(q),x=alguno(g.vs.filter(x=>x.e=='P'&&(!R.p||x.p==R.p)));R.id=g.id;R.i=g.vs.indexOf(x);R.vistos.add(g.id);
  const fila=[g];while(fila.length<18){const o=l.filter(y=>y!=fila[0]);fila.unshift(alguno(o.length?o:l))}
  for(let k=0;k<4;k++){const o=l.filter(y=>y!=fila.at(-1));fila.push(alguno(o.length?o:l))}
  const ps=[...new Set(pendientes('').flatMap(g=>g.vs.filter(x=>x.e=='P').map(x=>x.p)))].map(p=>[p,pendientes(p).length]).sort((a,b)=>b[1]-a[1]);
  const opc=(p,t,n)=>`<option value="${esc(p)}" ${R.p==p?'selected':''}>${esc(t)} (${n})</option>`;
  sheet(`<div class="cab"><h2>¿A qué juego?</h2>${ps.length>1?`<select id="azp" aria-label="Plataforma">${opc('','Todas',pendientes('').length)}${ps.map(([p,n])=>opc(p,p,n)).join('')}</select>`:''}<button class="btn txt sq" data-a="close" aria-label="Cerrar"><svg class="ic" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
  <div class="shelf reel" aria-hidden="true"><div class="tira">${fila.map(y=>box(y)).join('').replaceAll(' loading="lazy"','')}</div></div>
  <div class="sale" role="status"></div>
  <div class="acts"><button class="btn" data-a="azar" ${l.length>1?'autofocus':'disabled'}>Volver a tirar</button><button class="btn pri" style="flex:1" data-a="empieza" disabled>Empezar</button></div>`,'¿A qué juego?','corta');
  const t=$('.tira',dlg),b=t.children[17],fin='translateX('+(t.parentElement.clientWidth/2-b.offsetLeft-b.offsetWidth/2)+'px)';t.style.transform=fin;
  const para=()=>{if(!t.isConnected)return;b.classList.add('sel');t.classList.add('ya');$('[data-a=empieza]',dlg).disabled=false;
    $('.sale',dlg).innerHTML=`<strong>${esc(g.t)}</strong><span><b class="pl" ${col(x.p)}>${esc(x.p)}</b> ${esc(x.f)}${l.length==1?', el único pendiente':''}</span>`};
  if(l.length==1||matchMedia('(prefers-reduced-motion:reduce)').matches)return para();
  const an=t.animate([{transform:'translateX(0)'},{transform:fin}],{duration:2200,easing:'cubic-bezier(.12,.7,.15,1)'});t.parentElement.onclick=()=>an.finish();an.finished.then(para,()=>{})}
const setE=(x,e)=>{x.e=e;x.y=e=='C'?(x.y||now()):''};
const same=()=>J.find(g=>g.id!=D.id&&norm(g.t)==norm(D.t));
const A={
  azar(){if(!count('P'))return toast('No tienes juegos pendientes. Añade alguno para poder tirar.');const otra=dlg.open;tira();if(otra)$('[data-a=azar]',dlg)?.focus({preventScroll:true})},azarp(p){R.p=p;tira();$('#azp')?.focus({preventScroll:true})},
  empieza(){const id=R.id,i=R.i,g=J.find(g=>g.id==id),x=g?.vs[i];if(x?.e!='P'){tira();return} // cambió en otro dispositivo mientras tanto
    setE(x,'E');toca(g);dlg.close();const h='#/juego/'+id;location.hash==h?route():location.hash=h;toast(`${x.p}: en curso`,()=>{const h=J.find(j=>j.id==id);if(h?.vs[i]){setE(h.vs[i],'P');toca(h)}})},
  back(){history.length>1?history.back():location.hash='#/'},
  sinf(d){F[d.k]='';lib();($('.act button')||$('#q')).focus({preventScroll:true})},soloq(){Object.assign(F,{e:'',p:'',f:'',y:''});lib()},
  tot(d){F.e=F.e==d.e?'':d.e;if(F.e!='C')F.y='';if(location.hash.includes('resumen'))location.hash='#/';else lib()},
  ver(d){const {e,p,f,y}=bf(U.baldas[d.i]);Object.assign(F,{e,p,f,y});lib();scrollTo(0,0)},
  sinc(){sincroniza()},desc(){sheet(`<h2>¿Desconectar este dispositivo?</h2><p>${NUBE.sucio||SUBIR.size?'<b>Hay cambios sin subir a GitHub y se perderán.</b> Sincroniza antes. ':''}Tus juegos se quitarán de aquí, pero seguirán en GitHub. Para volver necesitarás una clave.</p><div class="acts"><button class="btn" data-a="close">Cancelar</button><button class="btn bad" data-a="descok">Desconectar</button></div>`,'Desconectar')},descok(){dlg.close();desconecta()},
  estilo({v:k}){if(k==U.estilo)return;const {sala,acc,balda}=U;U.por={...U.por,[U.estilo]:{sala,acc,balda}};const e=ESTILO[k];Object.assign(U,{estilo:k,sala:e[2][0],acc:'',balda:e[3]},U.por[k]);repers(`[data-a=estilo][data-v="${k}"]`)},
  set(d){U[d.k]=d.v;repers(`[data-k="${d.k}"][data-v="${d.v}"]`)},pcr(d){delete U.col[d.v];repers()},
  mv(d){const i=+d.i,j=i+ +d.d;[U.baldas[i],U.baldas[j]]=[U.baldas[j],U.baldas[i]];repers(`[data-a=mv][data-i="${j}"][data-d="${d.d}"],[data-a=mv][data-i="${j}"]`)},
  ojo(d){U.baldas[d.i].on=U.baldas[d.i].on?0:1;repers(`[data-a=ojo][data-i="${d.i}"]`)},
  qb(d){const b=U.baldas.splice(d.i,1)[0];repers();toast('Balda quitada',()=>{U.baldas.splice(d.i,0,b);aspecto()})},
  reset(){const o=U;U=DEF();repers();toast('Aspecto restablecido',()=>{U=o;aspecto()})},
  nbalda(){sheet(`<h2>Guardar como balda</h2><p style="margin-bottom:16px">Aparecerá en el inicio y se actualizará sola con tus juegos.</p><label class="f"><span>Nombre</span><input id="nb" placeholder="${esc(auto({...F}))}" autocomplete="off"></label><div class="acts"><button class="btn" data-a="close">Cancelar</button><button class="btn pri" style="flex:1" data-a="nbok">Guardar balda</button></div>`,'Guardar como balda')},
  nbok(){const {e,p,f,y}=F;U.baldas.unshift({t:$('#nb').value.trim(),e,p,f,y,on:1});aspecto();A.clear();scrollTo(0,0);toast('Balda guardada')},anyo(d){Object.assign(F,{q:'',p:'',f:'',e:'C',y:d.y})},
  clear(){Object.assign(F,{q:'',e:'',p:'',f:'',y:''});dlg.close();lib()},filt,close(){dlg.close()},
  chip(d){F[d.k]=F[d.k]==d.v?'':d.v;if(d.k=='e'&&F.e!='C')F.y='';if(d.k=='y'&&F.y&&F.e!='C')F.e='';lib();filt();[...dlg.querySelectorAll('[data-k]')].find(b=>b.dataset.k==d.k&&b.dataset.v==d.v)?.focus({preventScroll:true})},
  est(d){const f=$('form'),g=f?D:J.find(g=>g.id==location.hash.split('/')[2]),x=g.vs[d.i],old={...x};setE(x,d.e);f?form():game(g);$(`[data-a=est][data-i="${d.i}"][data-e="${d.e}"]`).focus();if(!f&&old.e!=d.e){toca(g);toast(`${x.p}: ${EST[d.e][0].toLowerCase()}${d.e=='C'?' en '+x.y:''}`,()=>{const h=J.find(j=>j.id==g.id);if(h?.vs[d.i]){Object.assign(h.vs[d.i],old);toca(h)}})}},
  addv(){D.vs.push(nv());form();$(`[name=p${D.vs.length-1}]`).focus()},delv(d){D.vs.splice(d.i,1);form();$('[data-a=addv]').focus()},
  async cov(){const pie='<div class="acts"><label class="btn">Desde la galería<input type="file" accept="image/*" class="sr" id="file"></label><button class="btn" data-a="setc" data-c="">Sin carátula</button><button class="btn txt" data-a="close">Cancelar</button></div>',ver=h=>sheet(`<h2>Elegir carátula</h2>${h}${pie}`,'Elegir carátula'),d=D;
    if(D.t.trim().length<3)return ver('<p>Escribe antes el título para ver carátulas, o usa una imagen tuya.</p>');ver('<p role="status">Buscando…</p>');let l=[],m='No hay carátulas para este título. Usa una imagen tuya.';
    try{if(B.hasta>Date.now())throw 0;l=(await buscar(D.t.trim())).filter(x=>x.c)}catch{m='No se puede buscar ahora. Usa una imagen tuya o inténtalo dentro de un minuto.'}
    if(dlg.open&&D==d)ver(l.length?`<div class="pick">${l.map(x=>`<button data-a="setc" data-c="${esc(x.c)}" aria-label="${esc(x.t)}"><img src="${esc(x.c)}" alt="" referrerpolicy="no-referrer"></button>`).join('')}</div>`:`<p>${m}</p>`)},
  setc(d){D.c=d.c;dlg.close();form()},
  del(){sheet(`<h2>¿Borrar ${esc(D.t)}?</h2><p>Se borrará con todas sus versiones.</p><div class="acts"><button class="btn" data-a="close">Cancelar</button><button class="btn bad" data-a="delok">Borrar juego</button></div>`,'Borrar juego')},
  delok(){const g=J.find(g=>g.id==D.id);if(g)quita(g);location.hash='#/';toast('Juego borrado',()=>{if(g){J.push(g);toca(g)}})},
  csv(){const nom='goxyro-games.csv',q=s=>`"${String(s).replace(/"/g,'""')}"`,tx='\ufeff'+[['Título','Plataforma','Formato','Estado','Año'],...J.flatMap(g=>g.vs.map(x=>[g.t,x.p,x.f,EST[x.e][0],x.y]))].map(r=>r.map(q).join(',')).join('\r\n');if(typeof Android=='object')return Android.guarda(nom,tx);const b=new Blob([tx],{type:'text/csv'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=nom;a.click();toast('CSV exportado')}
};
document.addEventListener('click',e=>{if(e.target==dlg)return dlg.close();const b=e.target.closest('[data-a]');if(b)A[b.dataset.a](b.dataset)});
document.addEventListener('pointerdown',e=>{if(e.target.closest('#sug')){if(e.pointerType=='mouse')e.preventDefault()}else if(B.l.length&&e.target.name!='t')cierra()});
document.addEventListener('click',e=>{const o=e.target.closest('[data-s]');if(o)elige(B.l[o.dataset.s])});
document.addEventListener('keydown',e=>{if(e.target.name=='t'&&B.l.length){const k=e.key,n=B.l.length;
    if(k=='ArrowDown'||k=='ArrowUp'){e.preventDefault();B.i=k=='ArrowDown'?(B.i+1)%n:(B.i<=0?n:B.i)-1;pinta()}else if(k=='Enter'){e.preventDefault();B.i<0?cierra():elige(B.l[B.i])}else if(k=='Escape'){e.preventDefault();cierra()}else if(k=='Tab')cierra()}
  if(e.key=='Enter'&&e.target.id=='nb')A.nbok()});
document.addEventListener('input',e=>{const t=e.target;
  if(t.id=='acc'){U.acc=t.value;return aspecto()}
  if(t.dataset.p){U.col[t.dataset.p]=t.value;aspecto();t.nextElementSibling.style.cssText=`--c:${t.value};--t:${ink(t.value)}`;$('.prev .shelf').innerHTML=muestra();return}
  if(t.dataset.b){U.baldas[t.dataset.b].t=t.value.trim();return aspecto()}
  if(t.id=='q'){F.q=t.value;$('#res').innerHTML=results()}else if(t.name=='t'){D.t=t.value;teclea(t.value);delete errs.t;$('#et').hidden=true;t.removeAttribute('aria-invalid')}else if(/^y\d/.test(t.name))D.vs[t.name.slice(1)].y=t.value.trim()});
document.addEventListener('change',e=>{const t=e.target;
  if(t.id=='azp')return A.azarp(t.value);
  if(t.type=='color')return repers(t.id?'#acc':`[data-p="${t.dataset.p}"]`);
  if(t.id=='file'&&t.files[0]){const r=new FileReader();r.onload=()=>A.setc({c:r.result});r.readAsDataURL(t.files[0])}
  else if(t.name=='t'){const s=same();$('#et').hidden=!s;if(s)$('#et').innerHTML=`Ya tienes este juego. <a href="#/editar/${s.id}/version">Añadir una versión a su ficha</a>`}
  else if(/^[pf]\d/.test(t.name)){const k=t.name[0],i=t.name.slice(1);if(t.value=='+'){const n=document.createElement('input');n.name=t.name;n.placeholder=k=='p'?'Nueva plataforma':'Nuevo formato';t.replaceWith(n);n.focus();D.vs[i][k]=''}else{D.toc=1;D.vs[i][k]=t.value.trim();if(t.tagName=='SELECT'){form();$(`[name=${t.name}]`).focus()}}}});
document.addEventListener('submit',async e=>{e.preventDefault();if(e.target.id=='fcon')return enviaClave(e.target);cierra();errs={};D.t=D.t.trim();const s=same();
  if(!D.t)errs.t='Escribe el título del juego.';else if(s)errs.t=`Ya tienes este juego. <a href="#/editar/${s.id}/version">Añadir una versión a su ficha</a>`;
  D.vs.forEach(x=>{if(x.e=='C')x.y=x.y||now();x.p=x.p||'Sin plataforma';x.f=x.f||'Sin formato'});
  if(Object.keys(errs).length){form();return $('[aria-invalid]').focus()}
  const d=D,b=$('form .pri');if(b.disabled)return;b.disabled=true;b.textContent='Guardando…';let sin=false;
  const c=d.c;try{d.c=await fijaCaratula(c)}catch{d.c=J.find(g=>g.id==d.id)?.c||'';sin=true}
  delete d.sal;delete d.toc;if(!d.id){d.id=nuevoId();J.push(d)}else{const i=J.findIndex(g=>g.id==d.id);i<0?J.push(d):J[i]=d}toca(d);if(D!=d||!$('form'))return;
  history.replaceState(null,'','#/juego/'+D.id);route();toast(sin?'Juego guardado, pero sin la carátula: no se ha podido descargar.':'Juego guardado')});
addEventListener('hashchange',route);arranca();
