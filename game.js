// Runway Realistic. IDs 6–8 are profile exclusives.
// RR-REQ-001, 002, 003, 014, 015. Each event accepts several collections per slot.
const themes = ['Princess Party','Beach Day','Rock Concert','Winter Wonderland','Fairy Forest','Pajama Party'];
const slots = ['hair','top','bottoms','shoes','accessory'];
const clothes = [
  ['Royal curls','Satin bodice','Ball gown skirt','Glass slippers','Golden crown'],
  ['Ocean waves','Sunshine tee','Surf shorts','Flip-flops','Sun hat'],
  ['Punk spikes','Rock jacket','Ripped jeans','Stage boots','Star shades'],
  ['Frost braids','Snow sweater','Snow pants','Snow boots','Cozy beanie'],
  ['Pixie locks','Leaf top','Petal skirt','Vine slippers','Fairy wings'],
  ['Bedhead buns','Moon pajamas','Star pajamas','Bunny slippers','Sleep mask'],
  ['Honey bob','Heart tee','Lilac skirt','Trainers','No accessory'],
  ['Bubblegum','Candy corset','Candy tutu','Berry shoes','Sweetheart bow'],
  ['Midnight','Galaxy tee','Galaxy jeans','Moon boots','Starlight halo'],
  ['Rose braids','Pearl bodice','Silk gown skirt','Rose flats','Pearl tiara'],
  ['Coral curls','Island tee','Palm shorts','Sandals','Straw hat'],
  ['Violet spikes','Star jacket','Disco jeans','Glitter boots','Neon shades'],
  ['Mint buns','Ski sweater','Ski pants','Fur boots','Fuzzy hat'],
  ['Lilac pixie','Blossom top','Tulle skirt','Pixie flats','Moth wings'],
  ['Silver waves','Sleep shirt','Cloud pajamas','Fluffy slippers','Silk mask']
];
const runwayIds = [0,1,2,3,4,5,9,10,11,12,13,14];
// Tops, bottoms, shoes and accessories. Any hairstyle fits every event.
const dressCodes = [
  [[0,9,4,13],[0,4,9,13],[0,4,9,13],[0,9,4,13]],
  [[1,10,4,13],[1,10,4,13],[1,10],[1,2,10,11]],
  [[2,11,1,10],[2,11,4,13],[2,11,0,9],[2,11,0,9]],
  [[3,12],[3,12],[3,12,2,11],[3,12]],
  [[4,13,0,9],[4,13,0,9],[4,13,0,9],[4,13,0,9]],
  [[5,14,1,10],[5,14],[5,14],[5,14]]
];
const names = ['Chloe','Zoe','Clara','Maya','Lily','Ava','Mia','Emma','Isla','Sofia','Ella','Grace'];
// Versatile pieces that earn partial credit at each event (top to accessory).
const closeStyles=[
  [1,11,11,11],[5,2,4,13],[9,1,4,4],[2,2,9,2],[10,10,10,1],[3,1,3,3]
];
const boosts = [
  ['Sneak peek',45,'See which styles fit on one clothing pick.'],
  ['Second chance',90,'Try your first missed pick again.'],
  ['Style guide',150,'See which tops and bottoms fit.'],
  ['Magic mirror',250,'Automatically fix your first miss.'],
  ['Fairy magic',500,'Automatically fix up to two misses.']
];
const shop = [['Candy Pop',25],['Galaxy Glow',40]];
const five = n => Array(5).fill(n);
const themeOf = s => (s.level - 1) % themes.length;
const suitable = (theme,slot,id) => slot===0 || dressCodes[theme][slot-1].includes(id);
// Preserve the outcome and bonus of completed two-card games.
const fits = (s,slot,id) => s.pairs[slot].length===2 ? id===themeOf(s) : suitable(themeOf(s),slot,id);
// RR-REQ-023, 024. The item is worn once, separate from the five picks.
// Only new rounds use partial credit. Original completed scores are immutable.
const pieceScore=(s,i,id)=>fits(s,i,id)?20:
  s.book===true && closeStyles[themeOf(s)][i-1]===id?10:0;
const points = (s,look) => look.reduce((sum,id,i)=>sum+pieceScore(s,i,id),0);
const petBonus=s=>s.book && s.pet>=0 && s.charmTheme===themeOf(s)?10:0;
const resultOf = s => Math.min(100,points(s,s.look)+petBonus(s));
const rivalOf = s => points(s,s.rival);
const unlocked = s => s.level - 1 + Number(s.look.length === 5 && resultOf(s) === 100);
const outfit = s => [...s.look, ...five(6)].slice(0,5);
const range = n => Array.from({length:n}, (_,i) => i);
const choose = (a, random) => a[Math.floor(random()*a.length)];
const owned = s => [6,...range(Math.min(6,unlocked(s))).flatMap(i=>[i,i+9]),...s.bought];
const remaining=s=>s.pet<0 || s.petHint<0?0:Math.max(0,Math.min(5,s.petHint+powerUses(s.pet))-s.look.length);
const hintOn = s => s.peek === s.look.length || remaining(s)>0 ||
  (s.boost === 2 && (s.pairs[0].length===2 ? s.look.length<2 : [1,2].includes(s.look.length))) ||
  s.redo === s.look.length;

