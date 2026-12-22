import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const mount=document.querySelector('#game-canvas');
const scene=new THREE.Scene();
scene.background=new THREE.Color(0x9aa39d);
scene.fog=new THREE.Fog(0x9aa39d,55,155);
const camera=new THREE.PerspectiveCamera(75,innerWidth/innerHeight,.1,240);
camera.position.set(0,1.7,38);
scene.add(camera);
const renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
mount.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xd9e1e4,0x554b3d,1.55));
const sun=new THREE.DirectionalLight(0xffe4bd,2.6);sun.position.set(-25,32,18);sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);sun.shadow.camera.left=-55;sun.shadow.camera.right=55;sun.shadow.camera.top=55;sun.shadow.camera.bottom=-55;sun.shadow.bias=-0.00015;scene.add(sun);
const mat=(color,roughness=.85)=>new THREE.MeshStandardMaterial({color,roughness});
function box(x,y,z,sx,sy,sz,color){const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),mat(color));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;scene.add(m);return m}
// Clean, coherent Mirage-inspired layout with restrained materials and readable lanes.
const solidObstacles=[];
function addObstacle(x,z,w,d){solidObstacles.push({minX:x-w/2,maxX:x+w/2,minZ:z-d/2,maxZ:z+d/2})}
const materials={
 plaster:mat(0xb9a98d), plasterLight:mat(0xc9b99a), stone:mat(0x827968),
 concrete:mat(0x555951), asphalt:mat(0x575b57), wood:mat(0x73543a),
 metal:mat(0x353b39), glass:mat(0x33464a,.28), sand:mat(0x9d9077)
};
function box(x,y,z,sx,sy,sz,materialOrColor){
 const material=typeof materialOrColor==='number'?mat(materialOrColor):materialOrColor;
 const mesh=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),material);
 mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh);return mesh;
}
function solidWall(x,z,w,d,h=4,material=materials.plaster){
 addObstacle(x,z,w,d);return box(x,h/2,z,w,h,d,material);
}
function crate(x,z,w=1.4,d=1.4,h=1.25){
 addObstacle(x,z,w,d);box(x,h/2,z,w,h,d,materials.wood);
 for(let yy=.2;yy<h;yy+=.35)box(x,yy,z-d/2-.012,w*.94,.035,.025,materials.wood);
}
function building(x,z,w,d,h=6,opts={}){
 const t=.48, wallMat=opts.material||materials.plaster;
 // Hollow shell, with a real open entrance rather than a solid box.
 solidWall(x-w/2+t/2,z,w===0?t:t,d,h,wallMat);
 solidWall(x+w/2-t/2,z,t,d,h,wallMat);
 solidWall(x,z-d/2+t/2,w-2*t,t,h,wallMat);
 const gap=opts.doorGap||2.2;
 solidWall(x-(gap/2+(w-gap)/4),z+d/2-t/2,(w-gap)/2,t,h,wallMat);
 solidWall(x+(gap/2+(w-gap)/4),z+d/2-t/2,(w-gap)/2,t,h,wallMat);
 box(x,h+.14,z,w+.35,.28,d+.35,materials.stone);
 // restrained dark window openings on the visible front facade
 for(let wx=x-w/2+1.5;wx<x+w/2-1;wx+=3.1){
  box(wx,3.5,z+d/2+.012,1.05,1.45,.035,materials.concrete);
  box(wx,3.5,z+d/2+.04,.82,1.2,.025,materials.glass);
  box(wx,2.72,z+d/2+.09,1.22,.12,.18,materials.plasterLight);
 }
}
function palm(x,z){
 const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.16,.23,3.8,9),mat(0x76543a));
 trunk.position.set(x,1.9,z);trunk.castShadow=true;scene.add(trunk);
 const crown=mat(0x42543b);
 for(let i=0;i<7;i++){const a=i*Math.PI*2/7;const leaf=new THREE.Mesh(new THREE.ConeGeometry(.16,2.5,6),crown);leaf.position.set(x+Math.cos(a)*.8,3.8,z+Math.sin(a)*.8);leaf.rotation.z=Math.cos(a)*-.8;leaf.rotation.x=Math.sin(a)*.8;leaf.castShadow=true;scene.add(leaf)}
}
// Ground: muted concrete and asphalt lanes with subtle, non-distracting surface variation.
const groundTexCanvas=document.createElement('canvas');groundTexCanvas.width=512;groundTexCanvas.height=512;
const gctx=groundTexCanvas.getContext('2d');gctx.fillStyle='#8d887b';gctx.fillRect(0,0,512,512);
for(let i=0;i<4200;i++){const v=105+Math.random()*55;gctx.fillStyle='rgba('+v+','+v+','+v+',0.12)';gctx.fillRect(Math.random()*512,Math.random()*512,1+Math.random()*3,1+Math.random()*2)}
const groundTex=new THREE.CanvasTexture(groundTexCanvas);groundTex.wrapS=groundTex.wrapT=THREE.RepeatWrapping;groundTex.repeat.set(9,9);
const ground=new THREE.Mesh(new THREE.PlaneGeometry(90,90),new THREE.MeshStandardMaterial({map:groundTex,color:0xffffff,roughness:.96}));
ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
// Outer perimeter and a single clear central street.
solidWall(0,-45,90,1.2,5,materials.stone);solidWall(0,45,90,1.2,5,materials.stone);
solidWall(-45,0,1.2,90,5,materials.stone);solidWall(45,0,1.2,90,5,materials.stone);
const road=box(0,.018,0,12,.035,88,materials.asphalt);
for(let z=-39;z<42;z+=8)box(0,.04,z,.12,.012,3.2,materials.plasterLight);
// A site: open courtyard on the west, palace building behind it, triple stack cover.
building(-33,-34,17,12,6,{doorGap:3.2});
crate(-35,-19,2.2,2.2,2.1);crate(-30,-19,2.2,2.2,2.1);crate(-35,-14,2.2,2.2,1.7);
solidWall(-42,-8,1,12,3.6,materials.stone);solidWall(-25,-8,1,12,3.6,materials.stone);
// Mid: long sightline, low cover and connector archway.
building(-13,-28,10,12,5,{doorGap:2.4,material:materials.plasterLight});
solidWall(-8,-7,1,15,3.4,materials.stone);solidWall(-19,-1,1,12,3.4,materials.stone);
crate(-2,-5,1.4,1.4,1.15);
building(-20,9,9,10,5,{doorGap:2.2});
// B site and apartments on east; market entrance faces the site.
building(31,-26,17,12,6,{doorGap:3});
building(33,2,15,12,5.5,{doorGap:2.6,material:materials.plasterLight});
crate(25,22,2.3,2.3,2);crate(31,22,2.3,2.3,2);crate(37,22,2.3,2.3,1.6);
solidWall(21,29,1,12,3.5,materials.stone);solidWall(42,29,1,12,3.5,materials.stone);
// CT spawn: simple open courtyard and ticket-booth cover.
building(-8,36,12,8,4.5,{doorGap:3});
crate(-2,30,1.5,1.5,1.1);crate(5,30,1.5,1.5,1.1);
// Low walls and selected props only; no decorative geometry scattered through movement paths.
for(const [x,z] of [[-39,-5],[-40,14],[16,35],[41,8]])palm(x,z);
for(const [x,z] of [[-11,24],[13,-16],[40,-5]]){
 const barrel=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.92,16),materials.metal);
 barrel.position.set(x,.46,z);barrel.castShadow=true;scene.add(barrel);addObstacle(x,z,.75,.75);
}
// Site markers are subtle painted circles, not floating signs.
for(const [x,z] of [[-33,-13],[33,24]]){
 const ring=new THREE.Mesh(new THREE.RingGeometry(2.4,2.52,48),new THREE.MeshStandardMaterial({color:0xb59b64,roughness:.9}));
 ring.rotation.x=-Math.PI/2;ring.position.set(x,.035,z);scene.add(ring);
}

