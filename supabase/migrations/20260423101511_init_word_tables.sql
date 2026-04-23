-- Initial schema for 翻訳できない言葉の単語帳
-- Tables: word_saves, word_shares
-- View: word_stats (aggregate save/share counts per word)
-- RLS: enabled on both tables
-- Policies: anonymous SELECT / INSERT open; UPDATE / DELETE restricted to matching session_id
--          (session_id supplied via X-Session-Id request header, matched in RLS via
--           current_setting('request.headers'))

-- ---------------------------------------------------------------------------
-- word_saves
-- ---------------------------------------------------------------------------
create table public.word_saves (
  id         uuid        primary key default gen_random_uuid(),
  word_id    text        not null,
  session_id text        not null,
  created_at timestamptz not null default now(),
  unique (word_id, session_id)
);

create index word_saves_word_id_idx    on public.word_saves (word_id);
create index word_saves_session_id_idx on public.word_saves (session_id);

-- ---------------------------------------------------------------------------
-- word_shares
-- ---------------------------------------------------------------------------
create table public.word_shares (
  id         uuid        primary key default gen_random_uuid(),
  word_id    text        not null,
  session_id text        not null,
  created_at timestamptz not null default now()
);

create index word_shares_word_id_idx on public.word_shares (word_id);

-- ---------------------------------------------------------------------------
-- word_stats view (aggregate save / share counts per word)
-- security_invoker so the querying role's RLS policies apply.
-- ---------------------------------------------------------------------------
create or replace view public.word_stats
with (security_invoker = true) as
with all_words as (
  select word_id from public.word_saves
  union
  select word_id from public.word_shares
)
select
  w.word_id,
  (select count(*)::bigint from public.word_saves  s where s.word_id = w.word_id) as save_count,
  (select count(*)::bigint from public.word_shares h where h.word_id = w.word_id) as share_count
from all_words w;

grant select on public.word_stats to anon, authenticated;

-- ---------------------------------------------------------------------------
-- RLS
-- ---------------------------------------------------------------------------
alter table public.word_saves  enable row level security;
alter table public.word_shares enable row level security;

-- word_saves policies
create policy "word_saves: anon select" on public.word_saves
  for select to anon, authenticated
  using (true);

create policy "word_saves: anon insert" on public.word_saves
  for insert to anon, authenticated
  with check (true);

create policy "word_saves: delete own session" on public.word_saves
  for delete to anon, authenticated
  using (session_id = coalesce((current_setting('request.headers', true))::json ->> 'x-session-id', ''));

create policy "word_saves: update own session" on public.word_saves
  for update to anon, authenticated
  using      (session_id = coalesce((current_setting('request.headers', true))::json ->> 'x-session-id', ''))
  with check (session_id = coalesce((current_setting('request.headers', true))::json ->> 'x-session-id', ''));

-- word_shares policies
create policy "word_shares: anon select" on public.word_shares
  for select to anon, authenticated
  using (true);

create policy "word_shares: anon insert" on public.word_shares
  for insert to anon, authenticated
  with check (true);

create policy "word_shares: delete own session" on public.word_shares
  for delete to anon, authenticated
  using (session_id = coalesce((current_setting('request.headers', true))::json ->> 'x-session-id', ''));

create policy "word_shares: update own session" on public.word_shares
  for update to anon, authenticated
  using      (session_id = coalesce((current_setting('request.headers', true))::json ->> 'x-session-id', ''))
  with check (session_id = coalesce((current_setting('request.headers', true))::json ->> 'x-session-id', ''));
