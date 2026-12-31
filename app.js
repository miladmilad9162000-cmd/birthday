/* ====== متن‌ها و عکس‌ها را از همین‌جا عوض کن ====== */
const CONFIG = {
  name: "مهیا",
  letter: "سلام ناناز بلای من\nامیدوارم همیشه حال دلت خوب باشه \nاولین باری که بهت زنگ زدم هیچ وقت فکرشو نمیکردم بشی بهترین رفیق و دختری که میشناسم\nهمه چیز از ی شب توی خوابگاه شروع شد ی تماس ناشناس از سمت من به تو \nو خوشحالم که قبول کردی شبش با من حرف بزنی و همو بیشتر بشناسیم \nچون اون انتخاب تو مهم بود که بعد قرار بود باهم حرف بزنیم یا مکالممون همونجا به پایان برسه.\nو شب تا صبح تقریبا باهم حرف زدیم این مکالمه تا به امروز ادامه داشت \nتاریخ اولین تماسم به تو 19 آبان ساعت 20:12 دقیقه بود:)\nو الان که این پیغام میخونی 14 دی هست که تولد خانوم خشگله \nو تولدتتت مبارککک خشگل من\nارزو میکنم همیشه خوشحال باشی \nتوی این دوسال مونده میخام موفق ترین ادم دنیا باشی \nهمینجوری به درست ادامه بده تا بتونی به چیزی که میخای برسی\nمن تا ابد کنارتم و اون ادمیم که وقتی به موفقیت بزرگت رسیدی به همه میگم که این خانوم کوچولو بلاخرهههههههههه موفق شده\nبلاخره کلی سختی رو کنار گذاشت و از همشون رد شد\nهیچ وقت از چیزی که میخای دست نکش تو میتونی \nهمیشه خانوادت کنارت باشن \nو ارزو میکنم که تولد بعدی رو باهم بتونیم جشن بگیریم در کنار هم\n\nخیلی دوست دارم و تولدت هم مبارک زندگیم\n\nاز طرف میلی",
  photos: [
    { src: "1.jpg", caption: "از همون بچگی هم قلدر دوست داشتنی بودی خانوم کوچولو" },
    { src: "2.jpg", caption: "تو بچگی گوگولی ترین خشگل ترین دختر کوچولی دنیا بودی" },
    { src: "3.jpg", caption: "اولین عکسی بود که ازت دیدم همونجا بود که فهمیدم خشگل ترین دختر دنیایی" },
    { src: "4.jpg", caption: "یه لبخندی که هیچ وقت از یادم نمیره" },
    { src: "5.jpg", caption: "قشنگ ترین چیزی که توی تو دیدم چشمای براقتو موهایی که مثل امواج دریاست؛ هر بار نگاهشون می‌کنم، دلم می‌خواد توشون غرق شم." }
  ]
};

/* ====== صحنهٔ سه‌بعدی واقع‌گرایانه ====== */
const canvas = document.getElementById("scene");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.95;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0xf0d2df, 0.022);

const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 120);
function fitCamera() {
  const a = window.innerWidth / window.innerHeight;
  const fov = 46;
  const halfW = a < 0.75 ? 2.75 : 4.9;
  const dist = halfW / (Math.tan(THREE.MathUtils.degToRad(fov / 2)) * a);
  camera.fov = fov;
  camera.aspect = a;
  camera.position.set(0, a < 0.75 ? 2.35 : 3.25, dist);
  camera.lookAt(0, a < 0.75 ? 1.1 : 1.9, 0);
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}
fitCamera();

