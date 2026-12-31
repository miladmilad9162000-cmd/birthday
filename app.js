/* ====== متن‌ها و عکس‌ها را از همین‌جا عوض کن ====== */
const CONFIG = {
  name: "مهیا",
  letter: "سلام ناناز بلای من\nامیدوارم همیشه حال دلت خوب باشه \nاولین باری که بهت زنگ زدم هیچ وقت فکرشو نمیکردم بشی بهترین رفیق و دختری که میشناسم\nهمه چیز از ی شب توی خوابگاه شروع شد ی تماس ناشناس از سمت من به تو \nو خوشحالم که قبول کردی شبش با من حرف بزنی و همو بیشتر بشناسیم \nچون اون انتخاب تو مهم بود که بعد قرار بود باهم حرف بزنیم یا مکالممون همونجا به پایان برسه.\nو شب تا صبح تقریبا باهم حرف زدیم این مکالمه تا به امروز ادامه داشت \nتاریخ اولین تماسم به تو 19 آبان ساعت 20:12 دقیقه بود:)\nو الان که این پیغام میخونی 14 دی هست که تولد خانوم خشگله \nو تولدتتت مبارککک خشگل من\nارزو میکنم همیشه خوشحال باشی \nتوی این دوسال مونده میخام موفق ترین ادم دنیا باشی \nهمینجوری به درست ادامه بده تا بتونی به چیزی که میخای برسی\nمن تا ابد کنارتم و اون ادمیم که وقتی به موفقیت بزرگت رسیدی به همه میگم که این خانوم کوچولو بلاخرهههههههههه موفق شده\nبلاخره کلی سختی رو کنار گذاشت و از همشون رد شد\nهیچ وقت از چیزی که میخای دست نکش تو میتونی \nهمیشه خانوادت کنارت باشن \nو ارزو میکنم که تولد بعدی رو باهم بتونیم جشن بگیریم در کنار هم\n\nخیلی دوست دارم و تولدت هم مبارک زندگیم\n\nاز طرف میلی",
  photos: [
    { src: "1.jpg", caption: "از همون بچگی هم قلدر دوست داشتنی بودی خانوم کوچولو" },
    { src: "2.jpg", caption: "تو بچگی گوگولی ترین خشگل ترین دختر کوچولی دنیا بودی" },
    { src: "3.jpg", caption: "یه لبخندی که هیچ وقت از یادم نمیره" },
    { src: "4.jpg", caption: "اولین عکسی بود که ازت دیدم همونجا بود که فهمیدم خشگل ترین دختر دنیایی" },
    { src: "5.jpg", caption: "قشنگ ترین چیزی که توی تو دیدم چشمای براقتو موهایی که مثل امواج دریاست؛ هر بار نگاهشون می‌کنم، دلم می‌خواد توشون غرق شم." }
  ]
};

/* ====== صحنهٔ سه‌بعدی ====== */
const canvas = document.getElementById("scene");
const COARSE = window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 700;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: !COARSE, alpha: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, COARSE ? 1.25 : 2));
renderer.shadowMap.enabled = !COARSE;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.95;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0xf0d2df, 0.022);

const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 120);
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
if (!COARSE) (function buildEnv() {
  const c = document.createElement("canvas");
  c.width = 512; c.height = 256;
  const g = c.getContext("2d");
  const grad = g.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, "#fbe8f0");
  grad.addColorStop(0.45, "#ecc0d6");
  grad.addColorStop(1, "#d9a8c4");
  g.fillStyle = grad;
  g.fillRect(0, 0, 512, 256);
  function blob(x, y, r, col, a) {
    const rg = g.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, col);
    rg.addColorStop(1, "rgba(255,255,255,0)");
    g.globalAlpha = a;
    g.fillStyle = rg;
    g.fillRect(0, 0, 512, 256);
    g.globalAlpha = 1;
  }
  blob(260, 85, 165, "#fffaf2", 0.95);
  blob(90, 120, 130, "#ffd9e6", 0.6);
  blob(430, 125, 130, "#ffe6c2", 0.55);
  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromEquirectangular(tex).texture;
  pmrem.dispose();
})();

