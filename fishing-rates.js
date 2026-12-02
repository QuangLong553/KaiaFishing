'use strict';
(()=>{
function boostLarge(weights,pool,extra=.01){const total=weights.reduce((a,b)=>a+b,0),large=weights.reduce((sum,w,i)=>sum+(pool[i].shadow>=5?w:0),0);if(!total||!large||large>=total)return weights.slice();const p=large/total,target=Math.min(1,p+Math.max(0,extra));return weights.map((w,i)=>w*(pool[i].shadow>=5?target/p:(1-target)/(1-p)));}
function shareSpecies(weights,pool){const groups=new Map(),key=f=>f.rarity+':'+f.shadow;for(const f of pool){const k=key(f),g=groups.get(k)||{total:0,original:0};g.total++;if(f.series!=='qut-kaggle')g.original++;groups.set(k,g);}return weights.map((w,i)=>{const g=groups.get(key(pool[i]));return w*Math.max(1,g.original)/g.total;});}
const api={boostLarge,shareSpecies};if(typeof module==='object'&&module.exports)module.exports=api;else window.KaiaFishingRates=api;
})();
