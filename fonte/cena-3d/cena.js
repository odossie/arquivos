import * as T from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),sm=(a,b,x)=>{const t=cl((x-a)/(b-a));return t*t*(3-2*t)},eo=x=>1-Math.pow(1-cl(x),4),mix=(a,b,t)=>a+(b-a)*t;
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
export const r=new T.WebGLRenderer({canvas:document.querySelector('canvas'),antialias:true,alpha:true,preserveDrawingBuffer:true});
r.toneMapping=T.NeutralToneMapping;r.toneMappingExposure=1;r.autoClear=false;r.setClearColor(0,1);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;
const TL=new T.TextureLoader(),tx=u=>TL.loadAsync(u).then(t=>{t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t});
const [cPaa,cLei,cSca,cMus]=await Promise.all(['img/paa.webp','img/leis.webp','scan.png','img/muse.webp'].map(tx));
await Promise.all(['400 40px EL','400 40px AN'].map(f=>document.fonts.load(f)));
const roman=['I','II','III','IV','V','VI','VII','VIII','IX','X'];
// folhas: uma textura por item real do produto
function folha(tipo,i,asp){const c=document.createElement('canvas');c.height=512;c.width=Math.round(512*asp);const x=c.getContext('2d'),W=c.width,H=512;
 const G={paa:['#ded8c8','#211e1a','#b3201a'],leis:['#17130b','#d8a034','#d8a034'],scan:['#b8965f','#241a0e','#8d1f17'],muse:['#14090a','#ff4a4a','#e11d2a']}[tipo];
 x.fillStyle=G[0];x.fillRect(0,0,W,H);
 for(let k=0;k<260;k++){x.fillStyle=`rgba(${tipo=='paa'||tipo=='scan'?'60,40,20':'255,255,255'},${rnd()*.03})`;x.fillRect(rnd()*W,rnd()*H,rnd()*60,rnd()*40)}
 x.fillStyle=x.strokeStyle=G[1];x.lineWidth=2;const m=W*.1;
 if(tipo=='paa'){x.font='19px EL';x.fillText('REGISTRO Nº '+String(i+1).padStart(2,'0'),m,56);x.fillStyle=G[2];x.fillRect(m,72,52,4);x.fillStyle=G[1];x.font='84px EL';x.fillText(String(i+1).padStart(2,'0'),m,165);for(let k=0;k<9;k++){x.globalAlpha=.45;x.fillRect(m,205+k*28,(W-2*m)*(.62+rnd()*.38),3)}}
 if(tipo=='leis'){x.strokeRect(m*.6,m*.6,W-m*1.2,H-m*1.2);x.textAlign='center';x.font='26px AN';x.fillText('LEI',W/2,82);x.font='170px AN';x.fillText(String(i+1),W/2,330,W-m*2.4);x.fillRect(W/2-40,372,80,4)}
 if(tipo=='scan'){x.font='20px EL';x.fillText('ARQUIVO',m,60);x.font='88px EL';x.fillText('00'+(i+1),m,150);x.strokeRect(m,180,W-2*m,120);x.globalAlpha=.55;for(let k=0;k<6;k++)x.fillRect(m,335+k*24,(W-2*m)*(.5+rnd()*.5),3)}
 if(tipo=='muse'){x.lineWidth=5;x.strokeStyle=G[2];x.strokeRect(12,12,W-24,H-24);x.font='150px AN';x.fillText(String(i+1).padStart(2,'0'),m*.8,240);x.globalAlpha=.75;x.fillStyle='#fff';for(let k=0;k<4;k++)x.fillRect(m*.8,300+k*38,(W-2*m)*(.5+rnd()*.5),8)}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
const bordas=(cor1,cor2)=>{const c=document.createElement('canvas');c.width=64;c.height=8;const x=c.getContext('2d');for(let i=0;i<64;i++){x.fillStyle=i%3?cor1:cor2;x.fillRect(i,0,1,8)}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
export const P={
 paa:{n:21,asp:.705,capa:cPaa,lomb:'#c9c2b0',e:.05,cor:'#e2dbca',esp:.085},
 leis:{n:10,asp:.667,capa:cLei,lomb:'#0e0b06',e:.03,cor:'#d8a034',esp:.075},
 scan:{n:8,asp:.692,capa:cSca,lomb:'#100e0a',e:.03,cor:'#c2a06a',esp:.095},
 muse:{n:41,asp:1.2,capa:cMus,lomb:'#160607',e:.02,cor:'#d91c26',esp:.06}};
export const std=o=>new T.MeshStandardMaterial(o);
export function livro(k){const p=P[k],g=new T.Group(),A=p.asp,D=p.esp; // altura 1, base em y=0, centro em x
 const pg=std({map:bordas(k=='muse'?'#2a0d0e':'#ddd6c5',k=='muse'?'#120506':'#a39c8a'),roughness:.9}),lo=std({color:p.lomb,roughness:.55});
 const mi=new T.Mesh(new T.BoxGeometry(A*.975,.978,D),[pg,lo,pg,pg,std({color:k=='muse'?'#1a0809':'#d6cfbd',roughness:.9}),lo]);mi.position.set(0,.5,0);
 const tr=new T.Mesh(new T.BoxGeometry(A,1,.008),lo);tr.position.set(0,.5,-D/2-.004);
 const du=new T.Group();du.position.set(-A/2,.5,D/2+.006);
 const fr=std({map:p.capa,roughness:.48,metalness:.02});if(k=='muse'){fr.emissive=new T.Color('#fff');fr.emissiveMap=p.capa;fr.emissiveIntensity=.45}
 const cp=new T.Mesh(new T.BoxGeometry(A,1,.01),[lo,lo,lo,lo,fr,lo]);cp.position.x=A/2;du.add(cp);
 const lb=new T.Mesh(new T.BoxGeometry(.01,1,D+.02),lo);lb.position.set(-A/2-.003,.5,0);
 g.add(mi,tr,du,lb);g.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=true});g.userData={mi,tr,du,lb,D,A};return g}
