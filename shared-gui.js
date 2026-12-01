'use strict';
(()=>{
const E=window.KaiaEnvironment,header=document.createElement('header');header.id='kaiaSharedHUD';header.setAttribute('aria-label','Giao diện chung Vân Tiêu Giới');
const links=[['atlas','map','Bản đồ','Bản đồ thế giới'],['journal','book','Sổ tay','Sổ tay hành trình'],['hub','home','Sảnh','Về Sảnh Đạo Hữu'],['fishing','fish','Câu cá','Trở lại câu cá'],['account','account','Tài khoản','Tài khoản']];
header.innerHTML='<div class="world-place"><small>VÂN TIÊU GIỚI</small><b data-place></b></div><div class="world-clock" aria-label="Thời gian và thời tiết"><b data-time></b><span data-weather></span></div><div class="world-wallet" aria-label="Tiền và kim cương"><span>💵 <b data-coins></b></span><span>💎 <b data-gems></b></span></div><nav aria-label="Điều hướng chung">'+links.map(([id,icon,label,title])=>'<button type="button" data-world="'+id+'" aria-label="'+title+'" title="'+title+'"><img src="./assets/ui14/'+icon+'.webp" alt=""><span>'+label+'</span></button>').join('')+'</nav>';
document.body.append(header);document.body.classList.add('shared-world-ui');
const active=()=>window.KaiaExpeditions?.active||window.KaiaIslandCurrent?.();
function focusGame(){(active()?.root.querySelector('canvas')||$('gameCanvas'))?.focus({preventScroll:true});}
function closeMaps(){window.KaiaIslandCurrent?.()?.close();window.KaiaExpeditions?.close(false);}
function socialView(name){let a=active();if(!a){window.KaiaOpenIsland('hub');a=active();}a?.social[name]();}
header.addEventListener('click',event=>{const b=event.target.closest('[data-world]');if(!b)return;switch(b.dataset.world){case'atlas':socialView('atlas');break;case'journal':if(!window.KaiaJourney?.open())socialView('journal');break;case'hub':window.KaiaOpenIsland('hub');break;case'fishing':closeMaps();switchMode('fish');cancelCast('');break;case'account':closeMaps();$('accountBtn').click();break;}refresh();if(!window.KaiaJourney?.busy&&!active()?.social?.busy&&!$('spiritPanel').classList.contains('open'))focusGame();});
const fields=Object.fromEntries(['place','time','weather','coins','gems'].map(k=>[k,header.querySelector('[data-'+k+']')]));
function set(key,value){if(fields[key].textContent!==String(value))fields[key].textContent=value;}
function refresh(){const a=active(),info=E.current(),legacy=!$('kaiaOverlay').classList.contains('hidden'),legacyTab=document.querySelector('.act-tab.active'),mode=a?.region||(a?.farm?'farm':a?.model?'runner':legacy?'activity':'fishing'),place=a?.region?(window.KaiaRegions.defs[a.region]?.name||'Sảnh Đạo Hữu'):a?.farm?(a.inside?'Động Phủ · Thanh Vân Trang':'Thanh Vân Trang'):a?.model?'Bách Yêu Cổ Lộ':legacy?({bugs:'Linh Trùng Cốc',mining:'Huyền Khoáng Động',home:'Động Phủ'}[currentAct]||legacyTab?.textContent.trim()||'Tiên đảo'):LOCATIONS.find(l=>l.id===state.locId)?.name||'Câu cá';
 set('place',place);set('time',(info.night?'☾ ':'☀ ')+info.time);set('weather',info.icon+' '+info.name);set('coins',Math.floor(state.stars||0).toLocaleString('vi-VN'));set('gems',Math.floor(state.gems||0).toLocaleString('vi-VN'));header.dataset.mode=mode;header.dataset.weather=info.key;
 const blocked=!!window.KaiaJourney?.busy||!!document.querySelector('#cvOverlay')||!!a?.social?.busy||!!a?.root.querySelector('.life-panel:not([hidden]),#klBag:not([hidden])')||window.KaiaGlobalControls?.inventoryOpen()||window.KaiaUI.busy()||$('spiritPanel').classList.contains('open');header.hidden=blocked;document.body.classList.toggle('world-dialog-open',blocked);document.body.dataset.worldMode=mode;
 for(const b of header.querySelectorAll('[data-world]'))b.setAttribute('aria-current',(b.dataset.world==='hub'&&mode==='hub')||(b.dataset.world==='fishing'&&mode==='fishing')?'page':'false');window.KaiaJourney?.hud(header);
}
refresh();setInterval(refresh,200);window.KaiaSharedGUI={refresh,focusGame,openFriends:()=>socialView('journal')};
})();