/* ====== بافت دانه‌دانه برای طبیعی‌تر شدن خامه و کیک ====== */
function noiseTexture(scale) {
  const s = 128;
  const c = document.createElement("canvas");
  c.width = s; c.height = s;
  const g = c.getContext("2d");
  const img = g.createImageData(s, s);
  for (let i = 0; i < s * s; i++) {
    const v = 128 + (Math.random() - 0.5) * 60;
    img.data[i * 4] = v;
    img.data[i * 4 + 1] = v;
    img.data[i * 4 + 2] = v;
    img.data[i * 4 + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(scale, scale);
  return t;
}
const bumpCream = noiseTexture(6);
const bumpCake = noiseTexture(4);

/* ====== نورها ====== */
scene.add(new THREE.HemisphereLight(0xfff1f7, 0xd79cbb, 0.32));

const key = new THREE.DirectionalLight(0xfff1de, 1.55);
key.position.set(3.5, 8, 5.5);
key.castShadow = !COARSE;
key.shadow.mapSize.set(1024, 1024);
key.shadow.camera.left = -6;
key.shadow.camera.right = 6;
key.shadow.camera.top = 7;
key.shadow.camera.bottom = -3;
key.shadow.camera.near = 1;
key.shadow.camera.far = 25;
key.shadow.bias = -0.0005;
key.shadow.radius = 5;
scene.add(key);

if (!COARSE) {
  const fill = new THREE.DirectionalLight(0xffd0df, 0.34);
  fill.position.set(-5, 4, 3);
  scene.add(fill);
  const rim = new THREE.PointLight(0xff9ecb, 16, 26);
  rim.position.set(-4.5, 4.5, -4);
  scene.add(rim);
}

const world = new THREE.Group();
scene.add(world);

function standard(color, o) {
  return new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.5, metalness: 0.0, envMapIntensity: 0.45 }, o || {}));
}
function physical(color, o) {
  if (COARSE) {
    const p = Object.assign({ color, roughness: 0.46, metalness: 0.0 }, o || {});
    delete p.clearcoat; delete p.clearcoatRoughness; delete p.bumpMap; delete p.bumpScale; delete p.envMapIntensity;
    return new THREE.MeshStandardMaterial(p);
  }
  return new THREE.MeshPhysicalMaterial(Object.assign({ color, roughness: 0.35, metalness: 0.0, clearcoat: 0.6, clearcoatRoughness: 0.25, envMapIntensity: 0.55 }, o || {}));
}
function add(mesh, parent) {
  mesh.castShadow = !COARSE;
  mesh.receiveShadow = !COARSE;
  (parent || world).add(mesh);
  return mesh;
}
const SEG = COARSE ? 32 : 96;

/* ====== سکو ====== */
const stage = add(new THREE.Mesh(new THREE.CylinderGeometry(3.05, 3.32, 0.34, SEG), physical(0xeba3c1, { roughness: 0.55, clearcoat: 0.25, clearcoatRoughness: 0.5 })));
stage.position.y = -0.17;
const stageTop = add(new THREE.Mesh(new THREE.CylinderGeometry(3.06, 3.06, 0.04, SEG), physical(0xf4b6d0, { roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.4 })));
stageTop.position.y = 0.012;
const board = add(new THREE.Mesh(new THREE.CylinderGeometry(2.36, 2.36, 0.1, SEG), physical(0xfffaf8, { roughness: 0.32, clearcoat: 0.5 })));
board.position.y = 0.08;

/* ====== کیک ====== */
const cakeMat = physical(0xf3e2c2, { roughness: 0.55, clearcoat: 0.3, clearcoatRoughness: 0.5, bumpMap: bumpCake, bumpScale: 0.03 });
const creamMat = physical(0xfffaf0, { roughness: 0.34, clearcoat: 0.9, clearcoatRoughness: 0.22, bumpMap: bumpCream, bumpScale: 0.018 });
const blushMat = physical(0xffd3de, { roughness: 0.36, clearcoat: 0.85, clearcoatRoughness: 0.25, bumpMap: bumpCream, bumpScale: 0.018 });

