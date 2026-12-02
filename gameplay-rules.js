'use strict';
(()=>{
const WORLD_DAY_MS=1440000;
function refreshDaily(state,now=Date.now()){
 const day=Math.floor(now/WORLD_DAY_MS);
 if(!Number.isInteger(state.dailyCastDay)){state.dailyCastDay=day;return false;}
 if(day<=state.dailyCastDay)return false;
 state.dailyCastDay=day;state.dailyCasts=0;return true;
}
function selectedBait(state){const id=state.baitId;return id!=='normal'&&Number(state.baits?.[id])>0?id:'normal';}
function consumeBait(state,id){if(id==='normal')return {spent:false,exhausted:false};const count=Math.max(0,Math.floor(Number(state.baits?.[id])||0));if(!count)return {spent:false,exhausted:false};state.baits[id]=count-1;if(state.baits[id]===0&&state.baitId===id)state.baitId='normal';return {spent:true,exhausted:state.baits[id]===0};}
function validCell(x,y){return Number.isInteger(x)&&Number.isInteger(y)&&Number.isFinite(x+y);}
function canFishKey({key,repeat=false,form=false,busy=false,island=false,expedition=false,activity=false}){return key==='Space'&&!repeat&&!form&&!busy&&!island&&!expedition&&!activity;}
function petWait(pet,now=Date.now()){return Number.isFinite(pet?.careAt)?Math.max(0,Math.ceil((pet.careAt+30000-now)/1000)):0;}
function petCare(pet,now=Date.now()){if(!pet||petWait(pet,now)>0)return false;pet.careAt=now;return true;}
function blocked(){if(typeof document==='undefined')return false;return !!window.KaiaNavigation?.busy||!!window.KaiaJourney?.busy||!!document.querySelector('#spiritPanel.open')||['bagModal','catchModal','locModal'].some(id=>{const n=document.getElementById(id);return n&&!n.classList.contains('hidden');})||!!window.KaiaUI?.busy();}
const api={WORLD_DAY_MS,refreshDaily,selectedBait,consumeBait,validCell,canFishKey,petWait,petCare,blocked};
if(typeof module==='object'&&module.exports)module.exports=api;else window.KaiaRules=api;
})();
