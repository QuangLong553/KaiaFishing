'use strict';
(()=>{
const fishCatalog=typeof module==='object'&&module.exports?require('./fish-catalog.js'):window.KaiaFishCatalog;
function parse(raw){try{const s=typeof raw==='string'?JSON.parse(raw):raw;return s&&typeof s==='object'&&!Array.isArray(s)?s:null;}catch{return null;}}
function revision(s){return Math.max(0,Math.floor(Number(s?.__save?.revision)||0));}
function stamp(s,now=Date.now()){s.__save={revision:revision(s)+1,updatedAt:Math.max(Number(s.__save?.updatedAt)||0,now)};return s;}
function choose(local,remote){local=parse(local);remote=parse(remote);if(!local)return {state:remote,source:remote?'cloud':'new',upload:false};if(!remote)return {state:local,source:'local',upload:true};const a=revision(local),b=revision(remote),newer=a>b||(a===b&&a>0&&(Number(local.__save?.updatedAt)||0)>(Number(remote.__save?.updatedAt)||0));return newer?{state:local,source:'local',upload:true}:{state:remote,source:'cloud',upload:false};}
function retryDelay(attempt){return [2000,5000,10000,30000][Math.min(3,Math.max(0,Math.floor(attempt)))];}
function normalize(state,defaults){const out=Object.assign(defaults(),parse(state)||{});for(const k of ['stars','gems','dailyCasts','cultivation'])out[k]=Math.max(0,Number.isFinite(Number(out[k]))?Math.floor(Number(out[k])):0);out.cultivation=Math.min(90,out.cultivation);for(const k of ['bag','aquarium','clothesOwned'])if(!Array.isArray(out[k]))out[k]=[];for(const k of ['book','baits','materials','ownedRods','outfit','pet'])if(!out[k]||typeof out[k]!=='object'||Array.isArray(out[k]))out[k]=defaults()[k];if(!out.ownedRods.wooden)out.ownedRods.wooden={dur:338,durVersion:2,attrs:[]};if(!out.ownedRods[out.equippedRod])out.equippedRod='wooden';return fishCatalog?fishCatalog.migrate(out):out;}
const api={parse,revision,stamp,choose,retryDelay,normalize};if(typeof module==='object'&&module.exports)module.exports=api;else window.KaiaSaveCore=api;
})();
