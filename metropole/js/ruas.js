// ruas em 3D: asfalto texturizado, calçadas com meio-fio, canteiros, árvores, luz dos postes e veículos modelados
{const aniso=rd.capabilities.getMaxAnisotropy();
const semente=rnd(77),tex=(w,draw)=>{const c=document.createElement('canvas');c.width=c.height=w;draw(c.getContext('2d'),w);const t=new V.CanvasTexture(c);t.anisotropy=aniso;return t};
const grao=(g,x,y,s,n,a)=>{for(let k=0;k<n;k++){g.fillStyle=semente()<.5?`rgba(255,255,255,${a})`:`rgba(0,0,0,${a*1.6})`;g.fillRect(x+semente()*(s-2),y+semente()*(s-2),1+semente()*2,1+semente()*2)}};
// atlas 4x4: um desenho por combinação de ligações (1 norte, 2 sul, 4 oeste, 8 leste)
const GIRO=[0,PI,-PI/2,PI/2];
const atlas=tipo=>tex(1024,g=>{for(let m=0;m<16;m++){const x=m%4*256,y=(m>>2)*256,lig=[0,1,2,3].filter(k=>m>>k&1),cruza=lig.length>2;
g.save();g.beginPath();g.rect(x,y,256,256);g.clip();g.fillStyle=['','#8d7251','#4a4e53','#3d4146'][tipo];g.fillRect(x,y,256,256);grao(g,x,y,256,tipo==1?2600:1700,.07);
const braco=(k,f)=>{g.save();g.translate(x+128,y+128);g.rotate(GIRO[k]);f();g.restore()},r=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(a,b,w,h)};
for(const k of lig)braco(k,()=>{
if(tipo==1){for(const s of[-52,30])r('#5f4a3266',s,-128,22,150);return}
const meia=tipo==2?84:97;for(const s of[-meia/2,meia/2])r('#00000024',s-17,-128,34,150);
if(cruza){for(let a=-meia+10;a<meia-12;a+=27)r('#e9e9e4',a,-124,15,44);r('#e9e9e4',4,-72,meia-8,7);return}
if(tipo==2){for(let b=-118;b<0;b+=64)r('#efc24a',-4,b,8,36);for(const s of[-meia,meia-5])r('#d9d9d499',s,-128,5,134)}
else{for(const s of[-13,7])r('#efc24a',s,-128,6,134);for(let b=-118;b<0;b+=64)for(const s of[-56,50])r('#e9e9e4',s,b,6,32);for(const s of[-meia,meia-6])r('#e9e9e4',s,-128,6,134)}});
if(tipo==1){for(let k=0;k<90;k++){const a=semente()*4|0;if(!(m>>a&1))braco(a,()=>r('#6f8f4a',semente()*250-125,-128+semente()*20,3+semente()*7,3+semente()*7))}}
else if(m%5==3){g.fillStyle='#2c2f33';g.beginPath();g.arc(x+168,y+150,15,0,7);g.fill();g.strokeStyle='#6a6e72';g.lineWidth=3;g.stroke()}
g.restore()}});
const laje=tex(256,g=>{g.fillStyle='#b9b4a8';g.fillRect(0,0,256,256);for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.fillStyle=`hsl(40,9%,${66+semente()*9}%)`;g.fillRect(x*64+2,y*64+2,61,61)}grao(g,0,0,256,1800,.08)});laje.wrapS=laje.wrapT=V.RepeatWrapping;
const malha=(o,sombra=true)=>{const m=new V.Mesh(new V.BufferGeometry(),new V.MeshPhongMaterial({shininess:6,specular:'#1a1d20',...o}));m.receiveShadow=true;m.castShadow=sombra;m.frustumCulled=false;grupo.add(m);return m};
const grupo=new V.Group();sc.add(grupo);
const pista=[1,2,3].map(t=>malha({map:atlas(t),shininess:t==1?2:14,polygonOffset:true,polygonOffsetFactor:-2},false));
const calcada=malha({map:laje}),guia=malha({color:'#dcd9cf'}),grama=malha({color:'#5f8f45'});
// junta caixas e peças coloridas numa geometria só
function peca(lista){const p=[],n=[],c=[],cor=new V.Color();for(const[geo,col]of lista){const g=geo.index?geo.toNonIndexed():geo;cor.set(col);p.push(...g.attributes.position.array);n.push(...g.attributes.normal.array);for(let k=0;k<g.attributes.position.count;k++)c.push(cor.r,cor.g,cor.b)}
const o=new V.BufferGeometry();for(const[nome,a]of[['position',p],['normal',n],['color',c]])o.setAttribute(nome,new V.Float32BufferAttribute(a,3));return o}
const cx=(w,h,d,x,y,z)=>new V.BoxGeometry(w,h,d).translate(x,y,z),cil=(a,b,h,x,y,z)=>new V.CylinderGeometry(a,b,h,7).translate(x,y,z),bola=(r,x,y,z)=>new V.IcosahedronGeometry(r,r>.1?1:0).translate(x,y,z);
const rodas=(x,z,r)=>[-x,x].flatMap(a=>[-z,z].map(b=>[new V.CylinderGeometry(r,r,.03,10).rotateX(PI/2).translate(a,r,b),'#15161a']));
const carroG=peca([[cx(.34,.055,.17,0,.058,0),'#fff'],[cx(.19,.05,.156,-.015,.11,0),'#27384a'],[cx(.15,.014,.152,-.02,.14,0),'#fff'],[cx(.012,.05,.158,-.015,.11,0),'#fff'],[cx(.345,.014,.174,0,.038,0),'#555a60'],...rodas(.11,.08,.032)]);
cars.geometry=carroG;vm.geometry=carroG.clone().scale(1.4,1.45,1.3);
bus.geometry=peca([[cx(.7,.2,.26,0,.14,0),'#fff'],[cx(.64,.07,.266,0,.17,0),'#27384a'],[cx(.706,.07,.22,0,.17,0),'#27384a'],[cx(.62,.025,.22,0,.253,0),'#ddd'],...rodas(.23,.125,.042)]);
const lataria=new V.MeshPhongMaterial({vertexColors:true,shininess:70,specular:'#667788'});for(const m of[cars,vm,bus])m.material=lataria;
// árvores de calçada e postes
const arv=inst(peca([[cil(.012,.018,.16,0,.08,0),'#8a6648'],[bola(.11,0,.23,0),'#fff'],[bola(.08,.05,.3,.02),'#fff'],[bola(.07,-.05,.29,-.03),'#ddd']]),24000);meshes.pop();
arv.material=new V.MeshLambertMaterial({vertexColors:true});arv.castShadow=arv.receiveShadow=true;grupo.add(arv);
post.geometry=peca([[cil(.6,.6,.08,0,.04,0),'#fff'],[cil(.22,.34,1,0,.5,0),'#fff'],[cil(1.9,1.2,.09,0,1.14,0),'#fff']]);post.material=new V.MeshPhongMaterial({vertexColors:true});
// poça de luz dos postes à noite
const halo=tex(64,g=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#ffd58a');r.addColorStop(1,'#000');g.fillStyle=r;g.fillRect(0,0,64,64)});
const pocas=inst(flat(1.7,1.7),12000);meshes.pop();pocas.material=new V.MeshBasicMaterial({map:halo,blending:V.AdditiveBlending,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4});grupo.add(pocas);
function monta(){const buf=()=>({p:[],n:[],u:[]}),P=[buf(),buf(),buf()],C=buf(),G=buf(),M=buf();
const quad=(b,v,nx,ny,nz,uv)=>{for(const k of[0,1,2,0,2,3]){b.p.push(...v[k]);b.n.push(nx,ny,nz);b.u.push(...uv[k])}};
const topo=(b,x,z,X,Z,y,uv=[[x,z],[x,Z],[X,Z],[X,z]])=>quad(b,[[x,y,z],[x,y,Z],[X,y,Z],[X,y,z]],0,1,0,uv);
const bloco=(b,x,z,X,Z,h)=>{const u=[[0,0],[1,0],[1,.1],[0,.1]];topo(b,x,z,X,Z,h);
quad(b,[[x,0,Z],[X,0,Z],[X,h,Z],[x,h,Z]],0,0,1,u);quad(b,[[X,0,z],[x,0,z],[x,h,z],[X,h,z]],0,0,-1,u);quad(b,[[X,0,Z],[X,0,z],[X,h,z],[X,h,Z]],1,0,0,u);quad(b,[[x,0,z],[x,0,Z],[x,h,Z],[x,h,z]],-1,0,0,u)};
arv.n=pocas.n=0;
for(let i=0;i<T;i++){const t=road[i];if(!t)continue;const gx=i%N,gy=i/N|0,x=gx-H2,z=gy-H2;
const m=(gy&&road[i-N]?1:0)|(gy<N-1&&road[i+N]?2:0)|(gx&&road[i-1]?4:0)|(gx<N-1&&road[i+1]?8:0);
const u=(m%4+.004)/4,U=(m%4+.996)/4,v=1-((m>>2)+.004)/4,w=1-((m>>2)+.996)/4;
topo(P[t-1],x,z,x+1,z+1,.006,[[u,v],[u,w],[U,w],[U,v]]);
if((gx+gy)%3==0&&t>1)putRaw(pocas,x+.85,.05,z+.85,1,1,1,'#ffffff');
if(t==1)continue;
const L=t==2?.17:.12,agua=terr[i]==1,h=.045;
// lados sem rua viram calçada com meio-fio; cantos fechados completam as esquinas
const lados=[[1,x,z,x+1,z+L,x,z+L-.025,x+1,z+L],[2,x,z+1-L,x+1,z+1,x,z+1-L,x+1,z+1-L+.025],[4,x,z,x+L,z+1,x+L-.025,z,x+L,z+1],[8,x+1-L,z,x+1,z+1,x+1-L,z,x+1-L+.025,z+1]];
for(const[bit,a,b,c,d,e,f,g,k]of lados)if(!(m&bit)){bloco(C,a,b,c,d,h);bloco(M,e,f,g,k,h+.008);
if(agua){const ew=bit>2,px=ew?(bit==4?a:c-.03):a,pz=ew?b:(bit==1?b:d-.03);bloco(M,px,pz,ew?px+.03:c,ew?d:pz+.03,.14)}
else{const r=(i*31+bit*17)%11;if(r<7){const o=(r%3-1)*.24-.08,ew=bit>2;putRaw(arv,ew?(bit==4?x+.075:x+.925):x+.5+o,h,ew?z+.5+o:(bit==1?z+.075:z+.925),1,.85+r*.05,1,['#5c9a46','#4b8a3c','#72a94f','#8aae4a'][(i+bit)%4],i%6)}}}
for(const[a,b,bits]of[[0,0,5],[1,0,9],[0,1,6],[1,1,10]])if((m&bits)==bits){const px=x+a*(1-L),pz=z+b*(1-L);bloco(C,px,pz,px+L,pz+L,h)}
// canteiro central da avenida
if(t==3&&(m==3||m==12)){const ns=m==3,q=(l,c)=>ns?[x+.5-l,z+c,x+.5+l,z+1-c]:[x+c,z+.5-l,x+1-c,z+.5+l];bloco(M,...q(.05,.08),.03);bloco(G,...q(.034,.096),.042);
if(i%2)putRaw(arv,x+.5,.02,z+.5,.55,.7,.55,'#4f8f40',i%6)}}
const enche=(mesh,b)=>{const g=new V.BufferGeometry();g.setAttribute('position',new V.Float32BufferAttribute(b.p,3));g.setAttribute('normal',new V.Float32BufferAttribute(b.n,3));g.setAttribute('uv',new V.Float32BufferAttribute(b.u,2));mesh.geometry.dispose();mesh.geometry=g};
pista.forEach((m,k)=>enche(m,P[k]));enche(calcada,C);enche(guia,M);enche(grama,G);done(arv);done(pocas)}
// refaz só quando as ruas mudam; some nos mapas de dados
let antes,q=0;const olha=()=>{requestAnimationFrame(olha);if(!road)return;
grupo.visible=!ov;pocas.material.opacity=.55*(1-claro);pocas.visible=claro<.99;
if(q++%8)return;let h=0;for(let i=0;i<T;i++)if(road[i])h=(Math.imul(h,31)+i*8+road[i]*2+(terr[i]==1))|0;if(h!==antes){antes=h;monta()}};
requestAnimationFrame(olha)}