// بدنهٔ کیک با شیار ملایم وسط
const cake = add(new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.02, 1.5, SEG), cakeMat));
cake.position.y = 0.89;
const cakeBand = add(new THREE.Mesh(new THREE.TorusGeometry(2.005, 0.085, 12, SEG), creamMat));
cakeBand.rotation.x = Math.PI / 2;
cakeBand.position.y = 0.9;

// خامهٔ روی کیک
const creamCap = add(new THREE.Mesh(new THREE.CylinderGeometry(2.04, 2.04, 0.26, SEG), creamMat));
creamCap.position.y = 1.51;
const creamLip = add(new THREE.Mesh(new THREE.TorusGeometry(2.02, 0.1, COARSE ? 12 : 24, SEG), creamMat));
creamLip.rotation.x = Math.PI / 2;
creamLip.position.y = 1.63;
const lipBlush = add(new THREE.Mesh(new THREE.TorusGeometry(2.025, 0.035, 10, SEG), blushMat));
lipBlush.rotation.x = Math.PI / 2;
lipBlush.position.y = 1.565;

// حاشیهٔ مرواریدی (خوراکی) دور لبه
const pearlGeo = new THREE.SphereGeometry(0.055, 12, 10);
const pearlMat = physical(0xfff6f0, { roughness: 0.25, clearcoat: 1.0, clearcoatRoughness: 0.15 });
const pearlN = COARSE ? 22 : 40;
const pearlMesh = new THREE.InstancedMesh(pearlGeo, pearlMat, pearlN);
const dummy = new THREE.Object3D();
for (let i = 0; i < pearlN; i++) {
  const a = (i / pearlN) * Math.PI * 2;
  dummy.position.set(Math.cos(a) * 2.02, 1.605, Math.sin(a) * 2.02);
  dummy.rotation.set(0, 0, 0);
  dummy.scale.setScalar(1);
  dummy.updateMatrix();
  pearlMesh.setMatrixAt(i, dummy.matrix);
}
pearlMesh.instanceMatrix.needsUpdate = true;
world.add(pearlMesh);

// حاشیهٔ پایین: گلوله‌های خامه‌ریزی
const shellN = COARSE ? 18 : 28;
for (let i = 0; i < shellN; i++) {
  const a = (i / shellN) * Math.PI * 2;
  const sh = add(new THREE.Mesh(new THREE.SphereGeometry(0.095, 14, 10), creamMat));
  sh.position.set(Math.cos(a) * 2.02, 0.17, Math.sin(a) * 2.02);
  sh.scale.set(1, 0.72, 1);
}

// رزت‌های خامه‌ریزی پیچ‌دار
function rosette(x, z, s, mat) {
  const pts = [];
  const turns = 2.4;
  const RN = COARSE ? 24 : 40;
  for (let i = 0; i <= RN; i++) {
    const t = i / RN;
    const ang = t * Math.PI * 2 * turns;
    const r = 0.11 * s * (1 - 0.86 * t);
    pts.push(new THREE.Vector3(Math.cos(ang) * r, 0.085 * s * (0.15 + 0.85 * t) + 0.02, Math.sin(ang) * r));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  const geo = new THREE.TubeGeometry(curve, RN, 0.034 * s, COARSE ? 5 : 7, false);
  const m = add(new THREE.Mesh(geo, mat));
  const tip = add(new THREE.Mesh(new THREE.SphereGeometry(0.04 * s, 10, 8), mat), m);
  tip.position.set(0, 0.095 * s, 0);
  m.position.set(x, 1.65, z);
  return m;
}
const rCols = [
  [1.55, 0.35, creamMat],
  [1.55, 1.05, blushMat],
  [1.55, 1.75, creamMat],
  [1.55, 2.45, blushMat],
  [1.55, 3.15, creamMat],
  [1.55, 3.85, blushMat],
  [1.55, 4.55, creamMat],
  [1.55, 5.25, blushMat]
];
rCols.forEach(([r, a, mat]) => rosette(Math.cos(a) * r, Math.sin(a) * r, 1, mat));
rosette(0.42, -0.28, 0.8, creamMat);
rosette(-0.5, -0.3, 0.75, blushMat);

// پولک‌های شکری ریز
const spCols = [0xffc2d6, 0xcdbcf5, 0xffe9a8, 0xbfe0fb, 0xfffaf2];
const sprGeo = new THREE.CapsuleGeometry(0.02, 0.055, 3, 6);
const sprMesh = new THREE.InstancedMesh(sprGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4, envMapIntensity: 0.4 }), 40);
const tmpC = new THREE.Color();
for (let i = 0; i < 40; i++) {
  const a = Math.random() * Math.PI * 2;
  const r = 0.42 + Math.random() * 0.85;
  dummy.position.set(Math.cos(a) * r, 1.645, Math.sin(a) * r);
  dummy.rotation.set(Math.PI / 2, 0, Math.random() * 3);
  dummy.scale.setScalar(0.85 + Math.random() * 0.35);
  dummy.updateMatrix();
  sprMesh.setMatrixAt(i, dummy.matrix);
  tmpC.set(spCols[i % 5]);
  sprMesh.setColorAt(i, tmpC);
}
sprMesh.instanceMatrix.needsUpdate = true;
sprMesh.instanceColor.needsUpdate = true;
world.add(sprMesh);

