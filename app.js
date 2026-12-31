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
scene.fog = new THREE.FogExp2(0x1a0f2b, 0.045);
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

scene.add(new THREE.AmbientLight(0xbfa0ff, 0.75));
const key = new THREE.DirectionalLight(0xffe0c0, 1.5);
key.position.set(4, 7, 5);
scene.add(key);
const rim = new THREE.PointLight(0xff7fc0, 30, 20);
rim.position.set(-4, 3, -3);
scene.add(rim);

const world = new THREE.Group();
scene.add(world);

// سکو و سایه
const stage = new THREE.Mesh(
  new THREE.CylinderGeometry(3.4, 3.7, 0.22, 64),
  new THREE.MeshStandardMaterial({ color: 0x4b2a72, roughness: 0.55, metalness: 0.15 })
);
stage.position.y = -0.11;
world.add(stage);

// کیک دو طبقه
function tier(rTop, rBot, h, y, color) {
  const m = new THREE.Mesh(
    new THREE.CylinderGeometry(rTop, rBot, h, 64),
    new THREE.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.05 })
  );
  m.position.y = y;
  world.add(m);
  return m;
}
tier(2.05, 2.05, 0.85, 0.425, 0xffe3ef);
tier(1.25, 1.25, 0.7, 1.2, 0xffd0e4);

// خامهٔ روی کیک
const cream = new THREE.Mesh(
  new THREE.TorusGeometry(1.27, 0.14, 20, 64),
  new THREE.MeshStandardMaterial({ color: 0xfffafd, roughness: 0.25 })
);
cream.rotation.x = Math.PI / 2;
cream.position.y = 1.56;
world.add(cream);

const cream2 = new THREE.Mesh(
  new THREE.TorusGeometry(2.07, 0.17, 20, 64),
  new THREE.MeshStandardMaterial({ color: 0xfffafd, roughness: 0.25 })
);
cream2.rotation.x = Math.PI / 2;
cream2.position.y = 0.86;
world.add(cream2);

// توت‌ها دور کیک
for (let i = 0; i < 10; i++) {
  const a = (i / 10) * Math.PI * 2;
  const berry = new THREE.Mesh(
    new THREE.SphereGeometry(0.15, 16, 16),
    new THREE.MeshStandardMaterial({ color: 0xff4d7a, roughness: 0.3 })
  );
  berry.position.set(Math.cos(a) * 2.02, 0.95, Math.sin(a) * 2.02);
  world.add(berry);
}

// شمع‌ها
const candles = [];
const candlePos = [[-0.65, 1.55, 0.25], [0.62, 1.55, 0.18], [0.02, 1.55, -0.55]];
candlePos.forEach((p, i) => {
  const g = new THREE.Group();
  const colors = [0xff7eb3, 0xffd166, 0x9b8cff];
  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(0.085, 0.095, 0.62, 20),
    new THREE.MeshStandardMaterial({ color: colors[i], roughness: 0.4 })
  );
  body.position.y = 0.31;
  g.add(body);

  const wick = new THREE.Mesh(
    new THREE.CylinderGeometry(0.014, 0.014, 0.09, 8),
    new THREE.MeshStandardMaterial({ color: 0x332211 })
  );
  wick.position.y = 0.66;
  g.add(wick);

  const flame = new THREE.Mesh(
    new THREE.SphereGeometry(0.075, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0xffc04d })
  );
  flame.scale.set(1, 1.9, 1);
  flame.position.y = 0.78;
  g.add(flame);

  const glow = new THREE.PointLight(0xffb04d, 6, 4.5);
  glow.position.y = 0.8;
  g.add(glow);

  g.position.set(p[0], p[1], p[2]);
  g.userData = { index: i, out: false, flame, glow };
  world.add(g);
  candles.push(g);
});

// جعبه‌های هدیه که دور کیک می‌چرخند
const gifts = [];
const giftColors = [0xff8fc3, 0x9b8cff, 0x66d9c0];
const giftPos = [[3.1, 0.9, 0.6], [-3.2, 1.15, 0.2], [0.5, 1.0, -3.1]];
giftPos.forEach((p, i) => {
  const b = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.62, 0.62),
    new THREE.MeshStandardMaterial({ color: giftColors[i], roughness: 0.35, metalness: 0.25 })
  );
  const ribbon = new THREE.Mesh(
    new THREE.BoxGeometry(0.66, 0.12, 0.66),
    new THREE.MeshStandardMaterial({ color: 0xfff0b8, roughness: 0.3 })
  );
  b.add(ribbon);
  ribbon.position.y = 0;
  const ribbon2 = ribbon.clone();
  ribbon2.rotation.y = Math.PI / 2;
  b.add(ribbon2);
  b.position.set(p[0], p[1], p[2]);
  b.userData = { baseY: p[1], phase: i * 1.7 };
  world.add(b);
  gifts.push(b);
});

// ستاره‌های پس‌زمینه
const starGeo = new THREE.BufferGeometry();
const starN = 500;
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
const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffd9f2, size: 0.16, transparent: true, opacity: 0.8 }));
scene.add(stars);

// کاغذرنگی‌ها
const confGeo = new THREE.BufferGeometry();
const confN = 180;
const confArr = new Float32Array(confN * 3);
const confVel = [];
for (let i = 0; i < confN; i++) {
  confArr[i * 3] = (Math.random() - 0.5) * 10;
  confArr[i * 3 + 1] = 3 + Math.random() * 5;
  confArr[i * 3 + 2] = (Math.random() - 0.5) * 6;
  confVel.push([Math.random() * 0.006 + 0.003, (Math.random() - 0.5) * 0.004]);
}
confGeo.setAttribute("position", new THREE.BufferAttribute(confArr, 3));
const confetti = new THREE.Points(confGeo, new THREE.PointsMaterial({ color: 0xff9ecf, size: 0.11, transparent: true, opacity: 0.9 }));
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
  smoke.position.y += 0.85;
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
    b.position.y = b.userData.baseY + Math.sin(t * 1.4 + b.userData.phase) * 0.16;
    b.rotation.y = t * 0.5 + b.userData.phase;
    b.rotation.x = Math.sin(t * 0.7 + b.userData.phase) * 0.2;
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
