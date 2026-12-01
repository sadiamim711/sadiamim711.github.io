// Type out the role once
const roleText = "Competitive Programmer | Aspiring AI Engineer";
const typed = document.getElementById("typed");
let c = 0;

function type() {
  typed.textContent = roleText.slice(0, c);
  if (c < roleText.length) {
    c++;
    setTimeout(type, 80);
  }
}
if (typed) {
  type();
}

// Code-rain background
const canvas = document.getElementById("rain");
const ctx = canvas ? canvas.getContext("2d") : null;
const chars = "01<>/{}();=+$#";
let drops = [];
let lastWidth = window.innerWidth;

function sizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  drops = Array(Math.floor(canvas.width / 18))
    .fill(0)
    .map(() => Math.random() * -50);
}

function rain() {
  ctx.fillStyle = "rgba(13, 17, 23, 0.12)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#7cfc98";
  ctx.font = "15px monospace";
  drops.forEach((y, i) => {
    ctx.fillText(
      chars[Math.floor(Math.random() * chars.length)],
      i * 18,
      y * 18,
    );
    drops[i] = y * 18 > canvas.height && Math.random() > 0.975 ? 0 : y + 1;
  });
}

if (canvas) {
  sizeCanvas();
  // phone e address bar uthle-namle rain restart na hoye, shudhu width badle hole
  window.addEventListener("resize", () => {
    if (window.innerWidth !== lastWidth) {
      lastWidth = window.innerWidth;
      sizeCanvas();
    }
  });
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setInterval(rain, 70);
  }
}

// Reveal sections + count-up numbers
function countUp(el) {
  const target = +el.dataset.count;
  let n = 0;
  const step = Math.max(1, Math.round(target / 50));
  const timer = setInterval(() => {
    n = Math.min(target, n + step);
    el.textContent = n;
    if (n === target) clearInterval(timer);
  }, 25);
}

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("visible");
      e.target.querySelectorAll("[data-count]").forEach(countUp);
      io.unobserve(e.target);
    });
  },
  { threshold: 0, rootMargin: "0px 0px -80px 0px" },
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Glow that follows the mouse on cards
document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const b = card.getBoundingClientRect();
    card.style.setProperty("--x", e.clientX - b.left + "px");
    card.style.setProperty("--y", e.clientY - b.top + "px");
  });
});

// Highlight current nav link
const links = document.querySelectorAll(".links a");
const sections = document.querySelectorAll("section[id]");

function updateActive() {
  let current = "";
  sections.forEach((s) => {
    if (scrollY >= s.offsetTop - 140) current = s.id;
  });
  links.forEach((a) => a.classList.toggle("active", a.hash === "#" + current));
}
window.addEventListener("scroll", updateActive);
updateActive();

// Mobile 3-dot menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
  function closeMenu() {
    navLinks.classList.remove("open");
    menuBtn.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  }

  menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuBtn.classList.toggle("open", isOpen);
    menuBtn.setAttribute("aria-expanded", isOpen);
  });

  // link e chaple menu bondho
  navLinks
    .querySelectorAll("a")
    .forEach((a) => a.addEventListener("click", closeMenu));

  // menu er baire chaple bondho
  document.addEventListener("click", (e) => {
    if (!navLinks.contains(e.target) && !menuBtn.contains(e.target))
      closeMenu();
  });
}
// Email button: phone e email app, PC te Gmail website
const mailBtn = document.getElementById("mailBtn");

if (mailBtn) {
  mailBtn.addEventListener("click", (e) => {
    const isPhone = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (!isPhone) {
      e.preventDefault(); // mailto: bondho
      window.open(
        "https://mail.google.com/mail/?view=cm&fs=1&to=sadiaahmedmim84@gmail.com",
        "_blank",
        "noopener",
      );
    }
  });
}