// ماکارون‌های پاستلی
function macaron(x, z, col, rot) {
  const g = new THREE.Group();
  const top = add(new THREE.Mesh(new THREE.SphereGeometry(0.17, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2), physical(col, { roughness: 0.6, clearcoat: 0.2 })), g);
  top.scale.set(1, 0.6, 1);
  const bot = add(new THREE.Mesh(new THREE.SphereGeometry(0.17, 20, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), physical(col, { roughness: 0.6, clearcoat: 0.2 })), g);
  bot.scale.set(1, 0.6, 1);
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.152, 0.152, 0.07, 20), standard(0xfff6ec, { roughness: 0.65 })), g);
  bot.position.y = -0.08;
  top.position.y = 0.08;
  g.position.set(x, 1.9, z);
  g.rotation.y = rot || 0;
  g.rotation.z = 0.05;
  world.add(g);
  return g;
}
macaron(1.12, 0.55, 0xf7bdd2, 0.4);
macaron(-1.12, 0.55, 0xd8c6f2, -0.4);
macaron(1.3, -0.32, 0xfff0c7, 0.8);
macaron(-1.3, -0.32, 0xc9dff8, -0.8);

// توت‌فرنگی
const leafMat = standard(0x4c8a45, { roughness: 0.6 });
function strawberry(x, z, s, rot) {
  const g = new THREE.Group();
  const pts = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    const r = Math.sin(t * Math.PI) * 0.13 * (1 - 0.25 * t) * s;
    pts.push(new THREE.Vector2(Math.max(r, 0.001), (0.16 - t * 0.3) * s));
  }
  const body = add(new THREE.Mesh(new THREE.LatheGeometry(pts, 20), physical(0xd92b46, { roughness: 0.3, clearcoat: 0.85, clearcoatRoughness: 0.2 })), g);
  for (let k = 0; k < 5; k++) {
    const lf = add(new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.09, 6), leafMat), g);
    const a = (k / 5) * Math.PI * 2;
    lf.position.set(Math.cos(a) * 0.06 * s, 0.14 * s, Math.sin(a) * 0.06 * s);
    lf.rotation.z = Math.cos(a) * 1.15;
    lf.rotation.x = -Math.sin(a) * 1.15;
    lf.scale.set(1, 1.1, 0.45);
  }
  g.position.set(x, 1.78, z);
  g.rotation.y = rot || 0;
  world.add(g);
  return g;
}
strawberry(0.3, -0.95, 1, 0.4);
strawberry(-0.55, 0.82, 0.9, 1.3);
strawberry(0.95, -0.5, 0.85, 2.1);

