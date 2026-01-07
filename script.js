/* ========== SLIDES ========== */
let slides = document.querySelectorAll(".slide");
let current = 0;
let balloonsActive = true;

function nextSlide() {
  // last slide se pehle balloons band
  if (current === slides.length - 2) {
    balloonsActive = false;
  }

  slides[current].classList.remove("active");
  current++;
  slides[current].classList.add("active");
}

/* ========== MUSIC ========== */
function startMusic() {
  document.getElementById("bgMusic").play();
}

/* ========== BALLOONS ========== */
const balloonBox = document.getElementById("balloons");
const balloonColors = [
  "#ff6f91", // pink
  "#ff9671", // peach
  "#ffc75f", // yellow
  "#d65db1", // lavender
];

/* BACKGROUND BALLOONS (ZYADA) */
function createBalloon() {
  if (!balloonsActive) return;

  const b = document.createElement("div");
  b.className = "balloon";
  b.style.color =
    balloonColors[Math.floor(Math.random() * balloonColors.length)];
  b.style.left = Math.random() * 100 + "vw";
  b.style.top = window.innerHeight + "px";
  b.style.animationDuration = (6 + Math.random() * 5) + "s";

  balloonBox.appendChild(b);
  setTimeout(() => b.remove(), 12000);
}

/* background balloons interval */
setInterval(createBalloon, 1400);

/* PHOTO TAP PE STRONG BURST */
function burstBalloons() {
  if (!balloonsActive) return;

  const photo = document.querySelector(".slide.active .big-photo");
  if (!photo) return;

  const rect = photo.getBoundingClientRect();

  for (let i = 0; i < 35; i++) {
    const b = document.createElement("div");
    b.className = "balloon";
    b.style.color =
      balloonColors[Math.floor(Math.random() * balloonColors.length)];
    b.style.left = rect.left + Math.random() * rect.width + "px";
    b.style.top = window.innerHeight + "px";
    b.style.animationDuration = (4 + Math.random() * 3) + "s";

    balloonBox.appendChild(b);
    setTimeout(() => b.remove(), 9000);
  }
}

/* ========== CONFETTI (LIGHT) ========== */
const c = document.getElementById("confetti");
const cx = c.getContext("2d");
c.width = innerWidth;
c.height = innerHeight;

let confetti = Array.from({ length: 100 }, () => ({
  x: Math.random() * c.width,
  y: Math.random() * c.height,
  r: Math.random() * 4 + 2,
  d: Math.random() * 3 + 2
}));

setInterval(() => {
  cx.clearRect(0, 0, c.width, c.height);
  cx.fillStyle = "#ffb3c6";
  confetti.forEach(p => {
    cx.beginPath();
    cx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    cx.fill();
    p.y += p.d;
    if (p.y > c.height) p.y = 0;
  });
}, 40);

/* ========== FIREWORKS (LIGHT) ========== */
const f = document.getElementById("fireworks");
const fx = f.getContext("2d");
f.width = innerWidth;
f.height = innerHeight;

function firework() {
  if (!balloonsActive) return;

  const x = Math.random() * f.width;
  const y = Math.random() * f.height / 2;
  let parts = [];

  for (let i = 0; i < 30; i++) {
    parts.push({
      x, y,
      vx: Math.random() * 4 - 2,
      vy: Math.random() * 4 - 2,
      life: 45,
      color: `hsl(${Math.random() * 360},90%,70%)`
    });
  }

  function animate() {
    fx.clearRect(0, 0, f.width, f.height);
    parts.forEach((p, i) => {
      fx.fillStyle = p.color;
      fx.beginPath();
      fx.arc(p.x, p.y, 3, 0, Math.PI * 2);
      fx.fill();
      p.x += p.vx;
      p.y += p.vy;
      p.life--;
      if (p.life <= 0) parts.splice(i, 1);
    });
    if (parts.length) requestAnimationFrame(animate);
  }
  animate();
}

setInterval(firework, 4000);