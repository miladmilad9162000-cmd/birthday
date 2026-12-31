/* ====== متن‌ها و عکس‌ها را از همین‌جا عوض کن ====== */
const CONFIG = {
  name: "مهیا",
  gifts: [
    { title: "شمع اول", text: "یه آرزو برای تو: سالی پر از خنده، آرامش و اتفاق‌های قشنگ. تولدت مبارک!" },
    { title: "شمع دوم", text: "هر روزی که گذشت یه خاطره‌ست، و سال جدید یه صفحهٔ سفید که خودت می‌نویسیش." },
    { title: "شمع سوم", text: "این سال، سال توئه. هر چی دوست داری برات اتفاق بیفته." }
  ],
  letter: "سلام ناناز بلای من\nامیدوارم همیشه حال دلت خوب باشه \nاولین باری که بهت زنگ زدم هیچ وقت فکرشو نمیکردم بشی بهترین رفیق و دختری که میشناسم\nهمه چیز از ی شب توی خوابگاه شروع شد ی تماس ناشناس از سمت من به تو \nو خوشحالم که قبول کردی شبش با من حرف بزنی و همو بیشتر بشناسیم \nچون اون انتخاب تو مهم بود که بعد قرار بود باهم حرف بزنیم یا مکالممون همونجا به پایان برسه.\nو شب تا صبح تقریبا باهم حرف زدیم این مکالمه تا به امروز ادامه داشت \nتاریخ اولین تماسم به تو 19 آبان ساعت 20:12 دقیقه بود:)\nو الان که این پیغام میخونی 14 دی هست که تولد خانوم خشگله \nو تولدتتت مبارککک خشگل من\nارزو میکنم همیشه خوشحال باشی \nتوی این دوسال مونده میخام موفق ترین ادم دنیا باشی \nهمینجوری به درست ادامه بده تا بتونی به چیزی که میخای برسی\nمن تا ابد کنارتم و اون ادمیم که وقتی به موفقیت بزرگت رسیدی به همه میگم که این خانوم کوچولو بلاخرهههههههههه موفق شده\nبلاخره کلی سختی رو کنار گذاشت و از همشون رد شد\nهیچ وقت از چیزی که میخای دست نکش تو میتونی \nهمیشه خانوادت کنارت باشن \nو ارزو میکنم که تولد بعدی رو باهم بتونیم جشن بگیریم در کنار هم\n\nخیلی دوست دارم و تولدت هم مبارک زندگیم\n\nاز طرف میلی",
  photos: [
    { src: "1.jpg", caption: "از همون بچگی هم قلدر دوست داشتنی بودی خانوم کوچولو" },
    { src: "2.jpg", caption: "تو بچگی گوگولی ترین خشگل ترین دختر کوچولی دنیا بودی" },
    { src: "3.jpg", caption: "اولین عکسی بود که ازت دیدم همونجا بود که فهمیدم خشگل ترین دختر دنیایی" },
    { src: "4.jpg", caption: "یه لبخندی که هیچ وقت از یادم نمیره" },
    { src: "5.jpg", caption: "قشنگ ترین چیزی که توی تو دیدم چشمای براقتو موهایی که مثل امواج دریاست؛ هر بار نگاهشون می‌کنم، دلم می‌خواد توشون غرق شم." }
  ]
};

/* ====== صحنهٔ سه‌بعدی ====== */
const canvas = document.getElementById("scene");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0xf0d0de, 0.018);
const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
function fitCamera() {
  const a = window.innerWidth / window.innerHeight;
  let fov = 42, dist = 9.2;
  if (a < 0.9) {
    fov = a < 0.55 ? 58 : 50;
    const need = 3.05 / (Math.tan(THREE.MathUtils.degToRad(fov / 2)) * a);
    dist = Math.max(9.2, need);
  } else {
    const need = 3.9 / (Math.tan(THREE.MathUtils.degToRad(fov / 2)) * a);
    dist = Math.max(9.2, need);
  }
  camera.fov = fov;
  camera.aspect = a;
  camera.position.set(0, 2.6, dist);
  camera.lookAt(0, 0.7, 0);
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}
fitCamera();

scene.add(new THREE.AmbientLight(0xfff2f6, 1.0));
const key = new THREE.DirectionalLight(0xfff6ea, 2.1);
key.position.set(3, 8, 6);
scene.add(key);
const rim = new THREE.PointLight(0xffc2dc, 40, 30);
rim.position.set(-5, 4, -4);
scene.add(rim);
const fill = new THREE.PointLight(0xffe2c2, 25, 30);
fill.position.set(5, 3, 5);
scene.add(fill);