// آلبالو
function cherry(x, z) {
  const g = new THREE.Group();
  const b = add(new THREE.Mesh(new THREE.SphereGeometry(0.125, 18, 14), physical(0x9e1f38, { roughness: 0.2, clearcoat: 1.0, clearcoatRoughness: 0.1 })), g);
  b.scale.set(1, 1.08, 1);
  const st = add(new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.016, 0.24, 8), standard(0x5b7a3a, { roughness: 0.7 })), g);
  st.position.set(0.032, 0.18, 0.02);
  st.rotation.z = -0.35;
  g.position.set(x, 1.79, z);
  world.add(g);
}
cherry(-0.2, 0.2);
cherry(0.62, 0.15);

/* ====== جعبهٔ کادو ====== */
function makeGift(size, color, ribbonColor) {
  const g = new THREE.Group();
  const boxMat = physical(color, { roughness: 0.62, clearcoat: 0.25, clearcoatRoughness: 0.5 });
  const ribMat = physical(ribbonColor, { roughness: 0.34, clearcoat: 0.75, clearcoatRoughness: 0.3 });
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
    const loop = add(new THREE.Mesh(new THREE.TorusGeometry(size * 0.2, size * 0.055, 10, 20), ribMat), bow);
    loop.position.set(sx * size * 0.2, size * 0.62, 0);
    loop.rotation.y = sx * 0.55;
    loop.scale.set(1, 0.72, 1);
  }
  const knot = add(new THREE.Mesh(new THREE.SphereGeometry(size * 0.075, 12, 12), ribMat), bow);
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
const cCols = [[0xffc6d8], [0xd6c6f3], [0xfff1c4]];
const redRib = 0xc8203c;
candlePos.forEach((p, i) => {
  const g = new THREE.Group();
  const mini = makeGift(0.42, cCols[i][0], redRib);
  mini.position.y = 0.21;
  g.add(mini);
  const wax = add(new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.085, 0.46, 24), physical(0xfffbf2, { roughness: 0.4, clearcoat: 0.35 })), g);
  wax.position.y = 0.66;
  const band = add(new THREE.Mesh(new THREE.CylinderGeometry(0.084, 0.087, 0.12, 24), physical(i === 1 ? 0xc7b4f3 : 0xffa9c4, { roughness: 0.5, clearcoat: 0.2 })), g);
  band.position.y = 0.63;
  const wick = add(new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.09, 6), standard(0x5a3d2e, { roughness: 0.9 })), g);
  wick.position.y = 0.93;
  wick.castShadow = false;
  const flame = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameTex, color: 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  flame.center.set(0.5, 0.08);
  flame.scale.set(0.3, 0.52, 1);
  flame.position.set(0, 0.96, 0);
  g.add(flame);
  const glow = COARSE ? { intensity: 0 } : new THREE.PointLight(0xffc270, 4.5, 4.2, 2);
  if (!COARSE) {
    glow.position.set(0, 1.06, 0);
    g.add(glow);
  }
  g.position.set(p[0], p[1], p[2]);
  g.userData = { index: i, out: false, flame, glow, blowing: 0, tilt: 0 };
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
  const b = makeGift(0.7, d.c, redRib);
  b.position.set(d.p[0], d.p[1], d.p[2]);
  b.rotation.set(0.16, i * 1.1, 0.12);
  b.userData = { baseY: d.p[1], phase: i * 1.35, amp: 0.16 + (i % 3) * 0.03 };
  world.add(b);
  gifts.push(b);
});

