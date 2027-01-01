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
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 3));
renderer.shadowMap.enabled = !COARSE;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0xf0d2df, 0.022);

const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 120);
function fitCamera() {
  const a = window.innerWidth / window.innerHeight;
  const fov = 46;
  const halfW = a < 0.75 ? 2.5 : 4.15;
  const dist = halfW / (Math.tan(THREE.MathUtils.degToRad(fov / 2)) * a);
  camera.fov = fov;
  camera.aspect = a;
  camera.position.set(0, a < 0.75 ? 2.95 : 3.5, dist);
  camera.lookAt(0, a < 0.75 ? 1.42 : 1.9, 0);
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}
fitCamera();

/* ====== محیط برای بازتاب‌ها (فقط دسکتاپ) ====== */
(function buildEnv() {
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
  const s = 256;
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
scene.add(new THREE.HemisphereLight(0xfff1f7, 0xd79cbb, 0.42));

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

const fill = new THREE.DirectionalLight(0xffd0df, COARSE ? 0.4 : 0.34);
fill.position.set(-5, 4, 3);
scene.add(fill);
if (!COARSE) {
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
    const p = Object.assign({ color, roughness: 0.42, metalness: 0.0, envMapIntensity: 0.6 }, o || {});
    delete p.clearcoat; delete p.clearcoatRoughness;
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
const SEG = COARSE ? 96 : 128;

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

const cake = add(new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.02, 1.5, SEG), cakeMat));
cake.position.y = 0.89;
const cakeBand = add(new THREE.Mesh(new THREE.TorusGeometry(2.005, 0.085, 12, SEG), creamMat));
cakeBand.rotation.x = Math.PI / 2;
cakeBand.position.y = 0.9;

const creamCap = add(new THREE.Mesh(new THREE.CylinderGeometry(2.04, 2.04, 0.26, SEG), creamMat));
creamCap.position.y = 1.51;
const creamLip = add(new THREE.Mesh(new THREE.TorusGeometry(2.02, 0.1, COARSE ? 12 : 24, SEG), creamMat));
creamLip.rotation.x = Math.PI / 2;
creamLip.position.y = 1.63;
const lipBlush = add(new THREE.Mesh(new THREE.TorusGeometry(2.025, 0.035, 10, SEG), blushMat));
lipBlush.rotation.x = Math.PI / 2;
lipBlush.position.y = 1.565;

// حاشیهٔ مرواریدی دور لبه
const pearlGeo = new THREE.SphereGeometry(0.055, 12, 10);
const pearlMat = physical(0xfff6f0, { roughness: 0.25, clearcoat: 1.0, clearcoatRoughness: 0.15 });
const pearlN = COARSE ? 30 : 40;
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
const shellN = COARSE ? 24 : 28;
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
// پولک‌های شکری ریز
const spCols = [0xffc2d6, 0xcdbcf5, 0xffe9a8, 0xbfe0fb, 0xfffaf2];
const sprGeo = new THREE.CapsuleGeometry(0.02, 0.055, 3, 6);
const sprN = COARSE ? 30 : 34;
const sprMesh = new THREE.InstancedMesh(sprGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4, envMapIntensity: 0.4 }), sprN);
const tmpC = new THREE.Color();
for (let i = 0; i < sprN; i++) {
  const a = Math.random() * Math.PI * 2;
  const r = 0.2 + Math.random() * 0.65;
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
macaron(0.95, 0.72, 0xf7bdd2, 0.4);
macaron(-0.95, 0.72, 0xd8c6f2, -0.4);
macaron(0.95, -0.72, 0xfff0c7, 0.8);
macaron(-0.95, -0.72, 0xc9dff8, -0.8);

// توت‌فرنگی واقعی با دانه و برگ، نوک رو به بالا
function strawberryTexture() {
  const c = document.createElement("canvas");
  c.width = 512; c.height = 512;
  const g = c.getContext("2d");
  const grad = g.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, "#e02a45");
  grad.addColorStop(0.5, "#cf1b38");
  grad.addColorStop(1, "#a5102a");
  g.fillStyle = grad;
  g.fillRect(0, 0, 512, 512);
  g.scale(2, 2);
  for (let r = 0; r < 16; r++) {
    for (let k = 0; k < 14; k++) {
      const x = (k + (r % 2) * 0.5) * 18 + 4 + Math.random() * 4;
      const y = r * 16 + 8 + Math.random() * 3;
      g.save();
      g.translate(x, y);
      g.rotate((Math.random() - 0.5) * 0.7);
      g.fillStyle = "rgba(120,20,25,0.55)";
      g.beginPath();
      g.ellipse(0.8, 1.1, 1.9, 3.1, 0, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = "#f6d98a";
      g.beginPath();
      g.ellipse(0, 0, 1.7, 2.9, 0, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = "rgba(255,246,210,0.85)";
      g.beginPath();
      g.ellipse(-0.4, -0.7, 0.7, 1.1, 0, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}
const strawTex = strawberryTexture();
const strawMat = COARSE
  ? new THREE.MeshStandardMaterial({ map: strawTex, roughness: 0.32, metalness: 0, envMapIntensity: 0.7 })
  : new THREE.MeshPhysicalMaterial({ map: strawTex, roughness: 0.3, clearcoat: 0.9, clearcoatRoughness: 0.22, envMapIntensity: 0.6 });

function strawberry(x, y, z, s, rot, tipUp) {
  const g = new THREE.Group();
  // نیمرخ توت‌فرنگی: شانه‌های گرد کنار برگ، باریک شدن تا نوک
  const prof = [];
  const N = 24;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const r = Math.sin(Math.pow(t, 0.62) * Math.PI * 0.94) * 0.165 * (1 - 0.12 * t) + 0.012;
    prof.push(new THREE.Vector2(Math.max(r, 0.004), 0.16 - t * 0.4));
  }
  const fruit = add(new THREE.Mesh(new THREE.LatheGeometry(prof, 28), strawMat), g);
  // برگ‌های سبز روی سر توت
  const leafMat2 = physical(0x3f8838, { roughness: 0.55, clearcoat: 0.3 });
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2;
    const lf = add(new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.12, 6), leafMat2), g);
    lf.position.set(Math.cos(a) * 0.075 * s, 0.15 * s, Math.sin(a) * 0.075 * s);
    lf.rotation.z = Math.cos(a) * 1.2;
    lf.rotation.x = -Math.sin(a) * 1.2;
    lf.scale.set(1, 1.15, 0.42);
  }
  const st = add(new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.02, 0.1, 8), physical(0x4a8a3c, { roughness: 0.6 })), g);
  st.position.y = 0.19 * s;
  if (tipUp) g.rotation.z = Math.PI;
  g.scale.setScalar(s);
  g.position.set(x, y, z);
  g.rotation.y = rot || 0;
  world.add(g);
  return g;
}

