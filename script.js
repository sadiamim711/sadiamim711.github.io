// Tells the CSS that JavaScript is running (so .reveal sections may start hidden)
document.body.classList.add("js");

// ---- Typing animation (only if the page has #typed) ----
const typed = document.getElementById("typed");
const roleText = "Competitive Programmer | Aspiring AI Engineer";
let c = 0;
function type() {
  typed.textContent = roleText.slice(0, c);
  if (c < roleText.length) {
    c++;
    setTimeout(type, 80);
  }
}
if (typed) type();

// ---- Reveal sections + count-up numbers ----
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
  { threshold: 0, rootMargin: "0px 0px -60px 0px" },
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// ---- Highlight current nav link ----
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

// ---- Mobile 3-dot menu ----
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
if (menuBtn && navLinks) {
  const closeMenu = () => {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  };
  menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", isOpen);
  });
  navLinks
    .querySelectorAll("a")
    .forEach((a) => a.addEventListener("click", closeMenu));
  document.addEventListener("click", (e) => {
    if (!navLinks.contains(e.target) && !menuBtn.contains(e.target))
      closeMenu();
  });
}

// ---- Light / dark theme (remembered in the browser) ----
const themeBtn = document.getElementById("themeBtn");
const root = document.documentElement;
function setTheme(t) {
  root.dataset.theme = t;
  if (themeBtn) themeBtn.textContent = t === "light" ? "☾" : "☀";
  try {
    localStorage.setItem("theme", t);
  } catch (e) {}
}
let saved = "dark";
try {
  saved = localStorage.getItem("theme") || "dark";
} catch (e) {}
setTheme(saved);
if (themeBtn)
  themeBtn.addEventListener("click", () =>
    setTheme(root.dataset.theme === "light" ? "dark" : "light"),
  );

// ---- Email button: phone opens email app, PC opens Gmail ----
const mailBtn = document.getElementById("mailBtn");
if (mailBtn) {
  mailBtn.addEventListener("click", (e) => {
    if (!/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
      e.preventDefault();
      window.open(
        "https://mail.google.com/mail/?view=cm&fs=1&to=sadiaahmedmim84@gmail.com",
        "_blank",
        "noopener",
      );
    }
  });
}
