const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const list = (items, fn) => items.map(fn).join("");

// Text and photo
$$("[data-text]").forEach(el => el.textContent = DATA[el.dataset.text]);
$("#photo").src = DATA.photo;
$("#photo").alt = "Profile picture of " + DATA.name;

// Sections
$("#aboutText").innerHTML = list(DATA.about, p => `<p>${p}</p>`);
$("#goals").innerHTML = list(DATA.goals, g => `<li>${g}</li>`);
$("#skillList").innerHTML = list(Object.entries(DATA.skills), ([group, items]) =>
  `<div class="group"><h3>${group}</h3><div class="chips">${list(items, i => `<span>${i}</span>`)}</div></div>`);
$("#eduList").innerHTML = list(DATA.education, e =>
  `<h3>${e.title}</h3><p class="status">${e.level}</p><p>${e.details}</p>`);

// Projects
const link = (url, label) => url ? `<a href="${url}" target="_blank" rel="noopener">${label}</a>` : "";
const card = p => `<article class="card">
  <div class="shot">${p.images.length ? list(p.images, src => `<img src="${src}" alt="Screenshot of ${p.title}">`) : "<b>No screenshot yet</b>"}</div>
  <p class="status">${p.status}</p><h3>${p.title}</h3><p>${p.description}</p>
  <div class="chips">${list(p.tech, t => `<span>${t}</span>`)}</div>
  <div class="links">${link(p.github, "GitHub")}${link(p.demo, "Live demo")}</div></article>`;
const done = DATA.projects.filter(p => p.status === "Completed");
$("#done").innerHTML = done.length ? list(done, card)
  : `<div class="empty">Completed projects will be showcased here.</div>`;
$("#next").innerHTML = list(DATA.projects.filter(p => p.status !== "Completed"), card);

// Contact and footer
$("#email").textContent = DATA.email;
$("#email").href = "mailto:" + DATA.email;
const social = list(Object.entries(DATA.social), ([name, url]) =>
  url ? link(url, name) : `<span class="off">${name} (link coming soon)</span>`);
$$(".social").forEach(el => el.innerHTML = social);
$("#copy").textContent = `© ${new Date().getFullYear()} ${DATA.name}`;

// CV button
if (DATA.cv) {
  $("#cv").href = DATA.cv;
  $("#cv").download = "";
} else {
  $("#cv").href = "#home";
  $("#cv").onclick = e => {
    e.preventDefault();
    $("#note").textContent = "My CV will be available soon.";
  };
}

// Theme: saved choice, otherwise the device setting
const root = document.documentElement;
function setTheme(theme) {
  root.dataset.theme = theme;
  root.style.setProperty("--accent", DATA.accent[theme]);
  $("#theme").textContent = theme === "dark" ? "Light mode" : "Dark mode";
}
let saved;
try { saved = localStorage.getItem("theme"); } catch {}
setTheme(saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
$("#theme").onclick = () => {
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  setTheme(theme);
  try { localStorage.setItem("theme", theme); } catch {}
};

// Mobile menu
function toggleMenu(open) {
  $("#links").classList.toggle("open", open);
  $("#menu").setAttribute("aria-expanded", open);
}
$("#menu").onclick = () => toggleMenu(!$("#links").classList.contains("open"));
$("#links").onclick = () => toggleMenu(false);

// Highlight the current section in the navigation
const spy = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) $$("#links a").forEach(a =>
    a.classList.toggle("active", a.hash === "#" + e.target.id));
}), { rootMargin: "-40% 0px -55% 0px" });
$$("section").forEach(s => spy.observe(s));
