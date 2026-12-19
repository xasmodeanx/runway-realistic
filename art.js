// All art uses fixed local paths. Dolls share the same 200 x 310 coordinate
// space with item thumbnails so a preview always shows the actual piece.
const gold = 'url(#gold)', ink = '#562e74', white = '#fff';
const svg = (body,box='0 0 100 100',extra='') => `<svg aria-hidden="true" viewBox="${box}" ${extra} xmlns="http://www.w3.org/2000/svg" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
const path = (d,fill,stroke='none',w=2) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
const oval = (x,y,a,b,c,stroke='none',w=2) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${stroke}" stroke-width="${w}"/>`;
const group = (body,t='',c='') => `<g class="${c}" transform="${t}">${body}</g>`;
const mirror = body => body+group(body,'translate(200 0) scale(-1 1)');
const at = (body,x,y,k=1) => group(body,`translate(${x} ${y}) scale(${k})`);
const gleam = (x,y,k=1,c=white) => at(path('M0 -12 Q1 -1 9 0 Q1 1 0 12 Q-1 1 -9 0 Q-1 -1 0 -12',c),x,y,k);
const heart = (x,y,k=1,c='#ff579c') => at(path('M0 10 C-26 -6 -6 -16 0 -6 C6 -16 26 -6 0 10Z',c),x,y,k);
const star = (x,y,k=1,c=gold) => at(path('M0 -11 L3 -4 11 -3 5 3 7 11 0 7 -7 11 -5 3 -11 -3 -3 -4Z',c),x,y,k);
const bow = (x,y,k,c) => at(path('M0 0Q-23 -22 -20 2T0 4Q23 23 20 0T0 0',c,ink)+oval(0,2,5,6,gold,ink),x,y,k);
const skin = ['#ffc598','#ffe0c5','#da8c60','#ac6041','#794133'];
const hairColor = ['#ffa632','#0d9fbc','#462b77','#d9f7ff','#ed78bf','#9056bc','#814032','#ff5894','#313669'];
const palette = [
  ['#ff6cb1','#ad3b99','#fff2bf'],['#ffb731','#e16543','#39dbcf'],['#453468','#211c45','#fa5096'],
  ['#7acafa','#456ed7','#fcffff'],['#7cd97a','#29876b','#ffb3e8'],['#b896ff','#7158c8','#ffec97'],
  ['#b293ff','#7453ca','#ff69a5'],['#ff659d','#c03379','#fff1fb'],['#493c99','#251b64','#6fefff']
];
// Alternate collections share tailored outlines, with their own dyes and trim.
const dyes = [
  ['#e488b7','#b14687','#ffe6ef'],['#ff866e','#a83d61','#fff697'],
  ['#9371ef','#412590','#50f5ed'],['#55e7cc','#2668a8','#f5ffff'],
  ['#cc91ff','#8844b7','#ffe87b'],['#98c8ff','#526ecb','#fff4b2']
];
function alternate(id,draw) {
  const base=id-9;
  return palette[base].reduce((svg,color,i)=>svg.replaceAll(color,dyes[base][i]),draw(base));
}
function locks(id,front) {
  if(id>=9) {
    const base=[3,0,2,5,4,1][id-9];
    return locks(base,front).replaceAll(hairColor[base],dyes[id-9][0])+
      (front?star(143,71,.85,white):'');
  }
  const c = hairColor[id], dark = ['#b55825','#08537f','#2b1e50','#6988c2','#9d418c','#513284','#492739','#922c62','#211a47'][id];
  if (!front) {
    const bun = oval(100,36,36,28,c,dark,3)+path('M76 27Q85 13 104 15M90 24Q107 12 121 23','none','#ffffff80',4);
    const back = path('M37 94C28 0 171 0 163 94L167 135Q137 177 100 146Q59 169 33 135Z',dark,dark,4);
    const curls = mirror(path('M42 70Q16 97 31 126Q8 154 36 174Q19 202 58 205Q96 191 61 166Q79 145 58 124Z',c,dark,3)+
      path('M45 130Q22 155 52 166M34 188Q44 206 59 185','none',dark,4)+path('M34 97Q29 110 36 118M30 143L29 148','none','#ffffff75',5));
    const braid = mirror(range(5).map(i=>oval(47+4*(i%2),128+i*14,14-i,12,c,dark)).join('')+bow(48,191,.7,'#71daff'));
    return (id===0 ? bun : id===5 ? mirror(at(bun,-44,11,.95)) : '')+back+
      (id===3 ? braid : [0,1,7,8].includes(id) ? curls : '');
  }
  let fringe = path('M39 119Q13 14 103 30Q184 27 161 120L149 98Q145 80 123 67Q107 86 57 88Q49 96 50 122Z',c,dark,3)+
    path('M47 86Q100 78 116 51M126 60Q151 73 154 93','none',dark,2)+
    path('M58 63Q71 48 94 47M103 46L107 46M139 55L146 64','none','#ffffff78',7);
  if(id===2) fringe = path('M41 115L24 68L40 69L20 28L67 43L62 9L100 32L130 10L132 42L179 28L160 67L174 64L158 113L136 70Q109 97 53 83Z',c,dark,4)+
    path('M42 37L79 53L76 25L106 50L69 79L82 60Z','#ff499a');
  if(id===4 || id===6) fringe += mirror(path('M46 73Q29 100 34 133L25 140Q45 155 65 136Q47 126 55 86',c,dark,3));
  if(id===0) fringe += mirror(path('M44 87Q26 111 46 132Q56 145 43 155Q66 150 54 126Q44 108 60 87',c,dark,2))+gleam(79,53,.9);
  if(id===1) fringe += at(range(5).map(i=>group(oval(0,-9,7,10,'#ff8cab','#c34c74'),`rotate(${72*i})`)).join('')+oval(0,0,6,6,gold),49,79);
  if(id===4) fringe += mirror(path('M57 67Q16 66 31 40Q57 46 57 67','#8fef90',ink));
  if(id===5) fringe += mirror(bow(58,50,.85,'#ff9acf'));
  return fringe;
}
function face(tone) {
  const eye = path('M57 104Q65 85 84 96Q99 109 85 121Q63 132 57 104',white)+
    oval(75,108,12,16,'#311d45')+oval(75,112,9,10,'#a45c38')+oval(75,105,8,11,'#281b39')+
    oval(71,101,4.6,5,white)+oval(81,114,2.8,3,white)+
    path('M51 96Q56 100 60 99Q76 84 90 103Q72 89 59 109Q51 103 51 96','#31162e')+
    path('M61 98L57 92M67 95L64 90M65 86Q75 80 84 86','none','#48243c',2.8);
  return mirror(oval(46,113,10,13,skin[tone],'#873e49')+oval(43,125,4,5,gold))+
    path('M46 92Q46 36 100 40Q154 36 154 92Q157 148 100 151Q43 148 46 92',skin[tone],'#853e4c',2.5)+
    mirror(oval(64,125,14,7,'#ff6a885e')+eye+oval(61,124,2,1.4,'#ffffffb0'))+
    path('M98 122Q100 124 102 122','none','#a14b4a')+
    path('M91 130Q100 134 109 130Q101 145 91 130','#f26980','#823547',1.8);
}
function topArt(id) {
  if(id>=9) return alternate(id,topArt)+mirror(star(72,164,.5,white));
  const [c,d,a] = palette[id];
  return mirror(oval(74,165,14,14,c,d,3)+path('M62 169L78 178','none',a,4))+
    path('M72 158L91 152Q100 162 109 152L128 158L121 200H79Z',id===6?'#fffaf7':c,d,3)+
    path('M77 182Q100 194 123 182L122 195H78Z',d)+
    (id===2 ? path('M80 155L90 155L111 193L96 191ZM120 155L110 155L102 169L110 176Z',a) :
    id===3 ? path('M80 155Q100 171 120 155M80 180L90 175L100 181L110 175L120 180','none',a,7) :
    id===4 ? mirror(path('M100 189Q78 182 81 161Q100 164 100 189',a,d)) :
    id===5 ? oval(98,175,11,11,a)+oval(102,171,9,9,c) : id===1||id===8 ? star(100,174,1,a) :
    heart(100,174,1,a)+gleam(105,170,.45));
}
function bottoms(id) {
  if(id>=9) return alternate(id,bottoms)+mirror(gleam(87,209,.68));
  const [c,d,a] = palette[id];
  const long = id===0;
  const hem = long?253:222, edge=long?29:50;
  const skirt = path(`M77 192Q${edge+6} 204 ${edge} ${hem}Q100 ${hem+20} ${200-edge} ${hem}Q${194-edge} 204 123 192Z`,c,d,3)+
    mirror(path(`M84 198L${edge+11} ${hem}L${edge+26} ${hem+4}Z`,d+'80')+
    path(`M${edge+6} ${hem-9}Q${edge+21} ${hem+4} 100 ${hem-5}`,'none',a,4))+
    (long ? mirror(path('M100 195Q83 236 39 229Q59 198 78 193Z','#ffacd7',d)+gleam(65,211,.85))+gleam(115,231) : '');
  const legs = path('M77 193L69 225H96L100 215L104 225H131L123 193Z',id===1?a:c,d,3)+
    mirror(path('M72 219H94','none',id===1?white:a,5));
  return ([1,2,3,5,8].includes(id)?legs:skirt)+path('M78 193H122','none',d,7)+bow(100,194,.57,a);
}
function shoe(id) {
  if(id>=9) return alternate(id,shoe)+star(-13,279,.45,white);
  const [c,d,a] = palette[id];
  return path('M-11 274Q-26 282 -17 288Q-8 292 11 288L12 272Z',id===1?a:c,d,3)+
    ([2,3,8].includes(id)?path('M-13 279L-13 253H13V279',c,d,3)+path('M-13 255H13','none',a,7):'')+
    path('M-17 286Q-9 289 10 286','none',white,3)+
    (id===5 ? oval(-12,269,3,10,white,d)+oval(-4,269,3,10,white,d)+oval(-9,279,12,8,white,d) :
    id===1?path('M-17 280L-7 275L4 281','none',white,4) : bow(-7,275,.42,a));
}
function accessory(id) {
  if(id>=9) return alternate(id,accessory).replaceAll('url(#gold)',id===9?'#fff2f8':'#ffd992')
    .replaceAll('#affcfa','#ffa7ee').replaceAll('#58b5ff','#63dfbe')
    .replaceAll('#fd63ae','#62faff').replaceAll('#e1a2ff','#98c8ff');
  return [
    path('M63 56L53 15L81 35L100 6L119 35L147 15L137 56Q100 48 63 56',gold,'#ad511e',3)+
      mirror(oval(54,16,5,5,gold,'#ae5a27'))+heart(100,36,1.15)+gleam(85,44,.7),
    oval(100,68,91,18,gold,ink)+path('M39 65Q42 9 100 16Q158 9 161 65Z',gold,ink)+path('M45 59H155','none','#ff668a',11)+bow(148,58,1,'#ff91a7'),
    path('M49 104H151','none',ink,6)+mirror(star(75,106,2.25,'#fd63ae')+star(75,106,1.75,'#302458')+gleam(67,102,.7)),
    path('M31 71Q34 10 100 19Q166 10 169 71Z','#58b5ff',ink,3)+oval(100,19,17,16,white,ink)+path('M33 70Q100 57 167 70','none',white,18),
    mirror(path('M84 179Q-12 98 8 171Q12 199 43 194Q8 236 56 227Q77 221 84 179','#affcfa','#6470c8',3)+path('M21 155L75 190L39 213','none',white,5)+gleam(31,178)),
    path('M46 51Q100 31 154 51Q157 92 100 68Q43 92 46 51','#e1a2ff',ink,3)+mirror(path('M61 58Q72 70 85 58','none',ink,3)),
    '',bow(100,33,1.95,'#ff509c'),oval(100,19,54,10,'none','#fff583',7)+gleam(135,13)
  ][id];
}
function pantLeg(id,tone) {
  if(id>=9) return alternate(id,base=>pantLeg(base,tone));
  const [c,d,a] = palette[id];
  if(![2,3,5,8].includes(id)) return '';
  return path('M-13 217L-11 266H11L13 217',c,d,2.5)+
    (id===2?path('M-9 240L7 238M-6 246H5','none',skin[tone],3):star(0,241,.6,a));
}
function limb(side,look,tone,arm) {
  const leg = path('M-9 214L-8 277H8L10 214Z',skin[tone],'#894754')+
    pantLeg(look[2],tone)+shoe(look[3]);
  const sleeve = path('M75 163Q65 197 49 205','none','#854251',18)+
    path('M75 163Q65 197 49 205','none',skin[tone],14)+oval(48,206,9,10,skin[tone])+
    path('M53 193L62 202','none',gold,4);
  const part = arm ? sleeve : at(leg,85,0);
  return group(group(part,'',(arm?'arm':'leg')+side),side?'translate(200 0) scale(-1 1)':'');
}
// RR-REQ-001, 006. Separate joints let the runner stride, launch and dance.
function doll(look,tone=0,tint=0,companion=-1,event=0) {
  const [hair,top,base,,extra] = look;
  const fabric = `<g style="filter:hue-rotate(${tint*37%360}deg)">${topArt(top)+bottoms(base)}</g>`;
  const wings = extra===4 || extra===13;
  const body = locks(hair,false)+(wings?accessory(extra):'')+
    [0,1].map(i=>limb(i,look,tone,false)+limb(i,look,tone,true)).join('')+
    path('M90 138V164H110V138',skin[tone])+fabric+(companion>=0?at(charmArt(companion,event),102,157,.27):'')+
    group(face(tone)+locks(hair,true)+(wings?'':accessory(extra)),'','head');
  return svg(group(body,'','body'),'0 0 200 310');
}
function item(id,i) {
  const base = mirror(at(pantLeg(id,1),85,0))+bottoms(id);
  const art = [locks(id,false)+face(1)+locks(id,true),topArt(id),base,mirror(at(shoe(id),79,0)),accessory(id)][i];
  const shape=id>=9?id-9:id;
  return svg(art,['10 4 180 210','54 146 92 61','22 180 156 90','52 244 96 52',shape===4?'0 125 200 110':shape===2?'20 75 160 62':'4 -6 192 96'][i]);
}

