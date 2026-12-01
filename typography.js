'use strict';
(() => {
const normalize=value=>String(value).normalize('NFC');
function font(size=14,{display=false,weight=400}={}){return weight+' '+size+'px '+(display?'KaiaDisplay,serif':'KaiaText,system-ui,sans-serif');}
const api={normalize,font};
if(typeof module==='object'&&module.exports){module.exports=api;return;}
window.KaiaTypography=api;
for(const name of ['CanvasRenderingContext2D','OffscreenCanvasRenderingContext2D']){const prototype=window[name]?.prototype;if(!prototype)continue;for(const method of ['fillText','strokeText','measureText']){const native=prototype[method];if(typeof native!=='function')continue;prototype[method]=function(value,...args){return native.call(this,normalize(value),...args);};}}
function eligible(node){return !node.parentElement?.closest('script,style,code,pre,input,textarea,[contenteditable]');}
function cleanText(node){if(node.nodeType!==3||!eligible(node))return;const next=normalize(node.data);if(node.data!==next)node.data=next;}
function cleanNode(node){if(node.nodeType===3){cleanText(node);return;}if(node.nodeType!==1||node.matches('script,style,code,pre,input,textarea,[contenteditable]'))return;const walker=document.createTreeWalker(node,NodeFilter.SHOW_TEXT);let text;while((text=walker.nextNode()))cleanText(text);for(const attribute of ['aria-label','title','placeholder','alt']){if(!node.hasAttribute(attribute))continue;const value=node.getAttribute(attribute),next=normalize(value);if(value!==next)node.setAttribute(attribute,next);}}
const observer=new MutationObserver(records=>{for(const record of records){if(record.type==='characterData')cleanText(record.target);else if(record.type==='attributes')cleanNode(record.target);else for(const node of record.addedNodes)cleanNode(node);}});
observer.observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-label','title','placeholder','alt']});
api.ready=Promise.all([font(14),font(14,{weight:700}),font(20,{display:true}),font(20,{display:true,weight:700})].map(value=>document.fonts.load(value,'Huyền Vân Hồ · Ắ Ằ Ễ Ộ Ự Ỹ'))).then(faces=>{const loaded=faces.every(face=>face.length>0);document.documentElement.dataset.kaiaFonts=loaded?'ready':'fallback';if(loaded)window.dispatchEvent(new Event('kaia-fonts-ready'));return loaded;}).catch(()=>{document.documentElement.dataset.kaiaFonts='fallback';return false;});
})();
