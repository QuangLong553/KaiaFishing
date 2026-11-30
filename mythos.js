'use strict';
(() => {
const rarities = {
  legendary: {label:'Huyền thoại',bg:'bg-rose-100',text:'text-rose-700',color:'#ef6384',rank:5,title:'HUYỀN THOẠI XUẤT THẾ',duration:3300},
  epic: {label:'Sử thi',bg:'bg-orange-100',text:'text-orange-700',color:'#fb9d48',rank:6,title:'SỬ THI THỨC TỈNH',duration:3800},
  mythic: {label:'Thần thoại',bg:'bg-cyan-100',text:'text-cyan-700',color:'#70e6ef',rank:7,title:'TINH HÀ GIÁNG THẾ',duration:4300},
  supreme: {label:'Chí tôn',bg:'bg-fuchsia-100',text:'text-fuchsia-700',color:'#e9a3ff',rank:8,title:'CHÍ TÔN LÂM THẾ',duration:5000}
};
const fish = [
  ['mutantgoby','Cá Bống Biến Dị','uncommon',3,150,35,85,['camp','pool'],'all','goby'],
  ['thunderdragon','Lôi Long Ngư','rare',5,950,250,620,['boat','deep'],'all','dragon'],
  ['skyjaw','Đỗi Thiên Kiều Chủy','rare',5,880,200,550,['camp','pool'],'day','carp'],
  ['thousandbleak','Thiên Cân Bạch Điều','rare',5,1050,300,750,['camp','boat'],'all','carp'],
  ['pipafish','Tỳ Bà Ngư','vip',6,2600,600,1600,['camp','deep'],'night','catfish'],
  ['tenthousandcarp','Vạn Cân Thảo Ngư','vip',7,14800,3000,8000,['camp','pool'],'all','carp'],
  ['blackcatking','Hắc Niêm Ngư Vương','vip',7,15300,3500,8500,['camp','deep'],'night','catfish'],
  ['tenthousanddragon','Vạn Cân Giao Ngư Long','vip',7,16800,4000,10000,['boat','deep'],'all','dragon'],
  ['lotuselectric','Liên Dung Điện Ngư','vip',7,15900,3200,9200,['pool','deep'],'night','electric'],
  ['mutantdevilshark','Ma Sa Biến Dị','legendary',8,28000,8000,18000,['boat','deep'],'night','shark'],
  ['dragonkoi','Long Hình Cẩm Lý','legendary',8,30000,9000,20000,['pool','camp'],'day','koi'],
  ['halafish','Hà La Ngư','legendary',8,32000,10000,24000,['deep','camp'],'night','hydra'],
  ['giantarapaima','Cự Cốt Thiệt Ngư','epic',9,60000,20000,50000,['camp','deep'],'all','arapaima'],
  ['goldendragoncarp','Kim Long Lý Ngư','epic',9,68000,25000,60000,['pool','boat'],'day','koi'],
  ['greatkun','Đại Côn','mythic',10,125000,70000,160000,['boat','deep'],'night','kun'],
  ['leviathan','Leviathan','supreme',10,250000,120000,300000,['deep'],'all','leviathan']
].map(([id,name,rarity,shadow,price,minCm,maxCm,locs,time,family]) => ({id:'myth_'+id,name,rarity,shadow,price,minCm,maxCm,locs,time,family,emoji:family==='kun'?'🐋':family==='shark'?'🦈':'🐉',series:'van-can'}));
const mansions = [
  ['giac','Giác Mộc Giao','wood','dragon'],['cang','Cang Kim Long','metal','dragon'],['de','Đê Thổ Lạc','earth','carp'],['phong','Phòng Nhật Thố','sun','koi'],['tam','Tâm Nguyệt Hồ','moon','koi'],['vi','Vĩ Hỏa Hổ','fire','shark'],['co','Cơ Thủy Báo','water','shark'],
  ['dau','Đẩu Mộc Giải','wood','carp'],['nguu','Ngưu Kim Ngưu','metal','catfish'],['nu','Nữ Thổ Bức','earth','hydra'],['hu','Hư Nhật Thử','sun','goby'],['nguy','Nguy Nguyệt Yến','moon','koi'],['that','Thất Hỏa Trư','fire','goby'],['bich','Bích Thủy Du','water','carp'],
  ['khue','Khuê Mộc Lang','wood','shark'],['lau','Lâu Kim Cẩu','metal','shark'],['vi_tho','Vị Thổ Trĩ','earth','koi'],['mao','Mão Nhật Kê','sun','koi'],['tat','Tất Nguyệt Ô','moon','hydra'],['chuy','Chủy Hỏa Hầu','fire','dragon'],['sam','Sâm Thủy Viên','water','catfish'],
  ['tinh_moc','Tỉnh Mộc Hãn','wood','catfish'],['quy','Quỷ Kim Dương','metal','dragon'],['lieu','Liễu Thổ Chương','earth','carp'],['tinh_nhat','Tinh Nhật Mã','sun','dragon'],['truong','Trương Nguyệt Lộc','moon','koi'],['duc','Dực Hỏa Xà','fire','electric'],['chan','Chẩn Thủy Dẫn','water','electric']
];
const elementColors={wood:'#75dc9c',metal:'#f5d77f',earth:'#dfac72',sun:'#ffcf6b',moon:'#bcabff',fire:'#ff7973',water:'#72dcf4'};
mansions.forEach(([id,name,element,family],i) => fish.push({id:'star_'+id,name,rarity:'mythic',shadow:i%7===1||i%7===4?10:9,price:88000+i*1200,minCm:40000+i*500,maxCm:100000+i*1500,locs:i<7?['pool','camp']:i<14?['deep']:i<21?['boat','beach']:['camp','pool','deep'],time:element==='sun'?'day':element==='moon'?'night':'all',family,element,starIndex:i,emoji:'✦',series:'constellation'}));
const rank = rarity => ({trash:0,common:1,uncommon:2,rare:3,vip:4}[rarity] ?? rarities[rarity]?.rank ?? 1);
const fraction = shadow => Math.min(.94,Math.max(.1,Number(shadow)/10||.1));
const snapBase = shadow => [0,.005,.015,.035,.08,.15,.28,.45,.56,.65,.74][Math.max(1,Math.min(10,Math.round(shadow)))] || .005;
function art(def) {
  if(!def.family)return null;
  let hash=0;for(const ch of def.id)hash=(hash*31+ch.charCodeAt(0))>>>0;
  const hue=hash%360,color=elementColors[def.element]||rarities[def.rarity]?.color||`hsl(${hue},65%,65%)`,dark=`hsl(${hue},48%,22%)`,family=def.family;
  const serpent=['dragon','electric','leviathan','hydra'].includes(family),shark=family==='shark',kun=family==='kun',koi=family==='koi';
  const outline=serpent?'M95 143Q190 28 285 125T485 116Q532 72 597 114Q561 158 503 151Q393 241 280 158T95 143Z':kun?'M90 146Q122 35 385 70Q535 53 596 134Q543 206 356 197Q200 218 90 146Z':shark?'M97 146Q262 61 463 99L587 128L605 151Q537 163 472 167Q244 218 97 146Z':'M92 146Q240 30 462 92Q555 105 596 143Q541 192 454 195Q229 245 92 146Z';
  let parts=`<path d="M114 143L12 70L43 144L12 218Z" fill="${color}" stroke="${dark}" stroke-width="5"/><path d="${outline}" fill="url(#body)" stroke="${dark}" stroke-width="5"/>`;
  parts+=`<path d="M249 94L${shark?318:291} 17L379 91M250 189L316 242L373 190" fill="${color}" stroke="${dark}" stroke-width="4"/><path d="M413 148Q365 127 360 162L408 183Z" fill="${color}" opacity=".85"/>`;
  if(koi)parts+=`<path d="M175 120Q220 61 273 99L251 158L186 176ZM342 100Q390 71 430 113L405 178L358 169Z" fill="#fff0bd" opacity=".7"/>`;
  if(serpent)for(let i=0;i<7;i++)parts+=`<path d="M${160+i*45} ${99+i%2*17}l18 -39l16 39" fill="${color}" stroke="${dark}" stroke-width="3"/>`;
  if(['dragon','koi','leviathan','catfish'].includes(family))parts+=`<path d="M519 108L506 47L535 77L560 37L562 105M566 166Q611 221 630 182M543 174Q584 236 606 226" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round"/>`;
  if(family==='hydra')parts+=`<path d="M450 147Q471 41 545 46L572 68L535 90Q495 94 484 156M453 151Q484 217 553 199L585 218L548 237Q461 241 422 175" fill="url(#body)" stroke="${dark}" stroke-width="4"/>`;
  if(family==='electric')parts+=`<path d="M164 132L202 153L228 107L270 165L305 124L346 160L384 123L431 145" fill="none" stroke="#fff8b2" stroke-width="8"/>`;
  if(family==='arapaima')for(let i=0;i<8;i++)parts+=`<path d="M${186+i*32} 108q-18 38 0 72" fill="none" stroke="${color}" stroke-width="5" opacity=".7"/>`;
  parts+=`<path d="M477 111Q457 146 476 178" fill="none" stroke="${dark}" stroke-width="5"/><circle cx="548" cy="126" r="12" fill="#fff1c6"/><circle cx="551" cy="126" r="6" fill="#13282c"/><path d="M566 155L592 148" stroke="${dark}" stroke-width="4"/>`;
  if(def.series==='constellation') {
    const points=Array.from({length:5},(_,j)=>[175+j*65,132+Math.sin((def.starIndex+1)*(j+1))*25]);
    parts+=`<path d="${points.map(([x,y],i)=>(i?'L':'M')+x+' '+y).join('')}" stroke="#fff8d3" fill="none" stroke-width="3"/>`;
    for(const [x,y] of points)parts+=`<path d="M${x-8} ${y}h16M${x} ${y-8}v16" stroke="#fff9d7" stroke-width="3"/><circle cx="${x}" cy="${y}" r="4" fill="#fff"/>`;
  }
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 260"><defs><linearGradient id="body" x2="0" y2="1"><stop stop-color="${color}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs>${parts}</svg>`);
}
window.KaiaMythos={fish,rarities,rank,fraction,snapBase,art};
})();