/* ====== محیط برای بازتاب‌ها ====== */
(function buildEnv() {
  const c = document.createElement("canvas");
  c.width = 1024; c.height = 512;
  const g = c.getContext("2d");
  const grad = g.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, "#fbe8f0");
  grad.addColorStop(0.45, "#ecc0d6");
  grad.addColorStop(1, "#d9a8c4");
  g.fillStyle = grad;
  g.fillRect(0, 0, 1024, 512);
  function blob(x, y, r, col, a) {
    const rg = g.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, col);
    rg.addColorStop(1, "rgba(255,255,255,0)");
    g.globalAlpha = a;
    g.fillStyle = rg;
    g.fillRect(0, 0, 1024, 512);
    g.globalAlpha = 1;
  }
  blob(520, 170, 330, "#fffaf2", 0.95);
  blob(180, 240, 260, "#ffd9e6", 0.6);
  blob(860, 250, 260, "#ffe6c2", 0.55);
  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromEquirectangular(tex).texture;
})();

/* ====== نورها ====== */
scene.add(new THREE.HemisphereLight(0xfff1f7, 0xd79cbb, 0.28));

const key = new THREE.DirectionalLight(0xfff1de, 1.55);
key.position.set(3.5, 8, 5.5);
key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);
key.shadow.camera.left = -6;
key.shadow.camera.right = 6;
key.shadow.camera.top = 7;
key.shadow.camera.bottom = -3;
key.shadow.camera.near = 1;
key.shadow.camera.far = 25;
key.shadow.bias = -0.0004;
key.shadow.radius = 6;
scene.add(key);

const fill = new THREE.DirectionalLight(0xffd0df, 0.34);
fill.position.set(-5, 4, 3);
scene.add(fill);

const rim = new THREE.PointLight(0xff9ecb, 16, 26);
rim.position.set(-4.5, 4.5, -4);
scene.add(rim);

const world = new THREE.Group();
scene.add(world);

function standard(color, o) {
  return new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.5, metalness: 0.0, envMapIntensity: 0.45 }, o || {}));
}
function physical(color, o) {
  return new THREE.MeshPhysicalMaterial(Object.assign({ color, roughness: 0.35, metalness: 0.0, clearcoat: 0.6, clearcoatRoughness: 0.25, envMapIntensity: 0.55 }, o || {}));
}
function add(mesh, parent) {
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  (parent || world).add(mesh);
  return mesh;
}

/* ====== سکو ====== */
const stage = add(new THREE.Mesh(new THREE.CylinderGeometry(3.05, 3.32, 0.34, 96), physical(0xefa6c4, { roughness: 0.55, clearcoat: 0.25, clearcoatRoughness: 0.5 })));
stage.position.y = -0.17;

const stageTop = add(new THREE.Mesh(new THREE.CylinderGeometry(3.06, 3.06, 0.04, 96), physical(0xf7b9d2, { roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.4 })));
stageTop.position.y = 0.012;

const board = add(new THREE.Mesh(new THREE.CylinderGeometry(2.42, 2.42, 0.11, 96), physical(0xfff5f8, { roughness: 0.35, clearcoat: 0.4 })));
board.position.y = 0.075;

/* ====== کیک ====== */
const cakeMat = physical(0xefd6ad, { roughness: 0.62, clearcoat: 0.22, clearcoatRoughness: 0.6 });
const cake = add(new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.01, 1.5, 96, 1), cakeMat));
cake.position.y = 0.88;

const creamMat = physical(0xfff8e8, { roughness: 0.28, clearcoat: 1.0, clearcoatRoughness: 0.18 });

// لبهٔ خامه روی کیک
const creamCap = add(new THREE.Mesh(new THREE.CylinderGeometry(2.03, 2.03, 0.3, 96), creamMat));
creamCap.position.y = 1.48;
const creamLip = add(new THREE.Mesh(new THREE.TorusGeometry(2.0, 0.16, 24, 96), creamMat));
creamLip.rotation.x = Math.PI / 2;
creamLip.position.y = 1.6;