export function fl(k,i){const p=P[k],geo=new T.PlaneGeometry(p.asp,1,10,8),m=std({map:folha(k,i,p.asp),side:T.DoubleSide,roughness:.75});if(k=='muse'){m.emissive=new T.Color('#fff');m.emissiveMap=m.map;m.emissiveIntensity=.8}if(k=='leis'){m.emissive=new T.Color('#fff');m.emissiveMap=m.map;m.emissiveIntensity=.35;m.roughness=.4}
 const o=new T.Mesh(geo,m);o.castShadow=o.receiveShadow=true;o.userData.b=geo.attributes.position.array.slice();o.userData.i=i;return o}
export function curva(o,c,on=0,f=0){const b=o.userData.b,a=o.geometry.attributes.position,q=a.array;for(let j=0;j<b.length;j+=3){const x=b[j],y=b[j+1];if(Math.abs(c)>.001){const R=1/c;q[j]=R*Math.sin(x/R);q[j+2]=R*(Math.cos(x/R)-1)}else{q[j]=x;q[j+2]=0}q[j+1]=y;q[j+2]+=on*Math.sin(y*5+f+x*2)}a.needsUpdate=true;o.geometry.computeVertexNormals()}

export function filme(){
 const s=new T.Scene();const pm=new T.PMREMGenerator(r);s.environment=pm.fromScene(new RoomEnvironment(),.04).texture;s.environmentIntensity=.2;
 const key=new T.DirectionalLight('#fff8ee',1.5),foco=new T.SpotLight('#fff7ec',1250,0,.36,1,2);foco.position.set(-8,9,17);foco.target.position.set(.5,.6,0);s.add(foco,foco.target);key.position.set(-6,8,14);key.castShadow=true;key.shadow.mapSize.set(1536,1536);Object.assign(key.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:1,far:40});key.shadow.bias=-.0008;key.shadow.normalBias=.03;
 const r1=new T.DirectionalLight('#ffe6bd',3.2);r1.position.set(9,5,-7);const r2=new T.DirectionalLight('#ff8a6a',.55);r2.position.set(-10,3,-6);s.add(key,r1,r2);
 const mundo=new T.Group();s.add(mundo);
 const pr=['paa','leis','scan','muse'].map((k,j)=>{const L=livro(k),F=Array.from({length:P[k].n},(_,i)=>fl(k,i));mundo.add(L,...F);return{k,j,L,F}});
 // fiapos de papel soltos
 const cis=Array.from({length:46},(_,i)=>{const m=new T.Mesh(new T.PlaneGeometry(.025+rnd()*.05,.02+rnd()*.05),std({color:['#8f8a7e','#bdb6a6','#7d6231','#6f5c3d','#8f8a7e'][i%5],side:T.DoubleSide,roughness:.8}));m.userData={x:(rnd()*2-1),y:rnd(),z:-1-rnd()*5,a:rnd()*6,b:rnd()*6,v:.4+rnd()};mundo.add(m);return m});
 // ondas no chão
 const an=[];pr.forEach(p=>{p.an=[0,1,2].map(q=>{const m=new T.Mesh(new T.RingGeometry(.993,1,160),new T.MeshBasicMaterial({color:P[p.k].cor,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));m.rotation.x=-Math.PI/2;s.add(m);an.push(m);return m})});
 const os=new T.Scene(),oc=new T.OrthographicCamera(-1,1,1,-1,0,1),vm=new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:{y:{value:0},h:{value:.3},f:{value:1}},vertexShader:'varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;uniform float y,h,f;void main(){float d=clamp((y-v.y)/h,0.,1.);gl_FragColor=vec4(0.,0.,0.,1.-f*.3*pow(1.-d,1.6));}'});os.add(new T.Mesh(new T.PlaneGeometry(2,2),vm));
 const cam=new T.PerspectiveCamera(),q0=new T.Quaternion(),q1=new T.Quaternion(),e=new T.Euler(),v=new T.Vector3(),D=23.4;
 const DESK={hero:[0,-2.65,6.4],chao:[-2.65,-.85],s:[[-5.42,-.85,4.15],[-1.98,-.85,4.15],[1.5,-.85,4.15],[5.42,-.85,3.2]]};
 const CEL={hero:[0,-2.6,7.1],chao:[-2.6,-4.4],s:[[-2.05,1.7,4.4],[2.05,1.7,4.4],[-2.05,-4.4,4.4],[2.05,-4.4,3.2]]};
 return function(ti,tf,W,H){r.setPixelRatio(1);r.setSize(W,H,false);const cel=H>W,M=cel?CEL:DESK,alt=cel?19.2:10.8;cam.fov=2*Math.atan(alt/2/D)*180/Math.PI;cam.aspect=W/H;cam.near=5;cam.far=60;cam.position.set(0,1.1,D);cam.updateProjectionMatrix();cam.rotation.set(0,0,0);cam.setViewOffset(W,H,0,1.1/alt*H,W,H);
  const mv=sm(0,.42,tf),F=mix(M.chao[0],M.chao[1],mv);
  for(const p of pr){const h=p.j==0,[sx,sy,sh]=M.s[p.j];const X=h?mix(M.hero[0],sx,mv):sx,Y=h?mix(M.hero[1],sy,mv):sy,S=h?mix(M.hero[2],sh,mv):sh;
   const t=h?ti:cl((tf-(.06+.12*(p.j-1)))/.62),{L,F:FF}=p,u=L.userData,n=FF.length;
   const gira=mix(1.1,h?mix(.3,.2,mv):[0,.12,-.12,-.2][p.j],eo((t-.55)/.45));
   L.position.set(X,Y,0);L.scale.setScalar(S);L.rotation.set(0,gira,0);
   const pouso=sm(.5,.8,t);L.visible=t>.52;u.mi.visible=pouso>.02;u.mi.scale.z=Math.max(.02,pouso);u.mi.position.z=-u.D/2*(1-pouso);u.lb.visible=pouso>.5;
   const f=eo((t-.7)/.28);u.du.rotation.y=-2.5*(1-f);u.du.visible=t>.6;const esc=sm(.56,.7,t);u.tr.scale.y=Math.max(.001,esc);u.tr.position.y=.5*esc;u.du.scale.y=Math.max(.001,sm(.6,.74,t));u.du.position.y=.5*u.du.scale.y;
   L.updateMatrixWorld();
   FF.forEach((o,i)=>{const a=i/n,t0=.16+a*.2,w=cl((t-t0)/.5);
    if(i==0&&t<.2){const c=t/.17;o.visible=t>0&&c<1.15;const c2=cl(c);o.scale.setScalar(S*.34);o.position.set(X+Math.sin(c2*5)*S*.12*(1-c2),Y+S*(1.35*(1-c2*c2))+.05,0);o.rotation.set(-1.2+Math.cos(c2*7)*.5*(1-c2)-.3*c2,Math.sin(c2*5)*.7,Math.cos(c2*5)*.45*(1-c2));curva(o,1.6,.05,c2*9);return}
    o.visible=w>0&&t<.88;if(!o.visible)return;
    const co=sm(0,.4,w),es=sm(.12,.72,w),po=sm(.66,1,w),ang=a*Math.PI*2*(n>12?3.236:1)+es*5.2+.4;
    const R=S*(.1+.44*Math.sin(Math.min(1,co)*Math.PI/2))*(1-.12*es),y=S*(.10+.34*Math.sin(co*Math.PI*.6)*(1-es)+es*(.16+.72*((i*.618)%1)));
    v.set(X+Math.cos(ang)*R,Y+y,Math.sin(ang)*R*.8);
    e.set(-.9*(1-es)+.25*Math.sin(i*2.3+w*4),Math.PI/2-ang,.3*Math.sin(i*1.7+w*5),'YXZ');q0.setFromEuler(e);
    e.set(0,gira,0);q1.setFromEuler(e);const z=(a-.5)*u.D*.9*S;
    o.position.set(mix(v.x,X+Math.sin(gira)*z,po),mix(v.y,Y+S*.5,po),mix(v.z,Math.cos(gira)*z,po));o.quaternion.copy(q0).slerp(q1,po);
    o.scale.setScalar(S*mix(mix(.12,.3,co),.965,po)*(p.k=='muse'?mix(.62,1,po):1));curva(o,mix(1.7,0,po),.05*(1-po),w*8+i)});
   p.an.forEach((m,q)=>{const c=t-.17-q*.055,g=eo(c/.75),fim=[.34,.5,.68][q];m.visible=c>0;m.position.set(X,h?F:Y,0);m.scale.setScalar(Math.max(.01,S*fim*g*1.25));m.material.opacity=mix(.85,cel&&tf>0?.2*(1-sm(.5,1,tf)):.2-.05*q,sm(0,.6,c))});
  }
  const ex=sm(.18,.6,ti);cis.forEach((m,i)=>{const d=m.userData,w=cel?5:9;m.visible=ti>.18;const g=mix(.15,1,eo((ti-.18)/.7));m.position.set(d.x*w*g,F+(.3+d.y*(cel?9:7.2))*g+Math.sin(tf*4+d.a)*.3,d.z);m.rotation.set(d.a+ti*4*d.v+tf*5,d.b+ti*3+tf*4*d.v,0);m.scale.setScalar(ex)});
  // reflexo no chão molhado, depois a cena
  r.clear();const fr=cel?1-sm(.25,.6,tf):1;if(fr>0){mundo.scale.y=-1;mundo.position.y=2*F;an.forEach(m=>m.layers.set(1));r.render(s,cam);mundo.scale.y=1;mundo.position.y=0;an.forEach(m=>m.layers.set(0));vm.uniforms.y.value=(F*2)/alt;vm.uniforms.h.value=(cel?4.6:3.2)/alt*2;vm.uniforms.f.value=fr;r.render(os,oc)}
  r.clearDepth();r.render(s,cam)}
}