// Inventory art and interface icons.
// RR-REQ-019, 023. Shared vector parts keep the pet recognizable at icon size.
// The charm uses the event outline, the companion's color and a personal gem.
function charmArt(id,event) {
  const p=collection[id], c=p.color;
  const petals=(count,part)=>range(count).map(i=>group(part,`rotate(${360*i/count} 50 50)`)).join('');
  const base=[
    path('M14 32L32 12H68L86 32L50 89Z',c,ink,5)+path('M15 32H85L50 87Z',gold,ink,3),
    path('M50 84Q-19 43 21 30Q24 10 41 20Q52 2 64 19Q88 13 83 35Q110 48 50 84Z',c,ink,5)+path('M27 35L49 75L68 25','none',white,6),
    path('M50 5L14 57H44L33 95L87 37H56L78 5Z',gold,ink,5),
    petals(6,path('M50 49V6M39 15L50 26L61 15','none',ink,11))+petals(6,path('M50 49V6M39 15L50 26L61 15','none','#c0ffff',6)),
    petals(6,oval(50,26,17,21,c,ink,4)),
    path('M68 7C-10 2 0 100 66 88Q82 84 93 64Q32 74 68 7Z',gold,ink,5)+star(73,28,1.45,c)
  ];
  return base[event]+oval(50,50,16,16,`hsl(${id*137.51%360} 83% 56%)`,ink,4)+
    [heart,star,gleam][id%3](50,50,.96,white);
}
function petArt(id) {
  const p=collection[id], a=p.animal, c=p.color, trim=colors[(id*7+4)%10];
  const ear=(d,color=c)=>path(d,color,ink,4);
  const ears={
    b:oval(72,47,17,43,c,ink,4)+oval(72,47,9,30,'#ffabcd'),
    k:ear('M47 83L42 21L93 64Z')+path('M56 62L52 39L78 63','#ff9cbc'),
    d:ear('M58 87L26 40L64 57L65 23L89 69Z'),
    f:ear('M47 91L24 17L92 66Z')+path('M54 82L37 37L74 67',white),
    n:ear('M70 74Q12 72 19 41Q55 38 70 74Z')+path('M74 66L70 14M70 38L53 26','none','#984e50',8),
    m:ear('M82 115Q-4 95 11 26Q68 14 82 115L69 165Q-1 179 12 111Z',trim)+oval(33,58,13,17,white),
    a:path('M54 110L16 79M50 108L12 109M56 110L22 137','none','#f8659e',13),
    p:oval(49,63,26,24,ink),
    o:ear('M43 95L34 38L100 62Z'),
    u:ear('M55 92Q32 36 48 28Q81 34 81 72Z'),
    t:oval(42,135,24,21,'#a8d97c',ink,4),
    w:ear('M64 139Q11 151 11 109Q42 100 64 139Z'),
    r:oval(65,73,27,26,c,ink,4)
  };
  let back=mirror(ears[a]||'');
  if('kbd'.includes(a)) back+=mirror(ear('M81 121Q-6 45 13 118Q24 146 71 143','#adfaff'));
  if(a==='m') back+=mirror(path('M91 77Q97 37 74 21','none',ink,5)+oval(74,21,8,8,gold,ink));
  if(a==='w') back+=mirror(path('M100 75Q103 25 69 29','none','#60cfff',11)+oval(64,33,10,9,'#bff5ff'));
  const body=oval(100,115,65,58,c,ink,4);
  let marks='';
  if('hofp'.includes(a)) marks=mirror(oval(77,118,32,38,white));
  if(a==='p') marks+=mirror(oval(72,112,18,20,'#674289'));
  if(a==='s'||a==='f'||a==='n') marks+=oval(100,135,28,18,white);
  if(a==='s') marks+=mirror(path('M73 135L28 129M73 140L28 149','none',ink,3));
  if(a==='n') marks+=mirror(oval(54,94,5,5,white)+oval(64,86,4,4,white));
  if(a==='u'||a==='d') marks+=path('M85 65L100 10L115 65Z',gold,ink,4);
  const eyes=mirror(oval(73,112,10,14,ink)+oval(71,107,4,4,white)+oval(61,132,11,6,'#ff90aa'));
  const mouth='oh'.includes(a)?path('M89 129L111 129L100 142Z',gold,ink,3):
    a==='x'?oval(100,135,7,8,'#ff9bbb',ink,3):path('M90 133Q97 142 100 133Q103 142 110 133','none',ink,4);
  const feet=a==='x'?range(5).map(i=>oval(52+i*24,161,14,17,c,ink,3)).join(''):
    mirror(oval(72,167,17,10,a==='h'?gold:c,ink,3));
  const emblems=[
    oval(100,79,13,13,gold)+oval(104,75,10,10,c),
    oval(100,79,16,8,white)+oval(100,74,9,9,white),
    star(100,79,1.25,gold),
    ear('M87 88Q76 60 114 64Q116 91 87 88Z','#85ed74')+path('M88 87L105 72','none','#36724e',3),
    path('M83 67L92 74L100 62L108 74L117 67L112 89H88Z',gold,ink,3),
    mirror(oval(90,75,10,9,'#faabff',ink,2)+oval(92,87,7,6,'#fff497',ink,2)),
    mirror(oval(73,110,23,23,'#62efff45',ink,5))+path('M96 110H104M130 139Q157 163 160 127V58H170','none',ink,8)+path('M130 139Q157 163 160 127V58H170','none','#ffae44',4),
    mirror(oval(85,79,8,8,'#9ffaff',white,2))+oval(100,68,11,11,'#8becff',white,2)
  ];
  const crest=(emblems[p.family]||[heart,star,gleam][p.family%3](100,79,1.2,trim))+gleam(96,75,.55);
  const rank=['',mirror(gleam(30,65,1.2,gold)),oval(100,20,49,10,'none','#ffdc52',6)+gleam(53,18),
    path('M73 40L61 8L86 22L100 2L114 22L139 8L127 40Z',gold,ink,3)+heart(100,24,.85)][p.tier];
  const tag=oval(100,169,10,9,gold,ink,2)+oval(100,169,6,5,`hsl(${id*137.51%360} 83% 56%)`);
  return svg(back+body+marks+feet+eyes+mouth+crest+rank+tag,'0 -3 200 192');
}

