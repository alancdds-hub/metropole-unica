// Quadra de amostra (etapa 03b): era atual e era futura lado a lado, para aprovar o estilo.
// Escala: 1 unidade = 8 m. Andar .36, vão de janela .45, carro .34 de comprimento, pessoa .2.
// Tudo é gerado por código (texturas em canvas), sem arquivos externos. Não depende do jogo.
const V=THREE,PI=Math.PI,$=i=>document.getElementById(i),clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const FOTO=/foto/.test(location.search);
const rd=new V.WebGLRenderer({canvas:$('c'),antialias:true,preserveDrawingBuffer:FOTO}),sc=new V.Scene(),cam=new V.PerspectiveCamera(36,1,1,400);
rd.setPixelRatio(Math.min(2,devicePixelRatio));rd.shadowMap.enabled=true;rd.shadowMap.type=V.PCFSoftShadowMap;
sc.background=new V.Color();sc.fog=new V.Fog(0,90,230);
const BAY=.45,FL=.36,Y0=.07;
let seed=20261;const rnd=()=>(seed=(seed*1664525+1013904223)>>>0)/4294967296,pick=a=>a[rnd()*a.length|0];
const root=new V.Group();sc.add(root);

/* ---------- luz ---------- */
const sun=new V.DirectionalLight('#fff1d6',.8),hemi=new V.HemisphereLight('#dcebff','#6b6250',.5);
sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);sun.shadow.bias=-.0003;sun.shadow.normalBias=.02;
{const c=sun.shadow.camera;c.left=c.bottom=-30;c.right=c.top=30;c.near=1;c.far=140}
sc.add(sun,sun.target,hemi);
let env=null;
try{const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,256);
gr.addColorStop(0,'#6f9fd0');gr.addColorStop(.47,'#e8f1f5');gr.addColorStop(.5,'#c9d3d0');gr.addColorStop(1,'#59634f');g.fillStyle=gr;g.fillRect(0,0,512,256);
g.fillStyle='#ffffffb0';for(let k=0;k<14;k++){g.beginPath();g.ellipse(rnd()*512,30+rnd()*70,30+rnd()*40,6+rnd()*8,0,0,PI*2);g.fill()}
const t=new V.CanvasTexture(c);t.mapping=V.EquirectangularReflectionMapping;const pm=new V.PMREMGenerator(rd);env=pm.fromEquirectangular(t).texture;pm.dispose()}catch(e){console.warn('sem reflexo de ceu',e)}

/* ---------- materiais e peças ---------- */
const mc={},mat=(c,o)=>o?new V.MeshLambertMaterial({color:c,...o}):(mc[c]||(mc[c]=new V.MeshLambertMaterial({color:c})));
const luzes=[],emis=[];
function brilho(c,k=1){const m=new V.MeshBasicMaterial({color:c});m.userData={base:new V.Color(c),k};luzes.push(m);return m}
function neon(c,k=1){const m=new V.MeshPhongMaterial({color:c,emissive:c,emissiveIntensity:0,shininess:10});m.userData.k=k;emis.push(m);return m}
function lustre(c,sh=70){return new V.MeshPhongMaterial({color:c,shininess:sh,specular:'#cfe0ea'})}
const UB=new V.BoxGeometry(1,1,1),USf=new V.SphereGeometry(1,18,12),ICO=new V.IcosahedronGeometry(1,1).toNonIndexed(),G={};
ICO.computeVertexNormals();
const gcil=n=>G['c'+n]||(G['c'+n]=new V.CylinderGeometry(.5,.5,1,n));
const M=m=>typeof m=='string'?mat(m):m;
function sombra(o){o.castShadow=o.receiveShadow=true;return o}
function box(g,x,y,z,w,h,d,m,ry=0){const o=sombra(new V.Mesh(UB,M(m)));o.scale.set(w,h,d);o.position.set(x,y+h/2,z);o.rotation.y=ry;g.add(o);return o}
function cil(g,x,y,z,r,h,m,n=12){const o=sombra(new V.Mesh(gcil(n),M(m)));o.scale.set(r*2,h,r*2);o.position.set(x,y+h/2,z);g.add(o);return o}
function esf(g,x,y,z,rx,ry,rz,m,geo=USf){const o=sombra(new V.Mesh(geo,M(m)));o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o}
function tex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new V.CanvasTexture(c);t.wrapS=t.wrapT=V.RepeatWrapping;t.anisotropy=8;return t}
function sal(g,W,H,n,a=.06){for(let k=0;k<n;k++){g.fillStyle=rnd()<.5?`rgba(255,255,255,${a})`:`rgba(0,0,0,${a})`;g.fillRect(rnd()*W,rnd()*H,1+rnd()*2,1+rnd()*2)}}

