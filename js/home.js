// Find the freckled one
{
const line=document.getElementById('herd'),msg=document.getElementById('herdmsg'),es=[...line.children];
const shown=es.filter(e=>getComputedStyle(e).display!=='none');
// the freckled elephant looks like the rest until it is found, with one small clue: its freckles show at real size
const lucky=shown[Math.floor(Math.random()*shown.length)];
lucky.querySelector('use').setAttribute('href','#mark');
es.forEach((e,i)=>e.style.animationDelay=(shown.length-i)*.07+'s');
line.classList.add('in');setTimeout(()=>{line.classList.remove('in');es.forEach(e=>e.style.animationDelay='')},2000);
let tries=0,done=false;
const miss=['Nope, just an elephant.','Lovely, but no freckles.','Look for the spots on its back.'];
line.addEventListener('click',ev=>{const b=ev.target.closest('.e');if(!b||done)return;
  if(b===lucky){done=true;b.classList.add('yes');msg.innerHTML='You found it. Most people walk right past. <a href="/play/find-the-freckled-one/">Try the daily puzzle</a>, or <a href="/product/the-herd-boxy-tee/">get it on a tee.</a>'}
  else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');msg.textContent=miss[Math.min(tries++,2)]}});
}
// Outfit quiz
{
const box=document.getElementById('quiz');
const qs=[['Your ideal Saturday?',['Asleep until noon','Coffee with one good friend','Something outside','Wherever everyone else is']],
 ['Your group chat knows you as','The one who replies three days later|The one who remembers birthdays|The one with the directions|The one sending voice notes'.split('|')],
 ['Pick a seat',['The couch, all of it','By the window','The front seat','The middle, obviously']]];
const res=[['the snoozer','You have never once been in a hurry, and it suits you.',['taking-it-slow-crewneck','the slow crewneck'],['slow-days-sweat-shorts','the sweat shorts']],
 ['the quiet one','You notice everything and mention about half of it.',['little-elephant-zip-hoodie','the zip hoodie'],['the-herd-boxy-tee','the herd tee']],
 ['the wanderer','You said five minutes. That was two hours and a nice walk ago.',['down-the-sleeve-long-sleeve','the long sleeve'],['washed-cap','the washed cap']],
 ['the loud one','Your trunk arrives before you do. Please never change.',['wordmark-cropped-tee','the cropped tee'],['all-freckles-tee','the all freckles tee']]];
let step=0,score=[0,0,0,0];
function draw(focus){
  if(step<qs.length){const [q,a]=qs[step];
    box.innerHTML=`<p>Question ${step+1} of ${qs.length}</p><h3 tabindex="-1">${q}</h3><div class="opts">${a.map((x,i)=>`<button type="button" data-i="${i}">${x}</button>`).join('')}</div>`}
  else{const r=res[score.indexOf(Math.max(...score))];
    box.innerHTML=`<h3 class="disp" tabindex="-1">${r[0]}</h3><p>${r[1]} Try ${r[2][1]} with ${r[3][1]}.</p><div class="links">${[r[2],r[3]].map(x=>`<a class="btn" href="/product/${x[0]}/">See ${x[1]}</a>`).join('')}<button type="button" class="plainb" data-again>Start again</button></div>`}
  if(focus)box.querySelector('h3').focus({preventScroll:true})}
box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if('again'in b.dataset){step=0;score=[0,0,0,0]}else{score[+b.dataset.i]++;step++}draw(true)});
draw();
}