/* ====== پاکت نامه ====== */
const env = new THREE.Group();
const envBase = { pos: new THREE.Vector3(0, 3.55, -0.1), rot: new THREE.Euler(-0.32, 0.15, -0.1) };
const paper = physical(0xfff6e2, { roughness: 0.7, clearcoat: 0.08 });
const envBack = add(new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.78), physical(0xfdefd0, { roughness: 0.7, clearcoat: 0.05 })), env);
envBack.position.z = -0.02;
const envFront = add(new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.78), paper), env);
envFront.position.z = 0.02;
// درِ پاکت با خط V روی لبهٔ جلو
for (const sx of [-1, 1]) {
  const seam = add(new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.012, 0.006), standard(0xeed8b4, { roughness: 0.65 })), env);
  seam.position.set(sx * 0.27, -0.055, 0.026);
  seam.rotation.z = sx * 0.64;
}
const flapShape = new THREE.Shape();
flapShape.moveTo(-0.575, 0.39);
flapShape.lineTo(0, -0.12);
flapShape.lineTo(0.575, 0.39);
flapShape.closePath();
const flapGeo = new THREE.ExtrudeGeometry(flapShape, { depth: 0.02, bevelEnabled: false });
flapGeo.translate(0, -0.39, 0);
const envFlap = add(new THREE.Mesh(flapGeo, physical(0xfdefd0, { roughness: 0.7, clearcoat: 0.05, side: THREE.DoubleSide })), env);
envFlap.position.set(0, 0.39, 0.045);
const seal = add(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.035, 24), physical(0xef9fbb, { roughness: 0.35, clearcoat: 0.8 })), env);
seal.rotation.x = Math.PI / 2;
seal.position.set(0, -0.06, 0.065);
const envLine = add(new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.02, 0.01), standard(0xf0dcb8, { roughness: 0.6 })), env);
envLine.position.set(0, 0.12, 0.02);
envLine.visible = false;

// کاغذ نامه که از پاکت بیرون می‌آد
const letterPaper = new THREE.Group();
const sheet = add(new THREE.Mesh(new THREE.PlaneGeometry(0.98, 1.26), physical(0xfffdf9, { roughness: 0.75, clearcoat: 0.05, side: THREE.DoubleSide })), letterPaper);
for (let i = 0; i < 5; i++) {
  const ln = add(new THREE.Mesh(new THREE.PlaneGeometry(i === 4 ? 0.4 : 0.62 - (i % 2) * 0.12, 0.028), new THREE.MeshBasicMaterial({ color: 0xf0c9b8 })), letterPaper);
  ln.position.set(0, 0.36 - i * 0.16, 0.004);
  ln.castShadow = false;
}
letterPaper.position.set(0, -0.3, 0.004);
letterPaper.visible = false;
env.add(letterPaper);

env.position.copy(envBase.pos);
env.rotation.copy(envBase.rot);
world.add(env);

/* ====== ستاره‌ها و کاغذرنگی ====== */
const palette = [0xffd166, 0xffb6cf, 0xffffff, 0xb9d8ff, 0xf4b8de];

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
const STAR_N = COARSE ? 14 : 22;
const starMesh = new THREE.InstancedMesh(starShape(), new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, transparent: true, opacity: 0.95 }), STAR_N);
const starPos = [];
for (let i = 0; i < STAR_N; i++) {
  const a = Math.random() * Math.PI * 2;
  const r = 2.7 + Math.random() * 2.2;
  starPos.push({ x: Math.cos(a) * r, y: 1.2 + Math.random() * 3.7, z: Math.sin(a) * r - 0.7, phase: i * 0.9, sp: 0.35 + Math.random() * 0.45, sc: 0.75 + Math.random() * 0.75, r0: Math.random() * 3, r1: Math.random() * 3 });
  tmpC.set(palette[i % 5]);
  starMesh.setColorAt(i, tmpC);
}
starMesh.instanceColor.needsUpdate = true;
starMesh.frustumCulled = false;
world.add(starMesh);

const confN = COARSE ? 70 : 140;
const confPos = [];
const confState = [];
const confMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.11, 0.07, 0.008), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, side: THREE.DoubleSide }), confN);
confMesh.frustumCulled = false;
for (let i = 0; i < confN; i++) {
  confPos.push({ x: (Math.random() - 0.5) * 11, y: 1 + Math.random() * 7, z: (Math.random() - 0.5) * 6 });
  confState.push(0.05 + Math.random() * 0.07);
  tmpC.set(palette[i % 5]);
  confMesh.setColorAt(i, tmpC);
}
confMesh.instanceColor.needsUpdate = true;
world.add(confMesh);

