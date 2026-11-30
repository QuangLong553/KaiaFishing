'use strict';
(()=>{
const defs={
 beach:{name:'Vân Hải Cảng',subtitle:'Bờ cát và bến câu',ground:'#caba8c',edge:'#e7d6a2',water:'#479c9c',stone:'#c8c3a4',accent:'#8cdad0',theme:'coast'},
 boat:{name:'Thiên Đăng',subtitle:'Hải đăng và cầu tàu',ground:'#819597',edge:'#c1c4aa',water:'#3c6f8a',stone:'#b4b7a3',accent:'#9bd3ff',theme:'port'},
 deep:{name:'Vực Long Uyên',subtitle:'Hẻm núi cổ xưa',ground:'#526b68',edge:'#839187',water:'#254957',stone:'#85978b',accent:'#c2abe6',theme:'abyss'},
 camp:{name:'Huyền Vân Hồ',subtitle:'Hồ sen trong rừng',ground:'#6e9068',edge:'#9aab79',water:'#477e72',stone:'#c3bf9e',accent:'#b9de9a',theme:'forest'},
 pool:{name:'Ngọc Tuyền',subtitle:'Hồ ngọc và thác nước',ground:'#8ba99b',edge:'#bdc9a5',water:'#61b6a8',stone:'#dfdbc2',accent:'#97eacb',theme:'jade'},
 bugs:{name:'Linh Trùng Cốc',subtitle:'Rừng linh thảo',ground:'#6d9565',edge:'#a1b679',water:'#477a6d',stone:'#c9bd91',accent:'#d9e09e',theme:'bugs'},
 mining:{name:'Huyền Khoáng Động',subtitle:'Đường vào mạch linh thạch',ground:'#626b70',edge:'#9e9f9c',water:'#3c4e62',stone:'#b1aea6',accent:'#c0d0ee',theme:'mine'}
};
const W=1400,H=960,spawn={x:700,y:700};
function layout(id){const d=defs[id];if(!d)return null;const water=['coast','port','abyss','forest','jade'].includes(d.theme);const pools=water?[{x:270,y:385,rx:183,ry:202},{x:1130,y:385,rx:183,ry:202}]:[{x:275,y:420,rx:105,ry:115}];return {W,H,spawn:{...spawn},name:d.name,subtitle:d.subtitle,rects:[{x:540,y:70,w:320,h:140}],ponds:pools,gates:[{id:'activity:'+id,name:id==='bugs'?'Bắt linh trùng':id==='mining'?'Khai thác quặng':'Bến câu cá',x:700,y:300,icon:id==='bugs'?'bug':id==='mining'?'ore':'fish',color:d.accent},{id:'hub',name:'Về Sảnh Đạo Hữu',x:700,y:850,icon:'home',color:'#ebd297'}]};}
function draw(c,id,helpers){const d=defs[id],m=layout(id),{ellipse,poly,temple,tree,lantern,rand}=helpers;c.fillStyle=d.ground;c.fillRect(0,0,W,H);
for(let i=0;i<1300;i++){const x=rand()*W,y=rand()*H;ellipse(c,x,y,1+rand()*4,1+rand()*2,i%2?'#e5e5c533':'#223a3333');}
const road=(x,y,w,h)=>{c.fillStyle='#394f494f';c.fillRect(x-6,y-6,w+12,h+12);c.fillStyle=d.stone;c.fillRect(x,y,w,h);for(let yy=y;yy<y+h;yy+=32)for(let xx=x;xx<x+w;xx+=40){c.strokeStyle='#63786b65';c.strokeRect(xx,yy,Math.min(40,x+w-xx),Math.min(32,y+h-yy));}};
road(635,220,130,685);road(410,265,580,75);road(520,555,360,135);
for(const p of m.ponds){ellipse(c,p.x,p.y,p.rx+11,p.ry+11,d.edge);ellipse(c,p.x,p.y,p.rx,p.ry,d.water);ellipse(c,p.x-12,p.y-12,p.rx*.85,p.ry*.82,'#c2e6d214');for(let i=0;i<24;i++){const xx=p.x+(rand()-.5)*p.rx*1.5,yy=p.y+(rand()-.5)*p.ry*1.5;if(((xx-p.x)/p.rx)**2+((yy-p.y)/p.ry)**2>.82)continue;c.strokeStyle='#e2f1d442';c.beginPath();c.moveTo(xx-10,yy);c.lineTo(xx+10,yy);c.stroke();if(d.theme==='forest'||d.theme==='jade') {ellipse(c,xx,yy,8,4,'#83a86e');if(i%4===0)ellipse(c,xx,yy-3,4,4,'#e9b6c5');}}}
if(['abyss','mine'].includes(d.theme)){for(const x of [105,390,1010,1295])for(const y of [120,210,620,755]){const s=20+rand()*30;poly(c,[[x-s,y],[x-s*.3,y-s],[x+s*.5,y-s*1.3],[x+s,y],[x+s*.3,y+9]],'#3c5156','#a0aea3',1);if(d.theme==='mine')for(let k=0;k<3;k++)poly(c,[[x+k*9-7,y],[x+k*9,y-19-k*7],[x+k*9+7,y-2]],d.accent,'#687a92',1);}}
else if(['forest','jade','bugs'].includes(d.theme)){for(const x of [100,425,975,1300])for(const y of [160,250,625,760,865])tree(x,y,d.theme==='jade'||d.theme==='bugs'&&y%2===0);if(d.theme==='bugs')for(let i=0;i<45;i++){const x=80+rand()*400+(i%2?840:0),y=560+rand()*260;ellipse(c,x,y,4,4,'#e7c98b');ellipse(c,x+2,y-4,3,4,'#e7aed3');}}
else{for(const x of [110,470,930,1290])for(const y of [150,660,810]){c.fillStyle='#6d6247';c.fillRect(x,y-37,5,40);poly(c,[[x-20,y-32],[x+2,y-55],[x+24,y-32]],d.theme==='port'?'#d9c5a2':'#b97561','#647769');}if(d.theme==='port'){c.fillStyle='#d9ceaa';c.fillRect(1135,90,35,105);c.fillStyle='#ac6756';c.fillRect(1135,116,35,17);c.fillRect(1129,80,47,12);ellipse(c,1152,76,12,7,'#ffdfa0');}else for(const x of [85,465,970,1300])tree(x,820);}
temple(540,70,320,140,d.name);for(const x of [598,802])for(const y of [310,520,750,850])lantern(x,y);for(const gate of m.gates){c.fillStyle='#d6c6a0';c.fillRect(gate.x-58,gate.y-36,116,72);c.strokeStyle=gate.color;c.lineWidth=3;c.strokeRect(gate.x-58,gate.y-36,116,72);ellipse(c,gate.x,gate.y,27,12,'#375c4f');c.fillStyle='#203b34';c.fillRect(gate.x-80,gate.y+42,160,26);c.textAlign='center';c.font='bold 14px system-ui';c.fillStyle=gate.color;c.fillText(gate.name,gate.x,gate.y+60);}c.textAlign='left';}
window.KaiaRegions={defs,layout,draw};
})();
