create table if not exists public.kaia_saves (user_id uuid primary key references auth.users(id) on delete cascade, progress jsonb not null check (jsonb_typeof(progress) = 'object' and octet_length(progress::text) < 1000000));
alter table public.kaia_saves enable row level security;
revoke all on public.kaia_saves from anon;
grant select, insert, update on public.kaia_saves to authenticated;
drop policy if exists "own save read" on public.kaia_saves;
create policy "own save read" on public.kaia_saves for select to authenticated using (auth.uid() = user_id);
drop policy if exists "own save insert" on public.kaia_saves;
create policy "own save insert" on public.kaia_saves for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "own save update" on public.kaia_saves;
create policy "own save update" on public.kaia_saves for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create table if not exists public.kaia_chat (id bigint generated always as identity primary key, user_id uuid not null references auth.users(id) on delete cascade, display_name text not null, message text not null check (char_length(trim(message)) between 1 and 300), created_at timestamptz not null default now());
alter table public.kaia_chat enable row level security;
revoke all on public.kaia_chat from anon;
grant select, insert on public.kaia_chat to authenticated;
grant usage, select on sequence public.kaia_chat_id_seq to authenticated;
drop policy if exists "lobby read" on public.kaia_chat;
create policy "lobby read" on public.kaia_chat for select to authenticated using (true);
drop policy if exists "lobby send" on public.kaia_chat;
create policy "lobby send" on public.kaia_chat for insert to authenticated with check (auth.uid() = user_id);
create or replace function public.kaia_chat_guard() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtext(new.user_id::text));
  if exists(select 1 from public.kaia_chat where user_id=new.user_id and created_at>now()-interval '2 seconds') then
    raise exception 'Gửi quá nhanh';
  end if;
  new.created_at := now();
  new.display_name := coalesce(
    substring((select email from auth.users where id=new.user_id) from '^kaia\.([a-z0-9_]{3,24})@players\.kaiafishing\.example$'),
    'Đạo hữu '||left(new.user_id::text,6)
  );
  return new;
end;
$$;
drop trigger if exists kaia_chat_guard on public.kaia_chat;
create trigger kaia_chat_guard before insert on public.kaia_chat for each row execute function public.kaia_chat_guard();
create index if not exists kaia_chat_recent on public.kaia_chat(created_at desc);
create index if not exists kaia_chat_user_recent on public.kaia_chat(user_id,created_at desc);
