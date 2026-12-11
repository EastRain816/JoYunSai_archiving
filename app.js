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
    const list = Array.isArray(e.photos) && e.photos.length ? e.photos : [e.src || ""];
    const alt = esc(e.alt || e.title);
    const txt = `
        <span class="node" aria-hidden="true"></span>
        <div class="txt">
          <p class="date">${y}. ${pad(m)}. ${pad(d)}</p>
          <h2 class="title">${esc(e.title)}</h2>
          <p class="memo">${esc(e.memo)}</p>
        </div>`;

    if (list.length === 1) {
      const src = list[0] || placeholder(`PHOTO ${pad(i + 1)}`, 1200, i % 3 === 1 ? 1500 : 800);
      html += `
      <article class="entry reveal-on ${i % 2 ? "flip" : ""}">
        <figure class="ph"><img src="${esc(src)}" alt="${alt}" loading="lazy"></figure>${txt}
      </article>`;
    } else {
      /* 여러 장: 화면에 고정된 채로 스크롤하면 사진만 바뀜 */
      const imgs = list.map((src, k) => {
        const s = src || placeholder(`PHOTO ${pad(i + 1)} — ${k + 1}`, 1200, 800);
        return `<img src="${esc(s)}" alt="${k ? "" : alt}" ${k ? 'aria-hidden="true"' : ""} class="${k ? "" : "on"}" loading="lazy">`;
      }).join("");
      /* ratio: "3/4" 처럼 적으면 그 비율의 액자로 (기본 3:2) */
      const r = /^\s*(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)\s*$/.exec(e.ratio || "");
      const frame = r ? ` style="--ar:${r[1]} / ${r[2]}"` : "";
      html += `
      <div class="pin" style="--n:${list.length}">
        <article class="entry multi reveal-on ${i % 2 ? "flip" : ""}">
          <figure class="ph stack"${frame}>${imgs}</figure>${txt}
        </article>
        <div class="pin-room" aria-hidden="true"></div>
      </div>`;
    }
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
  let ticking = false;
  const pins = [...document.querySelectorAll(".pin")].map((el) => ({ el, entry: el.querySelector(".entry"), imgs: [...el.querySelectorAll(".stack img")], cur: 0 }));
  const nodes = [...document.querySelectorAll(".node")];
  /* 선 끝(흰 부분)이 화면에서 머무는 높이. 고정된 항목의 흰 점도 정확히 이 높이에 멈춘다. */
  const tipRatio = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--tip")) || 0.5;

  function update() {
    ticking = false;
    const tip = innerHeight * tipRatio();
    nodes.forEach((n) => {
      const b = n.getBoundingClientRect();
      n.classList.toggle("lit", b.top + b.height / 2 <= tip + 1);
    });

    pins.forEach((pin) => {
      const pr = pin.el.getBoundingClientRect();
      const stickTop = parseFloat(getComputedStyle(pin.entry).top) || 0;
      const room = pr.height - pin.entry.offsetHeight;
      if (room <= 0) return;
      const t = Math.min(1, Math.max(0, (stickTop - pr.top) / room));
      const idx = Math.min(pin.imgs.length - 1, Math.floor(t * pin.imgs.length));
      if (idx !== pin.cur) {
        pin.imgs[pin.cur].classList.remove("on");
        pin.imgs[idx].classList.add("on");
        pin.cur = idx;
      }
    });
  }
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener("resize", update);
  update();

  setTimeout(() => document.body.classList.add("ready"), 60);
})();
