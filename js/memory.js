// An elephant never forgets: three herds of pairs, each harder than the last. Stars are saved on this device only.
(()=>{
const $=i=>document.getElementById(i),KEY='fe-memory';
// pairs, across on a computer, across on a phone, most turns for three stars, for two stars, name, what to know
const LEVELS=[[6,4,3,10,14,'the hellos','Turn over two cards. Find every pair.'],
 [8,4,4,14,19,'the look-alikes','Same hats, different elephants. Check the name.'],
 [10,5,4,21,28,'the wanderers','Miss a pair and two other cards trade places. Watch where they go.']];
const herd=window.FE_HERD,slow=matchMedia('(prefers-reduced-motion:reduce)').matches;
let best=[0,0,0];try{const b=JSON.parse(localStorage.getItem(KEY));if(Array.isArray(b))best=best.map((_,i)=>Math.min(3,+b[i]||0))}catch(e){}
let level=0,turns=0,found=0,open=[],lock=true,run=0;
const mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.floor(Math.random()*i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const stars=n=>'★'.repeat(n)+'☆'.repeat(3-n),total=()=>best.reduce((a,b)=>a+b,0);
const grid=$('mGrid'),who=new Map();
const label=(b,t)=>b.setAttribute('aria-label',`Card ${b.dataset.n}, ${t}`);
function choose(n){ // no two elephants on the table share both a color and a hat
  const hats=level===1?mix(['bow','cap','daisy','party','glasses']).slice(0,3):null,seen=new Set(),out=[];
  for(const h of mix(herd)){const k=h[1]+h[2];if(seen.has(k)||(hats&&!hats.includes(h[2])))continue;seen.add(k);out.push(h);if(out.length===n)break}
  return out}
function start(l){level=l;turns=found=0;open=[];run++;who.clear();const [n,wide,narrow,,,name,how]=LEVELS[l];
  $('mOver').hidden=true;grid.hidden=false;for(const [k,v] of [['--w',wide],['--n',narrow],['--h',Math.ceil(2*n/wide)],['--m',Math.ceil(2*n/narrow)]])grid.style.setProperty(k,v);
  grid.replaceChildren(...mix(choose(n).flatMap(h=>[h,h])).map((h,i)=>{const b=document.createElement('button');b.type='button';b.className='card';b.dataset.n=i+1;label(b,'face down');who.set(b,h);return b}));
  $('mLevel').textContent=name;$('mSay').textContent=how;hud();lock=false;
  const g=grid.closest('.game');if(g.getBoundingClientRect().bottom>innerHeight||g.getBoundingClientRect().top<0)g.scrollIntoView({block:'start'});grid.firstChild.focus({preventScroll:true})}
function hud(){$('mTurns').textContent=`${turns} turn${turns===1?'':'s'}`;$('mPairs').textContent=`${found} of ${LEVELS[level][0]} pairs`}
function up(b){const h=who.get(b);b.innerHTML=window.FE_PORTRAIT(h)+`<b>${h[0]}</b>`;b.classList.add('up');label(b,h[0])}
function down(b){b.replaceChildren();b.classList.remove('up');label(b,'face down')}
function wander(){const [a,b]=mix([...grid.children].filter(c=>!c.classList.contains('up')&&!open.includes(c)));if(!b)return false;
  const p=a.getBoundingClientRect(),q=b.getBoundingClientRect(),gap=document.createElement('i');a.replaceWith(gap);b.replaceWith(a);gap.replaceWith(b);
  if(!slow)for(const [c,x,y] of [[a,p.x-q.x,p.y-q.y],[b,q.x-p.x,q.y-p.y]]){c.style.zIndex=1;c.animate([{transform:`translate(${x}px,${y}px)`},{transform:'none'}],{duration:800,easing:'ease-in-out'}).onfinish=()=>{c.style.zIndex=''}}
  [...grid.children].forEach((c,i)=>{c.dataset.n=i+1;label(c,c.classList.contains('up')?who.get(c)[0]:'face down')});return true}
grid.addEventListener('click',e=>{const b=e.target.closest('.card');if(!b||lock||b.classList.contains('up'))return;
  up(b);open.push(b);if(open.length<2){$('mSay').textContent=`That's ${who.get(b)[0]}.`;return}
  turns++;const [x,y]=open,now=run;lock=true;
  if(who.get(x)===who.get(y)){found++;x.classList.add('pair');y.classList.add('pair');open=[];$('mSay').textContent=`You found ${who.get(b)[0]}. ${who.get(b)[3]}`;hud();
    if(found===LEVELS[level][0])setTimeout(()=>{if(now===run)finish()},1100);else lock=false;return}
  hud();$('mSay').textContent=`${who.get(x)[0]} and ${who.get(y)[0]}. Not a pair.`;
  setTimeout(()=>{if(now!==run)return;const moved=level===2&&wander();down(x);down(y);open=[];if(moved)$('mSay').textContent='Two cards traded places.';setTimeout(()=>{if(now===run)lock=false},moved&&!slow?800:0)},1000)});
function finish(){const [,,,a,b]=LEVELS[level],n=turns<=a?3:turns<=b?2:1,was=best[level],full=total()===9;best[level]=Math.max(was,n);try{localStorage.setItem(KEY,JSON.stringify(best))}catch(e){}
  const all=total()===9;grid.hidden=true;$('mOver').hidden=false;$('mLevel').textContent='All paired up';
  const h=[...who.values()][0];$('mPic').innerHTML=window.FE_PORTRAIT(all?['Your elephant',2,'crown']:h);
  $('mTitle').textContent=all&&!full?'you never forget':n===3?'sharp as a tusk':n===2?'nicely remembered':'got there';
  $('mStars').textContent=stars(n);$('mStars').setAttribute('aria-label',`${n} of 3 stars`);
  $('mMsg').textContent=`${turns} turns. `+(all&&!full?'All nine stars. The crown is yours.':n<3?`Finish in ${a} or fewer for three stars.`:level<2?'The next herd is harder.':all?'Still wearing the crown.':'Three stars. Now get the rest.');
  menu();const next=level<2;$('mStart').textContent=next?'Next herd':'Play again';$('mStart').onclick=()=>start(next?level+1:level);$('mShare').hidden=false;$('mShare').textContent='Share my stars';$('mTitle').focus({preventScroll:true})}
function menu(){$('mLevels').innerHTML=LEVELS.map((l,i)=>{const shut=i&&!best[i-1];return `<button type="button" data-l="${i}"${shut?' disabled':''}><b>${l[5]}</b><span>${shut?'Finish the one before':best[i]?`<i aria-label="${best[i]} of 3 stars" role="img">${stars(best[i])}</i>`:l[0]+' pairs'}</span></button>`}).join('')}
$('mLevels').addEventListener('click',e=>{const b=e.target.closest('button');if(b)start(+b.dataset.l)});
$('mStart').onclick=()=>start(Math.max(0,best.findIndex(x=>!x)));
$('mShare').addEventListener('click',async()=>{const t=`An Elephant Never Forgets: I have ${total()} of 9 stars\n${best.map(stars).join('\n')}`,u='https://thefreckledelephant.com/play/memory/';
  try{if(navigator.share&&matchMedia('(hover:none)').matches)await navigator.share({text:t,url:u});else{await navigator.clipboard.writeText(t+'\n'+u);$('mShare').textContent='Copied. Paste it to a friend'}}
  catch(e){if(e.name!=='AbortError')$('mShare').textContent="Couldn't copy. Take a screenshot"}});
if(total()===9)$('mPic').innerHTML=window.FE_PORTRAIT(['Your elephant',2,'crown']);
menu();
})();
