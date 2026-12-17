// luz, céu, paleta e efeitos (brilho e tilt-shift; tecla O liga/desliga)
TC.splice(0,6,'#8fae6b','#3a86ad','#739a58','#5d5a55','#b07d5c','#7d6c90');
const lerp=(a,b,t)=>a.clone().lerp(b,t),cor=h=>new V.Color(h);
const CEU={noite:cor('#141d36'),dia:cor('#b4d2e6'),ouro:cor('#efb993')},SOL={dia:cor('#fff1d6'),ouro:cor('#ffac62')};
let claro=1,fx=true;
sc.onBeforeRender=()=>{claro=Math.max(0,Math.min(1,Math.sin((hour-5)/15*PI)*2));
const ouro=Math.max(0,1-Math.min(Math.abs(hour-6.5),Math.abs(hour-18.5))/2);
sc.background.copy(lerp(lerp(CEU.noite,CEU.dia,claro),CEU.ouro,ouro*.8));sc.fog.color.copy(sc.background);
sun.color.copy(lerp(SOL.dia,SOL.ouro,ouro));sun.intensity=.12+.58*claro;
hemi.color.copy(lerp(cor('#7f93c8'),cor('#dcebff'),claro));hemi.groundColor.set('#6b6250');hemi.intensity=.38+.16*claro};
// vidro com reflexo do sol
{const a=win.material,m=new V.MeshPhongMaterial({map:a.map,emissive:a.emissive,emissiveMap:a.emissiveMap,specular:'#9dc3df',shininess:70});m.onBeforeCompile=a.onBeforeCompile;win.material=m}
// passe único sobre a tela pronta
let tela;const tam=new V.Vector2(),zero=new V.Vector2(),fxCam=new V.OrthographicCamera(-1,1,1,-1,0,1),fxCena=new V.Scene();
const fxMat=new V.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{t:{value:null},px:{value:new V.Vector2()},noite:{value:0}},
vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
fragmentShader:`uniform sampler2D t;uniform vec2 px;uniform float noite;varying vec2 v;
void main(){vec3 c=texture2D(t,v).rgb,borr=c,luz=vec3(0.);float f=smoothstep(.2,.5,abs(v.y-.48)),corte=mix(.93,.38,noite);
for(int i=0;i<12;i++){float a=float(i)*2.39996,r=sqrt((float(i)+.5)/12.);vec2 d=vec2(cos(a),sin(a))*r*px;
borr+=texture2D(t,v+d*5.*f).rgb;luz+=max(texture2D(t,v+d*14.).rgb-corte,0.);}
c=mix(c,borr/13.,f)+luz/12.*mix(.4,2.6,noite);
c=mix(vec3(dot(c,vec3(.299,.587,.114))),c,1.12);c*=1.-.22*smoothstep(.4,.85,distance(v,vec2(.5)));
gl_FragColor=vec4(c,1.);}`});
fxCena.add(new V.Mesh(new V.PlaneGeometry(2,2),fxMat));
sc.onAfterRender=()=>{if(!fx)return;rd.getDrawingBufferSize(tam);
if(!tela||tela.image.width!=tam.x||tela.image.height!=tam.y){if(tela)tela.dispose();tela=new V.DataTexture(new Uint8Array(tam.x*tam.y*3),tam.x,tam.y,V.RGBFormat);tela.minFilter=tela.magFilter=V.LinearFilter;tela.needsUpdate=true}
rd.copyFramebufferToTexture(zero,tela);fxMat.uniforms.t.value=tela;fxMat.uniforms.px.value.set(rd.getPixelRatio()/tam.x,rd.getPixelRatio()/tam.y);fxMat.uniforms.noite.value=1-claro;rd.render(fxCena,fxCam)};
addEventListener('keydown',e=>{if(e.key.toLowerCase()=='o')fx=!fx});
