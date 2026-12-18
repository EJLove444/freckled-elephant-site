// Freckle Catch
(()=>{
  const c=document.getElementById('gc'),x=c.getContext('2d'),over=document.getElementById('gOver');
  const img=new Image();
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="30 36 400 264" width="800" height="528" color="#4A382E"><defs><mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="460" height="320">'+document.getElementById('m').innerHTML+'</mask></defs>'+document.getElementById('mark').innerHTML+'</svg>');
  let W=0,H=0,px=0,items=[],score=0,lives=3,run=false,raf=0,t0=0,spawn=0,keys={},speed=1;
  let best=0;try{best=+localStorage.getItem('fe-best')||0}catch(e){}
  document.getElementById('gBest').textContent=best;
  function fit(){const r=c.getBoundingClientRect(),d=devicePixelRatio||1;W=r.width;H=r.height;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);if(!px)px=W/2;draw()}
  const gro=new ResizeObserver(fit);gro.observe(c);
  const types=[{k:'f',p:1,c:'#4A382E',w:6},{k:'h',p:3,c:'#B4587C',w:3},{k:'b',p:5,c:'#8C74C0',w:1.2},{k:'r',p:0,c:'#8794a3',w:2.4}];
  function pick(){const tot=types.reduce((a,t)=>a+t.w,0);let r=Math.random()*tot;for(const t of types)if((r-=t.w)<0)return t;return types[0]}
  function hud(){document.getElementById('gScore').textContent=score;const l=document.getElementById('gLives');l.textContent='●'.repeat(lives)+'○'.repeat(3-lives);l.setAttribute('aria-label',lives+' lives left')}
  function start(){score=0;lives=3;items=[];speed=1;run=true;over.hidden=true;hud();t0=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);c.focus()}
  function end(){run=false;cancelAnimationFrame(raf);
    if(score>best){best=score;try{localStorage.setItem('fe-best',best)}catch(e){}document.getElementById('gBest').textContent=best}
    document.getElementById('gTitle').textContent=score>=150?'herd legend':'good try';
    document.getElementById('gMsg').textContent=`You scored ${score}.`+(score>=150?' Screenshot it and show someone.':' Score 150 to make herd legend.');
    document.getElementById('gStart').textContent='Play again';over.hidden=false;
    }
  function pause(){if(run){run=false;cancelAnimationFrame(raf);document.getElementById('gTitle').textContent='paused';document.getElementById('gMsg').textContent=`Score: ${score}`;document.getElementById('gStart').textContent='Start over';over.hidden=false}}
  function shape(it){
    x.fillStyle=it.t.c;x.save();x.translate(it.x,it.y);x.rotate(it.a);const r=it.r;
    if(it.t.k==='f'){x.beginPath();x.arc(0,0,r*.7,0,7);x.fill()}
    else if(it.t.k==='h'){x.beginPath();x.moveTo(0,r*.7);x.bezierCurveTo(-r*1.5,-r*.4,-r*.6,-r*1.4,0,-r*.5);x.bezierCurveTo(r*.6,-r*1.4,r*1.5,-r*.4,0,r*.7);x.fill()}
    else if(it.t.k==='b'){x.beginPath();x.moveTo(0,0);x.lineTo(-r*1.4,-r*.9);x.lineTo(-r*1.4,r*.9);x.closePath();x.moveTo(0,0);x.lineTo(r*1.4,-r*.9);x.lineTo(r*1.4,r*.9);x.closePath();x.fill();x.fillStyle='#5B4694';x.beginPath();x.arc(0,0,r*.4,0,7);x.fill()}
    else{x.beginPath();x.arc(-r*.6,0,r*.7,0,7);x.arc(r*.5,-r*.2,r*.85,0,7);x.arc(r*1.2,r*.2,r*.55,0,7);x.fill();x.fillStyle='#7fa6e0';for(let i=-1;i<2;i++){x.fillRect(i*r*.7,r*.9,3,r*.6)}}
    x.restore();
  }
  function draw(){
    x.clearRect(0,0,W,H);
    x.fillStyle='rgba(58,43,35,.2)';x.fillRect(0,H-14,W,14);
    for(const it of items)shape(it);
    const fw=Math.min(150,W*.26),fh=fw*264/400;
    if(img.complete)x.drawImage(img,px-fw/2,H-fh-8,fw,fh);
  }
  function loop(t){
    if(!run)return;
    const dt=Math.min(32,t-(loop.l||t));loop.l=t;
    speed=1+(t-t0)/25000;
    if(keys.ArrowLeft)px-=dt*.6;if(keys.ArrowRight)px+=dt*.6;
    px=Math.max(30,Math.min(W-30,px));
    if((spawn-=dt)<0){spawn=Math.max(260,700/speed);const t1=pick();items.push({t:t1,x:20+Math.random()*(W-40),y:-20,r:t1.k==='r'?16:10+Math.random()*4,v:(.12+Math.random()*.1)*speed,a:0,s:(Math.random()-.5)*.004})}
    const fw=Math.min(150,W*.26),top=H-fw*264/400*.75;
    for(const it of items){it.y+=it.v*dt;it.a+=it.s*dt;
      if(it.y>top&&it.y<H-10&&Math.abs(it.x-px)<fw*.45&&!it.done){it.done=1;
        if(it.t.k==='r'){lives--;if(lives<=0){hud();draw();return end()}}else score+=it.t.p;hud()}}
    items=items.filter(it=>!it.done&&it.y<H+30);
    draw();raf=requestAnimationFrame(loop);
  }
  addEventListener('keydown',e=>{if(!run)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){keys[e.key]=1;e.preventDefault()}});
  addEventListener('keyup',e=>{keys[e.key]=0});
  c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();px=e.clientX-r.left});
  c.addEventListener('pointerdown',e=>{const r=c.getBoundingClientRect();px=e.clientX-r.left});
  for(const [id,k] of [['gL','ArrowLeft'],['gR','ArrowRight']]){const b=document.getElementById(id);
    b.addEventListener('pointerdown',()=>keys[k]=1);for(const ev of ['pointerup','pointerleave','pointercancel'])b.addEventListener(ev,()=>keys[k]=0)}
  document.getElementById('gStart').addEventListener('click',start);
  img.onload=draw;
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
})();
