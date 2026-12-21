// Freckle Catch: three levels, each with a score to reach, a prize to wear and up to three stars.
(()=>{
  const $=i=>document.getElementById(i),c=$('gc'),x=c.getContext('2d'),over=$('gOver'),KEY='fe-catch',calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const T={f:{k:'f',p:1,c:'#4A382E'},h:{k:'h',p:3,c:'#B4587C'},b:{k:'b',p:5,c:'#7A60B4'},s:{k:'s',p:10,c:'#EDB732'},u:{k:'u',p:0,c:'#97406A'},r:{k:'r',p:0,c:'#74808f'}};
  const LV=[{name:'sunny meadow',goal:80,speed:1.35,gap:560,wind:0,mix:[['f',6],['h',3],['b',1.2],['r',3.4]],prize:'daisy',got:'a flower',tip:'Catch freckles, hearts and bows. Dodge the rain clouds.'},
    {name:'windy afternoon',goal:140,speed:1.55,gap:490,wind:.075,mix:[['f',5.5],['h',3],['b',1.5],['s',.5],['u',.4],['r',4.4]],prize:'cap',got:'a cap',tip:'Watch the wind. Gold stars are worth 10, and an umbrella stops one rain cloud.'},
    {name:'starry night',goal:200,speed:1.8,gap:420,wind:.045,mix:[['f',5.5],['h',3],['b',1.8],['s',.9],['u',.4],['r',5.2]],prize:'crown',got:'the crown',tip:'Faster, with a lot more rain. Watch for gold stars.'}];
  const CHEER=['First one done. The herd is watching now.','Not even the wind could stop you.'];
  let W=0,H=0,px=0,items=[],pops=[],bits=[],lv=0,pts=0,before=0,lives=3,combo=0,shield=false,run=false,mode='menu',raf=0,el=0,last=0,spawn=0,keys={},shake=0;
  let me={stars:[0,0,0],best:0};
  try{const o=JSON.parse(localStorage.getItem(KEY));if(o&&Array.isArray(o.stars))me=o;me.best=Math.max(me.best||0,+localStorage.getItem('fe-best')||0)}catch(e){}
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(me));localStorage.setItem('fe-best',me.best)}catch(e){}};
  const top=n=>{if(n>me.best){me.best=n;return true}return false};
  const art=w=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="30 -30 400 330" width="800" height="660" color="#4A382E"><defs><mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="460" height="320">'+$('m').innerHTML+'</mask></defs>'+$('mark').innerHTML+(window.FE_WEAR[w]||'')+'</svg>';
  const pics={};for(const w of ['','daisy','cap','crown']){pics[w]=new Image();pics[w].onload=()=>{if(!run)draw()};pics[w].src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(art(w))}
  const wearing=()=>lv?LV[lv-1].prize:'';
  const starRow=n=>`<span class="stars" role="img" aria-label="${n} of 3 stars">${'★'.repeat(n)}<i>${'★'.repeat(3-n)}</i></span>`;
  function fit(){const r=c.getBoundingClientRect(),d=devicePixelRatio||1;W=r.width;H=r.height;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);if(!px)px=W/2;draw()}
  new ResizeObserver(fit).observe(c);
  function pick(){const m=LV[lv].mix;let r=Math.random()*m.reduce((a,t)=>a+t[1],0);for(const t of m)if((r-=t[1])<0)return T[t[0]];return T.f}
  function hud(){const g=LV[lv].goal;$('gLevel').textContent=`Level ${lv+1}`;$('gScore').textContent=before+pts;$('gLives').textContent='●'.repeat(lives)+'○'.repeat(3-lives);$('gLives').setAttribute('aria-label',lives+' lives left');
    $('gFill').style.width=Math.min(100,pts/g*100)+'%';$('gGoal').textContent=combo>=5?`${pts} of ${g}, double points`:`${pts} of ${g}`}
  // screens: menu, pass, fail, pause, win
  function screen(m,title,msg,go,pic='',extra=''){mode=m;run=false;cancelAnimationFrame(raf);$('gPic').innerHTML=pic;$('gTitle').textContent=title;$('gExtra').innerHTML=extra;$('gMsg').textContent=msg;$('gStart').textContent=go;
    $('gShare').hidden=m!=='win';$('gShare').textContent='Share my score';$('gMenu').hidden=m==='menu';$('gLevels').hidden=m!=='menu';over.className='overlay '+m;over.hidden=false;if(m!=='menu')$('gTitle').focus({preventScroll:true})}
  const portrait=w=>art(w).replace('<svg ','<svg aria-hidden="true" ').replaceAll('id="m"','id="gm"').replaceAll('url(#m)','url(#gm)');
  function menu(){lv=Math.max(0,me.stars.findIndex(s=>!s));if(me.stars.every(Boolean))lv=0;before=pts=combo=0;lives=3;items=[];
    $('gLevels').innerHTML=LV.map((l,i)=>{const open=!i||me.stars[i-1];return `<button type="button" data-l="${i}"${open?'':' disabled'}><b>Level ${i+1}</b><span>${l.name}</span>${open?starRow(me.stars[i]):'<em>Locked</em>'}</button>`}).join('');
    hud();draw();screen('menu','ready?',`${LV[lv].tip} Use the arrow keys, your mouse or your finger.${me.best?` Your best is ${me.best}.`:''}`,`Play level ${lv+1}`)}
  function play(n,carry){lv=n;before=carry;pts=0;lives=3;combo=0;shield=false;items=[];pops=[];bits=[];el=0;last=0;spawn=300;keys={};go()}
  function go(){mode='play';run=true;last=0;over.hidden=true;hud();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);c.focus({preventScroll:true});const g=c.closest('.game');if(g.getBoundingClientRect().bottom>innerHeight||g.getBoundingClientRect().top<0)g.scrollIntoView({block:'start'})}
  function pass(){const s=lives,l=LV[lv],total=before+pts,isBest=top(total);me.stars[lv]=Math.max(me.stars[lv],s);save();items=[];
    if(lv<2)screen('pass',`level ${lv+1} passed!`,`${CHEER[lv]} You won ${l.got}! Next, the ${LV[lv+1].name}. ${LV[lv+1].tip}`,`Start level ${lv+2}`,portrait(l.prize),starRow(s));
    else screen('win','herd legend!',`You passed ${before?'all three levels':'level 3'} with ${total} points and won the crown.${isBest?" That's your best ever.":` Your best is ${me.best}.`}`,'Play again',portrait('crown'),starRow(s));
    party()}
  function fail(){const g=LV[lv].goal,isBest=top(before+pts);save();
    screen('fail',pts>=g*.7?'so close':'good try',`You got ${pts} of the ${g} points you need.${isBest?' That still beat your best score.':''}${me.stars.some(Boolean)?" You keep the levels you've passed.":' You can do it.'}`,`Try level ${lv+1} again`)}
  function party(){if(calm){draw();return}
    bits=Array.from({length:110},()=>({x:Math.random()*W,y:-Math.random()*H*.9,v:.1+Math.random()*.16,s:4+Math.random()*6,a:Math.random()*6,c:['#EDB732','#E58FB0','#5B4694','#6FA3C7','#fff'][Math.floor(Math.random()*5)]}));
    const f=$('gConf'),q=f.getContext('2d'),d=devicePixelRatio||1,r=f.getBoundingClientRect();f.width=r.width*d;f.height=r.height*d;q.scale(d,d);let p=0,n=0;const id=mode;
    const step=t=>{const dt=Math.min(32,t-(p||t));p=t;q.clearRect(0,0,r.width,r.height);if(mode!==id||(n+=dt)>7000)return;
      for(const b of bits){b.y+=b.v*dt;b.a+=dt*.004;q.save();q.translate(b.x+Math.sin(b.a)*12,b.y);q.rotate(b.a);q.fillStyle=b.c;q.fillRect(-b.s/2,-b.s/3,b.s,b.s*.66);q.restore()}requestAnimationFrame(step)};requestAnimationFrame(step)}
  function star(r,g=x){g.beginPath();for(let i=0;i<10;i++){const a=Math.PI*i/5-Math.PI/2,q=i%2?r*.45:r;g[i?'lineTo':'moveTo'](q*Math.cos(a),q*Math.sin(a))}g.closePath();g.fill()}
  function shape(it){
    x.fillStyle=it.t.c;x.save();x.translate(it.x,it.y);x.rotate(it.a);const r=it.r;
    if(it.t.k==='f'){x.beginPath();x.arc(0,0,r*.7,0,7);x.fill()}
    else if(it.t.k==='h'){x.beginPath();x.moveTo(0,r*.7);x.bezierCurveTo(-r*1.5,-r*.4,-r*.6,-r*1.4,0,-r*.5);x.bezierCurveTo(r*.6,-r*1.4,r*1.5,-r*.4,0,r*.7);x.fill()}
    else if(it.t.k==='b'){x.beginPath();x.moveTo(0,0);x.lineTo(-r*1.4,-r*.9);x.lineTo(-r*1.4,r*.9);x.closePath();x.moveTo(0,0);x.lineTo(r*1.4,-r*.9);x.lineTo(r*1.4,r*.9);x.closePath();x.fill();x.fillStyle='#4a3780';x.beginPath();x.arc(0,0,r*.4,0,7);x.fill()}
    else if(it.t.k==='s'){x.strokeStyle='#8a6410';x.lineWidth=1.5;star(r*1.35);x.stroke()}
    else if(it.t.k==='u')brolly(r*1.3);
    else{x.beginPath();x.arc(-r*.6,0,r*.7,0,7);x.arc(r*.5,-r*.2,r*.85,0,7);x.arc(r*1.2,r*.2,r*.55,0,7);x.fill();x.fillStyle='#4f7fc4';for(let i=-1;i<2;i++)x.fillRect(i*r*.7,r*.9,3,r*.6)}
    x.restore();
  }
  function brolly(r){x.fillStyle='#97406A';x.beginPath();x.arc(0,0,r,Math.PI,0);x.closePath();x.fill();x.strokeStyle='#3A2B23';x.lineWidth=2.5;x.beginPath();x.moveTo(0,0);x.lineTo(0,r*.8);x.arc(-r*.2,r*.8,r*.2,0,Math.PI);x.stroke()}
  function hill(col,y,b){x.fillStyle=col;x.beginPath();x.moveTo(0,y);x.quadraticCurveTo(W*.35,y-b,W*.6,y);x.quadraticCurveTo(W*.8,y+b*.5,W,y-b*.3);x.lineTo(W,H);x.lineTo(0,H);x.fill()}
  function scene(){
    if(lv===2){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#A99CD8');g.addColorStop(1,'#E7DFF4');x.fillStyle=g;x.fillRect(0,0,W,H);x.fillStyle='#FFF6D8';for(let i=0;i<26;i++){x.save();x.translate((i*137.5)%W,(i*i*37+i*53)%(H*.6));star(i%3+2);x.restore()}x.beginPath();x.arc(W*.84,H*.16,26,0,7);x.fill();hill('#C5B6E4',H*.82,30);return}
    if(lv===1){x.fillStyle='#CFE3EE';x.fillRect(0,0,W,H);x.strokeStyle='#ffffffb0';x.lineWidth=4;x.lineCap='round';for(let i=0;i<7;i++){const w=60+i*14,X=((i*190+el*.09)%(W+260))-160,y=30+i*H*.095;x.beginPath();x.moveTo(X,y);x.quadraticCurveTo(X+w*.6,y-10,X+w,y+3);x.stroke()}hill('#E9CFA0',H*.84,40);return}
    x.fillStyle='#D3E8F2';x.fillRect(0,0,W,H);x.fillStyle='#F3CE66';x.beginPath();x.arc(W*.14,H*.15,28,0,7);x.fill();hill('#C6DFBE',H*.8,44);hill('#B4D3AB',H*.9,22)
  }
  function draw(){
    if(!W)return;x.save();if(shake>0&&!calm)x.translate(Math.sin(shake)*5,0);
    scene();x.fillStyle='rgba(58,43,35,.2)';x.fillRect(-9,H-14,W+18,14);
    for(const it of items)shape(it);
    const fw=Math.min(150,W*.26),fh=fw*330/400,i=pics[wearing()];
    if(i?.complete&&i.naturalWidth)x.drawImage(i,px-fw/2,H-fh-8,fw,fh);
    if(shield){x.save();x.translate(px+fw*.12,H-fh-10);brolly(fw*.42);x.restore()}
    x.textAlign='center';x.font='700 22px "Instrument Sans",sans-serif';for(const p of pops){x.globalAlpha=Math.max(0,p.l/700);x.fillStyle=p.c;x.fillText(p.t,Math.max(40,Math.min(W-40,p.x)),p.y)}x.globalAlpha=1;x.restore();
  }
  const pop=(t,c='#3A2B23')=>pops.push({t,c,x:px,y:H-Math.min(150,W*.26)*.95,l:700});
  function loop(t){
    if(!run)return;
    const dt=Math.min(32,t-(last||t)),L=LV[lv];last=t;el+=dt;if(shake>0)shake-=dt*.05;
    const speed=L.speed*(1+el/45000),blow=L.wind*Math.sin(el/1500);
    if(keys.ArrowLeft)px-=dt*.6;if(keys.ArrowRight)px+=dt*.6;
    px=Math.max(30,Math.min(W-30,px));
    if((spawn-=dt)<0){spawn=Math.max(230,L.gap/(1+el/45000));const k=pick();const m=W>600?W*.13:20;items.push({t:k,x:m+Math.random()*(W-m*2),y:-20,r:k.k==='r'?16:10+Math.random()*4,v:(.12+Math.random()*.1)*speed,a:0,s:k.k==='u'?0:(Math.random()-.5)*.004})}
    const fw=Math.min(150,W*.26),head=H-fw*264/400*.75;
    for(const it of items){it.y+=it.v*dt;it.x=Math.max(16,Math.min(W-16,it.x+blow*dt));if(it.t.k!=='r')it.a+=it.s*dt;
      if(it.y>head&&it.y<H-10&&Math.abs(it.x-px)<fw*.45&&!it.done){it.done=1;
        if(it.t.k==='r'){if(shield){shield=false;pop('Umbrella saved you')}else{lives--;combo=0;shake=18;if(lives<=0){hud();draw();return fail()}}}
        else if(it.t.k==='u'){shield=true;pop('Umbrella!')}
        else{combo++;const n=it.t.p*(combo>=5?2:1);pts+=n;pop(combo===5?'Double points!':'+'+n)}
        hud();if(pts>=L.goal){draw();return pass()}}
      else if(!it.done&&it.y>=H+10&&it.t.p){it.done=1;if(combo){combo=0;hud()}}}
    items=items.filter(it=>!it.done&&it.y<H+30);
    for(const p of pops){p.l-=dt;p.y-=dt*.05}pops=pops.filter(p=>p.l>0);
    draw();raf=requestAnimationFrame(loop);
  }
  addEventListener('keydown',e=>{if(!run)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){keys[e.key]=1;e.preventDefault()}});
  addEventListener('keyup',e=>{keys[e.key]=0});
  for(const t of ['pointermove','pointerdown'])c.addEventListener(t,e=>{px=e.clientX-c.getBoundingClientRect().left});
  for(const [id,k] of [['gL','ArrowLeft'],['gR','ArrowRight']]){const b=$(id);
    b.addEventListener('pointerdown',()=>keys[k]=1);for(const ev of ['pointerup','pointerleave','pointercancel'])b.addEventListener(ev,()=>keys[k]=0)}
  $('gStart').addEventListener('click',()=>{if(mode==='pause')go();else if(mode==='pass')play(lv+1,before+pts);else if(mode==='fail')play(lv,before);else if(mode==='win')play(0,0);else play(lv,0)});
  $('gLevels').addEventListener('click',e=>{const b=e.target.closest('button');if(b)play(+b.dataset.l,0)});
  $('gMenu').addEventListener('click',menu);
  $('gShare').addEventListener('click',async()=>{const t=`I'm a herd legend! ${before+pts} points in Freckle Catch, and I won the crown.`,u='https://thefreckledelephant.com/play/';
    try{if(navigator.share&&matchMedia('(hover:none)').matches)await navigator.share({text:t,url:u});else{await navigator.clipboard.writeText(t+'\n'+u);$('gShare').textContent='Copied. Paste it to a friend'}}catch(e){if(e.name!=='AbortError')$('gShare').textContent="Couldn't copy. Take a screenshot"}});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&run)screen('pause','paused',`You have ${pts} of ${LV[lv].goal} points.`,'Keep going')});
  menu();
})();
