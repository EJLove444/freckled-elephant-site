// Find the freckled one: five rounds, each with a twist, the same for everyone on the same day. Nothing leaves the visitor's browser.
(()=>{
const $=i=>document.getElementById(i),KEY='fe-daily',PEN=3000;
// how many elephants, across on a computer, across on a phone, name, what to do
const ROUNDS=[[12,6,4,'the warm-up','Tap the one with freckles.'],
 [20,10,5,'on the move',"They won't stand still. Tap the one with freckles."],
 [24,8,6,'lights out','Move your finger or mouse to shine the light.'],
 [30,10,6,'the copycats',"Hearts and stripes aren't freckles."],
 [36,9,6,'shy freckles','The freckles come and go. Watch closely.']];
const COLORS=['#3A2B23','#2F3A63','#5B4694','#7A4F38','#97406A'];
// the forty elephants to collect, a new one each day (they start again after 2027-01-28): name, color, what they wear, about them
const HERD=[['Mabel',2,'bow','Has never once used an alarm clock.'],['Otis',1,'cap','Says he knows a shortcut. He does not.'],['Clementine',4,'daisy','Waters plants that belong to other people.'],['Gus',3,'party','Thinks every day is his birthday.'],
 ['Dot',0,'glasses','Reads the last page first.'],['Winnie',4,'cap','Collects very ordinary rocks.'],['Hank',1,'daisy','Cries at commercials.'],['Pearl',2,'glasses','Knows everyone in town by their dog.'],
 ['Biscuit',3,'bow','Always has a snack. Never shares the good one.'],['Marlow',0,'party','Arrives early, leaves earlier.'],['June',4,'glasses','Is still on chapter one.'],['Fitz',2,'cap','Hums while he thinks. He thinks a lot.'],
 ['Opal',1,'bow','Waves at trains.'],['Rufus',3,'glasses','Lost his glasses. He is wearing them.'],['Tilly',2,'daisy','Picks one flower, then apologizes to the others.'],['Bruno',0,'cap','Gives very long hugs.'],
 ['Hazel',3,'daisy','Has a favorite puddle.'],['Moss',1,'party','Tells the same joke every year. It still works.'],['Birdie',4,'bow','Sings the wrong words with confidence.'],['Sunday',0,'daisy','Is not in a rush, and neither are you.'],
 ['Olive',0,'glasses','Reads the instructions. All of them.'],['Poppy',4,'party','Claps when the plane lands.'],['Walter',1,'cap','Has been about to leave for an hour.'],['Fern',2,'daisy','Names every houseplant.'],
 ['Dolly',3,'bow','Overpacks for one night.'],['Ziggy',2,'party','Knows one dance and does it at weddings.'],['Ruth',1,'glasses','Finishes the crossword in pen.'],['Teddy',3,'cap','Falls asleep during the good part.'],
 ['Plum',4,'daisy','Presses flowers in very serious books.'],['Ike',0,'cap','Will tell you about the weather.'],['Lottie',2,'bow','Writes thank you notes for thank you notes.'],['Bear',1,'daisy','Is not a bear. Has explained this.'],
 ['Nell',3,'glasses','Remembers what you wore last time.'],['Cosmo',1,'party','Makes a wish on every single star.'],['Ivy',0,'bow','Takes the stairs, slowly.'],['Barnaby',4,'cap','Asks for the recipe. Never makes it.'],
 ['Mina',2,'cap','Has a blanket for every room.'],['Toast',3,'daisy','Is always a little bit warm.'],['Estelle',4,'glasses','Tips very well.'],['Moon',0,'party','Stays up late to say goodnight to everyone.']];
const WEAR=window.FE_WEAR;
const portrait=([name,c,w])=>`<svg viewBox="30 -26 400 326" style="color:${COLORS[c]}" role="img" aria-label="${name}"><use href="#mark" x="30" y="36" width="400" height="264"/>${WEAR[w]}</svg>`;
// copycat elephants with hearts or stripes where the freckles would be
{const svg=$('mark').ownerSVGElement,mask=$('mp').innerHTML,add=(id,shapes)=>svg.insertAdjacentHTML('beforeend',`<defs><mask id="m-${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="460" height="320">${mask}${shapes}</mask></defs><symbol id="${id}" viewBox="30 36 400 264">${$('mark').innerHTML.replace('url(#m)',`url(#m-${id})`)}</symbol>`);
add('hearts',[[100,140],[146,108],[160,158],[196,112]].map(([x,y])=>`<path transform="translate(${x} ${y}) scale(1.7)" d="M0 9C-20-5-8-16 0-6 8-16 20-5 0 9Z"/>`).join(''));
add('stripes','<g stroke="#000" stroke-width="7" stroke-linecap="round">'+[92,116,140,164].map(x=>`<path d="M${x+10} 96 ${x} 156"/>`).join('')+'</g>')}
const d=new Date(),today=Math.max(1,Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(2026,11,20))/864e5)+1),guest=HERD[(today-1)%HERD.length];
let saved={};try{saved=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
let rnd,round,t0,extra,misses,practice=false,lock=true,lucky,blink;
const grid=$('dGrid'),field=grid.parentElement;
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const clock=ms=>{const s=Math.floor(ms/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const now=()=>lock?extra:performance.now()-t0+extra; // the clock only runs while a herd is on the screen
const wrong=n=>n?`${n} wrong guess${n>1?'es':''}`:'No wrong guesses';
$('dNum').textContent='No. '+today;
setInterval(()=>{if(!lock)$('dTime').textContent=clock(now())},200);
function album(){const got=saved.herd||[];$('dCount').textContent=got.length===HERD.length?`You've met all ${HERD.length}. That's the whole herd.`:got.length?`You've met ${got.length} of ${HERD.length}. Finish the daily puzzle to meet another.`:`Finish the daily puzzle to meet your first one. There are ${HERD.length}.`;
  $('dHerd').innerHTML=HERD.map((h,i)=>got.includes(i)?`<li>${portrait(h)}<b>${h[0]}</b><span>${h[3]}</span></li>`:`<li class="no"><svg viewBox="30 -26 400 326" aria-hidden="true"><use href="#plain" x="30" y="36" width="400" height="264"/></svg><b>Not met yet</b></li>`).join('')}
function card(){lock=true;clearInterval(blink);const [,,,name,how]=ROUNDS[round];grid.hidden=true;field.classList.remove('dark');$('dCard').hidden=false;$('dCardT').textContent=name;$('dCardP').textContent=how;$('dSay').textContent='';$('dRound').textContent=`Round ${round+1} of ${ROUNDS.length}`;setTimeout(draw,1700)}
function draw(){
  const [n,wide,narrow,,how]=ROUNDS[round];lucky=Math.floor(rnd()*n);
  $('dCard').hidden=true;grid.hidden=false;grid.className='r'+(round+1);grid.style.setProperty('--w',wide);grid.style.setProperty('--n',narrow);
  grid.innerHTML=Array.from({length:n},(_,i)=>{
    const c=round?COLORS[Math.floor(rnd()*COLORS.length)]:COLORS[0],f=round&&rnd()<.5,k=rnd();
    const kind=i===lucky?'mark':round===3&&k<.6?(k<.3?'hearts':'stripes'):'plain';
    return `<button type="button" class="e" style="color:${c}" aria-label="Elephant ${i+1}"><svg class="mk" viewBox="0 0 400 264" aria-hidden="true"${f?' style="scale:-1 1"':''}><use href="#${kind}"/></svg></button>`}).join('');
  const across=getComputedStyle(grid).gridTemplateColumns.split(' ').length;[...grid.children].forEach((b,i)=>b.style.setProperty('--d',Math.floor(i/across)%2?-1:1));
  if(round===2){field.classList.add('dark');light(field.clientWidth/2,field.clientHeight/2)}
  if(round===4){const u=grid.children[lucky].querySelector('use');let on=true;blink=setInterval(()=>{on=!on;u.setAttribute('href',on?'#mark':'#plain')},1300)}
  $('dSay').textContent=how;grid.focus({preventScroll:true});
  lock=false;t0=performance.now()}
function light(x,y){field.style.setProperty('--x',x+'px');field.style.setProperty('--y',y+'px')}
for(const t of ['pointermove','pointerdown'])field.addEventListener(t,e=>{if(round!==2)return;const r=field.getBoundingClientRect();light(e.clientX-r.left,e.clientY-r.top)});
addEventListener('keyup',e=>{if(round===2&&e.key==='Tab'&&grid.contains(document.activeElement)){const r=field.getBoundingClientRect(),q=document.activeElement.getBoundingClientRect();light(q.x+q.width/2-r.x,q.y+q.height/2-r.y)}});
function start(p){practice=p;rnd=rng(p?Math.floor(Math.random()*1e9):today*7919);round=0;extra=0;misses=[0,0,0,0,0];$('dOver').hidden=true;$('dTime').textContent='0:00';card();
  const g=document.querySelector('.daily .game');if(g.getBoundingClientRect().top+560>innerHeight)g.scrollIntoView({block:'start'})}
grid.addEventListener('click',ev=>{const b=ev.target.closest('.e');if(!b||lock)return;
  if([...grid.children].indexOf(b)!==lucky){misses[round]++;extra+=PEN;b.classList.remove('no');void b.offsetWidth;b.classList.add('no');$('dSay').textContent='Not that one. Three seconds added.';return}
  extra=now();lock=true;clearInterval(blink);b.querySelector('use').setAttribute('href','#mark');field.classList.remove('dark');b.classList.add('yes');$('dSay').textContent='Found!';$('dTime').textContent=clock(extra);
  setTimeout(()=>{if(++round<ROUNDS.length)card();else finish(extra)},750)});
function finish(ms){
  if(!practice){const herd=saved.herd||[],i=HERD.indexOf(guest);
    saved={n:today,ms:Math.round(ms),misses,streak:saved.n===today-1?saved.streak+1:1,herd:herd.includes(i)?herd:[...herd,i]};try{localStorage.setItem(KEY,JSON.stringify(saved))}catch(e){}album()}
  result(practice?{ms,misses}:saved);$('dTitle').focus({preventScroll:true})}
function result(r){const m=r.misses.reduce((a,b)=>a+b,0);
  grid.hidden=true;$('dOver').hidden=false;$('dTitle').textContent=clock(r.ms);
  $('dPic').innerHTML=portrait(guest);
  $('dMeet').textContent=practice?'':`You found ${guest[0]}. ${guest[3]}`;
  $('dMsg').textContent=practice?`Practice game. ${wrong(m)}. Practice doesn't change today's time.`:`${wrong(m)}.${r.streak>1?` That's ${r.streak} days in a row.`:''} Someone new is hiding tomorrow.`;
  $('dStart').hidden=true;$('dDone').hidden=false;$('dShare').hidden=practice;$('dShare').textContent='Share my time';$('dRound').textContent=practice?'Practice':'Done for today';$('dTime').textContent=clock(r.ms);$('dSay').textContent=''}
$('dStart').addEventListener('click',()=>start(false));
$('dAgain').addEventListener('click',()=>start(true));
$('dShare').addEventListener('click',async()=>{const t=`Find the Freckled One, No. ${today}\nI found ${guest[0]} in ${clock(saved.ms)}\n${saved.misses.map(m=>m?'🟤':'🐘').join('')}`,u='https://thefreckledelephant.com/play/find-the-freckled-one/';
  try{if(navigator.share&&matchMedia('(hover:none)').matches)await navigator.share({text:t,url:u});else{await navigator.clipboard.writeText(t+'\n'+u);$('dShare').textContent='Copied. Paste it to a friend'}}
  catch(e){if(e.name!=='AbortError')$('dShare').textContent="Couldn't copy. Take a screenshot"}});
album();if(saved.n===today)result(saved);
})();
