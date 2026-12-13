/*
 * 무료 Supabase 프로젝트는 한동안 쓰지 않으면 정지됩니다.
 * 그래서 Vercel이 하루 한 번 이 함수를 실행해 방명록을 읽습니다. 시각은 vercel.json에 있습니다.
 * 주소와 공개용 키는 guestbook.js와 같은 값입니다. 바꿀 때는 두 곳을 함께 바꾸세요.
 */
const SUPABASE_URL = "https://ymltvxuefoszfljyxiaz.supabase.co";
const SUPABASE_KEY = "sb_publishable_nLHNfn7JLkiOe1_ti6xrfA_8TrVNfId";

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  try {
    // 하루 몇 번의 요청이 있어야 활동으로 인정되므로 세 번 읽습니다.
    for (let i = 0; i < 3; i++) {
      const r = await fetch(`${SUPABASE_URL}/rest/v1/guestbook?select=id&limit=1`, { headers: { apikey: SUPABASE_KEY } });
      if (!r.ok) throw new Error(`${r.status} ${await r.text()}`);
    }
    res.status(200).json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok: false });
  }
};
