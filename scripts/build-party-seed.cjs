'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),upgrade=fs.readFileSync(path.join(root,'upgrade.js'),'utf8'),catalog=require('../fish-catalog.js'),life=require('../expansion-core.js');
function array(source,name){const begin=source.indexOf('const '+name+' = [');if(begin<0)throw Error('Missing '+name);const start=source.indexOf('[',begin),end=source.indexOf('];',start);return vm.runInNewContext('('+source.slice(start,end+1)+')');}
const original=array(html,'FISH_DB'),bugs=array(html,'BUGS_DB'),extra=JSON.parse(upgrade.match(/FISH_DB\.push\(\.\.\.(\[.*\])\);/)[1]),trash=[...original,...extra].filter(f=>f.rarity==='trash'),fish=[...catalog.fish,...trash],rarity={trash:1,common:12,uncommon:28,rare:65,vip:150,legendary:280,epic:450,mythic:650,supreme:900};
const q=v=>"'"+String(v).replaceAll("'","''")+"'";
const items=[...fish.map(f=>[f.id,'fish',f.name,rarity[f.rarity]+(f.shadow||1)*5,f.minCm,Math.ceil(f.maxCm+(f.maxCm-f.minCm)*.04)]),...bugs.map(f=>[f.id,'bugs',f.name,rarity[f.rarity],0,0])];
const state={stars:2000};const farm=life.ensureFarm(state);Object.assign(farm,{wood:250,stone:180,coins:2000,energy:100,started:Date.now(),regrowAt:Date.now(),seeds:Object.fromEntries(life.crops.map(c=>[c.id,30]))});
const defs={crops:life.crops,buildings:life.buildings};
const sql='insert into kaia_multi.items(id,kind,name,points,min_cm,max_cm) values\n'+items.map(row=>'('+row.map(v=>typeof v==='number'?v:q(v)).join(',')+')').join(',\n')+'\non conflict(id) do update set name=excluded.name,points=excluded.points,min_cm=excluded.min_cm,max_cm=excluded.max_cm;\n'+
"insert into kaia_multi.config(id,value) values ('farm',"+q(JSON.stringify(farm))+"::jsonb),('farm_defs',"+q(JSON.stringify(defs))+"::jsonb) on conflict(id) do update set value=excluded.value;\n";
fs.writeFileSync(path.join(root,'party-seed.sql'),sql);console.log(JSON.stringify({items:items.length,fish:fish.length,bugs:bugs.length,bytes:sql.length}));
