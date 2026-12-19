// RR-REQ-019 to 023. A page is presentation-only. Only Bring and Go solo
// enter the saved run through the regular transaction handler.
let family=-1, pageIndex=0, viewed=-1;
const canChoose=s=>s.book && !s.look.length && s.redo===-1;
function powerText(id) {
  const p=collection[id];
  return `${p.power} • Show matches for ${p.tier?'the next '+powerUses(id)+' picks':'one pick'}.`;
}
function bookIcon() {
  return svg(path('M5 21Q26 11 50 25Q74 11 95 21V87Q73 77 50 90Q27 77 5 87Z','#b88cff',ink,5)+
    path('M10 13Q33 5 50 23Q67 5 90 13V77Q63 70 50 86Q37 70 10 77Z','#fff2cb',ink,4)+
    path('M50 23V81','none',ink,3)+heart(32,46,1.1)+star(71,45,1.4));
}
function openBook() {
  family=state.pack.length?-1:0;
  pageIndex=0;
  viewed=state.pet>=0?state.pet:state.pack.at(-1)??-1;
  if(viewed>=0) pageIndex=Math.floor((state.pack.length-1-state.pack.indexOf(viewed))/4);
  panel='book';
  feedback='';
  savedFocus='[data-action=book]';
  showBook();
}
function showBook(focus='') {
  const s=state, mine=family===-1;
  const pages=mine?Math.max(1,Math.ceil(s.pack.length/4)):categories.length;
  const ids=mine?[...s.pack].reverse().slice(pageIndex*4,pageIndex*4+4):range(4).map(t=>family+100*t);
  if(!ids.includes(viewed)) viewed=ids.find(id=>s.pack.includes(id))??ids[0]??-1;
  const active=collection[viewed], ownedPet=s.pack.includes(viewed);
  const cards=ids.map(id=>{
    const p=collection[id], have=s.pack.includes(id);
    return button('inspect',`<small>${p.rarity}</small>${petArt(id)}<b>${have?p.name:'Locked'}</b>`,id,
      `stamp tier${p.tier} ${have?'':'locked'}`,`aria-pressed="${id===viewed}"`);
  }).join('');
  const options=categories.map((c,i)=>`<option value="${i}" ${i===family?'selected':''}>${c.name} • ${s.pack.filter(id=>id%100===i).length}/4</option>`).join('');
  const theme=themeOf(s);
  let detail='<p>Win your first prize box to hatch a pet!</p>';
  if(active) {
    detail=`<div class="bio"><h3>${ownedPet?active.label:'Mystery pet'} · ${active.category}</h3>
      <details class="petStory"><summary>${ownedPet?'About '+active.name:'How to unlock'}</summary>
      ${ownedPet?active.story+' Favorite treat • '+active.treat+'.':'Hatch an egg to discover this pet.'}</details>
      <strong>${powerText(viewed)}</strong>
      ${ownedPet?`<div class="gift">${svg(charmArt(viewed,theme))}${charmFor(viewed,theme).label} • +10</div>`:''}</div>`;
  }
  dialog.className='album';
  dialog.innerHTML=`<div class="bar"><h2 id="heading">Pet Collection Book</h2>${button('close','×','','close','aria-label="Close"')}</div>
    <div class="albumCount">${s.pack.length} / 400 collected · 100 categories</div>
    <div class="bookEvent">${!s.pack.length?'Hatch an egg to unlock your first pet':title()+' · '+(canChoose(s)?'Pick your runway pet':'Browse your pets')}</div>
    <div class="bookTabs">${button('mine','My pets','','secondary',`aria-pressed="${mine}"`)}
      <select aria-label="Pet category" id="category"><option disabled ${mine?'selected':''}>All categories</option>${options}</select>
    </div>
    <div class="leaves">${cards}</div>
    <div class="pageNav">${button('page','‹',-1,'secondary','aria-label="Previous page"')}
      <span>${mine?'My pets':categories[family].name} · ${(mine?pageIndex:family)+1} / ${pages}</span>
      ${button('page','›',1,'secondary','aria-label="Next page"')}</div>
    <div role="status">${detail}</div>
    <div class="actions">${canChoose(s)&&s.pack.length?button('pet','Go solo',-1,'secondary')+
      (ownedPet?button('pet','Bring '+active.name,viewed):''):button('close','Back to runway')}</div>`;
  if(!dialog.open) dialog.showModal();
  $('#category').onchange=e=>{
    family=Number(e.target.value);
    viewed=-1;
    showBook('#category');
  };
  if(focus) dialog.querySelector(focus)?.focus({preventScroll:true});
  else dialog.scrollTop=0;
}
function turnPage(action,value,selector) {
  if(action==='inspect') viewed=value;
  else {
    viewed=-1;
    if(action==='mine') { family=-1; pageIndex=0; }
    else if(family<0) {
      const pages=Math.max(1,Math.ceil(state.pack.length/4));
      pageIndex=(pageIndex+value+pages)%pages;
    } else family=(family+value+categories.length)%categories.length;
  }
  showBook(selector);
}