// چکه‌های خامه
for (let i = 0; i < 13; i++) {
  const a = (i / 13) * Math.PI * 2 + 0.4;
  const len = 0.55 + ((i * 47) % 10) * 0.055;
  const drip = add(new THREE.Mesh(new THREE.SphereGeometry(0.155, 24, 24), creamMat));
  drip.scale.set(1, 1, len * 2.1);
  drip.position.set(Math.cos(a) * 2.005, 1.6 - len * 0.1, Math.sin(a) * 2.005);
  drip.lookAt(0, 1.6 - len * 0.1, 0);
  drip.rotateX(Math.PI / 2);
  const drop = add(new THREE.Mesh(new THREE.SphereGeometry(0.145, 24, 24), creamMat));
  drop.position.set(Math.cos(a) * 2.005, 1.6 - len * 0.44, Math.sin(a) * 2.005);
  drop.scale.set(1, 1.15, 1);
}

// خامه‌های قله‌ای روی کیک
function meringue(x, z, s, col) {
  const m = add(new THREE.Mesh(new THREE.ConeGeometry(0.16 * s, 0.26 * s, 28), physical(col || 0xfffbf4, { roughness: 0.32, clearcoat: 0.7 })));
  m.position.set(x, 1.78, z);
  return m;
}
meringue(0, 0.72, 1.15);
meringue(0.55, 0.42, 0.9);
meringue(-0.55, 0.42, 0.9);

// ماکارون‌ها
function macaron(x, z, col, rot) {
  const g = new THREE.Group();
  const top = add(new THREE.Mesh(new THREE.SphereGeometry(0.175, 28, 20, 0, Math.PI * 2, 0, Math.PI / 2), physical(col, { roughness: 0.55, clearcoat: 0.25 })), g);
  top.scale.set(1, 0.62, 1);
  const bot = add(new THREE.Mesh(new THREE.SphereGeometry(0.175, 28, 20, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), physical(col, { roughness: 0.55, clearcoat: 0.25 })), g);
  bot.scale.set(1, 0.62, 1);
  const fill = add(new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.155, 0.075, 28), standard(0xfff4e8, { roughness: 0.6 })), g);
  bot.position.y = -0.085;
  top.position.y = 0.085;
  g.position.set(x, 1.84, z);
  g.rotation.y = rot || 0;
  g.rotation.z = 0.06;
  return g;
}
macaron(1.15, 0.55, 0xf7b9d0, 0.4);
macaron(-1.15, 0.55, 0xd9c4f2, -0.4);
macaron(1.35, -0.35, 0xfff0c7, 0.8);
macaron(-1.35, -0.35, 0xcfe2f8, -0.8);
macaron(0.25, -1.05, 0xf9c6d8, 0.2);
macaron(-0.75, -0.85, 0xfff0c7, -0.2);

// پولک‌های رنگی روی کیک
const spCols = [0xff9cc0, 0xb7a0ee, 0xffd166, 0x8fd3ff, 0xfffaf0];
for (let i = 0; i < 42; i++) {
  const a = Math.random() * Math.PI * 2;
  const r = 0.35 + Math.random() * 1.55;
  const m = add(new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.07, 4, 8), standard(spCols[i % 5], { roughness: 0.4 })));
  m.position.set(Math.cos(a) * r, 1.655, Math.sin(a) * r);
  m.rotation.set(Math.PI / 2, 0, Math.random() * 3);
}

