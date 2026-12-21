// Name a freckle. What people write stays in their own browser. A freckle sent to a friend is only a number
// after the # in the link, picked from GIFTS, so nobody can put their own words on our page.
(()=>{
const $=i=>document.getElementById(i),KEY='fe-freckles',MAX=17,INK='#3A2B23',PAPER='#C9DCEA',SKIN='#5B4694';
const BODY=document.querySelector('#mark path[fill]').getAttribute('d'),EAR='M243 86C216 104 212 158 238 178C262 194 296 168 296 116',TAIL='M62 138C44 150 40 170 44 192';
const pt=(r,a)=>(r*Math.cos(a)).toFixed(2)+' '+(r*Math.sin(a)).toFixed(2);
const KIND={brave:`<path fill="#EDB732" d="${Array.from({length:10},(_,i)=>(i?'L':'M')+pt(i%2?.6:1.3,Math.PI*i/5-Math.PI/2)).join('')}Z"/>`,kept:'<circle r="1" fill="#F9DCE6"/>',
 loved:'<path fill="#F2A7C3" d="M0 1.15C-2.4-.6-.95-2 0-.7 .95-2 2.4-.6 0 1.15Z"/>',start:'<path fill="#C9DCEA" d="M.35-1.15A1.15 1.15 0 1 0 1.1.55 1 1 0 0 1 .35-1.15Z"/>',
 laugh:'<g fill="#fff">'+[0,1,2,3,4].map(i=>`<circle r=".55" cx="${(.72*Math.cos(i*1.2566)).toFixed(2)}" cy="${(.72*Math.sin(i*1.2566)).toFixed(2)}"/>`).join('')+'</g><circle r=".42" fill="#EDB732"/>'};
const SAY={brave:['Brave counts even when your knees shook.','You did that scared. That is the whole trick.'],kept:['Still here. That is a freckle if anything is.','One more step, and then one more. It adds up.'],loved:['Caring that much is a strong thing to do.','Somebody was lucky you were around.'],start:['New page. Nice handwriting so far.','Starting over still counts as starting.'],laugh:['The best stories start with something going wrong.','Laughing about it is a superpower.']};
const WIN={1:'Your first freckle.',3:'Three freckles. It is starting to look like you.',5:'Five freckles. Look at everything you have gotten through.',10:'Ten freckles. Take a second and read them all.',17:'Seventeen, the same as Frankie. You have come a long way.'};
const IDEAS=[['Moved to a new town','start'],['Asked for help','brave'],['Tried out anyway','brave'],['Said sorry first','loved'],['Missed somebody','loved'],['Failed the test, took it again','kept'],['Ate lunch with someone new','brave'],['Tripped in front of everyone','laugh'],['Got through a hard year','kept'],['Quit something that wasn\'t for me','start'],['Sang the wrong words, loudly','laugh'],['Told the truth','brave'],['Let a friend go','start'],['Finished the thing I started','kept'],['Sat with a friend who was sad','loved']];
// only ever add to the end: links people already sent use these numbers
const GIFTS=['sitting with me','making me laugh when I needed it','telling me the truth, kindly','showing up','trying again','being brave when it was hard','listening','remembering','saying sorry','standing up for somebody','saying hi first','being exactly how you are'];
const pic=k=>`<svg viewBox="-2.2 -2.2 4.4 4.4" aria-hidden="true">${KIND[k]}</svg>`;
let f=[];try{const o=JSON.parse(localStorage.getItem(KEY));if(Array.isArray(o))f=o.filter(a=>a&&typeof a.t==='string'&&KIND[a.k]&&isFinite(a.x)&&isFinite(a.y)).slice(0,MAX)}catch(e){}
const draw=()=>`<path d="${TAIL}" fill="none" stroke="${SKIN}" stroke-width="8" stroke-linecap="round"/><path class="body" d="${BODY}" fill="${SKIN}"/><path class="ear" d="${EAR}" fill="none" stroke="${PAPER}" stroke-width="8" stroke-linecap="round"/><circle cx="326" cy="116" r="6" fill="${PAPER}"/>`
 +f.map(a=>`<g transform="translate(${a.x} ${a.y}) scale(10)"><g class="fr">${KIND[a.k]}</g></g>`).join('');
function show(pop){$('fArt').innerHTML=draw();$('fCount').textContent=f.length?`${f.length} freckle${f.length>1?'s':''}`:'No freckles yet.';$('fMine').hidden=!f.length;
  $('fList').replaceChildren(...f.map((a,i)=>{const l=document.createElement('li'),s=document.createElement('span'),b=document.createElement('button');l.innerHTML=pic(a.k);s.textContent=a.t;
    if(a.g){const m=document.createElement('small');m.textContent='Given to me';s.append(m)}b.className='plainb';b.type='button';b.textContent='Take off';b.setAttribute('aria-label','Take off '+a.t);
    b.onclick=()=>{f.splice(i,1);show();$('fSay').textContent='Taken off.';if(!a.g){$('fText').value=a.t;kind(a.k);$('fSay').textContent='Taken off. The words are back in the box if you want to change them.'}($('fList').querySelectorAll('button')[Math.min(i,f.length-1)]||$('fText')).focus({preventScroll:true})};l.append(s,b);return l}));
  if(pop&&!matchMedia('(prefers-reduced-motion:reduce)').matches)[...$('fArt').querySelectorAll('.fr')].pop().animate([{transform:'scale(0)'},{transform:'scale(2.6)',offset:.45},{transform:'scale(1)'}],{duration:800,easing:'ease-out'});
  try{localStorage.setItem(KEY,JSON.stringify(f))}catch(e){}}
function place(){const B=$('fArt').querySelector('.body'),E=$('fArt').querySelector('.ear');E.setAttribute('stroke-width',34);let best;
  for(let gap=44;gap>=0&&!best;gap-=6)for(let i=0;i<250&&!best;i++){const x=70+Math.random()*340,y=58+Math.random()*215;
    if([[0,0],[17,0],[-17,0],[0,17],[0,-17]].every(d=>B.isPointInFill(new DOMPoint(x+d[0],y+d[1])))&&!E.isPointInStroke(new DOMPoint(x,y))&&Math.hypot(x-326,y-116)>34&&f.every(a=>Math.hypot(a.x-x,a.y-y)>=gap))best={x:Math.round(x),y:Math.round(y)}}
  return best}
function add(t,k,g){if(f.length>=MAX){$('fSay').textContent='Seventeen is a full elephant. Save your picture, or take one off to add another.';return false}
  f.push({t,k,...(g?{g:1}:{}),...place()});show(true);$('fSay').textContent=[WIN[f.length],g?'It looks good on you.':SAY[k][Math.floor(Math.random()*2)]].filter(Boolean).join(' ');return true}
const kind=k=>{document.querySelector(`[name=e-kind][value=${k}]`).checked=true};kind('brave');
let idea=Math.floor(Math.random()*IDEAS.length);$('fIdea').onclick=()=>{idea=(idea+1)%IDEAS.length;$('fText').value=IDEAS[idea][0];kind(IDEAS[idea][1])};
$('fForm').onsubmit=e=>{e.preventDefault();const t=$('fText').value.trim();if(!t){$('fSay').textContent='Write what it is for first. A few words is plenty.';$('fText').focus();return}
  if(add(t,document.querySelector('[name=e-kind]:checked').value)){$('fText').value='';$('fText').blur();$('fArt').scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}};
async function picture(){const words=$('fWords').checked,row=24,W=460,H=words?404+f.length*row+34:420,k=1600/W,c=document.createElement('canvas');c.width=1600;c.height=Math.round(H*k);const g=c.getContext('2d'),i=new Image();
  i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="1600" height="${c.height}"><rect width="${W}" height="${H}" fill="${PAPER}"/><g transform="translate(0 -14)">${draw()}</g>${words?f.map((a,n)=>`<g transform="translate(48 ${386+n*row}) "><circle r="10" fill="${SKIN}"/><g transform="scale(5.6)">${KIND[a.k]}</g></g>`).join(''):''}</svg>`);
  await i.decode();g.drawImage(i,0,0);g.fillStyle=INK;g.textAlign='center';try{g.fontStretch='expanded'}catch(e){}g.font=`800 ${30*k}px Anybody,sans-serif`;g.fillText('my freckles',W/2*k,346*k);try{g.fontStretch='normal'}catch(e){}
  g.textAlign='left';if(words)f.forEach((a,n)=>{let z=15;do g.font=`500 ${z*k}px "Instrument Sans",sans-serif`;while(g.measureText(a.t).width>370*k&&--z>8);g.fillText(a.t,68*k,(391+n*row)*k)});
  g.textAlign='center';g.font=`600 ${11*k}px "Instrument Sans",sans-serif`;g.fillText('thefreckledelephant.com',W/2*k,(H-16)*k);return new Promise((r,j)=>c.toBlob(b=>b?r(b):j(Error('no picture')),'image/png'))}
const phone=()=>matchMedia('(hover:none)').matches;
$('fSave').onclick=async()=>{const say=$('fSaid');try{const b=await picture(),p=new File([b],'my-freckles.png',{type:'image/png'});if(phone()&&navigator.canShare?.({files:[p]})){await navigator.share({files:[p]});say.textContent='';return}
    const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=p.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),20000);say.textContent='Saved. Look in your downloads.'}catch(e){if(e.name!=='AbortError')say.textContent="That didn't save. Take a screenshot instead."}};
$('fGifts').insertAdjacentHTML('beforeend',GIFTS.map((t,i)=>`<label><input type="radio" name="e-gift" value="${i}"${i?'':' checked'}><span>${t}</span></label>`).join(''));
$('fSend').onclick=async()=>{const i=+document.querySelector('[name=e-gift]:checked').value,url=location.origin+location.pathname+'#gift-'+(i+1),text=`I'm giving you a freckle. It's for ${GIFTS[i]}.`,say=$('fSent');
  try{if(phone()&&navigator.share){await navigator.share({text,url});say.textContent='';return}await navigator.clipboard.writeText(text+' '+url);say.textContent='Copied. Paste it in a message to them.'}catch(e){if(e.name!=='AbortError')say.textContent='Copy this and send it: '+text+' '+url}};
let gift=-1;function got(){const m=location.hash.match(/^#gift-(\d{1,2})$/);gift=m&&GIFTS[m[1]-1]?m[1]-1:-1;$('fGot').hidden=gift<0;if(gift<0)return;$('fGotPic').innerHTML=pic('loved');$('fGotFor').textContent=`It's for ${GIFTS[gift]}.`;$('fGot').scrollIntoView({block:'center'})}
const done=()=>{history.replaceState(null,'',location.pathname);$('fGot').hidden=true;gift=-1};
$('fKeep').onclick=()=>{if(gift<0)return;const t=GIFTS[gift];const ok=add('For '+t,'loved',true);if(ok)done();$('fArt').scrollIntoView({block:'center'})};$('fNo').onclick=done;
addEventListener('hashchange',got);show();got();
})();
