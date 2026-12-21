import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
const $=id=>document.getElementById(id)
let renderer
try{renderer=new T.WebGLRenderer({canvas:$('view'),antialias:true,alpha:true})}catch(e){$('tip').textContent='Activează WebGL sau încearcă un browser actualizat.';throw e}
const scene=new T.Scene(),camera=new T.PerspectiveCamera(54,1,.1,160)
scene.fog=new T.Fog(0xacf1ff,23,76)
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
let shape=new T.Shape()
for(let i=0;i<10;i++){let a=i*Math.PI/5,r=i%2?.34:.62;shape[i?'lineTo':'moveTo'](Math.sin(a)*r,Math.cos(a)*r)}
shape.closePath()
const starGeo=new T.ExtrudeGeometry(shape,{depth:.15,bevelSegments:2,bevelSize:.055,bevelThickness:.05})
let tiles=[],x=0
for(let i=0;i<=48;i++){
 let k=i%6,stage=Math.floor(i/6),wide=!k,w=wide?6.6:3.85-stage*.095,d=wide?4.5:3.65
 if(i)x+=[0,0,1,1,0,-1][k]*(stage%2?-1:1)*(1.25+.14*stage)
 let z=-i*4.65,y=Math.floor(i/3)*.29,g=group(x,y,z),color=wide?0x46efd2:palette[(i-1)%8]
 box(g,w,.92,d,color,0,-.55,0,.24)
 box(g,w-.22,.39,d-.23,wide?0x8cfff1:new T.Color(color).lerp(new T.Color(0xffffff),.38),0,-.195,0,.17)
 box(g,w-.35,.34,d-.35,dark,0,-1.06,0,.14)
 label(g,wide?(i===48?'ESC':i?'SAVE':'START'):'QWERTYUIOPASDFGHJKLZXCVBNM'[(i-1)%26],wide?5:3,wide?2.45:1.75,.011)
 let star,gate
 if(k%2)star=mesh(g,starGeo,gold,0,1.23,0)
 if(wide&&i){gate=new T.Group();g.add(gate)
  for(let s of [-1,1]){
   box(gate,.24,4,.24,dark,s*2.85,2,0)
   box(gate,.27,3.8,.27,cyan,s*2.85,2.2,0)
  }
  box(gate,6.1,1.14,.42,dark,0,4.35,0)
  let sign=label(gate,i===48?'ESC':'0'+(stage+1),3,1.24,4.35,'#ffffff');sign.position.z=.22;sign.rotation.x=0
 }
 tiles.push({g,x,y,z,w,d,star,gate})
}
for(let j=0;j<90;j++){
 let a=j*123.45,g=group((j%2?1:-1)*(13+12*Math.abs(Math.sin(a))),-6+Math.cos(a)*9,5-j*3.1)
 if(j%5===0){sphere(g,3,palette[j%8],0,0,0);let ring=mesh(g,new T.TorusGeometry(4.4,.21,8,48),0xffec94,0,0,0);ring.rotation.x=1.2;ring.rotation.y=.35}
 else {for(let m=-1;m<=1;m++)sphere(g,m?1.9:2.7,0xffffff,m*2,m?0:.65,0);g.scale.y=.61}
}
let keys={},joyX=0,joyZ=0,pointer=null,vy=0,floor=0,save=0,stars=new Set(),won=false,paused=false,clock=0,grace=0,buffer=0,muted=false,audio,tipTime=7
const pos=robot.position
function ping(f){if(muted||!window.AudioContext)return;audio??=new AudioContext();audio.resume();let o=audio.createOscillator(),gain=audio.createGain();o.frequency.value=f;gain.gain.value=.07;gain.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.17);o.connect(gain);gain.connect(audio.destination);o.start();o.stop(audio.currentTime+.18)}
function tip(t){$('tip').hidden=false;$('tip').textContent=t;tipTime=3}
function hud(){$('level').textContent='Etapa '+Math.min(8,1+save/6)+'/8';$('score').textContent=stars.size}
function respawn(){let a=tiles[save];pos.set(a.x,a.y,a.z);floor=save;vy=buffer=0;grace=.1;robot.rotation.y=0;camera.position.set(pos.x,pos.y+6.6,pos.z+8);hud()}
function clear(){keys={};pointer=null;joyX=joyZ=buffer=0;$('stick').style.transform='none'}
function menu(){paused=true;clear();$('title').textContent=won?'Vender a evadat!':'Pauză';$('info').textContent=won?'Ai adunat '+stars.size+' din 24 de stele.':'Ține joystickul înainte și apasă SALT la marginea tastei. Porțile salvează locul dacă ai căzut. Pe calculator folosește săgețile sau WASD și Spațiu.';$('play').textContent=won?'Joacă din nou':'Continuă';$('again').hidden=won;$('menu').showModal()}
function resume(restart){if(restart){save=0;won=false;stars.clear();respawn();tip('Adună stelele și ajungi la ESC!')}paused=false;$('menu').close()}
$('pause').onclick=menu;$('play').onclick=()=>resume(won);$('again').onclick=()=>resume(true)
$('menu').oncancel=e=>{e.preventDefault();resume(won)}
$('sound').onclick=()=>{muted=!muted;$('sound').textContent=muted?'🔇':'🔊';ping(540)}
function jump(){buffer=.17}
$('jump').onpointerdown=jump
const pad=$('pad')
function drag(e){if(pointer!==e.pointerId)return;let r=pad.getBoundingClientRect(),a=e.clientX-r.left-r.width/2,b=e.clientY-r.top-r.height/2,m=Math.max(r.width*.27,Math.hypot(a,b));joyX=a/m;joyZ=b/m;$('stick').style.transform='translate('+joyX*59+'%,'+joyZ*59+'%)'}
pad.onpointerdown=e=>{pointer=e.pointerId;pad.setPointerCapture(pointer);drag(e)}
pad.onpointermove=drag;pad.onlostpointercapture=e=>{if(e.pointerId===pointer)clear()}
onkeydown=e=>{if(paused||e.repeat)return;keys[e.code]=1;if(e.code==='Space'){e.preventDefault();jump()}if(e.code==='Escape')menu()}
onkeyup=e=>keys[e.code]=0;onblur=clear
document.onvisibilitychange=()=>{if(document.hidden&&!paused)menu()}
function step(dt){
 clock+=dt;tipTime-=dt;if(tipTime<0)$('tip').hidden=true
 let dx=joyX+!!(keys.KeyD||keys.ArrowRight)-!!(keys.KeyA||keys.ArrowLeft),dz=joyZ+!!(keys.KeyS||keys.ArrowDown)-!!(keys.KeyW||keys.ArrowUp)
 let len=Math.hypot(dx,dz),v=(6.3+save*.012)/Math.max(1,len)
 if(len>.08){pos.x+=dx*v*dt;pos.z+=dz*v*dt;robot.rotation.y=Math.atan2(dx,dz)}
 feet.forEach((f,i)=>f.position.z=(i?1:-1)*(floor<0?.2:len>.08?Math.sin(clock*15)*.24:0))
 if(floor>=0)grace=.105;else grace-=dt
 if(buffer>0&&grace>0){vy=9.6;buffer=grace=0;floor=-1;ping(355)}
 buffer-=dt
 let old=pos.y;vy-=25*dt;pos.y+=vy*dt;floor=-1;shadow.visible=false
 for(let [i,t] of tiles.entries()){
  let a=Math.abs(t.x-pos.x),b=Math.abs(t.z-pos.z)
  if(a<t.w/2+.1&&b<t.d/2+.1){
   if(pos.y>=t.y-.15){shadow.visible=true;shadow.position.set(pos.x,t.y+.024,pos.z)}
   if(vy<=0&&old>=t.y-.001&&pos.y<=t.y){
    floor=i;pos.y=t.y;vy=0
    if(i%6===0&&i>save){save=i;ping(990);hud();tip('Punct de salvare • Etapa '+(1+i/6));if(i===48){tip('Bravo!');won=true;menu()}}
   }
   if(t.star&&!stars.has(i)&&Math.hypot(a,b)<1.17&&Math.abs(pos.y-t.y)<1.95){stars.add(i);ping(760);hud()}
  }
 }
 if(pos.y<tiles[save].y-6){respawn();tip('Mai încearcă o dată!')}
}
respawn()
let prev=performance.now()
function frame(now){
 requestAnimationFrame(frame);let dt=Math.min(.07,(now-prev)/1000);prev=now
 if(paused)return
 for(let left=dt;left>0&&!paused;left-=.008)step(Math.min(left,.008))
 let u=Math.min(48,Math.max(0,-pos.z/4.65));$('bar').value=u
 let base=tiles[Math.floor(u)].y
 camera.position.x+=(pos.x-camera.position.x)*(1-Math.exp(-7*dt))
 camera.position.z=pos.z+8;camera.position.y+=(base+6.6+Math.max(0,pos.y-base)*.32-camera.position.y)*(1-Math.exp(-8*dt))
 camera.lookAt(camera.position.x,base+.5,pos.z-3.4)
 for(let [i,t] of tiles.entries()){
 t.g.visible=i>=u-2&&i<u+17
 if(t.gate)t.gate.visible=i>u+.53; if(t.star){t.star.visible=!stars.has(i);t.star.rotation.y=.55*Math.sin(clock*3+i);t.star.position.y=1.27+.17*Math.sin(clock*3+i)}
 }
 renderer.render(scene,camera)
}
requestAnimationFrame(frame)
