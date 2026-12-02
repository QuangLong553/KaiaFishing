'use strict';
(()=>{
const frames=Array.from({length:9},(_,i)=>{const im=new Image();im.decoding='async';im.src='./assets/v23/hero/'+i+'.webp';return im;}),femaleFrames=Array.from({length:9},(_,i)=>{const im=new Image();im.decoding='async';im.src='./assets/v23/hero-female/'+i+'.webp';return im;}),tinted=new Map();
function pose(direction,moving,t){const col=direction==='up'?1:direction==='left'||direction==='right'?2:0,row=moving?1+(Math.floor(t*7)%2):0;return {index:row*3+col,flip:direction==='left'};}
function colored(im,index,color){if(!color)return im;const key=im.src+color;if(tinted.has(key))return tinted.get(key);const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const g=c.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='source-atop';g.fillStyle=color;g.globalAlpha=.28;g.fillRect(0,c.height*.31,c.width,c.height*.59);tinted.set(key,c);return c;}
function draw(c,{direction='down',moving=false,t=0,color,female=false}={}){const p=pose(direction,moving,t),im=(female?femaleFrames:frames)[p.index];if(!im.complete||!im.naturalWidth)return false;const h=69,w=im.naturalWidth/im.naturalHeight*h;c.save();if(p.flip)c.scale(-1,1);c.imageSmoothingEnabled=false;c.drawImage(colored(im,p.index,color),-w/2,-h,w,h);c.restore();return true;}
window.KaiaCultivator={pose,draw,frames,femaleFrames};
})();
