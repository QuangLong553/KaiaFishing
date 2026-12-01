'use strict';
(() => {
const bar=document.createElement('div');bar.id='lifePortalBar';bar.innerHTML='<button data-life="island">Khám phá tiên đảo</button><button data-life="runner">Bách Yêu Cổ Lộ</button><button data-life="farm">Thanh Vân Trang</button>';document.body.append(bar);
let active=null,opening=false;
function close(returnAllowed=false){if(active){const old=active;active=null;old.close(returnAllowed);}}
async function open(mode){if(mode==='island'){window.KaiaOpenIsland?.('hub');return;}if(opening||active||window.KaiaUI.busy())return;opening=true;try{await window.KaiaExpansionArt.ready;cancelCast('');$('catchModal').classList.add('hidden');$('bagModal').classList.add('hidden');$('locModal').classList.add('hidden');switchMode('fish');const factory=mode==='runner'?window.KaiaRunnerMode:window.KaiaFarmMode;active=factory({getState:()=>state,onTravel:id=>{close(false);window.KaiaOpenIsland?.(id);},save:()=>{saveState();updateHUD();},onClose:returnAllowed=>{active=null;updateHUD();if(returnAllowed&&window.KaiaReturnToHub)window.KaiaReturnToHub();}});}finally{opening=false;}}
for(const b of bar.children)b.onclick=()=>open(b.dataset.life);
window.KaiaExpeditions={open,close,get active(){return active;}};
const worldBackground=window.KaiaWorld.background;window.KaiaWorld.background=function(c,w,h,y,loc,info,t){worldBackground(c,w,h,y,loc,info,t);window.KaiaSky?.draw(c,w,h,t,'fishing',y*.8);const E=window.KaiaEnvironment;E.water(c,{x:0,y,w,h:h-y},E.time(),info);const tree=loc==='pool'?'tk.cay-anh-dao-sc':loc==='deep'?'tk.cay-co-thu-sc':'tk.cay-thong-sc';const house=loc==='boat'?'tk.nha-ren-sc':'tk.nha-dan-2-sc';E.objectShadow(c,{art:tree,kind:'tree',x:28,y:y-8,w:110,h:160},info);E.objectShadow(c,{art:house,kind:'building',x:w*.84,y:y-8,w:100,h:108},info);window.KaiaExpansionArt.draw(c,tree,28,y-8,110,160,t);window.KaiaExpansionArt.draw(c,house,w*.84,y-8,100,108,t);};
const beforeScene=renderScene;renderScene=function(){beforeScene();if(!active&&!document.hidden&&fishState.phase==='idle')window.KaiaExpansionArt.particles(ctx,W,H,waveTime,state.isNight?'fireflies':'petals');};
const aliases={goby:'fish_thiet_giap_tuc_ngu',carp:'fish_hac_lan_thao_ngu',dragon:'fish_loi_dinh_thuy_long',catfish:'fish_thanh_ngoc_tam_ngu',electric:'fish_loi_dien_man_ngu',shark:'fish_kim_giap_megalodon',koi:'fish_linh_ly_ngu',hydra:'fish_cuu_vi_yeu_ngu',arapaima:'fish_hoang_kim_hai_tuong',kun:'fish_thai_co_con_bang',leviathan:'fish_ma_uyen_cu_kinh'};
for(const f of FISH_DB)if(f.family)window.KaiaAssets.alias(f.id,aliases[f.family]);
$('tabModeKaia').addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();window.KaiaOpenIsland?.('hub');},{capture:true});
document.title='Kaia Fishing — Vân Tiêu Giới V20';
})();