/* cenas paradas: cada arquivo no mundo da própria capa, com a contagem real de itens */
export function mundos(){const pm=new T.PMREMGenerator(r),env=pm.fromScene(new RoomEnvironment(),.04).texture;
 return function(k,W,H,camada){ // camada: 0 fundo, 1 frente
  sd=11;const s=new T.Scene();s.environment=env;const p=P[k];r.setSize(W,H,false);
  const C={paa:{f:'#1b1916',l:'#fff3e4',b:'#e8dcc0',i:.45},leis:{f:'#170f03',l:'#ffe2a6',b:'#ffb02e',i:1.1},scan:{f:'#120d07',l:'#ffe8c4',b:'#e0a85c',i:1},muse:{f:'#160205',l:'#ffe9e6',b:'#ff1e2c',i:1}}[k];
  s.environmentIntensity=.16;s.fog=new T.Fog(C.f,15,38);s.background=camada?null:new T.Color(C.f);
  const cam=new T.PerspectiveCamera(30,W/H,.5,80);cam.position.set(0,2.5,14);cam.lookAt(0,2.55,0);
  const lu=(c,i,x,y,z,a,sh,tx=0,ty=2,tz=0)=>{const l=new T.SpotLight(c,i,0,a,1,1.7);l.position.set(x,y,z);l.target.position.set(tx,ty,tz);if(sh){l.castShadow=true;l.shadow.mapSize.set(2048,2048);l.shadow.bias=-.0006;l.shadow.normalBias=.03}s.add(l,l.target)};
  lu(C.l,k=='paa'?250:420,-6,8,9,.42,true);lu(C.b,900*C.i,7,7,-9,.8,true,0,1,-1);lu(C.b,700*C.i,-8,6,-12,.9,false,0,1,-3);
  const ch=new T.Mesh(new T.PlaneGeometry(90,70),std({color:k=='paa'?'#3a352c':'#1a140d',roughness:.42,metalness:.35}));ch.rotation.x=-Math.PI/2;ch.receiveShadow=true;s.add(ch);
  const fundo=[],poe=(o,x,y,z,ry=0,rx=0,rz=0)=>{o.position.set(x,y,z);o.rotation.set(rx,ry,rz);s.add(o);fundo.push(o);return o};
  if(k=='paa')for(let i=0;i<21;i++){const o=fl(k,i),lado=i%2?1:-1,q=Math.floor(i/2);o.scale.setScalar(3.1);curva(o,.25*lado,.012,i);poe(o,lado*(3.1+q%5*1.75+(q>4?.8:0)),1.75+(q>4?.5:0)+rnd()*.35,-2.2-q%5*1.5-(q>4?5:0),-lado*(.25+rnd()*.3),-.04,(rnd()-.5)*.1)}
  if(k=='leis')for(let i=0;i<10;i++){const lado=i%2?1:-1,q=Math.floor(i/2),f=fl(k,i);const h=4.6+q*.5;const b=new T.Mesh(new T.BoxGeometry(1.75,h,.8),std({color:'#1a1309',roughness:.35,metalness:.5}));b.castShadow=b.receiveShadow=true;const x=lado*(2.9+q*1.65),z=-1.6-q*2.6,ry=-lado*.32;poe(b,x,h/2,z,ry);f.scale.setScalar(2.1);curva(f,0);poe(f,x+Math.sin(ry)*.42,h-1.55,z+Math.cos(ry)*.42,ry)}
  if(k=='scan'){for(let i=0;i<8;i++){const lado=i%2?1:-1,q=Math.floor(i/2),g=new T.Group(),m=std({color:'#a8834c',roughness:.8});const a=new T.Mesh(new T.BoxGeometry(2.3,3,.06),m),t=new T.Mesh(new T.BoxGeometry(.8,.32,.06),m);t.position.set(-.6,1.62,0);const f=fl(k,i);f.scale.setScalar(2.55);curva(f,0);f.position.set(.1,-.1,.07);const f2=f.clone();f2.position.set(.02,.08,.045);f2.rotation.z=.04;[a,t].forEach(o=>{o.castShadow=o.receiveShadow=true});g.add(a,t,f,f2);poe(g,lado*(2.75+q*1.9),1.5,-1.4-q*2.1,-lado*.4,-.05)}
   const raio=new T.Mesh(new T.PlaneGeometry(60,.03),new T.MeshBasicMaterial({color:'#ffd9a0',transparent:true,opacity:.9,fog:false}));poe(raio,0,2.05,-6.2)}
  if(k=='muse')for(let i=0;i<41;i++){const o=fl(k,i),c=i%9,l=Math.floor(i/9);o.scale.setScalar(1.12);curva(o,0);const x=(c-4+(l==4?2:0))*1.72;poe(o,x,.75+l*1.35,-3.5-Math.abs(x)*-.28-rnd()*.6,-x*.09)}
  const L=livro(k);const sc=k=='muse'?2.9:3.95;L.scale.setScalar(sc);L.position.set(0,0,.6);L.rotation.y=k=='muse'?-.22:.3;s.add(L);
  // pilha baixa sob o livro
  if(camada){fundo.forEach(o=>o.visible=false);ch.visible=false;s.fog=null;r.setClearColor(0,0)}else{r.setClearColor(0,1)}
  r.clear();
  if(!camada){ // reflexo do livro
   const G=L;G.scale.y*=-1;ch.visible=false;const bk=s.background;r.render(s,cam);G.scale.y*=-1;ch.visible=true;s.background=null;ch.material.transparent=true;ch.material.opacity=.8;r.clearDepth()}
  r.render(s,cam);r.setClearColor(0,1)}}
