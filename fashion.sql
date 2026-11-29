alter table public.kaia_lobby_players add column if not exists outfit jsonb not null default '{}'::jsonb check (jsonb_typeof(outfit)='object' and octet_length(outfit::text)<=2048);
