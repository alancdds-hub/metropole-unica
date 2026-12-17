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