const world = new THREE.Group();
scene.add(world);

function M(color, opts) {
  return new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55, metalness: 0.05 }, opts || {}));
}

// سکوی صورتی و زیرکیک سفید
const stage = new THREE.Mesh(
  new THREE.CylinderGeometry(3.05, 3.3, 0.32, 64),
  M(0xf3a9c6, { roughness: 0.6 })
);
stage.position.y = -0.16;
world.add(stage);

const board = new THREE.Mesh(
  new THREE.CylinderGeometry(2.35, 2.35, 0.1, 64),
  M(0xfff4f7, { roughness: 0.5 })
);
board.position.y = 0.05;
world.add(board);

// کیک خامه‌ای
const cake = new THREE.Mesh(
  new THREE.CylinderGeometry(2.0, 2.0, 1.6, 72),
  M(0xfff0d2, { roughness: 0.42, metalness: 0.02 })
);
cake.position.y = 0.9;
world.add(cake);

// خامهٔ روی کیک و چکه‌ها
const creamTop = new THREE.Mesh(
  new THREE.TorusGeometry(1.9, 0.17, 22, 72),
  M(0xfff8e6, { roughness: 0.3 })
);
creamTop.rotation.x = Math.PI / 2;
creamTop.position.y = 1.66;
world.add(creamTop);

const creamDisc = new THREE.Mesh(
  new THREE.CylinderGeometry(1.95, 1.95, 0.16, 72),
  M(0xfff8e6, { roughness: 0.3 })
);
creamDisc.position.y = 1.66;
world.add(creamDisc);

for (let i = 0; i < 9; i++) {
  const a = (i / 9) * Math.PI * 2 + 0.3;
  const len = 0.85 + ((i * 37) % 10) * 0.035;
  const drip = new THREE.Mesh(
    new THREE.SphereGeometry(0.17, 18, 18),
    M(0xfff8e6, { roughness: 0.3 })
  );
  drip.scale.set(1, len * 1.9, 1);
  drip.position.set(Math.cos(a) * 1.93, 1.6 - len * 0.16, Math.sin(a) * 1.93);
  world.add(drip);
}

// ماکارون و خامه‌های کوچک روی کیک
const macронCols = [0xffc6d9, 0xd9c4f2, 0xfff3cf, 0xffe1ea, 0xcfe4f7];
for (let i = 0; i < 9; i++) {
  const a = (i / 9) * Math.PI * 2 + 0.9;
  const r = 1.25 + (i % 2) * 0.42;
  const m = new THREE.Mesh(new THREE.SphereGeometry(0.17, 18, 18), M(macронCols[i % 5], { roughness: 0.5 }));
  m.scale.set(1, 0.78, 1);
  m.position.set(Math.cos(a) * r, 1.78, Math.sin(a) * r);
  world.add(m);
}
for (let i = 0; i < 7; i++) {
  const a = (i / 7) * Math.PI * 2 + 0.2;
  const m = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.2, 16), M(0xfffaf0, { roughness: 0.35 }));
  m.position.set(Math.cos(a) * 0.95, 1.85, Math.sin(a) * 0.95);
  world.add(m);
}
// پولک‌های رنگی روی کیک
const sprinkleCols = [0xff9cc0, 0xb7a0ee, 0xffd166, 0x8fd3ff, 0xfff6ea];
for (let i = 0; i < 26; i++) {
  const a = Math.random() * Math.PI * 2;
  const r = 0.45 + Math.random() * 1.3;
  const s = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.03, 0.03), M(sprinkleCols[i % 5], { roughness: 0.4 }));
  s.position.set(Math.cos(a) * r, 1.76, Math.sin(a) * r);
  s.rotation.y = Math.random() * 3;
  world.add(s);
}

