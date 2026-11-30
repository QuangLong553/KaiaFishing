const {test}=require('node:test');
const assert=require('node:assert/strict');
const {createPlayer}=require('../music.js');
function audio(blocked=false){return {paused:true,muted:false,currentTime:42,calls:0,pause(){this.paused=true;},play(){this.calls++;if(blocked){blocked=false;return Promise.reject(Object.assign(new Error(),{name:'NotAllowedError'}));}this.paused=false;return Promise.resolve();}};}
test('nhạc tự phát, lặp và giữ vị trí khi gọi lại',async()=>{const a=audio(),p=createPlayer(a);assert.equal(await p.start(),true);await p.start();assert.equal(a.calls,1);assert.equal(a.currentTime,42);assert.equal(a.loop,true);assert.equal(a.autoplay,true);assert.equal(a.volume,.28);});
test('bị chặn autoplay thì phát lại khi có thao tác',async()=>{const a=audio(true),p=createPlayer(a);assert.equal(await p.start(),false);assert.equal(p.waiting,true);assert.equal(await p.start(),true);assert.equal(p.waiting,false);assert.equal(p.error,null);});
test('nút âm thanh tắt và tiếp tục tại vị trí cũ',async()=>{let muted=false;const a=audio(),p=createPlayer(a,()=>muted);await p.start();muted=true;await p.sync();assert.equal(a.paused,true);assert.equal(a.muted,true);await p.start();assert.equal(a.calls,1);muted=false;await p.sync();assert.equal(a.paused,false);assert.equal(a.muted,false);assert.equal(a.currentTime,42);});