/* ====== جعبهٔ کادو ====== */
function makeGift(size, color, ribbonColor) {
  const g = new THREE.Group();
  const boxMat = physical(color, { roughness: 0.62, clearcoat: 0.25, clearcoatRoughness: 0.5 });
  const ribMat = physical(ribbonColor, { roughness: 0.28, metalness: 0.75, clearcoat: 0.5 });
  const body = add(new THREE.Mesh(new THREE.BoxGeometry(size, size * 0.92, size), boxMat), g);
  body.position.y = -size * 0.04;
  const lid = add(new THREE.Mesh(new THREE.BoxGeometry(size * 1.09, size * 0.2, size * 1.09), boxMat), g);
  lid.position.y = size * 0.46;
  const r1 = add(new THREE.Mesh(new THREE.BoxGeometry(size * 0.16, size * 1.16, size * 1.11), ribMat), g);
  r1.position.y = size * 0.03;
  const r2 = add(new THREE.Mesh(new THREE.BoxGeometry(size * 1.11, size * 1.16, size * 0.16), ribMat), g);
  r2.position.y = size * 0.03;
  const bow = new THREE.Group();
  for (const sx of [-1, 1]) {
    const loop = add(new THREE.Mesh(new THREE.TorusGeometry(size * 0.2, size * 0.055, 14, 28), ribMat), bow);
    loop.position.set(sx * size * 0.2, size * 0.62, 0);
    loop.rotation.y = sx * 0.55;
    loop.scale.set(1, 0.72, 1);
  }
  const knot = add(new THREE.Mesh(new THREE.SphereGeometry(size * 0.075, 16, 16), ribMat), bow);
  knot.position.y = size * 0.6;
  g.add(bow);
  return g;
}

/* ====== شمع‌ها روی جعبه‌های کوچک ====== */
function flameTexture() {
  const c = document.createElement("canvas");
  c.width = 128; c.height = 256;
  const g = c.getContext("2d");
  const grad = g.createRadialGradient(64, 170, 4, 64, 150, 120);
  grad.addColorStop(0, "rgba(255,255,235,1)");
  grad.addColorStop(0.18, "rgba(255,240,170,1)");
  grad.addColorStop(0.42, "rgba(255,190,80,0.95)");
  grad.addColorStop(0.7, "rgba(255,130,40,0.45)");
  grad.addColorStop(1, "rgba(255,110,20,0)");
  g.fillStyle = grad;
  g.beginPath();
  g.ellipse(64, 140, 46, 100, 0, 0, Math.PI * 2);
  g.fill();
  const core = g.createRadialGradient(64, 190, 2, 64, 180, 60);
  core.addColorStop(0, "rgba(255,255,255,1)");
  core.addColorStop(0.5, "rgba(255,250,210,0.9)");
  core.addColorStop(1, "rgba(255,220,140,0)");
  g.fillStyle = core;
  g.beginPath();
  g.ellipse(64, 185, 22, 55, 0, 0, Math.PI * 2);
  g.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
const flameTex = flameTexture();

const candles = [];
const candlePos = [[-0.72, 1.72, 0.36], [0.0, 1.72, -0.34], [0.72, 1.72, 0.36]];
const cCols = [[0xffb3cd, 0xf2c14e], [0xb9a4ea, 0xf2c14e], [0xfff1c4, 0xe8a23c]];
candlePos.forEach((p, i) => {
  const g = new THREE.Group();
  const mini = makeGift(0.42, cCols[i][0], cCols[i][1]);
  mini.position.y = 0.21;
  g.add(mini);

  const wax = add(new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.085, 0.46, 32), physical(0xfffbf2, { roughness: 0.4, clearcoat: 0.35 })), g);
  wax.position.y = 0.66;
  const band = add(new THREE.Mesh(new THREE.CylinderGeometry(0.084, 0.087, 0.12, 32), physical(i === 1 ? 0xc7b4f3 : 0xffa9c4, { roughness: 0.5, clearcoat: 0.2 })), g);
  band.position.y = 0.63;
  const wick = add(new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.09, 8), standard(0x5a3d2e, { roughness: 0.9 })), g);
  wick.position.y = 0.93;
  wick.castShadow = false;

  const flame = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameTex, color: 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  flame.center.set(0.5, 0.1);
  flame.scale.set(0.3, 0.52, 1);
  flame.position.set(0, 0.96, 0);
  g.add(flame);

  const glow = new THREE.PointLight(0xffc270, 4.5, 4.2, 2);
  glow.position.set(0, 1.06, 0);
  g.add(glow);

  g.position.set(p[0], p[1], p[2]);
  g.userData = { index: i, out: false, flame, glow, basePos: g.position.clone(), blowing: 0, tilt: 0 };
  world.add(g);
  candles.push(g);
});

