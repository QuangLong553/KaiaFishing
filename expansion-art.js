'use strict';
(() => {
const data=window.KaiaExpansionData,image=new Image();let loaded=false;
const ready=new Promise(resolve=>{image.onload=()=>{loaded=true;window.dispatchEvent(new Event('kaia-art-ready'));resolve(true);};image.onerror=()=>resolve(false);});image.src='./assets/v13/world.webp?v=13';
const shadowCache=new Map(),reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
const classify=id=>window.KaiaEnvironment?.kind(id)||(/cay-/.test(id)?'tree':/rock|stone|crystal/.test(id)?'rock':'prop');
function draw(c,id,x,y,w,h,t=0,flip=false){const d=data.art[id];if(!loaded||!d)return false;const E=window.KaiaEnvironment,k=classify(id),frame=E?E.frame(id,t,d.frames):k==='rock'?0:Math.floor(t*6)%d.frames,scale=Math.min(w/d.w,h/d.h),ww=d.w*scale,hh=d.h*scale;c.save();c.imageSmoothingEnabled=false;c.translate(x,y);if(flip)c.scale(-1,1);if(k==='tree'&&E){const pose=E.treePose(x,y,E.time(),E.current().wind,reducedMotion.matches);c.transform(1,0,pose.shear,1,0,0);c.scale(1+pose.flutter,1);}c.drawImage(image,d.x+frame*d.w,d.y,d.w,d.h,-ww/2,-hh,ww,hh);c.restore();return true;}
function shadow(c,id,x,y,w,h,info){const d=data.art[id],E=window.KaiaEnvironment;if(!loaded||!d||!E)return false;let im=shadowCache.get(id);if(!im){im=document.createElement('canvas');const size=Math.min(1,192/Math.max(d.w,d.h));im.width=Math.max(1,Math.round(d.w*size));im.height=Math.max(1,Math.round(d.h*size));const g=im.getContext('2d');g.drawImage(image,d.x,d.y,d.w,d.h,0,0,im.width,im.height);g.globalCompositeOperation='source-in';g.fillStyle='#111729';g.fillRect(0,0,im.width,im.height);shadowCache.set(id,im);}const l=E.lighting(info),scale=Math.min(w/d.w,h/d.h);c.save();c.globalAlpha*=l.alpha;c.transform(1,0,-l.dx,-l.dy,x,y);c.drawImage(im,-d.w*scale/2,-d.h*scale,d.w*scale,d.h*scale);c.restore();return true;}

function monster(c,m,x,y,w,h,t=0,withShadow=true){
 c.save();c.translate(x,y);const bob=Math.sin(t*7+m.id.length)*h*.025;c.translate(0,bob);
 if(withShadow){c.fillStyle='#061a2580';c.beginPath();c.ellipse(0,-3,w*.34,h*.08,0,0,Math.PI*2);c.fill();}
 if(m.variant===3){for(const side of [-1,1])for(let j=0;j<3;j++){c.save();c.translate(side*w*.15,-h*.4);c.rotate(side*(-.4+j*.3+Math.sin(t*9)*.08));draw(c,'mob.hac-diep',side*w*.28,-j*h*.13,w*.75,h*.55,t,side<0);c.restore();}}
 if(m.variant===4){c.strokeStyle=m.color;c.lineWidth=Math.max(2,w*.035);for(const side of [-1,1])for(let i=0;i<4;i++){c.beginPath();c.moveTo(side*w*.15,-h*.35);c.lineTo(side*w*(.4+i*.05),-h*(.3+Math.sin(t*6+i)*.05));c.lineTo(side*w*(.5+i*.05),0);c.stroke();}}
 draw(c,m.art,0,0,w,h,t);
 if(m.variant===1){for(const side of [-1,1]){c.save();c.translate(side*w*.24,-h*.23);c.rotate(side*.32);draw(c,m.art,0,0,w*.6,h*.7,t);c.restore();}}
 if(m.variant===2){for(let i=0;i<7;i++){const a=i*2.399,xx=Math.cos(a)*w*.25,yy=-h*.45+Math.sin(a)*h*.22;c.fillStyle='#fcecb2';c.beginPath();c.ellipse(xx,yy,w*.055,h*.045,0,0,Math.PI*2);c.fill();c.fillStyle='#2d2038';c.beginPath();c.ellipse(xx+Math.sin(t*2)*w*.01,yy,w*.016,h*.035,0,0,Math.PI*2);c.fill();}}
 c.restore();
}
function ellipse(c,x,y,rx,ry,color){c.fillStyle=color;c.beginPath();c.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),0,0,Math.PI*2);c.fill();}
function particles(c,w,h,t,kind='petals'){
 for(let i=0;i<24;i++){const x=((i*173.17+t*(kind==='snow'?10:17))%(w+30))-15,y=((i*93.73+t*(kind==='snow'?21:11))%(h+30))-15;c.save();c.translate(x,y);c.rotate(t*.4+i);c.globalAlpha=.3+Math.sin(t+i)*.14;ellipse(c,0,0,kind==='fireflies'?2:4,kind==='fireflies'?2:2.2,kind==='fireflies'?'#e6e78b':kind==='snow'?'#d9f5ee':'#e8b9c9');c.restore();}
}
window.KaiaExpansionArt={draw,shadow,monster,particles,ready,get loaded(){return loaded;},data};
})();
