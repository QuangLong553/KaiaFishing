'use strict';
(() => {
const bag=$('btnBagShop'),sound=$('btnSound'),dock=document.createElement('div');dock.id='kaiaGlobalTools';dock.setAttribute('role','toolbar');dock.setAttribute('aria-label','Balo và âm thanh');dock.append(bag,sound);document.body.append(dock);
const inventoryOpen=()=>!$('bagModal').classList.contains('hidden');
function focusGame(){const canvas=window.KaiaExpeditions?.active?.root.querySelector('.life-canvas')||$('klCanvas')||$('gameCanvas');canvas?.focus({preventScroll:true});}
bag.addEventListener('click',e=>{window.KaiaJourney?.close(false);const local=$('klBagButton');if(local){e.stopImmediatePropagation();local.click();return;}if(inventoryOpen()){e.stopImmediatePropagation();$('bagModal').classList.add('hidden');focusGame();}},{capture:true});
const observer=new MutationObserver(()=>{const open=inventoryOpen();bag.setAttribute('aria-expanded',String(open));if(!open)focusGame();});observer.observe($('bagModal'),{attributes:true,attributeFilter:['class']});
window.addEventListener('keydown',e=>{if(e.code==='Escape'&&inventoryOpen()){e.preventDefault();e.stopImmediatePropagation();$('bagModal').classList.add('hidden');focusGame();}},{capture:true});
window.KaiaGlobalControls={inventoryOpen};
})();
