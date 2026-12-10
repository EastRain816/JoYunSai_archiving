(() => {
  "use strict";

  const D = window.ARCHIVE;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  document.querySelectorAll("[data-team]").forEach((el) => (el.textContent = D.team));
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = D.year));
  document.querySelectorAll("[data-credit]").forEach((el) => (el.textContent = D.credit));

  /*
   * 저장소 자리
   * 지금은 저장하지 않아서 새로고침하면 글이 사라집니다.
   * 저장 방식을 정하면 아래 두 함수만 바꾸면 됩니다.
   */
  const memory = [];
  async function loadEntries() { return memory; }
  async function saveEntry(entry) { memory.unshift(entry); }

  const list = $("#gbList");
  const fmt = (t) => { const d = new Date(t); return `${d.getFullYear()}. ${String(d.getMonth() + 1).padStart(2, "0")}. ${String(d.getDate()).padStart(2, "0")}`; };

  async function render() {
    const items = await loadEntries();
    $("#gbTotal").textContent = `${items.length} MESSAGES`;
    list.innerHTML = items.length
      ? items.map((e) => `<li><div class="who"><b>${esc(e.name)}</b><time>${fmt(e.t)}</time></div><p>${esc(e.text)}</p></li>`).join("")
      : `<li class="gb-empty">아직 남겨진 글이 없어요. 첫 인사를 남겨주세요.</li>`;
  }

  const form = $("#gbForm");
  const err = $("#gbErr");
  form.text.addEventListener("input", () => {
    $("#gbCount").textContent = `${form.text.value.length} / 500`;
    err.textContent = "";
  });
  form.name.addEventListener("input", () => (err.textContent = ""));

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const text = form.text.value.trim();
    if (!name) { err.textContent = "이름을 적어주세요."; form.name.focus(); return; }
    if (!text) { err.textContent = "남기고 싶은 말을 적어주세요."; form.text.focus(); return; }
    err.textContent = "";
    await saveEntry({ name, text, t: Date.now() });
    form.reset();
    $("#gbCount").textContent = "0 / 500";
    await render();
    form.text.blur();
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    $("#gbTotal").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  });

  render();
})();
