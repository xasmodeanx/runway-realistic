// A layered theater. Keep the vanishing point behind the actors at all widths.
function stage() {
  const gradient = (id,colors,h=false) => `<linearGradient id="${id}" x2="${h?1:0}" y2="${h?0:1}">`+
    colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')+'</linearGradient>';
  const defs = '<defs>'+gradient('gold',['#fffca8','#ffc638','#ff9639'])+
    gradient('sky',['#48208b','#9a52cf','#ff94d3','#fde5f4'])+
    gradient('floor',['#ffc3f6','#fc70ba','#c4449f'])+
    gradient('side',['#a36aee','#552eb3','#311371'])+
    gradient('curtain',['#6c238f','#e849a2','#9624a3','#ff71b5','#742294'],true)+
    gradient('light',['#fff8eb88','#fae0ff07'])+
    '<filter id="glow"><feGaussianBlur stdDeviation="8"/></filter></defs>';
  const each = (n,fn) => range(n).map(fn).join('');
  const rect = (x,y,w,h,c,r=0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const sym = body => body+group(body,'translate(1440 0) scale(-1 1)');
  const bulb = (x,y,k) => oval(x,y,k*2,k*2,'#ffbc6980')+oval(x,y,k,k,'#fffee0');
  const skyline = each(36,i=>{
    const h=55+(i*89%117);
    return rect(i*42,455-h,40,h,'#ad6bcd88',4)+each(6,j=>rect(i*42+7+(j%3)*11,467-h+Math.floor(j/3)*18,5,9,'#ffdaefae'));
  });
  const wall = sym(path('M0 0H290Q210 236 0 360Z','url(#curtain)','#ffcb6f',9)+
    path('M0 254Q154 184 225 0M0 200Q114 129 152 0','none','#ff87b55c',16)+
    path('M0 291Q194 223 276 0','none','#ffda86',5)+
    path('M248 453V239Q250 29 516 -55','none','#742784',75)+
    path('M248 453V239Q250 29 516 -55','none','#ff84ce',57)+
    path('M248 453V239Q250 29 516 -55','none','#be448e',36)+
    each(17,i=>bulb(248+(i>7?(i-7)**2*1.9:0),449-31*i,8))+
    rect(384,0,8,395,'#ffaada')+rect(400,0,4,390,'#ffdded')+
    each(6,i=>rect(i*70,390-i%3*14,45,70,'#f377d0',8)));
  const people = sym(each(3,row=>each(12,i=>{
    const x=i*46-24+row%2*20, y=417+row*38+(i*31%20);
    const c=['#af58be','#8438ae','#54248e'][row];
    return oval(x,y,19,22,c)+oval(x,y+34,29,23,c)+
      (i%2?oval(x-13,y-19,11,10,c):path(`M${x} ${y+32}l33 -50`,'none',c,11))+
      (i%3===0?rect(x+12,y-9,14,21,'#5c2584',3)+rect(x+15,y-6,8,11,'#ffe6f6',1):'');
  })));
  const runway = rect(0,500,1440,400,'url(#side)')+
    path('M550 417H890L1570 900H-130Z','url(#floor)','#ffb0e7',10)+
    sym(path('M552 419L-130 900','none','#ffc064',17)+path('M552 418L-130 900','none',white,8)+
    path('M580 418L18 900','none','#ffffff91',4)+path('M635 417L351 900L451 900L662 417Z','#ffffff25')+
    each(13,i=>bulb(535-i*i*4.2,444+i*i*3,.9*i+3)))+
    each(6,i=>`<g class="floorline" style="animation-delay:${-i*.27}s">${path('M148 703H1292','none','#ffffff70',3)}</g>`)+
    each(4,i=>path(`M${555-i*i*13} ${422+i*i*9.1}h${330+i*i*26}`,'none','#ffffff3f',3));
  const ropes = sym(each(4,i=>{
    const x=444-i*i*49,y=431+i*i*20,k=.54+i*.25;
    return at(path('M0 0V97','none','#ffd159',14)+oval(0,97,22,7,gold)+
      path(`M0 2q${-25*(2*i+1)/k} 83 ${-49*(2*i+1)/k} ${20*(2*i+1)/k}`,'none','#a51c69',12)+
      oval(0,0,17,17,gold,'#994462',2)+oval(-5,-6,6,5,white),x,y,k);
  }));
  const beams = sym(path('M103 0H175L755 557L384 586Z','url(#light)')+
    path('M481 0H522L316 550L53 580Z','url(#light)'));
  const lights = each(74,i=>group(gleam((i*3511)%1440,38+(i*137)%596,.35+i%5*.3,i%3?white:'#ffec8d'),'','spark s'+i%3));
  return svg(defs+rect(0,0,1440,900,'url(#sky)')+skyline+wall+people+runway+ropes+beams+lights,'0 0 1440 900','preserveAspectRatio="none"');
}
