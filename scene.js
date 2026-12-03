/* Shared pixel-art sprites, street-food scene and day/night theme (used by index.html and game.html) */
window.Pixel=(()=>{
  const R=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
  const svg=(w,h,sc,body)=>`<svg width="${w*sc}" height="${h*sc}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true">${body}</svg>`;
  function pxr(map,pal,ox,oy){let r='';const w=map[0].length;
    map.forEach((row,y)=>{let x=0;while(x<w){const c=row[x];if(c==='.'||!pal[c]){x++;continue;}let x2=x;while(x2<w&&row[x2]===c)x2++;r+=R(x+ox,y+oy,x2-x,1,pal[c]);x=x2;}});return r;}
  const px=(map,pal,sc)=>svg(map[0].length,map.length,sc,pxr(map,pal,0,0));

  /* food on sticks */
  const STK=['...s...','...s...','...s...','...s...'];
  const FOOD={
    fishball:['..fff..','.fFfff.','.fffff.','..fff..','...s...','..fff..','.fFfff.','.fffff.','..fff..','...s...','..fff..','.fFfff.','.fffff.','..fff..'].concat(STK),
    isaw:['.ii....','iIii...','..iiii.','...iIii','....ii.','...ii..','..iIi..','.iii...','iIi....','.iii...','..iiii.','...iIi.'].concat(STK),
    kwek:['..kkk..','.kKkkk.','.kkkkk.','.okkko.','..ooo..','...s...','..kkk..','.kKkkk.','.kkkkk.','.okkko.','..ooo..'].concat(STK,['...s...']),
    bbq:['.BBBBB.','.bbxbb.','.bbbbb.','...s...','.BBBBB.','.bxbbb.','.bbbbb.','...s...','.BBBBB.','.bbbxb.','.bbbbb.'].concat(STK,['...s...']),
    betamax:['.MMMMM.','.mmmmm.','.mmmmm.','...s...','.MMMMM.','.mmmmm.','.mmmmm.','...s...','.MMMMM.','.mmmmm.','.mmmmm.'].concat(STK,['...s...'])
  };
  const FPAL={s:'#c9a36b',f:'#d9a05b',F:'#f6d29a',i:'#7a4426',I:'#c08050',k:'#f08a2a',K:'#ffc078',o:'#c0601a',b:'#a8452b',B:'#d2774f',x:'#4a1b10',m:'#4a2424',M:'#7a4440'};
  const sprite=(f,sc)=>px(FOOD[f]||FOOD.fishball,FPAL,sc);

  /* people */
  const BODY=['..SSSSSSSS..','.SSSSSSSSSS.','.kSSSSSSSSk.','.kSSSSSSSSk.','..SSSSSSSS..','..PPPPPPPP..','..PPP..PPP..','..PPP..PPP..','..bbb..bbb..'];
  const HEAD1=['...hhhhhh...','..hhhhhhhh..','..hkkkkkkh..','..kkkkkkkk..','..kekkkkek..','..kkkkkkkk..','..kkkmmkkk..','...kkkkkk...','....kkkk....'];
  const HEAD2=['...hhhhhh...','..hhhhhhhh..','.hhkkkkkkhh.','.hkkkkkkkkh.','.hkekkkkekh.','.hkkkkkkkkh.','.hkkkmmkkkh.','.hhkkkkkkhh.','.hh.kkkk.hh.'];
  const HEADV=['...hhhhhh...','..rrrrrrrr..','..hkkkkkkh..','..kkkkkkkk..','..kekkkkek..','..kkkkkkkk..','..kkkmmkkk..','...kkkkkk...','....kkkk....'];
  const person=(c,sc)=>px((c.vendor?HEADV:c.hair?HEAD2:HEAD1).concat(BODY),{h:'#2a1a14',k:c.skin,e:'#2a1a14',m:'#8a4a3a',S:c.shirt,P:c.pants,b:'#2a1a14',r:'#d9463b'},sc);

  /* vendor waving hello (two frames: f=0 arm up, f=1 arm tilted out) */
  function waver(sc,f){const m=HEADV.concat(BODY).map(r=>(r+'..').split(''));m[11][10]='S';m[12][10]='S';
    const put=(c,pts)=>pts.forEach(([x,y])=>m[y][x]=c);
    if(f){put('k',[[12,4],[13,4],[12,5],[13,5],[12,6],[12,7],[11,8]]);}else{put('k',[[11,4],[12,4],[11,5],[12,5],[11,6],[11,7],[11,8]]);}
    put('S',[[11,9],[11,10]]);
    return px(m.map(r=>r.join('')),{h:'#2a1a14',k:'#d9a27a',e:'#2a1a14',m:'#8a4a3a',S:'#f3e6d6',P:'#3b3a4a',b:'#2a1a14',r:'#d9463b'},sc);}
  const heart=sc=>px(['.rr.rr.','rRrrrrr','rrrrrrr','.rrrrr.','..rrr..','...r...'],{r:'#e0524a',R:'#ffb0a8'},sc);

  /* small things */
  const coin=sc=>px(['..yyy..','.yYyyy.','yYyyyyo','yyyyyyo','.yyyyo.','..ooo..'],{y:'#ffcf4a',Y:'#fff1a8',o:'#c98a1a'},sc);
  const sun=sc=>px(['..yyyy..','.yyyyyy.','yyYyyyyy','yyyyyyyy','yyyyyyyy','yyyyyyyo','.yyyyyo.','..oooo..'],{y:'#ffd84a',Y:'#fff6c0',o:'#f0a020'},sc);
  const moon=sc=>px(['..mmmm..','.mmmm...','mmmm....','mmm.....','mmm.....','mmmm....','.mmmm...','..mmmm..'],{m:'#fff1c8'},sc);
  const cloud=sc=>px(['....wwww......','..wwwwwwww....','.wwwwwwwwwww..','wwwwwwwwwwwwww','.ssssssssssss.'],{w:'#ffffff',s:'#d6ecfa'},sc);
  const wheel=sc=>px(['..xxxx..','.xx..xx.','xx.gg.xx','x.gggg.x','x.gggg.x','xx.gg.xx','.xx..xx.','..xxxx..'],{x:'#2a2a30',g:'#8a8a94'},sc);
  const bottle=(c,sc)=>px(['..n..','..n..','.lll.','lgggl','lsssl','lsssl','lsssl','lsssl','lsssl','lsssl','lsssl','.lll.'],{n:'#f3f3f3',l:'#a9b9c4',g:'#e8f4f8',s:c},sc);
  const cup=sc=>px(['s.s.s.','.s.s.s','s.s.s.','.s.s.s','s.s.s.','cccccc','cCcccc','cccccc','cccccc','cccccc','.cccc.'],{s:'#c9a36b',c:'#c0c4cc',C:'#eef0f4'},sc);
  function wok(sc){let r='';const cols=['#d9a05b','#f08a2a','#d9a05b','#d9463b','#e8c070','#f08a2a'];
    [[3,3],[6,2],[9,3],[12,2],[15,3],[18,2],[21,3],[5,0],[10,0],[16,0],[13,4],[8,4],[19,4]].forEach(([x,y],i)=>{r+=R(x,y,3,3,cols[i%cols.length])+R(x,y,1,1,'#fff1c8');});
    r+=R(0,7,26,1,'#9aa0a8')+R(1,8,24,1,'#5a5e66');for(let i=0;i<3;i++)r+=R(2+i*2,9+i,22-i*4,1,'#3a3c44');
    r+=R(26,6,3,1,'#2a1a14');return svg(29,12,sc,r);}



  /* stray pets: aspin (dog) and puspin (cat), sitting, facing left */
  const PETS={
    dog:[['..kk..........','.kkkk.........','nkekk.........','.kkkk....t....','..kkkk...t....','..kkkkkkkt....','..kkkkkkkk....','..kWkkkkkk....','..kWkkkkkk....','..kk.kk.kk....','..kk.kk.kk....'],{k:'#b9773a',n:'#2a1a14',e:'#2a1a14',W:'#f4e6cf',t:'#9a5f2c'}],
    cat:[['o..o......','oooo......','eooe......','oono......','.oo.......','oooo...t..','oWWoo..t..','oWWooo.t..','ooooooot..','o.o.o.o...'],{o:'#e8913a',W:'#fff3e0',e:'#2a1a14',n:'#e86a8a',t:'#d07a2a'}]
  };
  const pet=(t,sc)=>{const d=PETS[t]||PETS.dog;return px(d[0],d[1],sc);};
  /* upgrade product icons */
  const ICON={
    fan:[['..wwwwww..','.wWwWwWww.','wwWwWwWwww','wWwWwWwWww','wwWwWwWwww','.wwwwwwww.','..wwwwww..','....hh....','....hh....','....hh....','....hh....'],{w:'#e0b870',W:'#b8894a',h:'#8a5a3b'}],
    lights:[['kkk......kkk','...kk..kk...','.y...kk...y.','.Y..y..y..Y.','....Y..Y....'],{k:'#2a1a14',y:'#ffd36b',Y:'#f0a020'}],
    tarp:[['rrwwrrwwrrww','rrwwrrwwrrww','rrwwrrwwrrww','.r.w.r.w.r.w','p..........p','p..........p','p..........p','p..........p'],{r:'#d0573a',w:'#2f5bb7',p:'#5a3826'}]
  };
  const miniCart=sc=>px(['..gggg..........','..g..g..ww......','..gggg.wwww..bb.','yyyyyyyyyyyyyyyy','yBBBBBBBBBBBBBBy','yBBBBBBBBBBBBBBy','yyyyyyyyyyyyyyyy','.xx..........xx.','.xx..........xx.'],{g:'#cfe8f4',w:'#4a4a52',b:'#c0302a',y:'#f2c230',B:'#2f5bb7',x:'#2a2a30'},sc);
  function icon(n,sc){if(n==='sauce')return bottle('#7a3a1a',sc)+bottle('#c0302a',sc);if(n==='kuya')return person({skin:'#b97a52',shirt:'#2f8f88',pants:'#3b3a4a',vendor:true},sc);const d=ICON[n];return d?px(d[0],d[1],sc):'';}
  /* background layers */
  function city(){let c='',x=0,seed=7;const rnd=()=>{seed=(seed*9301+49297)%233280;return seed/233280;};
    while(x<160){const w=5+Math.floor(rnd()*9),h=20+Math.floor(rnd()*22),cl=rnd()<.5?'b1':'b2';c+=`<rect x="${x}" y="${44-h}" width="${w}" height="${h}" class="${cl}"/>`;
      for(let wy=44-h+2;wy<40;wy+=3)for(let wx=x+1;wx<x+w-1;wx+=2)if(rnd()<.35)c+=`<rect x="${wx}" y="${wy}" width="1" height="1" class="w"/>`;x+=w;}
    return `<svg viewBox="0 0 160 44" width="100%" shape-rendering="crispEdges" aria-hidden="true">${c}</svg>`;}
  function tents(){let r='';const T=(x,w,h)=>{const y0=44-h;
      r+=`<rect x="${x+4}" y="${y0}" width="${w-8}" height="1" class="tr"/><rect x="${x+2}" y="${y0+1}" width="${w-4}" height="1" class="tr"/><rect x="${x}" y="${y0+2}" width="${w}" height="6" class="tr"/>`;
      r+=`<rect x="${x}" y="${y0+5}" width="${w}" height="1" class="tw"/><rect x="${x+1}" y="${y0+8}" width="${w-2}" height="${h-8}" class="ti"/>`;
      for(let i=0;i<w-1;i+=4)r+=`<rect x="${x+i+1}" y="${y0+8}" width="2" height="1" class="tw"/>`;
      r+=`<rect x="${x}" y="${y0+8}" width="1" height="${h-8}" class="tp"/><rect x="${x+w-1}" y="${y0+8}" width="1" height="${h-8}" class="tp"/><rect x="${x+1}" y="39" width="${w-2}" height="5" class="tc"/>`;
      for(let i=3;i<w-3;i+=3)r+=`<rect x="${x+i}" y="37" width="2" height="2" class="tg"/>`;};
    T(36,18,16);T(106,18,16);T(16,22,20);T(122,22,20);T(-8,26,25);T(142,26,25);
    return `<svg viewBox="0 0 160 44" width="100%" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`;}
  function lights(){let r='';[[3,8,14,0],[0,20,12,1],[9,2,18,2]].forEach(([a,b,s,k])=>{
      for(let x=0;x<240;x++){const t=x/239,y=Math.round(a+(b-a)*t+s*(1-Math.pow(2*t-1,2)));r+=`<rect x="${x}" y="${y}" width="1" height="1" class="wr"/>`;if(x%9===k*3)r+=`<rect x="${x}" y="${y+1}" width="2" height="2" class="bl"/>`;}});
    return `<svg viewBox="0 0 240 44" width="100%" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`;}


  /* ---------- extra locations (viewBox 160x64, bottom-aligned) ---------- */
  const V=(body,h=64)=>`<svg viewBox="0 0 160 ${h}" width="100%" shape-rendering="crispEdges" aria-hidden="true">${body}</svg>`;
  function umb(cx,top,w,h,cols){let r='';const left=cx-w/2,sw=w/cols.length;
    r+=R(cx,top+h,1,64-top-h,'#6b6b70');
    for(let i=0;i<h;i++){const t=(i+1)/h,rw=Math.max(2,Math.round(w*Math.sqrt(1-Math.pow(1-t,2)))),x0=Math.round(cx-rw/2),x1=x0+rw;
      cols.forEach((c,k)=>{const a=Math.max(x0,Math.round(left+k*sw)),b=Math.min(x1,Math.round(left+(k+1)*sw));if(b>a)r+=R(a,top+i,b-a,1,c);});}
    for(let x=Math.round(left);x<left+w;x+=4)r+=R(x+1,top+h,2,1,'#00000033');
    return r;}
  function wires(){let r='';[[2,10,8],[0,16,10],[8,4,14]].forEach(([a,b,sag])=>{for(let x=0;x<240;x++){const t=x/239,y=Math.round(a+(b-a)*t+sag*(1-Math.pow(2*t-1,2)));r+=`<rect x="${x}" y="${y}" width="1" height="1" class="wr"/>`;}});
    return `<svg viewBox="0 0 240 44" width="100%" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`;}
  function palengke(){let b='',g='';
    b+=R(0,0,24,64,'#e6b44c')+R(14,4,8,30,'#f2c230');for(let y=7;y<32;y+=6)b+=R(16,y,4,4,'#c8372d');
    b+=R(136,0,24,64,'#d6cfc2')+R(128,6,7,28,'#f4f1ea');for(let y=9;y<32;y+=6)b+=R(130,y,3,4,'#2f5bb7');
    b+=R(24,18,22,46,'#efdcc0')+R(112,20,24,44,'#e2d2c0');for(let x=27;x<44;x+=5)for(let y=22;y<44;y+=6){b+=R(x,y,3,3,'#9fb7c8');g+=R(x,y,3,3,'#ffd36b');}
    b+=R(74,14,12,26,'#f2efe6')+R(75,10,10,4,'#e6e1d6')+R(77,7,6,3,'#e6e1d6')+R(79,2,2,6,'#8a7a5a')+R(78,3,4,1,'#8a7a5a')+R(76,20,2,4,'#9a8e7a')+R(82,20,2,4,'#9a8e7a');
    b+=R(90,22,10,18,'#d9b48a')+R(92,18,6,4,'#c9a47a')+R(94,15,2,3,'#8a7a5a');
    b+=R(58,36,44,28,'#e7c79c')+R(64,40,32,5,'#e05a8a')+R(66,41,4,3,'#fff4e6')+R(72,41,22,1,'#fff4e6');
    [[100,44,22,6,['#3aa05a','#2f5bb7']],[60,44,22,6,['#d63a2e','#e05a8a']],[34,38,28,8,['#2f5bb7','#f2c230','#d63a2e','#3aa05a']],[126,36,30,9,['#f2c230','#e8742a','#d63a2e']],[10,30,34,10,['#d63a2e','#3aa05a','#f2c230']],[150,28,36,11,['#2f5bb7','#d63a2e','#f4f1ea']]]
      .forEach(u=>b+=umb(...u));
    return {base:V(b),glow:V(g),top:wires()};}
  const ROOSTER=['..c......','.rrr...gg','.rkrr.ggg','yrrrrrgg.','..rrrrrg.','..bbbbb..','...bbb...','...y.y...','..yy.yy..'];
  function barangay(){let b='',g='';
    b+=R(0,20,40,44,'#e8908a')+R(-2,15,44,5,'#a9aeb6');for(let x=0;x<42;x+=3)b+=R(x,15,1,5,'#8a9098');
    b+=R(12,26,14,10,'#4e4542');for(let y=27;y<36;y+=2)b+=R(13,y,12,1,'#7a6e6a');g+=R(12,26,14,10,'#ffcf7a');
    b+=R(8,44,12,20,'#efe0c8')+R(10,46,8,10,'#d9c7a8');g+=R(10,46,8,10,'#fff1c0');
    b+=R(40,24,44,40,'#c9a06a');for(let x=42;x<84;x+=7)b+=R(x,24,1,40,'#a8824e');b+=R(38,20,48,4,'#9aa0a8');
    b+=R(52,40,20,14,'#ece6d6')+R(54,41,5,12,'#c8372d')+R(66,41,4,12,'#c8372d');g+=R(59,41,7,12,'#ffe2a0');
    b+=R(46,28,26,8,'#8a2a22')+R(48,30,22,4,'#d9c7a8');
    b+=R(30,18,1,1,'#333')+R(30,18,56,1,'#3a3a3a');[[34,'#c8372d',5],[41,'#f4f1ea',4],[47,'#3f66b8',6],[55,'#e88aa0',4],[61,'#2a2a30',5],[68,'#f2c230',4],[75,'#f4f1ea',5]].forEach(([x,c,h])=>b+=R(x,19,4,h,c));
    b+=R(84,14,76,50,'#efe6d4')+R(100,16,56,13,'#fbfaf6')+R(104,18,26,4,'#c8372d')+R(104,23,40,4,'#2a2a30')+R(134,18,18,4,'#c8372d');
    b+=R(84,32,76,5,'#2f8f88')+R(84,37,76,1,'#1f5f5a');
    b+=R(90,40,44,17,'#3a3a3a');g+=R(91,41,42,15,'#ffe9a0');for(let x=92;x<132;x+=4)for(let y=42;y<56;y+=5)b+=R(x,y,2,3,['#d63a2e','#f2c230','#3aa05a','#2f5bb7'][(x+y)%4]);
    b+=R(84,57,76,7,'#c8372d')+R(96,59,10,3,'#f4f1ea')+R(138,40,16,17,'#2a2a30');g+=R(139,41,14,15,'#fff6d0');
    b+=pxr(ROOSTER,{c:'#d9302a',r:'#a83a1e',k:'#111',y:'#e8b030',g:'#1f4a3a',b:'#5a2a1a'},2,55);
    return {base:V(b),glow:V(g),top:wires()};}
  function pares(){let b='',g='';
    b+=R(0,10,24,54,'#2c3440');for(let y=14;y<60;y+=6)b+=R(4,y,4,3,'#6a7a8a');
    b+=R(24,0,136,20,'#3c3f48');for(let x=30;x<160;x+=12)b+=R(x,3,6,3,'#585c66');
    b+=R(60,6,22,12,'#ece6d8')+R(64,8,14,2,'#8a2a22')+R(66,11,10,4,'#2a2a30')+R(84,6,72,12,'#ece6d8')+R(88,10,14,4,'#3a3a40')+R(105,10,12,4,'#3a3a40')+R(120,10,30,4,'#8a2a22');
    b+=R(24,19,136,4,'#d8d4cc')+R(24,23,136,1,'#9a968e');
    b+=R(44,24,74,40,'#d8cfb8');g+=R(44,24,74,40,'#ffe9a8');
    [[48,27],[62,27],[76,27],[90,27],[104,27]].forEach(([x,y])=>{b+=R(x,y,12,7,'#e2c27a');g+=R(x,y,12,7,'#f6cf6a')+R(x+2,y+2,8,1,'#a8752a')+R(x+2,y+4,6,1,'#a8752a');});
    for(let x=50;x<116;x+=10)g+=R(x,24,2,1,'#ffffff');
    b+=R(48,48,66,5,'#8a7a6a')+R(48,47,66,1,'#a89a8a');for(let x=52;x<114;x+=8)b+=R(x,53,2,11,'#5a4a40')+R(x-1,53,4,1,'#7a6a60');
    b+=R(41,24,3,40,'#5a5e66')+R(118,24,3,40,'#5a5e66')+R(150,24,3,40,'#5a5e66');
    b+=R(122,26,26,30,'#e8e2d4')+R(124,28,10,8,'#c9b07a')+R(136,28,10,8,'#c9b07a')+R(124,38,22,4,'#2f8f88');g+=R(122,26,26,30,'#fff1c8');
    b+=R(62,40,6,8,'#2f9e8f')+R(63,37,4,3,'#2a1a14')+R(86,40,6,8,'#d63a2e')+R(87,37,4,3,'#2a1a14');
    g+=R(2,58,3,2,'#ff4a4a')+R(10,58,3,2,'#ff4a4a')+R(66,11,10,4,'#ffd36b');
    return {base:V(b),glow:V(g),top:''};}

  const LOCS=[
    {id:'market',name:'Night market',need:0},
    {id:'palengke',name:'Palengke',need:500},
    {id:'barangay',name:'Barangay street',need:5000},
    {id:'pares',name:'Pares corner',need:15000}
  ];
  function drawLoc(loc){
    if(loc==='palengke')return palengke();
    if(loc==='barangay')return barangay();
    if(loc==='pares')return pares();
    return {base:city()+tents(),glow:'',top:lights(),market:true};
  }

  /* AI background art: images/bg-day.png and images/bg-night.png replace the drawn Night market backdrop when present */
  let ART={},curRoot=null,curLoc='market';
  const ROOTS=new Map();
  // AI background art per location (optional): market uses images/bg-day.png + bg-night.png,
  // the others use images/<location>-day.png + <location>-night.png. Missing images fall back to the pixel scene.
  function applyArt(){ROOTS.forEach((loc,root)=>{const sc=root.querySelector('.scene');if(!sc)return;const a=ART[loc];const on=!!a;
    sc.classList.toggle('hasbg',on);if(on){sc.style.setProperty('--bgd',`url("${a.day}")`);sc.style.setProperty('--bgn',`url("${a.night}")`);}});}
  const tryOne=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(src);i.onerror=()=>r(null);i.src=src;});
  // look in images/ first, then next to the page (on GitHub the pictures sit in the main folder)
  const tryImg=src=>tryOne(src).then(r=>r||tryOne(src.replace('images/','')));
  [['market','images/bg-day.png','images/bg-night.png'],['palengke','images/palengke-day.png','images/palengke-night.png'],
   ['barangay','images/barangay-day.png','images/barangay-night.png'],['pares','images/pares-day.png','images/pares-night.png']]
   .forEach(([loc,dp,np])=>Promise.all([tryImg(dp),tryImg(np)]).then(([d,n])=>{if(d||n){ART[loc]={day:d||n,night:n||d};applyArt();window.dispatchEvent(new Event('pixel-art'));}}));
  function buildScene(root,loc){
    const q=s=>root.querySelector(`[data-p=${s}]`),set=(s,h)=>{const e=q(s);if(e)e.innerHTML=h;};
    const L=drawLoc(loc||'market');set('bgbase',L.base);set('bgglow',L.glow);set('lights',L.top);
    ['bgbase','bgglow'].forEach(k=>{const e=q(k);if(e)e.classList.toggle('dim',!L.market);});
    const sc=root.querySelector('.scene');if(sc)sc.dataset.loc=loc||'market';
    set('orb',`<span class="sun">${sun(6)}</span><span class="moon">${moon(6)}</span>`);
    set('clouds',[[6,8,4],[38,4,3],[62,14,4]].map(([l,t,s])=>`<span style="left:${l}%;top:${t}%">${cloud(s)}</span>`).join(''));
    set('stars',Array.from({length:18},(_,i)=>`<i style="left:${(i*53)%97}%;top:${(i*37)%34}%;animation-delay:${(i%5)*.4}s"></i>`).join(''));
    set('wok',wok(5));set('bottles',bottle('#7a3a1a',4)+bottle('#e07a2a',4)+bottle('#c0302a',4)+cup(4));
    root.querySelectorAll('[data-p=wheel]').forEach(e=>e.innerHTML=wheel(5));
    set('vendor',person({vendor:true,skin:'#d9a27a',shirt:'#f3e6d6',pants:'#3b3a4a'},5));
    curRoot=root;curLoc=loc||'market';ROOTS.set(root,curLoc);applyArt();
  }

  /* day / night */
  const getTime=()=>document.documentElement.dataset.time||'night';
  function setTime(t){document.documentElement.dataset.time=t;try{localStorage.setItem('ihaw-time',t)}catch(e){}}
  const toggleTime=()=>{const t=getTime()==='day'?'night':'day';setTime(t);return t;};

  return {art:loc=>ART[loc]||null,px,sprite,person,waver,heart,wheel,coin,sun,moon,icon,miniCart,pet,buildScene,getTime,setTime,toggleTime,LOCS,drawLoc};
})();
