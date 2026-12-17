function rm(i){if(bld[i]){const k=anc[i],s=B[bld[k]-1].s;for(let j=0;j<s;j++)for(let o=0;o<s;o++)bld[k+j*N+o]=lvl[k+j*N+o]=0}road[i]=zone[i]=lvl[i]=0;dirty=1}
function area(a,b){const o=[],[x,y]=a,[X,Y]=b,l=Math.min(x,X),r=Math.max(x,X),t=Math.min(y,Y),d=Math.max(y,Y);
if(tool[0]=='r'){for(let i=l;i<=r;i++)o.push([i,y]);for(let j=t;j<=d;j++)if(j!=y)o.push([X,j])}else for(let j=t;j<=d;j++)for(let i=l;i<=r;i++)o.push([i,j]);return o}
const inside=(x,y)=>x>=0&&y>=0&&x<N&&y<N;
function apply(a,b){for(const[x,y]of area(a,b)){if(!inside(x,y))continue;const i=y*N+x;
if(tool=='del')rm(i);
else if(tool[0]=='r'){const t=+tool[1],c=[0,10,25,60][t]*(terr[i]==1?5:1);if(!bld[i]&&road[i]!=t&&money>=c){money-=c;road[i]=t;zone[i]=lvl[i]=0}}
else{const z=+tool[1];if(!z)zone[i]=lvl[i]=0;else if(!bld[i]&&!road[i]&&terr[i]!=1&&zone[i]!=z&&money>=5&&near(i,3)){money-=5;zone[i]=z;lvl[i]=0}}}dirty=1}
let dis=null;
function hit(x,y,R,ch=1){for(let j=-R;j<=R;j++)for(let k=-R;k<=R;k++){const X=x+k|0,Y=y+j|0;if(inside(X,Y)&&k*k+j*j<=R*R&&Math.random()<ch)rm(Y*N+X)}}
function disaster(t,x,y){if(dis)return;const m=new V.Group(),P=(g,c,px,py,pz)=>{const o=new V.Mesh(g,new V.MeshLambertMaterial({color:c}));o.position.set(px,py,pz);m.add(o)};
if(t==1)P(new V.DodecahedronGeometry(3),'#d5531f',0,0,0);
if(t==2)P(new V.ConeGeometry(3,14,12,1,true).rotateX(PI),'#99a',0,7,0);
if(t==4){P(new V.BoxGeometry(3,5,2.5),'#3c7a4a',0,5,0);P(new V.BoxGeometry(2.2,2,2.4),'#4d9460',0,8.5,.6);for(const k of[-1,1]){P(new V.BoxGeometry(1,3,1.2),'#2f613b',k,1.5,0);P(new V.BoxGeometry(.4,.4,.4),'#fe4',k*.6,9,1.9)}}
sc.add(m);dis={t,x,y,m,age:0,a:Math.random()*7};say('⚠️ Desastre na cidade!')}
function step(dt){if(!dis)return;const d=dis;d.age+=dt;
if(d.t==2||d.t==4){d.a+=(Math.random()-.5)*.3;d.x+=Math.cos(d.a)*dt*5;d.y+=Math.sin(d.a)*dt*5;if((d.f=(d.f||0)+1)%12==0)hit(d.x|0,d.y|0,d.t==2?2:3)}
d.m.position.set(d.x-H2,d.t==1?Math.max(0,80-d.age*55):0,d.y-H2);if(d.t==2)d.m.rotation.y+=dt*9;
if(d.t==1&&d.age>1.45){hit(d.x,d.y,8);end()}else if(d.t==3&&d.age>2.5){hit(d.x,d.y,28,.07);end()}else if(d.age>10)end()}
function end(){sc.remove(dis.m);dis=null}
let tx=0,tz=0,dist=38,yaw=.6,pit=.85,hover,start,last,pd=0,pa=0,multi=0;
const ray=new V.Raycaster(),gp=new V.Plane(new V.Vector3(0,1,0),0),v3=new V.Vector3();
function cell(e){const r=cv.getBoundingClientRect();ray.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:1-(e.clientY-r.top)/r.height*2},cam);return ray.ray.intersectPlane(gp,v3)?[Math.floor(v3.x+H2),Math.floor(v3.z+H2)]:[-1,-1]}
function pan(dx,dy){const k=dist*1.2/cv.clientHeight,c=Math.cos(yaw),s=Math.sin(yaw);tx=Math.max(-H2,Math.min(H2,tx-(dx*c+dy*s)*k));tz=Math.max(-H2,Math.min(H2,tz-(dy*c-dx*s)*k))}
const zoom=f=>dist=Math.max(8,Math.min(220,dist*f)),tilt=d=>pit=Math.max(.3,Math.min(1.5,pit+d));
cv.onwheel=e=>{e.preventDefault();zoom(e.deltaY>0?1.12:.89)};cv.oncontextmenu=e=>e.preventDefault();
const Pt=new Map();
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);Pt.set(e.pointerId,[e.clientX,e.clientY]);if(Pt.size>1){multi=1;start=null;pd=0;return}multi=0;last=[e.clientX,e.clientY];hover=cell(e);if(e.button==0&&(typeof tool=='number'||/^[rz]|del/.test(tool)))start=hover};
cv.onpointermove=e=>{hover=cell(e);const p=Pt.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];Pt.set(e.pointerId,[e.clientX,e.clientY]);
if(Pt.size>1){const[a,b]=[...Pt.values()],d=Math.hypot(b[0]-a[0],b[1]-a[1]),an=Math.atan2(b[1]-a[1],b[0]-a[0]);pan(dx/2,dy/2);if(pd){zoom(pd/d);yaw+=an-pa}pd=d;pa=an}
else if(e.buttons&2){yaw-=dx*.006;tilt(dy*.005)}else if(!start&&!multi)pan(dx,dy)};
cv.onpointercancel=e=>{Pt.delete(e.pointerId);start=null};
cv.onpointerup=e=>{Pt.delete(e.pointerId);if(multi||e.button)return;const h=cell(e),moved=Math.hypot(e.clientX-last[0],e.clientY-last[1])>6;
if(start){if(typeof tool=='number')place(tool,...h);else apply(start,h);start=null;return}
if(moved||!inside(...h))return;const i=h[1]*N+h[0];
if(tool[0]=='d')disaster(+tool[1],...h);
else if(tool=='amp'){if(!bld[i])return say('Toque num prédio de serviço para ampliar.');const a=anc[i],b=B[bld[a]-1],c=b.cost*.5;if(lvl[a]>1||money<c)return say(lvl[a]>1?'Já está no nível máximo.':'Ampliar custa §'+c);money-=c;lvl[a]++;dirty=1;say(b.name+' ampliado: mais capacidade e alcance.')}
else if(tool=='look')say((bld[i]?B[bld[i]-1].name:zone[i]?['','Residencial','Comercial','Industrial'][zone[i]]+' nível '+lvl[i]:road[i]?'Via':['Campo','Água','Floresta','Depósito de carvão','Depósito de minério','Depósito de petróleo'][terr[i]])+' · '+(['bombeiros','polícia','saúde','educação','parque','transporte','poluição'].filter((_,k)=>cov[i]>>k&1).join(', ')||'sem cobertura'))};
addEventListener('keydown',e=>{const k=e.key.toLowerCase(),m={a:[30,0],d:[-30,0],w:[0,30],s:[0,-30]}[k];if(m)pan(...m);if(k=='q')yaw-=.15;if(k=='e')yaw+=.15;if(k=='r')tilt(.08);if(k=='f')tilt(-.08)});
const hl=[0,1].map(()=>{const m=new V.Mesh(up1(new V.BoxGeometry(1,.15,1)),new V.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.45}));sc.add(m);return m});
const ring=new V.Mesh(new V.RingGeometry(.98,1,64).rotateX(-PI/2),new V.MeshBasicMaterial({color:'#fff'}));sc.add(ring);
function rect(m,x,y,X,Y){m.visible=true;m.position.set((x+X+1)/2-H2,.05,(y+Y+1)/2-H2);m.scale.set(Math.abs(X-x)+1,1,Math.abs(Y-y)+1)}
function preview(){hl.forEach(m=>m.visible=false);ring.visible=false;if(!hover)return;const[x,y]=hover;
if(typeof tool=='number'){const b=B[tool],s=b.s;rect(hl[0],x,y,x+s-1,y+s-1);if(b.r){ring.visible=true;ring.position.set(x+s/2-H2,.2,y+s/2-H2);ring.scale.set(b.r,1,b.r)}}
else if(!start)rect(hl[0],x,y,x,y);else{const[a,b]=start;if(tool[0]=='r'){rect(hl[0],a,b,x,b);rect(hl[1],x,b,x,y)}else rect(hl[0],a,b,x,y)}}
let W,H,T0=0;
function frame(now){const dt=Math.min(.05,(now-T0)/1000||0);T0=now;
if(W!=cv.clientWidth||H!=cv.clientHeight){W=cv.clientWidth;H=cv.clientHeight;rd.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix()}
if(dirty)refresh();if(gd){ground();gd=0}if(redo){build();redo=0}
traffic(dt);step(dt);preview();
const l=.65+.35*Math.cos(day/40);sun.intensity=.75*l;sc.background.setRGB(.62*l,.81*l,.91*l);sc.fog.color.copy(sc.background);
const sh=dis&&dis.t==3?Math.random()-.5:0,c=Math.cos(pit)*dist;
cam.position.set(tx+c*Math.sin(yaw)+sh,Math.sin(pit)*dist,tz+c*Math.cos(yaw)+sh);cam.lookAt(tx+sh,0,tz);
rd.render(sc,cam);requestAnimationFrame(frame)}