function icon(name) {
  const bag = path('M19 33H81L91 89H9Z','#ff70aa',ink,5)+path('M34 40V27A16 16 0 0 1 66 27V40','none',ink,6)+heart(50,60,1.7,white);
  return svg(({
    gem:path('M4 37L24 12H76L96 37L50 90Z','#36c9ff','#334eaa',5)+path('M6 37H94L50 87Z','#3c77f7')+
      path('M30 37L50 13L70 37L50 86Z','#76faff')+path('M9 35L25 15H48L29 35Z','#efffff')+gleam(75,26,1.25),
    profile:oval(50,34,24,25,'#a176f9',ink,5)+path('M10 87Q10 59 50 59Q90 59 90 87Q50 97 10 87','#a176f9',ink,5)+heart(50,75,1,white),
    shop:bag,
    boost:path('M17 86L59 44','none',ink,15)+path('M17 86L59 44','none','#9864f5',7)+star(63,34,3,ink)+star(63,34,2.5)+gleam(20,31,1.2,'#e453a0')+gleam(77,78,1.2,'#ff970f'),
    box:path('M12 37H88V93H12Z','#ad55eb',ink,4)+path('M6 29H94V51H6Z','#fb78be',ink,4)+path('M41 30H59V92H41Z',gold)+bow(50,20,1.45,'#ffcc41')+heart(50,47,1.6),
    egg:path('M50 6C15 6 -15 94 50 94C115 94 85 6 50 6','#bf93ff',ink,4)+star(52,52,2)+gleam(35,28)+oval(27,65,6,8,white),
    crown:at(accessory(0),-35,9,.85),
    left:path('M53 17L19 50L53 83M22 50H86','none',white,14),
    right:path('M47 17L81 50L47 83M78 50H14','none',white,14),
    sound:path('M12 37H30L53 17V83L30 63H12Z','#9965f4',ink,5)+path('M65 33Q80 50 65 67M78 21Q103 50 78 79','none',ink,6),
    mute:path('M12 37H30L53 17V83L30 63H12Z','#9965f4',ink,5)+path('M66 38L90 62M90 38L66 62','none',ink,6)
  })[name]);
}