// Detailed AK-47-inspired first-person weapon model
const gun=new THREE.Group();camera.add(gun);gun.position.set(.34,-.31,-.66);
const metal=mat(0x303735,.34),steel=mat(0x171d1c,.28),wood=mat(0x754323,.72),woodLight=mat(0x9a6335,.62),rubber=mat(0x171a18,.9),brass=mat(0x9b783e,.4);
function gunPart(geo,material,x,y,z,rx=0,ry=0,rz=0){const o=new THREE.Mesh(geo,material);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=true;gun.add(o);return o}
// Receiver, dust cover and wooden furniture
gunPart(new THREE.BoxGeometry(.17,.17,.43),metal,0,0,.015);
gunPart(new THREE.BoxGeometry(.175,.035,.36),steel,0,.098,.015);
gunPart(new THREE.BoxGeometry(.145,.12,.32),wood,0,-.105,.20,-.08);
gunPart(new THREE.BoxGeometry(.13,.14,.28),woodLight,0,-.11,.20,-.08);
gunPart(new THREE.BoxGeometry(.105,.28,.13),wood,0,-.205,-.045,-.20);
gunPart(new THREE.BoxGeometry(.12,.055,.19),rubber,0,-.20,.34,-.08);
// Barrel, gas tube and front assembly
gunPart(new THREE.CylinderGeometry(.033,.033,.48,16),steel,0,.015,-.405,Math.PI/2);
gunPart(new THREE.CylinderGeometry(.047,.047,.20,12),metal,0,.015,-.36,Math.PI/2);
gunPart(new THREE.CylinderGeometry(.025,.025,.30,12),steel,0,.105,-.31,Math.PI/2);
gunPart(new THREE.CylinderGeometry(.046,.046,.09,12),metal,0,.015,-.65,Math.PI/2);
gunPart(new THREE.CylinderGeometry(.022,.022,.10,12),rubber,0,.015,-.73,Math.PI/2);
// Front sight and rear sight
gunPart(new THREE.BoxGeometry(.035,.12,.045),steel,0,.105,-.61);
gunPart(new THREE.BoxGeometry(.11,.025,.07),steel,0,.17,-.61);
gunPart(new THREE.BoxGeometry(.09,.055,.045),steel,0,.13,-.12);
gunPart(new THREE.BoxGeometry(.035,.035,.055),rubber,0,.16,-.12);
// Curved-looking magazine built from angled sections
gunPart(new THREE.BoxGeometry(.115,.18,.13),steel,0,-.20,-.015,-.12);
gunPart(new THREE.BoxGeometry(.105,.17,.12),metal,0,-.36,-.045,-.25);
gunPart(new THREE.BoxGeometry(.09,.07,.105),rubber,0,-.47,-.08,-.25);
// Trigger guard and trigger
gunPart(new THREE.TorusGeometry(.075,.009,6,16,Math.PI),steel,0,-.13,-.07,0,0,Math.PI);
gunPart(new THREE.BoxGeometry(.018,.07,.018),brass,0,-.14,-.06,-.2);
// Charging handle and selector details
gunPart(new THREE.CylinderGeometry(.018,.018,.09,8),steel,.105,.015,.10,0,0,Math.PI/2);
gunPart(new THREE.BoxGeometry(.018,.055,.12),steel,.09,-.015,.06);
gunPart(new THREE.BoxGeometry(.018,.045,.07),brass,.092,-.09,.06);
// Extra AK detailing: receiver pins, raised top rail and handguard vents.
for(let i=0;i<7;i++)gunPart(new THREE.BoxGeometry(.012,.012,.035),steel,0,.12,-.12-i*.045);
for(const side of [-1,1]){for(let i=0;i<4;i++)gunPart(new THREE.CylinderGeometry(.012,.012,.012,8),brass,side*.091,-.025,-.08-i*.055,0,0,Math.PI/2);gunPart(new THREE.BoxGeometry(.012,.10,.18),wood,side*.078,-.105,.19,.12,0,side*.08)}
gunPart(new THREE.BoxGeometry(.12,.025,.28),steel,0,.115,.02);gunPart(new THREE.BoxGeometry(.04,.035,.11),rubber,0,-.30,.29,-.18);
const muzzle=new THREE.PointLight(0xffb35b,0,4);muzzle.position.set(0,.015,-.76);gun.add(muzzle);
const knife=new THREE.Group();camera.add(knife);knife.position.set(.42,-.34,-.62);knife.visible=false;
const knifeHandle=new THREE.Mesh(new THREE.BoxGeometry(.075,.075,.30),mat(0x252a29,.8));knifeHandle.position.z=.15;knife.add(knifeHandle);
const knifeGuard=new THREE.Mesh(new THREE.BoxGeometry(.19,.035,.06),mat(0x9a9d98,.35));knifeGuard.position.z=-.015;knife.add(knifeGuard);
const bladeGeo=new THREE.BufferGeometry();const bladeVerts=new Float32Array([-.045,0,-.02,.045,0,-.02,0,.045,-.62,-.045,0,-.02,0,.045,-.62,0,-.025,-.48]);bladeGeo.setAttribute('position',new THREE.BufferAttribute(bladeVerts,3));bladeGeo.computeVertexNormals();knife.add(new THREE.Mesh(bladeGeo,new THREE.MeshStandardMaterial({color:0xbfc8c9,metalness:.85,roughness:.22,side:THREE.DoubleSide})));
let currentWeapon='ak',lastKnife=0;
function switchWeapon(which){currentWeapon=which;gun.visible=which==='ak';knife.visible=which==='knife';updateHud();}
function stab(){if(!playing||!locked||currentWeapon!=='knife'||performance.now()-lastKnife<480)return;lastKnife=performance.now();knife.rotation.x=-.45;setTimeout(()=>knife.rotation.x=0,130);let target=null,best=2.8;for(const e of enemies){const dx=e.position.x-camera.position.x,dz=e.position.z-camera.position.z,d=Math.hypot(dx,dz);const dir=new THREE.Vector3(dx,0,dz).normalize();const forward=new THREE.Vector3(0,0,-1).applyQuaternion(camera.quaternion);forward.y=0;forward.normalize();if(d<best&&forward.dot(dir)>.55){best=d;target=e}}if(target){target.userData.hp-=55;notice('KNIFE HIT <b>55 DMG</b>');if(target.userData.hp<=0){scene.remove(target);enemies.splice(enemies.indexOf(target),1);kills++;notice('BOT ELIMINATED');updateHud();if(!enemies.length)winGame()}}}