// Draw without replacement. During migration, retain both original cards.
function optionsFor(theme,slot,random,keep=[],prior=[]) {
  const pool=runwayIds.filter(id=>!keep.includes(id));
  const take = items => items.splice(Math.floor(random()*items.length),1)[0];
  const good=pool.filter(id=>suitable(theme,slot,id));
  const bad=pool.filter(id=>!suitable(theme,slot,id));
  const cards=keep.slice();
  if(slot>0 && !keep.length) {
    const close=closeStyles[theme][slot-1];
    cards.push(bad.splice(bad.indexOf(close),1)[0]);
  }
  const target=slot===0?5:Math.min(2+Number(random()<.5),good.length+cards.filter(id=>suitable(theme,slot,id)).length);
  const fresh=good.filter(id=>!prior.includes(id));
  if(prior.length && fresh.length) cards.push(good.splice(good.indexOf(choose(fresh,random)),1)[0]);
  while(cards.filter(id=>suitable(theme,slot,id)).length<target) cards.push(take(good));
  while(cards.length<5) cards.push(take(bad));
  return keep.length ? cards : range(5).map(()=>take(cards));
}
function upgrade(s) {
  if(s.look.length===5) return s;
  const pairs=s.pairs[0].length===5?s.pairs:s.pairs.map((pair,i)=>optionsFor(themeOf(s),i,()=>.7,pair));
  if(!s.book && !s.look.length && s.pack.length && s.redo===-1) {
    return {...s,pairs,book:true,ready:false,pet:-1,charmTheme:-1};
  }
  return {...s,pairs};
}

// Create an independent run. random supplies unit interval samples [0,1).
function round(player, level, last, random) {
  const theme = (level - 1) % 6;
  const pairs = range(5).map(i=>optionsFor(theme,i,random,[],player.level===level?player.pairs[i]:[]));
  // RR-REQ-014. Select the score first, then dress the rival to earn it.
  const canAce = player.rival && rivalOf(player)!==100;
  const hits=choose(canAce?[2,3,3,4,4,5]:[2,3,3,4,4],random);
  const misses=[1,2,3,4];
  while(misses.length>5-hits) misses.splice(Math.floor(random()*misses.length),1);
  const rival=pairs.map((cards,i)=>choose(cards.filter(id=>suitable(theme,i,id)!==misses.includes(i)
    && id!==closeStyles[theme][i-1]),random));
  return {...player,level, pairs, rival, name:choose(names.filter(n => n !== last), random),
    look:[], boost:-1, peek:-1, redo:-1, petHint:-1, fixes:[], prize:null,
    book:true,ready:!player.pack.length,pet:-1,charmTheme:-1};
}
function start(random = Math.random) {
  return round({version:2,rev:0,gems:0,profile:five(6),tone:0,tint:0,bought:[],pet:-1,pack:[]},1,'',random);
}

