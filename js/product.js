{
const gal=document.getElementById('gal');
function show(c){const on=[...gal.children].filter(li=>!(li.hidden=li.dataset.c!==c));
  [...gal.children].forEach(li=>li.classList.remove('first','only'));
  if(on.length===1)on[0].classList.add('only');else if(on.length%2)on[0].classList.add('first');
  gal.scrollLeft=0}
document.getElementById('colors').addEventListener('change',e=>show(e.target.value));
show(document.querySelector('#colors input:checked').value);
}
