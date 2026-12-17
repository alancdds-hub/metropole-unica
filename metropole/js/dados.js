const N=256,T=N*N,$=id=>document.getElementById(id);
/* nome, ícone, custo, manutenção, tamanho, cor, efeitos */
const B=[],cats={};
function add(cat,name,ic,cost,up,s,col,fx={}){(cats[cat]=cats[cat]||[]).push(B.length);B.push({name,ic,cost,up,s,col,...fx})}
let c='Energia';
add(c,'Usina a carvão','🏭',8000,60,3,'#666',{pw:600,pol:12});add(c,'Usina a óleo','🛢️',12000,80,3,'#775',{pw:800,pol:8});add(c,'Turbina eólica','🌬️',2000,10,1,'#cde',{pw:60});add(c,'Painéis solares','☀️',9000,25,3,'#358',{pw:300});add(c,'Usina nuclear','☢️',40000,250,4,'#9a9',{pw:3000});
c='Água e esgoto';
add(c,'Caixa d’água','🚰',1500,10,1,'#6bd',{wt:150});add(c,'Estação de bombeamento','💧',7000,40,2,'#49c',{wt:900,shore:1});add(c,'Emissário de esgoto','🚽',2000,10,1,'#875',{sw:250,pol:6,shore:1});add(c,'Estação de tratamento','♻️',11000,70,3,'#697',{sw:1500});
c='Lixo';
add(c,'Aterro','🗑️',3000,25,3,'#976',{gb:500,pol:9});add(c,'Centro de reciclagem','♻️',9000,60,2,'#5a6',{gb:600,inc:25});add(c,'Incinerador','🔥',16000,110,3,'#a65',{gb:1800,pol:7,pw:100});
c='Segurança e saúde';
add(c,'Posto de bombeiros','🚒',4000,40,2,'#d55',{cov:1,r:18});add(c,'Quartel central','🧯',15000,120,3,'#b33',{cov:1,r:38});add(c,'Delegacia','🚓',4000,40,2,'#57c',{cov:2,r:18});add(c,'Sede da polícia','👮',15000,120,3,'#35a',{cov:2,r:38});add(c,'Clínica','🩺',4000,40,2,'#eee',{cov:4,r:18});add(c,'Hospital','🏥',18000,150,3,'#fcc',{cov:4,r:40});
c='Educação';
add(c,'Escola fundamental','🏫',5000,45,2,'#eb7',{cov:8,r:18});add(c,'Ensino médio','🎒',10000,80,3,'#d96',{cov:8,r:28});add(c,'Faculdade técnica','📐',18000,130,3,'#c75',{cov:8,r:36});add(c,'Biblioteca','📚',4000,25,2,'#ba8',{cov:8,r:12,hap:1});add(c,'Universidade','🎓',45000,300,5,'#a65',{cov:8,r:60,uni:1});
c='Parques';
add(c,'Praça','🌳',600,4,1,'#6b5',{cov:16,r:7});add(c,'Parque','⛲',2500,15,2,'#5a5',{cov:16,r:13});add(c,'Grande parque','🏞️',9000,50,4,'#494',{cov:16,r:26,tour:60});add(c,'Estádio','🏟️',30000,200,5,'#bbb',{cov:16,r:35,tour:300});add(c,'Centro de exposições','🎪',20000,120,4,'#c7a',{tour:250});
c='Transporte';
add(c,'Parada de ônibus','🚏',400,4,1,'#fd6',{cov:32,r:9});add(c,'Garagem de ônibus','🚌',5000,50,2,'#da4',{cov:32,r:22});add(c,'Estação de bonde','🚋',7000,60,2,'#c94',{cov:32,r:24});add(c,'Estação de trem','🚆',14000,90,3,'#889',{cov:32,r:32,tour:80,exp:80});add(c,'Terminal de balsas','⛴️',9000,60,2,'#68a',{cov:32,r:22,tour:90,shore:1});add(c,'Aeroporto municipal','🛩️',30000,180,6,'#999',{tour:350,pol:8});
c='Governo';
add(c,'Prefeitura','🏛️',10000,30,3,'#edb',{hap:5,one:1});add(c,'Secretaria de finanças','💰',8000,30,2,'#dc9',{tax:1,one:1});add(c,'Secretaria de urbanismo','📋',8000,30,2,'#cb9',{dem:1,one:1});
c='Especialização';
add(c,'Mina de carvão','⛏️',9000,70,3,'#444',{on:3,inc:220,pol:10});add(c,'Mina de minério','🪨',11000,80,3,'#a76',{on:4,inc:260,pol:9,ore:1});add(c,'Poço de petróleo','🛢️',8000,60,2,'#333',{on:5,inc:200,pol:8,oil:1});add(c,'Refinaria','⚗️',25000,180,4,'#766',{inc:550,pol:14,need:'oil'});add(c,'Fábrica de eletrônicos','💻',30000,200,4,'#8ac',{inc:700,need:'ore uni'});add(c,'Depósito comercial','📦',7000,40,3,'#b96',{exp:150});add(c,'Porto de cargas','🚢',22000,120,4,'#579',{exp:450,shore:1,pol:5});add(c,'Cassino','🎰',25000,150,3,'#a4a',{inc:150,tour:250,crime:1});add(c,'Hotel','🏨',9000,60,2,'#c8c',{tour:120});
c='Grandes obras';
add(c,'Aeroporto internacional','✈️',150000,700,10,'#aab',{tour:2000,exp:500,pol:9,one:1});add(c,'Megausina solar','🔆',120000,400,10,'#47a',{pw:6000,one:1});add(c,'Arcologia','🏙️',200000,800,8,'#7cc',{cov:52,r:45,house:8000,one:1});add(c,'Centro espacial','🚀',250000,900,10,'#dde',{inc:2500,tour:1500,need:'uni',one:1});

add('Segurança e saúde','Presídio','🔒',14000,110,3,'#778',{cov:2,r:30});add('Segurança e saúde','Cemitério','🪦',3000,15,3,'#8a8',{hap:2,one:1});
add('Energia','Usina geotérmica','🌋',18000,70,3,'#b85',{pw:900});add('Parques','Museu','🖼️',15000,90,3,'#dcb',{tour:220,cov:8,r:14});add('Parques','Zoológico','🦒',18000,120,5,'#7a5',{tour:320,cov:16,r:24});add('Parques','Torre mirante','🗼',22000,90,2,'#d65',{tour:400,one:1});
add('Especialização','Fazenda','🌾',4000,20,4,'#cb5',{inc:90});add('Especialização','Shopping','🛍️',16000,100,4,'#e9a',{inc:260,tour:100});
let debt=0,gd=1,redo=1,speed=1,ov=0,jam=0;
let seed,terr,road,zone,lvl,bld,anc,cov,money,day,tax,S={},dirty=1,tool='look',cat='Vias';
function rnd(a){return()=>(a=(a*16807)%2147483647)/2147483647}
