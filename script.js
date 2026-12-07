(function () {
  const d = PORTFOLIO;
  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const tags = (list) => list.map((t) => `<span class="tag">${esc(t)}</span>`).join("");
  const ext = (href, label, cls = "btn") =>
    `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener">${label}</a>`;

  // Header & hero
  $("logo").innerHTML = `${esc(d.shortName)}<span>.</span>`;
  $("heroName").textContent = d.name;
  $("heroHeadline").textContent = `${d.headline} · ${d.location}`;
  $("heroTagline").textContent = d.tagline;

  const L = d.links;
  const buttons = [
    L.email && `<a class="btn primary" href="mailto:${esc(L.email)}">Email me</a>`,
    L.linkedin && ext(L.linkedin, "LinkedIn ↗"),
    L.github && ext(L.github, "GitHub ↗"),
    L.stackoverflow && ext(L.stackoverflow, "Stack Overflow ↗"),
    L.resume && ext(L.resume, "Download CV ↓"),
  ].filter(Boolean).join("");
  $("heroActions").innerHTML = buttons;
  $("contactActions").innerHTML = buttons;
  $("contactEmail").textContent = L.email || "";

  // Stats
  $("stats").innerHTML = d.stats
    .map((s) => `<div class="stat reveal"><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`)
    .join("");

  // About
  $("aboutText").innerHTML = d.about.map((p) => `<p>${esc(p)}</p>`).join("");

  // Experience
  $("experienceList").innerHTML = d.experience
    .map(
      (j) => `
      <div class="job reveal">
        <h4>${esc(j.role)} <span>@ ${esc(j.company)}</span></h4>
        <p class="period mono">${esc(j.period)} · ${esc(j.place)}</p>
        <p class="meta"><strong>Domain:</strong> ${esc(j.domain)}</p>
        ${(j.meta || []).map(([k, v]) => `<p class="meta"><strong>${esc(k)}:</strong> ${esc(v)}</p>`).join("")}
        <ul>${j.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
      </div>`
    )
    .join("");

  // Skills
  $("skillGroups").innerHTML = Object.entries(d.skills)
    .map(([g, items]) => `<div class="skill-group reveal"><h5>${esc(g)}</h5><div class="tags">${tags(items)}</div></div>`)
    .join("");

  // Projects
  $("projectGrid").innerHTML = d.projects
    .map((p) => {
      const links = [p.link && ext(p.link, "Live ↗", ""), p.repo && ext(p.repo, "View code ↗", "")]
        .filter(Boolean).join("");
      return `
      <article class="card reveal">
        <h4>${esc(p.title)}</h4>
        <p>${esc(p.description)}</p>
        <div class="tags">${tags(p.tags)}</div>
        ${links ? `<div class="card-links">${links}</div>` : ""}
      </article>`;
    })
    .join("");

  // Certifications, education, activities
  $("certList").innerHTML = d.certifications
    .map(
      (c) => `<li class="reveal"><strong>${esc(c.name)}</strong><span class="muted">${esc(c.issuer)}${
        c.date ? " · " + esc(c.date) : ""
      }</span></li>`
    )
    .join("");
  $("educationList").innerHTML = d.education
    .map(
      (e) => `
      <div class="edu reveal">
        <div><strong>${esc(e.degree)}</strong><span class="muted">${esc(e.school)}</span></div>
        <span class="muted mono">${esc(e.period)}</span>
      </div>`
    )
    .join("");
  $("activities").innerHTML = tags(d.activities);

  $("footerText").textContent = `© ${new Date().getFullYear()} ${d.name} · All tests passing.`;

  // Animated test run in the hero
  const term = $("terminal");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const header = `<span class="dim">Running ${d.terminal.length} tests using 1 worker</span>\n\n`;
  const lines = d.terminal.map((t, i) => `  <span class="ok">✓</span> ${i + 1} ${esc(t)} <span class="dim">(${(0.2 + i * 0.13).toFixed(1)}s)</span>\n`);
  const footer = `\n  <span class="pass">${d.terminal.length} passed</span> <span class="dim">— ready to ship</span> `;
  if (reduced) {
    term.innerHTML = header + lines.join("") + footer;
  } else {
    let i = 0;
    term.innerHTML = header + '<span class="cursor"></span>';
    const tick = () => {
      if (i < lines.length) {
        term.innerHTML = header + lines.slice(0, ++i).join("") + '<span class="cursor"></span>';
        setTimeout(tick, 420);
      } else {
        term.innerHTML = header + lines.join("") + footer + '<span class="cursor"></span>';
      }
    };
    setTimeout(tick, 600);
  }

  // Theme toggle (remembers choice, defaults to system preference)
  const root = document.documentElement;
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  root.dataset.theme = saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  $("themeToggle").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  });

  // Mobile / tablet menu
  const navEl = document.querySelector(".nav");
  const menuBtn = $("menuToggle");
  const setMenu = (open) => {
    navEl.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  menuBtn.addEventListener("click", () => setMenu(!navEl.classList.contains("open")));
  $("siteNav").addEventListener("click", (e) => e.target.closest("a") && setMenu(false));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));
  document.addEventListener("click", (e) => !navEl.contains(e.target) && setMenu(false));
  window.matchMedia("(min-width: 961px)").addEventListener("change", (e) => e.matches && setMenu(false));

  // Reveal on scroll
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
})();
