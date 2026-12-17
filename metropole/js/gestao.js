/* recursos, redes, transporte, missões e atalhos */
const id=n=>B.findIndex(b=>b.name==n),eff=n=>(S.eff&&S.eff[id(n)])||0;
for(const n of['Mina de carvão','Mina de minério','Poço de petróleo','Refinaria','Fábrica de eletrônicos','Fazenda'])B[id(n)].inc=0;
const RN=['Carvão','Minério','Petróleo','Combustível','Eletrônicos','Comida'],PRICE=[18,22,26,70,180,12];
let stock=[0,0,0,0,0,0],got=0,free=false,selling=true,armed=0,stations=[];
const bad=new Uint8Array(T),comp=new Int32Array(T),flow=new Float32Array(T),OFF=[];
for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++)OFF.push([x,y]);OFF.sort((a,b)=>Math.hypot(...a)-Math.hypot(...b));
function net(){comp.fill(-1);flow.fill(0);bad.fill(0);let n=0;
for(let i=0;i<T;i++){if(!road[i]||comp[i]>=0)continue;const st=[i];comp[i]=n;while(st.length){const a=st.pop();for(const b of[a%N?a-1:-1,a%N<N-1?a+1:-1,a-N,a+N])if(b>=0&&b<T&&road[b]&&comp[b]<0){comp[b]=n;st.push(b)}}n++}
const ps=Array(n).fill(0),ws=Array(n).fill(0),ss=Array(n).fill(0),gs=Array(n).fill(0),dm=Array(n).fill(0),zs=[];stations=[];S.pop=0;
for(let i=0;i<T;i++){const x=i%N,y=i/N|0;
if(bld[i]&&anc[i]==i){const b=B[bld[i]-1],s=b.s;S.pop+=b.house||0;if(b.name=='Estação de trem')stations.push([x-H2+s/2,y-H2+s/2]);
if(b.pw||b.wt||b.sw||b.gb){const near4=new Set();for(let k=0;k<s;k++)for(const[a,c]of[[x+k,y-1],[x+k,y+s],[x-1,y+k],[x+s,y+k]])if(inside(a,c)&&road[c*N+a])near4.add(comp[c*N+a]);const m=(1+lvl[i]*.5)/(near4.size||1);for(const c of near4){ps[c]+=(b.pw||0)*m;ws[c]+=(b.wt||0)*m;ss[c]+=(b.sw||0)*m;gs[c]+=(b.gb||0)*m}}}
if(!zone[i])continue;let r=-1;for(const[dx,dy]of OFF)if(inside(x+dx,y+dy)&&road[i+dy*N+dx]){r=i+dy*N+dx;break}
const v=(zone[i]==1?POP:JOB)[lvl[i]];if(zone[i]==1)S.pop+=v;zs.push([i,r]);if(r>=0){dm[comp[r]]+=v/8;flow[r]+=v*(cov[i]&32?.6:1)}}
for(let i=0;i<T;i++)cov[i]&=127;
for(const[i,r]of zs){const c=r<0?-1:comp[r],need=c<0?1:Math.max(1,dm[c]);const m=c<0?3:(ps[c]<need?1:0)|(ws[c]<need?2:0)|(S.pop>500&&ss[c]<need?4:0)|(S.pop>800&&gs[c]<need?8:0);if(m){bad[i]=m;cov[i]|=128}}}
const near0=near;near=(i,d)=>d==2&&bad[i]?0:near0(i,d);
function econ(){const cap=200+500*(eff('Depósito comercial')+eff('Porto de cargas'));
const make=(k,q)=>stock[k]=Math.min(cap,stock[k]+q);
make(0,3*eff('Mina de carvão'));make(1,3*eff('Mina de minério'));make(2,3*eff('Poço de petróleo'));make(5,3*eff('Fazenda'));
let q=Math.min(2*eff('Refinaria'),stock[2]/2);stock[2]-=q*2;make(3,q);
q=Math.min(eff('Fábrica de eletrônicos'),stock[1]/3,stock[0]);stock[1]-=q*3;stock[0]-=q;make(4,q);
if(selling){let room=4+6*eff('Depósito comercial')+18*eff('Porto de cargas');for(const k of[4,3,5,2,1,0]){const v=Math.min(room,stock[k]);stock[k]-=v;room-=v;money+=Math.round(v*price(k))}}}
const price=k=>PRICE[k]*(1+.3*Math.sin(day/25+k*2))*.5;
const MS=[['Trace 30 trechos de via',()=>road.reduce((a,r)=>a+(r>0),0)>=30,5000],['Chegue a 100 moradores',()=>S.pop>=100,10000],['Construa uma escola',()=>eff('Escola fundamental'),8000],['Chegue a 500 moradores e libere especializações',()=>S.pop>=500,15000],['Abra uma mina ou poço',()=>eff('Mina de carvão')+eff('Mina de minério')+eff('Poço de petróleo'),12000],['Produza combustível ou eletrônicos',()=>stock[3]+stock[4]>0||eff('Refinaria'),25000],['Ligue duas estações de trem',()=>stations.length>1,20000],['Chegue a 5.000 moradores e libere grandes obras',()=>S.pop>=5000,60000],['Construa uma grande obra',()=>cats['Grandes obras'].some(i=>S.count[i]),100000],['Chegue a 50.000 moradores',()=>S.pop>=50000,250000]];
const place0=place;place=(i,x,y)=>{const need=cats['Grandes obras'].includes(i)?5000:cats['Especialização'].includes(i)&&!['Fazenda','Depósito comercial','Hotel'].includes(B[i].name)?500:0;if(!free&&S.pop<need)return say('Bloqueado até '+need+' moradores (ou ative o modo livre no painel).');place0(i,x,y)};
const side=document.createElement('div');side.style.cssText='position:fixed;right:8px;top:100px;width:250px;max-height:60vh;overflow:auto;padding:10px;background:var(--bg);border:1px solid var(--bd);border-radius:10px;line-height:1.5';
side.innerHTML='<button id="bs"></button> <button id="bf"></button><div id="info"></div>';document.body.append(side);if(innerWidth<800)side.hidden=true;
function panel(){$('bs').textContent=selling?'Exportando':'Estocando';$('bf').textContent=free?'Modo livre':'Modo missões';
$('info').innerHTML=(speed?'':'<b>Jogo pausado</b><br>')+'<b>Missões</b><br>'+(MS.slice(got,got+2).map(m=>'• '+m[0]+' (§'+m[2].toLocaleString('pt-BR')+')').join('<br>')||'Todas concluídas!')+'<br><b>Estoque</b><br>'+RN.map((n,k)=>n+': '+Math.floor(stock[k])+' · §'+price(k).toFixed(0)).join('<br>')+'<br><small>1 2 3 vias, Z X C zonas, B demolir, G ampliar, V consultar, M mover, espaço pausa, H esconde o painel, WASD, Q E, R F câmera</small>'}
$('bs').onclick=()=>{selling=!selling;panel()};$('bf').onclick=()=>{free=!free;panel()};
const tick0=tick;tick=()=>{if(dirty)refresh();net();econ();if(MS[got]&&MS[got][1]()){money+=MS[got][2];say('🏆 Missão concluída: '+MS[got][0]);got++}tick0();if(ov>=128)gd=1;panel()};
fixed.Mapas.push(['o128','🚱 Falta de serviços básicos'],['o256','🚗 Trânsito por rua']);
const ground0=ground;ground=()=>{ground0();if(ov!=256)return;for(let i=0;i<T;i++)if(road[i]){let f=0;for(const k of[i,i-1,i+1,i-N,i+N])f+=flow[k]||0;f/=road[i]*road[i];q.fillStyle=f>150?'#e33':f>50?'#fb0':'#3c5';q.fillRect(i%N*4,(i/N|0)*4,4,4)}tex.needsUpdate=true};
const model0=model;model=a=>{model0(a);const b=B[bld[a]-1],x=a%N-H2+b.s/2,z=(a/N|0)-H2+b.s/2;for(let k=0;k<lvl[a];k++){const px=x+(k?-.32:.32)*b.s,pz=z-.32*b.s;put(box,px,0,pz,b.s*.3,.8,b.s*.3,b.col);put(roof,px,.8,pz,b.s*.3,.4,b.s*.3,'#2f7f8f')}};
const bus=inst(up1(new V.BoxGeometry(.7,.3,.3)),80);meshes.pop();const rail=inst(up1(new V.BoxGeometry(1,1,1)),300);meshes.pop();
const buses=[];let along=0;
const traffic0=traffic;traffic=dt=>{traffic0(dt);const want=roadsL.length?Math.min(80,Math.ceil(2*(eff('Garagem de ônibus')*4+eff('Estação de bonde')*3+eff('Parada de ônibus')/2))):0;
while(buses.length<want){const i=roadsL[Math.random()*roadsL.length|0];buses.push({i,p:i,n:i,t:1})}buses.length=want;bus.n=0;rail.n=0;
for(const b of buses){b.t+=dt*1.4*(speed?1:0);if(b.t>=1){b.t=0;b.p=b.i;b.i=road[b.n]?b.n:roadsL[Math.random()*roadsL.length|0];const o=[b.i-1,b.i+1,b.i-N,b.i+N].filter(k=>road[k]),f=o.filter(k=>k!=b.p),l=f.length?f:o;b.n=l.length?l[Math.random()*l.length|0]:b.i}
const x=b.i%N,y=b.i/N|0,dx=b.n%N-x,dz=(b.n/N|0)-y;put(bus,x+dx*b.t-H2+.5-dz*.22,.04,y+dz*b.t-H2+.5+dx*.22,1,1,1,'#ff8a1f',dz?PI/2:0)}
let total=0;const seg=[];for(let k=1;k<stations.length;k++){const[ax,az]=stations[k-1],[bx,bz]=stations[k],l=Math.hypot(bx-ax,bz-az),r=-Math.atan2(bz-az,bx-ax);seg.push({ax,az,bx,bz,l,r});total+=l;put(rail,(ax+bx)/2,3,(az+bz)/2,l,.12,.3,'#555',r)}
if(total){along=(along+dt*12*(speed?1:0))%(total*2);const head=along>total?total*2-along:along;for(let c=0;c<4;c++){let d=Math.max(0,head-c*1.3);for(const s of seg){if(d<=s.l){const t=d/s.l;put(rail,s.ax+(s.bx-s.ax)*t,3.1,s.az+(s.bz-s.az)*t,1.2,.6,.55,c?'#dde':'#d33',s.r);break}d-=s.l}}}
done(bus);done(rail)};
const save0=save;window.save=()=>{save0();try{localStorage.setItem('metro1x',JSON.stringify({stock,got,free,selling}))}catch(e){}};
const load0=window.load;window.load=()=>{load0();try{const s=JSON.parse(localStorage.getItem('metro1x'));if(s)({stock,got,free,selling}=s)}catch(e){}};
window.fresh=()=>{if(Date.now()-armed<5000){armed=0;init(Date.now()%1e6+1);refresh();stock=[0,0,0,0,0,0];got=0;say('Novo mapa criado.')}else{armed=Date.now();say('Clique de novo em “Novo mapa” em até 5 segundos para apagar a cidade atual.')}};
addEventListener('keydown',e=>{const k=e.key.toLowerCase(),t={1:['r1','Vias'],2:['r2','Vias'],3:['r3','Vias'],z:['z1','Zonas'],x:['z2','Zonas'],c:['z3','Zonas'],b:['del','Vias'],g:['amp','Vias'],v:['look','Vias'],m:['move','Vias'],escape:['look','Vias']}[k];
if(e.ctrlKey||e.metaKey)return;if(t){[tool,cat]=t;start=null;menu()}if(k==' '){e.preventDefault();document.activeElement.blur();speed=speed?0:1;panel()}if(k=='h')side.hidden=!side.hidden});
const up0=cv.onpointerup;cv.onpointerup=e=>{up0(e);if(tool!='look'||e.button)return;const[x,y]=cell(e),m=inside(x,y)?bad[y*N+x]:0;if(m)$('msg').textContent+=' · Falta: '+['energia','água','esgoto','lixo'].filter((_,k)=>m>>k&1).join(', ')};