// جعبهٔ هدیه با روبان و پاپیون
function makeGift(size, color, ribbonColor) {
  const g = new THREE.Group();
  const box = new THREE.Mesh(new THREE.BoxGeometry(size, size, size), M(color, { roughness: 0.5 }));
  g.add(box);
  const rw = size * 0.16, rt = size * 0.02;
  const r1 = new THREE.Mesh(new THREE.BoxGeometry(rw, size * 1.02, size * 1.02), M(ribbonColor, { roughness: 0.35, metalness: 0.25 }));
  const r2 = new THREE.Mesh(new THREE.BoxGeometry(size * 1.02, size * 1.02, rw), M(ribbonColor, { roughness: 0.35, metalness: 0.25 }));
  g.add(r1, r2);
  const lid = new THREE.Mesh(new THREE.BoxGeometry(size * 1.08, size * 0.16, size * 1.08), M(color, { roughness: 0.5 }));
  lid.position.y = size * 0.5;
  g.add(lid);
  const lidR1 = new THREE.Mesh(new THREE.BoxGeometry(rw, size * 0.18, size * 1.1), M(ribbonColor, { roughness: 0.35, metalness: 0.25 }));
  lidR1.position.y = size * 0.5;
  const lidR2 = new THREE.Mesh(new THREE.BoxGeometry(size * 1.1, size * 0.18, rw), M(ribbonColor, { roughness: 0.35, metalness: 0.25 }));
  lidR2.position.y = size * 0.5;
  g.add(lidR1, lidR2);
  const bow = new THREE.Group();
  for (const sx of [-1, 1]) {
    const loop = new THREE.Mesh(new THREE.TorusGeometry(size * 0.19, size * 0.055, 12, 24), M(ribbonColor, { roughness: 0.3, metalness: 0.3 }));
    loop.position.set(sx * size * 0.17, size * 0.63, 0);
    loop.rotation.y = sx * 0.5;
    loop.scale.set(1, 0.7, 1);
    bow.add(loop);
  }
  const knot = new THREE.Mesh(new THREE.SphereGeometry(size * 0.075, 12, 12), M(ribbonColor, { roughness: 0.3, metalness: 0.3 }));
  knot.position.y = size * 0.62;
  bow.add(knot);
  g.add(bow);
  g.userData = { size, rt };
  return g;
}

// شمع‌ها، هر کدام روی یک جعبهٔ کوچک
const candles = [];
const candlePos = [[-0.72, 1.75, 0.34], [0.02, 1.75, -0.28], [0.72, 1.75, 0.34]];
const cGiftCols = [[0xffb3cd, 0xf2c14e], [0xb9a4ea, 0xf2c14e], [0xfff1c4, 0xe8a23c]];
candlePos.forEach((p, i) => {
  const g = new THREE.Group();
  const mini = makeGift(0.4, cGiftCols[i][0], cGiftCols[i][1]);
  mini.position.y = 0.2;
  g.add(mini);

  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.08, 0.42, 20),
    M(0xfffaf2, { roughness: 0.4 })
  );
  body.position.y = 0.62;
  g.add(body);

  const stripe = new THREE.Mesh(
    new THREE.CylinderGeometry(0.081, 0.083, 0.1, 20),
    M(i === 1 ? 0xc7b4f3 : 0xffa9c4, { roughness: 0.4 })
  );
  stripe.position.y = 0.62;
  g.add(stripe);

  const wick = new THREE.Mesh(
    new THREE.CylinderGeometry(0.014, 0.014, 0.08, 8),
    M(0x6b4b3a, { roughness: 0.8 })
  );
  wick.position.y = 0.87;
  g.add(wick);

  const flame = new THREE.Mesh(
    new THREE.SphereGeometry(0.07, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0xffc95e })
  );
  flame.scale.set(1, 2.0, 1);
  flame.position.y = 0.97;
  g.add(flame);

  const glow = new THREE.PointLight(0xffc070, 5, 4.5);
  glow.position.y = 1.0;
  g.add(glow);

  g.position.set(p[0], p[1], p[2]);
  g.userData = { index: i, out: false, flame, glow };
  world.add(g);
  candles.push(g);
});

// جعبه‌های هدیهٔ شناور دور کیک
const gifts = [];
const giftPalette = [
  [0xffc6d8, 0xf5c76b],
  [0xd6c3f3, 0xf5c76b],
  [0xc6dff8, 0xf3c25f],
  [0xffeec2, 0xe7a94a],
  [0xffd0dd, 0xf2c14e],
  [0xc4e6d6, 0xf2c14e]
];
const giftPos = [[3.0, 1.15, 0.45], [-3.0, 1.05, 0.35], [2.5, 2.85, -0.9], [-2.55, 2.8, -0.85], [1.45, 2.55, 1.25], [-2.7, 0.72, 1.55]];
giftPos.forEach((p, i) => {
  const b = makeGift(0.72, giftPalette[i][0], giftPalette[i][1]);
  b.position.set(p[0], p[1], p[2]);
  b.rotation.set(0.15, i * 1.2, 0.12);
  b.userData.baseY = p[1];
  b.userData.phase = i * 1.4;
  world.add(b);
  gifts.push(b);
});