/* ---------- fachadas: uma textura por estilo, 4x4 vãos, com mapa de janelas acesas ---------- */
const ESTILO={};
const tijolo=(h,s,l)=>(g,W,H)=>{g.fillStyle='#cdbfa8';g.fillRect(0,0,W,H);for(let y=0;y<H;y+=8)for(let x=-((y/8)%2)*8;x<W;x+=16){g.fillStyle=`hsl(${h+rnd()*8},${s+rnd()*10}%,${l+rnd()*9}%)`;g.fillRect(x+1,y+1,14,6)}};
const lisa=(c,n=500)=>(g,W,H)=>{g.fillStyle=c;g.fillRect(0,0,W,H);sal(g,W,H,n)};
const QUENTE=['#ffcf85','#ffb95c','#ffe2a8','#fff0c4'];
function janClassica(moldura,veneziana){return(g,x,y,lit)=>{const X=x+17,Y=y+14,w=30,h=36;
if(lit){g.fillStyle=pick(QUENTE);g.fillRect(X,Y,w,h);if(rnd()<.45){g.fillStyle='#000b';g.fillRect(X,Y,w,h*(.25+rnd()*.3))}g.fillStyle='#000';g.fillRect(X+w/2-1,Y,2,h);g.fillRect(X,Y+h*.42,w,2);return}
g.fillStyle='#d6d1c4';g.fillRect(X-4,Y-7,w+8,5);g.fillStyle=moldura;g.fillRect(X-2,Y-2,w+4,h+4);
const gr=g.createLinearGradient(X,Y,X+w,Y+h);gr.addColorStop(0,'#86a3bd');gr.addColorStop(.55,'#587794');gr.addColorStop(1,'#3f5b78');g.fillStyle=gr;g.fillRect(X,Y,w,h);
g.fillStyle=moldura;g.fillRect(X+w/2-1,Y,2,h);g.fillRect(X,Y+h*.42,w,2);
g.fillStyle='#ffffff2e';g.beginPath();g.moveTo(X,Y+h*.4);g.lineTo(X+w*.5,Y);g.lineTo(X+w*.78,Y);g.lineTo(X,Y+h*.78);g.fill();
g.fillStyle='#d6d1c4';g.fillRect(X-5,Y+h+2,w+10,4);g.fillStyle='#0003';g.fillRect(X-5,Y+h+6,w+10,3);
if(veneziana){g.fillStyle=veneziana;g.fillRect(X-12,Y-2,9,h+4);g.fillRect(X+w+3,Y-2,9,h+4);g.fillStyle='#0003';for(let k=0;k<h;k+=4){g.fillRect(X-12,Y+k,9,1);g.fillRect(X+w+3,Y+k,9,1)}}}}
function estilo(id,o){return ESTILO[id]={id,cols:4,rows:4,luz:.35,...o}}
estilo('tijolo',{fundo:tijolo(10,38,38),jan:janClassica('#ece8dc')});
estilo('tijolo2',{fundo:tijolo(22,34,52),jan:janClassica('#f2efe6','#4f6b58')});
estilo('faixa',{fundo:lisa('#bdbab2'),jan:(g,x,y,lit)=>{const X=x+2,Y=y+18,w=60,h=28;
if(lit){g.fillStyle=pick(QUENTE);g.fillRect(X,Y,w,h);g.fillStyle='#000';for(let k=1;k<4;k++)g.fillRect(X+k*15-1,Y,2,h);return}
g.fillStyle='#9a978f';g.fillRect(x,y+11,64,5);g.fillStyle='#0004';g.fillRect(x,y+16,64,3);
const gr=g.createLinearGradient(X,Y,X,Y+h);gr.addColorStop(0,'#7f9db4');gr.addColorStop(1,'#46627d');g.fillStyle=gr;g.fillRect(X,Y,w,h);
g.fillStyle='#d0cdc4';for(let k=1;k<4;k++)g.fillRect(X+k*15-1,Y,2,h);g.fillStyle='#ffffff26';g.fillRect(X+4,Y+2,18,5);g.fillStyle='#d3d0c8';g.fillRect(x,Y+h,64,3)}});
function estCasa(cor,porta){const id='casa'+cor+porta;if(ESTILO[id])return ESTILO[id];const j=janClassica('#f4f1e8',porta?'#5b7a62':'#7a5a48');
return estilo(id,{cols:3,rows:2,luz:.5,fundo:lisa(cor,900),jan:(g,x,y,lit,c,r)=>{
if(porta&&c==1&&r==1){const X=x+19,Y=y+16;if(lit){if(rnd()<.6){g.fillStyle='#ffcf85';g.fillRect(X+4,Y+4,18,14)}return}
g.fillStyle='#f0ede4';g.fillRect(X-3,Y-3,32,51);g.fillStyle='#6b4a32';g.fillRect(X,Y,26,48);g.fillStyle='#8aa5ba';g.fillRect(X+4,Y+4,18,14);g.fillStyle='#0003';g.fillRect(X+4,Y+4,18,2);g.fillStyle='#e0c060';g.fillRect(X+20,Y+26,3,3);
g.fillStyle='#0002';g.fillRect(X+3,Y+24,20,1);return}
j(g,x,y,lit)}})}
estilo('vidroF',{luz:.4,std:1,rough:.18,metal:.4,fundo:(g,W,H)=>{g.fillStyle='#8fbccd';g.fillRect(0,0,W,H)},jan:(g,x,y,lit)=>{
if(lit){g.fillStyle=pick(['#ffe9c0','#d9f4ff','#ffd9a0']);g.fillRect(x+2,y+2,60,48);g.fillStyle='#000';g.fillRect(x+31,y+2,2,48);return}
const gr=g.createLinearGradient(x,y,x+64,y+64);gr.addColorStop(0,'#b7dbe6');gr.addColorStop(1,'#5f93ab');g.fillStyle=gr;g.fillRect(x,y,64,64);
g.fillStyle=`rgba(255,255,255,${.04+rnd()*.12})`;g.fillRect(x+2,y+2,60,48);
g.fillStyle='#eef3f4';g.fillRect(x,y+50,64,14);g.fillStyle='#0002';g.fillRect(x,y+50,64,2);g.fillStyle='#e3ecee';g.fillRect(x+31,y,2,50);g.fillRect(x,y,1,50);
g.fillStyle='#ffffff2a';g.beginPath();g.moveTo(x+2,y+48);g.lineTo(x+26,y+2);g.lineTo(x+40,y+2);g.lineTo(x+14,y+48);g.fill()}});
estilo('branco',{luz:.45,std:1,rough:.5,metal:.05,fundo:lisa('#eef0ec',300),jan:(g,x,y,lit)=>{const X=x+5,Y=y+8,w=54,h=42;
if(lit){g.fillStyle=pick(['#ffe9c0','#d9f4ff','#ffd9a0']);g.fillRect(X,Y,w,h);g.fillStyle='#000';g.fillRect(X+w/2-1,Y,2,h);return}
g.fillStyle='#ffffff';g.fillRect(X-2,Y-2,w+4,h+6);const gr=g.createLinearGradient(X,Y,X+w,Y+h);gr.addColorStop(0,'#6d97a8');gr.addColorStop(1,'#3f6578');g.fillStyle=gr;g.fillRect(X,Y,w,h);
g.fillStyle='#fff';g.fillRect(X+w/2-1,Y,2,h);g.fillStyle='#ffffff3a';g.fillRect(X+2,Y+h-10,w-4,8);g.fillStyle='#ffffff2a';g.beginPath();g.moveTo(X,Y+h*.8);g.lineTo(X+w*.4,Y);g.lineTo(X+w*.6,Y);g.lineTo(X+w*.1,Y+h*.8);g.fill();
g.fillStyle='#d6dad6';g.fillRect(x,y+56,64,8);g.fillStyle='#0002';g.fillRect(x,y+56,64,2)}});
function fachada(e){const W=e.cols*64,H=e.rows*64;
const m=tex(W,H,g=>{e.fundo(g,W,H);for(let r=0;r<e.rows;r++)for(let c=0;c<e.cols;c++)e.jan(g,c*64,r*64,false,c,r)});
const em=tex(W,H,g=>{g.fillStyle='#000';g.fillRect(0,0,W,H);for(let r=0;r<e.rows;r++)for(let c=0;c<e.cols;c++)if(rnd()<e.luz)e.jan(g,c*64,r*64,true,c,r)});return[m,em]}
const fm={};
function parede(e,bays,fl){const k=e.id+'|'+bays+'x'+fl;if(fm[k])return fm[k];if(!e.tx)e.tx=fachada(e);
const m=e.tx[0].clone(),em=e.tx[1].clone();m.needsUpdate=em.needsUpdate=true;m.repeat.set(bays/e.cols,fl/e.rows);em.repeat.copy(m.repeat);
const o={map:m,emissive:'#ffffff',emissiveMap:em,emissiveIntensity:0};
const t=e.std?new V.MeshStandardMaterial({...o,roughness:e.rough,metalness:e.metal,envMap:env,envMapIntensity:1}):new V.MeshPhongMaterial({...o,specular:'#2a323a',shininess:18});
t.userData.std=!!e.std;emis.push(t);return fm[k]=t}
// telhas (a cor muda o tom)
const telhasBase={};
function telhaMat(w,L,cor){const k=cor;if(!telhasBase[k])telhasBase[k]=tex(128,128,g=>{const c=new V.Color(cor);for(let y=0;y<128;y+=16)for(let x=-((y/16)%2)*8;x<128;x+=16){const t=c.clone().offsetHSL(0,0,(rnd()-.5)*.1);g.fillStyle='#'+t.getHexString();g.fillRect(x+1,y+1,14,14);g.fillStyle='#0003';g.fillRect(x+1,y+12,14,3);g.fillStyle='#ffffff18';g.fillRect(x+1,y+1,14,2)}});
const t=telhasBase[k].clone();t.needsUpdate=true;t.repeat.set(w/.4,L/.4);return new V.MeshPhongMaterial({map:t,shininess:8,specular:'#222'})}

