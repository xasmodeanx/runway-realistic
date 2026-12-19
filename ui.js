// Browser controller. RR-REQ-001 to 013. Do not display rewards until saved.
const $ = sel => document.querySelector(sel);
const game = $('#game'), dialog = $('dialog');
const key = 'runway-realistic-v1';
let state, raw, temporary = false, panel = '', sound = true, audio, busy = false;
let noteTimer, warning = '', blockedUntil = 0, savedFocus = '', feedback = '';
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let sceneTimer;
const gem = n => `<span class="gem">${icon('gem')}${n}</span>`;
const button = (act,text,id='',cls='',attrs='') =>
  `<button class="${cls}" data-action="${act}" data-value="${id}" ${attrs}>${text}</button>`;
const disabled = b => b?'disabled':'';
const title = () => themes[themeOf(state)];
function announce(text) {
  clearTimeout(noteTimer);
  $('#notice').textContent = text;
  noteTimer = setTimeout(()=>$('#notice').textContent='',3000);
}
function chime(notes) {
  if (!sound || !window.AudioContext) return;
  try {
    audio ||= new AudioContext();
    audio.resume().catch(()=>{});
    notes.forEach((freq,i)=>{
      const t=audio.currentTime+i*.105, o=audio.createOscillator(), v=audio.createGain();
      o.frequency.value=freq;
      v.gain.setValueAtTime(.055,t);
      v.gain.exponentialRampToValueAtTime(.0001,t+.39);
      o.connect(v).connect(audio.destination);
      o.start(t);
      o.stop(t+.41);
    });
  } catch { sound=false; }
}
function header() {
  const logo = `<div class="logo" aria-label="Runway Realistic">${icon('crown')}Runway<br><span>Realistic</span></div>`;
  return `<header>${logo}<nav><div aria-label="${state.gems} gems">${gem(state.gems)}</div>
    ${button('profile',icon('profile')+'Profile','','nav')}
    ${button('shop',icon('shop')+'Shop','','nav')}
    ${button('sound',icon(sound?'sound':'mute'),'','audio',`aria-label="Turn sound ${sound?'off':'on'}"`)}
    ${button('help','?','','audio','aria-label="How to play"')}</nav></header>`;
}
function choices() {
  const s=state, n=s.look.length, hint=hintOn(s);
  if(s.ready===false) return `<section class="results"><h2 id="pick">Who’s coming with you?</h2>
    <p>Choose one pet for ${title()} before picking your outfit.</p>
    <div class="actions">${button('pet','Go solo',-1,'secondary')}${button('book',bookIcon()+'Choose a pet')}</div></section>`;
  const count=s.pairs[n].filter(id=>fits(s,n,id)).length;
  const free=count===5;
  const tools=[];
  if (n===0 && s.boost===-1) tools.push(button('boosts',icon('boost')+'Advantages','','boost'));
  if (s.boost!==-1) tools.push(`<span class="badge">${boosts[s.boost][0]}</span>`);
  if (!free && s.boost===0 && s.peek===-1) tools.push(button('peek','Show matches','','boost',disabled(hint)));
  if (!free && s.pet>=0 && s.petHint===-1) {
    const uses=Math.min(5-n,powerUses(s.pet));
    tools.push(button('hint',petArt(s.pet)+`<span>Pet power<small>${uses} ${uses===1?'pick':'picks'}</small></span>`,'','boost',disabled(hint)));
  }
  if(remaining(s)) tools.push(`<span class="badge">Power • ${remaining(s)} left</span>`);
  const opts = s.pairs[n].map((id,i)=>{
    const match = hint && fits(s,n,id);
    return button('pick',`<span class="number">${i+1}</span>
      <span class="piece">${item(id,n)}</span><span>${clothes[id][n]}${match?'<small>★ Fits</small>':''}</span>`,
      i,'pick '+(match?'match':''),`aria-keyshortcuts="${i+1}"`);
  }).join('');
  return `<aside>${tools.join('')}</aside><section class="picker" aria-label="Outfit choices">
    <div id="pick"><h2>Choose your ${slots[n]} <span>${n+1} / 5</span></h2>
    <p class="guide">${free?'All five fit! Pick your favorite. +20 points':`${count} styles fit • ${points(s,s.look)} outfit points`}${petBonus(s)?' · Pet +10':''}</p></div>
    <div class="options">${opts}</div></section>`;
}
function results() {
  const s=state, score=resultOf(s), rival=rivalOf(s), p=s.prize;
  const msg=score>rival?`You beat ${s.name}! +5 gems`:score===rival?`You tied ${s.name}. No bonus.`:`${s.name} won the 5-gem challenge.`;
  let next='', detail='';
  if (!p) {
    next=button('again','Try again');
    detail=`${points(s,s.look)} outfit points${petBonus(s)?' + 10 from your pet':''}. Get 100 to dance!`;
  } else if (p.kind==='box') {
    detail=`Level ${s.level+1} unlocked! New profile ${s.level<=6?'outfit and ':''}color.`;
    next=button('open',icon('box')+'Open prize box');
  } else if (p.kind==='egg') {
    detail='A magical egg! Who’s inside?';
    next=button('hatch',icon('egg')+'Hatch egg');
  } else {
    detail=p.kind==='gems'?`Prize box • +${p.id} gems!`:`${pets[p.id]} joined your book!`;
    next=(p.kind==='pet'?button('meet','Meet '+pets[p.id].split(' ')[0],'','secondary'):'')+
      button('profile','Style my profile','','secondary')+button('again',`Level ${s.level+1} →`);
  }
  return `<section class="results"><h2>${score===100?'Perfect! ':''}${score} / 100</h2>
    <strong>${s.name} scored ${rival}. ${msg}</strong>
    <p>${detail}</p><div class="actions">${button('score','My score','','secondary')}
    ${p?button('replay',reduced.matches?'Play dance':'Replay dance','','secondary'):''}${next}</div></section>`;
}
function confetti() {
  return `<div class="confetti" aria-hidden="true">${range(52).map(i=>`<i style="left:${i*47%100}%;animation-delay:${i%11*.13}s;background:${['#fff893','#ff4c96','#53fff1','#a7f','#fff'][i%5]}"></i>`).join('')}</div>`;
}
// Rebuild from the settled snapshot. Restore keyboard position after swaps.
function render(celebrate=false,dir='') {
  clearTimeout(sceneTimer);
  const s=state, done=s.look.length===5, won=done && resultOf(s)===100;
  game.className=(done?'finished':'running')+(won?' won':'')+(celebrate?' celebrate':'');
  game.innerHTML=header()+`<div class="theme"><div>★ &nbsp; LEVEL ${s.level} &nbsp; ★</div><h1>${title()}</h1></div>
    <div class="rival actor"><span>${s.name} <small>• Rival</small></span>${doll(s.rival,(names.indexOf(s.name)+1)%5)}</div>
    <div class="hero actor ${dir}" role="img" aria-label="Your outfit, ${outfit(s).map((id,i)=>clothes[id][i]).join(', ')}">
    ${doll(outfit(s),s.tone,0,petBonus(s)?s.pet:-1,themeOf(s))}</div>
    ${!celebrate && !done && s.ready!==false?button('book',bookIcon()+'Pet book','','bookButton'):''}
    ${s.pet<0?'':`<div class="pet">${petArt(s.pet)}</div>`}
    ${celebrate?confetti()+`<section class="encore"><h2>100 / 100</h2><p>Victory dance!</p>${button('skip','Skip dance','','secondary')}</section>`:done?results():choices()}
    ${warning?`<div class="warning">${warning}</div>`:''}`;
  if (panel) show(panel);
  else if(s.ready===false) openBook();
  if (celebrate) {
    $('#spoken').textContent='Perfect score! Up you go! Time to dance.';
    $('[data-action=skip]').focus({preventScroll:true});
    sceneTimer=setTimeout(endDance,4700);
  }
}
function endDance() {
  if(!game.classList.contains('celebrate')) return;
  render();
  $('#spoken').textContent=$('.results').innerText;
  $('.actions button:last-child').focus({preventScroll:true});
}
function profile() {
  const s=state, total=unlocked(s), last=total%6===0?5:total%6-1;
  const picker=slots.map((slot,i)=>button('change',`<small>${slot}</small>${clothes[s.profile[i]][i]} ↻`,i,'row',disabled(!total&&!s.bought.length))).join('');
  const tintButton = (label,value) => button('tint',label,value,'secondary',
    label==='‹'?'aria-label="Previous color"':'aria-label="Next color"');
  return `<p>Keep this look between runs. Runway picks stay separate.</p>
  <div class="closet"><div><div class="model">${doll(s.profile,s.tone,s.tint)}</div>
  <div class="tones">${skin.map((c,i)=>button('tone','',i,'',`aria-label="Skin tone ${i+1}" aria-pressed="${i===s.tone}" style="background:${c}"`)).join('')}</div></div>
  <div>${picker}</div></div>
  ${total?`<div class="actions">${button('wear','Wear '+themes[last],last)}${tintButton('‹',s.tint===0?total:s.tint-1)} Color ${s.tint} ${tintButton('›',(s.tint+1)%(total+1))}</div>`:'<p>Score 100 to unlock an outfit and a new color.</p>'}
  <h3>My pets</h3>${button('book',bookIcon()+`Pet book • ${s.pack.length} / 400`,'','secondary')}`;
}
function show(which) {
  const s=state;
  panel=which;
  let text='', heading='';
  if(which==='score') {
    heading='My score';
    text=`<p>${title()} · ${resultOf(s)} / 100</p>`+s.look.map((id,i)=>{
      const hit=fits(s,i,id);
      const swap=s.pairs[i].filter(piece=>fits(s,i,piece)).map(piece=>clothes[piece][i]).join(' or ');
      const earned=pieceScore(s,i,id);
      return `<div class="scoreline"><b>${clothes[id][i]}</b> +${earned}
        ${earned===10?'<small>Close fit! Try one of these for 20.</small>':''}
        ${hit?'':`<small>Try ${swap}.</small>`}</div>`;
    }).join('')+`${petBonus(s)?`<div class="gift">${svg(charmArt(s.pet,themeOf(s)))}${charmFor(s.pet,themeOf(s)).label} +10</div>`:''}
      <p>${scoreMath(s)}</p>
      <p>${s.prize?'Perfect! You unlocked the next level.':'Get 100 to move up.'}</p>`;
  } else if(which==='profile') {
    heading='My profile';
    text=profile();
  } else if(which==='shop') {
    heading='Gem shop';
    text=`<p>Spend gems on outfits for your profile.</p><div class="store">${shop.map(([label,cost],i)=>
      `<div>${doll(five(i+7),s.tone)}<h3>${label}</h3>${s.bought.includes(i+7)?button('wear','Wear it',i+7):button('buy','Buy '+gem(cost),i,'',disabled(s.gems<cost))}</div>`).join('')}</div>`;
  } else if (which==='boosts') {
    heading='Advantages';
    text=`<p>Pick one for this run or play for free.</p>${boosts.map(([name,price,desc],i)=>
      button('boost',`<span>${name}<small>${desc}</small></span>${gem(price)}`,i,'row',disabled(s.gems<price))).join('')}`;
  } else {
    heading='How to play';
    text=`<p>You’re in the center. Dress for the event at the top. Tap a card or press 1–5. The arrow keys pick the first or last card.</p>
    <p>Any hair works! A fit earns 20. A close fit earns 10. Get 100 for a dance, prize and new level, even if you tie.</p>
    <p>Pick a pet from your book before you start. Its event item adds 10 points, up to 100. Tap Pet power once after hair to reveal matches. Each new egg unlocks a different pet.</p>
    <p>Beat your computer rival to earn 5 gems at any score. Spend gems on profile looks or choose one advantage before your first pick.</p>
    <p>${temporary?'Keep this tab open. Your game won’t save.':
      'Keep playing in this browser and file. Clearing browser data may erase your game.'}</p>`;
  }
  dialog.innerHTML=`<div class="bar"><h2 id="heading">${heading}</h2>${gem(s.gems)}${button('close','×','','close','aria-label="Close"')}</div>${text}
    <div role="status">${feedback}</div>${button('close',which==='boosts'?'Play for free':'Back to runway','','back')}`;
  if(!dialog.open) dialog.showModal();
}

