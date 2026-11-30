'use strict';
(() => {
function createPlayer(audio,isMuted=()=>false){
 let pending=null,waiting=false,lastError=null;
 audio.loop=true;audio.autoplay=true;audio.preload='auto';audio.volume=.28;
 function start(){
  audio.muted=!!isMuted();
  if(audio.muted){audio.pause();return Promise.resolve(false);}
  if(!audio.paused)return Promise.resolve(true);
  if(pending)return pending;
  try{pending=Promise.resolve(audio.play()).then(()=>{waiting=false;lastError=null;return true;},e=>{waiting=e?.name==='NotAllowedError';lastError=e?.name||'PlaybackError';return false;}).finally(()=>{pending=null;});}
  catch(e){waiting=e?.name==='NotAllowedError';lastError=e?.name||'PlaybackError';return Promise.resolve(false);}
  return pending;
 }
 function sync(){if(isMuted()){audio.muted=true;audio.pause();return Promise.resolve(false);}return start();}
 return {start,sync,pause:()=>audio.pause(),get waiting(){return waiting;},get error(){return lastError;}};
}
if(typeof module==='object'&&module.exports){module.exports={createPlayer};return;}
const audio=document.createElement('audio');audio.id='kaiaBgm';audio.src='./assets/audio/van-cung-tan-am.mp3?v=14';audio.hidden=true;audio.setAttribute('playsinline','');audio.setAttribute('aria-hidden','true');document.body.append(audio);
const player=createPlayer(audio,()=>SFX.muted);
const unlock=e=>{if(e.isTrusted&&!SFX.muted)player.start();};
document.addEventListener('pointerdown',unlock,{capture:true,passive:true});
document.addEventListener('keydown',unlock,{capture:true});
$('btnSound')?.addEventListener('click',()=>player.sync());
window.addEventListener('pagehide',()=>player.pause());
window.addEventListener('pageshow',()=>player.sync());
audio.addEventListener('canplay',()=>player.start(),{once:true});
window.KaiaMusic={start:player.start,sync:player.sync,get waitingForGesture(){return player.waiting;},get error(){return player.error;}};
player.start();
})();