// پاکت نامهٔ شناور بالای کیک
const env = new THREE.Group();
const envBody = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.76, 0.035), M(0xfff7e4, { roughness: 0.4 }));
env.add(envBody);
const flapShape = new THREE.Shape();
flapShape.moveTo(-0.55, 0.38);
flapShape.lineTo(0, -0.12);
flapShape.lineTo(0.55, 0.38);
flapShape.lineTo(0.55, 0.4);
flapShape.lineTo(-0.55, 0.4);
flapShape.closePath();
const flap = new THREE.Mesh(new THREE.ExtrudeGeometry(flapShape, { depth: 0.03, bevelEnabled: false }), M(0xfbefd2, { roughness: 0.45 }));
flap.position.z = 0.03;
env.add(flap);
const seal = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.04, 24), M(0xf2a3bd, { roughness: 0.35 }));
seal.rotation.x = Math.PI / 2;
seal.position.set(0, -0.08, 0.06);
env.add(seal);
env.position.set(1.55, 3.3, -0.1);
env.rotation.set(-0.35, 0.15, -0.12);
world.add(env);

// ستاره‌های پس‌زمینه
const starGeo = new THREE.BufferGeometry();
const starN = 420;
const starArr = new Float32Array(starN * 3);
for (let i = 0; i < starN; i++) {
  const r = 14 + Math.random() * 14;
  const a = Math.random() * Math.PI * 2;
  const y = (Math.random() - 0.3) * 20;
  starArr[i * 3] = Math.cos(a) * r;
  starArr[i * 3 + 1] = y;
  starArr[i * 3 + 2] = Math.sin(a) * r;
}
starGeo.setAttribute("position", new THREE.BufferAttribute(starArr, 3));
const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.14, transparent: true, opacity: 0.75 }));
scene.add(stars);

// ستاره‌های کاغذی رنگی شناور
function starShape() {
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 === 0 ? 0.12 : 0.052;
    if (i === 0) s.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    else s.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  s.closePath();
  return new THREE.ShapeGeometry(s);
}
const paperStars = [];
const starCols = [0xffe08a, 0xffb6cf, 0xffffff, 0xb9d8ff, 0xf7c8e0];
for (let i = 0; i < 30; i++) {
  const m = new THREE.Mesh(starShape(), new THREE.MeshBasicMaterial({ color: starCols[i % 5], side: THREE.DoubleSide, transparent: true, opacity: 0.95 }));
  const a = Math.random() * Math.PI * 2;
  const r = 2.6 + Math.random() * 2.3;
  m.position.set(Math.cos(a) * r, 1.2 + Math.random() * 3.6, Math.sin(a) * r - 0.8);
  m.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
  m.scale.setScalar(0.7 + Math.random() * 0.8);
  m.userData = { phase: i * 0.9, baseY: m.position.y, sp: 0.4 + Math.random() * 0.5 };
  world.add(m);
  paperStars.push(m);
}

// کاغذرنگی‌های رنگی
const confGeo = new THREE.BufferGeometry();
const confN = 180;
const confArr = new Float32Array(confN * 3);
const confVel = [];
const confCol = new Float32Array(confN * 3);
const cPalette = [[1, 0.62, 0.78], [0.98, 0.85, 0.45], [0.72, 0.62, 0.94], [0.65, 0.82, 1], [1, 1, 1]];
for (let i = 0; i < confN; i++) {
  confArr[i * 3] = (Math.random() - 0.5) * 11;
  confArr[i * 3 + 1] = 1 + Math.random() * 7;
  confArr[i * 3 + 2] = (Math.random() - 0.5) * 6;
  confVel.push([Math.random() * 0.006 + 0.003, (Math.random() - 0.5) * 0.004]);
  const c = cPalette[i % 5];
  confCol[i * 3] = c[0]; confCol[i * 3 + 1] = c[1]; confCol[i * 3 + 2] = c[2];
}
confGeo.setAttribute("position", new THREE.BufferAttribute(confArr, 3));
confGeo.setAttribute("color", new THREE.BufferAttribute(confCol, 3));
const confetti = new THREE.Points(confGeo, new THREE.PointsMaterial({ size: 0.13, vertexColors: true, transparent: true, opacity: 0.95 }));
world.add(confetti);

/* ====== تعامل ====== */
let mouseX = 0, mouseY = 0;
let targetRotY = 0, targetRotX = 0;
window.addEventListener("pointermove", (e) => {
  mouseX = (e.clientX / window.innerWidth) * 2 - 1;
  mouseY = (e.clientY / window.innerHeight) * 2 - 1;
  targetRotY = mouseX * 0.28;
  targetRotX = mouseY * 0.12;
});

const ray = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let blown = 0;

