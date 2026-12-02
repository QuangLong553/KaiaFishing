'use strict';
(() => {
const rank={trash:0,common:1,uncommon:2,rare:3,vip:4,legendary:5,epic:6,mythic:7,supreme:8};
function compare(a,b){return (rank[a.rarity]??99)-(rank[b.rarity]??99)||(a.shadow||0)-(b.shadow||0)||(a.maxCm||0)-(b.maxCm||0)||a.name.localeCompare(b.name,'vi')||a.id.localeCompare(b.id);}
function sorted(items){return [...items].sort(compare);}
const node=typeof module==='object'&&module.exports,source=node?require('./assets/v21/catalog.json'):(window.KaiaFishData||{}),extra=node?require('./assets/v23/catalog.json'):(window.KaiaFishExpansion||{}),baseFish=sorted(source.fish||[]),fish=sorted([...baseFish,...(extra.fish||[])]),legacy=source.legacy||{},byId=new Map(fish.map(f=>[f.id,f])),paths=new Set(fish.map(f=>f.asset||'./assets/v21/fish/'+f.id+'.webp'));
function resolve(id){return byId.get(id)||byId.get(legacy[id]?.id)||null;}
function asset(id){if(paths.has(id))return id;const f=resolve(id);return f?f.asset||'./assets/v21/fish/'+f.id+'.webp':'';}
function scaled(cm,old,f){const n=Number(cm);if(!Number.isFinite(n))return 0;const p=old.maxCm>old.minCm?(n-old.minCm)/(old.maxCm-old.minCm):.5;return Math.round((f.minCm+(f.maxCm-f.minCm)*Math.max(0,Math.min(1.04,p)))*10)/10;}
function migrate(state){if(!state||state.fishCatalogVersion>=21)return state;state.book=state.book||{};const archive=state.fishLegacy&&typeof state.fishLegacy==='object'?state.fishLegacy:{book:{}};archive.book=archive.book||{};
 for(const [id,old]of Object.entries(legacy)){const rec=state.book[id],f=byId.get(old.id);if(!rec||!f)continue;archive.book[id]={...rec};const target=state.book[f.id]||(state.book[f.id]={count:0,maxCm:0,crown:false});target.count=Math.max(0,Math.floor(Number(target.count)||0))+Math.max(0,Math.floor(Number(rec.count)||0));target.maxCm=Math.max(Number(target.maxCm)||0,scaled(rec.maxCm,old,f));target.crown=!!(target.crown||rec.crown);delete state.book[id];}
 for(const key of ['bag','aquarium'])for(const item of state[key]||[]){const old=legacy[item.fishId],f=resolve(item.fishId);if(!f)continue;if(old){item.legacyFishId=item.legacyFishId||item.fishId;item.cm=scaled(item.cm,old,f);}Object.assign(item,{fishId:f.id,name:f.name,emoji:f.emoji,shadow:f.shadow,rarity:f.rarity});}
 if(Object.keys(archive.book).length)state.fishLegacy=archive;state.fishCatalogVersion=21;return state;}
function replace(catalog){const trash=catalog.filter(f=>f.rarity==='trash');catalog.splice(0,catalog.length,...sorted([...trash,...fish.map(f=>({...f,locs:[...f.locs]}))]));return catalog;}
const api={rank,compare,sorted,baseFish,fish,legacy,resolve,asset,migrate,replace};
if(typeof module==='object'&&module.exports)module.exports=api;else window.KaiaFishCatalog=api;
})();
