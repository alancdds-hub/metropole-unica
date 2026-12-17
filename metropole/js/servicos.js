/* etapa 2: rotina e serviços */
const veh=[],ev=[],P_={},jobsR=[],homesR=[],TRASH='#3d8b46';let hour=6,staff=0;
const dyn=(g,n)=>{const m=inst(up1(g),n);meshes.pop();return m};
const vm=dyn(new V.BoxGeometry(.5,.26,.24),500),fm=dyn(new V.ConeGeometry(.5,1,6),50);
const pick=a=>a[Math.random()*a.length|0],send=(p,col,e)=>veh.push({p,col,e,k:0,dir:1});
const roadBy=i=>{for(const[x,y]of OFF){const a=i%N+x,b=(i/N|0)+y;if(inside(a,b)&&road[b*N+a])return b*N+a}return -1};
function bfs(src){const p=new Int32Array(T).fill(-1),Q=[];for(const s of src)if(p[s]<0){p[s]=s;Q.push(s)}for(let h=0;h<Q.length;h++){const a=Q[h];for(const b of[a%N?a-1:-1,a%N<N-1?a+1:-1,a-N,a+N])if(b>=0&&b<T&&road[b]&&p[b]<0){p[b]=a;Q.push(b)}}return p}
const path=(p,i)=>{if(!p||i<0||p[i]<0)return null;const o=[i];while(p[i]!=i){i=p[i];o.push(i)}return o};
function doors(test){const o=[];for(let a=0;a<T;a++)if(bld[a]&&anc[a]==a&&test(B[bld[a]-1])){const s=B[bld[a]-1].s,x=a%N,y=a/N|0;for(let k=0;k<s;k++)for(const[u,w]of[[x+k,y-1],[x+k,y+s],[x-1,y+k],[x+s,y+k]])if(inside(u,w)&&road[w*N+u])o.push(w*N+u)}return o}
function plan(){homesR.length=jobsR.length=0;const built=[];for(let i=0;i<T;i++)if(zone[i]&&lvl[i]){const r=roadBy(i);if(r<0)continue;built.push(i);(zone[i]==1?homesR:jobsR).push(r)}
P_.job=bfs(jobsR);P_.home=bfs(homesR);P_.fire=bfs(doors(b=>b.cov==1));P_.cop=bfs(doors(b=>b.cov==2));P_.trash=bfs(doors(b=>b.gb));
staff=homesR.length?Math.round(100*homesR.filter(r=>P_.job[r]>=0).length/homesR.length):0;if(!speed)return;money+=Math.round(homesR.length*staff/2000);
if(built.length>8&&ev.length<6&&Math.random()<.06){const i=pick(built),c=Math.random()<.5?1:0;if(!(cov[i]&(c?2:1))||Math.random()<.4){ev.push({i,c,t:30});say((c?'🚨 Crime':'🔥 Incêndio')+' na cidade! Aperte O para ver.')}}
for(const e of ev)if(!e.go){const p=path(e.c?P_.cop:P_.fire,roadBy(e.i));if(p){e.go=1;send(p.reverse(),e.c?'#2456d6':'#d92b2b',e)}}
if(built.length&&veh.filter(v=>v.col==TRASH).length<8){const p=path(P_.trash,roadBy(pick(built)));if(p)send(p.reverse(),TRASH)}}
function life(dt){const s=speed;hour=(hour+dt*s*.4)%24;const am=hour>=6&&hour<10,pm=hour>=16&&hour<20,src=am?homesR:jobsR;
if(s&&(am||pm)&&src.length&&veh.length<250&&Math.random()<src.length/60){const p=path(am?P_.job:P_.home,pick(src));if(p&&p.length>2)send(p,am?'#ffffff':'#57d6cc')}
vm.n=fm.n=0;
for(let n=veh.length;n--;){const v=veh[n],L=v.p.length-1;v.k+=dt*s*(v.e?6:2.5)*v.dir;
if(v.dir>0&&v.k>=L){if(v.e){const j=ev.indexOf(v.e);if(j>=0){ev.splice(j,1);say('✅ Ocorrência atendida.')}v.e=null}else if(v.col!=TRASH){veh.splice(n,1);continue}v.dir=-1;v.k=L}
if(v.k<0){veh.splice(n,1);continue}
const a=v.p[v.k|0],b=v.p[Math.min(L,(v.k|0)+1)],f=v.k%1,dx=b%N-a%N,dz=(b/N|0)-(a/N|0),z=v.col==TRASH||v.col=='#d92b2b'||v.col=='#2456d6'?1.3:.8;
put(vm,a%N+dx*f-H2+.5-dz*.22*v.dir,.03,(a/N|0)+dz*f-H2+.5+dx*.22*v.dir,z,z,z,v.col,dz?PI/2:0)}
for(let n=ev.length;n--;){const e=ev[n];if(!lvl[e.i]){ev.splice(n,1);continue}e.t-=dt*s;
if(e.t<=0){lvl[e.i]=e.c?lvl[e.i]-1:0;ev.splice(n,1);redo=1;say(e.c?'Crime sem atendimento: o imóvel desvalorizou.':'Incêndio sem atendimento: construção perdida.')}
else{const f=.8+Math.random()*.4;put(fm,e.i%N-H2+.5,[0,1,2.4,6][lvl[e.i]],(e.i/N|0)-H2+.5,1.2*f,2*f,1.2*f,e.c?'#8a5cff':'#ff7a18')}}
done(vm);done(fm)}
const traffic1=traffic;traffic=dt=>{traffic1(dt);life(dt)};
const tick1=tick;tick=()=>{tick1();plan()};
const init0=init;init=s=>{init0(s);ev.length=veh.length=0};
const panel0=panel;panel=()=>{panel0();$('info').innerHTML+='<br><b>Cidade agora</b><br>'+Math.floor(hour)+'h · '+staff+'% com caminho até um emprego<br>'+ev.length+' ocorrência(s), tecla O'};
const render0=rd.render.bind(rd);rd.render=(a,b)=>{const l=.4+.6*Math.max(0,Math.min(1,Math.sin((hour-5)/15*PI)*2));sun.intensity=.75*l;sc.background.setRGB(.62*l,.81*l,.91*l);sc.fog.color.copy(sc.background);render0(a,b)};
addEventListener('keydown',e=>{if(e.key.toLowerCase()=='o'&&ev.length){tx=ev[0].i%N-H2;tz=(ev[0].i/N|0)-H2;dist=22}});
