function init(s){seed=s;const r=rnd(s);terr=new Uint8Array(T);road=new Uint8Array(T);zone=new Uint8Array(T);lvl=new Uint8Array(T);bld=new Int16Array(T);anc=new Int32Array(T);cov=new Uint8Array(T);money=200000;debt=0;day=0;tax=9;
const blob=(x,y,R,v)=>{for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const X=x+i,Y=y+j;if(X>=0&&Y>=0&&X<N&&Y<N&&i*i+j*j<R*R*(.5+r()*.5)&&terr[Y*N+X]!=1)terr[Y*N+X]=v}};
const p=r()*6;for(let y=0;y<N;y++){const m=N*.68+Math.sin(y/23+p)*18+Math.sin(y/9)*4;for(let x=0;x<N;x++)if(Math.abs(x-m)<5)terr[y*N+x]=1}
const spot=(n,R,v)=>{while(n--)blob(r()*N|0,r()*N|0,R,v)};spot(6,9,1);spot(90,8,2);spot(8,8,3);spot(8,8,4);spot(8,8,5);
blob(N/2-4,N/2-4,8,3);blob(N/2-30,N/2+20,7,4);blob(N/2+10,N/2-35,7,5);
ev.length=veh.length=0}

const say=t=>$('msg').textContent=t;
const has=k=>B.some((b,i)=>b[k]&&S.count[i]);
function near(i,d){if(d==2&&bad[i])return 0;const x=i%N,y=i/N|0;let m=0;for(let j=-d;j<=d;j++)for(let k=-d;k<=d;k++){const X=x+k,Y=y+j;if(X>=0&&Y>=0&&X<N&&Y<N)m=Math.max(m,road[Y*N+X])}return m}
function shore(x,y,s){for(let j=-1;j<=s;j++)for(let i=-1;i<=s;i++)if(terr[(y+j)*N+x+i]==1)return 1}
function place(id,x,y){const b=B[id],s=b.s;
const min=cats['Grandes obras'].includes(id)?5000:cats['Especialização'].includes(id)&&!['Fazenda','Depósito comercial','Hotel'].includes(b.name)?500:0;
if(!free&&S.pop<min)return say('Bloqueado até '+min+' moradores (ou ative o modo livre no painel).');
if(b.one&&S.count[id])return say(b.name+': só é permitido um.');
if(money<b.cost)return say('Dinheiro insuficiente: custa §'+b.cost);
if(x<0||y<0||x+s>N||y+s>N)return;
let dep=0,rd=0;for(let j=0;j<s;j++)for(let i=0;i<s;i++){const k=(y+j)*N+x+i;if(terr[k]==1||road[k]||bld[k])return say('Terreno ocupado ou na água.');if(terr[k]==b.on)dep=1}
for(let i=-1;i<=s;i++)for(const k of[(y-1)*N+x+i,(y+s)*N+x+i,(y+i)*N+x-1,(y+i)*N+x+s])if(road[k])rd=1;
if(!rd)return say('Precisa encostar numa rua.');
if(b.on&&!dep)return say('Construa sobre o depósito certo (carvão preto, minério laranja, petróleo roxo).');
if(b.shore&&!shore(x,y,s))return say('Precisa ficar na beira da água.');
for(const n of(b.need||'').split(' '))if(n&&!has(n))return say('Requer antes: '+{oil:'poço de petróleo',ore:'mina de minério',uni:'universidade'}[n]);
for(let j=0;j<s;j++)for(let i=0;i<s;i++){const k=(y+j)*N+x+i;bld[k]=id+1;anc[k]=y*N+x;zone[k]=lvl[k]=0}
money-=b.cost;dirty=1;refresh();say(b.name+' construído.')}

function refresh(){const count=B.map(()=>0),anchors=[];for(let i=0;i<T;i++)if(bld[i]&&anc[i]==i){count[bld[i]-1]++;anchors.push(i)}
S.count=count;S.eff=B.map(()=>0);for(const a of anchors)S.eff[bld[a]-1]+=1+lvl[a]*.5;cov.fill(0);gd=redo=1;
for(const a of anchors){const b=B[bld[a]-1],cx=a%N+(b.s>>1),cy=(a/N|0)+(b.s>>1);
const paint=(R,bit)=>{for(let y=Math.max(0,cy-R);y<=Math.min(N-1,cy+R);y++)for(let x=Math.max(0,cx-R);x<=Math.min(N-1,cx+R);x++)if((x-cx)**2+(y-cy)**2<=R*R)cov[y*N+x]|=bit};
if(b.cov)paint(Math.round(b.r*(1+lvl[a]*.25)),b.cov);if(b.pol)paint(b.pol,64)}dirty=0}

