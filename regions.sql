alter table public.kaia_lobby_players add column if not exists map_id text not null default 'hub' check (map_id in ('hub','beach','boat','deep','camp','pool','bugs','mining','village','orchard','ruins','snow','sky','bazaar'));
create index if not exists kaia_lobby_map_updated_idx on public.kaia_lobby_players(map_id, updated_at desc);