// حلقهٔ توت‌فرنگی دور تا دور کیک، نوک‌ها رو به بالا
const strawN = COARSE ? 12 : 16;
for (let i = 0; i < strawN; i++) {
  const a = (i / strawN) * Math.PI * 2 + 0.14;
  strawberry(Math.cos(a) * 1.78, 1.8, Math.sin(a) * 1.78, 0.9, a + Math.PI / 2, true);
}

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
cherry(-0.65, -1.02);
cherry(-0.25, -1.12);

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

/* ====== ۱۶ شمع روی خود کیک ====== */
function flameTexture() {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 512;
  const g = c.getContext("2d");
  g.scale(2, 2);
  function drop(w, top, bottom, fill) {
    g.beginPath();
    g.moveTo(64, bottom);
    g.bezierCurveTo(64 - w, bottom - 62, 64 - w * 0.62, top + 58, 64, top);
    g.bezierCurveTo(64 + w * 0.62, top + 58, 64 + w, bottom - 62, 64, bottom);
    g.closePath();
    g.fillStyle = fill;
    g.fill();
  }
  // هالهٔ نرم پشت شعله
  const halo = g.createRadialGradient(64, 170, 4, 64, 170, 76);
  halo.addColorStop(0, "rgba(255,206,110,0.55)");
  halo.addColorStop(0.55, "rgba(255,180,80,0.2)");
  halo.addColorStop(1, "rgba(255,170,70,0)");
  g.fillStyle = halo;
  g.beginPath();
  g.ellipse(64, 170, 60, 86, 0, 0, Math.PI * 2);
  g.fill();
  const outer = g.createLinearGradient(0, 26, 0, 246);
  outer.addColorStop(0, "rgba(255,146,30,0.92)");
  outer.addColorStop(0.34, "rgba(255,190,66,0.98)");
  outer.addColorStop(0.68, "rgba(255,226,132,1)");
  outer.addColorStop(1, "rgba(255,246,206,0.98)");
  drop(43, 26, 244, outer);
  const mid = g.createLinearGradient(0, 104, 0, 240);
  mid.addColorStop(0, "rgba(255,216,104,0.95)");
  mid.addColorStop(0.6, "rgba(255,244,196,1)");
  mid.addColorStop(1, "rgba(255,255,240,1)");
  drop(25, 104, 238, mid);
  const core = g.createRadialGradient(64, 204, 2, 64, 196, 44);
  core.addColorStop(0, "rgba(255,255,255,1)");
  core.addColorStop(0.55, "rgba(255,253,232,0.9)");
  core.addColorStop(1, "rgba(255,244,196,0)");
  g.fillStyle = core;
  g.beginPath();
  g.ellipse(64, 196, 17, 46, 0, 0, Math.PI * 2);
  g.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
const flameTex = flameTexture();

const candles = [];
const waxMat = physical(0xfffbf2, { roughness: 0.4, clearcoat: 0.35 });
const waxPink = physical(0xffd6e4, { roughness: 0.42, clearcoat: 0.35 });
const wickMat = standard(0x5a3d2e, { roughness: 0.9 });

function addCandleFlame(g, wx, wy) {
  const wick = add(new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.09, 6), wickMat), g);
  wick.position.set(wx, wy + 0.04, 0);
  wick.castShadow = false;
  const flame = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameTex, color: 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  flame.center.set(0.5, 0.05);
  flame.scale.set(0.3, 0.56, 1);
  flame.position.set(wx, wy + 0.065, 0);
  g.add(flame);
  let glow = { intensity: 0 };
  if (!COARSE) {
    glow = new THREE.PointLight(0xffc270, 2.4, 3.4, 2);
    glow.position.set(wx, wy + 0.14, 0.2);
    g.add(glow);
  }
  g.userData.flame = flame;
  g.userData.glow = glow;
  g.userData.fw = 0.3;
  g.userData.fh = 0.56;
  g.userData.wick = [wx, wy + 0.08];
}

