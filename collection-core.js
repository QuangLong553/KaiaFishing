'use strict';
(()=>{
function page(items,records,{query='',rarity='all',shadow=0,discovered=false,page=1,pageSize=60}={},catalog){const q=query.trim().normalize('NFC').toLocaleLowerCase('vi'),ordered=catalog.sorted(items),filtered=ordered.filter(f=>(rarity==='all'||f.rarity===rarity)&&(!shadow||f.shadow===Number(shadow))&&(!discovered||records[f.id]?.count>0)&&(!q||(records[f.id]?.count>0&&[f.name,f.scientificName||''].some(v=>v.toLocaleLowerCase('vi').includes(q))))),pages=Math.max(1,Math.ceil(filtered.length/pageSize)),index=Math.max(1,Math.min(pages,Math.floor(Number(page)||1)));return {items:filtered.slice((index-1)*pageSize,index*pageSize),total:ordered.length,found:ordered.filter(f=>records[f.id]?.count>0).length,matched:filtered.length,pages,page:index};}
const api={page};if(typeof module==='object'&&module.exports)module.exports=api;else window.KaiaCollectionCore=api;
})();
