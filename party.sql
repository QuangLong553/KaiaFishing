create schema if not exists kaia_multi;
revoke all on schema kaia_multi from public, anon;
grant usage on schema kaia_multi to authenticated;

create table if not exists kaia_multi.rooms (
 id uuid primary key default gen_random_uuid(), code text not null unique,
 host_id uuid not null references auth.users(id) on delete cascade,
 title text not null check(char_length(title) between 1 and 48),
 mode text not null check(mode in ('fish','bugs','mining','runner','cultivation','farm')),
 location text not null default 'beach', phase text not null default 'waiting' check(phase in ('waiting','playing','results')),
 round_id uuid, starts_at timestamptz, ends_at timestamptz, seed bigint not null default 1,
 farm jsonb, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists kaia_multi.members (
 user_id uuid primary key references auth.users(id) on delete cascade,
 room_id uuid not null references kaia_multi.rooms(id) on delete cascade,
 display_name text not null, ready boolean not null default false,
 pose jsonb not null default '{}', joined_at timestamptz not null default now(), seen_at timestamptz not null default now()
);
create index if not exists kaia_multi_members_room on kaia_multi.members(room_id,seen_at);
create table if not exists kaia_multi.rounds (
 id uuid primary key, room_id uuid not null references kaia_multi.rooms(id) on delete cascade,
 mode text not null, starts_at timestamptz not null, ends_at timestamptz not null, completed boolean not null default false
);
create table if not exists kaia_multi.scores (
 round_id uuid not null references kaia_multi.rounds(id) on delete cascade,
 user_id uuid not null references auth.users(id) on delete cascade,
 display_name text not null, score integer not null default 0 check(score>=0),
 actions integer not null default 0, detail jsonb not null default '{}', finished boolean not null default false,
 last_event_at timestamptz, primary key(round_id,user_id)
);
create index if not exists kaia_multi_scores_user on kaia_multi.scores(user_id,round_id);
create table if not exists kaia_multi.events (
 id uuid primary key, round_id uuid not null references kaia_multi.rounds(id) on delete cascade,
 user_id uuid not null references auth.users(id) on delete cascade, created_at timestamptz not null default now()
);
create table if not exists kaia_multi.chat (
 id bigint generated always as identity primary key, room_id uuid not null references kaia_multi.rooms(id) on delete cascade,
 user_id uuid not null references auth.users(id) on delete cascade, display_name text not null,
 message text not null check(char_length(message) between 1 and 300), created_at timestamptz not null default now()
);
create index if not exists kaia_multi_chat_room on kaia_multi.chat(room_id,id desc);
create table if not exists kaia_multi.items (id text primary key, kind text not null, name text not null, points integer not null, min_cm real not null default 0, max_cm real not null default 12000);
create table if not exists kaia_multi.config (id text primary key, value jsonb not null);
alter table kaia_multi.rooms enable row level security;
alter table kaia_multi.members enable row level security;
alter table kaia_multi.rounds enable row level security;
alter table kaia_multi.scores enable row level security;
alter table kaia_multi.events enable row level security;
alter table kaia_multi.chat enable row level security;
alter table kaia_multi.items enable row level security;
alter table kaia_multi.config enable row level security;
revoke all on all tables in schema kaia_multi from public,anon,authenticated;

create or replace function kaia_multi.api(p_action text,p_data jsonb default '{}') returns jsonb
language plpgsql security definer set search_path='' as $$
declare
 u uuid:=auth.uid(); n text; r kaia_multi.rooms; m kaia_multi.members; s kaia_multi.scores; it kaia_multi.items;
 rid uuid; event_id uuid; now_at timestamptz:=clock_timestamp(); val jsonb; rows_out jsonb; pts integer:=0; amount integer; duration integer;
 mode_filter text; day_filter boolean; elapsed real; f jsonb; k text; p jsonb; obj jsonb; crop jsonb; b jsonb; defs jsonb;
 tool text; item text; xx integer; yy integer; ww integer; hh integer; rot integer; indoors boolean; idx integer; cost integer; wood integer; stone integer; growth integer;
begin
 if u is null then raise exception 'Đăng nhập để chơi cùng đạo hữu.' using errcode='28000'; end if;
 if jsonb_typeof(p_data)<>'object' or octet_length(p_data::text)>12000 then raise exception 'Dữ liệu không hợp lệ.'; end if;
 n:=coalesce(substring(auth.jwt()->>'email' from '^kaia\.([a-z0-9_]{3,24})@players\.kaiafishing\.example$'),'Đạo hữu '||left(u::text,6));
 if p_action='board' then
  update kaia_multi.rounds set completed=true where ends_at<=now_at and not completed;
  mode_filter:=coalesce(p_data->>'mode','all');day_filter:=coalesce((p_data->>'daily')::boolean,false);
  select coalesce(jsonb_agg(to_jsonb(q) order by q.total desc,q.display_name),'[]') into rows_out from (
   select sc.user_id,max(sc.display_name) as display_name,sum(case when mode_filter='all' then least(sc.score,10000) else sc.score end)::bigint as total,
   count(*)::integer as rounds,max(sc.score) as best
   from kaia_multi.scores sc join kaia_multi.rounds rd on rd.id=sc.round_id
   where rd.completed and (mode_filter='all' or rd.mode=mode_filter) and (not day_filter or rd.ends_at>date_trunc('day',now_at at time zone 'Asia/Ho_Chi_Minh') at time zone 'Asia/Ho_Chi_Minh')
   group by sc.user_id order by total desc,display_name limit 100
  ) q;return jsonb_build_object('board',rows_out,'server_time',now_at);
 end if;
 if p_action='list' then
  select coalesce(jsonb_agg(to_jsonb(q) order by q.updated_at desc),'[]') into rows_out from (
   select rr.code,rr.title,rr.mode,rr.phase,rr.updated_at,count(mm.user_id)::integer as players
   from kaia_multi.rooms rr join kaia_multi.members mm on mm.room_id=rr.id and mm.seen_at>now_at-interval '45 seconds'
   where rr.phase in ('waiting','results') group by rr.id having count(mm.user_id)<5 order by rr.updated_at desc limit 24
  ) q;return jsonb_build_object('rooms',rows_out);
 end if;
 perform pg_advisory_xact_lock(hashtext(u::text));
 select * into m from kaia_multi.members where user_id=u;
 if p_action='create' then
  if m.user_id is not null and m.seen_at>now_at-interval '45 seconds' then raise exception 'Đang ở một phòng. Rời phòng hiện tại trước.';end if;
  delete from kaia_multi.members where user_id=u;
  if coalesce(p_data->>'mode','fish') not in ('fish','bugs','mining','runner','cultivation','farm') then raise exception 'Minigame không hợp lệ.';end if;
  insert into kaia_multi.rooms(code,host_id,title,mode,location) values(upper(substr(replace(gen_random_uuid()::text,'-',''),1,6)),u,left(coalesce(nullif(trim(p_data->>'title'),''),'Đạo hội của '||n),48),coalesce(p_data->>'mode','fish'),case when p_data->>'location' in ('beach','boat','deep','camp','pool') then p_data->>'location' else 'beach' end) returning * into r;
  insert into kaia_multi.members(user_id,room_id,display_name) values(u,r.id,n);rid:=r.id;
 elsif p_action='join' then
  select * into r from kaia_multi.rooms where code=upper(trim(p_data->>'code')) for update;
  if r.id is null then raise exception 'Không tìm thấy mã phòng.';end if;
  if m.room_id is not null and m.room_id<>r.id and m.seen_at>now_at-interval '45 seconds' then raise exception 'Hãy rời phòng hiện tại trước.';end if;
  if r.phase='playing' and r.ends_at>now_at and (m.room_id is distinct from r.id or m.seen_at<now_at-interval '45 seconds') then raise exception 'Phòng đang thi đấu. Chờ lượt tiếp theo.';end if;
  if r.phase='playing' and r.ends_at<=now_at then update kaia_multi.rooms set phase='results' where id=r.id;update kaia_multi.rounds set completed=true where id=r.round_id;end if;
  delete from kaia_multi.members where room_id=r.id and seen_at<now_at-interval '45 seconds';
  if not exists(select 1 from kaia_multi.members where user_id=u and room_id=r.id) and (select count(*) from kaia_multi.members where room_id=r.id)>=5 then raise exception 'Phòng đã đủ 5 đạo hữu.';end if;
  insert into kaia_multi.members(user_id,room_id,display_name) values(u,r.id,n) on conflict(user_id) do update set room_id=excluded.room_id,display_name=excluded.display_name,seen_at=now_at,ready=false;
  rid:=r.id;
 else
  if m.user_id is null then return jsonb_build_object('room',null,'server_time',now_at);end if;
  rid:=m.room_id;select * into r from kaia_multi.rooms where id=rid for update;
 end if;
 select * into m from kaia_multi.members where user_id=u;
 select * into r from kaia_multi.rooms where id=rid for update;
 delete from kaia_multi.members where room_id=rid and user_id<>u and seen_at<now_at-interval '45 seconds';
 update kaia_multi.members set seen_at=now_at where user_id=u;
 if not exists(select 1 from kaia_multi.members where room_id=rid and user_id=r.host_id) then
  update kaia_multi.rooms set host_id=(select user_id from kaia_multi.members where room_id=rid order by joined_at,user_id limit 1) where id=rid returning * into r;
 end if;
 if r.phase='playing' and r.ends_at<=now_at then
  update kaia_multi.rooms set phase='results',updated_at=now_at where id=rid returning * into r;
  update kaia_multi.rounds set completed=true where id=r.round_id;
  update kaia_multi.scores set finished=true where round_id=r.round_id;
 end if;
 if p_action='leave' then
  delete from kaia_multi.members where user_id=u;
  if exists(select 1 from kaia_multi.members where room_id=rid) then
   if r.host_id=u then update kaia_multi.rooms set host_id=(select user_id from kaia_multi.members where room_id=rid order by joined_at,user_id limit 1),updated_at=now_at where id=rid;end if;
  else
   if r.round_id is not null then update kaia_multi.rounds set completed=true,ends_at=least(ends_at,now_at) where id=r.round_id;end if;
   update kaia_multi.rooms set phase='results',updated_at=now_at where id=rid;
  end if;
  return jsonb_build_object('room',null,'server_time',now_at);
 elsif p_action='ready' and r.phase<>'playing' then
  update kaia_multi.members set ready=coalesce((p_data->>'ready')::boolean,true) where user_id=u;
 elsif p_action='settings' then
  if r.host_id<>u or r.phase='playing' then raise exception 'Chỉ chủ phòng được đổi minigame trước lượt.';end if;
  if p_data->>'mode' not in ('fish','bugs','mining','runner','cultivation','farm') then raise exception 'Minigame không hợp lệ.';end if;
  update kaia_multi.rooms set mode=p_data->>'mode',phase='waiting',location=case when p_data->>'location' in ('beach','boat','deep','camp','pool') then p_data->>'location' else location end,updated_at=now_at where id=rid;
  update kaia_multi.members set ready=false where room_id=rid;
 elsif p_action='start' then
  if r.host_id<>u then raise exception 'Chỉ chủ phòng được bắt đầu.';end if;
  if r.phase='playing' then raise exception 'Lượt đang diễn ra.';end if;
  if exists(select 1 from kaia_multi.members where room_id=rid and not ready) then raise exception 'Chờ tất cả đạo hữu sẵn sàng.';end if;
  duration:=case r.mode when 'fish' then 120 when 'bugs' then 90 when 'mining' then 90 when 'runner' then 120 when 'cultivation' then 90 else 180 end;
  update kaia_multi.rooms set phase='playing',round_id=gen_random_uuid(),starts_at=now_at+interval '5 seconds',ends_at=now_at+make_interval(secs=>duration+5),seed=floor(random()*2147483647),farm=case when mode='farm' then (select value from kaia_multi.config where id='farm') else null end,updated_at=now_at where id=rid returning * into r;
  if r.mode='farm' then update kaia_multi.rooms set farm=jsonb_set(jsonb_set(farm,'{started}',to_jsonb(extract(epoch from r.starts_at)*1000)),'{regrowAt}',to_jsonb(extract(epoch from r.starts_at)*1000)) where id=rid returning * into r;end if;
  insert into kaia_multi.rounds(id,room_id,mode,starts_at,ends_at) values(r.round_id,r.id,r.mode,r.starts_at,r.ends_at);
  insert into kaia_multi.scores(round_id,user_id,display_name) select r.round_id,user_id,display_name from kaia_multi.members where room_id=rid;
  update kaia_multi.members set ready=false,pose='{}' where room_id=rid;
 elsif p_action='pulse' then
  val:=coalesce(p_data->'pose','{}');if jsonb_typeof(val)='object' and octet_length(val::text)<4096 then update kaia_multi.members set pose=val where user_id=u;end if;
 elsif p_action='chat' then
  if exists(select 1 from kaia_multi.chat where user_id=u and created_at>now_at-interval '2 seconds') then raise exception 'Chờ 2 giây trước khi nhắn tiếp.';end if;
  insert into kaia_multi.chat(room_id,user_id,display_name,message) values(rid,u,n,left(trim(p_data->>'message'),300));
 elsif p_action in ('event','farm') then
  if exists(select 1 from kaia_multi.events where id=(p_data->>'event')::uuid and user_id=u and round_id=r.round_id and round_id=(p_data->>'round')::uuid) then p_action:='snapshot';
  else
  if r.phase<>'playing' or now_at<r.starts_at or now_at>=r.ends_at then raise exception 'Lượt thi đấu chưa bắt đầu hoặc đã kết thúc.';end if;
  if (p_data->>'round')::uuid is distinct from r.round_id then raise exception 'Lượt thi đấu đã thay đổi.';end if;
  select * into s from kaia_multi.scores where round_id=r.round_id and user_id=u for update;
  if s.user_id is null then raise exception 'Không tham gia lượt này.';end if;
  event_id:=(p_data->>'event')::uuid;
  if event_id is null then raise exception 'Thiếu mã sự kiện.';end if;
  if exists(select 1 from kaia_multi.events where id=event_id and user_id=u and round_id=r.round_id) then p_action:='snapshot';
  else
   if s.finished then raise exception 'Đã hoàn tất lượt này.';end if;
   if exists(select 1 from kaia_multi.events where id=event_id) then raise exception 'Mã sự kiện không hợp lệ.';end if;
   if s.last_event_at>now_at-interval '250 milliseconds' then raise exception 'Thao tác quá nhanh.';end if;
   elapsed:=extract(epoch from now_at-r.starts_at);
   if p_action='event' then
    if r.mode in ('fish','bugs') then
     select * into it from kaia_multi.items where id=p_data->>'item' and kind=r.mode;
     if it.id is null then raise exception 'Sinh vật không hợp lệ.';end if;
     if r.mode='fish' and (p_data->>'cm' is null or (p_data->>'cm')::real not between it.min_cm and it.max_cm or s.last_event_at>now_at-interval '2 seconds') then raise exception 'Lượt câu không hợp lệ.';end if;
     pts:=it.points;val:=jsonb_build_object('item',it.id,'name',it.name,'cm',p_data->'cm');
    elsif r.mode='mining' then amount:=least(6,greatest(1,(p_data->>'amount')::integer));pts:=amount*12;val:=jsonb_build_object('ore',amount);
    elsif r.mode='runner' then
     amount:=greatest(0,(p_data->>'distance')::integer);if amount>ceil(elapsed*175+10) or amount>25000 then raise exception 'Quãng đường không hợp lệ.';end if;
     pts:=greatest(0,amount-s.score);val:=jsonb_build_object('distance',amount);update kaia_multi.scores set finished=coalesce((p_data->>'finished')::boolean,false) where round_id=r.round_id and user_id=u;
    elsif r.mode='cultivation' then
     amount:=least(1000,greatest(0,(p_data->>'progress')::integer));if amount>280+ceil(elapsed*112) then raise exception 'Linh lực không hợp lệ.';end if;
     pts:=greatest(0,amount-s.score);val:=jsonb_build_object('progress',amount);update kaia_multi.scores set finished=coalesce((p_data->>'finished')::boolean,false) where round_id=r.round_id and user_id=u;
    else raise exception 'Dùng thao tác nông trại chung.';end if;
   else
    if r.mode<>'farm' then raise exception 'Không ở nông trại chung.';end if;
    f:=r.farm;tool:=p_data->>'tool';item:=p_data->>'item';xx:=coalesce((p_data->>'x')::integer,0);yy:=coalesce((p_data->>'y')::integer,0);k:=xx||','||yy;p:=f#>array['plots',k];obj:=f#>array['objects',k];indoors:=coalesce((p_data->>'inside')::boolean,false);rot:=coalesce((p_data->>'rotation')::integer,0);
    select value into defs from kaia_multi.config where id='farm_defs';select value into crop from jsonb_array_elements(defs->'crops') where value->>'id'=coalesce(item,'carrot');
    if tool in ('dig','seed','water','harvest','hand','axe','pick','build','remove') then
     if xx<1 or yy<1 or xx>=33 or yy>=22 or (not indoors and (xx<7 and yy>14 and yy<21 or xx between 5 and 9 and yy between 5 and 8)) then raise exception 'Ô nằm ngoài nông trại.';end if;
     if abs(coalesce((m.pose->>'x')::real,816)/48-(xx+.5))>4 or abs(coalesce((m.pose->>'y')::real,864)/48-(yy+.5))>4 then raise exception 'Đi lại gần vị trí thao tác.';end if;
    end if;
    if tool='dig' then
     if obj is not null or p is not null or exists(select 1 from jsonb_array_elements(f->'buildings') bb where xx>=(bb->>'x')::int and yy>=(bb->>'y')::int and xx<(bb->>'x')::int+(bb->>'w')::int and yy<(bb->>'y')::int+(bb->>'h')::int) then raise exception 'Ô này đã có vật cản.';end if;
     f:=jsonb_set(f,array['plots',k],'{}');pts:=2;
    elsif tool='seed' then
     if p is null or p?'crop' or crop is null or coalesce((f#>>array['seeds',item])::int,0)<1 then raise exception 'Cần luống trống và hạt giống.';end if;
     f:=jsonb_set(f,array['seeds',item],to_jsonb((f#>>array['seeds',item])::int-1));f:=jsonb_set(f,array['plots',k],jsonb_build_object('crop',item,'growth',0,'waterDay',0));pts:=5;
    elsif tool='water' then
     if p is null or (p->>'waterDay')::int=(f->>'day')::int then raise exception 'Luống đã được tưới hoặc chưa cuốc.';end if;
     f:=jsonb_set(f,array['plots',k,'waterDay'],f->'day');pts:=3;
    elsif tool in ('harvest','hand') then
     select value into crop from jsonb_array_elements(defs->'crops') where value->>'id'=p->>'crop';
     if crop is null or (p->>'growth')::int<(crop->>'days')::int then raise exception 'Cây chưa tới vụ thu hoạch.';end if;
     item:=crop->>'id';f:=jsonb_set(f,array['produce',item],to_jsonb(coalesce((f#>>array['produce',item])::int,0)+1));f:=jsonb_set(f,array['plots',k],'{}');pts:=20+(crop->>'days')::int*10;
    elsif tool in ('axe','pick') then
     if obj is null or (tool='axe' and obj->>'type'<>'tree') or (tool='pick' and obj->>'type'<>'rock') then raise exception 'Chọn đúng dụng cụ.';end if;
     amount:=(obj->>'hp')::int-1;if amount>0 then f:=jsonb_set(f,array['objects',k,'hp'],to_jsonb(amount));else item:=case tool when 'axe' then 'wood' else 'stone' end;amount:=case tool when 'axe' then 12 else 9 end;f:=jsonb_set(f,array[item],to_jsonb((f->>item)::int+amount));f:=jsonb_set(f,'{objects}',(f->'objects')-k);pts:=15;end if;
    elsif tool='sleep' then
     amount:=(f->>'day')::int+1;f:=jsonb_set(f,'{day}',to_jsonb(amount));
     for k,p in select key,value from jsonb_each(f->'plots') loop if p?'crop' and coalesce((p->>'waterDay')::int,0)>0 then f:=jsonb_set(f,array['plots',k,'growth'],to_jsonb(coalesce((p->>'growth')::int,0)+1));f:=jsonb_set(f,array['plots',k,'waterDay'],'0');end if;end loop;
     f:=jsonb_set(f,'{energy}','100');f:=jsonb_set(f,'{offset}',to_jsonb((amount-1)*240000));
    elsif tool in ('seed_buy','material') then
     if tool='seed_buy' then if crop is null then raise exception 'Hạt không hợp lệ.';end if;cost:=(crop->>'seed')::int*5;f:=jsonb_set(f,array['seeds',item],to_jsonb(coalesce((f#>>array['seeds',item])::int,0)+5));
     else if item not in ('wood','stone') then raise exception 'Vật liệu không hợp lệ.';end if;cost:=case item when 'wood' then 40 else 45 end;f:=jsonb_set(f,array[item],to_jsonb((f->>item)::int+10));end if;
     if (f->>'coins')::int<cost then raise exception 'Quỹ chung không đủ tiền.';end if;f:=jsonb_set(f,'{coins}',to_jsonb((f->>'coins')::int-cost));
    elsif tool='sell' then
     amount:=0;for crop in select value from jsonb_array_elements(defs->'crops') loop item:=crop->>'id';amount:=amount+coalesce((f#>>array['produce',item])::int,0)*(crop->>'sell')::int;end loop;
     f:=jsonb_set(f,'{coins}',to_jsonb((f->>'coins')::int+amount));f:=jsonb_set(f,'{produce}','{}');
    elsif tool='build' then
     select value into b from jsonb_array_elements(defs->'buildings') where value->>'id'=item;
     if b is null or rot not in (0,1) or coalesce((b->>'inside')::boolean,false)<>indoors or (indoors and (f->>'houseLevel')::int=0) then raise exception 'Công trình không hợp lệ.';end if;
     ww:=(b->>case when rot=1 then 'h' else 'w' end)::int;hh:=(b->>case when rot=1 then 'w' else 'h' end)::int;
     if xx+ww>(case when indoors then 11 else 33 end) or yy+hh>(case when indoors then 8 else 22 end) or (item='house' and (f->>'houseLevel')::int>0) then raise exception 'Không thể xây tại đây.';end if;
     for idx in 0..ww*hh-1 loop k:=(xx+idx%ww)||','||(yy+idx/ww);if not indoors and ((xx+idx%ww<7 and yy+idx/ww between 15 and 20) or (xx+idx%ww between 5 and 9 and yy+idx/ww between 5 and 8) or (xx+idx%ww=17 and yy+idx/ww>=20) or f#>array['objects',k] is not null or f#>>array['plots',k,'crop'] is not null) then raise exception 'Vị trí bị chắn.';end if;end loop;
     item:=case when indoors then 'furniture' else 'buildings' end;
     if exists(select 1 from jsonb_array_elements(f->item) bb where xx<(bb->>'x')::int+(bb->>'w')::int and xx+ww>(bb->>'x')::int and yy<(bb->>'y')::int+(bb->>'h')::int and yy+hh>(bb->>'y')::int) then raise exception 'Công trình trùng nhau.';end if;
     cost:=(b->>'coins')::int;wood:=(b->>'wood')::int;stone:=(b->>'stone')::int;
     if (f->>'coins')::int<cost or (f->>'wood')::int<wood or (f->>'stone')::int<stone then raise exception 'Quỹ chung thiếu tài nguyên.';end if;
     f:=jsonb_set(f,'{coins}',to_jsonb((f->>'coins')::int-cost));f:=jsonb_set(f,'{wood}',to_jsonb((f->>'wood')::int-wood));f:=jsonb_set(f,'{stone}',to_jsonb((f->>'stone')::int-stone));
     f:=jsonb_set(f,array[item],(f->item)||jsonb_build_array(jsonb_build_object('type',b->>'id','x',xx,'y',yy,'w',ww,'h',hh,'rotation',rot)));
     if b->>'id'='house' then f:=jsonb_set(f,'{houseLevel}','1');f:=jsonb_set(f,'{furniture}','[{"type":"bed","x":2,"y":2,"w":2,"h":1},{"type":"chest","x":8,"y":2,"w":1,"h":1}]');end if;pts:=case when b->>'id' in ('house','barn','well') then 60 else 5 end;
    elsif tool='remove' then
     item:=case when indoors then 'furniture' else 'buildings' end;select ordinality::int-1,value into idx,b from jsonb_array_elements(f->item) with ordinality where xx>=(value->>'x')::int and yy>=(value->>'y')::int and xx<(value->>'x')::int+(value->>'w')::int and yy<(value->>'y')::int+(value->>'h')::int limit 1;
     if b is null then raise exception 'Không có công trình.';end if;f:=jsonb_set(f,array[item],(f->item)-idx);if b->>'type'='house' then f:=jsonb_set(f,'{houseLevel}','0');f:=jsonb_set(f,'{furniture}','[]');end if;
    elsif tool='upgrade' then
     amount:=(f->>'houseLevel')::int;if amount not in (1,2) or (f->>'coins')::int<amount*800 or (f->>'wood')::int<amount*80 or (f->>'stone')::int<amount*50 then raise exception 'Chưa đủ tài nguyên nâng nhà.';end if;
     f:=jsonb_set(f,'{coins}',to_jsonb((f->>'coins')::int-amount*800));f:=jsonb_set(f,'{wood}',to_jsonb((f->>'wood')::int-amount*80));f:=jsonb_set(f,'{stone}',to_jsonb((f->>'stone')::int-amount*50));f:=jsonb_set(f,'{houseLevel}',to_jsonb(amount+1));pts:=80;
    else raise exception 'Thao tác nông trại không hợp lệ.';end if;
    update kaia_multi.rooms set farm=f where id=rid;val:=jsonb_build_object('tool',tool);
   end if;
   insert into kaia_multi.events(id,round_id,user_id) values(event_id,r.round_id,u);
   update kaia_multi.scores set score=score+pts,actions=actions+1,detail=val,last_event_at=now_at where round_id=r.round_id and user_id=u;
  end if;
  end if;
 elsif p_action='finish' and r.phase='playing' and now_at>=r.starts_at then
  update kaia_multi.scores set finished=true where round_id=r.round_id and user_id=u;
 elsif p_action not in ('snapshot','create','join','start','settings','ready','pulse','chat') then raise exception 'Yêu cầu không hợp lệ.';
 end if;
 select * into r from kaia_multi.rooms where id=rid;
 if r.phase='playing' and now_at>=r.starts_at and not exists(select 1 from kaia_multi.scores sc join kaia_multi.members mm on mm.user_id=sc.user_id and mm.room_id=rid where sc.round_id=r.round_id and not sc.finished) then
  update kaia_multi.rooms set phase='results',ends_at=now_at,updated_at=now_at where id=rid returning * into r;update kaia_multi.rounds set completed=true,ends_at=now_at where id=r.round_id;
 end if;
 return jsonb_build_object('server_time',now_at,'room',to_jsonb(r)-'created_at','members',coalesce((select jsonb_agg(to_jsonb(mm) order by mm.joined_at,mm.user_id) from kaia_multi.members mm where room_id=rid),'[]'),
 'scores',coalesce((select jsonb_agg(to_jsonb(sc) order by sc.score desc,sc.display_name) from kaia_multi.scores sc where round_id=r.round_id),'[]'),
 'chat',coalesce((select jsonb_agg(to_jsonb(cc) order by cc.id) from (select * from kaia_multi.chat where room_id=rid order by id desc limit 30) cc),'[]'));
end;
$$;
revoke all on function kaia_multi.api(text,jsonb) from public,anon;
grant execute on function kaia_multi.api(text,jsonb) to authenticated;
create or replace function public.kaia_party(p_action text,p_data jsonb default '{}') returns jsonb language sql security invoker set search_path='' as $$ select kaia_multi.api(p_action,p_data); $$;
revoke all on function public.kaia_party(text,jsonb) from public,anon;
grant execute on function public.kaia_party(text,jsonb) to authenticated;

create or replace function kaia_multi.channel_access(topic text,sending boolean) returns boolean language sql stable security definer set search_path='' as $$
 select auth.uid() is not null and split_part(topic,':',1)='kaia-v24' and exists(select 1 from kaia_multi.members me join kaia_multi.members peer on peer.room_id=me.room_id where me.user_id=auth.uid() and me.room_id::text=split_part(topic,':',2) and peer.user_id::text=split_part(topic,':',3) and me.seen_at>now()-interval '45 seconds' and peer.seen_at>now()-interval '45 seconds' and (not sending or peer.user_id=auth.uid()));
$$;
revoke all on function kaia_multi.channel_access(text,boolean) from public,anon;
grant execute on function kaia_multi.channel_access(text,boolean) to authenticated;
create policy kaia_v24_receive on realtime.messages for select to authenticated using (extension='broadcast' and kaia_multi.channel_access((select realtime.topic()),false));
create policy kaia_v24_send on realtime.messages for insert to authenticated with check (extension='broadcast' and kaia_multi.channel_access((select realtime.topic()),true));