/* ---------- volumes e detalhes de construção ---------- */
// prédio em caixa com fachada texturizada; a frente é +z
function volume(g,o){const{e,eL=o.e,bx,bz,fl,x=0,y=0,z=0,topo='#d9d7cf',ry=0}=o,w=bx*BAY,d=bz*BAY,h=fl*FL,b=new V.Group();b.position.set(x,y,z);b.rotation.y=ry;g.add(b);
const mz=parede(e,bx,fl),mx=parede(eL,bz,fl),t=M(topo),m=sombra(new V.Mesh(UB,[mx,mx,t,t,mz,mz]));m.scale.set(w,h,d);m.position.y=h/2;b.add(m);return{b,w,d,h}}
function parapeito(b,w,d,h,c='#d9d7cf'){const t=.035,a=.07;box(b,0,h,d/2-t/2,w+.02,a,t,c);box(b,0,h,-d/2+t/2,w+.02,a,t,c);box(b,-w/2+t/2,h,0,t,a,d-2*t,c);box(b,w/2-t/2,h,0,t,a,d-2*t,c)}
function arCond(b,x,y,zf){box(b,x,y,zf+.025,.1,.065,.05,'#e5e8ea');box(b,x,y+.012,zf+.052,.07,.03,.004,'#6b7378')}
function caixaDagua(b,x,y,z){for(const[dx,dz]of[[-.08,-.08],[.08,-.08],[-.08,.08],[.08,.08]])cil(b,x+dx,y,z+dz,.012,.1,'#7a7f84',5);cil(b,x,y+.1,z,.12,.2,'#8a6a4a',14);
const k=sombra(new V.Mesh(new V.ConeGeometry(.13,.07,14),mat('#6b5a45')));k.position.set(x,y+.335,z);b.add(k)}
function antena(b,x,y,z,h=.5){cil(b,x,y,z,.006,h,'#5a6068',5);for(const k of[.55,.75,.92])box(b,x,y+h*k,z,.12*(1.2-k),.006,.006,'#5a6068')}
function telhado(b,w,d,y,rh,cor,tel){const o=.1,L=Math.hypot(d/2+o,rh),dk=mat('#6a3326'),m=telhaMat(w+2*o,L,tel);
for(const s of[1,-1]){const p=sombra(new V.Mesh(UB,[dk,dk,m,dk,dk,dk]));p.scale.set(w+2*o,.04,L);p.position.set(0,y+rh/2+.02,s*(d/2+o)/2);p.rotation.x=s*Math.atan2(rh,d/2+o);b.add(p)}
const sh=new V.Shape();sh.moveTo(-d/2,0);sh.lineTo(d/2,0);sh.lineTo(0,rh);const gm=new V.ShapeGeometry(sh);
for(const s of[1,-1]){const t=sombra(new V.Mesh(gm,mat(cor,{side:V.DoubleSide})));t.rotation.y=s*PI/2;t.position.set(s*w/2,y,0);b.add(t)}
box(b,-w*.28,y+.08,-d*.12,.13,.28,.13,'#8a4a3c');box(b,-w*.28,y+.34,-d*.12,.17,.03,.17,'#6b6760')}
function placa(g,txt,x,y,z,w,h,fundo,fg,ry=0){const t=tex(256,Math.round(256*h/w),(c,W,H)=>{c.fillStyle=fundo;c.fillRect(0,0,W,H);c.fillStyle=fg;c.font=`bold ${H*.5}px system-ui,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(txt,W/2,H/2+2)});
t.wrapS=t.wrapT=V.ClampToEdgeWrapping;const m=new V.MeshPhongMaterial({map:t,emissive:'#fff',emissiveMap:t,emissiveIntensity:0});emis.push(m);const d=mat('#30343a');
const o=sombra(new V.Mesh(UB,[d,d,d,d,m,d]));o.scale.set(w,h,.03);o.position.set(x,y+h/2,z);o.rotation.y=ry;g.add(o);return o}
function toldo(g,x,y,z,w){const t=tex(64,64,c=>{for(let k=0;k<8;k++){c.fillStyle=k%2?'#f4efe4':'#c8423a';c.fillRect(k*8,0,8,64)}});t.repeat.set(w/.4,1);const m=new V.MeshPhongMaterial({map:t,shininess:4}),dk=mat('#a63a32');
const o=sombra(new V.Mesh(UB,[dk,dk,m,dk,dk,dk]));o.scale.set(w,.02,.26);o.position.set(x,y,z+.12);o.rotation.x=.45;g.add(o);box(g,x,y-.075,z+.235,w,.04,.012,'#c8423a')}
function vitrine(g,x,y,z,w,h){box(g,x,y,z,w,h,.014,'#243645');const o=box(g,x,y+.01,z+.002,w-.04,h-.02,.012,neon('#ffcf85',.55))}

/* ---------- gente, árvores, carros ---------- */
const andarilhos=[];
function pessoa(g,x,z,rota){const a=new V.Group(),c=pick(['#c8553d','#3d6fb0','#e0b03a','#5b8f5b','#8a5ba8','#eeeeee','#333940']);
cil(a,0,0,0,.022,.09,pick(['#2b3340','#4a4036','#3a4a63']),6);cil(a,0,.09,0,.032,.1,c,8);esf(a,0,.225,0,.03,.03,.03,pick(['#e8b894','#c98f6a','#8a5a3c','#f1cfae']));
a.position.set(x,0,z);g.add(a);if(rota)andarilhos.push({a,p:rota,t:rnd()*30,v:.1+rnd()*.07});return a}
function arvore(g,x,z,s=1,fut=false){const a=new V.Group();a.position.set(x,0,z);g.add(a);
if(!fut){cil(a,0,0,0,.02*s,.2*s,'#6b4a32',6);const c=pick(['#4f8a45','#5f9b4c','#3f7a3d','#6aa552']);esf(a,0,.3*s,0,.17*s,.15*s,.17*s,c,ICO);esf(a,.07*s,.4*s,.03*s,.12*s,.11*s,.12*s,pick(['#5f9b4c','#6aa552']),ICO);esf(a,-.06*s,.37*s,-.05*s,.11*s,.1*s,.11*s,c,ICO)}
else{cil(a,0,0,0,.014*s,.32*s,'#d8d2c4',6);esf(a,0,.42*s,0,.17*s,.12*s,.17*s,pick(['#5fa35b','#6bb36a','#4f9a60']));esf(a,.08*s,.31*s,.04*s,.09*s,.07*s,.09*s,'#7cc47a')}return a}
function banco(g,x,z,ry,fut){const b=new V.Group();b.position.set(x,0,z);b.rotation.y=ry;g.add(b);
if(!fut){box(b,0,.05,0,.34,.015,.1,'#8a6a4a');box(b,0,.1,-.05,.34,.07,.012,'#8a6a4a');box(b,-.14,0,0,.02,.05,.08,'#3a3f45');box(b,.14,0,0,.02,.05,.08,'#3a3f45')}
else{box(b,0,.05,0,.4,.02,.11,'#f1f2ee');box(b,0,.07,-.06,.4,.06,.014,'#f1f2ee');box(b,-.16,0,0,.025,.05,.09,'#9aa3a7');box(b,.16,0,0,.025,.05,.09,'#9aa3a7')}}
function carro(fut){const a=new V.Group(),c=pick(fut?['#f1f2ee','#cfd6da','#2d4a57','#e8eef0','#5fb8c4']:['#c0392b','#f1f1ee','#e4b429','#2f5fa8','#2a2d31','#8a8f94']);
if(!fut){box(a,0,.03,0,.34,.075,.16,c);box(a,-.02,.105,0,.19,.062,.14,c);box(a,-.02,.108,0,.2,.05,.146,'#243040');box(a,-.02,.158,0,.17,.008,.14,c);
for(const dx of[-.11,.11])for(const dz of[-.085,.085]){const w=cil(a,dx,.02,dz,.035,.03,'#16181b',10);w.rotation.x=PI/2}
box(a,.172,.055,-.05,.008,.02,.03,brilho('#fff6c8'));box(a,.172,.055,.05,.008,.02,.03,brilho('#fff6c8'));box(a,-.172,.055,-.05,.008,.02,.03,'#c22');box(a,-.172,.055,.05,.008,.02,.03,'#c22')}
else{const L=lustre(c,90);esf(a,0,.055,0,.18,.045,.085,L);esf(a,-.015,.092,0,.095,.04,.068,lustre('#1b2a36',100));box(a,0,.008,0,.27,.004,.12,neon('#6fd0d8',.9));
box(a,.168,.06,0,.008,.012,.11,neon('#e8fbff',1));box(a,-.168,.06,0,.008,.012,.1,neon('#ff6a6a',.8))}
a.userData.fut=fut;return a}
function ciclo(cx,cz,hx,hz,r){const p=[],arc=(x,z,a0,a1)=>{for(let k=0;k<=10;k++){const a=a0+(a1-a0)*k/10;p.push([x+r*Math.cos(a),z+r*Math.sin(a)])}};
arc(cx+hx-r,cz+hz-r,PI/2,0);arc(cx+hx-r,cz-hz+r,0,-PI/2);arc(cx-hx+r,cz-hz+r,-PI/2,-PI);arc(cx-hx+r,cz+hz-r,-PI,-PI*1.5);
const c=[0];for(let i=1;i<=p.length;i++){const a=p[i-1],b=p[i%p.length];c.push(c[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1]))}const tot=c[c.length-1];
return{tot,en(s){s=((s%tot)+tot)%tot;let i=1;while(c[i]<s)i++;const a=p[i-1],b=p[i%p.length],t=(s-c[i-1])/(c[i]-c[i-1]||1);return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,b[0]-a[0],b[1]-a[1]]}}}
const veiculos=[];
function frota(cx,hx,fut,n){const lp=ciclo(cx,0,hx,8.45,1.1);for(let k=0;k<n;k++){const c=carro(fut);root.add(c);veiculos.push({c,lp,s:lp.tot*k/n+rnd()*2,v:fut?1.5:1.15})}}
function poste(g,x,z,ry,fut){const b=new V.Group();b.position.set(x,-.02,z);b.rotation.y=ry;g.add(b);
if(!fut){cil(b,0,0,0,.016,.8,'#5b4a3a',6);box(b,0,.7,0,.3,.018,.018,'#4a3c2e');box(b,0,.78,.0,.02,.02,.1,'#3a3f45');b.userData.cab=[[-.14,.72],[.14,.72]];const l=esf(b,0,.76,.05,.03,.02,.03,brilho('#ffe29a',1.2))}
else{cil(b,0,0,0,.011,.78,'#e6eaec',6);const r=new V.Mesh(new V.TorusGeometry(.06,.012,6,18).rotateX(PI/2),neon('#6fd0d8',1.2));r.position.set(0,.8,0);b.add(r);esf(b,0,.8,0,.035,.012,.035,brilho('#bff2f7',1.2))}return b}
function fio(x1,y1,z1,x2,y2,z2){const o=new V.Mesh(UB,mat('#2b2f34')),L=Math.hypot(x2-x1,y2-y1,z2-z1);o.scale.set(.004,.004,L);o.position.set((x1+x2)/2,(y1+y2)/2-.012,(z1+z2)/2);o.lookAt(x2,y2-.012,z2);root.add(o)}

/* ---------- chão da maquete: rua, calçada, faixas ---------- */
function chao(){
const as=tex(256,256,(g,W,H)=>{g.fillStyle='#3a3f45';g.fillRect(0,0,W,H);sal(g,W,H,2600,.07)});as.repeat.set(17,9);
const rua=new V.Mesh(new V.PlaneGeometry(34,18).rotateX(-PI/2),new V.MeshLambertMaterial({map:as}));rua.position.y=.002;rua.receiveShadow=true;root.add(rua);
// base da maquete
const base=box(root,0,-.55,0,35.2,.54,19.2,'#5d5448');base.castShadow=false;box(root,0,-.62,0,35.8,.07,19.8,'#8d867a');
const cal=tex(128,128,(g,W,H)=>{g.fillStyle='#b3b0a6';g.fillRect(0,0,W,H);sal(g,W,H,600,.05);g.fillStyle='#0002';g.fillRect(0,0,W,2);g.fillRect(0,0,2,H);g.fillStyle='#ffffff30';g.fillRect(2,2,W,1)});cal.repeat.set(28,28);
const hex=tex(128,128,(g,W,H)=>{g.fillStyle='#cfd5d2';g.fillRect(0,0,W,H);for(let r=-1;r<5;r++)for(let c=-1;c<5;c++){const cx=c*32+(r%2)*16,cy=r*28;g.fillStyle=`hsl(160,${6+rnd()*6}%,${80+rnd()*6}%)`;g.beginPath();for(let k=0;k<6;k++)g.lineTo(cx+17*Math.cos(k*PI/3+PI/6),cy+17*Math.sin(k*PI/3+PI/6));g.closePath();g.fill();g.strokeStyle='#aab3b0';g.lineWidth=1.5;g.stroke()}});hex.repeat.set(5,5);
const gra=tex(128,128,(g,W,H)=>{g.fillStyle='#78975c';g.fillRect(0,0,W,H);for(let k=0;k<900;k++){g.fillStyle=`hsla(${85+rnd()*25},${25+rnd()*18}%,${32+rnd()*18}%,.5)`;g.fillRect(rnd()*W,rnd()*H,2,2+rnd()*3)}});gra.repeat.set(6,6);
const gra2=gra.clone();gra2.needsUpdate=true;
for(const[cx,fut]of[[-8,0],[8,1]]){const s=sombra(new V.Mesh(UB,[mat('#b6b4ab'),mat('#b6b4ab'),new V.MeshLambertMaterial({map:cal}),mat('#b6b4ab'),mat('#b6b4ab'),mat('#b6b4ab')]));s.scale.set(14,.05,14);s.position.set(cx,.025,0);root.add(s);
const l=sombra(new V.Mesh(UB,[mat('#9a9a90'),mat('#9a9a90'),new V.MeshLambertMaterial({map:fut?gra2:gra}),mat('#9a9a90'),mat('#9a9a90'),mat('#9a9a90')]));l.scale.set(12,.02,12);l.position.set(cx,.06,0);root.add(l);
if(fut){const p=new V.Mesh(new V.PlaneGeometry(9.4,5.6).rotateX(-PI/2),new V.MeshLambertMaterial({map:hex}));p.position.set(cx,.0705,.35);p.receiveShadow=true;hex.repeat.set(9.4/1.5,5.6/1.5);root.add(p)}}
// faixas
const D=(x,z,w,d,c='#e9e6dc')=>{const o=new V.Mesh(UB,mat(c));o.scale.set(w,.004,d);o.position.set(x,.005,z);o.receiveShadow=true;root.add(o)};
for(const x of[-16,0,16])for(let z=-6.7;z<=6.8;z+=.55)if(x==0||Math.abs(x)==16)D(x,z,.05,.28,'#f2d15c');
for(const z of[-8,8])for(let x=-15;x<=15;x+=.55)if(Math.abs(x)%16>1.3&&Math.abs(x)%16<14.7)D(x,z,.28,.05,'#f2d15c');
for(const x0 of[-16,0,16])for(const z0 of[-8,8]){for(const[dx,dz]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x0+dx*1.35,nz=z0+dz*1.35;if(Math.abs(nx)>16.6||Math.abs(nz)>8.6)continue;for(let k=-3;k<=3;k++)if(dx)D(nx,z0+k*.26,.28,.13);else D(x0+k*.26,nz,.13,.28)}}}

/* ================= ERA ATUAL ================= */
const ga=new V.Group(),gf=new V.Group();ga.position.set(-8,Y0,0);gf.position.set(8,Y0,0);root.add(ga,gf);
function predioApto(g,x,z){const{b,w,d,h}=volume(g,{e:ESTILO.tijolo,bx:6,bz:4,fl:6,x,z,topo:'#8d8f8a'});parapeito(b,w,d,h);box(b,0,h-.045,0,w+.08,.045,d+.08,'#d9d5c8');
for(const f of[1,2,3,4,5])for(const bx of[-1.5,1.5]){const X=bx*BAY*1.0;box(b,X,f*FL-.005,d/2+.07,.36,.02,.14,'#b9b5aa');box(b,X,f*FL+.015,d/2+.135,.36,.09,.01,mat('#3d4248',{transparent:true,opacity:.55}));box(b,X,f*FL+.105,d/2+.135,.37,.012,.014,'#3d4248')}
for(let k=0;k<7;k++)arCond(b,(Math.floor(rnd()*6)-2.5)*BAY,Math.floor(rnd()*5)*FL+.05+FL*.0,d/2);
box(b,0,0,d/2+.1,.5,.025,.2,'#c9c6bd');box(b,-.0,.27,d/2+.03,.62,.03,.34,'#3d4a58');box(b,-.19,.0,d/2+.02,.025,.27,.025,'#3d4a58');box(b,.19,0,d/2+.02,.025,.27,.025,'#3d4a58');box(b,0,.02,d/2+.012,.3,.24,.012,'#243645');
caixaDagua(b,.55,h,-.3);antena(b,-.8,h,.3,.55);for(let k=0;k<3;k++)box(b,-.2+k*.18,h,-.4,.12,.07,.1,'#aab1b5');return b}
function predioComercial(g,x,z){const{b,w,d,h}=volume(g,{e:ESTILO.faixa,bx:8,bz:4,fl:4,x,z,topo:'#8d8f8a'});parapeito(b,w,d,h,'#cfccc3');
box(b,0,0,d/2+.01,w-.14,.3,.014,'#243645');box(b,0,.012,d/2+.013,w-.2,.28,.012,neon('#ffcf85',.6));for(const k of[-.6,0,.6])box(b,k*w/2,0,d/2+.016,.03,.3,.02,'#cfccc3');
box(b,0,.33,d/2+.14,w-.1,.03,.28,'#e8e5dc');placa(b,'FARMÁCIA',0,.37,d/2+.03,1.4,.2,'#1d6b4a','#ffffff');
for(let k=0;k<4;k++)box(b,-1+k*.58,h,-.2,.26,.1,.22,'#aab1b5');cil(b,1.3,h,.4,.1,.12,'#cfd4d6',10);antena(b,1.5,h,-.5,.4);for(let k=0;k<4;k++)arCond(b,(k-1.5)*BAY*2,2*FL+.05,d/2);return b}
function lojaEsquina(g,x,z){const e=estCasa('#e2c27a',false),{b,w,d,h}=volume(g,{e,bx:5,bz:4,fl:2,x,z,topo:'#8d8f8a'});parapeito(b,w,d,h,'#8a5a3c');
vitrine(b,-.35,.03,d/2+.008,1.2,.26);box(b,.7,.03,d/2+.008,.32,.28,.02,'#6b4a32');box(b,.7,.09,d/2+.02,.2,.12,.012,'#8aa5ba');toldo(b,-.35,.36,d/2,1.35);placa(b,'PADARIA',0,.5,d/2+.03,.8,.16,'#7a2f2a','#f6e7c8');
cil(b,.7,h,0,.08,.1,'#cfd4d6',10);for(let k=0;k<2;k++)arCond(b,(k?.5:-.6),FL+.05,d/2);return b}
function casa(g,x,z,cor,tel){const eF=estCasa(cor,true),eL=estCasa(cor,false);box(g,x,0,z,1.43,.05,1.43,'#9a978f');
const{b,w,d,h}=volume(g,{e:eF,eL,bx:3,bz:3,fl:2,x,y:.05,z,topo:cor});telhado(b,w,d,h,.4,cor,tel);
box(b,0,.3,d/2+.1,.52,.03,.22,'#e8e4da');box(b,-.23,0,d/2+.18,.02,.31,.02,'#e8e4da');box(b,.23,0,d/2+.18,.02,.31,.02,'#e8e4da');box(b,0,-.02,d/2+.17,.42,.03,.12,'#c9c6bd');box(b,0,-.05,d/2+.22,.42,.03,.06,'#bdbab2');
for(let k=-7;k<=7;k++)box(g,x+k*.1,0,z+.98,.016,.1,.016,'#f0ede4');box(g,x,.07,z+.98,1.45,.014,.016,'#f0ede4');
esf(g,x-.55,.08,z+.8,.1,.08,.1,'#3f7a3d',ICO);esf(g,x+.55,.08,z+.8,.09,.07,.09,'#4f8a45',ICO)}
function garagem(g,x,z){box(g,x,0,z,.8,.3,.9,'#d9d4c7');box(g,x,.3,z,.84,.025,.94,'#8d8f8a');box(g,x,0,z+.455,.6,.22,.012,'#9fa4a8')}
function blocoAtual(){const g=ga;
predioApto(g,-3.9,-5.0);predioComercial(g,.5,-5.0);lojaEsquina(g,4.6,-5.0);
const cs=['#eadbc0','#d9c4a0','#cfd8c0','#e3c7b0'],ts=['#a4472f','#8f3f2b','#b5523f','#7e3a2c'];
for(let k=0;k<4;k++)casa(g,-4.5+k*3,4.9,cs[k],ts[k]);garagem(g,-3.05,4.6);garagem(g,2.95,4.6);
// pátio: caminhos, fonte, canteiros
const cm='#d6ccb2';box(g,0,0,-.4,11.6,.012,.55,cm);box(g,0,0,-.4,.55,.012,6.8,cm);cil(g,0,0,-.4,.95,.014,cm,32);
cil(g,0,0,-.4,.62,.1,'#bdbab2',28);const ag=cil(g,0,.06,-.4,.55,.045,lustre('#4aa0c8',90),28);cil(g,0,.1,-.4,.07,.2,'#bdbab2',10);esf(g,0,.33,-.4,.06,.05,.06,'#bdbab2');
for(const[x,z,c]of[[-1.7,-1.5,'#e86a8a'],[1.7,-1.5,'#f2c84b'],[-1.7,.7,'#f2c84b'],[1.7,.7,'#e86a8a']]){box(g,x,0,z,.9,.04,.5,'#6a5a46');for(let k=0;k<14;k++)esf(g,x+(rnd()-.5)*.75,.07,z+(rnd()-.5)*.38,.04,.04,.04,rnd()<.7?c:'#fff')}
const arv=[[-4.4,-2.2,1.2],[4.5,-2.0,1.1],[-4.6,1.2,1.3],[4.6,1.4,1.2],[-2.6,2.6,1,],[2.6,2.5,1.1],[-5.4,-.4,.9],[5.4,-.6,.9],[0,2.9,1.15]];for(const[x,z,s]of arv)arvore(g,x,z,s);
banco(g,-1.5,-.95,0);banco(g,1.5,-.95,0);banco(g,-1.4,.55,PI);banco(g,1.4,.55,PI);
for(const x of[-4.5,-1.5,1.5,4.5])box(g,x+.0,0,3.6,1.2,.12,.16,'#3f7a3d');
for(const[x,z]of[[-2.2,-.4],[2.2,-.4],[0,-2.3],[0,1.5],[-5.2,-3.1],[5.2,-3.1]]){cil(g,x,0,z,.012,.5,'#2f3438',6);esf(g,x,.53,z,.035,.035,.035,brilho('#ffe29a',1.2));box(g,x,.46,z,.07,.012,.07,'#2f3438')}
for(const x of[-4.4,-1.5,1.5,4.4]){box(g,x,0,-3.3,1.1,.1,.14,'#3f7a3d')}
pessoa(g,-5,-.4,[[-5.4,-.4],[5.4,-.4]]);pessoa(g,0,-3,[[0,-3.4],[0,3.2]]);pessoa(g,1,-.4,[[-1,-.4],[3,-.4]]);pessoa(g,-3,-.4,[[-3.5,-.4],[-1,-.4]]);pessoa(g,0,1,[[0,.2],[0,2.4]]);
pessoa(g,-6.5,6.6,[[-6.8,6.5],[6.8,6.5]]);pessoa(g,5,6.6,[[6.5,6.5],[-6.8,6.5]]);pessoa(g,-6.55,0,[[-6.55,-6],[-6.55,6]]);
// rua: postes, fios, árvores de calçada
const px=[-6,0,6];for(const x of px){poste(g,x,6.55,0);poste(g,x,-6.55,PI)}
const W=ga.position.x,Z=Y0+.72;for(let i=0;i<2;i++){for(const dz of[-.0])for(const[ox,oy]of[[-.14,.0],[.14,.0]]){fio(W+px[i]+ox,Z,6.55,W+px[i+1]+ox,Z,6.55);fio(W+px[i]+ox,Z,-6.55,W+px[i+1]+ox,Z,-6.55)}}
for(const x of[-3,3,-5.4])arvore(g,x,6.55,.95);for(const x of[-5.6,5.4])arvore(g,x,-6.55,.95);for(const z of[-3,3])arvore(g,-6.5,z,.95);
cil(g,5.9,0,6.5,.025,.07,'#c0392b',8);
}

/* ================= ERA FUTURA ================= */
function torre(g,x,z){const b=new V.Group();b.position.set(x,0,z);g.add(b);const e=ESTILO.vidroF,N=14,pts=[];
for(let j=0;j<=N;j++)pts.push(new V.Vector2(.78+.14*Math.sin(j/N*PI*1.5+.4)-.22*(j/N)**2,j*FL));
const L=sombra(new V.Mesh(new V.LatheGeometry(pts,24),parede(e,12,N)));L.position.y=.5;b.add(L);
cil(b,0,0,0,1.28,.5,'#e6eaec',40);const bnd=cil(b,0,.18,0,1.3,.28,neon('#a6d3e0',.5),40);cil(b,0,.5,0,1.5,.04,'#f1f2ee',40);const rg=new V.Mesh(new V.TorusGeometry(1.45,.05,8,40).rotateX(PI/2),mat('#5fa35b'));rg.position.y=.55;b.add(rg);
for(const j of[5,9,12]){const r=pts[j].x;const t=sombra(new V.Mesh(new V.TorusGeometry(r+.04,.045,8,36).rotateX(PI/2),mat('#5fa35b')));t.position.y=.5+j*FL;b.add(t);const f=sombra(new V.Mesh(new V.TorusGeometry(r+.09,.012,6,36).rotateX(PI/2),mat('#f1f2ee')));f.position.y=.5+j*FL+.06;b.add(f)}
const top=.5+N*FL;cil(b,0,top,0,pts[N].x+.03,.05,'#4b5961',24);cil(b,0,top+.05,0,.2,.04,'#e6eaec',16);cil(b,0,top+.09,0,.012,.7,'#e6eaec',6);esf(b,0,top+.8,0,.035,.035,.035,neon('#ff5a5a',1.6));b.userData.faro=b.children[b.children.length-1];
for(let k=0;k<6;k++){const a=k/6*PI*2;arvore(b,Math.cos(a)*1.0,Math.sin(a)*1.0,.55,true)}return b}
function terracos(g,x,zBack){const e=ESTILO.branco,bxs=[9,8,7,6,5],bzs=[7,6,5,4,3];let top;
for(let i=0;i<5;i++){const w=bxs[i]*BAY,d=bzs[i]*BAY,zc=zBack+d/2;const v=volume(g,{e,bx:bxs[i],bz:bzs[i],fl:2,x,y:i*2*FL,z:zc,topo:i<4?'#6fb06a':'#dfe3e2'});
if(i<4){const dep=bzs[i]-bzs[i+1],zf=zBack+d;const dd=dep*BAY;
box(g,x,(i+1)*2*FL-.0,zBack+d-.02,w,.07,.02,mat('#cfe8ee',{transparent:true,opacity:.45}));box(g,x,(i+1)*2*FL+.065,zBack+d-.02,w,.012,.022,'#f1f2ee');
for(let k=0;k<3;k++)arvore(g,x-w*.3+k*w*.3,zBack+d-dd*.45,.4,true).position.y=(i+1)*2*FL;
for(let k=0;k<Math.round(w/.35);k++)esf(g,x-w/2+.2+k*.35,(i+1)*2*FL+.045,zBack+d-dd*.2,.07,.05,.06,'#7cc47a')}
top=v}
const y=10*FL;for(let k=0;k<2;k++)for(let m=0;m<4;m++){const p=sombra(new V.Mesh(UB,solarMat()));p.scale.set(.34,.014,.2);p.position.set(x-.4+m*.4,y+.08,zBack+.4+k*.4);p.rotation.x=-.4;g.add(p);}
cil(g,x+.7,y,zBack+.8,.012,.35,'#e6eaec',6);const t=cil(g,x+.7,y+.35,zBack+.8,.07,.12,'#9aa3a7',8);t.userData.giro=1;turbinas.push(t)}
const turbinas=[];let _sm;function solarMat(){return _sm||(_sm=new V.MeshPhongMaterial({shininess:100,specular:'#9fc0e0',map:(()=>{const t=tex(64,64,g=>{g.fillStyle='#1f3f6e';g.fillRect(0,0,64,64);g.strokeStyle='#7f9fc8';g.lineWidth=1;for(let k=0;k<=64;k+=16){g.beginPath();g.moveTo(k,0);g.lineTo(k,64);g.moveTo(0,k);g.lineTo(64,k);g.stroke()}});t.repeat.set(3,2);return t})()}))}
function galpaoVerde(g,x,z){const e=ESTILO.vidroF,{b,w,d,h}=volume(g,{e,bx:10,bz:5,fl:2,x,z,topo:'#7fbf73'});
box(b,0,h,0,w-.1,.05,d-.1,'#e8ece9');for(let k=0;k<6;k++)box(b,-w/2+.2+k*.2,h+.05,d*.2,.17,.02,d*.5,pick(['#6fb06a','#5f9f63','#86bd6f','#78a85f']));
for(let k=0;k<5;k++){const p=sombra(new V.Mesh(UB,solarMat()));p.scale.set(.5,.014,.3);p.position.set(-w/2+.8+k*.62,h+.1,-d*.22);p.rotation.x=-.32;b.add(p)}
for(let k=0;k<3;k++)box(b,-w/2+.6+k*1.5,h+.05,d*.38,.36,.08,.2,mat('#cfe8ee',{transparent:true,opacity:.6}));
for(const k of[.15,.85])arvore(b,-w/2+w*k,d*.4,.45,true).position.y=h+.05;
box(b,0,h-.1,d/2+.16,w+.1,.04,.34,'#f1f2ee');for(let k=0;k<=4;k++)cil(b,-w/2+.1+k*(w-.2)/4,0,d/2+.28,.012,h-.1,'#e6eaec',6);
placa(b,'ECOMERCADO',0,h-.17,d/2+.02,1.5,.16,'#f1f2ee','#2f7d52');return b}
function estufa(g,x,z){const b=new V.Group();b.position.set(x,0,z);g.add(b);cil(b,0,0,0,1.1,.06,'#e6eaec',40);
const gl=new V.MeshStandardMaterial({color:'#cfe8ee',roughness:.08,metalness:.1,transparent:true,opacity:.32,envMap:env,envMapIntensity:1});gl.userData.std=1;emis.push(gl);
const d=sombra(new V.Mesh(new V.SphereGeometry(1.05,28,14,0,PI*2,0,PI/2),gl));d.position.y=.06;d.castShadow=false;b.add(d);
for(let k=0;k<8;k++){const a=new V.Mesh(new V.TorusGeometry(1.05,.012,5,30,PI).rotateY(0),mat('#f1f2ee'));a.rotation.y=k*PI/8;a.position.y=.06;b.add(a)}
for(let k=0;k<7;k++){const a=rnd()*PI*2,r=rnd()*.7;arvore(b,Math.cos(a)*r,Math.sin(a)*r,.7,true).position.y=.06}
for(let k=0;k<26;k++){const a=rnd()*PI*2,r=.2+rnd()*.7;esf(b,Math.cos(a)*r,.1,Math.sin(a)*r,.05,.04,.05,pick(['#e86a8a','#f2c84b','#ffffff','#9b7be0']))}return b}
function passarela(g,x1,x2,y,z){const L=x2-x1,b=new V.Group();b.position.set((x1+x2)/2,y,z);g.add(b);
const gl=new V.MeshStandardMaterial({color:'#bfe3ee',roughness:.1,metalness:.2,transparent:true,opacity:.4,envMap:env});gl.userData.std=1;emis.push(gl);
const t=new V.Mesh(new V.CylinderGeometry(.1,.1,L,18,1,true).rotateZ(PI/2),gl);t.castShadow=false;b.add(t);box(b,0,-.1,0,L,.025,.17,'#f1f2ee');box(b,0,-.1,0,L,.0,.0,'#f1f2ee');
for(let k=0;k<=6;k++){const r=new V.Mesh(new V.TorusGeometry(.1,.01,5,16).rotateY(PI/2),mat('#f1f2ee'));r.position.x=-L/2+k*L/6;b.add(r)}
box(b,0,-.085,0,L-.1,.008,.07,neon('#bff2f7',.8));cil(g,x1+L*.5,0,z,.04,y-.1,'#e6eaec',8)}
function monotrilho(g,z,y){const b=new V.Group();g.add(b);box(b,0,y,z,14,.09,.11,'#e6eaec');box(b,0,y+.09,z,14,.012,.04,neon('#6fd0d8',.7));
for(const x of[-6.4,-3.2,0,3.2,6.4]){cil(b,x,0,z,.035,y,'#e6eaec',8);box(b,x,y-.03,z,.04,.04,.3,'#e6eaec')}
const p=new V.Group();p.position.set(-6,y-.2,z);g.add(p);const L=lustre('#f1f2ee',90);esf(p,0,0,0,.5,.1,.14,L);esf(p,0,.01,0,.46,.036,.143,neon('#bff2f7',.9));esf(p,.16,.012,0,.17,.085,.146,L);esf(p,-.3,0,0,.15,.08,.136,L);box(p,-.15,.09,0,.02,.07,.02,'#9aa3a7');box(p,.15,.09,0,.02,.07,.02,'#9aa3a7');box(p,0,.14,0,.5,.02,.05,'#e6eaec');pod=p}
let pod;const drones=[];
function drone(g,cx,cz,y,r,v){const d=new V.Group();g.add(d);esf(d,0,0,0,.05,.02,.05,lustre('#f1f2ee',90));box(d,0,-.025,0,.03,.015,.03,neon('#ff9a5a',1.4));
for(const[dx,dz]of[[1,1],[-1,1],[1,-1],[-1,-1]]){box(d,dx*.045,.0,dz*.045,.06,.006,.006,'#9aa3a7',dx*dz*PI/4);cil(d,dx*.07,.01,dz*.07,.035,.004,mat('#3a4a53',{transparent:true,opacity:.6}),12)}
drones.push({d,cx,cz,y,r,v,t:rnd()*9})}
function blocoFuturo(){const g=gf;
torre(g,-3.4,-3.7);terracos(g,3.2,-5.9);passarela(g,-2.5,1.95,1.75,-3.9);galpaoVerde(g,-2.4,4.35);estufa(g,3.8,4.2);monotrilho(g,.9,1.65);
// praça: espelho d'água, bancos, árvores, postes
const ag=sombra(new V.Mesh(gcil(40),new V.MeshStandardMaterial({color:'#2f7f9c',roughness:.06,metalness:.35,envMap:env,envMapIntensity:.8})));ag.userData.std=1;emis.push(ag.material);ag.material.userData.std=1;ag.scale.set(2.4,.03,1.2);ag.position.set(.3,.075,1.55);ag.castShadow=false;g.add(ag);
const bd=new V.Mesh(new V.TorusGeometry(.5,.025,6,48).rotateX(PI/2),mat('#f1f2ee'));bd.scale.set(2.4,1.6,1.2);bd.position.set(.3,.075,1.55);bd.castShadow=true;g.add(bd);
for(const[x,z,r]of[[-3.6,1.3,0],[1.3,3.0,PI],[-1.2,2.8,PI],[4.4,-.6,-PI/2]])banco(g,x,z,r,true);
for(const[x,z,s]of[[-5.2,.0,1.1],[-5.0,2.8,1],[5.3,-1.1,1.1],[5.3,1.6,1],[1.0,-1.0,.95],[-1.9,.3,.9]])arvore(g,x,z,s,true);
for(const[x,z]of[[-4.5,-.9],[-1.6,-1.3],[2.2,-1.2],[5.5,.9],[-5.5,3.6],[.3,-.1]])poste(g,x,z,0,true);
for(let k=0;k<3;k++)drone(g,[-1,2.5,5][k],[-.5,.8,-1][k],[2.6,2.2,3.1][k],.7+k*.2,.5+k*.22);
for(const x of[-6,0,6]){poste(g,x,6.55,0,true);poste(g,x,-6.55,PI,true)}for(const x of[-3,3.5])arvore(g,x,6.55,.95,true);
pessoa(g,-4,.3,[[-5.5,.3],[-1.2,.3]]);pessoa(g,2,.4,[[0,.4],[5.5,.4]]);pessoa(g,-.6,3.6,[[-3,3.6],[1.5,3.6]]);pessoa(g,0,-1.5,[[-2,-1.5],[2.5,-1.5]]);pessoa(g,-6.5,2,[[-6.55,-6],[-6.55,6]]);pessoa(g,4.8,2.7,[[4.8,2.4],[4.8,5.4]]);
}

/* ---------- montagem ---------- */
chao();blocoAtual();blocoFuturo();frota(-8,8,0,4);frota(8,8,1,4);

/* ---------- hora do dia, câmera e passe de miniatura ---------- */
const cor=h=>new V.Color(h),lerp=(a,b,t)=>a.clone().lerp(b,t);
const CEU={noite:cor('#141d36'),dia:cor('#b4d2e6'),ouro:cor('#efb993')},SOL={dia:cor('#fff1d6'),ouro:cor('#ffac62')};
let hora=12,claro=1,fx=true,gira=false;
function setHora(h){hora=h;claro=clamp(Math.sin((h-5)/15*PI)*2,0,1);const ouro=Math.max(0,1-Math.min(Math.abs(h-6.5),Math.abs(h-18.5))/2);
sc.background.copy(lerp(lerp(CEU.noite,CEU.dia,claro),CEU.ouro,ouro*.8));sc.fog.color.copy(sc.background);
sun.color.copy(lerp(SOL.dia,SOL.ouro,ouro));sun.intensity=.1+.62*claro;sun.position.set(Math.sin((h-12)/7)*30,34,18);sun.target.position.set(0,0,0);
hemi.color.copy(lerp(cor('#7f93c8'),cor('#dcebff'),claro));hemi.intensity=.34+.12*claro;
for(const m of emis){m.emissiveIntensity=(1-claro)*.8*(m.userData.k??1);if(m.userData.std&&m.envMapIntensity!==undefined)m.envMapIntensity=.2+.8*claro}
for(const m of luzes)m.color.copy(m.userData.base).multiplyScalar((.3+.7*(1-claro))*m.userData.k)}
let yaw=.5,pit=.6,dist=40,tx=0,tz=0,A={yaw,pit,dist,tx,tz};
const VISTAS={1:{tx:0,dist:40},2:{tx:-8,dist:21},3:{tx:8,dist:21}};
function ver(n){const v=VISTAS[n];A.tx=v.tx;A.dist=v.dist;A.tz=0}
function pose(y,p,d){if(y!=null)A.yaw=y;if(p!=null)A.pit=p;if(d!=null)A.dist=d}
let tela;const tam=new V.Vector2(),zero=new V.Vector2(),fxCam=new V.OrthographicCamera(-1,1,1,-1,0,1),fxCena=new V.Scene();
const fxMat=new V.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{t:{value:null},px:{value:new V.Vector2()},noite:{value:0}},
vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
fragmentShader:`uniform sampler2D t;uniform vec2 px;uniform float noite;varying vec2 v;
void main(){vec3 c=texture2D(t,v).rgb,borr=c,luz=vec3(0.);float f=smoothstep(.2,.5,abs(v.y-.48)),corte=mix(.93,.6,noite);
for(int i=0;i<12;i++){float a=float(i)*2.39996,r=sqrt((float(i)+.5)/12.);vec2 d=vec2(cos(a),sin(a))*r*px;
borr+=texture2D(t,v+d*5.*f).rgb;luz+=max(texture2D(t,v+d*9.).rgb-corte,0.);}
c=mix(c,borr/13.,f)+luz/12.*mix(.4,1.5,noite);
c=mix(vec3(dot(c,vec3(.299,.587,.114))),c,1.12);c*=1.-.22*smoothstep(.4,.85,distance(v,vec2(.5)));
gl_FragColor=vec4(c,1.);}`});
fxCena.add(new V.Mesh(new V.PlaneGeometry(2,2),fxMat));
sc.onAfterRender=()=>{if(!fx)return;rd.getDrawingBufferSize(tam);
if(!tela||tela.image.width!=tam.x||tela.image.height!=tam.y){if(tela)tela.dispose();tela=new V.DataTexture(new Uint8Array(tam.x*tam.y*3),tam.x,tam.y,V.RGBFormat);tela.minFilter=tela.magFilter=V.LinearFilter;tela.needsUpdate=true}
rd.copyFramebufferToTexture(zero,tela);fxMat.uniforms.t.value=tela;fxMat.uniforms.px.value.set(rd.getPixelRatio()/tam.x,rd.getPixelRatio()/tam.y);fxMat.uniforms.noite.value=1-claro;rd.render(fxCena,fxCam)};

/* ---------- animação ---------- */
let W0,H0,T0=0,tempo=0;
function frame(now){const dt=Math.min(.05,(now-T0)/1000||0);T0=now;tempo+=dt;
if(W0!=innerWidth||H0!=innerHeight){W0=innerWidth;H0=innerHeight;rd.setSize(W0,H0,false);cam.aspect=W0/H0;cam.updateProjectionMatrix()}
for(const o of veiculos){o.s+=o.v*dt;const[x,z,dx,dz]=o.lp.en(o.s);o.c.position.set(x,.012,z);o.c.rotation.y=-Math.atan2(dz,dx)}
for(const w of andarilhos){w.t+=dt*w.v;const[a,b]=w.p,L=Math.hypot(b[0]-a[0],b[1]-a[1])||1,s=(w.t*1)%(2*L),u=s<L?s/L:2-s/L,dir=s<L?1:-1;
w.a.position.set(a[0]+(b[0]-a[0])*u,Math.abs(Math.sin(w.t*60))*.006,a[1]+(b[1]-a[1])*u);w.a.rotation.y=Math.atan2(-(b[1]-a[1])*dir,(b[0]-a[0])*dir)-PI/2*0}
for(const d of drones){d.t+=dt*d.v;d.d.position.set(d.cx+Math.cos(d.t)*d.r,d.y+Math.sin(d.t*2.1)*.05,d.cz+Math.sin(d.t)*d.r*.7);d.d.rotation.y=-d.t+PI;d.d.rotation.z=Math.cos(d.t)*.05}
if(pod){const T=(tempo*.09)%2,u=T<1?T:2-T,e=u*u*(3-2*u);pod.position.x=-6+12*e}
for(const t of turbinas)t.rotation.y+=dt*3;
cam.near=1;yaw=A.yaw;if(gira)A.yaw+=dt*.12;
const k=1-Math.pow(.001,dt);yaw+=(A.yaw-yaw)*0;pit+=(A.pit-pit)*k;dist+=(A.dist-dist)*k;tx+=(A.tx-tx)*k;tz+=(A.tz-tz)*k;
const c=Math.cos(pit)*dist;cam.position.set(tx+c*Math.sin(yaw),Math.sin(pit)*dist+.4,tz+c*Math.cos(yaw));cam.lookAt(tx,.9,tz);
rd.render(sc,cam);requestAnimationFrame(frame)}

/* ---------- controles ---------- */
const cv=$('c');let pt=null;
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pt={x:e.clientX,y:e.clientY,b:e.button}};
cv.onpointermove=e=>{if(!pt)return;const dx=e.clientX-pt.x,dy=e.clientY-pt.y;pt.x=e.clientX;pt.y=e.clientY;A.yaw-=dx*.006;A.pit=clamp(A.pit+dy*.004,.25,1.45)};
cv.onpointerup=cv.onpointercancel=()=>pt=null;cv.oncontextmenu=e=>e.preventDefault();
cv.onwheel=e=>{e.preventDefault();A.dist=clamp(A.dist*(e.deltaY>0?1.1:.9),8,90)};
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(k=='o')fx=!fx;if(k=='r')gira=!gira;if(k=='1'||k=='2'||k=='3')ver(+k);if(k=='n')setHora(hora<17?18.3:hora<20?22:12)});
document.querySelectorAll('button').forEach(b=>b.onclick=()=>{const d=b.dataset;if(d.v)ver(+d.v);if(d.h)setHora(+d.h);if(d.fx)fx=!fx;if(d.g)gira=!gira});
window.amostra={setHora,ver,pose,fx:v=>fx=v,get yaw(){return A.yaw},tempo:()=>tempo};
setHora(12);ver(1);yaw=A.yaw;pit=A.pit;dist=A.dist;tx=A.tx;tz=A.tz;requestAnimationFrame(frame);
