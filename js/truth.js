// Elephants, true or false: every right answer puts a freckle on the elephant. Ten earn the crown.
(()=>{
const $=i=>document.getElementById(i),box=$('tf'),rows=[...box.children],N=rows.length;
const AT=[[104,128],[142,104],[168,142],[118,170],[196,112],[158,184],[84,162],[204,168],[130,140],[180,92]];
let right=0,done=0;
const draw=()=>{const win=right===N;$('tPic').innerHTML=`<svg viewBox="30 ${win?-50:20} 400 ${win?350:280}" role="img" aria-label="An elephant with ${right} freckle${right===1?'':'s'}${win?' and a crown':''}"><use href="#plain" x="30" y="36" width="400" height="264"/><g fill="#F3A9C4">${AT.slice(0,right).map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${7+i%3*2}"/>`).join('')}</g>${win?window.FE_WEAR.crown:''}</svg>`;
  $('tCount').textContent=done<N?`${right} freckle${right===1?'':'s'}, ${N-done} to go`:`${right} out of ${N}`};
const end=()=>{const [t,m]=right===N?['full freckles','Ten out of ten, and the crown. You may be an elephant.']:right>=7?['very freckled','You know your elephants. A few more and the crown is yours.']:right>=4?['nicely spotted','Good start. Now you know the rest, so go again.']:['fresh out of the river','Everybody starts with no freckles. Go again, you know the answers now.'];
  $('tTitle').textContent=t;$('tMsg').textContent=m;$('tEnd').hidden=false;$('tShare').textContent='Share my score'};
const reset=()=>{right=done=0;rows.forEach(r=>{r.classList.remove('done','yes');r.querySelector('.tb').hidden=false;r.querySelector('.ans').hidden=true;r.querySelector('.mine').textContent=''});$('tEnd').hidden=true;draw()};
box.addEventListener('click',e=>{const b=e.target.closest('.tb button');if(!b)return;
  const r=b.closest('li'),ok=b.value===r.dataset.a,a=r.querySelector('.ans');done++;right+=ok;
  r.classList.add('done');r.classList.toggle('yes',ok);r.querySelector('.tb').hidden=true;a.hidden=false;
  r.querySelector('.mine').textContent=ok?"You got it. That's a freckle.":'Not this time.';draw();if(done===N)end();a.focus({preventScroll:true})});
$('tAgain').addEventListener('click',()=>{reset();box.scrollIntoView();rows[0].querySelector('button').focus({preventScroll:true})});
$('tShare').addEventListener('click',async()=>{const t=`Elephants, true or false: I got ${right} out of ${N}${right===N?' and the crown':''}. Your turn.`,u='https://thefreckledelephant.com/elephants/';
  try{if(navigator.share&&matchMedia('(hover:none)').matches)await navigator.share({text:t,url:u});else{await navigator.clipboard.writeText(t+'\n'+u);$('tShare').textContent='Copied. Paste it to a friend'}}
  catch(e){if(e.name!=='AbortError')$('tShare').textContent="Couldn't copy. Take a screenshot"}});
reset();
})();