/* ====== کادوهای شناور دور کیک ====== */
const gifts = [];
const giftDefs = [
  { p: [2.95, 1.15, 0.5], c: 0xffc6d8 },
  { p: [-2.95, 1.05, 0.4], c: 0xd6c3f3 },
  { p: [2.45, 2.8, -0.9], c: 0xc6dff8 },
  { p: [-2.5, 2.75, -0.85], c: 0xffeec2 },
  { p: [2.05, 2.0, 1.1], c: 0xffd0dd },
  { p: [-2.7, 0.72, 1.5], c: 0xc4e6d6 }
];
giftDefs.forEach((d, i) => {
  const b = makeGift(0.7, d.c, 0xf2c14e);
  b.position.set(d.p[0], d.p[1], d.p[2]);
  b.rotation.set(0.16, i * 1.1, 0.12);
  b.userData = { baseY: d.p[1], phase: i * 1.35, amp: 0.16 + (i % 3) * 0.03 };
  world.add(b);
  gifts.push(b);
});

/* ====== پاکت نامه ====== */
const env = new THREE.Group();
const paper = physical(0xfff6e2, { roughness: 0.7, clearcoat: 0.08 });
const envBody = add(new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.78, 0.035), paper), env);
const flapShape = new THREE.Shape();
flapShape.moveTo(-0.575, 0.39);
flapShape.lineTo(0, -0.12);
flapShape.lineTo(0.575, 0.39);
flapShape.closePath();
const flap = add(new THREE.Mesh(new THREE.ExtrudeGeometry(flapShape, { depth: 0.02, bevelEnabled: false }), physical(0xfdefd0, { roughness: 0.7, clearcoat: 0.05 })), env);
flap.position.z = 0.022;
const seal = add(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.035, 32), physical(0xef9fbb, { roughness: 0.35, clearcoat: 0.8 })), env);
seal.rotation.x = Math.PI / 2;
seal.position.set(0, -0.06, 0.045);
const envLine = add(new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.02, 0.01), standard(0xf0dcb8, { roughness: 0.6 })), env);
envLine.position.set(0, 0.12, 0.02);
const envLine2 = add(new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.02, 0.01), standard(0xf0dcb8, { roughness: 0.6 })), env);
envLine2.position.set(0, 0.05, 0.02);
env.position.set(0, 3.55, -0.1);
env.rotation.set(-0.32, 0.15, -0.1);
world.add(env);

/* ====== کاغذرنگی و ستاره ====== */
const confN = 150;
const confGeo = new THREE.BufferGeometry();
const confPos = new Float32Array(confN * 3);
const confSp = [];
const confArr = new Float32Array(confN);
for (let i = 0; i < confN; i++) {
  confPos[i * 3] = (Math.random() - 0.5) * 11;
  confPos[i * 3 + 1] = 1 + Math.random() * 7;
  confPos[i * 3 + 2] = (Math.random() - 0.5) * 6;
  confSp.push(0.002 + Math.random() * 0.004);
  confArr[i] = Math.random() * 6.28;
}
confGeo.setAttribute("position", new THREE.BufferAttribute(confPos, 3));
const palette = [0xffd166, 0xffb6cf, 0xffffff, 0xb9d8ff, 0xf4b8de];
const confMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.11, 0.07, 0.008), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, side: THREE.DoubleSide }), confN);
confMesh.frustumCulled = false;
const dummy = new THREE.Object3D();
const cTmp = new THREE.Color();
for (let i = 0; i < confN; i++) {
  cTmp.set(palette[i % 5]);
  confMesh.setColorAt(i, cTmp);
}
confMesh.instanceColor.needsUpdate = true;
world.add(confMesh);

