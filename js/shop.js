// Search, filters and sorting on the shop page. The choices are kept in the address, so a search can be shared or bookmarked.
{
const form=document.getElementById('find'),found=document.getElementById('found'),grid=document.querySelector('.shop .grid'),tiles=[...grid.children],f=form.elements;
const none=document.createElement('p');none.className='lead none';none.hidden=true;none.innerHTML='No elephants here. <button type="button" class="plainb">Show everything</button>';grid.after(none);
const order=new Map(tiles.map((t,i)=>[t,i])),cost=t=>+t.dataset.p;
const by={'':()=>0,new:(a,b)=>('new'in b.dataset)-('new'in a.dataset),low:(a,b)=>cost(a)-cost(b),high:(a,b)=>cost(b)-cost(a)};
const skip=new Set(['a','an','the','for','with','and','in','of','my']);
// each word typed has to start a word in the product, so "hood" finds hoodies; a plural also finds the single thing
const hit=(words,q)=>q.every(x=>words.some(w=>w.startsWith(x)||(x.length>3&&x.endsWith('s')&&w.startsWith(x.slice(0,-1)))));
function apply(save){
  const q=f.q.value.toLowerCase().replace(/t[- ]shirt/g,'tshirt').replace(/['’]/g,'').match(/[a-z0-9]+/g)?.filter(x=>!skip.has(x))||[];let n=0;
  for(const t of tiles){const d=t.dataset;if(!(t.hidden=!(hit(d.w.split(' '),q)&&(!f.type.value||d.t===f.type.value)&&(!f.color.value||d.c.split('|').includes(f.color.value))&&(!f.in.value||d.k.split(' ').includes(f.in.value))&&(!f.who.value||d.a.split(' ').includes(f.who.value))&&(!f.price.value||(([a,b])=>+d.p>=a&&+d.p<b)(f.price.value.split('-'))))))n++}
  tiles.slice().sort((a,b)=>by[f.sort.value](a,b)||order.get(a)-order.get(b)).forEach(t=>grid.append(t));
  const on=f.q.value.trim()||f.type.value||f.color.value||f.in.value||f.price.value||f.who.value;found.textContent=on?`${n} ${n===1?'piece':'pieces'}`:'';none.hidden=n>0;
  if(save){const u=new URLSearchParams([...new FormData(form)].filter(([,v])=>v.trim()));history.replaceState(null,'',location.pathname+(u.size?'?'+u:''))}}
const u=new URLSearchParams(location.search);
for(const k of ['q','type','color','in','price','who','sort']){const v=u.get(k);if(v&&(k==='q'||[...f[k].options].some(o=>o.value===v)))f[k].value=v}
form.hidden=false;form.addEventListener('input',()=>apply(true));form.addEventListener('submit',e=>{e.preventDefault();f.q.blur()});
none.querySelector('button').addEventListener('click',()=>{form.reset();apply(true);f.q.focus()});
const jump=()=>{if(location.hash==='#find'){form.scrollIntoView({block:'center'});f.q.focus({preventScroll:true})}};
addEventListener('hashchange',jump);apply();jump();if(document.readyState!=='complete')addEventListener('load',()=>setTimeout(()=>{if(document.activeElement===document.body)jump()},60)); // at once, then again if the browser's own jump took the cursor away
}