// شمع عدد ۱
function makeOneCandle() {
  const g = new THREE.Group();
  const sh = new THREE.Shape();
  const P = [[-0.26, 0], [0.26, 0], [0.26, 0.11], [0.12, 0.11], [0.12, 0.86], [-0.06, 0.86], [-0.26, 0.68], [-0.26, 0.53], [-0.06, 0.68], [-0.06, 0.11], [-0.26, 0.11]];
  sh.moveTo(P[0][0], P[0][1]);
  for (let i = 1; i < P.length; i++) sh.lineTo(P[i][0], P[i][1]);
  sh.closePath();
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.19, bevelEnabled: true, bevelThickness: 0.022, bevelSize: 0.022, bevelSegments: 2, curveSegments: 6 });
  geo.translate(0, 0, -0.095);
  add(new THREE.Mesh(geo, waxMat), g);
  g.userData = { out: false, blowing: 0, index: 0 };
  addCandleFlame(g, 0.03, 0.9);
  return g;
}

// شمع عدد ۶: شکل از خود فونت گرفته می‌شود
function traceGlyph(ch, fontPx) {
  const S = 520;
  const cv = document.createElement("canvas");
  cv.width = S; cv.height = S;
  const ctx = cv.getContext("2d");
  ctx.font = "900 " + fontPx + 'px "Arial Rounded MT Bold", "Arial Black", Arial, sans-serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#000";
  ctx.fillText(ch, S / 2, S / 2);
  const data = ctx.getImageData(0, 0, S, S).data;
  const on = (x, y) => x >= 0 && y >= 0 && x < S && y < S && data[(y * S + x) * 4 + 3] > 128;
  const nexts = new Map();
  const key = (x, y) => x + "," + y;
  function edge(ax, ay, bx, by) {
    const k = key(ax, ay);
    if (!nexts.has(k)) nexts.set(k, []);
    nexts.get(k).push([bx, by]);
  }
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      if (!on(x, y)) continue;
      if (!on(x, y - 1)) edge(x, y, x + 1, y);
      if (!on(x + 1, y)) edge(x + 1, y, x + 1, y + 1);
      if (!on(x, y + 1)) edge(x + 1, y + 1, x, y + 1);
      if (!on(x - 1, y)) edge(x, y + 1, x, y);
    }
  }
  const loops = [];
  for (const k of Array.from(nexts.keys())) {
    while (nexts.has(k) && nexts.get(k).length) {
      const [sx, sy] = k.split(",").map(Number);
      const loop = [];
      let cx = sx, cy = sy;
      let guard = 0;
      while (guard++ < 200000) {
        const ck = key(cx, cy);
        const arr = nexts.get(ck);
        if (!arr || !arr.length) break;
        const n = arr.pop();
        loop.push([cx, cy]);
        cx = n[0]; cy = n[1];
        if (cx === sx && cy === sy) break;
      }
      if (loop.length > 8) loops.push(loop);
    }
  }
  // ساده‌سازی رمز-داگلاس-پوکر
  function rdp(pts, eps) {
    if (pts.length < 3) return pts;
    const a = pts[0], b = pts[pts.length - 1];
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const len = Math.hypot(dx, dy) || 1;
    let md = -1, mi = 0;
    for (let i = 1; i < pts.length - 1; i++) {
      const d = Math.abs(dy * pts[i][0] - dx * pts[i][1] + b[0] * a[1] - b[1] * a[0]) / len;
      if (d > md) { md = d; mi = i; }
    }
    if (md <= eps) return [a, b];
    const l = rdp(pts.slice(0, mi + 1), eps);
    const r = rdp(pts.slice(mi), eps);
    return l.slice(0, -1).concat(r);
  }
  function rdpClosed(l, eps) {
    let j = 0, best = -1;
    for (let i = 1; i < l.length; i++) {
      const d = Math.hypot(l[i][0] - l[0][0], l[i][1] - l[0][1]);
      if (d > best) { best = d; j = i; }
    }
    const a = rdp(l.slice(0, j + 1), eps);
    const c = rdp(l.slice(j).concat([l[0]]), eps);
    return a.slice(0, -1).concat(c.slice(0, -1));
  }
  function area(l) {
    let s = 0;
    for (let i = 0; i < l.length; i++) {
      const p = l[i], q = l[(i + 1) % l.length];
      s += p[0] * q[1] - q[0] * p[1];
    }
    return Math.abs(s) / 2;
  }
  let simp = loops.map((l) => rdpClosed(l, 1.1));
  // مرتب‌سازی: بزرگ‌ترین مساحت بیرونی، بقیه سوراخ
  simp.sort((p, q) => area(q) - area(p));
  let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
  simp.forEach((l) => l.forEach(([x, y]) => { if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y; }));
  const scale = 0.88 / (maxY - minY);
  const midX = (minX + maxX) / 2;
  const toShape = ([x, y]) => [(x - midX) * scale, (maxY - y) * scale];
  const outer = simp[0].map(toShape);
  const shape = new THREE.Shape(outer.map(([x, y]) => new THREE.Vector2(x, y)));
  for (let i = 1; i < simp.length; i++) {
    const pts = simp[i].map(toShape);
    const p = new THREE.Path(pts.map(([x, y]) => new THREE.Vector2(x, y)));
    shape.holes.push(p);
  }
  return { shape, top: 0.88 };
}

