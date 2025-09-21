// 🎆 Fireworks animation
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

function random(min, max) {
  return Math.random() * (max - min) + min;
}

let fireworks = [];

function createFirework() {
  const x = random(0, canvas.width);
  const y = random(0, canvas.height / 2);
  const count = random(50, 100);
  let particles = [];
  for (let i = 0; i < count; i++) {
    const angle = (i * 2 * Math.PI) / count;
    const speed = random(2, 5);
    particles.push({
      x: x,
      y: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1
    });
  }
  fireworks.push(particles);
}

function drawFireworks() {
  ctx.fillStyle = "rgba(0,0,0,0.2)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  fireworks.forEach((firework, i) => {
    firework.forEach((p) => {
      ctx.fillStyle = `rgba(${Math.random()*255},${Math.random()*255},${Math.random()*255},${p.alpha})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
      ctx.fill();
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= 0.01;
    });
    fireworks[i] = firework.filter(p => p.alpha > 0);
  });

  fireworks = fireworks.filter(f => f.length > 0);

  if (Math.random() < 0.05) {
    createFirework();
  }

  requestAnimationFrame(drawFireworks);
}
drawFireworks();


// 🎁 Reveal surprise when gift box clicked
const giftBox = document.getElementById("gift-box");
const surprise = document.getElementById("surprise");
const music = document.getElementById("music");

giftBox.addEventListener("click", () => {
  giftBox.style.display = "none";
  surprise.classList.remove("hidden");
  music.play();// play song when box is clicked
});


// 🎈 Balloons, Flowers, and Floating Text
const decorations = document.getElementById("decorations");
// make "Much love from Peter ❤️" appear more often
const items = ["🎈","🎈","🌸","🌺","🌹","💐","💮","Much love from Peter ❤️","Much love from Peter ❤️","enjoy your day"];

function spawnDecoration() {
  const el = document.createElement("div");
  el.className = "decoration";
  el.innerText = items[Math.floor(Math.random() * items.length)];
  el.style.left = Math.random() * 100 + "vw";
  el.style.animationDuration = random(5, 12) + "s";
  decorations.appendChild(el);

  setTimeout(() => el.remove(), 12000);
}

// spawn faster so "Much love from Peter" shows more often
setInterval(spawnDecoration, 500);
