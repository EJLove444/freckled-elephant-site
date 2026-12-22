{
const gal=document.getElementById('gal');
function show(c){const on=[...gal.children].filter(li=>!(li.hidden=li.dataset.c!==c));
  [...gal.children].forEach(li=>li.classList.remove('first','only'));
  if(on.length===1)on[0].classList.add('only');else if(on.length%2)on[0].classList.add('first');
  gal.scrollLeft=0}
document.getElementById('colors').addEventListener('change',e=>show(e.target.value));
show(document.querySelector('#colors input:checked').value);
// tap a photo to see it full size; without this script the link simply opens the photo
if(window.HTMLDialogElement){const d=document.createElement('dialog');d.className='zoom';d.setAttribute('aria-label','Photo, full size');
  d.innerHTML='<button class="btn" type="button">Close</button>';document.body.append(d);let im;
  gal.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();
    im=new Image();im.src=a.href;im.alt=a.firstChild.alt;d.append(im);d.showModal();document.documentElement.style.overflow='hidden';
    const mid=()=>d.scrollTo((d.scrollWidth-d.clientWidth)/2,(d.scrollHeight-d.clientHeight)/2);mid();im.onload=mid});
  d.addEventListener('click',()=>d.close());d.addEventListener('close',()=>{document.documentElement.style.overflow='';im.remove()})}
}
// On a phone, keep the buy button in reach once the big one has scrolled away
{const bar=document.getElementById('buybar'),see=new IntersectionObserver(([e])=>{bar.hidden=e.isIntersecting},{rootMargin:'0px 0px 99999px 0px'});see.observe(document.getElementById('buy'))}
// Send the page to somebody: the phone's own share sheet, or copy the link on a computer
{const b=document.getElementById('send');b.hidden=false;b.addEventListener('click',async()=>{const u=document.querySelector('link[rel=canonical]').href,t=document.querySelector('h1').textContent;
  try{if(navigator.share&&matchMedia('(hover:none)').matches)await navigator.share({title:t,url:u});else{await navigator.clipboard.writeText(u);b.textContent='Link copied'}}
  catch(e){if(e.name!=='AbortError')b.textContent="Couldn't copy the link"}})}
