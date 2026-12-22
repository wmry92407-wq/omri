import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const mount=document.querySelector('#game-canvas');
const scene=new THREE.Scene();
scene.background=new THREE.Color(0x82938b);
scene.fog=new THREE.Fog(0x82938b,35,145);
const camera=new THREE.PerspectiveCamera(75,innerWidth/innerHeight,.1,240);
camera.position.set(0,1.7,8);
scene.add(camera);
const renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;
mount.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xc9dfd2,0x29352d,2));
const sun=new THREE.DirectionalLight(0xffe2b4,2.1);sun.position.set(-12,22,10);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);scene.add(sun);
const mat=(color,roughness=.85)=>new THREE.MeshStandardMaterial({color,roughness});
const floor=new THREE.Mesh(new THREE.PlaneGeometry(140,140),mat(0x48554a));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
const grid=new THREE.GridHelper(140,70,0x647260,0x526052);grid.position.y=.012;scene.add(grid);
function box(x,y,z,sx,sy,sz,color){const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),mat(color));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;scene.add(m);return m}
// Expanded tactical compound with long lanes, side alleys and cover.
for(let i=-4;i<=4;i++){const x=i*13;box(x,2,-56,11,4,2,0x39443d);box(x,2,56,11,4,2,0x39443d)}
for(let i=-4;i<=4;i++){const z=i*13;box(-56,2,z,2,4,11,0x39443d);box(56,2,z,2,4,11,0x39443d)}
for(const [x,z,sx,sz,h,c] of [[-22,-20,12,3,4,0x51594e],[22,-20,12,3,4,0x51594e],[-22,20,12,3,4,0x51594e],[22,20,12,3,4,0x51594e],[0,-34,18,3,4,0x4a554d],[0,34,18,3,4,0x4a554d],[-34,0,3,18,4,0x4a554d],[34,0,3,18,4,0x4a554d]])box(x,h/2,z,sx,h,sz,c);
for(const [x,z,sx,sz,c] of [[-15,-8,12,4,0x465a59],[15,9,12,4,0x5a5144],[-38,-25,8,4,0x4b5b58],[38,25,8,4,0x4b5b58],[-38,25,8,4,0x5b5144],[38,-25,8,4,0x5b5144]]){box(x,1.45,z,sx,2.9,sz,c);for(let k=-2;k<=2;k++)box(x+k*sx/6,1.45,z+sz/2+.035,.045,2.55,.07,0x788078)}
for(const [x,z,s] of [[-8,-8,3],[7,-10,3],[10,5,3],[-11,8,3],[0,-17,4],[0,15,4],[-17,0,3],[17,-2,3],[-43,0,4],[43,0,4],[0,-44,4],[0,44,4]]){box(x,.9,z,s,1.8,s,0x59634f);box(x,1.85,z,s*.75,.08,s*.75,0x777e68)}
for(let i=0;i<48;i++){const x=(Math.random()-.5)*104,z=(Math.random()-.5)*104;if(Math.abs(x)<7&&Math.abs(z)<8)continue;const p=new THREE.Mesh(new THREE.CylinderGeometry(.08,.12,.45,5),mat(0x68705d));p.position.set(x,.22,z);scene.add(p)}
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
const keys={};let firing=false,locked=false,playing=false,health=100,ammo=30,reserve=90,kills=0,wave=1,lastShot=0,lastDamage=0,reloading=false;
const enemies=[];const raycaster=new THREE.Raycaster();const clock=new THREE.Clock();
const hpNum=document.querySelector('#hp-number'),hpFill=document.querySelector('#health-fill'),ammoNum=document.querySelector('#ammo-number'),waveEl=document.querySelector('#wave');
const center=document.querySelector('#center-message'),startBtn=document.querySelector('#start-button'),damageFlash=document.querySelector('#damage-flash'),hitMarker=document.querySelector('#hit-marker'),feed=document.querySelector('#kill-feed');
function makeEnemy(x,z){
 const g=new THREE.Group();
 const skin=mat(0x536b50,.95),darkSkin=mat(0x26392e,.9),armor=mat(0x292f2b,.8);
 const eyes=new THREE.MeshStandardMaterial({color:0xff241b,emissive:0xe0180d,emissiveIntensity:2.8});
 const teeth=mat(0xd8d0ad,.5);
 function part(geo,material,px,py,pz,rx=0,ry=0,rz=0){const o=new THREE.Mesh(geo,material);o.position.set(px,py,pz);o.rotation.set(rx,ry,rz);o.castShadow=true;g.add(o);return o}
 // Hunched body, armored chest and exposed shoulders
 part(new THREE.CapsuleGeometry(.34,.55,5,8),skin,0,1.05,0);
 part(new THREE.BoxGeometry(.58,.46,.22),armor,0,1.16,-.18);
 part(new THREE.BoxGeometry(.18,.34,.06),darkSkin,0,1.15,-.31);
 // Oversized skull, jaw, horns and glowing eyes
 part(new THREE.SphereGeometry(.29,12,10),skin,0,1.69,-.035);
 part(new THREE.BoxGeometry(.34,.15,.24),darkSkin,0,1.49,-.16);
 for(const side of [-1,1]){
  part(new THREE.SphereGeometry(.055,8,6),eyes,side*.12,1.72,-.285);
  part(new THREE.ConeGeometry(.065,.22,7),teeth,side*.19,1.98,.015,0,0,side*.22);
  part(new THREE.CapsuleGeometry(.105,.43,4,6),skin,side*.43,1.03,-.015,0,0,side*-.22);
  part(new THREE.ConeGeometry(.07,.19,7),darkSkin,side*.49,.67,-.10,Math.PI,0,side*-.15);
  part(new THREE.CapsuleGeometry(.13,.36,4,6),darkSkin,side*.17,.36,.015,0,0,side*.04);
  for(let claw=0;claw<3;claw++)part(new THREE.ConeGeometry(.025,.13,5),teeth,side*.49+(claw-1)*.045,.57,-.16,Math.PI,0,0);
 }
 // Spines down the back and jagged teeth
 for(let i=0;i<4;i++)part(new THREE.ConeGeometry(.07,.20,6),darkSkin,0,1.45-i*.19,.23,Math.PI,0,0);
 for(let i=0;i<4;i++)part(new THREE.ConeGeometry(.025,.08,5),teeth,-.09+i*.06,1.49,-.29,Math.PI,0,0);
 g.position.set(x,0,z);
 const hp=100+wave*24;
 g.userData={hp,maxHp:hp,speed:1.45+wave*.13,phase:Math.random()*6};
 g.scale.setScalar(1+Math.min(wave,8)*.025);
 scene.add(g);enemies.push(g);return g
}
function spawnWave(){
 const count=3+wave*2+Math.floor((wave-1)/2);
 for(let i=0;i<count;i++){let x,z;do{x=(Math.random()-.5)*96;z=(Math.random()-.5)*96}while(Math.hypot(x-camera.position.x,z-camera.position.z)<15);makeEnemy(x,z)}
}
function updateHud(){hpNum.textContent=health;hpFill.style.width=health+'%';hpFill.style.background=health<=30?'#ff4f50':'#c7f36b';ammoNum.textContent=ammo;waveEl.textContent=String(wave).padStart(2,'0')}
function notice(text){const row=document.createElement('div');row.innerHTML=text;feed.prepend(row);setTimeout(()=>row.remove(),2600)}
function hurt(){if(!playing||performance.now()-lastDamage<650)return;lastDamage=performance.now();health=Math.max(0,health-2);updateHud();damageFlash.classList.remove('show');void damageFlash.offsetWidth;damageFlash.classList.add('show');if(health===0)endGame()}
function shoot(){if(!playing||!locked||reloading)return;const now=performance.now();if(now-lastShot<105)return;lastShot=now;if(ammo<=0){notice('MAGAZINE EMPTY — <b>PRESS R</b>');return}ammo--;updateHud();muzzle.intensity=3;setTimeout(()=>muzzle.intensity=0,55);gun.position.z=-.58;setTimeout(()=>gun.position.z=-.62,55);
raycaster.setFromCamera(new THREE.Vector2(0,0),camera);const targets=[];enemies.forEach(e=>e.traverse(o=>{if(o.isMesh)targets.push(o)}));const hit=raycaster.intersectObjects(targets,false)[0];if(hit){const enemy=enemies.find(e=>{let found=false;e.traverse(o=>{if(o===hit.object)found=true});return found});if(enemy){enemy.userData.hp-=34;hitMarker.classList.remove('show');void hitMarker.offsetWidth;hitMarker.classList.add('show');if(enemy.userData.hp<=0){scene.remove(enemy);enemies.splice(enemies.indexOf(enemy),1);kills++;notice('MONSTER ELIMINATED <b>+1</b>');if(enemies.length===0){wave++;spawnWave();updateHud();notice('WAVE <b>'+String(wave).padStart(2,'0')+'</b> INCOMING')}}}}}
function reload(){if(!playing||reloading||ammo===30||reserve<=0)return;reloading=true;notice('RELOADING…');setTimeout(()=>{const n=Math.min(30-ammo,reserve);ammo+=n;reserve-=n;reloading=false;updateHud()},1350)}
function endGame(){playing=false;if(document.pointerLockElement)document.exitPointerLock();document.querySelector('.menu-card').innerHTML='<div class="eyebrow">MISSION FAILED</div><h1>YOU ARE<br><span>ELIMINATED</span></h1><p>You eliminated '+kills+' monsters and reached wave '+wave+'.</p><button id="restart-button">TRY AGAIN ↻</button><div class="controls">W A S D MOVE · MOUSE AIM · CLICK SHOOT</div>';center.classList.remove('hidden');document.querySelector('#restart-button').addEventListener('click',resetGame)}
function resetGame(){enemies.splice(0).forEach(e=>scene.remove(e));health=100;ammo=30;reserve=90;kills=0;wave=1;camera.position.set(0,1.7,8);camera.rotation.set(0,0,0);document.querySelector('.menu-card').innerHTML='<div class="eyebrow">FIRST PERSON SURVIVAL</div><h1>MONSTER<br><span>STRIKE</span></h1><p>Enter the arena. Survive the monsters.</p><div class="brief-stats"><span><b>100</b> HP</span><span><b>AK-47</b> WEAPON</span><span><b>2</b> HP DAMAGE / HIT</span></div><button id="start-button">START GAME <span>▶</span></button><div class="controls"><b>W A S D</b> MOVE <b>MOUSE</b> AIM <b>CLICK</b> SHOOT <b>R</b> RELOAD <b>ESC</b> PAUSE</div>';document.querySelector('#start-button').addEventListener('click',beginGame);feed.innerHTML='';updateHud();center.classList.remove('hidden')}
function beginGame(){if(!playing){playing=true;center.classList.add('hidden');if(renderer.domElement.requestPointerLock)renderer.domElement.requestPointerLock();if(enemies.length===0)spawnWave()}}
startBtn.addEventListener('click',beginGame);
document.addEventListener('pointerlockchange',()=>{locked=document.pointerLockElement===renderer.domElement;if(!locked&&playing){playing=false;center.classList.remove('hidden');document.querySelector('.menu-card').innerHTML='<div class="eyebrow">PAUSED</div><h1>GAME<br><span>PAUSED</span></h1><p>Click resume to return to the arena.</p><button id="resume-button">RESUME ▶</button><div class="controls">W A S D MOVE · MOUSE AIM · CLICK SHOOT · R RELOAD</div>';document.querySelector('#resume-button').addEventListener('click',()=>{playing=true;center.classList.add('hidden');renderer.domElement.requestPointerLock()})}});
document.addEventListener('mousemove',e=>{if(!locked||!playing)return;camera.rotation.order='YXZ';camera.rotation.y-=e.movementX*.0022;camera.rotation.x-=e.movementY*.0022;camera.rotation.x=Math.max(-1.45,Math.min(1.45,camera.rotation.x))});
document.addEventListener('keydown',e=>{keys[e.code]=true;if(e.code==='KeyR')reload()});document.addEventListener('keyup',e=>keys[e.code]=false);document.addEventListener('mousedown',e=>{if(e.button===0){firing=true;shoot()}});document.addEventListener('mouseup',e=>{if(e.button===0)firing=false});document.addEventListener('blur',()=>{firing=false});
function update(dt,t){if(playing){if(firing&&locked)shoot();const forward=new THREE.Vector3(0,0,-1).applyQuaternion(camera.quaternion);forward.y=0;forward.normalize();const right=new THREE.Vector3(1,0,0).applyQuaternion(camera.quaternion);right.y=0;right.normalize();const move=new THREE.Vector3();if(keys.KeyW)move.add(forward);if(keys.KeyS)move.sub(forward);if(keys.KeyD)move.add(right);if(keys.KeyA)move.sub(right);if(move.lengthSq())move.normalize().multiplyScalar(7*dt);camera.position.add(move);camera.position.x=THREE.MathUtils.clamp(camera.position.x,-52,52);camera.position.z=THREE.MathUtils.clamp(camera.position.z,-52,52);camera.position.y=1.7;gun.position.y=-.29+Math.sin(t*10)*.006*(move.lengthSq()?1:0);
for(const e of [...enemies]){const dx=camera.position.x-e.position.x,dz=camera.position.z-e.position.z,d=Math.hypot(dx,dz);if(d>1.35){e.position.x+=dx/d*e.userData.speed*dt;e.position.z+=dz/d*e.userData.speed*dt;e.rotation.y=Math.atan2(dx,dz)}else{hurt()}e.position.y=Math.sin(t*4+e.userData.phase)*.025}}
renderer.render(scene,camera)}
function loop(){requestAnimationFrame(loop);const dt=Math.min(clock.getDelta(),.05),t=clock.elapsedTime;update(dt,t)}loop();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
updateHud();