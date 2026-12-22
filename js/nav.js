// The menu. On a phone the button opens it; on a computer a click elsewhere, Escape or opening another list closes a list.
{
const b=document.getElementById('mbtn'),n=document.getElementById('mnav'),ds=[...n.querySelectorAll('details')];
const set=on=>{n.classList.toggle('on',on);b.setAttribute('aria-expanded',on);b.setAttribute('aria-label',on?'Close menu':'Menu');b.querySelector('path').setAttribute('d',on?'M6 6l12 12M18 6 6 18':'M4 7h16M4 12h16M4 17h16')};
b.addEventListener('click',()=>set(!n.classList.contains('on')));
ds.forEach(d=>d.addEventListener('toggle',()=>{if(d.open)ds.forEach(o=>{if(o!==d)o.open=false})}));
addEventListener('click',e=>{if(!e.target.closest('.top nav'))ds.forEach(d=>d.open=false)});
addEventListener('keydown',e=>{if(e.key!=='Escape')return;const d=ds.find(d=>d.open);if(d){d.open=false;d.firstChild.focus()}else if(n.classList.contains('on')){set(false);b.focus()}});
// the launch week note on product pages
const deal=document.getElementById('deal'),t=Date.now();if(deal)deal.hidden=t<Date.UTC(2026,11,18)||t>=Date.UTC(2026,11,26);
}
