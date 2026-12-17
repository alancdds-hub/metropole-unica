const cv=$('c'),V=THREE,PI=Math.PI,H2=N/2;
const rd=new V.WebGLRenderer({canvas:cv,antialias:true}),sc=new V.Scene(),cam=new V.PerspectiveCamera(45,1,1,900);
sc.background=new V.Color();sc.fog=new V.Fog(0,120,380);
const sun=new V.DirectionalLight('#fff0cc',.7);sun.position.set(60,100,30);sc.add(sun,new V.HemisphereLight('#fff','#465a46',.7));
const TC=['#86b56a','#3f93c4','#6a9c55','#55564f','#b8845a','#83689a'],ZC=['','#4caf50','#3f7fd9','#e0b020'];
const tc=document.createElement('canvas');tc.width=tc.height=N*4;const q=tc.getContext('2d'),tex=new V.CanvasTexture(tc);tex.magFilter=V.NearestFilter;
const flat=(w,h)=>new V.PlaneGeometry(w,h).rotateX(-PI/2);
sc.add(new V.Mesh(flat(N,N),new V.MeshLambertMaterial({map:tex})));
function ground(){for(let i=0;i<T;i++){const x=i%N*4,y=(i/N|0)*4,r=road[i],z=zone[i];
q.fillStyle=r?['','#a98e68','#687076','#343b41'][r]:TC[terr[i]];q.fillRect(x,y,4,4);
if(r==3){q.fillStyle='#f2d15c';q.fillRect(x+1,y+1,2,2)}else if(z){q.globalAlpha=.5;q.fillStyle=ZC[z];q.fillRect(x,y,4,4);q.globalAlpha=1}
if(ov&&cov[i]&ov){q.fillStyle=ov==64?'#b0209099':'#ffe60088';q.fillRect(x,y,4,4)}}tex.needsUpdate=true}
const D=new V.Object3D(),C=new V.Color(),meshes=[];
function inst(geo,max){const m=new V.InstancedMesh(geo,new V.MeshLambertMaterial(),max);m.setColorAt(0,C);m.max=max;m.n=0;m.frustumCulled=false;sc.add(m);meshes.push(m);return m}
const up1=g=>g.translate(0,.5,0);
const box=inst(up1(new V.BoxGeometry(1,1,1)),60000),roof=inst(up1(new V.ConeGeometry(.71,1,4).rotateY(PI/4)),20000),cyl=inst(up1(new V.CylinderGeometry(.5,.5,1,10)),8000),cone=inst(up1(new V.ConeGeometry(.5,1,6)),30000),ball=inst(up1(new V.SphereGeometry(.5,10,8)),8000),cars=inst(up1(new V.BoxGeometry(.34,.16,.18)),600);
function put(m,x,y,z,sx,sy,sz,col,ry=0){if(m.n>=m.max)return;D.position.set(x,y,z);D.scale.set(sx,sy,sz);D.rotation.set(0,ry,0);D.updateMatrix();m.setMatrixAt(m.n,D.matrix);m.setColorAt(m.n++,C.set(col))}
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
const sp=icon(b.ic);sp.position.set(x,top+1,z);sp.scale.set(1.3,1.3,1);icons.add(sp)}
let roadsL=[];
function build(){meshes.forEach(m=>{if(m!=cars)m.n=0});icons.clear();roadsL=[];
for(let i=0;i<T;i++){const x=i%N-H2+.5,z=(i/N|0)-H2+.5,l=lvl[i],t=zone[i],h=(i*7919%101)/101;
if(road[i]){roadsL.push(i);continue}
if(bld[i]){if(anc[i]==i)model(i);continue}
if(t){if(!l)continue;
if(t==1){if(l==1){put(box,x,0,z,.6,.35,.5,['#eadbc0','#d9c4a0','#cfd8c0'][i%3]);put(roof,x,.35,z,.66,.35,.56,'#b5523f')}else{const y=l==2?.9+h*.4:2.6+h*2;put(box,x,0,z,.7,y,.7,l==2?'#d9a679':'#e8e4da');put(box,x,y,z,.5,.15,.5,'#3d8c5a')}}
else if(t==2){const y=l==1?.5:l==2?1.4+h:3+h*4;put(box,x,0,z,.8,y,.8,['#7fb6e0','#5d93c9','#a8cbe6'][i%3]);if(l==3)put(box,x,y,z,.08,1,.08,'#ccc')}
else{put(box,x,0,z,.85,.3+l*.2,.7,l==3?'#eef2f2':'#b9995a');if(l<3)put(cyl,x+.2,0,z-.2,.18,.8+l*.4,.18,'#765');else put(ball,x,.7,z,.5,.4,.5,'#8cd')}}
else if(terr[i]==2)put(cone,x+h*.3-.15,0,z,.7,.7+h,.7,h>.5?'#2e6e35':'#3d8440');
else if(terr[i]>2&&i%3==0)put(ball,x,-.1,z,.5,.35,.5,TC[terr[i]])}
meshes.forEach(m=>{if(m!=cars)done(m)})}
const car=[];
function traffic(dt){const want=Math.min(60,roadsL.length/12|0);while(car.length<want){const i=roadsL[Math.random()*roadsL.length|0];car.push({i,p:i,n:i,t:1})}car.length=want;cars.n=0;
for(const c of car){c.t+=dt*(jam>70?.8:2.2)*speed**.5*(speed?1:0);if(c.t>=1){c.t=0;c.p=c.i;c.i=c.n;const o=[c.i-1,c.i+1,c.i-N,c.i+N].filter(k=>road[k]),f=o.filter(k=>k!=c.p);c.n=(f.length?f:o)[Math.random()*(f.length||o.length)|0]??c.i;if(!road[c.i])c.i=c.n=roadsL[Math.random()*roadsL.length|0]}
const a=c.i%N,b=c.i/N|0,dx=c.n%N-a,dz=(c.n/N|0)-b;put(cars,a+dx*c.t-H2+.5-dz*.2,.02,b+dz*c.t-H2+.5+dx*.2,1,1,1,['#e33','#fff','#fc3','#36c','#222'][c.i%5],dz?PI/2:0)}done(cars)}
