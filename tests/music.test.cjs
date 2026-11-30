const {test}=require('node:test');
const assert=require('node:assert/strict');
const {createPlayer,VIDEO_ID,VOLUME}=require('../music.js');
function fake(){return {time:42,calls:0,pauses:0,setVolume(v){this.volume=v;},unMute(){this.muted=false;},playVideo(){this.calls++;},pauseVideo(){this.pauses++;}};}
test('đúng link nhạc mới, âm lượng bằng nửa mức 28% cũ',()=>{assert.equal(VIDEO_ID,'rV-Rt1KotJA');assert.equal(VOLUME,14);const p=fake(),m=createPlayer();m.attach(p);assert.equal(p.volume,14);assert.equal(p.calls,1);m.onState(1);m.start();assert.equal(p.calls,1);assert.equal(p.time,42);});
test('autoplay bị chặn được thử lại sau thao tác, không tự nhận là đã phát',()=>{const p=fake(),m=createPlayer();m.attach(p);assert.equal(m.playing,false);m.onBlocked();assert.equal(m.waiting,true);m.gesture();assert.equal(p.calls,2);m.onState(1);assert.equal(m.waiting,false);assert.equal(m.playing,true);m.gesture();assert.equal(p.calls,2);});
test('tắt tiếng hoặc ẩn tab thì dừng, bật lại giữ vị trí và âm lượng',()=>{let muted=true,visible=true;const p=fake(),m=createPlayer(()=>muted,()=>visible);m.attach(p);assert.equal(p.calls,0);muted=false;m.sync();assert.equal(p.calls,1);m.onState(1);visible=false;m.sync();assert.ok(p.pauses>=2);visible=true;m.sync();assert.equal(p.calls,2);assert.equal(p.time,42);assert.equal(p.volume,14);});
