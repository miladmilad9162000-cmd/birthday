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
/* ====== شمع‌ها روی عکس ====== */
const candleSpots = [
  { x: 37.5, y: 46.0 },
  { x: 49.8, y: 44.2 },
  { x: 62.2, y: 46.0 }
];
const flameSpots = [
  { x: 37.5, y: 41.6 },
  { x: 49.8, y: 39.7 },
  { x: 62.2, y: 41.4 }
];
const candleBtns = [...document.querySelectorAll(".candle")];
const IMG_W = 880, IMG_H = 1184;
const photoBox = document.getElementById("photoBox");

function layoutCake() {
  const W = window.innerWidth, H = window.innerHeight;
  const cover = W / H < 0.8;
  photoBox.classList.toggle("cover", cover);
  const s = cover ? Math.max(W / IMG_W, H / IMG_H) : Math.min(W / IMG_W, H / IMG_H);
  const dw = IMG_W * s, dh = IMG_H * s;
  const ox = (W - dw) / 2, oy = (H - dh) / 2;
  const S = Math.max(62, dw * 0.17);
  candleBtns.forEach((b, i) => {
    const cx = ox + (dw * candleSpots[i].x) / 100;
    const cy = oy + (dh * candleSpots[i].y) / 100;
    b.style.left = cx + "px";
    b.style.top = cy + "px";
    b.style.width = S + "px";
    b.style.height = S + "px";

    const fx = ox + (dw * flameSpots[i].x) / 100;
    const fy = oy + (dh * flameSpots[i].y) / 100;
    const P = dw * 0.135;
    const patch = b.querySelector(".patch");
    patch.style.width = P + "px";
    patch.style.height = P + "px";
    patch.style.left = fx - cx + S / 2 - P / 2 + "px";
    patch.style.top = fy - cy + S / 2 - P / 2 + "px";
    patch.style.backgroundSize = dw + "px " + dh + "px";
    const shiftX = dw * 0.07, shiftY = dh * 0.012;
    patch.style.backgroundPosition = (P / 2 - (fx + shiftX)) + "px " + (P / 2 - (fy + shiftY)) + "px";

  });
}
layoutCake();
window.addEventListener("resize", layoutCake);

function flameScreenPos(i) {
  const W = window.innerWidth, H = window.innerHeight;
  const cover = photoBox.classList.contains("cover");
  const s = cover ? Math.max(W / IMG_W, H / IMG_H) : Math.min(W / IMG_W, H / IMG_H);
  const dw = IMG_W * s, dh = IMG_H * s;
  const ox = (W - dw) / 2, oy = (H - dh) / 2;
  return {
    x: ox + dw * flameSpots[i].x / 100,
    y: oy + dh * flameSpots[i].y / 100
  };
}

/* ====== بوم جلوه‌ها (دود و برق) ====== */
const fx = document.getElementById("fx");
const ctx = fx.getContext("2d");
function sizeFx() {
  const r = Math.min(window.devicePixelRatio || 1, 2);
  fx.width = window.innerWidth * r;
  fx.height = window.innerHeight * r;
  ctx.setTransform(r, 0, 0, r, 0, 0);
}
sizeFx();
window.addEventListener("resize", sizeFx);

const puffs = [];
const sparks = [];
const sparkCols = ["#ffe29a", "#ffc1d9", "#fff6ea", "#c9dcff"];
for (let i = 0; i < 26; i++) {
  sparks.push({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: 1 + Math.random() * 2.2,
    sp: 0.12 + Math.random() * 0.25,
    ph: Math.random() * 6.28,
    c: sparkCols[i % 4]
  });
}
function puff(i) {
  const p = flameScreenPos(i);
  for (let k = 0; k < 14; k++) {
    puffs.push({
      x: p.x + (Math.random() - 0.5) * 10,
      y: p.y + (Math.random() - 0.5) * 6,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -(0.4 + Math.random() * 0.6),
      r: 4 + Math.random() * 7,
      life: 1
    });
  }
}
function drawFx(t) {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  for (let i = puffs.length - 1; i >= 0; i--) {
    const p = puffs[i];
    p.x += p.vx; p.y += p.vy; p.r += 0.25; p.life -= 0.012;
    if (p.life <= 0) { puffs.splice(i, 1); continue; }
    const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2.4);
    g.addColorStop(0, "rgba(255,255,255," + (0.5 * p.life) + ")");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 2.4, 0, 6.283); ctx.fill();
  }
  for (const s of sparks) {
    s.y -= s.sp;
    if (s.y < -10) { s.y = window.innerHeight + 10; s.x = Math.random() * window.innerWidth; }
    const a = 0.35 + 0.35 * Math.sin(t * 0.002 + s.ph);
    ctx.globalAlpha = a;
    ctx.fillStyle = s.c;
    ctx.beginPath(); ctx.arc(s.x + Math.sin(t * 0.0008 + s.ph) * 14, s.y, s.r, 0, 6.283); ctx.fill();
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(drawFx);
}
requestAnimationFrame(drawFx);

/* ====== شناور بودن و چرخش نرم صحنه ====== */
let tx = 0, ty = 0, cx = 0, cy = 0;
window.addEventListener("pointermove", (e) => {
  tx = (e.clientX / window.innerWidth - 0.5) * 2;
  ty = (e.clientY / window.innerHeight - 0.5) * 2;
});
(function tilt() {
  const t = performance.now() / 1000;
  cx += (tx - cx) * 0.05;
  cy += (ty - cy) * 0.05;
  const bob = Math.sin(t * 1.15) * 8;
  const sway = Math.sin(t * 0.8) * 0.9;
  const rotY = cx * 2.6 + Math.sin(t * 0.55) * 1.3;
  const rotX = -cy * 1.8 + Math.cos(t * 0.72) * 0.8;
  photoBox.style.transform =
    "perspective(1200px) translateY(" + bob.toFixed(2) + "px) scale(1.035) rotateY(" +
    rotY.toFixed(2) + "deg) rotateX(" + rotX.toFixed(2) + "deg) rotateZ(" + sway.toFixed(2) + "deg)";
  requestAnimationFrame(tilt);
})();

/* ====== پنل‌ها ====== */
const overlay = document.getElementById("overlay");
const panelIcon = document.getElementById("panelIcon");
const panelTitle = document.getElementById("panelTitle");
const panelText = document.getElementById("panelText");
const panelBtn = document.getElementById("panelBtn");
let panelCb = null;
let blown = 0;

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

function blowOut(btn, i) {
  if (btn.classList.contains("out")) return;
  btn.classList.add("out");
  puff(i);
  blown++;
  const gift = CONFIG.gifts[i];
  showPanel("🎁", gift.title, gift.text, () => {
    if (blown >= 3) setTimeout(showLetter, 350);
  });
}
candleBtns.forEach((b, i) => {
  b.addEventListener("click", (e) => {
    e.stopPropagation();
    blowOut(b, i);
  });
});

function showLetter() {
  showPanel("💌", "نامه‌ای برای " + CONFIG.name, CONFIG.letter, () => openAlbum());
}

/* ====== آلبوم ====== */
const albumEl = document.getElementById("album");
const captionEl = document.getElementById("caption");
const dotsEl = document.getElementById("dots");
let albumIdx = 0;
const slides = CONFIG.photos.length ? CONFIG.photos : [
  { src: "", caption: "عکس اول" },
  { src: "", caption: "عکس دوم" },
  { src: "", caption: "عکس سوم" }
];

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