function starShape() {
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 === 0 ? 0.13 : 0.056;
    if (i === 0) s.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    else s.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  s.closePath();
  return new THREE.ShapeGeometry(s);
}
const starGeo = starShape();
const paperStars = [];
for (let i = 0; i < 26; i++) {
  const m = new THREE.Mesh(starGeo, new THREE.MeshBasicMaterial({ color: palette[i % 5], side: THREE.DoubleSide, transparent: true, opacity: 0.95 }));
  const a = Math.random() * Math.PI * 2;
  const r = 2.7 + Math.random() * 2.2;
  m.position.set(Math.cos(a) * r, 1.2 + Math.random() * 3.7, Math.sin(a) * r - 0.7);
  m.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
  m.scale.setScalar(0.75 + Math.random() * 0.85);
  m.userData = { phase: i * 0.9, baseY: m.position.y, sp: 0.35 + Math.random() * 0.45 };
  world.add(m);
  paperStars.push(m);
}

/* ====== باد، دود و جرقه ====== */
const smokeTex = (function () {
  const c = document.createElement("canvas");
  c.width = 64; c.height = 64;
  const g = c.getContext("2d");
  const rg = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  rg.addColorStop(0, "rgba(255,255,255,0.85)");
  rg.addColorStop(0.5, "rgba(240,235,245,0.4)");
  rg.addColorStop(1, "rgba(240,235,245,0)");
  g.fillStyle = rg;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
})();
const puffs = [];
function spawnSmoke(pos, color) {
  for (let k = 0; k < 12; k++) {
    const mat = new THREE.SpriteMaterial({ map: smokeTex, color: color || 0xe9e2ee, transparent: true, opacity: 0.55, depthWrite: false });
    const sp = new THREE.Sprite(mat);
    sp.position.copy(pos);
    sp.position.x += (Math.random() - 0.5) * 0.15;
    sp.position.y += 0.15 + Math.random() * 0.1;
    sp.scale.setScalar(0.22 + Math.random() * 0.2);
    sp.userData = { vx: (Math.random() - 0.5) * 0.006, vy: 0.007 + Math.random() * 0.01, life: 1, grow: 0.004 + Math.random() * 0.005 };
    world.add(sp);
    puffs.push(sp);
  }
}

// رشته‌های باد
const windMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.0, depthWrite: false, blending: THREE.AdditiveBlending });
const winds = [];
for (let i = 0; i < 3; i++) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.035), windMat.clone());
  m.visible = false;
  m.userData = { t: 0, from: new THREE.Vector3(), to: new THREE.Vector3(), dur: 0.42, arc: 0.35 + i * 0.12, off: (i - 1) * 0.16 };
  world.add(m);
  winds.push(m);
}
function blowWind(target) {
  winds.forEach((w) => {
    w.visible = true;
    w.userData.t = 0;
    w.userData.from.set(target.x - 4.2, target.y + 0.55 + w.userData.off * 0.4, target.z + 0.2);
    w.userData.to.set(target.x, target.y + 0.98, target.z);
  });
}

/* ====== تعامل ====== */
const ray = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let blown = 0;
let targetRotY = 0, targetRotX = 0;

window.addEventListener("pointermove", (e) => {
  targetRotY = (e.clientX / window.innerWidth - 0.5) * 0.55;
  targetRotX = (e.clientY / window.innerHeight - 0.5) * 0.22;
});

function findCandle(obj) {
  let o = obj;
  while (o && o.userData.index === undefined) o = o.parent;
  return o;
}
canvas.addEventListener("pointerdown", (e) => {
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
  ray.setFromCamera(pointer, camera);
  const hits = ray.intersectObjects(candles, true);
  if (!hits.length) return;
  const g = findCandle(hits[0].object);
  if (!g || g.userData.out || g.userData.blowing > 0) return;
  g.userData.blowing = 0.001;
  blowWind(g.position);
});

function extinguish(g) {
  if (g.userData.out) return;
  g.userData.out = true;
  g.userData.flame.visible = false;
  g.userData.glow.intensity = 0;
  spawnSmoke(new THREE.Vector3(g.position.x, g.position.y + 0.98, g.position.z));
  blown++;
  if (blown >= 3) setTimeout(showLetter, 1600);
}