function pick(clientX, clientY) {
  pointer.x = (clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(clientY / window.innerHeight) * 2 + 1;
  ray.setFromCamera(pointer, camera);
  const hits = ray.intersectObjects(candles, true);
  if (!hits.length) return;
  let g = hits[0].object;
  while (g && !g.userData.index && g.userData.index !== 0) g = g.parent;
  if (!g || g.userData.out) return;
  blowOut(g);
}

function blowOut(g) {
  g.userData.out = true;
  g.userData.flame.visible = false;
  g.userData.glow.intensity = 0;
  // دود کوچک
  const smoke = new THREE.Mesh(
    new THREE.SphereGeometry(0.05, 10, 10),
    new THREE.MeshBasicMaterial({ color: 0xcccccc, transparent: true, opacity: 0.5 })
  );
  smoke.position.copy(g.position);
  smoke.position.y += 1.05;
  world.add(smoke);
  const t0 = performance.now();
  (function rise() {
    const t = (performance.now() - t0) / 1000;
    if (t > 1.4) { world.remove(smoke); return; }
    smoke.position.y += 0.008;
    smoke.scale.setScalar(1 + t * 1.5);
    smoke.material.opacity = 0.5 * (1 - t / 1.4);
    requestAnimationFrame(rise);
  })();

  blown++;
  const gift = CONFIG.gifts[g.userData.index];
  showPanel("🎁", gift.title, gift.text, () => {
    if (blown >= 3) {
      setTimeout(showLetter, 350);
    }
  });
}

window.addEventListener("pointerdown", (e) => {
  if (e.target !== canvas) return;
  pick(e.clientX, e.clientY);
});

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

function showLetter() {
  showPanel("💌", "نامه‌ای برای " + CONFIG.name, CONFIG.letter, () => openAlbum());
}

/* ====== آلبوم ====== */
const albumEl = document.getElementById("album");
const photoEl = document.getElementById("photo");
const captionEl = document.getElementById("caption");
const dotsEl = document.getElementById("dots");
let albumIdx = 0;
let slides = CONFIG.photos.length ? CONFIG.photos : [
  { src: "", caption: "عکس اول" },
  { src: "", caption: "عکس دوم" },
  { src: "", caption: "عکس سوم" }
];

function renderAlbum() {
  const s = slides[albumIdx];
  const cur = document.getElementById("photo");
  if (s.src) {
    const img = document.createElement("img");
    img.id = "photo";
    img.alt = "خاطره";
    img.src = s.src;
    cur.replaceWith(img);
  } else {
    const tmp = document.createElement("div");
    tmp.className = "ph";
    tmp.textContent = "📷";
    tmp.id = "photo";
    cur.replaceWith(tmp);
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
  const t = clock.getElapsedTime();

  world.rotation.y += (targetRotY - world.rotation.y) * 0.045;
  world.rotation.x += (targetRotX - world.rotation.x) * 0.045;

  candles.forEach((g, i) => {
    if (!g.userData.out) {
      const f = g.userData.flame;
      f.scale.set(1 + Math.sin(t * 9 + i) * 0.08, 1.9 + Math.sin(t * 12 + i) * 0.18, 1);
      g.userData.glow.intensity = 6 + Math.sin(t * 13 + i) * 1.5;
      f.position.x = Math.sin(t * 7 + i) * 0.008;
    }
  });

  gifts.forEach((b) => {
    b.position.y = b.userData.baseY + Math.sin(t * 1.2 + b.userData.phase) * 0.14;
    b.rotation.y = t * 0.35 + b.userData.phase;
    b.rotation.x = Math.sin(t * 0.7 + b.userData.phase) * 0.18;
  });

  env.position.y = 3.25 + Math.sin(t * 0.9) * 0.15;
  env.rotation.z = -0.12 + Math.sin(t * 0.7) * 0.07;
  env.rotation.y = 0.15 + Math.sin(t * 0.5) * 0.12;

  paperStars.forEach((m) => {
    m.position.y = m.userData.baseY + Math.sin(t * m.userData.sp + m.userData.phase) * 0.16;
    m.rotation.y = t * 0.25 + m.userData.phase;
    m.rotation.z = Math.sin(t * 0.4 + m.userData.phase) * 0.4;
  });

  stars.rotation.y = t * 0.012;

  const pos = confGeo.attributes.position;
  for (let i = 0; i < confN; i++) {
    let y = pos.getY(i) - confVel[i][0];
    let x = pos.getX(i) + Math.sin(t + i) * 0.002;
    if (y < -0.2) { y = 7; x = (Math.random() - 0.5) * 10; }
    pos.setY(i, y);
    pos.setX(i, x);
  }
  pos.needsUpdate = true;

  renderer.render(scene, camera);
}
animate();

window.addEventListener("resize", fitCamera);