const POP=[0,12,50,180],JOB=[0,8,30,100];
function tick(){if(dirty)refresh();net();econ();
if(MS[got]&&MS[got][1]()){money+=MS[got][2];say('🏆 Missão concluída: '+MS[got][0]);got++}
day++;
let pop=0,cj=0,ij=0,pw=0,wt=0,sw=0,gb=0,up=0,inc=0,tour=0,exp=0,hap=60,spec=0,crime=0;
S.eff.forEach((n,i)=>{if(!n)return;const b=B[i];pw+=n*(b.pw||0);wt+=n*(b.wt||0);sw+=n*(b.sw||0);gb+=n*(b.gb||0);up+=n*b.up;inc+=n*(b.inc||0);tour+=n*(b.tour||0);exp+=n*(b.exp||0);hap+=b.hap||0;pop+=n*(b.house||0);spec+=b.on||b.need?n:0;crime+=n*(b.crime||0)});
let roads=0,homes=0,sum=0;const zs=[];
for(let i=0;i<T;i++){if(road[i])roads+=road[i];if(!zone[i])continue;zs.push(i);const l=lvl[i],z=zone[i];if(!l)continue;
if(z==1){pop+=POP[l];const v=cov[i];homes++;sum+=(v&1?6:0)+(v&2?6:0)+(v&4?7:0)+(v&8?6:0)+(v&16?9:0)+(v&32?5:0)-(v&64?25:0)}else if(z==2)cj+=JOB[l];else ij+=JOB[l]}
const use=Math.ceil((pop+cj+ij)/8),lack=[];
if(use>pw||!pw&&zs.length)lack.push('energia');if(use>wt||!wt&&pop)lack.push('água');if(pop>500&&use>sw)lack.push('esgoto');if(pop>800&&use>gb)lack.push('lixo');
jam=Math.min(100,Math.round((pop+cj+ij)*(has('cov')&&S.count.some((n,i)=>n&&B[i].cov==32)?60:100)/(roads*8+1)));hap-=Math.max(0,jam-55)/3;
hap+=(homes?sum/homes:0)-(tax-9)*4-lack.length*12-crime*3;hap=Math.max(0,Math.min(100,Math.round(hap)));
const bonus=has('dem')?150:0;
const dem=[0,150+bonus+(cj+ij)*1.4-pop+(hap-50)*3,60+bonus+pop*.35+tour*.2-cj,80+bonus+pop*.45+exp*.3-ij].map(v=>Math.round(v-(tax-9)*20));
for(let n=Math.min(zs.length,250);n--;){const i=zs[Math.random()*zs.length|0],z=zone[i],l=lvl[i],d=near(i,2),v=cov[i];
if(!d||(lack.length&&Math.random()<.3)||hap<20){if(l&&Math.random()<.2)lvl[i]--;continue}

const ok=l==0||(l==1&&d>1&&(z==3?v&8:v&22))||(l==2&&d>2&&(z==3?v&8&&has('uni'):(v&31)==31));
if(l<3&&ok&&dem[z]>0&&!lack.length){lvl[i]++;dem[z]-=z==1?POP[l+1]-POP[l]:JOB[l+1]-JOB[l]}}
const rev=Math.round((pop*.5+cj*.7+ij*.8)*tax/9*(has('tax')?1.1:1)+inc+tour*.6+exp*.8),cost=Math.round(up+roads*.08+debt*.01);
money+=Math.round((rev-cost)/10);redo=1;
$('hud').innerHTML=`<b>§${money.toLocaleString('pt-BR')}</b><span>${rev-cost>=0?'+':''}${rev-cost}/mês</span><span>👥 ${pop.toLocaleString('pt-BR')}</span><span>${hap>60?'😊':hap>35?'😐':'😠'} ${hap}%</span><span title="Demanda">R ${dem[1]>0?'▲':'▼'} C ${dem[2]>0?'▲':'▼'} I ${dem[3]>0?'▲':'▼'}</span><span>⚡${use}/${pw} 💧${use}/${wt} 🚽${sw} 🗑️${gb}</span>${lack.length?'<b>⚠️ Falta '+lack.join(', ')+'</b>':''}<button onclick="setTax(-1)">−</button>Imposto ${tax}%<button onclick="setTax(1)">+</button><button onclick="save()">Salvar</button><button onclick="load()">Carregar</button><button id="nw" onclick="fresh(this)">Novo mapa</button><button onclick="speed=speed==1?3:speed==3?0:1">${['⏸ Pausado','▶ 1×','','⏩ 3×'][speed]}</button><button onclick="money+=50000;say('Empréstimo de §50.000. Você pagará juros todo mês.');debt+=50000">🏦 Empréstimo</button><span>🚗 trânsito ${jam}%</span>`;
if(ov>=128)gd=1;panel();plan()}
let hudHold=0;$('hud').onpointerdown=()=>hudHold=1;addEventListener('pointerup',()=>setTimeout(()=>hudHold=0,50));
window.setTax=d=>{tax=Math.max(0,Math.min(20,tax+d));say('Imposto: '+tax+'%')};
window.save=()=>{const d=[];for(let i=0;i<T;i++)if(road[i]||zone[i]||bld[i])d.push([i,road[i],zone[i],lvl[i],bld[i],anc[i]]);try{localStorage.setItem('metro1',JSON.stringify({seed,money,day,tax,debt,d}));say('Cidade salva neste navegador.')}catch(e){say('Não foi possível salvar neste navegador.')}
try{localStorage.setItem('metro1x',JSON.stringify({stock,got,free,selling}))}catch(e){}};
window.load=()=>{try{const s=JSON.parse(localStorage.getItem('metro1'));init(s.seed);({money,day,tax,debt=0}=s);for(const[i,r,z,l,b,a]of s.d){road[i]=r;zone[i]=z;lvl[i]=l;bld[i]=b;anc[i]=a}refresh();say('Cidade carregada.')}catch(e){say('Nenhuma cidade salva.')}
try{const s=JSON.parse(localStorage.getItem('metro1x'));if(s)({stock,got,free,selling}=s)}catch(e){}};
window.fresh=()=>{if(Date.now()-armed<5000){armed=0;init(Date.now()%1e6+1);refresh();stock=[0,0,0,0,0,0];got=0;say('Novo mapa criado.')}else{armed=Date.now();say('Clique de novo em “Novo mapa” em até 5 segundos para apagar a cidade atual.')}};