/* ====== پنل‌ها ====== */
const overlay = document.getElementById("overlay");
const panelIcon = document.getElementById("panelIcon");
const panelTitle = document.getElementById("panelTitle");
const panelText = document.getElementById("panelText");
const panelBtn = document.getElementById("panelBtn");
let panelCb = null;

function showPanel(icon, title, text, cb) {
  panelIcon.textContent = icon;
  panelTitle.textContent = title;
  panelText.textContent = text;
  panelBtn.textContent = "ادامه";
  panelCb = cb || null;
  overlay.classList.remove("hidden");
}
panelBtn.addEventListener("click", () => {
  overlay.classList.add("hidden");
  const cb = panelCb;
  panelCb = null;
  if (cb) cb();
});

let letterShown = false;
function showLetter() {
  if (letterShown) return;
  letterShown = true;
  const intro = document.getElementById("envIntro");
  intro.classList.remove("hidden", "leave");
  const wrap = intro.querySelector(".envWrap");
  requestAnimationFrame(() => {
    requestAnimationFrame(() => intro.classList.add("on"));
  });
  setTimeout(() => wrap.classList.add("open"), 650);
  setTimeout(() => intro.classList.add("leave"), 1850);
  setTimeout(() => {
    intro.classList.add("hidden");
    wrap.classList.remove("open");
    intro.classList.remove("on", "leave");
    showPanel("💌", "نامه‌ای برای " + CONFIG.name, CONFIG.letter, () => openAlbum());
  }, 2150);
}

/* ====== آلبوم ====== */
const albumEl = document.getElementById("album");
const captionEl = document.getElementById("caption");
const dotsEl = document.getElementById("dots");
let albumIdx = 0;
const slides = CONFIG.photos.length ? CONFIG.photos : [{ src: "", caption: "" }];

function renderAlbum() {
  const s = slides[albumIdx];
  const cur = document.getElementById("photo");
  if (s.src && cur.tagName === "IMG" && cur.getAttribute("src") === s.src) {
    // همان عکس
  } else if (s.src) {
    const img = document.createElement("img");
    img.id = "photo";
    img.alt = "خاطره";
    img.src = s.src;
    cur.replaceWith(img);
  }
  captionEl.textContent = s.caption || "";
  dotsEl.innerHTML = "";
  slides.forEach((_, i) => {
    const d = document.createElement("span");
    if (i === albumIdx) d.className = "on";
    dotsEl.appendChild(d);
  });
}
function openAlbum() {
  albumIdx = 0;
  albumEl.classList.remove("hidden");
  renderAlbum();
}
document.getElementById("next").addEventListener("click", () => {
  albumIdx = (albumIdx + 1) % slides.length;
  renderAlbum();
});
document.getElementById("prev").addEventListener("click", () => {
  albumIdx = (albumIdx - 1 + slides.length) % slides.length;
  renderAlbum();
});
document.getElementById("closeAlbum").addEventListener("click", () => {
  albumEl.classList.add("hidden");
});

