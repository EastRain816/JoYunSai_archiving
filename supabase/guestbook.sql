-- 방명록 테이블. Supabase 대시보드의 SQL Editor에 전체를 붙여넣고 한 번 실행합니다.
-- 방문자는 읽기와 쓰기만 할 수 있고, 수정과 삭제는 대시보드(Table Editor)에서만 됩니다.

create table public.guestbook (
  id         bigint generated always as identity primary key,
  name       text not null check (name ~ '\S' and char_length(name) <= 20),
  message    text not null check (message ~ '\S' and char_length(message) <= 500),
  created_at timestamptz not null default now()
);

alter table public.guestbook enable row level security;

revoke all on public.guestbook from anon, authenticated;
grant select on public.guestbook to anon;
-- 작성 시각과 번호는 방문자가 정할 수 없도록 이름과 내용만 받습니다.
grant insert (name, message) on public.guestbook to anon;

create policy "guestbook read"  on public.guestbook for select to anon using (true);
create policy "guestbook write" on public.guestbook for insert to anon with check (true);