function makeSixCandle() {
  const g = new THREE.Group();
  const tr = traceGlyph("6", 440);
  const geo = new THREE.ExtrudeGeometry(tr.shape, { depth: 0.19, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2 });
  geo.translate(0, 0, -0.095);
  geo.computeBoundingBox();
  const bb = geo.boundingBox;
  add(new THREE.Mesh(geo, waxMat), g);
  g.userData = { out: false, blowing: 0, index: 1 };
  addCandleFlame(g, (bb.min.x + bb.max.x) / 2, bb.max.y + 0.01);
  return g;
}

const cOne = makeOneCandle();
cOne.position.set(-0.46, 1.65, 0.05);
cOne.scale.setScalar(1.0);
world.add(cOne);
candles.push(cOne);

const cSix = makeSixCandle();
cSix.position.set(0.4, 1.65, 0.05);
cSix.scale.setScalar(1.0);
world.add(cSix);
candles.push(cSix);

/* ====== کادوهای شناور دور کیک ====== */
const gifts = [];
const giftDefs = COARSE ? [
  { p: [1.62, 3.12, -0.5], c: 0xc6dff8 },
  { p: [-1.62, 3.12, -0.5], c: 0xffeec2 },
  { p: [2.0, 2.32, -0.55], c: 0xd6c3f3 },
  { p: [-2.0, 2.32, -0.55], c: 0xffc6d8 }
] : [
  { p: [1.88, 2.58, 0.35], c: 0xc6dff8 },
  { p: [-1.88, 2.58, 0.35], c: 0xffeec2 },
  { p: [1.9, 1.32, 0.85], c: 0xd6c3f3 },
  { p: [-1.9, 1.32, 0.85], c: 0xffc6d8 }
];
const redRib = 0xc8203c;
giftDefs.forEach((d, i) => {
  const b = makeGift(0.7, d.c, redRib);
  b.position.set(d.p[0], d.p[1], d.p[2]);
  b.rotation.set(0.16, i * 1.1, 0.12);
  b.userData = { baseY: d.p[1], phase: i * 1.35, amp: 0.16 + (i % 3) * 0.03 };
  world.add(b);
  gifts.push(b);
});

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
const STAR_N = COARSE ? 18 : 22;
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

