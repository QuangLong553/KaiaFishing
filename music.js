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
const rail=document.createElement('aside');rail.id='kaiaMusicRail';rail.setAttribute('aria-label','Nhạc nền YouTube');rail.innerHTML='<div class="bgm-info"><img src="./assets/ui14/sound.webp" alt=""><b>Vân Cung Tấn Âm</b><small>Nhạc nền · YouTube</small><span data-bgm-status role="status">Đang nạp bản nhạc…</span><a href="https://www.youtube.com/watch?v=rV-Rt1KotJA" target="_blank" rel="noopener">Mở bản nhạc ↗</a></div><div id="kaiaYoutube"></div>';document.body.append(rail);
const status=rail.querySelector('[data-bgm-status]'),model=createPlayer(()=>SFX.muted,()=>!document.hidden&&!rail.hidden);
function layout(){const open=!SFX.muted;rail.hidden=!open;document.body.classList.toggle('has-youtube-music',open);window.dispatchEvent(new Event('resize'));}
function sync(){layout();model.sync();}
function ready(){new YT.Player('kaiaYoutube',{width:200,height:200,videoId:VIDEO_ID,playerVars:{playsinline:1,controls:1,autoplay:0,loop:1,playlist:VIDEO_ID,rel:0,origin:location.origin},events:{onReady(e){const frame=e.target.getIframe();frame.title='Vân Cung Tấn Âm · bản nhạc bạn chọn';frame.allow='autoplay; encrypted-media; picture-in-picture';frame.referrerPolicy='strict-origin-when-cross-origin';status.textContent='Âm lượng 14%';model.attach(e.target);},onStateChange(e){model.onState(e.data);if(e.data===1)status.textContent='Đang phát · Âm lượng 14%';else if(e.data===3)status.textContent='Đang tải nhạc từ YouTube…';},onAutoplayBlocked(){model.onBlocked();status.textContent='Chạm vào game để bắt đầu nhạc';},onError(e){model.onError(e.data);status.textContent='YouTube chưa phát được bài này. Có thể mở link phía trên.';}}});}
const previous=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{previous?.();ready();};
if(window.YT?.Player)ready();else{const script=document.createElement('script');script.src='https://www.youtube.com/iframe_api';script.async=true;script.onerror=()=>{status.textContent='Không tải được YouTube. Kiểm tra kết nối hoặc mở link bản nhạc.';};document.head.append(script);}
const unlock=e=>{if(e.isTrusted)model.gesture();};document.addEventListener('pointerdown',unlock,{capture:true,passive:true});document.addEventListener('keydown',unlock,{capture:true});
$('btnSound')?.addEventListener('click',sync);document.addEventListener('visibilitychange',()=>model.sync());window.addEventListener('pagehide',()=>model.pause());window.addEventListener('pageshow',()=>model.sync());
window.KaiaMusic={start:model.start,sync,get waitingForGesture(){return model.waiting;},get error(){return model.error;},volume:VOLUME,videoId:VIDEO_ID};layout();
})();
