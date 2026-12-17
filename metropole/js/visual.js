/* gráficos */
rd.setPixelRatio(Math.min(2,devicePixelRatio));rd.shadowMap.enabled=true;rd.shadowMap.type=V.PCFSoftShadowMap;
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;sc.add(sun.target);
const hemi=sc.children.find(o=>o.isHemisphereLight);icons.visible=false;
function canvasTex(s,draw){const c=document.createElement('canvas');c.width=c.height=s;draw(c.getContext('2d'));const t=new V.CanvasTexture(c);t.wrapS=t.wrapT=V.RepeatWrapping;return t}
const facade=lit=>canvasTex(128,g=>{g.fillStyle=lit?'#000':'#fff';g.fillRect(0,0,128,128);for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.fillStyle=lit?((x*7+y*5)%3?'#000':'#fff'):'#58789a';g.fillRect(x*32+7,y*32+7,18,19)}});
const win=inst(up1(new V.BoxGeometry(1,1,1)),60000);
win.material=new V.MeshLambertMaterial({map:facade(0),emissive:'#ffc766',emissiveMap:facade(1)});
win.material.onBeforeCompile=p=>{p.vertexShader=p.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\nvUv=normal.y>.5?vec2(.01):uv*vec2(max(1.,floor(max(length(instanceMatrix[0].xyz),length(instanceMatrix[2].xyz))*4.+.5)),max(1.,floor(length(instanceMatrix[1].xyz)*3.5+.5)))/4.;')};
const put0=put;put=(m,x,y,z,sx,sy,sz,col,ry)=>{if(m!==box||sy<.35||sx<.4||sz<.3)return put0(m,x,y,z,sx,sy,sz,col,ry);put0(win,x,y,z,sx,sy,sz,col,ry);if(sy>1.2){put0(box,x,y+sy,z,sx*1.07,.07,sz*1.07,'#e8e8e2');put0(box,x+sx*.18,y+sy,z-sz*.15,sx*.3,.25,sz*.25,'#87929b')}};
function merge(list){const g=new V.BufferGeometry();for(const n of['position','normal','uv']){const a=[];for(const o of list)a.push(...o.toNonIndexed().attributes[n].array);g.setAttribute(n,new V.Float32BufferAttribute(a,n=='uv'?2:3))}return g}
cone.geometry=merge([new V.CylinderGeometry(.07,.09,.3,5).translate(0,.15,0),new V.ConeGeometry(.5,.55,8).translate(0,.45,0),new V.ConeGeometry(.4,.5,8).translate(0,.68,0),new V.ConeGeometry(.27,.42,8).translate(0,.89,0)]);
const post=inst(up1(new V.BoxGeometry(1,1,1)),12000),lamp=inst(new V.SphereGeometry(.5,6,4),12000),water=inst(flat(1,1),20000);meshes.splice(-3);
const wtex=canvasTex(64,g=>{g.fillStyle='#2f86bd';g.fillRect(0,0,64,64);g.strokeStyle='#7cc4e6';g.lineWidth=2;for(let y=8;y<64;y+=16){g.beginPath();for(let x=0;x<=64;x+=4)g.lineTo(x,y+Math.sin(x/64*PI*4+y)*3);g.stroke()}});
lamp.material=new V.MeshBasicMaterial();water.material=new V.MeshPhongMaterial({map:wtex,shininess:90,specular:'#9cc4e0'});
const build0=build;build=()=>{build0();post.n=lamp.n=water.n=0;for(let i=0;i<T;i++){const x=i%N-H2+.5,z=(i/N|0)-H2+.5;
if(road[i]>1&&(i%N+(i/N|0))%3==0){put0(post,x+.42,0,z+.42,.05,.7,.05,'#444c55');put0(lamp,x+.42,.74,z+.42,.14,.14,.14,'#ffe29a')}
else if(terr[i]==1&&!road[i])put0(water,x,.015,z,1,1,1,'#ffffff');
else if(zone[i]==1&&lvl[i]==1)put0(cone,x+.36,0,z-.32,.28,.5,.28,'#3f8f45')}
done(post);done(lamp);done(water);done(cone)};
tc.width=tc.height=N*8;q.setTransform(2,0,0,2,0,0);tex.magFilter=V.LinearFilter;tex.anisotropy=8;
const ground1=ground;ground=()=>{ground1();if(ov)return;for(let i=0;i<T;i++){const x=i%N*4,y=(i/N|0)*4,r=road[i],h=i*7919%101,E=[[i-N,x,y,4,.6],[i+N,x,y+3.4,4,.6],[i-1,x,y,.6,4],[i+1,x+3.4,y,.6,4]];
if(r){q.fillStyle=['','#a98e68','#6b7076','#3a3f45'][r];q.fillRect(x,y,4,4);if(r>1){q.fillStyle='#c4c2b8';for(const[n,...a]of E)if(!road[n])q.fillRect(...a);q.fillStyle=r==3?'#f2c84b':'#e6e6e6';if(road[i-1]||road[i+1])q.fillRect(x+.8,y+1.85,2.4,.3);if(road[i-N]||road[i+N])q.fillRect(x+1.85,y+.8,.3,2.4)}}
else if(terr[i]!=1){q.fillStyle='#d9c98c';for(const[n,...a]of E)if(terr[n]==1)q.fillRect(...a);q.fillStyle=h%2?'#ffffff1c':'#00000018';q.fillRect(x+h%3,y+h*3%3,1.5,1.5);q.fillRect(x+h*7%3,y+h%2*2,1,1)}}tex.needsUpdate=true};
for(const m of[...sc.children])if(m.isMesh&&(m.material.isMeshLambertMaterial||m.material.isMeshPhongMaterial)){m.receiveShadow=true;m.castShadow=m!==water}
const render1=rd.render;rd.render=(a,b)=>{const lit=Math.max(0,Math.min(1,Math.sin((hour-5)/15*PI)*2)),s=Math.round(Math.min(120,dist*1.2)),c=sun.shadow.camera;
hemi.intensity=.3+.3*lit;win.material.emissiveIntensity=1-lit;lamp.material.color.setScalar(1-.6*lit);sun.color.setHSL(.1,.9,hour<8||hour>17?.68:.92);
sun.position.set(tx+Math.sin((hour-12)/7)*60,55,tz+30);sun.target.position.set(tx,0,tz);
if(c.right!=s){c.left=c.bottom=-s;c.right=c.top=s;c.far=250;c.updateProjectionMatrix()}
wtex.offset.x=performance.now()/9000%1;render1(a,b)};
addEventListener('keydown',e=>{const key=e.key.toLowerCase();if(key=='p')sun.castShadow=!sun.castShadow;if(key=='i')icons.visible=!icons.visible});