const keys={};let firing=false,locked=false,playing=false,health=100,jumpVelocity=0,onGround=true,ammo=30,reserve=90,kills=0,lastShot=0,lastDamage=0,reloading=false;
const enemies=[];const raycaster=new THREE.Raycaster();const clock=new THREE.Clock();
const hpNum=document.querySelector('#hp-number'),hpFill=document.querySelector('#health-fill'),ammoNum=document.querySelector('#ammo-number'),waveEl=document.querySelector('#wave');
const center=document.querySelector('#center-message'),startBtn=document.querySelector('#start-button'),damageFlash=document.querySelector('#damage-flash'),hitMarker=document.querySelector('#hit-marker'),feed=document.querySelector('#kill-feed');
function makeEnemy(x,z){
 const g=new THREE.Group();
 const uniform=mat(0x263b4b,.88),vest=mat(0x1b252d,.8),pants=mat(0x303a40,.9),boots=mat(0x111719),skin=mat(0xb78c6b),helmet=mat(0x202d34),visor=mat(0x101719);
 function part(geo,material,px,py,pz,rx=0,ry=0,rz=0){const o=new THREE.Mesh(geo,material);o.position.set(px,py,pz);o.rotation.set(rx,ry,rz);o.castShadow=true;g.add(o);return o}
 // Human-sized tactical soldier silhouette, helmet, body armour and boots.
 part(new THREE.CapsuleGeometry(.29,.55,5,9),uniform,0,1.05,0);
 part(new THREE.BoxGeometry(.52,.48,.25),vest,0,1.18,-.16);
 part(new THREE.BoxGeometry(.16,.22,.08),mat(0x4b5960),0,1.17,-.30);
 part(new THREE.SphereGeometry(.22,14,12),skin,0,1.66,-.02);
 part(new THREE.SphereGeometry(.245,14,10,0,Math.PI*2,0,Math.PI*.62),helmet,0,1.75,.005);
 part(new THREE.BoxGeometry(.34,.075,.08),visor,0,1.67,-.21);
 for(const side of [-1,1]){
  part(new THREE.CapsuleGeometry(.10,.40,4,7),uniform,side*.39,1.10,-.01,0,0,side*-.18);
  part(new THREE.CapsuleGeometry(.105,.48,4,7),pants,side*.16,.43,.01,0,0,side*side*.035);
  part(new THREE.BoxGeometry(.22,.12,.34),boots,side*.16,.12,-.04);
  part(new THREE.BoxGeometry(.12,.15,.12),mat(0x59636a),side*.30,1.23,-.15);
 }
 // A compact AK silhouette in the bot's hands.
 const rifle=new THREE.Group();g.add(rifle);rifle.position.set(.32,1.12,-.31);rifle.rotation.x=.08;
 const gunMetal=mat(0x171d1c,.35),gunWood=mat(0x704326,.75);
 const rec=new THREE.Mesh(new THREE.BoxGeometry(.10,.11,.48),gunMetal);rifle.add(rec);
 const barrel=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.38,8),gunMetal);barrel.rotation.x=Math.PI/2;barrel.position.z=-.39;rifle.add(barrel);
 const stock=new THREE.Mesh(new THREE.BoxGeometry(.10,.13,.22),gunWood);stock.position.z=.29;rifle.add(stock);
 const mag=new THREE.Mesh(new THREE.BoxGeometry(.08,.20,.12),gunMetal);mag.position.set(0,-.14,-.04);mag.rotation.x=-.2;rifle.add(mag);
 g.position.set(x,0,z);
 g.userData={hp:100,maxHp:100,speed:2.25,phase:Math.random()*6,shotAt:0};
 scene.add(g);enemies.push(g);return g
}
function spawnBots(){
 const positions=[[-34,-12],[34,23],[-18,12],[20,-8],[0,-34]];
 positions.forEach(([x,z])=>makeEnemy(x,z));
}
function updateHud(){hpNum.textContent=health;hpFill.style.width=health+'%';hpFill.style.background=health<=30?'#ff4f50':'#c7f36b';ammoNum.textContent=currentWeapon==='ak'?ammo:'—';waveEl.textContent=enemies.length+' / 5';const wn=document.querySelector('.weapon-name');if(wn)wn.textContent=currentWeapon==='ak'?'AK-47':'KNIFE'}
function notice(text){const row=document.createElement('div');row.innerHTML=text;feed.prepend(row);setTimeout(()=>row.remove(),2600)}
function hurt(){if(!playing||performance.now()-lastDamage<650)return;lastDamage=performance.now();health=Math.max(0,health-2);updateHud();damageFlash.classList.remove('show');void damageFlash.offsetWidth;damageFlash.classList.add('show');if(health===0)endGame()}
function shoot(){if(!playing||!locked||reloading||currentWeapon!=='ak')return;const now=performance.now();if(now-lastShot<105)return;lastShot=now;if(ammo<=0){notice('MAGAZINE EMPTY — <b>PRESS R</b>');return}ammo--;updateHud();muzzle.intensity=3;setTimeout(()=>muzzle.intensity=0,55);gun.position.z=-.58;setTimeout(()=>gun.position.z=-.62,55);
raycaster.setFromCamera(new THREE.Vector2(0,0),camera);const targets=[];enemies.forEach(e=>e.traverse(o=>{if(o.isMesh)targets.push(o)}));const hit=raycaster.intersectObjects(targets,false)[0];if(hit){const enemy=enemies.find(e=>{let found=false;e.traverse(o=>{if(o===hit.object)found=true});return found});if(enemy){const localHit=hit.point.y-enemy.position.y;const partName=hit.object.geometry?.type||'';let damage=34,label='BODY';if(localHit>1.48){damage=100;label='HEADSHOT';}else if(localHit<.72){damage=20;label='LEG';}else if(Math.abs(hit.point.x-enemy.position.x)>.32){damage=25;label='ARM';}enemy.userData.hp-=damage;hitMarker.classList.remove('show');void hitMarker.offsetWidth;hitMarker.classList.add('show');notice(label+' <b>'+damage+' DMG</b>');if(enemy.userData.hp<=0){scene.remove(enemy);enemies.splice(enemies.indexOf(enemy),1);kills++;notice('BOT ELIMINATED <b>+1</b>');updateHud();if(enemies.length===0)winGame()}}}}
function winGame(){playing=false;if(document.pointerLockElement)document.exitPointerLock();document.querySelector('.menu-card').innerHTML='<div class="eyebrow">MATCH COMPLETE</div><h1>YOU<br><span>WIN</span></h1><p>All 5 enemy bots eliminated.</p><button id="restart-button">PLAY AGAIN ↻</button>';center.classList.remove('hidden');document.querySelector('#restart-button').addEventListener('click',resetGame)}
function reload(){if(!playing||reloading||ammo===30||reserve<=0)return;reloading=true;notice('RELOADING…');setTimeout(()=>{const n=Math.min(30-ammo,reserve);ammo+=n;reserve-=n;reloading=false;updateHud()},1350)}
function endGame(){playing=false;if(document.pointerLockElement)document.exitPointerLock();document.querySelector('.menu-card').innerHTML='<div class="eyebrow">MISSION FAILED</div><h1>YOU ARE<br><span>ELIMINATED</span></h1><p>You eliminated '+kills+' monsters and reached wave '+wave+'.</p><button id="restart-button">TRY AGAIN ↻</button><div class="controls">W A S D MOVE · SPACE JUMP · 1 AK-47 · 2 KNIFE · CLICK ATTACK · R RELOAD</div>';center.classList.remove('hidden');document.querySelector('#restart-button').addEventListener('click',resetGame)}
function resetGame(){enemies.splice(0).forEach(e=>scene.remove(e));health=100;ammo=30;reserve=90;kills=0;camera.position.set(0,1.7,38);camera.rotation.set(0,0,0);jumpVelocity=0;onGround=true;document.querySelector('.menu-card').innerHTML='<div class="eyebrow">FIRST PERSON SURVIVAL</div><h1>MIRAGE<br><span>5 VS 1</span></h1><p>Counter-Terrorists: eliminate all 5 enemy bots.</p><div class="brief-stats"><span><b>100</b> HP</span><span><b>AK-47</b> WEAPON</span><span><b>5</b> ENEMY BOTS</span></div><button id="start-button">START MATCH <span>▶</span></button><div class="controls"><b>W A S D</b> MOVE <b>SPACE</b> JUMP <b>MOUSE</b> AIM <b>CLICK</b> SHOOT <b>R</b> RELOAD <b>ESC</b> PAUSE</div>';document.querySelector('#start-button').addEventListener('click',beginGame);feed.innerHTML='';updateHud();center.classList.remove('hidden')}
function beginGame(){
 if(playing)return;
 playing=true;
 if(enemies.length===0)spawnBots();
 updateHud();
 center.classList.add('hidden');
 // Pointer lock must be requested directly from the user's click.
 try{
  const result=renderer.domElement.requestPointerLock?.();
  if(result&&typeof result.catch==='function')result.catch(()=>{notice('CLICK THE GAME TO ENABLE MOUSE AIM')});
 }catch(err){notice('CLICK THE GAME TO ENABLE MOUSE AIM')}
}
renderer.domElement.addEventListener('click',()=>{
 if(playing&&!locked){
  try{const result=renderer.domElement.requestPointerLock?.();if(result&&typeof result.catch==='function')result.catch(()=>{});}catch(err){}
 }
});
startBtn.addEventListener('click',beginGame);
document.addEventListener('pointerlockchange',()=>{locked=document.pointerLockElement===renderer.domElement;if(!locked&&playing){playing=false;center.classList.remove('hidden');document.querySelector('.menu-card').innerHTML='<div class="eyebrow">PAUSED</div><h1>GAME<br><span>PAUSED</span></h1><p>Click resume to return to the arena.</p><button id="resume-button">RESUME ▶</button><div class="controls">W A S D MOVE · SPACE JUMP · MOUSE AIM · CLICK SHOOT · R RELOAD</div>';document.querySelector('#resume-button').addEventListener('click',()=>{playing=true;center.classList.add('hidden');renderer.domElement.requestPointerLock()})}});
document.addEventListener('mousemove',e=>{if(!locked||!playing)return;camera.rotation.order='YXZ';camera.rotation.y-=e.movementX*.0022;camera.rotation.x-=e.movementY*.0022;camera.rotation.x=Math.max(-1.45,Math.min(1.45,camera.rotation.x))});
document.addEventListener('keydown',e=>{if(e.code==='Space'){e.preventDefault();if(playing&&onGround){jumpVelocity=7.2;onGround=false}}keys[e.code]=true;if(e.code==='KeyR')reload();if(e.code==='Digit1')switchWeapon('ak');if(e.code==='Digit2')switchWeapon('knife')});document.addEventListener('keyup',e=>keys[e.code]=false);document.addEventListener('mousedown',e=>{if(e.button===0){if(currentWeapon==='knife')stab();else{firing=true;shoot()}}});document.addEventListener('mouseup',e=>{if(e.button===0)firing=false});document.addEventListener('blur',()=>{firing=false});
function update(dt,t){if(playing){if(firing&&locked&&currentWeapon==='ak')shoot();const forward=new THREE.Vector3(0,0,-1).applyQuaternion(camera.quaternion);forward.y=0;forward.normalize();const right=new THREE.Vector3(1,0,0).applyQuaternion(camera.quaternion);right.y=0;right.normalize();const move=new THREE.Vector3();if(keys.KeyW)move.add(forward);if(keys.KeyS)move.sub(forward);if(keys.KeyD)move.add(right);if(keys.KeyA)move.sub(right);if(move.lengthSq())move.normalize().multiplyScalar(7*dt);const nextX=THREE.MathUtils.clamp(camera.position.x+move.x,-43.5,43.5);const nextZ=THREE.MathUtils.clamp(camera.position.z+move.z,-43.5,43.5);const radius=.48;function blocked(x,z){return solidObstacles.some(o=>x+radius>o.minX&&x-radius<o.maxX&&z+radius>o.minZ&&z-radius<o.maxZ)}if(!blocked(nextX,camera.position.z))camera.position.x=nextX;if(!blocked(camera.position.x,nextZ))camera.position.z=nextZ;if(!onGround){jumpVelocity-=19*dt;camera.position.y+=jumpVelocity*dt;if(camera.position.y<=1.7){camera.position.y=1.7;jumpVelocity=0;onGround=true}}else camera.position.y=1.7;gun.position.y=-.29+Math.sin(t*10)*.006*(move.lengthSq()?1:0);knife.position.y=-.34+Math.sin(t*10)*.006*(move.lengthSq()?1:0);
for(const e of [...enemies]){const dx=camera.position.x-e.position.x,dz=camera.position.z-e.position.z,d=Math.hypot(dx,dz);if(d>1.7){e.position.x+=dx/d*e.userData.speed*dt;e.position.z+=dz/d*e.userData.speed*dt;e.rotation.y=Math.atan2(dx,dz)}if(d<24&&performance.now()-e.userData.shotAt>950){e.userData.shotAt=performance.now();hurt()}e.position.y=Math.sin(t*4+e.userData.phase)*.012}}
renderer.render(scene,camera)}
function loop(){requestAnimationFrame(loop);const dt=Math.min(clock.getDelta(),.05),t=clock.elapsedTime;update(dt,t)}loop();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
updateHud();