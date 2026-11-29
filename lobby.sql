create table if not exists public.kaia_lobby_players (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '' check (char_length(display_name) <= 32),
  x real not null check (x between 24 and 1576),
  y real not null check (y between 24 and 1016),
  direction text not null default 'down' check (direction in ('up','down','left','right')),
  moving boolean not null default false,
  emote text not null default '' check (emote in ('','wave','bow','laugh','heart','meditate','sword')),
  updated_at timestamptz not null default now()
);
alter table public.kaia_lobby_players enable row level security;
revoke all on public.kaia_lobby_players from public, anon;
grant select, insert, update, delete on public.kaia_lobby_players to authenticated;
drop policy if exists kaia_lobby_read on public.kaia_lobby_players;
create policy kaia_lobby_read on public.kaia_lobby_players for select to authenticated using ((select auth.uid()) = user_id or updated_at > now() - interval '25 seconds');
drop policy if exists kaia_lobby_insert on public.kaia_lobby_players;
create policy kaia_lobby_insert on public.kaia_lobby_players for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists kaia_lobby_update on public.kaia_lobby_players;
create policy kaia_lobby_update on public.kaia_lobby_players for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
drop policy if exists kaia_lobby_delete on public.kaia_lobby_players;
create policy kaia_lobby_delete on public.kaia_lobby_players for delete to authenticated using ((select auth.uid()) = user_id);
create schema if not exists kaia_private;
revoke all on schema kaia_private from public, anon, authenticated;
create or replace function kaia_private.lobby_stamp() returns trigger language plpgsql security invoker set search_path = '' as $$
begin
  if (select auth.uid()) is distinct from new.user_id then raise exception 'Không có quyền'; end if;
  new.display_name := coalesce(substring((select auth.jwt())->>'email' from '^kaia\.([a-z0-9_]{3,24})@players\.kaiafishing\.example$'), 'Đạo hữu '||left(new.user_id::text,6));
  new.updated_at := now();
  return new;
end;
$$;
revoke execute on function kaia_private.lobby_stamp() from public, anon, authenticated;
drop trigger if exists kaia_lobby_stamp on public.kaia_lobby_players;
create trigger kaia_lobby_stamp before insert or update on public.kaia_lobby_players for each row execute function kaia_private.lobby_stamp();
create index if not exists kaia_lobby_updated_idx on public.kaia_lobby_players(updated_at desc);
do $$ begin
  if exists (select 1 from pg_publication where pubname='supabase_realtime') then
    if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='kaia_lobby_players') then
      alter publication supabase_realtime add table public.kaia_lobby_players;
    end if;
    if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='kaia_chat') then
      alter publication supabase_realtime add table public.kaia_chat;
    end if;
  end if;
end $$;
