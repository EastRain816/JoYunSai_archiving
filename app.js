(() => {
  "use strict";

  const D = window.ARCHIVE;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* 사진이 아직 없을 때 쓰는 회색 임시 이미지 */
  function placeholder(label, w = 1200, h = 800) {
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${w} ${h}'><rect width='100%' height='100%' fill='#1c1c1c'/><text x='50%' y='50%' fill='#5a5a5a' font-family='sans-serif' font-size='${Math.round(w / 40)}' letter-spacing='4' text-anchor='middle' dominant-baseline='middle'>${label}</text></svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  const MONTHS_EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const parse = (s) => { const [y, m, d] = s.split("-").map(Number); return { y, m, d }; };
  const pad = (n) => String(n).padStart(2, "0");

  /* ---------- 공통 텍스트 ---------- */
  document.title = `${D.team} · ${D.year}`;
  document.querySelectorAll("[data-team]").forEach((el) => (el.textContent = D.team));
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = D.year));
  document.querySelectorAll("[data-credit]").forEach((el) => (el.textContent = D.credit));

  /* ---------- 첫 화면 ---------- */
  $("#heroBg").style.backgroundImage = `url("${D.hero.image || placeholder("", 1600, 1000)}")`;
  $("#heroTitle").textContent = D.hero.title;
  $("#heroSub").textContent = D.hero.sub;
  $("#heroHint").textContent = D.hero.scrollHint;

  /* ---------- 타임라인 ---------- */
  const entries = [...D.entries].sort((a, b) => a.date.localeCompare(b.date));
  let html = "";
  let lastMonth = null;
  entries.forEach((e, i) => {
    const { y, m, d } = parse(e.date);
    if (m !== lastMonth) {
      html += `<div class="month reveal-on"><span>${pad(m)}</span><small>${MONTHS_EN[m - 1]}</small></div>`;
      lastMonth = m;
    }
    const src = e.src || placeholder(`PHOTO ${pad(i + 1)}`, 1200, i % 3 === 1 ? 1500 : 800);
    html += `
      <article class="entry reveal-on ${i % 2 ? "flip" : ""}">
        <figure class="ph"><img src="${esc(src)}" alt="${esc(e.alt || e.title)}" loading="lazy"></figure>
        <span class="node" aria-hidden="true"></span>
        <div class="txt">
          <p class="date">${y}. ${pad(m)}. ${pad(d)}</p>
          <h2 class="title">${esc(e.title)}</h2>
          <p class="memo">${esc(e.memo)}</p>
        </div>
      </article>`;
  });
  $("#timeline").insertAdjacentHTML("beforeend", html);

  /* ---------- 마무리 문구 ---------- */
  $("#closingTitle").textContent = D.closing.title;
  $("#closingBody").innerHTML = D.closing.body.map((l) => `<p>${esc(l)}</p>`).join("");
  $("#closingFrom").textContent = D.closing.from;

  /* ---------- 스크롤하면 나타나기 ---------- */
  const io = new IntersectionObserver((list) => {
    list.forEach((it) => {
      if (it.isIntersecting) { it.target.classList.add("in"); io.unobserve(it.target); }
    });
  }, { rootMargin: "0px 0px -18% 0px", threshold: 0.12 });
  document.querySelectorAll(".reveal-on, .reveal").forEach((el) => io.observe(el));

  /* ---------- 타임라인 선이 스크롤을 따라 채워짐 ---------- */
  const tl = $("#timeline");
  const fill = $("#tlFill");
  let ticking = false;
  function update() {
    ticking = false;
    const r = tl.getBoundingClientRect();
    const progress = Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height));
    fill.style.height = `${progress * 100}%`;
  }
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener("resize", update);
  update();

  setTimeout(() => document.body.classList.add("ready"), 60);
})();