export function fases(){const pm=new T.PMREMGenerator(r),env=pm.fromScene(new RoomEnvironment(),.04).texture;
 return function(q,W,H){sd=5;const s=new T.Scene();s.environment=env;s.environmentIntensity=.18;s.background=new T.Color('#000');r.setSize(W,H,false);
  const cam=new T.PerspectiveCamera(28,W/H,.5,60);cam.position.set(0,2.3,14.2);cam.lookAt(0,0,0);
  const l=new T.SpotLight('#fff3e6',235,0,.62,1,1.7);l.position.set(-5,7,9);l.castShadow=true;l.shadow.mapSize.set(2048,2048);l.shadow.bias=-.0006;l.shadow.normalBias=.03;const b=new T.SpotLight(['#ffe0b0','#d8a034','#d91c26','#c2a06a'][q],420,0,.8,1,1.7);b.position.set(6,5,-7);s.add(l,l.target,b,b.target);
  if(q<3)for(let i=0;i<7;i++){const o=fl('paa',q*7+i),a=(i-3)/3;o.scale.setScalar(3.1);curva(o,.22,.02,i);
   if(q==0){o.position.set(a*.95,-a*1.05,-i*-.32-1);o.rotation.set(-.12,.42,-a*.2)}
   if(q==1){o.position.set(Math.sin(i*2.1)*.35,(i-3)*.62,-1+i*.06);o.rotation.set(-1.02,0,(i%2?1:-1)*(.12+rnd()*.25))}
   if(q==2){const an=-a*.62;o.position.set(-Math.sin(an)*1.75,Math.cos(an)*1.9-1.9,i*.07);o.rotation.set(-.08,.05,an);o.scale.setScalar(2.35)}
   s.add(o)}
  else{const L=livro('paa');L.scale.setScalar(3.5);L.position.set(.1,-1.75,0);L.rotation.set(0,.42,0);L.userData.du.rotation.y=-.75;s.add(L);const f=fl('paa',20);f.scale.setScalar(.985*4.1);curva(f,0);f.position.set(0,.5,L.userData.D/2+.004);f.scale.setScalar(.97);L.add(f)}
  r.clear();r.render(s,cam)}}

