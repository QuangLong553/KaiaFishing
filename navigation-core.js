'use strict';
(()=>{
const hub=[['cultivate',1200,440],['beach',240,370],['boat',240,690],['deep',240,1010],['camp',2160,370],['pool',2160,690],['bugs',2160,1010],['mining',470,1370],['shop',1200,1370],['home',1930,1370],['farm',900,1370],['runner',1500,1370],['village',680,1140],['orchard',1720,1140],['snow',650,530],['ruins',1750,530],['sky',900,390],['bazaar',1500,390]];
function graph(regions){const out={hub:hub.map(([id,x,y])=>({id,x,y}))};for(const id of Object.keys(regions.defs))out[id]=regions.layout(id).gates.map(g=>({...g}));out.farm=[{id:'village',x:29.5*48,y:12.5*48},{id:'hub',exit:true}];out.runner=[{id:'hub',exit:true}];out.home=[{id:'hub',exit:true}];for(const gates of Object.values(out))for(const gate of gates)if(!out[gate.id])out[gate.id]=[{id:'hub',exit:true}];return out;}
function route(edges,from,target){if(!edges[from]||!edges[target])return null;const queue=[[from]],seen=new Set([from]);for(let i=0;i<queue.length;i++){const path=queue[i],last=path.at(-1);if(last===target)return path;for(const gate of edges[last])if(!seen.has(gate.id)){seen.add(gate.id);queue.push([...path,gate.id]);}}return null;}
function waypoint(edges,path){return path?.length>1?edges[path[0]]?.find(g=>g.id===path[1])||null:null;}
const api={hub,graph,route,waypoint};if(typeof module==='object'&&module.exports)module.exports=api;else window.KaiaNavigationCore=api;
})();
