'use strict';
(() => {
const VIDEO_ID='rV-Rt1KotJA',VOLUME=14;
function createPlayer(isMuted=()=>false,isVisible=()=>true){
 let player=null,playing=false,blocked=false,error=null,attempted=false;
 function start(){if(!player||isMuted()||!isVisible())return false;if(playing)return true;player.setVolume(VOLUME);player.unMute();player.playVideo();attempted=true;return true;}
 function sync(){if(!player)return false;if(isMuted()||!isVisible()){player.pauseVideo();playing=false;return false;}return start();}
 return {attach(p){player=p;return sync();},start,sync,pause(){player?.pauseVideo();playing=false;},gesture(){if(blocked||!attempted)return start();return false;},onBlocked(){blocked=true;playing=false;},onState(value){playing=value===1;if(playing){blocked=false;error=null;}},onError(code){error=code;playing=false;blocked=false;},get waiting(){return blocked;},get error(){return error;},get playing(){return playing;},get volume(){return VOLUME;},videoId:VIDEO_ID};
}
if(typeof module==='object'&&module.exports){module.exports={createPlayer,VIDEO_ID,VOLUME};return;}
const host=document.createElement('div');host.id='kaiaMusicHost';host.hidden=true;host.setAttribute('aria-hidden','true');const slot=document.createElement('div');slot.id='kaiaYoutube';host.append(slot);document.body.append(host);
const model=createPlayer(()=>SFX.muted,()=>!document.hidden);
function sync(){model.sync();}
function ready(){new YT.Player('kaiaYoutube',{width:200,height:200,videoId:VIDEO_ID,playerVars:{playsinline:1,controls:0,autoplay:0,loop:1,playlist:VIDEO_ID,rel:0,origin:location.origin},events:{onReady(e){const frame=e.target.getIframe();frame.title='Nhạc nền';frame.allow='autoplay; encrypted-media';frame.referrerPolicy='strict-origin-when-cross-origin';frame.tabIndex=-1;model.attach(e.target);},onStateChange(e){model.onState(e.data);},onAutoplayBlocked(){model.onBlocked();},onError(e){model.onError(e.data);}}});}
const previous=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{previous?.();ready();};
if(window.YT?.Player)ready();else{const script=document.createElement('script');script.src='https://www.youtube.com/iframe_api';script.async=true;script.onerror=()=>model.onError('network');document.head.append(script);}
const unlock=e=>{if(e.isTrusted)model.gesture();};document.addEventListener('pointerdown',unlock,{capture:true,passive:true});document.addEventListener('keydown',unlock,{capture:true});
$('btnSound')?.addEventListener('click',sync);document.addEventListener('visibilitychange',()=>model.sync());window.addEventListener('pagehide',()=>model.pause());window.addEventListener('pageshow',()=>model.sync());
window.KaiaMusic={start:model.start,sync,get waitingForGesture(){return model.waiting;},get error(){return model.error;},volume:VOLUME,videoId:VIDEO_ID};
})();
