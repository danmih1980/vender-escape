import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
const $=id=>document.getElementById(id)
let renderer
try{renderer=new T.WebGLRenderer({canvas:$('view'),antialias:true,alpha:true})}catch(e){$('tip').textContent='Activează WebGL sau încearcă un browser actualizat.';throw e}
const scene=new T.Scene(),camera=new T.PerspectiveCamera(54,1,.1,160)
scene.fog=new T.Fog(0xffad8b,24,76)
function resize(){camera.aspect=innerWidth/innerHeight;camera.fov=camera.aspect<.9?68:54;camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(1.7,devicePixelRatio));renderer.setSize(innerWidth,innerHeight,false)}
resize();addEventListener('resize',resize)
scene.add(new T.HemisphereLight(0xfffaff,0x9395ff,2))
let sun=new T.DirectionalLight(0xfff3dd,2.1);sun.position.set(-6,10,5);scene.add(sun)
const mats={},geos={}
function mesh(parent,geo,color,x,y,z){let obj=new T.Mesh(geo,color.isMaterial?color:mats[color]??=new T.MeshStandardMaterial({color,roughness:.65}));obj.position.set(x,y,z);parent.add(obj);return obj}
function box(p,w,h,d,c,x,y,z,r=.1){let id=[w,h,d,r].join();return mesh(p,geos[id]??=new RoundedBoxGeometry(w,h,d,2,r),c,x,y,z)}
function sphere(p,r,c,x,y,z){return mesh(p,geos['s'+r]??=new T.SphereGeometry(r,16,12),c,x,y,z)}
function group(x,y,z){let g=new T.Group();scene.add(g);g.position.set(x,y,z);return g}
function label(p,txt,w,d,y,color='#302558'){
 let c=document.createElement('canvas');c.width=512;c.height=256;let ctx=c.getContext('2d');ctx.fillStyle=color;ctx.font='1000 '+(txt.length>2?132:211)+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,256,122,490)
 let tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 let m=mesh(p,new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}),0,y,0);m.rotation.x=-Math.PI/2;return m
}
const dark=0x20234e,cyan=0x25e3d6,gold=0xffbd15
const robot=group(0,0,0)
box(robot,.84,.74,.57,cyan,0,.91,0,.19)
box(robot,1.34,1.02,.92,cyan,0,1.74,0,.29)
box(robot,1.19,.76,.19,dark,0,1.75,.41,.19)
for(let s of [-1,1]){
 box(robot,.136,.3,.1,0x70fff5,.31*s,1.78,.52)
 box(robot,.2,.44,.47,dark,.67*s,1.72,0)
 box(robot,.26,.56,.35,cyan,.55*s,.93,0)
 sphere(robot,.16,dark,.55*s,.64,0)
}
box(robot,.24,.055,.06,0xffffff,0,1.57,.52)
box(robot,.08,.29,.08,dark,0,2.34,0);sphere(robot,.14,gold,0,2.51,0)
box(robot,.68,.62,.32,dark,0,.95,-.31)
box(robot,.43,.14,.08,gold,0,1,-.48)
const feet=[-1,1].map(s=>box(robot,.4,.47,.59,dark,.25*s,.265,0))
const shadow=mesh(scene,new T.CircleGeometry(.65,32),new T.MeshBasicMaterial({color:0x261349,opacity:.26,transparent:true}),0,.02,0);shadow.rotation.x=-Math.PI/2
const palette=[0xff719d,0xffac41,0xffdf46,0x5ee5ab,0x5fd2ff,0xa691ff,0xff89dd,0x6effdf]
const islands=[],pack=[]
const depth=13,stride=3.35,half=depth/2,letters='VENDERESCAPE'
let z=0
function keycap(parent,color,txt){
 const g=new T.Group();parent.add(g)
 box(g,3.8,.72,3.3,color,0,-.4,0,.2)
 box(g,3.5,.34,3.04,new T.Color(color).lerp(new T.Color(0xffffff),.29),0,-.17,0,.14)
 if(txt)label(g,txt,3,2.1,.015)
 return g
}
for(let i=0;i<9;i++){
 const count=i===8?0:4+i,g=group(0,0,z),color=palette[(i+3)%8]
 const island={g,z,count,built:0,edge:z-half,parts:[],bonus:[]}
 islands.push(island)
 box(g,17.1,2.45,depth,dark,0,-1.34,0,.4)
 box(g,17.2,.23,depth+.1,color,0,-.62,0)
 box(g,17,.42,depth,0x535288,0,-.23,0,.18)
 for(let row=-2;row<=2;row++)for(let col=-3;col<=3;col++)
  box(g,2.36,.2,2.53,(row+col)%2?0xc1defc:0xd9ecff,2.42*col,-.1,row*2.59,.07)
 for(let s of [-1,1]){
  box(g,.24,.15,12.5,color,s*8.18,.06,0)
  box(g,5.9,.18,.24,dark,5.14*s,.08,-6.22)
  for(let n=0;n<6;n++)box(g,.51,.08,.28,0xffcb37,s*(2.63+n),.19,-6.22)
  const mast=new T.Group();g.add(mast);mast.position.set(s*2.45,0,-5.95)
  box(mast,.35,1.55,.38,dark,0,.77,0)
  box(mast,.41,.42,.44,0x49ffce,0,1.54,0)
  if(count){
   let bonus=keycap(g,gold,'+2');bonus.scale.setScalar(.43);bonus.position.set(5*s,1,-1.6);bonus.rotation.x=.62
   island.bonus.push(bonus)
   let ring=mesh(g,new T.TorusGeometry(1,.08,6,30),gold,5*s,.06,-1.6);ring.rotation.x=Math.PI/2
  }
 }
 if(i){
  let gate=new T.Group();g.add(gate);gate.position.z=5.9;island.gate=gate
  for(let s of [-1,1])box(gate,.4,4,.4,cyan,s*3,2,0)
  box(gate,6.6,1.3,.52,dark,0,4.2,0)
  let sign=label(gate,i===8?'ESC':'0'+(i+1),3,1.5,4.2,'#fff');sign.position.z=.28;sign.rotation.x=0
 }
 if(count){
  for(let n=0;n<3;n++)for(let s of [-1,1]){
   const stripe=box(g,1.15,.045,.36,0x3046b4,s*.44,.03,-5.4+n*1.17,.02)
   stripe.rotation.y=-s*.56
  }
  for(let j=0;j<count;j++){
   let tile=keycap(g,palette[(j+i)%8],letters[j]);tile.position.z=-half-stride*(j+.5);tile.visible=false
   island.parts.push(tile)
   for(let s of [-1,1])box(g,.085,.07,2.8,0xffe6a5,s*1.89,-.32,tile.position.z)
  }
 }
 if(count){
  island.belts=[]
  for(let s of [-1,1]){
   const belt=new T.Group();g.add(belt);belt.position.set(4.95*s,0,2.7)
   box(belt,3.55,.29,4.35,dark,0,.1,0)
   for(let side of [-1,1])box(belt,.18,.38,4.35,0x33ffa2,side*1.68,.17,0)
   for(let j=0;j<7;j++)island.belts.push(box(belt,3,.04,.14,0x48739c,0,.26,0))
   label(belt,'SPEED',3.1,1.55,.31,'#70ffbf')
   for(let side of [-1,1])box(belt,1,.08,.23,0x59ff99,side*.4,.31,-1.27).rotation.y=-side*.6
  }
  island.start=island.edge-count*stride
  island.course=[]
  for(let j=0;j<4+Math.floor(i/2);j++){
   let x=j===0?0:((j+i)%2?1:-1)*(.65+.22*i)
   let w=6.9-.38*i, d=8-.065*i, p=new T.Group()
   g.add(p);p.position.set(x,0,island.start-z-j*11-d/2)
   box(p,w,1,d,dark,0,-.55,0,.19)
   box(p,w-.18,.26,d-.12,0x7166b5,0,-.13,0)
   for(let s of [-1,1])box(p,.14,.08,d-.24,0x41fff4,s*(w/2-.16),0,0)
   const trap=j%2===0?'spikes':'laser'
   const hazard=new T.Group();p.add(hazard);hazard.position.z=-d/2+.5
   box(p,w-.34,.06,.65,0xffcf27,0,.015,-d/2+2.75)
   for(let s of [-1,1])box(p,1.2,.06,.32,0xffffff,.5*s,.02,.55).rotation.y=-s*.55
   if(trap==='spikes'){
    for(let n=0;n<9;n++)mesh(hazard,new T.ConeGeometry(.34,.87,6),0xff3255,(n-4)*(w-.48)/9,.435,0)
   }else{
    for(let s of [-1,1])box(hazard,.37,1.42,.53,0x322449,s*(w/2-.19),.71,0)
    box(hazard,w,.24,.22,new T.MeshBasicMaterial({color:0xff1047}),0,.63,0)
    box(hazard,w,.08,.24,new T.MeshBasicMaterial({color:0xffe9cf}),0,.63,0)
   }
   const vine=new T.Group();p.add(vine);vine.position.z=hazard.position.z
   box(vine,w,.25,.25,0x195737,0,.53,0)
   for(let l=0;l<7;l++)mesh(vine,new T.ConeGeometry(.15,.43,6),0xf56b41,(l-3)*w/7,.83,0)
   island.course.push({x,originalX:x,w,d,p,trap,hazard,vine})
  }
  island.finish=island.start-island.course.length*11
 }
 z-=depth+stride*count+(island.course?.length||0)*11

}
for(let i=0;i<11;i++){
 let k=keycap(robot,palette[i%8],letters[i]);k.scale.set(.29,.31,.25);k.position.set(0,.94+i*.24,-.78);pack.push(k)
}
const lavaMat=new T.ShaderMaterial({
 uniforms:{time:{value:0},realm:{value:0}},
 vertexShader:`varying vec2 p;
 void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xz;gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:`varying vec2 p;uniform float time;uniform int realm;
 void main(){
 vec2 a=p*.84;float t=time*.52;
 a+=.44*sin(a.yx*1.32+t)+.16*cos(a.yx*3.1-t);
 float v=sin(a.x+t)+cos(a.y-t)+.54*cos(a.x+a.y+t);
 vec3 c=mix(vec3(.71,.055,.12),vec3(1.,.32,.035),smoothstep(-2.,1.4,v));
 c=mix(c,vec3(1.,.8,.15),1.-smoothstep(.0,.32,abs(v-.42)));
 c=mix(c,vec3(1.,.49,.33),smoothstep(20.,72.,distance(cameraPosition.xz,p)));
 if(realm==1)c=mix(vec3(.03,.31,.06),vec3(.76,1.,.04),smoothstep(-1.6,1.3,v))+.22*step(1.7,v);
 if(realm==2)c=mix(vec3(.02,.38,.7),vec3(.17,.88,.95),.5+.23*v)+.38*(1.-smoothstep(.0,.11,abs(v-1.6)));
 if(realm==3)c=mix(vec3(.045,.18,.12),vec3(.25,.57,.23),.5+.2*v);
 if(realm==4)c=mix(vec3(.72,.39,.13),vec3(1.,.81,.38),.5+.38*sin(v*.87+p.y*2.+t));
 gl_FragColor=vec4(c,1.);}`
})
const lava=mesh(scene,new T.PlaneGeometry(280,1080),lavaMat,0,-2.35,-420);lava.rotation.x=-Math.PI/2
const peaks=[]
for(let j=0;j<276;j++){
 let a=j*123.45,h=3+Math.sin(a)*3.2+Math.abs(Math.cos(j))*4
 let g=group((j%2?1:-1)*(13+12*Math.abs(Math.sin(a))),-2.6,10-j*3.2)
 mesh(g,new T.CylinderGeometry(1,3.3,h,6),0x433564,0,h/2,0)
 mesh(g,new T.CylinderGeometry(.96,1.16,.47,6),0xff7722,0,h,0)
 peaks.push(g)
}
const names=['Jar','Volt','Magmă','Fulger','Obsidian','Plasmă','Titan','Vulcan']
const boss=group(0,0,0),armor=new T.MeshStandardMaterial({color:0xff4942})
box(boss,2.9,2,2,armor,0,0,0,.43)
box(boss,2.6,1.3,.46,dark,0,.02,1,.22)
for(let s of [-1,1]){
 box(boss,.83,.26,.12,new T.MeshBasicMaterial({color:0xffde37}),s*.55,.08,1.26).rotation.z=s*.36
 mesh(boss,new T.ConeGeometry(.43,1.22,7),gold,s*1.02,1.25,0).rotation.z=-s*.44
 box(boss,.95,1.15,1.22,dark,s*1.83,-.4,.32,.28)
 sphere(boss,.42,armor,s*1.84,-.43,.83)
}
box(boss,1.45,.54,1.1,dark,0,-1.13,0)
const flame=mesh(boss,new T.ConeGeometry(.5,1.3,9),gold,0,-1.83,0);flame.rotation.x=Math.PI
const target=group(0,0,0)
const rim=mesh(target,new T.RingGeometry(1.48,1.7,40),new T.MeshBasicMaterial({color:0xff1138,side:T.DoubleSide}),0,.15,0);rim.rotation.x=-Math.PI/2
const disk=mesh(target,new T.CircleGeometry(1.48,40),new T.MeshBasicMaterial({color:0xff0022,transparent:true,opacity:.45}),0,.14,0);disk.rotation.x=-Math.PI/2
const fire=sphere(scene,.55,new T.MeshBasicMaterial({color:0xffac20}),0,0,0)
sphere(fire,.33,0xff4626,0,0,.35)
let training=0,chasing=false,lead=0,cooldown=0,shot=0,grace=0,trainingNow=false
const sprint=()=>6.3+training*4.7
function resetBoss(){
 chasing=false;shot=0;grace=0;trainingNow=false
 fire.visible=target.visible=false
 $('danger').hidden=true
 armor.color.setHex([0xff453c,0x9545ff,0xfb772a,0x208dec,0x605477,0xf72587,0x2dceb4,0xc41c34][save]||0xff453c)
}
function lose(msg){
 respawn();clear();ping(119);tip(msg+' Podul și viteza se păstrează.')
}
function pursue(dt,a){
 if(!chasing){
  chasing=true;lead=5.6;cooldown=.36;ping(165)
  $('danger').hidden=false
  tip('Sari de pe dungile galbene. Evită cercul roșu!')
 }
 lead=Math.min(8,lead+(lastZ-pos.z)-(7.65+.26*save)*dt)
 if(lead<=.25){lose(names[save]+' te-a prins!');return}
 cooldown-=dt
 if(cooldown<=0){
  shot=.88;cooldown=2.25-.09*save
  target.position.set(pos.x,0,pos.z-6.55)
  fire.visible=target.visible=true;ping(245)
 }
 if(shot>0){
  shot-=dt
  if(shot<=0){
   fire.visible=target.visible=false
   if(Math.hypot(pos.x-target.position.x,pos.z-target.position.z)<1.7&&pos.y<1.17){lose('Te-a lovit o minge de foc!');return}
  }
 }
}
let lastZ=0
function animateBoss(a){
 boss.visible=!!a.count
 if(!a.count)return
 const side=save%2?1:-1
 boss.position.set(chasing?pos.x+side*(1.6+Math.min(3,lead*.55)):side*4.9,2.55+.24*Math.sin(clock*4),chasing?pos.z+Math.min(2.4,lead*.4):a.start-2)
 boss.rotation.y=chasing?-side*1.08:-side*.4
 flame.scale.y=.7+.26*Math.sin(clock*17)
 if(shot>0){
  let t=1-shot/.88
  fire.position.lerpVectors(boss.position,target.position,t)
  fire.position.y+=Math.sin(t*Math.PI)*2.7+.45
  disk.scale.setScalar(t)
 }
 if(chasing)$('danger').textContent=names[save]+' • '+lead.toFixed(1)+' m'+(shot>0?'  🔥':'')
 $('danger').style.background=lead<3?'#ac1632':'#361c4b'
 if(Math.abs($('power').value-training*4.7)>.00001)$('speed').textContent='⚡ '+sprint().toFixed(1)+' m/s'
 $('power').value=training*4.7
}
let keys={},joyX=0,joyZ=0,pointer=null,vy=0,floor=true,save=0,won=false,paused=false,clock=0,buffer=0,muted=false,audio,tipTime=7
let stock=0,walked=0,blocked=false
const pos=robot.position
const worlds=[
 ['🌋','Lavă','#ff8a65','#604dba','Evită țepii, laserele și lava.'],
 ['🧪','Acid','#a3f669','#264259','Sari peste jeturile de acid.'],
 ['🐊','Laguna crocodililor','#78e7fa','#2073cd','Sari peste crocodilii care ies din apă.'],
 ['🌴','Junglă','#9be1a2','#226961','Sari peste lianele cu spini.'],
 ['🏜️','Nisip mișcător','#ffd386','#e26158','Nu sta nemișcat pe nisip!']
]
const tiers=[['Start',0,11],['Turbo',1,12],['Fulger',3,13],['Cometă',5,14]]
let world=0,tier=0,cups=0,musicOn=true,records=worlds.map(()=>({})),sinking=0
const saveKey='vender.progress.1'
function persist(){
 records[world]={stage:save,built:islands[save].built,stock,bonus:islands[save].bonus.map(k=>k.visible)}
 try{localStorage.setItem(saveKey,JSON.stringify({records,world,tier,cups,training,musicOn,muted}))}
 catch{$('storage').hidden=false}
}
function loadProfile(){
 try{
  const data=JSON.parse(localStorage.getItem(saveKey))
  if(data&&Array.isArray(data.records)&&data.records.length===5&&worlds[data.world]&&tiers[data.tier]){
   records=data.records;world=data.world;tier=data.tier;cups=data.cups;training=data.training;musicOn=data.musicOn;muted=data.muted
  }
 }catch{$('storage').hidden=false}
}
const limit=()=>tiers[tier][2]
const portal=group(0,0,0)
const halo=mesh(portal,new T.TorusGeometry(1.63,.19,8,48),new T.MeshBasicMaterial({color:0x9b53ff}),0,1.81,0)
mesh(portal,new T.TorusGeometry(1.42,.065,8,48),new T.MeshBasicMaterial({color:0x63fff8}),0,1.81,.06)
mesh(portal,new T.CircleGeometry(1.4,40),new T.MeshBasicMaterial({color:0x5113ce,opacity:.72,transparent:true,side:T.DoubleSide}),0,1.81,0)
const spark=new T.Group();portal.add(spark);spark.position.y=1.81
for(let n=0;n<12;n++)sphere(spark,.078,0xfcfaff,Math.sin(n*.524)*1.62,Math.cos(n*.524)*1.62,.21)
const portalLabel=label(portal,'LUMI',2.55,1.3,1.8,'#ffffff');portalLabel.position.z=.2;portalLabel.rotation.x=0
const trees=[],creatures=[],jets=[]
for(let n=0;n<16;n++){
 const tree=group(0,0,0)
 mesh(tree,new T.CylinderGeometry(.41,.78,8,7),0x743c26,0,1,0)
 for(let i=0;i<5;i++){
  const leaf=sphere(tree,1,i%2?0x48db62:0x15854f,Math.cos(i*1.257)*1.8,5+Math.sin(i),Math.sin(i*1.257)*1.8)
  leaf.scale.set(3.2,.83,1.35);leaf.rotation.y=-i*1.257
 }
 trees.push(tree)
}
for(let n=0;n<9;n++){
 const croc=group(0,0,0)
 box(croc,2.1,1.06,2.8,0x29913f,0,.2,-.4,.4)
 box(croc,1.75,.52,2.2,0xa9d742,0,.08,1.56)
 const jaw=box(croc,1.84,.54,2.12,0x4ab537,0,.98,1.53)
 for(let side of [-1,1]){
  sphere(croc,.31,gold,side*.6,1.04,.49);sphere(croc,.16,dark,side*.6,1.1,.71)
  for(let j=0;j<4;j++)mesh(croc,new T.ConeGeometry(.135,.34,5),0xffffff,.72*side,.44,1+j*.43)
 }
 croc.userData.jaw=jaw;creatures.push(croc)
 const jet=group(0,0,0)
 mesh(jet,new T.CylinderGeometry(.47,.85,3,8),0x82ff00,0,-1.45,0)
 for(let j=0;j<5;j++)sphere(jet,.21,0xc3ff27,Math.cos(j*2)*.7,.16+Math.sin(j)*.25,Math.sin(j*2)*.7)
 jets.push(jet)
}
const rockColors=[0x433564,0x245044,0x147989,0x155633,0xb05538],tops=[0xff7722,0xaaff00,0xfffbbb,0x4ec359,0xffbe53]
const beltColors=[0x33ffa2,0x48ddff,0xffb338,0xff67e8]
function updateGear(){
 $('cups').textContent=cups
 $('power').max=limit()-6.3
 $('power').value=training*4.7
 $('speed').textContent='⚡ '+sprint().toFixed(1)+' m/s'
 $('tier').textContent=tiers[tier][0]+' · max '+limit()
 for(let a of islands)for(let b of a.belts||[])b.material=gearMaterials[tier]
}
const gearMaterials=beltColors.map(color=>new T.MeshStandardMaterial({color}))
function enterWorld(i){
 world=i
 const w=worlds[i],record=records[i]||{}
 save=record.stage||0;stock=record.stock||0;walked=sinking=0;won=save===8
 if(won){save=stock=0;won=false}
 lavaMat.uniforms.realm.value=i
 scene.fog.color.set(w[2]);document.body.style.background='linear-gradient('+w[3]+','+w[2]+' 45%)'
 $('realm').textContent=w[0]+' '+w[1]
 for(const g of peaks){
  g.children[0].material.color.setHex(rockColors[i]);g.children[1].material.color.setHex(tops[i])
  g.scale.y=[1,.72,.28,.66,1.1][i]
 }
 for(let [n,a] of islands.entries()){
  a.built=n<save?a.count:n===save?record.built||0:0
  a.parts.forEach((k,j)=>{k.visible=j<a.built;k.userData.born=-2})
  a.bonus.forEach((k,j)=>k.visible=n===save?(record.bonus?.[j]??true):true)
  for(let [j,t] of (a.course||[]).entries()){
   t.x=t.originalX*(i%2?-1:1)
   t.p.position.x=t.x
   t.p.children[1].material=surfaces[i]
   t.vine.visible=i===3
   t.hazard.visible=i!==3
  }
 }
 respawn();clear();updateGear();tip(w[0]+' '+w[1]+' • '+w[4])
}
const surfaces=[0x7166b5,0x487343,0x307bb3,0x488735,0xe29d4e].map(color=>new T.MeshStandardMaterial({color}))
function height(j){return Math.sin(clock*3+j*1.8)*.55-.12}
function scenery(a){
 portal.position.set(-5.95,0,a.z-4.58);spark.rotation.z=clock*1.4
 for(let [j,g] of trees.entries()){
  g.visible=world===3||world===2
  if(g.visible)g.position.set((j%2?1:-1)*(10+Math.sin(j)*2),Math.sin(j*7),Math.ceil(pos.z/10)*10-10*Math.floor(j/2))
 }
 for(let j=0;j<9;j++){
  const c=creatures[j],jet=jets[j],t=a.course?.[j]
  c.visible=world===2&&(!!t||j>=7);jet.visible=world===1&&(!!t||j>=7)
  const moving=j>=7
  if(!c.visible&&!jet.visible)continue
  let x=moving?(j===7?-1:1)*(5+Math.sin(clock+j)*1.7):t.x
  let z=moving?a.edge-4-(j-7)*4:a.start-j*11-t.d-1.42
  if(c.visible){
   c.position.set(x,moving?-2.29:height(j)-.74,z)
   c.rotation.y=moving?Math.sin(clock+j):Math.PI/2
   c.userData.jaw.rotation.x=-.19-.16*Math.sin(clock*6+j)
  }else jet.position.set(x,moving?height(j)-1.4:height(j)+.46,z)
 }
}
function panel(type){
 if(paused)return
 paused=true;clear();syncMusic()
 const shop=type==='shop'
 $('headline').textContent=shop?'Benzi de alergare':'Portalul lumilor'
 $('detail').textContent=shop?'🏆 '+cups+' trofee • Banda cumpărată se activează în toate lumile.':'Alege o lume. Etapa curentă se salvează automat.'
 $('choices').replaceChildren()
 ;(shop?tiers:worlds).forEach((item,i)=>{
  const btn=document.createElement('button')
  if(shop){
   btn.disabled=i<=tier||cups<item[1]
   btn.textContent=item[0]+' • '+item[2]+' m/s   '+(i===tier?'✓ Activă':i<tier?'Depășită':'🏆 '+item[1])
   btn.onclick=()=>{
    if(i<=tier||cups<item[1])return
    cups-=item[1];tier=i;updateGear();persist();closePanel();ping(950);tip('Bandă '+item[0]+' activă! Aleargă ca să atingi '+limit()+' m/s.')
   }
  }else{
   const stage=i===world?save:records[i].stage||0
   btn.textContent=item[0]+' '+item[1]+' · '+(stage===8?'✓ Rejoacă':(stage+1)+'/8')+(i===world?' ✓':'')
   btn.onclick=()=>{persist();if(i!==world)enterWorld(i);persist();closePanel()}
  }
  $('choices').append(btn)
 })
 $('panel').showModal()
}
function closePanel(){
 $('panel').close();paused=false
 if(Math.hypot(pos.x+5.95,pos.z-islands[save].z+4.58)<1.55)pos.z=islands[save].z-2.7
 syncMusic()
}
$('panel').oncancel=e=>{e.preventDefault();closePanel()}
$('back').onclick=closePanel
$('shop').onclick=()=>panel('shop')
$('realm').onclick=()=>panel('worlds')
let soundtrack,trackReady=false,playing=false
function syncMusic(){
 if(!audio)return
 if(paused||muted||!musicOn||document.hidden){
  if(playing){soundtrack.stop();soundtrack.disconnect();playing=false}
  return
 }
 if(trackReady&& !playing){
  soundtrack=audio.createBufferSource();soundtrack.buffer=trackReady;soundtrack.loop=true
  const volume=audio.createGain();volume.gain.value=.29
  soundtrack.connect(volume);volume.connect(audio.destination);soundtrack.start();playing=true
 }
}
let loading=false
function unlock(){
 if(!window.AudioContext)return
 audio??=new AudioContext();audio.resume()
 if(!loading&&!trackReady){
  loading=true
  fetch('./music.mp3').then(r=>r.arrayBuffer()).then(b=>audio.decodeAudioData(b)).then(track=>{trackReady=track;syncMusic()}).catch(()=>{loading=false})
 }
 syncMusic()
}
$('music').onclick=()=>{musicOn=!musicOn;$('music').textContent=musicOn?'♫':'♫ ×';syncMusic();persist()}
addEventListener('keydown',unlock)
addEventListener('touchend',unlock)
addEventListener('pagehide',persist)

function ping(f){if(muted||!window.AudioContext)return;audio??=new AudioContext();audio.resume();let o=audio.createOscillator(),gain=audio.createGain();o.frequency.value=f;gain.gain.value=.07;gain.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.17);o.connect(gain);gain.connect(audio.destination);o.start();o.stop(audio.currentTime+.18)}
function tip(t){$('tip').hidden=false;$('tip').textContent=t;tipTime=3}
function hud(){
 const a=islands[save]
 $('level').textContent='Pod '+Math.min(8,save+1)+'/8'
 $('bar').max=a.count||1;$('bar').value=a.count?a.built:1
 $('parts').textContent=a.count?a.built+'/'+a.count:'ESC'
 $('score').textContent=stock
 pack.forEach((k,i)=>k.visible=i<stock)
}
function respawn(){
 resetBoss();sinking=0
 pos.set(0,0,islands[save].z+2.6);floor=true;vy=buffer=0;blocked=false;robot.rotation.y=0
 camera.position.set(0,7.3,pos.z+9);hud()
}
function clear(){keys={};pointer=null;joyX=joyZ=buffer=0;$('stick').style.transform='none'}
function menu(){
 paused=true;clear();syncMusic();persist();$('title').textContent=won?'Vender a evadat!':'Pauză'
 $('info').textContent=won?'Ai trecut de 8 boși! Ai primit încă un trofeu.':'Pe bandă, ține înainte până la viteza maximă, apoi ieși lateral. Adună taste pe insulă și construiește podul. La capăt începe urmărirea. Sari de pe dungile galbene peste țepi, lasere și goluri. Evită cercurile roșii. Pe calculator folosește WASD sau săgețile și Spațiu.'
 $('play').textContent=won?'Joacă din nou':'Continuă';$('again').hidden=won;$('menu').showModal()
}
function resume(restart){
 if(restart){
  save=stock=walked=0;won=false
  for(let a of islands){a.built=0;a.parts.forEach(k=>k.visible=false);a.bonus.forEach(k=>k.visible=true)}
  respawn();tip('Intră pe o bandă verde și ține înainte!')
 }
 paused=false;$('menu').close();persist();syncMusic()
}
$('pause').onclick=menu;$('play').onclick=()=>resume(won);$('again').onclick=()=>resume(true)
$('menu').oncancel=e=>{e.preventDefault();resume(won)}
$('sound').onclick=()=>{muted=!muted;$('sound').textContent=muted?'🔇':'🔊';ping(540);syncMusic();persist()}
function jump(){buffer=.17}
$('jump').onpointerdown=jump
addEventListener('pointerdown',unlock)
const pad=$('pad')
function drag(e){if(pointer!==e.pointerId)return;let r=pad.getBoundingClientRect(),a=e.clientX-r.left-r.width/2,b=e.clientY-r.top-r.height/2,m=Math.max(r.width*.27,Math.hypot(a,b));joyX=a/m;joyZ=b/m;$('stick').style.transform='translate('+joyX*59+'%,'+joyZ*59+'%)'}
pad.onpointerdown=e=>{pointer=e.pointerId;pad.setPointerCapture(pointer);drag(e)}
pad.onpointermove=drag;pad.onlostpointercapture=e=>{if(e.pointerId===pointer)clear()}
onkeydown=e=>{if(paused||e.repeat)return;keys[e.code]=1;if(e.code==='Space'){e.preventDefault();jump()}if(e.code==='Escape')menu()}
onkeyup=e=>keys[e.code]=0;onblur=clear
document.onvisibilitychange=()=>{if(document.hidden&&!paused)menu()}
function earn(n){
 stock=Math.min(11,stock+n);hud();ping(480+stock*38)
 let a=islands[save]
 if(!trainingNow&&(stock===a.count-a.built||stock===a.count-a.built+1&&n===2))tip('Ai destule taste! Urmează săgețile spre pod.')
}
function step(dt){
 clock+=dt;tipTime-=dt;if(tipTime<0)$('tip').hidden=true
 let dx=joyX+!!(keys.KeyD||keys.ArrowRight)-!!(keys.KeyA||keys.ArrowLeft),dz=joyZ+!!(keys.KeyS||keys.ArrowDown)-!!(keys.KeyW||keys.ArrowUp)
 let len=Math.hypot(dx,dz),v=(pos.z>islands[save].edge?6.3:sprint())/Math.max(1,len)
 const a=islands[save],oldX=pos.x,oldZ=pos.z,edge=a.edge-a.built*stride
 const belt=floor&&Math.abs(Math.abs(pos.x)-4.95)<1.62&&Math.abs(pos.z-a.z-2.7)<2
 const running=belt&&dz<-.35&&Math.abs(dx)<.43
 if(belt&&!trainingNow)tip(sprint()>=limit()-.001?'Viteză maximă! Ieși lateral.':'Ține înainte ca să crești viteza. Ieși lateral.')
 if(trainingNow&&!belt)persist()
 trainingNow=belt
 if(running){
  if(sprint()<limit()-.00001){
   training=Math.min((limit()-6.3)/4.7,training+dt*(1+tier*.45)/2.7)
   if(Math.floor(clock*5)!==Math.floor((clock-dt)*5))persist()
   if(sprint()>=limit()-.00001){persist();ping(1150);tip('Viteză maximă! Ieși lateral și construiește podul.')}
  }
  robot.rotation.y=Math.PI
 }else if(len>.1){
  pos.x+=dx*v*dt;pos.z+=dz*v*dt;robot.rotation.y=Math.atan2(dx,dz)
  if(dz<0&&Math.abs(dx)<.26&&Math.abs(pos.x)<1.9&&pos.z<a.edge+1&&pos.z>a.start)pos.x*=Math.exp(-5*dt)
 }
 if(floor&&Math.hypot(pos.x+5.95,pos.z-a.z+4.58)<1.36){panel('worlds');return}
 if(pos.z>a.z+half-.35)pos.z=a.z+half-.35
 if(floor&&oldZ>=a.edge&&Math.abs(oldX)<=8.45&&stock<11){
  walked+=Math.hypot(pos.x-oldX,pos.z-oldZ)
  const distance=save?3.25:2; if(walked>=distance){walked-=distance;earn(1)}
  for(let k of a.bonus)if(k.visible&&Math.hypot(pos.x-k.position.x,pos.z-a.z-k.position.z)<1.35&&stock<=9){k.visible=false;earn(2)}
 }
 const lane=Math.abs(pos.x)<1.9
 if(a.built<a.count&&pos.y>=0&&oldZ>=edge&&pos.z<=edge+.5&&dz<0&&lane){
  if(stock){
   let k=a.parts[a.built++];stock--;k.visible=true;k.userData.born=clock
   blocked=false;ping(225+20*a.built);hud()
   if(a.built===1)tip('Continuă să mergi pentru a construi podul!'); if(a.built===a.count)tip(training<.7?'Viteză mică! Revino pe banda verde.':'Urmează un boss! Sari de pe dungile galbene.')
  }else{
   pos.z=Math.max(edge+.18,pos.z)
   if(!blocked||tipTime<=0){tip('Întoarce-te pe insulă ca să aduni taste.');blocked=true}
  }
 }
 if(floor)grace=.08;else grace-=dt
 if(buffer>0&&grace>0){grace=0;vy=9.6;buffer=0;floor=false;ping(355)}
 buffer-=dt
 const old=pos.y;vy-=25*dt;pos.y+=vy*dt
 const land=pos.z>=a.edge&&Math.abs(pos.x)<=8.45
 const dist=a.start-pos.z
 const bridge=lane&&pos.z>=a.edge-a.built*stride
 const next=a.built===a.count&&pos.z<=a.finish&&Math.abs(pos.x)<=8.45
 const padIndex=Math.floor(dist/11),pad=a.course[padIndex],along=dist-padIndex*11
 const onPad=pad&&along<=pad.d&&Math.abs(pos.x-pad.x)<=pad.w*.5+.04
 const supported=land||bridge||onPad||next
 floor=supported&&old>=0&&pos.y<=0
 if(floor)pos.y=vy=0
 shadow.visible=pos.y>=0&&!!supported;shadow.position.set(pos.x,.07,pos.z)
 feet.forEach((f,i)=>f.position.z=(i?1:-1)*(!floor?.2:len>.1?Math.sin(clock*15)*.24:0))
 if(world===4&&onPad&&floor&&len<.2){
  sinking+=dt
  if(sinking>.48){lose('Te-a înghițit nisipul!');return}
 }else sinking=0
 if(pad&&along>pad.d+.42&&along<pad.d+2.35&&Math.abs(pos.x-pad.x)<1.6&&pos.y<height(padIndex)+.77&&(world===1||world===2)){
  lose(world===1?'Te-a stropit acidul!':'Te-a prins un crocodil!');return
 }
 if(world===4&&onPad&&floor)shadow.scale.setScalar(1+sinking);else shadow.scale.setScalar(1)
 if(onPad&&Math.abs(along-pad.d+.5)<.51&&pos.y<.89){
  lose(world===3?'Ai atins liana!':pad.trap==='laser'?'Ai atins laserul!':'Ai atins țepii!');return
 }
 if(next&&floor){
  save++;walked=0;cups++;resetBoss();updateGear();persist();ping(990);hud()
  if(save===8){won=true;menu()}else tip('🏆 +1 trofeu • Etapa '+(save+1)+' • Deschide magazinul!')
  return
 }
 if(pos.y< -2.25){lose(['Ai căzut în lavă!','Ai căzut în acid!','Ai căzut în apă!','Ai căzut în mlaștină!','Ai căzut în nisip!'][world]);return}
 if((dist>=0||chasing)&&a.built===a.count){lastZ=oldZ;pursue(dt,a)}
}
loadProfile()
$('sound').textContent=muted?'🔇':'🔊';$('music').textContent=musicOn?'♫':'♫ ×'
enterWorld(world)
let prev=performance.now()
function frame(now){
 requestAnimationFrame(frame);let dt=Math.min(.07,(now-prev)/1000);prev=now
 if(paused)return
 for(let left=dt;left>0&&!paused;left-=.008)step(Math.min(left,.008))
 lavaMat.uniforms.time.value=clock
 camera.position.x+=(pos.x*.83-camera.position.x)*(1-Math.exp(-7*dt))
 camera.position.z=pos.z+9;camera.position.y+=(7.3+Math.max(0,pos.y)*.32-camera.position.y)*(1-Math.exp(-8*dt))
 camera.lookAt(camera.position.x,1.25,pos.z-3.6)
 for(let a of islands){
  a.g.visible=a.z>pos.z-78&&a.z<pos.z+133
  if(!a.g.visible)continue
  if(a.belts)a.belts.forEach((b,j)=>b.position.z=((j%7+clock*3)%7-3.5)*.57)
  for(let t of a.course||[])t.p.visible=Math.abs(t.p.position.z+a.z-pos.z)<65
  if(a.gate)a.gate.visible=pos.z>a.z+7
  for(let k of a.bonus){k.position.y=1+.19*Math.sin(clock*3);k.rotation.y=.35*Math.sin(clock*2)}
  for(let k of a.parts)if(k.visible)k.position.y=-1.7*Math.max(0,1-(clock-k.userData.born)/.12)**2
 }
 for(let g of peaks)g.visible=Math.abs(g.position.z-pos.z)<75
 scenery(islands[save]);animateBoss(islands[save])
 renderer.render(scene,camera)
}
requestAnimationFrame(frame)
