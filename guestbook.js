(() => {
  "use strict";

  const D = window.ARCHIVE;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  document.querySelectorAll("[data-team]").forEach((el) => (el.textContent = D.team));
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = D.year));
  document.querySelectorAll("[data-credit]").forEach((el) => (el.textContent = D.credit));

  /*
   * 글은 Supabase의 guestbook 테이블에 저장됩니다. 테이블은 supabase/guestbook.sql로 만듭니다.
   * KEY에는 공개용 키(sb_publishable_...)만 넣습니다. secret 키는 절대 넣지 마세요.
   */
  const SUPABASE_URL = "https://ymltvxuefoszfljyxiaz.supabase.co";
  const SUPABASE_KEY = "sb_publishable_nLHNfn7JLkiOe1_ti6xrfA_8TrVNfId";

  async function api(query, options = {}) {
    if (!SUPABASE_URL || !SUPABASE_KEY) throw new Error("Supabase 주소와 키가 비어 있습니다.");
    const res = await fetch(`${SUPABASE_URL}/rest/v1/guestbook${query}`, {
      ...options,
      headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json", ...options.headers },
    });
    if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
    return res;
  }
  const loadEntries = async () => (await api("?select=name,message,created_at&order=created_at.desc,id.desc")).json();
  const saveEntry = (entry) => api("", { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify(entry) });

  const list = $("#gbList");
  const fmt = (t) => { const d = new Date(t); return `${d.getFullYear()}. ${String(d.getMonth() + 1).padStart(2, "0")}. ${String(d.getDate()).padStart(2, "0")}`; };

  async function render() {
    let items;
    try {
      items = await loadEntries();
    } catch (e) {
      console.error(e);
      $("#gbTotal").textContent = "MESSAGES";
      list.innerHTML = `<li class="gb-empty">글을 불러오지 못했어요. 잠시 후 다시 열어주세요.</li>`;
      return;
    }
    $("#gbTotal").textContent = `${items.length} MESSAGES`;
    list.innerHTML = items.length
      ? items.map((e) => `<li><div class="who"><b>${esc(e.name)}</b><time>${fmt(e.created_at)}</time></div><p>${esc(e.message)}</p></li>`).join("")
      : `<li class="gb-empty">아직 남겨진 글이 없어요. 첫 인사를 남겨주세요.</li>`;
  }

  const form = $("#gbForm");
  const err = $("#gbErr");
  const submit = form.querySelector("button[type=submit]");
  form.text.addEventListener("input", () => {
    $("#gbCount").textContent = `${form.text.value.length} / 500`;
    err.textContent = "";
  });
  form.name.addEventListener("input", () => (err.textContent = ""));

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (submit.disabled) return;
    const name = form.name.value.trim();
    const text = form.text.value.trim();
    if (!name) { err.textContent = "이름을 적어주세요."; form.name.focus(); return; }
    if (!text) { err.textContent = "남기고 싶은 말을 적어주세요."; form.text.focus(); return; }
    err.textContent = "";
    submit.disabled = true;
    try {
      await saveEntry({ name, message: text });
    } catch (e) {
      console.error(e);
      err.textContent = "글을 남기지 못했어요. 잠시 후 다시 시도해주세요.";
      return;
    } finally {
      submit.disabled = false;
    }
    form.reset();
    $("#gbCount").textContent = "0 / 500";
    await render();
    form.text.blur();
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    $("#gbTotal").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  });

  render();
})();
