// Frankie gains her freckles as you read. Without this file the page shows all seventeen.
(()=>{const f=[...document.querySelectorAll('.fk')],num=document.getElementById('kNum'),parts=[...document.querySelectorAll('.ftext [data-to]')],top=document.querySelector('.top');let was=-1;
const bar=()=>document.documentElement.style.setProperty('--bar',(getComputedStyle(top).position==='sticky'?top.offsetHeight:0)+'px');
function look(){const line=innerHeight*(innerWidth<=800?.8:.62);let i=0;parts.forEach((p,k)=>{if(p.getBoundingClientRect().top+p.offsetHeight/3<line)i=k});if(i===was)return;was=i;
  const to=+parts[i].dataset.to,from=i?+parts[i-1].dataset.to:0;f.forEach(e=>{const n=+e.dataset.n;e.classList.toggle('off',n>to);e.classList.toggle('new',n>from&&n<=to&&i>0)});num.textContent=to+' freckles'}
addEventListener('scroll',look,{passive:true});addEventListener('resize',()=>{bar();was=-1;look()});bar();look()})();
