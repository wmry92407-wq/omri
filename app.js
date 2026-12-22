import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const mount=document.querySelector('#game-canvas');
const scene=new THREE.Scene();
scene.background=new THREE.Color(0x82938b);
scene.fog=new THREE.Fog(0x82938b,35,145);
const camera=new THREE.PerspectiveCamera(75,innerWidth/innerHeight,.1,240);
camera.position.set(0,1.7,34);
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
function box(x,y,z,sx,sy,sz,color){const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),mat(color));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;scene.add(m);return m}
// MIRAGE-inspired tactical map: CT spawn, mid, A site, B site, palace and apartments.
const sand=mat(0xb49b73),stone=mat(0x776c59),darkStone=mat(0x514d43),brick=mat(0x9a7958),sitePaint=mat(0x9b8c6d);
const floor=new THREE.Mesh(new THREE.PlaneGeometry(92,92),mat(0x9c8968));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
const solidObstacles=[];
function addObstacle(x,z,w,d){solidObstacles.push({minX:x-w/2,maxX:x+w/2,minZ:z-d/2,maxZ:z+d/2})}
function wall(x,z,w,d,h=3.8,color=0x8c806a){addObstacle(x,z,w,d);return box(x,h/2,z,w,h,d,color)}
function crate(x,z,w=2.5,d=2.5,h=2){addObstacle(x,z,w,d);box(x,h/2,z,w,h,d,0x665b49);box(x,h+.025,z,w*.88,.05,d*.88,0x99866a)}
// Outer city walls and the main lanes.
wall(0,-45,92,2,5,0x6d6251);wall(0,45,92,2,5,0x6d6251);wall(-45,0,2,92,5,0x6d6251);wall(45,0,2,92,5,0x6d6251);
// A SITE — open courtyard on the west with triple boxes and palace entrance.
wall(-34,-23,20,2,4,0x8d8069);wall(-43,-14,2,18,4,0x8d8069);wall(-28,-8,16,2,4,0x8d8069);
crate(-35,-19,3,3,2.4);crate(-27,-19,3,3,2.4);crate(-35,-11,2.5,2.5,2);
wall(-17,-28,2,12,4,0x88765f);wall(-12,-34,10,2,4,0x88765f);
// Palace / A ramp building and its corridor.
wall(-36,-37,16,2,5,0x927e63);wall(-43,-31,2,12,5,0x927e63);wall(-30,-31,2,12,5,0x927e63);
wall(-24,-38,2,12,4,0x88745b);wall(-19,-34,8,2,4,0x88745b);
// Mid lane, top mid, window room and connector into A.
wall(-5,-30,2,17,4,0x82745e);wall(7,-31,2,16,4,0x82745e);
wall(-5,-18,10,2,4,0x82745e);wall(7,-18,9,2,4,0x82745e);
crate(1,-24,2,2,1.5);
wall(-12,-5,2,15,3.6,0x756b58);wall(-8,2,8,2,3.6,0x756b58);
wall(-18,-3,2,12,3.6,0x756b58); // connector side
// Jungle / connector passage with a clear opening toward A.
wall(-15,7,2,10,3.5,0x887b66);wall(-10,12,10,2,3.5,0x887b66);
// B SITE — eastern courtyard, market/kitchen approach and cover.
wall(32,18,20,2,4,0x8e8069);wall(42,27,2,18,4,0x8e8069);wall(30,36,24,2,4,0x8e8069);
crate(25,23,3,3,2.5);crate(34,29,3,3,2.2);crate(26,34,2.5,2.5,1.8);
// Apartments building above B, with a long hallway and entry opening.
wall(22,4,2,20,4.2,0x927d60);wall(32,-3,20,2,4.2,0x927d60);wall(42,4,2,16,4.2,0x927d60);
wall(25,-13,2,18,4,0x927d60);wall(35,-13,2,18,4,0x927d60);wall(30,-22,12,2,4,0x927d60);
// Market / shop room on B's lower side.
wall(29,42,20,2,4,0x786c59);wall(19,37,2,12,4,0x786c59);wall(39,37,2,12,4,0x786c59);
// CT spawn and ticket booth / back-site cover.
wall(-12,37,2,14,3.5,0x81745f);wall(12,37,2,14,3.5,0x81745f);
wall(0,28,24,2,3.5,0x81745f);crate(-7,32,2.5,2,1.6);crate(7,32,2.5,2,1.6);
// T spawn street and side buildings.
wall(-34,-42,18,2,4,0x8c7a60);wall(34,-42,18,2,4,0x8c7a60);
wall(-40,-35,2,12,4,0x8c7a60);wall(40,-35,2,12,4,0x8c7a60);
// Small street props, barrels and sand-colored paving details.
for(const [x,z] of [[-39,-4],[-31,5],[-21,20],[18,12],[39,13],[15,-30],[-2,15],[9,-8]]){const b=new THREE.Mesh(new THREE.CylinderGeometry(.42,.48,.9,12),mat(0x75624b));b.position.set(x,.45,z);b.castShadow=true;scene.add(b)}
// Site markers: simple painted circles and large A/B sign panels.
for(const [x,z,c] of [[-31,-15,0xc2a95f],[31,27,0xc2a95f]]){const ring=new THREE.Mesh(new THREE.RingGeometry(3.1,3.35,40),mat(c));ring.rotation.x=-Math.PI/2;ring.position.set(x,.035,z);scene.add(ring)}
function siteSign(letter,x,z){const board=box(x,2.7,z,1.5,1.3,.18,0x353a36);const canvas=document.createElement('canvas');canvas.width=128;canvas.height=128;const ctx=canvas.getContext('2d');ctx.fillStyle='#e9d6ae';ctx.font='bold 92px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(letter,64,67);const tex=new THREE.CanvasTexture(canvas);const face=new THREE.Mesh(new THREE.PlaneGeometry(1.2,1.2),new THREE.MeshBasicMaterial({map:tex}));face.position.set(x,2.7,z-.101);scene.add(face)}
siteSign('A',-31,-23);siteSign('B',31,18);

// Mirage-style architectural dressing: plaster facades, dark window recesses,
// rooftop parapets, arch details, balconies, tiled lanes and desert palms.
function facadeWindow(x,y,z,w=1.25,h=1.55,front=true){
 const recess=box(x,y,z,w+.24,h+.24,.20,0x554b3d);
 const glass=box(x,y,z+(front?-.115:.115),w,h,.045,0x273b42);
 box(x,y-h*.52,z,w+.28,.12,.28,0xbaa27c);
 box(x,y+h*.52,z,w+.28,.12,.28,0xbaa27c);
 box(x-w*.52,y,z,.10,h+.12,.24,0xbaa27c);
 box(x+w*.52,y,z,.10,h+.12,.24,0xbaa27c);
 box(x,y,z,.07,h,.27,0xb39a72);
}
function arch(x,z,width=3,height=3.2,depth=.35,color=0x75624e){
 box(x-width/2,z*0+height/2,z,width*.18,height,depth,color);
 box(x+width/2,z*0+height/2,z,width*.18,height,depth,color);
 box(x,height*.91,z,width,height*.18,depth,color);
 const curve=new THREE.Mesh(new THREE.TorusGeometry(width*.41,.13,8,24,Math.PI),mat(color));
 curve.rotation.z=Math.PI;curve.position.set(x,height*.82,z);scene.add(curve);
}
function palm(x,z,scale=1){
 const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.18*scale,.28*scale,4.2*scale,8),mat(0x76543a));
 trunk.position.set(x,2.1*scale,z);trunk.rotation.z=.10;scene.add(trunk);
 for(let i=0;i<8;i++){const a=i*Math.PI/4;const leaf=new THREE.Mesh(new THREE.ConeGeometry(.19*scale,2.2*scale,5),mat(0x42563a));leaf.position.set(x+Math.cos(a)*.8*scale,4.05*scale,z+Math.sin(a)*.8*scale);leaf.rotation.z=Math.cos(a)*-.85;leaf.rotation.x=Math.sin(a)*.85;scene.add(leaf)}
}
// Tall warm-stone buildings framing the recognizable A, mid and B lanes.
for(const [x,z,w,d,h] of [[-38,-28,13,12,7],[-23,-37,12,10,6],[1,-35,12,10,6],[35,8,13,16,7],[29,-12,14,10,6],[29,39,18,8,6],[-4,38,14,9,6]]){
 box(x,h/2,z,w,h,d,0xb39b79);
 box(x,h+.18,z,w+.35,.35,d+.35,0x776a56);
 box(x,h+.48,z,w+.55,.22,d+.55,0xc2aa83);
 for(let i=0;i<Math.max(2,Math.floor(w/3));i++){
  const wx=x-w/2+1.8+i* Math.max(2.5,(w-3)/Math.max(1,Math.floor(w/3)-1));
  facadeWindow(wx,3.3,z-d/2-.13,.95,1.35,true);
 }
}
// Signature Mirage mid window / connector arch and market entry.
arch(-10,-3,4.2,3.4,.45,0x6c5947);
arch(18,34,4.5,3.4,.45,0x6c5947);
arch(-30,-29,3.6,3.6,.5,0x715d49);
for(const [x,z] of [[-39,-21],[-42,-3],[-18,-31],[15,-30],[39,17],[17,35],[-8,35],[7,20]])palm(x,z,.85);
// Raised walkways, balcony rails and rooftop silhouettes.
for(const [x,z,w] of [[-25,-28,9],[28,-6,10],[34,30,12],[-5,34,9]]){
 box(x,4.25,z,w,.18,1.1,0x75634f);
 box(x,4.75,z-0.5,w,.12,.12,0x3d4844);
 for(let i=0;i<Math.floor(w);i++)box(x-w/2+i+0.5,4.48,z-.5,.07,.5,.07,0x3d4844);
}
// Stone paving strips and site color accents.
for(let i=-4;i<=4;i++){
 const tile=box(i*2.2,.025,-2,1.95,.035,5, i%2?0x9d896b:0xa99575);
 tile.receiveShadow=true;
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
 const positions=[[-31,-25],[31,25],[-28,8],[26,-10],[0,-35]];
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
function resetGame(){enemies.splice(0).forEach(e=>scene.remove(e));health=100;ammo=30;reserve=90;kills=0;camera.position.set(0,1.7,34);camera.rotation.set(0,0,0);jumpVelocity=0;onGround=true;document.querySelector('.menu-card').innerHTML='<div class="eyebrow">FIRST PERSON SURVIVAL</div><h1>MIRAGE<br><span>5 VS 1</span></h1><p>Counter-Terrorists: eliminate all 5 enemy bots.</p><div class="brief-stats"><span><b>100</b> HP</span><span><b>AK-47</b> WEAPON</span><span><b>5</b> ENEMY BOTS</span></div><button id="start-button">START MATCH <span>▶</span></button><div class="controls"><b>W A S D</b> MOVE <b>SPACE</b> JUMP <b>MOUSE</b> AIM <b>CLICK</b> SHOOT <b>R</b> RELOAD <b>ESC</b> PAUSE</div>';document.querySelector('#start-button').addEventListener('click',beginGame);feed.innerHTML='';updateHud();center.classList.remove('hidden')}
function beginGame(){if(!playing){playing=true;center.classList.add('hidden');if(renderer.domElement.requestPointerLock)renderer.domElement.requestPointerLock();if(enemies.length===0)spawnBots()}}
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