// RR-REQ-004 through 013. Pure transaction. Return original for an illegal
// action, otherwise a new complete save. All costs and awards are whole gems.
function play(old, action, value, random = Math.random) {
  // Older tabs only understand v1. Refuse their writes after the first new
  // transaction by advancing the schema, including for legacy scorecards.
  const s = {...old,version:2,rev:old.rev+1};
  const n = s.look.length, done = n === 5;
  const won = done && resultOf(s) === 100;
  switch(action) {
    case 'pick': {
      if (done || s.ready===false || !range(s.pairs[n].length).includes(value)) return old;
      let id = s.pairs[n][value];
      if (!fits(s,n,id) && s.boost === 1 && s.redo === -1) {
        s.redo = n;
        break;
      }
      if (!fits(s,n,id) && s.fixes.length < s.boost-2) {
        id = s.pairs[n].find(piece=>fits(s,n,piece));
        s.fixes = [...s.fixes,n];
      }
      s.look = [...s.look,id];
      if (n === 4) {
        if (resultOf(s) > rivalOf(s)) s.gems += 5;
        if (resultOf(s) === 100) s.prize = {kind:'box'};
      }
      break;
    }
    case 'boost':
      if (n || s.boost !== -1 || s.redo !== -1 || !range(5).includes(value) || boosts[value][1] > s.gems) return old;
      s.gems -= boosts[value][1];
      s.boost = value;
      break;
    case 'peek':
      if (done || hintOn(s) || s.boost !== 0 || s.peek !== -1 || s.pairs[n].every(id=>fits(s,n,id))) return old;
      s.peek = n;
      break;
    case 'hint':
      if (done || hintOn(s) || s.pet < 0 || s.petHint !== -1 || s.pairs[n].every(id=>fits(s,n,id))) return old;
      s.petHint = n;
      break;
    case 'open':
      if (!won || s.prize.kind !== 'box') return old;
      if (s.pack.length<collection.length && (!s.pack.length || random()<.4)) {
        s.prize = {kind:'egg',id:drawPet(s.pack,random)};
      } else {
        s.prize = {kind:'gems',id:choose([45,60,75,100],random)};
        s.gems += s.prize.id;
      }
      break;
    case 'hatch':
      if (s.prize?.kind !== 'egg') return old;
      if(s.pack.includes(s.prize.id)) {
        const fresh=drawPet(s.pack,random);
        if(fresh<0) { s.gems+=45; s.prize={kind:'gems',id:45}; break; }
        s.prize={kind:'egg',id:fresh};
      }
      s.pack = [...s.pack,s.prize.id];
      s.prize = {kind:'pet',id:s.prize.id};
      break;
    case 'again':
      if (!done || ['box','egg'].includes(s.prize?.kind)) return old;
      return round(s,s.level+Number(won),s.name,random);
    case 'buy':
      if (![0,1].includes(value) || s.bought.includes(7+value) || shop[value][1] > s.gems) return old;
      s.gems -= shop[value][1];
      s.bought = [...s.bought,7+value];
      break;
    case 'wear':
      if (!owned(s).includes(value)) return old;
      s.profile = five(value);
      break;
    case 'change':
      if (!range(5).includes(value) || owned(s).length < 2) return old;
      s.profile = s.profile.map((id,i) => i === value ? owned(s)[(owned(s).indexOf(id)+1)%owned(s).length] : id);
      break;
    case 'tone':
      if (!range(5).includes(value)) return old;
      s.tone = value;
      break;
    case 'tint':
      if (!Number.isInteger(value) || value < 0 || value > unlocked(s)) return old;
      s.tint = value;
      break;
    case 'pet':
      if (n || !s.book || s.redo!==-1 || (value !== -1 && !s.pack.includes(value))) return old;
      s.pet = value;
      s.ready=true;
      s.charmTheme=value===-1?-1:themeOf(s);
      break;
    default: return old;
  }
  return s;
}

// Only consume bounded, known fields. Leave foreign or damaged records alone.
function valid(s) {
  const int = (x,lo,hi) => Number.isSafeInteger(x) && x >= lo && x <= hi;
  const array = (a,len,fn) => Array.isArray(a) && a.length === len && a.every(fn);
  const subset = (a,max,fn) => Array.isArray(a) && a.length <= max && new Set(a).size === a.length && a.every(fn);
  if (!s || ![1,2].includes(s.version) || !int(s.level,1,1e8) || !int(s.rev,0,1e12) ||
      !int(s.gems,0,1e12) || !names.includes(s.name) || !int(s.tone,0,4) ||
      !(array(s.pairs,5,p => array(p,2,x => int(x,0,5)) && p[0] !== p[1] && p.includes(themeOf(s))) ||
        array(s.pairs,5,(p,i)=>array(p,5,x=>runwayIds.includes(x)) && new Set(p).size===5 &&
          p.filter(id=>suitable(themeOf(s),i,id)).length >= 2)) ||
      !array(s.rival,5,(id,i) => s.pairs[i].includes(id)) || !int(s.boost,-1,4) ||
      !Array.isArray(s.look) || s.look.length > 5 || !s.look.every((id,i) => s.pairs[i].includes(id)) ||
      !subset(s.bought,2,id => [7,8].includes(id)) || !subset(s.pack,400,id => int(id,0,399)) ||
      !(s.pet === -1 || s.pack.includes(s.pet)) || !int(s.tint,0,unlocked(s)) ||
      !array(s.profile,5,id => owned(s).includes(id)) || !subset(s.fixes,2,id => int(id,0,4)) ||
      ![s.peek,s.redo,s.petHint].every(x => int(x,-1,4))) return false;
  if(s.book!==undefined && (s.book!==true || typeof s.ready!=='boolean' ||
    (!s.ready && (s.look.length || s.pet!==-1)) || !int(s.charmTheme,-1,5))) return false;
  const p = s.prize;
  if (s.look.length !== 5 || resultOf(s) !== 100) return p === null;
  return p?.kind === 'box' || (p?.kind === 'gems' && [45,60,75,100].includes(p.id)) ||
    (p?.kind === 'egg' && int(p.id,0,399)) || (p?.kind === 'pet' && s.pack.includes(p.id));
}
