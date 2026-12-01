'use strict';
(()=>{
const shapes={bag:'<path d="M34 27V20Q50 5 66 20V27M23 35Q23 24 35 24H65Q77 24 77 35L82 85H18Z" fill="#466b55"/><rect x="30" y="51" width="40" height="24" rx="8" fill="#b5a26e"/><path d="M50 25V45M36 62H64" fill="none"/>',shop:'<path d="M10 20H22L33 65H76L90 32H27" fill="#769b80"/><circle cx="39" cy="82" r="8" fill="#b5a26e"/><circle cx="72" cy="82" r="8" fill="#b5a26e"/>',rod:'<path d="M16 83Q24 40 75 13Q89 24 83 48L80 68" fill="none" stroke-width="5"/><path d="M79 65V80Q75 92 65 84V75" fill="none"/><path d="M9 89L27 65" stroke="#b5a26e" stroke-width="9"/>',clothes:'<path d="M35 12L50 25L65 12L91 34L77 52L69 42L78 90H22L31 42L23 52L9 34Z" fill="#699982"/><path d="M35 12L59 42L34 73M23 70H77" fill="none" stroke="#e2c87e" stroke-width="4"/>',book:'<path d="M10 20Q35 12 50 30Q65 12 90 20V82Q64 75 50 91Q36 75 10 82Z" fill="#b6b49a"/><path d="M50 30V90M20 35L40 40M60 40L80 35M20 49L40 54M60 54L80 49" fill="none"/>',map:'<path d="M10 25L38 15L62 30L90 19V78L62 89L38 74L10 85Z" fill="#b5bfa1"/><path d="M38 15V74M62 30V89" fill="none"/><circle cx="51" cy="52" r="10" fill="#cda661"/>',home:'<path d="M9 48L50 10L91 48L77 48V90H23V48Z" fill="#8eaf91"/><path d="M42 90V62H58V90" fill="#425f51"/>',person:'<circle cx="50" cy="28" r="18" fill="#d4bc8b"/><path d="M15 87Q16 49 50 49Q84 49 85 87Z" fill="#749781"/>',fish:'<path d="M18 50L4 25V75L18 50Q49 9 89 50Q49 91 18 50Z" fill="#6caeae"/><path d="M39 27L48 9L63 29" fill="#b5d5bb"/><circle cx="75" cy="45" r="4" fill="#183c3e"/>',bug:'<ellipse cx="50" cy="55" rx="22" ry="31" fill="#729a71"/><circle cx="50" cy="22" r="12" fill="#c6b270"/><path d="M50 31V86M29 40L11 27M28 52L8 52M30 67L11 82M71 40L89 27M72 52L92 52M70 67L89 82" fill="none"/>',ore:'<path d="M10 65L24 33L47 14L76 24L91 65L67 90H33Z" fill="#77a99e"/><path d="M47 14L51 52L91 65M51 52L33 90M10 65L51 52" fill="none" stroke="#c9e5ce"/>',eye:'<path d="M6 50Q50 5 94 50Q50 95 6 50Z" fill="#d8cfaa"/><circle cx="50" cy="50" r="18" fill="#6a9c83"/>',close:'<path d="M23 23L77 77M77 23L23 77" fill="none" stroke-width="9"/>'};
function svg(kind,size=28){return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">'+(shapes[kind]||shapes.map)+'</svg>';}
function button(el,kind,label){if(!el)return;el.title=label;el.setAttribute('aria-label',label);el.innerHTML=svg(kind);el.classList.add('kaia-icon-button');}
function gear(c,item){const p=item.color||'#638c77',ac=item.accent||'#e4d29b';c.clearRect(0,0,92,100);c.save();c.translate(6,8);c.scale(.8,.84);c.lineWidth=2.5;c.strokeStyle='#263e35';c.fillStyle=p;function path(pts,fill=p){c.beginPath();pts.forEach((v,i)=>i?c.lineTo(...v):c.moveTo(...v));c.closePath();c.fillStyle=fill;c.fill();c.stroke();}function ln(pts){c.strokeStyle=ac;c.lineWidth=3;c.beginPath();pts.forEach((v,i)=>i?c.lineTo(...v):c.moveTo(...v));c.stroke();}switch(item.slot){case'head':path([[7,58],[50,20],[93,58],[74,67],[26,67]]);ln([[7,58],[50,48],[93,58]]);ln([[50,22],[50,48]]);break;case'body':path([[33,9],[50,22],[67,9],[94,33],[78,52],[68,42],[80,87],[20,87],[32,42],[22,52],[6,33]]);ln([[33,9],[65,48],[37,79]]);ln([[22,65],[78,65]]);break;case'legs':path([[22,12],[78,12],[86,89],[55,89],[50,46],[45,89],[14,89]]);ln([[24,20],[76,20]]);ln([[32,25],[27,80]]);ln([[68,25],[73,80]]);break;case'feet':for(const x of [6,51]){path([[x+6,23],[x+30,23],[x+30,62],[x+43,72],[x+40,84],[x,84],[x,69]]);ln([[x+7,32],[x+29,32]]);}break;case'back':path([[26,12],[74,12],[94,91],[50,78],[6,91]]);ln([[26,12],[50,24],[74,12]]);ln([[50,24],[50,78]]);break;default:path([[50,24],[72,51],[50,81],[28,51]]);ln([[35,13],[50,24],[65,13]]);ln([[50,34],[62,51],[50,70],[38,51],[50,34]]);c.fillStyle=ac;c.beginPath();c.arc(50,51,6,0,Math.PI*2);c.fill();}c.restore();}
const css=document.createElement('style');css.textContent='.kaia-icon-button{display:inline-flex!important;align-items:center!important;justify-content:center!important;min-width:44px;min-height:42px;position:relative}.kaia-icon-button svg{flex:none}.kaia-catch-live{animation:kaiaWriggle .65s ease-in-out infinite alternate;transform-origin:50% 54%;will-change:transform}.kaia-catch-rare{filter:drop-shadow(0 0 14px #cba2ff)}.kaia-catch-vip{filter:drop-shadow(0 0 19px #ffd76b)}@keyframes kaiaWriggle{0%{transform:translate(-2px,2px) rotate(-7deg) scaleX(.96)}35%{transform:translate(3px,-3px) rotate(5deg) scaleY(1.035)}70%{transform:translate(-3px,0) rotate(-4deg) scaleX(1.025)}100%{transform:translate(2px,-2px) rotate(7deg)}}#kaiaReveal{position:fixed;inset:0;z-index:100005;overflow:hidden;touch-action:none;cursor:pointer;background:radial-gradient(ellipse at center,#172c2c22,#11292c88);color:#fff9e3}#kaiaReveal canvas{width:100%;height:100%;display:block}#kaiaReveal small{position:absolute;bottom:7%;left:50%;transform:translateX(-50%);background:#122e32b0;border:1px solid #d2bc7d66;padding:7px 12px;border-radius:20px;white-space:nowrap}';document.head.append(css);
let active=null;
function stop(reveal=true){if(!active)return;const obj=active;active=null;cancelAnimationFrame(obj.frame);obj.root.remove();if(reveal)obj.done?.();}
function prepareCatch(def){
  const root=document.getElementById('catchModal'),pct=Math.round(window.KaiaMythos.fraction(def.shadow)*100),meta=RARITY_META[def.rarity];
  root.style.setProperty('--catch-span',pct+'vw');root.style.setProperty('--catch-color',meta.color);root.dataset.tier=def.rarity;root.dataset.shadow=def.shadow;root.dataset.large=String(def.shadow>=6);
  document.getElementById('catchVisual').setAttribute('aria-label',def.name);
}
function reveal(def,{x=innerWidth*.5,y=innerHeight*.65,water=innerHeight*.45,bug=false,done}={}){
  stop();
  const root=document.createElement('div');root.id='kaiaReveal';root.setAttribute('role','button');root.setAttribute('aria-label','Bỏ qua hoạt ảnh');root.tabIndex=0;
  const canvas=document.createElement('canvas'),hint=document.createElement('small'),caption=document.createElement('div'),title=document.createElement('strong'),name=document.createElement('span');
  caption.className='kaia-reveal-caption';caption.append(title,name);hint.textContent='Chạm hoặc Enter để tiếp tục';root.append(canvas,caption,hint);document.body.append(root);
  const c=canvas.getContext('2d'),rank=window.KaiaMythos.rank(def.rarity),meta=window.KaiaMythos.rarities[def.rarity],rare=rank>=3,gold=rank>=4,color=meta?.color||(gold?'#fce19a':rare?'#d8b8ff':'#cbe9d7');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cinematic=!bug&&def.shadow>=6&&!reduced&&window.KaiaCatchCinematic?window.KaiaCatchCinematic.create({ctx:c,fish:def,session:typeof state==='undefined'?{}:state,origin:{x,y,water}}):null;
  const duration=reduced?500:cinematic?.duration||(bug?1250:meta?.duration||(gold?2800:rare?2200:1050)),start=performance.now();
  if(cinematic){root.dataset.cinematic='true';caption.style.opacity='0';caption.style.visibility='hidden';}
  title.textContent=meta?.title||(gold?'LINH NGƯ XUẤT THẾ':rare?'CÁ HIẾM XUẤT HIỆN':'THU HOẠCH');name.textContent=def.name;caption.style.color=color;
  const obj={root,frame:0,done};active=obj;root.onclick=()=>stop();root.onkeydown=e=>{if(['Enter','Escape','Space'].includes(e.code)){e.preventDefault();stop();}};root.focus({preventScroll:true});
  function frame(now){
    if(active!==obj)return;
    const W=innerWidth,H=innerHeight,ratio=Math.min(2,devicePixelRatio||1);
    if(canvas.width!==Math.round(W*ratio)||canvas.height!==Math.round(H*ratio)){canvas.width=Math.round(W*ratio);canvas.height=Math.round(H*ratio);}
    c.setTransform(ratio,0,0,ratio,0,0);
    if(cinematic){const shot=cinematic.draw(W,H,now-start);root.dataset.phase=shot.phase;caption.style.opacity=shot.progress<.34?'0':'1';caption.style.visibility=shot.progress<.34?'hidden':'visible';if(now-start>=duration)stop();else obj.frame=requestAnimationFrame(frame);return;}
    const q=Math.min(1,(now-start)/duration),rise=reduced?1:1-Math.pow(1-Math.min(1,q/.65),2.6),cx=x+(W*.5-x)*rise,cy=y+(H*.38-y)*rise;
    const span=bug?Math.min(190,W*.55):W*window.KaiaMythos.fraction(def.shadow),height=Math.min(H*.49,span*.64),bounce=reduced?0:Math.sin(now*.012)*Math.min(5,H*.007),spin=reduced?0:Math.sin(now*.016)*.045;
    c.clearRect(0,0,W,H);
    if(rare){
      const glow=c.createRadialGradient(cx,cy,0,cx,cy,Math.max(1,span*.62));glow.addColorStop(0,color+'55');glow.addColorStop(1,'#ffffff00');c.fillStyle=glow;c.fillRect(0,0,W,H);
      c.save();c.translate(cx,cy);c.rotate(reduced?0:now*.00012);c.strokeStyle=color;c.lineWidth=1.5;c.globalAlpha=.32;
      const radius=Math.min(span*.42,H*.24);c.beginPath();c.arc(0,0,radius,0,Math.PI*2);c.stroke();
      if(rank>=5){c.beginPath();c.arc(0,0,radius*1.13,0,Math.PI*2);c.stroke();for(let i=0;i<12;i++){c.rotate(Math.PI/6);c.beginPath();c.moveTo(radius*.94,0);c.lineTo(radius*1.18,0);c.stroke();}}
      if(rank>=7){c.beginPath();for(let i=0;i<7;i++){const angle=i*Math.PI*4/7,px=Math.cos(angle)*radius,py=Math.sin(angle)*radius;i?c.lineTo(px,py):c.moveTo(px,py);}c.closePath();c.stroke();}c.restore();
    }
    c.save();c.translate(cx,cy+bounce);c.rotate(spin);c.shadowColor=color;c.shadowBlur=rare?24:5;
    if(!window.KaiaAssets.draw(c,def.id,0,0,span,height,!bug&&def.shadow>=6)){c.font=Math.min(height,span)*.75+'px KaiaText,system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText(def.emoji||'✦',0,0);}c.restore();
    const count=reduced?0:Math.min(80,12+rank*8);
    for(let i=0;i<count;i++){const angle=i*2.399+q*2,rad=(.22+((i*37)%100)/100*.43)*span*(.35+.65*q),px=cx+Math.cos(angle)*rad,py=cy+Math.sin(angle)*Math.min(rad*.5,H*.26),sparkle=Math.max(0,Math.sin(now*.009+i));c.globalAlpha=sparkle*.85;c.strokeStyle=rank>=8?'hsl('+((now*.06+i*11)%360)+',85%,80%)':color;c.lineWidth=1.5+sparkle;const z=2+sparkle*(gold?5:3);c.beginPath();c.moveTo(px-z,py);c.lineTo(px+z,py);c.moveTo(px,py-z);c.lineTo(px,py+z);c.stroke();}
    c.globalAlpha=1;
    if(!bug&&q<.65&&!reduced){for(let i=0;i<3;i++){const v=Math.min(1,q*1.5+i*.14);c.globalAlpha=(1-v)*.8;c.strokeStyle='#e6f6ef';c.lineWidth=2;c.beginPath();c.ellipse(x,Math.min(H*.78,water+12),12+v*(70+def.shadow*7),5+v*25,0,0,Math.PI*2);c.stroke();}c.globalAlpha=1;}
    if(q>=1)stop();else obj.frame=requestAnimationFrame(frame);
  }
  obj.frame=requestAnimationFrame(frame);
}
window.KaiaUI={svg,button,gear,reveal,prepareCatch,stop,busy:()=>!!active};
})();