/* ====== حلقهٔ انیمیشن ====== */
const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const t = clock.elapsedTime;

  world.rotation.y += (targetRotY - world.rotation.y) * 0.04 + dt * 0.05;
  world.rotation.x += (targetRotX - world.rotation.x) * 0.04;
  world.position.y = Math.sin(t * 0.9) * 0.045;

  // شمع‌ها: شعله، باد، خاموش شدن
  candles.forEach((g, i) => {
    const u = g.userData;
    if (!u.out) {
      const f = u.flame;
      if (u.blowing > 0) {
        u.blowing += dt;
        const k = Math.min(u.blowing / 0.42, 1);
        // شعله با باد خم می‌شود و کوچک می‌شود
        f.scale.set(0.3 * (1 - k * 0.85), 0.52 * (1 - k * 0.75), 1);
        f.position.x = Math.sin(u.blowing * 34) * 0.06 * k + k * 0.05;
        u.glow.intensity = 4.5 * (1 - k);
        if (k >= 1) extinguish(g);
      } else {
        const fl = Math.sin(t * 11 + i * 2) * 0.05;
        f.scale.set(0.3 + fl * 0.35, 0.52 + Math.sin(t * 15 + i) * 0.04, 1);
        f.position.x = Math.sin(t * 8 + i) * 0.008;
        u.glow.intensity = 4.3 + Math.sin(t * 14 + i * 2) * 0.8;
      }
    }
  });

  // باد
  winds.forEach((w) => {
    if (!w.visible) return;
    const u = w.userData;
    u.t += dt;
    const k = u.t / u.dur;
    if (k >= 1.15) {
      w.visible = false;
      w.material.opacity = 0;
      return;
    }
    const kk = Math.min(k, 1);
    const e = 1 - Math.pow(1 - kk, 2.2);
    w.position.lerpVectors(u.from, u.to, e);
    w.position.y += Math.sin(kk * Math.PI) * u.arc;
    w.position.z += u.off;
    w.lookAt(camera.position);
    w.rotation.z += 0.35 * (1 - e) + 0.1;
    w.material.opacity = Math.sin(Math.min(k, 1) * Math.PI) * 0.85;
  });

  // دود
  for (let i = puffs.length - 1; i >= 0; i--) {
    const p = puffs[i];
    const u = p.userData;
    p.position.x += u.vx;
    p.position.y += u.vy;
    u.life -= dt * 0.75;
    p.scale.addScalar(u.grow);
    p.material.opacity = Math.max(0, u.life * 0.5);
    if (u.life <= 0) {
      world.remove(p);
      p.material.dispose();
      puffs.splice(i, 1);
    }
  }

  // کادوهای شناور
  gifts.forEach((b) => {
    const u = b.userData;
    b.position.y = u.baseY + Math.sin(t * 1.25 + u.phase) * u.amp;
    b.rotation.y = t * 0.4 + u.phase;
    b.rotation.x = Math.sin(t * 0.75 + u.phase) * 0.16 + 0.12;
    b.rotation.z = Math.sin(t * 0.6 + u.phase) * 0.08;
  });

  // پاکت
  env.position.y = 3.55 + Math.sin(t * 0.95) * 0.17;
  env.rotation.z = -0.1 + Math.sin(t * 0.7) * 0.08;
  env.rotation.y = 0.15 + Math.sin(t * 0.5) * 0.16;

  // ستاره‌ها
  paperStars.forEach((m) => {
    const u = m.userData;
    m.position.y = u.baseY + Math.sin(t * u.sp + u.phase) * 0.17;
    m.rotation.y = t * 0.3 + u.phase;
    m.rotation.z = Math.sin(t * 0.45 + u.phase) * 0.4;
  });

  // کاغذرنگی‌ها
  for (let i = 0; i < confN; i++) {
    confPos[i * 3 + 1] -= confSp[i] * 60 * dt;
    if (confPos[i * 3 + 1] < -0.4) {
      confPos[i * 3 + 1] = 7.5;
      confPos[i * 3] = (Math.random() - 0.5) * 11;
    }
    confPos[i * 3] += Math.sin(t * 1.1 + i) * 0.0025;
    dummy.position.set(confPos[i * 3], confPos[i * 3 + 1], confPos[i * 3 + 2]);
    dummy.rotation.set(t * 1.4 + confArr[i], t * 1.1 + confArr[i], t * 0.8 + i);
    dummy.updateMatrix();
    confMesh.setMatrixAt(i, dummy.matrix);
  }
  confGeo.attributes.position.needsUpdate = true;
  confMesh.instanceMatrix.needsUpdate = true;

  renderer.render(scene, camera);
}
animate();

window.__dbg = { candles, camera, world };
window.addEventListener("resize", fitCamera);
