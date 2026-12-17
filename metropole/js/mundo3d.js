const cv=$('c'),V=THREE,PI=Math.PI,H2=N/2;
const rd=new V.WebGLRenderer({canvas:cv,antialias:true}),sc=new V.Scene(),cam=new V.PerspectiveCamera(45,1,1,900);
sc.background=new V.Color();sc.fog=new V.Fog(0,120,380);
const sun=new V.DirectionalLight('#fff0cc',.7);sun.position.set(60,100,30);sc.add(sun,new V.HemisphereLight('#fff','#465a46',.7));
const TC=['#86b56a','#3f93c4','#6a9c55','#55564f','#b8845a','#83689a'],ZC=['','#4caf50','#3f7fd9','#e0b020'];
const tc=document.createElement('canvas');tc.width=tc.height=N*8;const q=tc.getContext('2d'),tex=new V.CanvasTexture(tc);q.setTransform(2,0,0,2,0,0);tex.magFilter=V.LinearFilter;tex.anisotropy=8;
const flat=(w,h)=>new V.PlaneGeometry(w,h).rotateX(-PI/2);
sc.add(new V.Mesh(flat(N,N),new V.MeshLambertMaterial({map:tex})));
function ground(){for(let i=0;i<T;i++){const x=i%N*4,y=(i/N|0)*4,r=road[i],z=zone[i];
q.fillStyle=r?['','#a98e68','#687076','#343b41'][r]:TC[terr[i]];q.fillRect(x,y,4,4);
if(r==3){q.fillStyle='#f2d15c';q.fillRect(x+1,y+1,2,2)}else if(z&&!lvl[i]){q.globalAlpha=.5;q.fillStyle=ZC[z];q.fillRect(x,y,4,4);q.globalAlpha=1}
if(ov&&cov[i]&ov){q.fillStyle=ov==64?'#b0209099':'#ffe60088';q.fillRect(x,y,4,4)}}
// mapa de trânsito
if(ov==256)for(let i=0;i<T;i++)if(road[i]){let f=0;for(const k of[i,i-1,i+1,i-N,i+N])f+=flow[k]||0;f/=road[i]*road[i];q.fillStyle=f>150?'#e33':f>50?'#fb0':'#3c5';q.fillRect(i%N*4,(i/N|0)*4,4,4)}
// detalhes das ruas e margens (só no mapa normal)
if(!ov)for(let i=0;i<T;i++){const x=i%N*4,y=(i/N|0)*4,r=road[i],h=i*7919%101,E=[[i-N,x,y,4,.6],[i+N,x,y+3.4,4,.6],[i-1,x,y,.6,4],[i+1,x+3.4,y,.6,4]];
if(r){q.fillStyle=['','#a98e68','#6b7076','#3a3f45'][r];q.fillRect(x,y,4,4);if(r>1){q.fillStyle='#c4c2b8';for(const[n,...a]of E)if(!road[n])q.fillRect(...a);q.fillStyle=r==3?'#f2c84b':'#e6e6e6';if(road[i-1]||road[i+1])q.fillRect(x+.8,y+1.85,2.4,.3);if(road[i-N]||road[i+N])q.fillRect(x+1.85,y+.8,.3,2.4)}}
else if(terr[i]!=1){q.fillStyle='#d9c98c';for(const[n,...a]of E)if(terr[n]==1)q.fillRect(...a);q.fillStyle=h%2?'#ffffff1c':'#00000018';q.fillRect(x+h%3,y+h*3%3,1.5,1.5);q.fillRect(x+h*7%3,y+h%2*2,1,1)}}
tex.needsUpdate=true}
const D=new V.Object3D(),C=new V.Color(),meshes=[];
function inst(geo,max){const m=new V.InstancedMesh(geo,new V.MeshLambertMaterial(),max);m.setColorAt(0,C);m.max=max;m.n=0;m.frustumCulled=false;sc.add(m);meshes.push(m);return m}
const up1=g=>g.translate(0,.5,0);
const box=inst(up1(new V.BoxGeometry(1,1,1)),60000),roof=inst(up1(new V.ConeGeometry(.71,1,4).rotateY(PI/4)),20000),cyl=inst(up1(new V.CylinderGeometry(.5,.5,1,10)),8000),cone=inst(up1(new V.ConeGeometry(.5,1,6)),30000),ball=inst(up1(new V.SphereGeometry(.5,10,8)),8000),cars=inst(up1(new V.BoxGeometry(.34,.16,.18)),600);
function putRaw(m,x,y,z,sx,sy,sz,col,ry=0){if(m.n>=m.max)return;D.position.set(x,y,z);D.scale.set(sx,sy,sz);D.rotation.set(0,ry,0);D.updateMatrix();m.setMatrixAt(m.n,D.matrix);m.setColorAt(m.n++,C.set(col))}
// caixas grandes viram prédio com janelas; as altas ganham cobertura
function put(m,x,y,z,sx,sy,sz,col,ry){if(m!==box||sy<.35||sx<.4||sz<.3)return putRaw(m,x,y,z,sx,sy,sz,col,ry);putRaw(win,x,y,z,sx,sy,sz,col,ry);if(sy>1.2){putRaw(box,x,y+sy,z,sx*1.07,.07,sz*1.07,'#e8e8e2');putRaw(box,x+sx*.18,y+sy,z-sz*.15,sx*.3,.25,sz*.25,'#87929b')}}
function done(m){m.count=m.n;m.instanceMatrix.needsUpdate=m.instanceColor.needsUpdate=true}
const icons=new V.Group(),mats={};sc.add(icons);
function icon(t){if(!mats[t]){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.font='48px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t,32,36);mats[t]=new V.SpriteMaterial({map:new V.CanvasTexture(c)})}return new V.Sprite(mats[t])}
function model(a){const b=B[bld[a]-1],s=b.s,n=b.name,x=a%N-H2+s/2,z=(a/N|0)-H2+s/2,c=b.col;
const P=(m,dx,y,dz,w,h,d,col=c)=>put(m,x+dx*s,y,z+dz*s,w,h,d,col);let top=1+s*.4;
P(box,0,0,0,s*.94,.12,s*.94,/Praça|Parque|Zoo|Cemit/.test(n)?'#4e9a48':'#b9b9b0');
if(/eólica/.test(n)){P(cyl,0,0,0,.14,4,.14,'#eee');P(box,0,3.9,0,2.4,.12,.08,'#fff');P(box,0,2.8,0,.1,2.3,.08,'#fff');top=5}
else if(/solar/i.test(n))for(let k=-1;k<2;k++)P(box,0,.2,k*.28,s*.82,.12,s*.18,'#24528c');
else if(/nuclear/.test(n)){P(cyl,-.22,0,-.15,s*.32,3,s*.32,'#ddd');P(cyl,.22,0,-.15,s*.32,3,s*.32,'#ddd');P(ball,0,0,.22,s*.4,1.8,s*.4,'#9c9');top=4}
else if(/Caixa|mirante/.test(n)){top=/mirante/.test(n)?7:2.5;P(cyl,0,0,0,.25,top,.25,'#ccd');P(ball,0,top-.3,0,.9,.8,.9)}
else if(/Praça|Parque|parque|Zoo|Cemit/.test(n)){for(let k=0;k<s*s*2;k++)P(cone,((k*37%19)/19-.5)*.85,.1,((k*53%17)/17-.5)*.85,.55,.9,.55,'#2f7a38');top=1.6}
else if(/Fazenda|Aterro/.test(n))for(let k=-3;k<4;k++)P(box,0,.1,k*.12,s*.85,.2,s*.06);
else if(/Estádio/.test(n)){P(cyl,0,0,0,s*.95,1.1,s*.95,'#d5d5da');P(cyl,0,.2,0,s*.65,1,s*.65,'#3a9a45')}
else if(/Arcologia/.test(n)){for(let k=0;k<6;k++)P(box,0,k*1.6,0,s*(.8-k*.11),1.5,s*(.8-k*.11),k%2?'#5ab':'#cee');P(ball,0,9,0,2,2,2,'#aef');top=12}
else if(/espacial/.test(n)){P(box,-.25,0,.2,s*.3,1.5,s*.3);P(cyl,.2,0,-.1,1.2,7,1.2,'#fff');P(cone,.2,7,-.1,1.2,2,1.2,'#d44');top=10}
else if(/Aeroporto/.test(n)){P(box,0,.1,.22,s*.92,.08,s*.16,'#333');P(box,0,0,-.25,s*.6,1.2,s*.2);P(box,.1,.4,.22,s*.2,.25,.3,'#fff');P(box,.1,.45,.22,.35,.1,s*.16,'#fff')}
else if(/carvão|óleo|Refinaria|Incinerador|Mina|eletr|Porto/i.test(n)){P(box,0,0,.12,s*.8,1,s*.5);for(let k=0;k<s-1;k++)P(cyl,-.3+k*.25,0,-.25,.35,2.6,.35,'#a44');top=3.2}
else{const h=.5+s*.35;P(box,0,0,0,s*.72,h,s*.6);P(roof,0,h,0,s*.72,.6,s*.6,'#9a4b3c')}
for(let k=0;k<lvl[a];k++)P(box,k?.36:-.36,0,.36,s*.2,1.4+k*.5,s*.2,'#f2b33d');
const sp=icon(b.ic);sp.position.set(x,top+1,z);sp.scale.set(1.3,1.3,1);icons.add(sp);
for(let k=0;k<lvl[a];k++){const px=x+(k?-.32:.32)*b.s,pz=z-.32*b.s;put(box,px,0,pz,b.s*.3,.8,b.s*.3,b.col);put(roof,px,.8,pz,b.s*.3,.4,b.s*.3,'#2f7f8f')}}
let roadsL=[];
function build(){meshes.forEach(m=>{if(m!=cars)m.n=0});icons.clear();roadsL=[];
for(let i=0;i<T;i++){const x=i%N-H2+.5,z=(i/N|0)-H2+.5,l=lvl[i],t=zone[i],h=(i*7919%101)/101;
if(road[i]){roadsL.push(i);continue}
if(bld[i]){if(anc[i]==i)model(i);continue}
if(t){if(!l)continue;
if(t==1){if(l==1)casa(i,x,z);else{const y=l==2?.9+h*.4:2.6+h*2;put(box,x,0,z,.7,y,.7,l==2?'#d9a679':'#e8e4da');put(box,x,y,z,.5,.15,.5,'#3d8c5a')}}
else if(t==2){const y=l==1?.5:l==2?1.4+h:3+h*4;put(box,x,0,z,.8,y,.8,['#7fb6e0','#5d93c9','#a8cbe6'][i%3]);if(l==3)put(box,x,y,z,.08,1,.08,'#ccc')}
else{put(box,x,0,z,.85,.3+l*.2,.7,l==3?'#eef2f2':'#b9995a');if(l<3)put(cyl,x+.2,0,z-.2,.18,.8+l*.4,.18,'#765');else put(ball,x,.7,z,.5,.4,.5,'#8cd')}}
else if(terr[i]==2)put(cone,x+h*.3-.15,0,z,.7,.7+h,.7,h>.5?'#2e6e35':'#3d8440');
else if(terr[i]>2&&i%3==0)put(ball,x,-.1,z,.5,.35,.5,TC[terr[i]])}
meshes.forEach(m=>{if(m!=cars)done(m)});
post.n=lamp.n=water.n=0;for(let i=0;i<T;i++){const x=i%N-H2+.5,z=(i/N|0)-H2+.5;
if(road[i]>1&&(i%N+(i/N|0))%3==0){put(post,x+.42,0,z+.42,.05,.7,.05,'#444c55');put(lamp,x+.42,.74,z+.42,.14,.14,.14,'#ffe29a')}
else if(terr[i]==1&&!road[i])put(water,x,.015,z,1,1,1,'#ffffff')}
done(post);done(lamp);done(water);done(cone)}
const car=[];
function traffic(dt){const want=Math.min(60,roadsL.length/12|0);while(car.length<want){const i=roadsL[Math.random()*roadsL.length|0];car.push({i,p:i,n:i,t:1})}car.length=want;cars.n=0;
for(const c of car){c.t+=dt*(jam>70?.8:2.2)*speed**.5*(speed?1:0);if(c.t>=1){c.t=0;c.p=c.i;c.i=c.n;const o=[c.i-1,c.i+1,c.i-N,c.i+N].filter(k=>road[k]),f=o.filter(k=>k!=c.p);c.n=(f.length?f:o)[Math.random()*(f.length||o.length)|0]??c.i;if(!road[c.i])c.i=c.n=roadsL[Math.random()*roadsL.length|0]}
const a=c.i%N,b=c.i/N|0,dx=c.n%N-a,dz=(c.n/N|0)-b;put(cars,a+dx*c.t-H2+.5-dz*.2,.02,b+dz*c.t-H2+.5+dx*.2,1,1,1,['#e33','#fff','#fc3','#36c','#222'][c.i%5],dz?PI/2:0)}done(cars);transit(dt);life(dt)}
// luz conforme a hora do dia, aplicada a cada quadro
const render0=rd.render.bind(rd);rd.render=(a,b)=>{const lit=Math.max(0,Math.min(1,Math.sin((hour-5)/15*PI)*2)),l=.4+.6*lit,s=Math.round(Math.min(120,dist*1.2)),c=sun.shadow.camera;
hemi.intensity=.3+.3*lit;win.material.emissiveIntensity=1-lit;lamp.material.color.setScalar(1-.6*lit);sun.color.setHSL(.1,.9,hour<8||hour>17?.68:.92);
sun.position.set(tx+Math.sin((hour-12)/7)*60,55,tz+30);sun.target.position.set(tx,0,tz);
if(c.right!=s){c.left=c.bottom=-s;c.right=c.top=s;c.far=250;c.updateProjectionMatrix()}
wtex.offset.x=performance.now()/9000%1;
sun.intensity=.75*l;sc.background.setRGB(.62*l,.81*l,.91*l);sc.fog.color.copy(sc.background);render0(a,b)};
/* gráficos */
rd.setPixelRatio(Math.min(2,devicePixelRatio));rd.shadowMap.enabled=true;rd.shadowMap.type=V.PCFSoftShadowMap;
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;sc.add(sun.target);
const hemi=sc.children.find(o=>o.isHemisphereLight);icons.visible=false;
function canvasTex(s,draw){const c=document.createElement('canvas');c.width=c.height=s;draw(c.getContext('2d'));const t=new V.CanvasTexture(c);t.wrapS=t.wrapT=V.RepeatWrapping;return t}
const facade=lit=>canvasTex(128,g=>{g.fillStyle=lit?'#000':'#fff';g.fillRect(0,0,128,128);for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.fillStyle=lit?((x*7+y*5)%3?'#000':'#fff'):'#58789a';g.fillRect(x*32+7,y*32+7,18,19)}});
const win=inst(up1(new V.BoxGeometry(1,1,1)),60000);
win.material=new V.MeshLambertMaterial({map:facade(0),emissive:'#ffc766',emissiveMap:facade(1)});
win.material.onBeforeCompile=p=>{p.vertexShader=p.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\nvUv=normal.y>.5?vec2(.01):uv*vec2(max(1.,floor(max(length(instanceMatrix[0].xyz),length(instanceMatrix[2].xyz))*4.+.5)),max(1.,floor(length(instanceMatrix[1].xyz)*3.5+.5)))/4.;')};
function merge(list){const g=new V.BufferGeometry();for(const n of['position','normal','uv']){const a=[];for(const o of list)a.push(...o.toNonIndexed().attributes[n].array);g.setAttribute(n,new V.Float32BufferAttribute(a,n=='uv'?2:3))}return g}
cone.geometry=merge([new V.CylinderGeometry(.07,.09,.3,5).translate(0,.15,0),new V.ConeGeometry(.5,.55,8).translate(0,.45,0),new V.ConeGeometry(.4,.5,8).translate(0,.68,0),new V.ConeGeometry(.27,.42,8).translate(0,.89,0)]);
const post=inst(up1(new V.BoxGeometry(1,1,1)),12000),lamp=inst(new V.SphereGeometry(.5,6,4),12000),water=inst(flat(1,1),20000);meshes.splice(-3);
const wtex=canvasTex(64,g=>{g.fillStyle='#2f86bd';g.fillRect(0,0,64,64);g.strokeStyle='#7cc4e6';g.lineWidth=2;for(let y=8;y<64;y+=16){g.beginPath();for(let x=0;x<=64;x+=4)g.lineTo(x,y+Math.sin(x/64*PI*4+y)*3);g.stroke()}});
lamp.material=new V.MeshBasicMaterial();water.material=new V.MeshPhongMaterial({map:wtex,shininess:90,specular:'#9cc4e0'});
for(const m of[...sc.children])if(m.isMesh&&(m.material.isMeshLambertMaterial||m.material.isMeshPhongMaterial)){m.receiveShadow=true;m.castShadow=m!==water}
addEventListener('keydown',e=>{const key=e.key.toLowerCase();if(key=='p')sun.castShadow=!sun.castShadow;if(key=='i')icons.visible=!icons.visible});
