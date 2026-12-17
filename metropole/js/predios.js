// casas (zona residencial nível 1): 6 formatos em 2 paletas, com a frente virada para a rua
const vidro=new V.MeshLambertMaterial({color:'#5b7f9e',emissive:'#ffc766',emissiveIntensity:0});
const CASAS=(()=>{const mat=new V.MeshLambertMaterial({vertexColors:true});
function junta(l){const p=[],n=[],c=[];for(const[g0,col]of l){const g=g0.index?g0.toNonIndexed():g0,k=new V.Color(col);p.push(...g.attributes.position.array);n.push(...g.attributes.normal.array);for(let j=0;j<g.attributes.position.count;j++)c.push(k.r,k.g,k.b)}
const o=new V.BufferGeometry();[['position',p],['normal',n],['color',c]].forEach(([a,v])=>o.setAttribute(a,new V.Float32BufferAttribute(v,3)));return o}
const nova=(g,m)=>{const o=inst(g,6000);o.material=m;o.castShadow=o.receiveShadow=true;return o};
return Array.from({length:12},(_,v)=>{const f=v%6,p=v/6|0,
par=[['#f0e2c4','#e8b98f','#cfdcc4','#f4f1ea','#f5f5f2','#bcd4e0'],['#d99a86','#f3d98b','#b9c9e3','#e3c7a8','#c9d2d4','#f2c7c0']][p][f],
tel=[['#b5523f','#5a6470','#9a4b3c','#7d3f36','#6f777c','#3f6f6a'],['#4f5d73','#a8482f','#6d4c41','#2f6f62','#4c5560','#b5643c']][p][f],a=[],j=[];
const cx=(w,h,d,x,y,z,c,l=a)=>l.push([new V.BoxGeometry(w,h,d).translate(x,y+h/2,z),c]);
const prisma=(w,h,d)=>new V.ExtrudeGeometry(new V.Shape([new V.Vector2(-w/2,0),new V.Vector2(w/2,0),new V.Vector2(0,h)]),{depth:d,bevelEnabled:false}).translate(0,0,-d/2);
// telhado de duas águas com oitão na cor da parede; giro PI/2 = cumeeira de lado a lado
const duas=(w,h,d,x,y,z,g=0)=>a.push([prisma(w+.06,h,d+.05).rotateY(g).translate(x,y,z),tel],[prisma(w-.02,h-.035,d+.056).rotateY(g).translate(x,y,z),par]);
const janela=(x,y,z,w=.09)=>{cx(w+.025,.115,.012,x,y-.012,z,'#fff');cx(w,.09,.018,x,y,z,'#fff',j)};
const lado=(x,y,z)=>{cx(.012,.115,.115,x,y-.012,z,'#fff');cx(.018,.09,.09,x,y,z,'#fff',j)};
const porta=(x,z)=>{cx(.08,.17,.016,x,.02,z,'#6b4a36');cx(.09,.006,.48-z,x,.02,(.48+z)/2,'#d6cfbd')};
const arvore=(x,z)=>a.push([new V.CylinderGeometry(.018,.025,.16,5).translate(x,.1,z),'#7a5a40'],[new V.IcosahedronGeometry(.11).translate(x,.25,z),p?'#4b8a3c':'#62a04a'],[new V.IcosahedronGeometry(.07).translate(x+.04,.34,z),'#74ad52']);
cx(.96,.02,.96,0,0,0,p?'#7fae5c':'#74a556');
const cerca=f==4?'#3f7a3a':p?'#a9825c':'#f4f1e6';
cx(.94,.08,.018,0,.02,-.465,cerca);for(const s of[-.465,.465]){cx(.018,.08,.94,s,.02,0,cerca);cx(.2,.08,.018,s*.78,.02,.465,cerca)}
if(f==0){cx(.52,.26,.4,0,.02,-.05,par);duas(.4,.2,.52,0,.28,-.05,PI/2);cx(.07,.22,.07,.15,.34,-.13,'#9a5a48');
cx(.3,.02,.13,0,.22,.21,tel);for(const s of[-.13,.13])cx(.016,.2,.016,s,.02,.26,'#fff');porta(0,.154);janela(-.17,.1,.154);janela(.17,.1,.154);lado(.262,.1,-.05);arvore(-.34,-.3);arvore(.34,.29)}
else if(f==1){cx(.4,.28,.46,-.13,.02,-.06,par);duas(.4,.2,.46,-.13,.3,-.06);cx(.28,.2,.36,.22,.02,-.02,par);cx(.31,.025,.39,.22,.22,-.02,tel);cx(.2,.15,.012,.22,.02,.165,'#8b9096');cx(.22,.006,.3,.22,.02,.32,'#aaa9a2');
porta(-.2,.174);janela(-.03,.11,.174);janela(-.13,.33,.2,.06);lado(-.332,.11,-.06);arvore(.3,-.35)}
else if(f==2){cx(.6,.25,.28,.02,.02,-.18,par);duas(.28,.17,.6,.02,.27,-.18,PI/2);cx(.28,.25,.32,-.14,.02,.1,par);duas(.28,.17,.32,-.14,.27,.1);
porta(.14,-.036);janela(-.14,.11,.264,.13);janela(.26,.1,-.036);lado(.322,.1,-.18);arvore(.31,.25)}
else if(f==3){cx(.44,.48,.38,0,.02,-.08,par);a.push([new V.ConeGeometry(.71,.2,4).rotateY(PI/4).scale(.52,1,.46).translate(0,.6,-.08),tel]);
cx(.46,.022,.1,0,.25,.155,'#ddd');cx(.46,.06,.012,0,.27,.2,'#59636b');porta(0,.114);for(const s of[-.14,.14]){janela(s,.1,.114);janela(s,.34,.114)}lado(.222,.34,-.08);arvore(.34,-.3);arvore(-.34,.29)}
else if(f==4){cx(.6,.24,.4,0,.02,-.08,par);cx(.63,.025,.43,0,.26,-.08,tel);cx(.34,.2,.32,.11,.285,-.1,p?'#8a6a52':'#4a545c');cx(.37,.025,.35,.11,.485,-.1,'#eee');
cx(.2,.014,.26,-.18,.29,-.08,'#24528c');porta(-.18,.124);janela(.12,.09,.124,.26);janela(.11,.34,.064,.2);arvore(.35,.29)}
else{cx(.42,.24,.32,-.14,.02,.06,par);duas(.32,.19,.42,-.14,.26,.06,PI/2);cx(.065,.2,.065,-.28,.3,0,'#9a5a48');porta(-.14,.224);janela(-.27,.1,.224);janela(-.01,.1,.224);
cx(.32,.012,.24,.21,.02,-.24,'#eee');cx(.27,.016,.19,.21,.021,-.24,'#4fc3e0');arvore(.3,.27);arvore(-.33,-.3)}
return[nova(junta(a),mat),nova(junta(j),vidro)]})})();
function casa(i,x,z){let ry=(i%4)*PI/2;const dirs=[[N,0],[1,PI/2],[-N,PI],[-1,-PI/2]];
busca:for(let d=1;d<4;d++)for(const[k,g]of dirs){const j=i+k*d;if(road[j]&&(Math.abs(k)>1||(j/N|0)==(i/N|0))){ry=g;break busca}}
for(const m of CASAS[(Math.imul(i,2654435761)>>>16)%12])putRaw(m,x,0,z,1,1,1,'#ffffff',ry)}
{const acende=()=>{vidro.emissiveIntensity=.7*(1-claro);requestAnimationFrame(acende)};requestAnimationFrame(acende)}