/* ====== دود ====== */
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
function spawnSmoke(pos) {
  const n = COARSE ? 7 : 12;
  for (let k = 0; k < n; k++) {
    const mat = new THREE.SpriteMaterial({ map: smokeTex, color: 0xe9e2ee, transparent: true, opacity: 0.55, depthWrite: false });
    const sp = new THREE.Sprite(mat);
    sp.position.copy(pos);
    sp.position.x += (Math.random() - 0.5) * 0.1;
    sp.position.y += 0.12 + Math.random() * 0.08;
    sp.scale.setScalar(0.2 + Math.random() * 0.18);
    sp.userData = { vx: 0.004 + Math.random() * 0.004, vy: 0.007 + Math.random() * 0.01, life: 1, grow: 0.004 + Math.random() * 0.005 };
    world.add(sp);
    puffs.push(sp);
  }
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
});

function extinguish(g) {
  if (g.userData.out) return;
  g.userData.out = true;
  g.userData.flame.visible = false;
  g.userData.glow.intensity = 0;
  spawnSmoke(new THREE.Vector3(g.position.x, g.position.y + 0.98, g.position.z));
  blown++;
  if (blown >= 3) setTimeout(showLetter, 1500);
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

/* ====== انیمیشن پاکت: می‌آد جلو، باز می‌شه، نامه بیرون می‌آد ====== */
let letterShown = false;
let envAnim = null;
function showLetter() {
  if (letterShown) return;
  letterShown = true;
  const lookPoint = new THREE.Vector3(0, camera.position.y * 0.58 + 0.2, 0);
  const dist = camera.position.distanceTo(lookPoint);
  const a = camera.aspect;
  const frac = a < 0.75 ? 0.6 : 0.3;
  const d = 1.15 / (frac * 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * a);
  const target = camera.position.clone().lerp(lookPoint, Math.min(d / dist, 0.95));
  envAnim = {
    t: 0,
    fromPos: env.position.clone(),
    toPos: target,
    fromRot: env.rotation.clone(),
    paperStart: -0.3
  };
  letterPaper.visible = false;
  envFlap.rotation.x = 0;
}

function easeInOut(k) {
  return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
}

/* ====== آلبوم: همهٔ عکس‌ها پخش روی صفحه ====== */
const albumEl = document.getElementById("album");
const collage = document.getElementById("collage");
const spots = ["c1", "c2", "c3", "c4", "c5"];
function buildAlbum() {
  collage.innerHTML = "";
  CONFIG.photos.forEach((p, i) => {
    const fig = document.createElement("figure");
    fig.className = "polaroid " + (spots[i] || "c1");
    fig.style.animationDelay = (-i * 0.9) + "s";
    fig.style.zIndex = 5 + i;
    const tape = document.createElement("span");
    tape.className = "tape";
    const img = document.createElement("img");
    img.src = p.src;
    img.alt = "خاطره";
    const cap = document.createElement("figcaption");
    cap.textContent = p.caption || "";
    fig.append(tape, img, cap);
    collage.appendChild(fig);
  });
}
function openAlbum() {
  albumEl.classList.remove("hidden");
  if (!collage.children.length) buildAlbum();
}
document.getElementById("closeAlbum").addEventListener("click", () => {
  albumEl.classList.add("hidden");
});

/* ====== حلقهٔ انیمیشن ====== */
const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const t = clock.elapsedTime;

  const anim = envAnim;
  if (anim) {
    world.rotation.y += (0 - world.rotation.y) * 0.08;
    world.rotation.x += (0 - world.rotation.x) * 0.08;
  } else {
    world.rotation.y += (targetRotY - world.rotation.y) * 0.04 + dt * 0.05;
    world.rotation.x += (targetRotX - world.rotation.x) * 0.04;
  }
  world.position.y = Math.sin(t * 0.9) * 0.045;

  // شمع‌ها
  candles.forEach((g, i) => {
    const u = g.userData;
    if (!u.out) {
      const f = u.flame;
      if (u.blowing > 0) {
        u.blowing += dt;
        const k = Math.min(u.blowing / 0.45, 1);
        // شعله خم می‌شه سمت راست ولی سرجا می‌مونه
        f.material.rotation = -1.05 * k + Math.sin(u.blowing * 34) * 0.07 * k;
        f.scale.set(0.3 * (1 - 0.22 * k), 0.52 * (1 - 0.5 * k), 1);
        f.position.x = 0.02 * k;
        u.glow.intensity = 4.5 * (1 - k);
        if (k >= 1) extinguish(g);
      } else {
        const fl = Math.sin(t * 11 + i * 2) * 0.05;
        f.material.rotation = Math.sin(t * 6 + i) * 0.06;
        f.scale.set(0.3 + fl * 0.35, 0.52 + Math.sin(t * 15 + i) * 0.04, 1);
        f.position.x = Math.sin(t * 8 + i) * 0.008;
        u.glow.intensity = 4.3 + Math.sin(t * 14 + i * 2) * 0.8;
      }
    }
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

  // پاکت: شناور یا انیمیشن نامه
  if (anim) {
    anim.t += dt;
    const T = 2.1;
    const p = Math.min(anim.t / T, 1);
    const kMove = easeInOut(Math.min(p / 0.48, 1));
    env.position.lerpVectors(anim.fromPos, anim.toPos, kMove);
    env.rotation.set(
      anim.fromRot.x * (1 - kMove),
      anim.fromRot.y * (1 - kMove),
      anim.fromRot.z * (1 - kMove)
    );
    // باز شدن در پاکت
    const kOpen = easeInOut(Math.min(Math.max((p - 0.42) / 0.28, 0), 1));
    envFlap.rotation.x = -2.2 * kOpen;
    seal.visible = kOpen < 0.04;
    // بیرون آمدن نامه
    if (p > 0.6) {
      letterPaper.visible = true;
      const kOut = easeInOut(Math.min((p - 0.6) / 0.4, 1));
      letterPaper.position.y = anim.paperStart + kOut * 0.96;
      letterPaper.scale.setScalar(1 + kOut * 0.14);
    }
    if (p >= 1) {
      envAnim = null;
      env.position.copy(envBase.pos);
      env.rotation.copy(envBase.rot);
      envFlap.rotation.x = 0;
      seal.visible = true;
      letterPaper.visible = false;
      showPanel("💌", "نامه‌ای برای فرفری کوچولوی خودم", CONFIG.letter, () => openAlbum());
    }
  } else {
    env.position.y = envBase.pos.y + Math.sin(t * 0.95) * 0.17;
    env.rotation.z = envBase.rot.z + Math.sin(t * 0.7) * 0.08;
    env.rotation.y = envBase.rot.y + Math.sin(t * 0.5) * 0.16;
  }

  // ستاره‌ها
  for (let i = 0; i < STAR_N; i++) {
    const s = starPos[i];
    dummy.position.set(s.x, s.y + Math.sin(t * s.sp + s.phase) * 0.17, s.z);
    dummy.rotation.set(s.r0 + t * 0.25, s.r1 + t * 0.3, Math.sin(t * 0.45 + s.phase) * 0.4);
    dummy.scale.setScalar(s.sc);
    dummy.updateMatrix();
    starMesh.setMatrixAt(i, dummy.matrix);
  }
  starMesh.instanceMatrix.needsUpdate = true;

  // کاغذرنگی‌ها
  for (let i = 0; i < confN; i++) {
    const c = confPos[i];
    c.y -= confState[i] * dt;
    if (c.y < -0.4) {
      c.y = 7.5;
      c.x = (Math.random() - 0.5) * 11;
    }
    c.x += Math.sin(t * 1.1 + i) * 0.0025;
    dummy.position.set(c.x, c.y, c.z);
    dummy.rotation.set(t * 1.4 + i, t * 1.1 + i, t * 0.8 + i);
    dummy.scale.setScalar(1);
    dummy.updateMatrix();
    confMesh.setMatrixAt(i, dummy.matrix);
  }
  confMesh.instanceMatrix.needsUpdate = true;

  renderer.render(scene, camera);
}
animate();

window.addEventListener("resize", fitCamera);
