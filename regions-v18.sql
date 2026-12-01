alter table public.kaia_lobby_players drop constraint if exists kaia_lobby_players_map_id_check;
alter table public.kaia_lobby_players add constraint kaia_lobby_players_map_id_check check (map_id in ('hub','beach','boat','deep','camp','pool','bugs','mining','village','orchard','ruins','snow','sky','bazaar'));