// RR-REQ-017, 018. The pet is already saved. Animation and replay never write.
function scoreMath(s) {
  const base=points(s,s.look);
  if(petBonus(s)) return base===100?'100 outfit points • Pet bonus capped at 100':`${base} + 10 = ${resultOf(s)}`;
  if(s.look.some((id,i)=>pieceScore(s,i,id)===10)) return `Outfit score • ${base}`;
  return `${base/20} ${base===20?'match':'matches'} × 20 points = ${base}`;
}
function petStage(heading,body) {
  dialog.className='nursery';
  dialog.innerHTML=`<h2 id="heading" tabindex="-1">${heading}</h2>${body}`;
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
  $('#heading').focus({preventScroll:true});
}
function hatchScene() {
  clearTimeout(sceneTimer);
  panel='hatching';
  const seam='L121 90 102 110 77 86 56 107 29 90';
  const top=path('M29 90C39 4 126 -20 141 109'+seam+'Z','#deabff',white,4)+
    star(85,59,2.1)+gleam(59,64,1.2)+gleam(105,38);
  const bottom=path('M29 90C-2 207 165 210 141 109'+seam+'Z','#b78bff',white,4)+
    heart(85,139,1.8,'#fff195')+gleam(54,127)+gleam(115,138);
  const shell=svg(group(top,'','cap')+group(bottom,'','shell'),'0 0 170 192');
  petStage('Who’s hatching?',`<div class="eggstage"><div class="peekaboo">${petArt(state.prize.id)}</div>
    <div class="wobble">${shell}</div></div>${button('close','Skip to my pet','','secondary')}`);
  sceneTimer=setTimeout(revealPet,2700);
}
function revealPet() {
  clearTimeout(sceneTimer);
  panel='meet';
  savedFocus='[data-action=meet]';
  const id=state.prize.id;
  const p=collection[id];
  petStage('Meet '+pets[id]+'!',`<div class="portrait">${petArt(id)}</div><h3>${p.rarity} · ${p.category}</h3>
    <p>${p.story}</p><p>Favorite treat • ${p.treat}</p>
    <div class="talent">${powerText(id)} Tap Pet power once per run. Your pet also brings a +10 item for the event!</div>
    <div class="actions">${button('showHatch','Replay hatch','','secondary')}${button('close','Back to runway')}</div>`);
  chime([523,784,988,1046]);
}
function closePanel() {
  if(panel==='hatching') return revealPet();
  clearTimeout(sceneTimer);
  dialog.className='';
  dialog.close();
  panel='';
  feedback='';
  if (savedFocus) $(savedFocus)?.focus({preventScroll:true});
  savedFocus='';
}
const lock = fn => temporary ? fn() : navigator.locks.request(key, {ifAvailable:true}, held=>{
  if(!held) throw Error('Save busy');
  return fn();
});
function restore(data) {
  raw=data;
  try {
    const loaded=JSON.parse(data);
    if(valid(loaded)) {
      state=upgrade(loaded);
      return;
    }
  } catch {}
  temporary=true;
  warning='Save unreadable. Playing without saving.';
  state=start();
}
async function init() {
  $('#scene').innerHTML=stage();
  try {
    await lock(()=>{
      const data=localStorage.getItem(key);
      if(data!==null) return restore(data);
      state=start();
      raw=JSON.stringify(state);
      localStorage.setItem(key,raw);
    });
  } catch {
    temporary=true;
    warning='Playing without saving. Keep this tab open.';
    state=start();
  }
  render();
}
// Serialize writers across tabs. Cancel a stale intent even if still legal.
async function act(action,value,selector) {
  if(busy) return;
  if(action==='close') return closePanel();
  if(action==='sound') {
    sound=!sound;
    const b=$('.audio');
    b.innerHTML=icon(sound?'sound':'mute');
    b.setAttribute('aria-label','Turn sound '+(sound?'off':'on'));
    return chime([660]);
  }
  if(action==='skip') return endDance();
  if(action==='replay') {
    render(true);
    return chime([523,659,784,1046,784,1046]);
  }
  if(action==='meet') return revealPet();
  if(action==='showHatch') return hatchScene();
  if(game.classList.contains('celebrate')) return;
  if(action==='book') return openBook();
  if(['page','mine','inspect'].includes(action)) return turnPage(action,value,selector);
  if(['help','profile','shop','boosts','score'].includes(action)) {
    savedFocus=selector;
    return show(action);
  }
  if (performance.now()<blockedUntil && ['pick','open','hatch','again','buy','boost'].includes(action)) return;
  busy=true;
  try {
    const prev=state;
    let stale=false;
    await lock(()=>{
      if(!temporary) {
        const data=localStorage.getItem(key);
        if(data!==raw) {
          stale=true;
          restore(data);
          return;
        }
      }
      const next=play(state,action,value);
      if(next===state) return;
      const json=JSON.stringify(next);
      if(!temporary) localStorage.setItem(key,json);
      raw=json;
      state=next;
    });
    if(prev===state) return;
    $('#alert').textContent='';
    if(stale) {
      closePanel();
      render();
      return announce('Game changed in another tab. Check your choices.');
    }
    if(['pick','open','hatch','again','boost','buy'].includes(action)) blockedUntil=performance.now()+360;
    const n=state.look.length, done=n===5, win=done && resultOf(state)===100;
    if(action==='boost' || action==='pet') closePanel();
    feedback=action==='buy'?'Outfit unlocked!':action==='wear'?'Outfit on your profile!':'';
    if(action==='wear' && panel==='shop') panel='profile';
    let msg='';
    if(action==='pick') {
      if(state.redo===n) msg='Second chance! Pick the match.';
      else if(state.fixes.length>prev.fixes.length) msg='Magic fixed your '+slots[n-1]+'!';
      else if(!done) msg=clothes[state.look[n-1]][n-1]+' +'+pieceScore(state,n-1,state.look[n-1]);
    }
    if(action==='again') msg='Level '+state.level+' • '+title();
    if(action==='boost') msg=boosts[value][0]+' ready!';
    if(action==='pet' && state.pet>=0) msg=charmFor(state.pet,themeOf(state)).label+' +10!';
    if(action==='hint' || action==='peek') msg='Look for the stars!';
    const dance=action==='pick' && win && !reduced.matches;
    render(dance,action==='pick'&&!done?(value?'goRight':'goLeft'):'');
    chime(dance?[523,659,784,1046,784,1046]:action==='hatch'||action==='open'?[660,880,1100]:[440+55*n,660+55*n]);
    if(dance) return announce('');
    if(action==='hatch') return reduced.matches?revealPet():hatchScene();
    if(panel==='book') return announce('');
    if(panel) {
      (dialog.querySelector(selector+':not(:disabled)')||dialog.querySelector('.back')).focus({preventScroll:true});
    } else {
      const focus=done?'.actions button:last-child':action==='pick'?selector:'.pick';
      $(focus)?.focus({preventScroll:true});
      if(done) msg=[msg,$('.results').innerText].filter(Boolean).join(' ');
      const live=done?msg:[msg,$('#pick').textContent].join(' ');
      $('#spoken').textContent=live;
      if(msg && !done) announce(msg);
      else announce('');
    }
  } catch(error) {
    const message='Couldn’t save. Try that action again.';
    if(panel) dialog.querySelector('[role=status]').textContent=message;
    else $('#alert').textContent=message;
    console.error(error.name);
  } finally { busy=false; }
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b || b.disabled || e.detail>1 && b.dataset.action==='pick') return;
  const {action,value}=b.dataset;
  act(action,Number(value),`button[data-action="${action}"][data-value="${value}"]`);
});
dialog.addEventListener('cancel',e=>{ e.preventDefault(); closePanel(); });
document.addEventListener('keydown',e=>{
  if(e.repeat && ['Enter',' '].includes(e.key)) e.preventDefault();
  if(panel || e.altKey || e.ctrlKey || e.metaKey) return;
  const i=e.key==='ArrowLeft'?0:e.key==='ArrowRight'?4:Number(e.key)-1;
  if(!range(5).includes(i)) return;
  e.preventDefault();
  if(!e.repeat) document.querySelectorAll('.pick')[i]?.click();
});
init();