const confN = COARSE ? 90 : 140;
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
  const n = COARSE ? 2 : 3;
  for (let k = 0; k < n; k++) {
    const mat = new THREE.SpriteMaterial({ map: smokeTex, color: 0xe9e2ee, transparent: true, opacity: 0.5, depthWrite: false });
    const sp = new THREE.Sprite(mat);
    sp.position.copy(pos);
    sp.position.x += (Math.random() - 0.5) * 0.08;
    sp.position.y += 0.08 + Math.random() * 0.06;
    sp.scale.setScalar(0.16 + Math.random() * 0.14);
    sp.userData = { vx: 0.003 + Math.random() * 0.003, vy: 0.008 + Math.random() * 0.008, life: 1, grow: 0.004 + Math.random() * 0.004 };
    world.add(sp);
    puffs.push(sp);
  }
}

/* ====== تعامل ====== */
const ray = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let blewAll = false;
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
  if (blewAll) return;
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
  ray.setFromCamera(pointer, camera);
  const hits = ray.intersectObjects(candles, true);
  if (!hits.length) return;
  const g = findCandle(hits[0].object);
  if (!g) return;
  blewAll = true;
  // همهٔ شمع‌ها با هم فوت می‌شن
  candles.forEach((c) => {
    if (!c.userData.out && c.userData.blowing === 0) c.userData.blowing = 0.001;
  });
});

function extinguish(g) {
  if (g.userData.out) return;
  g.userData.out = true;
  g.userData.flame.visible = false;
  g.userData.glow.intensity = 0;
  const wk = g.userData.wick || [0, 0.9];
  spawnSmoke(new THREE.Vector3(g.position.x + wk[0] * 0.95, g.position.y + wk[1] * 0.95, g.position.z + 0.1));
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

/* ====== پاکت از آسمون می‌آد، باز می‌شه، نامه بیرون می‌آد ====== */
let letterShown = false;
function showLetter() {
  if (letterShown) return;
  letterShown = true;
  const intro = document.getElementById("envIntro");
  const wrap = intro.querySelector(".envWrap");
  intro.classList.remove("hidden", "leave");
  wrap.classList.remove("open");
  requestAnimationFrame(() => {
    requestAnimationFrame(() => intro.classList.add("on"));
  });
  setTimeout(() => wrap.classList.add("open"), 650);
  setTimeout(() => intro.classList.add("leave"), 1900);
  setTimeout(() => {
    intro.classList.add("hidden");
    wrap.classList.remove("open");
    intro.classList.remove("on", "leave");
    showPanel("💌", "نامه‌ای برای فرفری کوچولوی خودم", CONFIG.letter, () => openAlbum());
  }, 2250);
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

  world.rotation.y += (targetRotY - world.rotation.y) * 0.04 + dt * 0.05;
  world.rotation.x += (targetRotX - world.rotation.x) * 0.04;
  world.position.y = Math.sin(t * 0.9) * 0.045;

  // شمع‌ها
  candles.forEach((g, i) => {
    const u = g.userData;
    if (u.out) return;
    const f = u.flame;
    if (u.blowing > 0) {
      u.blowing += dt;
      const k = Math.min(u.blowing / 0.45, 1);
      f.material.rotation = -1.05 * k + Math.sin(u.blowing * 34) * 0.07 * k;
      f.scale.set(u.fw * (1 - 0.22 * k), u.fh * (1 - 0.5 * k), 1);
      f.position.x = 0.02 * k;
      u.glow.intensity = 1.8 * (1 - k);
      if (k >= 1) {
        extinguish(g);
        if (candles.every((c) => c.userData.out)) setTimeout(showLetter, 1400);
      }
    } else {
      const fl = Math.sin(t * 11 + i * 2) * 0.05;
      f.material.rotation = 0;
      f.scale.set(u.fw + fl * 0.28, u.fh + Math.sin(t * 15 + i) * 0.03, 1);
      f.position.x = Math.sin(t * 8 + i) * 0.006;
      u.glow.intensity = 1.7 + Math.sin(t * 14 + i * 2) * 0.35;
    }
  });

  // دود
  for (let i = puffs.length - 1; i >= 0; i--) {
    const p = puffs[i];
    const u = p.userData;
    p.position.x += u.vx;
    p.position.y += u.vy;
    u.life -= dt * 0.9;
    p.scale.addScalar(u.grow);
    p.material.opacity = Math.max(0, u.life * 0.45);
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
