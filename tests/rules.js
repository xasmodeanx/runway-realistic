// Run from the project root. No external test dependency.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const files = ['pets.js','book.js','art.js','game.js','stage.js','ui.js','build.js','style.css'];
for(const f of files) {
  const src = fs.readFileSync(f,'utf8');
  if(f.endsWith('.js')) new vm.Script(src,{filename:f});
  assert(!/[ \t]+$/m.test(src) && !src.includes('\t'),f);
  assert(!/\beval\(|new Function|document\.write|\bfetch\(|XMLHttpRequest|https?:\/\/(?!www\.w3\.org\/2000\/svg)/.test(src),f);
}
const source=fs.readFileSync('pets.js','utf8')+'\n'+fs.readFileSync('game.js','utf8');
const {start,play,valid,hintOn,unlocked,round,rivalOf,resultOf,fits,upgrade}=vm.runInNewContext(source+';({start,play,valid,hintOn,unlocked,round,rivalOf,resultOf,fits,upgrade})');
const seed=()=>.3;
function step(s,a,v,rand=seed) {
  const before=JSON.stringify(s);
  const next=play(s,a,v,rand);
  assert.equal(before,JSON.stringify(s));
  assert(valid(next),a);
  return next;
}
// RR-REQ-014 to 016. A repeating random source used to make perfect rivals forever.
assert(rivalOf(start(seed))<100,'First rival should leave room for a win');
function original() {
  const s=start(seed);
  s.version=1;
  delete s.book;
  delete s.ready;
  delete s.charmTheme;
  return {...s,pairs:Array(5).fill([0,2]),rival:Array(5).fill(0)};
}
// RR-REQ-001 to 009. Original saves retain all 32 outfits and six rival scores.
for(let mask=0;mask<32;mask++) for(let hits=0;hits<=5;hits++){
  let s=original();
  s.rival=s.pairs.map((pair,i)=>pair[Number(i>=hits)]);
  let matches=0;
  for(let i=0;i<5;i++){
    const bad=(mask>>i)&1;
    matches+=1-bad;
    s=step(s,'pick',bad);
  }
  assert.equal(s.gems,matches>hits?5:0);
  assert.equal(unlocked(s),Number(matches===5));
  assert.equal(step(s,'pick',0),s);
  if(matches===5) {
    assert.equal(step(s,'again'),s);
    s=step(s,'open');
    assert.equal(s.prize.kind,'egg');
    assert.equal(step(s,'open'),s);
    s=step(s,'hatch');
    assert.equal(step(s,'hatch'),s);
    assert(s.pack.includes(s.prize.id));
    assert.equal(s.pet,-1);
    assert(!valid({...s,pack:[],pet:-1}));
    s=step(s,'wear',0);
    assert(s.profile.every(x=>x===0));
  } else assert.equal(s.prize,null);
  const next=step(s,'again');
  assert.notEqual(next.name,s.name);
  assert.equal(next.level,matches===5?2:1);
  assert.equal(next.profile,s.profile);
}
// RR-REQ-008, 009, 010, 011. Pet, prize and exact-balance shop.
let s={...original(),pack:[1],pet:1};
s=step(s,'hint');
assert(hintOn(s));
s=step(s,'pick',0);
assert(!hintOn(s));
assert.equal(step(s,'hint'),s);
for(let i=1;i<5;i++) s=step(s,'pick',0);
s=step(s,'open',null,()=>.99);
assert.equal(s.gems,100);
assert.equal(step(s,'open'),s);
s=step({...s,gems:25},'buy',0);
assert.equal(s.gems,0);
assert.equal(step(s,'buy',0),s);
assert.equal(step(s,'buy',1),s);
// RR-REQ-012, 013. Paid advantages have independent prices and effects.
[45,90,150,250,500].forEach((cost,id)=>{
  let p={...original(),gems:cost-1};
  assert.equal(step(p,'boost',id),p);
  p=step({...p,gems:cost},'boost',id);
  assert.equal(p.gems,0);
  assert.equal(step(p,'boost',0),p);
  if(id===0) { p=step(p,'peek'); assert(hintOn(p)); }
  if(id===1) { p=step(p,'pick',1); assert.equal(p.look.length,0); assert(hintOn(p)); }
  for(let i=0;i<5;i++){
    if(id===2) assert.equal(hintOn(p),i<2);
    p=step(p,'pick',Number(id>=3 && i<id-2));
  }
  assert.equal(p.prize.kind,'box');
  assert.equal(step(step(step(p,'open'),'hatch'),'again').boost,-1);
});
for(const x of [null,{}, {...s,version:3},{...s,name:'<svg>'},{...s,look:[-1]}]) assert(!valid(x));
// RR-REQ-001, 002, 014, 015. Exercise the new cards across all six themes.
const high=()=>.99;
let prior=start(high);
const seen=new Set();
for(let index=0;index<36;index++) {
  const level=1+Math.floor(index/3);
  const next=round(prior,level,prior.name,high);
  assert(valid(next));
  assert(rivalOf(prior)!==100 || rivalOf(next)!==100);
  seen.add(rivalOf(next));
  for(let i=0;i<5;i++) {
    const cards=next.pairs[i];
    assert.equal(new Set(cards).size,5);
    assert(cards.filter(id=>fits(next,i,id)).length >= (i?2:5));
  }
  if(prior.level===level) assert(next.pairs[0].some(id=>!prior.pairs[0].includes(id)));
  let paths=0;
  for(let code=0;code<3125;code++) {
    const look=next.pairs.map((cards,i)=>cards[Math.floor(code/5**i)%5]);
    if(resultOf({...next,look})===100) paths++;
  }
  assert(paths>=80);
  for(const route of [0,1]) {
    let run=next;
    for(let i=0;i<5;i++){
      const good=run.pairs[i].filter(id=>fits(run,i,id));
      run=step(run,'pick',run.pairs[i].indexOf(good[route]));
    }
    assert.equal(resultOf(run),100);
    assert.equal(run.prize.kind,'box');
  }
  prior=next;
}
assert(seen.has(100) && seen.has(80));
const mixed={...start(seed),look:[5,9,4,0,13]};
assert.equal(resultOf(mixed),100);
assert.equal(resultOf({...mixed,look:[5,9,4,1,13]}),80);
const old=step(original(),'pick',0);
const up=upgrade(old);
assert(valid(up));
assert.deepEqual(up.look,old.look);
assert.deepEqual(up.rival,old.rival);
assert.equal(resultOf(up),20);
const lost={...original(),look:[2,0,0,0,0]};
assert.equal(upgrade(lost),lost);
assert.equal(resultOf(lost),80);
const pet={...start(seed),pet:1,pack:[1]};
assert.equal(step(pet,'hint'),pet);
assert.equal(step(step(pet,'pick',4),'hint').petHint,1);
// RR-REQ-002, RR-REQ-015. Expected collection IDs by event, top through accessory.
// Each row has full-credit groups followed by one partial-credit ID per slot.
const events=[
  ['0 4 9 13','0 4 9 13','0 4 9 13','0 4 9 13',[1,11,11,11]],
  ['1 4 10 13','1 4 10 13','1 10','1 2 10 11',[5,2,4,13]],
  ['1 2 10 11','2 4 11 13','0 2 9 11','0 2 9 11',[9,1,4,4]],
  ['3 12','3 12','2 3 11 12','3 12',[2,2,9,2]],
  ['0 4 9 13','0 4 9 13','0 4 9 13','0 4 9 13',[10,10,10,1]],
  ['1 5 10 14','5 14','5 14','5 14',[3,1,3,3]]
];
for(const [event,expected] of events.entries()){
  const run=round(start(seed),event+1,'',seed);
  const score=(id,i)=>i===0 || expected[i-1].split(' ').includes(String(id)) ? 20 :
    expected[4][i-1]===id ? 10 : 0;
  for(let code=0;code<3125;code++){
    const look=run.pairs.map((cards,i)=>cards[Math.floor(code/5**i)%5]);
    assert.equal(resultOf({...run,look}),look.map(score).reduce((a,b)=>a+b,0));
  }
}
// RR-REQ-012, RR-REQ-013. Exercise current offers independently of legacy pairs.
for(const [id,cost] of [45,90,150,250,500].entries()){
  let r={...start(seed),gems:cost-1};
  assert.equal(step(r,'boost',id),r);
  r=step({...r,gems:cost},'boost',id);
  assert.equal(r.gems,0);
  assert.equal(hintOn(r),false);
  r=step(r,'pick',0);
  if(id===0) r=step(r,'peek');
  assert.equal(hintOn(r),id===0 || id===2);
  for(let i=1;i<=4;i++){
    const miss=r.pairs[i].findIndex(x=>![0,4,9,13].includes(x));
    r=step(r,'pick',miss);
    if(id===1 && i===1){
      assert.equal(r.look.length,1);
      assert(hintOn(r));
      r=step(r,'pick',miss);
    }
    assert.equal(r.look.length,i+1);
    assert.equal(hintOn(r),id===2 && i===1);
    assert.equal(r.fixes.length,Math.min(i,Math.max(0,id-2)));
  }
}
console.log('192 legacy cases, 36 five-choice rounds, rival limits, prizes, pets, shop, advantages and source checks passed');
