// RR-REQ-019 through 024. Exercise the shipped data, art and pure rules together.
const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const src=['pets.js','game.js','art.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n');
const {categories,collection,drawPet,start,play,round,points,resultOf,valid,upgrade,petBonus,
  charmFor,charmArt,petArt,remaining,themeOf,rivalOf}=vm.runInNewContext(src+
  ';({categories,collection,drawPet,start,play,round,points,resultOf,valid,upgrade,petBonus,charmFor,charmArt,petArt,remaining,themeOf,rivalOf})');
assert.equal(new Set(categories.map(c=>c.name)).size,100);
assert.equal(new Set(collection.map(p=>p.name)).size,400);
assert.equal(collection[0].label,'Luna the kitten');
assert.equal(collection[1].label,'Pip the bunny');
assert.equal(collection[2].label,'Nova the dragon');
for(const name of ['Leaf','Castle','Fairy','Scuba','Underwater']) assert(categories.some(c=>c.name===name));
const images=new Set();
for(const cat of categories) {
  const pets=collection.filter(p=>p.category===cat.name);
  assert.deepEqual([...pets.map(p=>p.rarity)],['Regular','Rare','Ultra Rare','Legendary']);
  for(const p of pets) {
    const art=petArt(p.id);
    assert(!/undefined|NaN/.test(art+p.label+p.story));
    images.add(art);
    assert.equal(new Set(Array.from({length:6},(_,i)=>charmFor(p.id,i).label)).size,6);
    assert.equal(new Set(Array.from({length:6},(_,i)=>charmArt(p.id,i))).size,6);
  }
}
assert.equal(images.size,400);
for(let event=0;event<6;event++) assert.equal(new Set(collection.map(p=>charmArt(p.id,event))).size,400);
const same=()=>.3, pack=[];
for(let i=0;i<400;i++) {
  const id=drawPet(pack,same);
  assert(!pack.includes(id) && id>=0 && id<400);
  pack.push(id);
}
assert.equal(drawPet(pack,same),-1);
const first=start(same);
const active=round({...first,pack},1,'',same);
assert.equal(active.ready,false);
assert.equal(play(active,'pick',0),active);
assert.equal(play(active,'pet',400),active);
assert(!valid({...active,pack:[0,0]}));
assert(!valid({...active,pack:[400]}));
const cards=[[0,1,2,3,4],[0,1,2,3,4],[0,11,2,3,4],[0,1,11,3,4],[0,1,2,11,4]];
function finish(look,pet=0) {
  let s=play({...active,pairs:cards,rival:[0,0,0,0,0]},'pet',pet);
  assert(valid(s));
  for(const pick of look) s=play(s,'pick',pick);
  assert(valid(s));
  return s;
}
const win=finish([0,1,0,0,0]);
assert.equal(points(win,win.look),90);
assert.equal(resultOf(win),100);
assert.equal(win.prize.kind,'box');
assert.equal(win.gems,0);
assert.equal(petBonus({...win,charmTheme:4}),0);
assert.equal(resultOf(finish([0,0,0,0,0])),100);
assert.equal(resultOf(finish([0,1,0,0,0],-1)),90);
const retry=finish([0,2,0,0,0]);
assert.equal(resultOf(retry),90);
assert.equal(retry.prize,null);
assert.equal(play(retry,'again',0,same).ready,false);
assert.equal(play(win,'open',0,()=>0).prize.kind,'gems');
const last=play({...win,pack:pack.filter(id=>id!==399)},'open',0,()=>0);
assert.equal(last.prize.id,399);
const done=play(last,'hatch');
assert.equal(done.pack.length,400);
assert.equal(play(done,'hatch'),done);
assert.equal(play(done,'again',0,same).ready,false);
for(const id of pack) {
  let s=play(active,'pet',id);
  assert.equal(petBonus(s),10);
  assert.equal(play(s,'hint'),s);
  s=play(s,'pick',0);
  assert.equal(play(s,'pet',-1),s);
  s=play(s,'hint');
  for(let i=0;i<4;i++){
    assert.equal(remaining(s),Math.max(0,Math.floor(id/100)+1-i));
    assert.equal(play(s,'hint'),s);
    s=play(s,'pick',0);
    assert(valid(JSON.parse(JSON.stringify(s))));
  }
}
for(let level=1;level<=6;level++){
  for(const n of [0,.3,.6,.99]){
    const r=round({...first,pack},level,'',()=>n);
    assert(valid(r));
    assert([40,60,80,100].includes(rivalOf(r)));
    const picked=play(r,'pet',0);
    assert.equal(picked.charmTheme,themeOf(r));
    for(let i=1;i<5;i++) {
      const scored=r.pairs[i].map(id=>points(r,[...r.rival.slice(0,i),id])-points(r,r.rival.slice(0,i)));
      assert(scored.filter(n=>n===20).length>=2);
      assert.equal(scored.filter(n=>n===10).length,1);
      assert(scored.includes(0));
    }
  }
}
const old={...win,version:1,pack:[0,1,2],pet:0,look:[0,1,0,0,0],prize:null};
delete old.book;delete old.ready;delete old.charmTheme;
assert(valid(old));
assert.equal(resultOf(upgrade(old)),80);
assert.equal(first.version,2);
const migrated=play(upgrade(old),'tone',1);
assert.equal(migrated.version,2);
assert(valid(migrated));
assert.equal(resultOf(migrated),80);
assert.equal(play(upgrade({...old,look:[]}),'pet',0).version,2);
assert.equal(upgrade({...old,look:[]}).ready,false);
assert.equal(petBonus(upgrade({...old,look:[0]})),0);
console.log('400 distinct pets and illustrations, 2,400 event items, powers, migration, last egg, full book, scoring and ties passed');
