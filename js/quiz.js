// What kind of elephant are you? Used on the home page and on its own page. The outfits come from build.py.
{
const box=document.getElementById('quiz'),own=location.pathname.startsWith('/play/');
const qs=[['Your ideal Saturday?',['Asleep until noon','Coffee with one good friend','Something outside','Wherever everyone else is']],
 ['Your group chat knows you as',['The one who replies three days later','The one who remembers birthdays','The one with the directions','The one sending voice notes']],
 ['Pick a seat',['The couch, all of it','By the window','The front seat','The middle, obviously']],
 ['You have ten free minutes. You',['Close your eyes, just for a second','Read the same page twice, happily','Take the long way round','Call somebody']],
 ['Snack?',['Something I can eat lying down','Tea and one very good biscuit','Whatever I packed in my pocket','Bring the whole bag']]];
const res=[['the snoozer','You have never once been in a hurry, and it suits you. People feel calmer when you sit down next to them.','none'],
 ['the quiet one','You notice everything and mention about half of it. The half you do mention is usually right.','glasses'],
 ['the wanderer','You said five minutes. That was two hours and a nice walk ago. You always come back with a story.','cap'],
 ['the loud one','Your trunk arrives before you do. Please never change.','crown']];
const slug=n=>n.replace(/ /g,'-');
let step=0,score=[0,0,0,0],sent=own?res.findIndex(r=>'#'+slug(r[0])===location.hash):-1;
function draw(focus){
  if(step<qs.length&&sent<0){const [q,a]=qs[step];
    box.innerHTML=`<p>Question ${step+1} of ${qs.length}</p><h3 tabindex="-1">${q}</h3><div class="opts">${a.map((x,i)=>`<button type="button" data-i="${i}">${x}</button>`).join('')}</div>`}
  else{const r=res[sent<0?score.indexOf(Math.max(...score)):sent],mine=sent<0;
    box.innerHTML=`<div class="qres"><svg class="qpic" viewBox="20 -20 420 320" aria-hidden="true"><use href="#mark" x="30" y="36" width="400" height="264"/>${window.FE_WEAR?.[r[2]]||''}</svg>
<div><p>${mine?'You are':'Your friend is'}</p><h3 class="disp" tabindex="-1">${r[0]}</h3><p>${mine?r[1]:r[1]+' Now find out which one you are.'}</p>
<div class="links">${mine?'<button type="button" class="btn" data-share>Share my elephant</button>':''}<button type="button" class="${mine?'plainb':'btn'}" data-again>${mine?'Start again':'Take the quiz'}</button></div><p data-said role="status"></p></div>
<div class="qwear"><p>${mine?'Dress the part':'What they\'d wear'}</p></div></div>`;
    box.querySelector('.qwear').append(document.getElementById('q-'+slug(r[0])).content.cloneNode(true))}
  if(focus)box.querySelector('h3').focus({preventScroll:!0})}
async function share(){const r=res[score.indexOf(Math.max(...score))],text=`I'm ${r[0]}. What kind of elephant are you?`,url=location.origin+'/play/which-elephant/#'+slug(r[0]),said=box.querySelector('[data-said]');
  try{if(navigator.share)await navigator.share({text,url});else{await navigator.clipboard.writeText(text+' '+url);said.textContent='Copied. Paste it to a friend.'}}
  catch(e){if(e.name!=='AbortError')said.textContent='That didn\'t work. You can send this link instead: '+url}}
box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if('share'in b.dataset)return share();
  if('again'in b.dataset){step=0;score=[0,0,0,0];if(sent>=0){sent=-1;history.replaceState(null,'',location.pathname)}}else{score[+b.dataset.i]++;step++}draw(true)});
draw();
}