export function grupo(){const pm=new T.PMREMGenerator(r),env=pm.fromScene(new RoomEnvironment(),.04).texture;return function(W,H){sd=3;const s=new T.Scene();s.environment=env;s.environmentIntensity=.14;s.background=new T.Color('#070504');s.fog=new T.Fog('#070504',16,34);r.setSize(W,H,false);
 const cam=new T.PerspectiveCamera(30,W/H,.5,60);cam.position.set(0,2.7,14);cam.lookAt(0,2.2,0);const lu=(c,i,x,y,z,a,sh,tx=2.4)=>{const l=new T.SpotLight(c,i,0,a,1,1.7);l.position.set(x,y,z);l.target.position.set(tx,1.6,0);if(sh){l.castShadow=true;l.shadow.mapSize.set(2048,2048);l.shadow.bias=-.0006;l.shadow.normalBias=.03}s.add(l,l.target)};
 lu('#fff3e4',190,-3,7,10,.36,true);lu('#ffb02e',620,9,6,-8,.8,true);lu('#ff2a30',90,-4,5,-9,.8,false);
 const ch=new T.Mesh(new T.PlaneGeometry(80,60),std({color:'#1c140d',roughness:.4,metalness:.35,transparent:true,opacity:.82}));ch.rotation.x=-Math.PI/2;ch.receiveShadow=true;
 const g=new T.Group();[['paa',3.6,.45,1.3,.3],['leis',3.75,2.95,.2,.05],['scan',3.7,-1.75,-.6,.3],['muse',1.8,3.75,1.7,-.26]].forEach(([k,h,x,z,ry])=>{const L=livro(k);L.scale.setScalar(h);L.position.set(x,0,z);L.rotation.y=ry;g.add(L)});
 for(let i=0;i<9;i++){const o=fl(['paa','leis','scan'][i%3],i%8);o.scale.setScalar(1.3);curva(o,.5,.03,i);o.position.set(-7+rnd()*13,3+rnd()*2.6,-5-rnd()*4);o.rotation.set(rnd()*2-1,rnd()*2-1,rnd()*2-1);s.add(o)}
 s.add(g);g.scale.y=-1;r.clear();r.render(s,cam);g.scale.y=1;s.add(ch);s.background=null;r.clearDepth();r.render(s,cam)}}
export {T,cl,sm,mix,rnd};
