alter table public.kaia_lobby_players add column if not exists held_fish text not null default '' check (char_length(held_fish)<=64);
alter table public.kaia_lobby_players add column if not exists held_cm real not null default 0 check (held_cm between 0 and 12000);
alter table public.kaia_lobby_players add column if not exists cultivation smallint not null default 0 check (cultivation between 0 and 90);
alter table public.kaia_chat add column if not exists fish_id text not null default '' check (char_length(fish_id)<=64);
alter table public.kaia_chat add column if not exists fish_cm real not null default 0 check (fish_cm between 0 and 12000);
