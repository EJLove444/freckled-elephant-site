// Find the freckled one
{
const line=document.getElementById('herd'),msg=document.getElementById('herdmsg'),es=[...line.children];
const shown=es.filter(e=>getComputedStyle(e).display!=='none');
// the freckled elephant looks like the rest until it is found, with one small clue: its freckles show at real size
const lucky=shown[Math.floor(Math.random()*shown.length)];
lucky.querySelector('use').setAttribute('href','#mark');
es.forEach((e,i)=>e.style.animationDelay=(shown.length-i)*.07+'s');
// they walk in when the line comes into view
new IntersectionObserver(([v],o)=>{if(!v.isIntersecting)return;o.disconnect();line.classList.add('in');setTimeout(()=>{line.classList.remove('in');es.forEach(e=>e.style.animationDelay='')},2000)}).observe(line);
let tries=0,done=false;
const miss=['Nope, just an elephant.','Lovely, but no freckles.','Look for the spots on its back.'];
line.addEventListener('click',ev=>{const b=ev.target.closest('.e');if(!b||done)return;
  if(b===lucky){done=true;b.classList.add('yes');msg.innerHTML='You found it. Most people walk right past. <a href="/play/find-the-freckled-one/">Try the daily puzzle</a>, or <a href="/product/the-herd-boxy-tee/">get it on a tee.</a>'}
  else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');msg.textContent=miss[Math.min(tries++,2)]}});
}
