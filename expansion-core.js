'use strict';
(() => {
const J=typeof window==='undefined'?require('./journey-core.js'):window.KaiaJourneyCore;
const validCell=(x,y)=>Number.isInteger(x)&&Number.isInteger(y)&&Number.isFinite(x+y);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const crops=[
 {id:'carrot',name:'Cà Rốt Linh',seed:12,sell:36,days:1,color:'#ee9654',art:'ui.vk-cay-hong-qua'},
 {id:'rice',name:'Linh Mạch',seed:18,sell:60,days:2,color:'#ecd079',art:'ui.vk-linh-mach'},
 {id:'bean',name:'Linh Đậu',seed:25,sell:90,days:2,color:'#86c77e',art:'ui.vk-cay-linh-dau'},
 {id:'herb',name:'Linh Thảo',seed:35,sell:145,days:3,color:'#72e4b0',art:'ui.vk-cay-linh-thao'},
 {id:'ginseng',name:'Tử Vân Sâm',seed:65,sell:260,days:4,color:'#bc94e9',art:'ui.vk-cay-tu-van-sam'},
 {id:'lotus',name:'Thái Hư Liên',seed:100,sell:480,days:5,color:'#9ddde5',art:'ui.vk-cay-thai-hu-lien'}
];
const buildings=[
 {id:'house',name:'Nhà Gỗ',w:4,h:3,coins:250,wood:60,stone:25,art:'tk.nha-dan-1-sc'},
 {id:'barn',name:'Kho Nông Sản',w:3,h:2,coins:150,wood:40,stone:12,art:'house.N-3'},
 {id:'well',name:'Giếng Ngọc',w:2,h:2,coins:120,wood:10,stone:35,art:'prop.spiritstone'},
 {id:'sprinkler',name:'Vòi Tưới',w:1,h:1,coins:180,wood:5,stone:20,art:'prop.crystal'},
 {id:'fence',name:'Hàng Rào',w:1,h:1,coins:5,wood:3,stone:0,art:''},
 {id:'path',name:'Lối Đá',w:1,h:1,coins:2,wood:0,stone:2,art:''},
 {id:'lantern',name:'Đèn Lồng',w:1,h:1,coins:25,wood:5,stone:3,art:'prop.lantern'},
 {id:'bed',name:'Giường',w:2,h:1,coins:40,wood:12,stone:0,inside:true,art:'dp.giuong-m'},
 {id:'table',name:'Bàn Trà',w:2,h:1,coins:35,wood:10,stone:0,inside:true,art:'dp.ban-tra-m'},
 {id:'chair',name:'Ghế Gỗ',w:1,h:1,coins:12,wood:4,stone:0,inside:true,art:'dp.ghe-da-m'},
 {id:'chest',name:'Rương Gỗ',w:1,h:1,coins:20,wood:8,stone:0,inside:true,art:'dp.ruong-m'},
 {id:'stove',name:'Bếp Lửa',w:1,h:1,coins:50,wood:6,stone:15,inside:true,art:'prop.furnace'}
];
const FARM_W=34,FARM_H=24,DAY_MS=240000;
const key=(x,y)=>x+','+y;
function ensureFarm(state,now=Date.now()){
 if(!state.farm||state.farm.version!==1){
  const objects={};
  for(let y=2;y<22;y++)for(let x=2;x<32;x++){
   const n=(x*73856093^y*19349663)>>>0;
   if(waterCell(x,y)||(x>10&&x<24&&y>9&&y<20)||(x>4&&x<10&&y>4&&y<10)||(y===21&&x>6)||(x===17&&y>=20))continue;
   if(n%23===0)objects[key(x,y)]={type:'tree',hp:3};else if(n%31===0)objects[key(x,y)]={type:'rock',hp:3};
  }
  state.farm={version:1,started:now,offset:0,day:1,energy:100,wood:12,stone:8,seeds:{carrot:5,rice:3},produce:{},plots:{},objects,buildings:[],furniture:[],houseLevel:0,stats:{harvested:0,sold:0},player:{x:17,y:18}};
 }
 const f=state.farm;if(state.farmRewards){const r=state.farmRewards;for(const [id,n] of Object.entries(r.seeds||{}))f.seeds[id]=(f.seeds[id]||0)+n;f.wood+=r.wood||0;f.stone+=r.stone||0;delete state.farmRewards;}if(!Number.isFinite(f.regrowAt))f.regrowAt=f.started;repairFarmTerrain(f);advanceFarm(f,now);repairFarmPlayer(f);return f;
}
function repairFarmTerrain(f){
 if(f.terrainVersion===2)return;
 for(const [k,o] of Object.entries(f.objects)){const [x,y]=k.split(',').map(Number);if(!waterCell(x,y))continue;let best=null,dist=Infinity;for(let yy=2;yy<22;yy++)for(let xx=2;xx<32;xx++){if(waterCell(xx,yy)||f.objects[key(xx,yy)]||f.plots[key(xx,yy)]||covering(f.buildings,xx,yy)||(xx>=5&&xx<=9&&yy>=5&&yy<=8)||(xx===17&&yy>=20)||(yy===21&&xx>6))continue;const d=Math.abs(xx-x)+Math.abs(yy-y);if(d<dist){dist=d;best=key(xx,yy);}}if(best){delete f.objects[k];f.objects[best]=o;}}
 f.terrainVersion=2;
}
function canStand(f,x,y){if(!validCell(x,y)||waterCell(x,y)||y>=23||x>=5&&x<=9&&y>=5&&y<=8||f.objects[key(x,y)])return false;const b=covering(f.buildings,x,y);return !b||['path','lantern','sprinkler'].includes(b.type);}
function repairFarmPlayer(f){const p=f.player;if(p&&Number.isFinite(p.x+p.y)&&canStand(f,Math.floor(p.x),Math.floor(p.y)))return;const ox=Number.isFinite(p?.x)?p.x:17,oy=Number.isFinite(p?.y)?p.y:18;let best=null,dist=Infinity;for(let y=1;y<23;y++)for(let x=1;x<33;x++)if(canStand(f,x,y)){const d=(x+.5-ox)**2+(y+.5-oy)**2;if(d<dist){dist=d;best={x:x+.5,y:y+.5};}}f.player=best||{x:17,y:18};}
function applyRain(f,info){if(!info?.rain)return 0;let changed=0;for(const p of Object.values(f.plots))if(p.waterDay!==f.day){p.waterDay=f.day;changed++;}return changed;}
function regrowFarm(f,now){const ticks=Math.floor((now-f.regrowAt)/DAY_MS);if(ticks<=0)return;f.regrowAt+=ticks*DAY_MS;const wanted=[['tree',18],['rock',12]],used=new Set();for(const [type,cap]of wanted){let left=Math.min((type==='tree'?2:1)*Math.min(3,ticks),Math.max(0,cap-Object.values(f.objects).filter(o=>o.type===type).length));for(let i=0;i<600&&left>0;i++){const n=(i*137+f.day*43)%600,x=2+n%30,y=2+Math.floor(n/30),k=key(x,y);if(used.has(k)||!canStand(f,x,y)||covering(f.buildings,x,y)||f.plots[k]||x>10&&x<24&&y>9&&y<20||x>=27&&y>=9&&y<=14||x===17&&y>=20||y===21&&x>6||Math.hypot(x+.5-f.player.x,y+.5-f.player.y)<2)continue;f.objects[k]={type,hp:3};used.add(k);left--;}}}
function buyMaterial(state,id,qty=10){if(!['wood','stone'].includes(id)||!Number.isSafeInteger(qty)||qty<1||qty>1000)return false;const f=ensureFarm(state),price=Math.ceil(qty*(id==='wood'?4:4.5));if(!Number.isFinite(state.stars)||state.stars<price)return false;state.stars-=price;f[id]+=qty;return true;}
function farmDay(f,now=Date.now()){return Math.max(1,1+Math.floor((now-f.started+f.offset)/DAY_MS));}
function advanceFarm(f,now=Date.now()){
 const day=farmDay(f,now);if(day<=f.day)return;
 for(const [k,p] of Object.entries(f.plots))if(p.crop){const [x,y]=k.split(',').map(Number),auto=f.buildings.some(b=>b.type==='sprinkler'&&Math.abs(x-b.x)<=2&&Math.abs(y-b.y)<=2);if(auto){const gain=Math.max(0,day-f.day-(p.waterDay?0:1));p.growth=Math.min(10,(p.growth||0)+gain);p.waterDay=day;}else if(p.waterDay&&p.waterDay<day){p.growth=Math.min(10,(p.growth||0)+1);p.waterDay=0;}}
 f.day=day;f.energy=100;regrowFarm(f,now);
 for(const b of f.buildings.filter(b=>b.type==='sprinkler'))for(const [k,p] of Object.entries(f.plots)){
  const [x,y]=k.split(',').map(Number);if(p.crop&&Math.abs(x-b.x)<=2&&Math.abs(y-b.y)<=2)p.waterDay=day;
 }
}
function sleep(f,now=Date.now()){f.offset+=(DAY_MS-((now-f.started+f.offset)%DAY_MS));advanceFarm(f,now);f.energy=100;}
function waterCell(x,y){return (x<7&&y>14&&y<21)||x<1||y<1||x>=FARM_W-1||y>=FARM_H-1;}
function covering(items,x,y){return items.find(b=>x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h);}
function canPlace(f,def,x,y,rotation=0,inside=false){
 if(!validCell(x,y)||![0,1].includes(rotation)||inside&&!f.houseLevel)return false;const w=rotation?def.h:def.w,h=rotation?def.w:def.h,list=inside?f.furniture:f.buildings;if(def.id==='house'&&!canStand(f,Math.floor(x+w/2),y+h))return false;
 if(!!def.inside!==inside)return false;
 for(let yy=y;yy<y+h;yy++)for(let xx=x;xx<x+w;xx++){
  if(inside?(xx<1||yy<1||xx>=11||yy>=8):waterCell(xx,yy)||yy>=22||xx===17&&yy>=20||xx>=5&&xx<=9&&yy>=5&&yy<=8)return false;
  if(covering(list,xx,yy)||!inside&&(f.objects[key(xx,yy)]||f.plots[key(xx,yy)]?.crop))return false;
 }
 return true;
}
function place(state,id,x,y,rotation=0,inside=false){
 const f=ensureFarm(state),d=buildings.find(b=>b.id===id);if(!d||!canPlace(f,d,x,y,rotation,inside))return {ok:false,message:'Vị trí bị chắn hoặc không đúng khu vực.'};
 if(id==='house'&&f.houseLevel)return {ok:false,message:'Đã có nhà. Đến cửa nhà để nâng cấp.'};
 if(state.stars<d.coins||f.wood<d.wood||f.stone<d.stone)return {ok:false,message:'Chưa đủ tiền, gỗ hoặc đá.'};
 state.stars-=d.coins;f.wood-=d.wood;f.stone-=d.stone;
 const b={type:id,x,y,w:rotation?d.h:d.w,h:rotation?d.w:d.h,rotation};(inside?f.furniture:f.buildings).push(b);
 if(!inside)for(let yy=y;yy<y+b.h;yy++)for(let xx=x;xx<x+b.w;xx++)delete f.plots[key(xx,yy)];
 if(id==='sprinkler')for(const [k,p] of Object.entries(f.plots)){const [xx,yy]=k.split(',').map(Number);if(p.crop&&Math.abs(xx-x)<=2&&Math.abs(yy-y)<=2)p.waterDay=f.day;}
 if(id==='house'){f.houseLevel=1;f.furniture.push({type:'bed',x:2,y:2,w:2,h:1},{type:'chest',x:8,y:2,w:1,h:1});}
 return {ok:true,message:'Đã dựng '+d.name+'.'};
}
function farmAction(state,tool,x,y,cropId='carrot',now=Date.now()){
 const f=ensureFarm(state,now),k=key(x,y),p=f.plots[k],o=f.objects[k],d=crops.find(c=>c.id===cropId);
 if(!validCell(x,y)||waterCell(x,y)||covering(f.buildings,x,y)||x>=5&&x<=9&&y>=5&&y<=8||y>=22)return {ok:false,message:'Không thể thao tác tại đây.'};
 const cost=tool==='axe'||tool==='pick'?3:1;if(f.energy<cost)return {ok:false,message:'Hết thể lực. Về giường nghỉ qua ngày.'};
 let message='',event=null;
 if(tool==='dig'&&!o&&!p){f.plots[k]={};message='Đã cuốc đất.';}
 else if(tool==='seed'&&p&&!p.crop&&d){if(!(f.seeds[cropId]>0))return {ok:false,message:'Hết hạt giống, mở Chợ để mua.'};f.seeds[cropId]--;Object.assign(p,{crop:cropId,growth:0,waterDay:p.waterDay===f.day?f.day:0});event={type:'plant'};message='Đã gieo '+d.name+'.';}
 else if(tool==='water'&&p){if(p.waterDay===f.day)return {ok:false,message:'Luống này đã được tưới hôm nay.'};p.waterDay=f.day;message='Đã tưới nước.';}
 else if((tool==='harvest'||tool==='hand')&&p?.crop){const c=crops.find(c=>c.id===p.crop);if(p.growth<c.days)return {ok:false,message:c.name+' cần thêm '+(c.days-p.growth)+' ngày được tưới.'};f.produce[c.id]=(f.produce[c.id]||0)+1;f.stats.harvested++;event={type:'harvest'};f.plots[k]={};message='Thu hoạch '+c.name+'!';}
 else if((tool==='axe'&&o?.type==='tree')||(tool==='pick'&&o?.type==='rock')){o.hp--;if(o.hp<=0){const res=o.type==='tree'?'wood':'stone';const amount=o.type==='tree'?12:9;f[res]+=amount;event={type:res,amount};f.stats[res+'Gathered']=(f.stats[res+'Gathered']||0)+amount;delete f.objects[k];message=o.type==='tree'?'+12 gỗ':'+9 đá';}else message='Còn '+o.hp+' nhát.';}
 else return {ok:false,message:o?'Dùng '+(o.type==='tree'?'Rìu để chặt cây.':'Cuốc chim để đập đá.'):'Chọn đúng dụng cụ cho ô này.'};
 f.energy-=cost;if(event)J?.record(state,event.type,event);return {ok:true,message};
}
function buySeed(state,id,qty=5){const f=ensureFarm(state),d=crops.find(c=>c.id===id);if(!d||qty<1||!Number.isInteger(qty)||state.stars<d.seed*qty)return false;state.stars-=d.seed*qty;f.seeds[id]=(f.seeds[id]||0)+qty;return true;}
function sellProduce(state){const f=ensureFarm(state);let total=0;for(const c of crops){total+=(f.produce[c.id]||0)*c.sell;f.produce[c.id]=0;}state.stars+=total;f.stats.sold+=total;return total;}
function upgradeHouse(state){const f=ensureFarm(state),n=f.houseLevel,cost={coins:n*800,wood:n*80,stone:n*50};if(n<1||n>=3||state.stars<cost.coins||f.wood<cost.wood||f.stone<cost.stone)return false;state.stars-=cost.coins;f.wood-=cost.wood;f.stone-=cost.stone;f.houseLevel++;return true;}
const RUNNER={startSpeed:82,maxSpeed:172,spawnDepth:580,viewDepth:560,jumpDuration:.82};
function runnerSpeed(distance){return Math.min(RUNNER.maxSpeed,RUNNER.startSpeed+Math.max(0,distance)/140);}
function runnerVisibility(z){const q=clamp((510-z)/140,0,1);return q*q*(3-2*q);}
function runnerPoint(lane,z,distance,width,height){const depth=clamp(z/RUNNER.viewDepth,0,1.08),p=Math.max(0,1-depth),q=Math.pow(p,1.85),bend=Math.sin(.9+distance*.00165)*.22+Math.sin(distance*.00061)*.08,curve=depth*depth*(3-2*Math.min(1,depth)),hill=Math.sin((distance+z)*.0023)*height*.055*depth*depth;return {x:width*(.5+bend*curve)+(lane-1)*width*.26*(.025+.975*q),y:height*(.245+.63*q)+hill,s:.025+.975*q};}
function runnerJumpPose(remaining){const u=clamp(1-remaining/RUNNER.jumpDuration,0,1),h=remaining>0?4*u*(1-u):0;return {progress:u,height:h,stretchX:1-.1*Math.sin(Math.PI*u),stretchY:1+.12*Math.sin(Math.PI*u),lean:remaining>0?-.08*Math.sin(Math.PI*u*2):0};}
class Runner {
 constructor(monsters,rng=Math.random){this.monsters=monsters;this.rng=rng;this.reset();}
 reset(){Object.assign(this,{mode:'ready',lane:1,x:1,distance:0,coins:0,hp:3,objects:[],timer:0,jump:0,jumpSerial:0,jumpBuffer:0,slide:0,invincible:0,shield:0,magnet:0,double:0,settled:false,seen:new Set(),passed:0,lastHit:0,combo:0,bestCombo:0,qi:0,skill:0,boostSerial:0,previousSkill:0,dodges:0,nearMisses:0,coinCount:0,bonus:0,goalDone:[false,false,false],milestone:0,event:'',eventTimer:0,pattern:0});}
 start(){this.reset();this.mode='running';this.spawn();this.timer=2.2;}
 message(text,life=1.25){this.event=text;this.eventTimer=life;}
 input(action){if(this.mode!=='running')return;if(action==='left')this.lane=Math.max(0,this.lane-1);if(action==='right')this.lane=Math.min(2,this.lane+1);if(action==='jump'){if(this.jump<=0){this.slide=0;this.jump=RUNNER.jumpDuration;this.jumpSerial++;}else if(this.jump<.18)this.jumpBuffer=.2;}if(action==='slide'){this.jump=0;this.jumpBuffer=0;this.slide=.7;}if(action==='skill'&&this.qi>=100&&this.skill<=0){this.qi=0;this.skill=5.5;this.boostSerial++;this.message('NGỰ KIẾM · PHÁ YÊU TRIỀU',2.2);}}
 spawn(){const z=RUNNER.spawnDepth,safe=Math.floor(this.rng()*3),lanes=[0,1,2].filter(x=>x!==safe),pattern=this.pattern++%4;if(this.rng()<.28)lanes.pop();for(const lane of lanes){const choices=this.monsters.filter(m=>pattern===1?m.kind==='jump':pattern===2?m.kind==='slide':true),m=choices[Math.floor(this.rng()*choices.length)]||this.monsters[0];if(m)this.objects.push({type:'monster',monster:m,lane,z,done:false});}for(let i=0;i<6;i++)this.objects.push({type:'coin',lane:safe,z:z+18+i*11,done:false});if(this.rng()<.2)this.objects.push({type:['shield','magnet','double'][Math.floor(this.rng()*3)],lane:safe,z:z+100,done:false});}
 clean(near=false){this.passed++;this.dodges++;if(near)this.nearMisses++;this.combo++;this.bestCombo=Math.max(this.bestCombo,this.combo);if(!this.skill)this.qi=Math.min(100,this.qi+(near?14:10));if(near)this.message('LƯỚT SÁT · '+this.combo+' liên kích');else if(this.combo%5===0)this.message('BỘ PHÁP LIÊN HOÀN ×'+Math.min(4,1+Math.floor(this.combo/5)));}
 get multiplier(){return Math.min(4,1+Math.floor(this.combo/5));}
 update(dt){if(this.mode!=='running')return;dt=clamp(dt,0,.06);const speed=runnerSpeed(this.distance);this.distance+=speed*dt;this.timer-=dt;this.x+=(this.lane-this.x)*Math.min(1,dt*19);for(const k of ['jump','jumpBuffer','slide','invincible','shield','magnet','double','skill','eventTimer'])this[k]=Math.max(0,this[k]-dt);if(this.jump===0&&this.jumpBuffer>0&&this.slide===0){this.jump=RUNNER.jumpDuration;this.jumpSerial++;this.jumpBuffer=0;}if(this.skill===0&&this.previousSkill>0)this.invincible=Math.max(this.invincible,1.2);this.previousSkill=this.skill;if(this.timer<=0){this.spawn();this.timer=Math.max(1.4,2.2-this.distance/6000);}
  for(const o of this.objects){o.z-=speed*dt;if(o.type==='monster'&&o.z<170)this.seen.add(o.monster.id);if(o.done||o.z>14)continue;o.done=true;const gap=Math.abs(this.x-o.lane),near=gap<.42;
   if(o.type==='monster'){if(this.skill>0){this.clean();continue;}if(!near){if(gap<.8)this.clean(true);else this.passed++;continue;}const dodged=o.monster.kind==='jump'&&this.jump>.1||o.monster.kind==='slide'&&this.slide>.1;if(dodged){this.clean();continue;}if(this.invincible>0)continue;if(this.shield>0){this.shield=0;this.invincible=1;this.message('KHIÊN HỘ THÂN');continue;}this.hp--;this.combo=0;this.qi=Math.max(0,this.qi-20);this.lastHit=1;this.invincible=1.5;this.message('Trúng yêu thú · giữ nhịp!');if(this.hp<=0){this.mode='over';break;}}
   else if(o.type==='coin'){if(near||this.magnet>0||this.skill>0){this.coins+=(this.double>0?6:3)*this.multiplier;this.coinCount++;if(!this.skill)this.qi=Math.min(100,this.qi+2);}}
   else if(near||this.skill>0){this[o.type]=o.type==='shield'?12:10;this.message({shield:'KHIÊN HỘ THÂN',magnet:'TỤ LINH · HÚT TIỀN',double:'KIM TÀI · TIỀN ×2'}[o.type]);}
  }
  const progress=[this.coinCount>=30,this.dodges>=8,this.distance>=500],bonuses=[20,35,50];for(let i=0;i<3;i++)if(progress[i]&&!this.goalDone[i]){this.goalDone[i]=true;this.bonus+=bonuses[i];this.message('HOÀN THÀNH THỬ THÁCH · +'+bonuses[i]+' tiền',1.8);}const milestone=Math.floor(this.distance/1000);if(milestone>this.milestone){this.bonus+=(milestone-this.milestone)*30;this.milestone=milestone;this.message('VƯỢT '+milestone*1000+' MÉT · +30 tiền',1.8);}
  this.lastHit=Math.max(0,this.lastHit-dt*2);this.objects=this.objects.filter(o=>o.z>-30);
 }
 settle(state){if(this.settled||this.mode==='ready')return 0;this.settled=true;const reward=this.coins+Math.floor(this.distance/40)+this.bonus;state.stars+=reward;const stats=state.runner||(state.runner={best:0,total:0,runs:0,seen:[]});stats.best=Math.max(stats.best,Math.floor(this.distance));stats.total+=reward;stats.runs++;stats.bestCombo=Math.max(stats.bestCombo||0,this.bestCombo);stats.seen=[...new Set([...stats.seen,...this.seen])];stats.distance=(stats.distance||0)+Math.floor(this.distance);stats.dodges=(stats.dodges||0)+this.dodges;J?.record(state,'run',{distance:Math.floor(this.distance),dodges:this.dodges});return reward;}
}

const api={clamp,crops,buildings,FARM_W,FARM_H,DAY_MS,key,ensureFarm,farmDay,advanceFarm,applyRain,buyMaterial,sleep,waterCell,covering,canPlace,place,farmAction,buySeed,sellProduce,upgradeHouse,RUNNER,runnerSpeed,runnerVisibility,runnerPoint,runnerJumpPose,Runner};
if(typeof window!=='undefined')window.KaiaLifeCore=api;else if(typeof module!=='undefined')module.exports=api;
})();
