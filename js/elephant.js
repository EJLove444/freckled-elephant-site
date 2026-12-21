// Make your own freckled elephant. Everything stays in the visitor's browser: nothing is uploaded.
(()=>{
const $=i=>document.getElementById(i),KEY='fe-elephant',MAX=90,INK='#3A2B23';
const BODY=document.querySelector('#mark path[fill]').getAttribute('d'),EAR='M243 86C216 104 212 158 238 178C262 194 296 168 296 116',TAIL='M62 138C44 150 40 170 44 192';
const SHAPE={dots:'<circle r="1"/>',hearts:'<path d="M0 1.1C-2.3-.6-.9-1.9 0-.7 .9-1.9 2.3-.6 0 1.1Z"/>',stars:'<path d="'+Array.from({length:10},(_,i)=>{const a=Math.PI*i/5-Math.PI/2,r=i%2?.62:1.45;return (i?'L':'M')+(r*Math.cos(a)).toFixed(2)+' '+(r*Math.sin(a)).toFixed(2)}).join('')+'Z"/>'};
const G='#EDB732',P='#B4587C',star=(x,y,r)=>`<g transform="translate(${x} ${y}) scale(${r})">${SHAPE.stars.replace('/>',` fill="${G}"/>`)}</g>`;
const flower=(x,y,c)=>`<path d="M${x} ${y}V${y+26}" stroke="#2F6B5E" stroke-width="3"/>`+[0,72,144,216,288].map(a=>`<circle cx="${(x+7*Math.cos(a*Math.PI/180)).toFixed(1)}" cy="${(y+7*Math.sin(a*Math.PI/180)).toFixed(1)}" r="5" fill="${c}"/>`).join('')+`<circle cx="${x}" cy="${y}" r="4" fill="${G}"/>`;
const balloon=(x,y,c,to)=>`<path d="M${x} ${y+30}Q${x-8} ${(y+to)/2} ${x} ${to}" fill="none" stroke="${INK}" stroke-width="2"/><ellipse cx="${x}" cy="${y}" rx="22" ry="27" fill="${c}"/><path d="M${x} ${y+26}l-6 9h12z" fill="${c}"/>`;
const SCENES={plain:'',
 meadow:`<path d="M-6 282Q110 262 230 278T466 270V376H-6Z" fill="#CFE3CF"/><circle cx="52" cy="-44" r="24" fill="${G}"/>`+flower(24,262,'#E58FB0')+flower(168,254,'#fff')+flower(204,260,'#E58FB0')+flower(440,250,'#fff'),
 night:`<path d="M-6 284Q230 266 466 284V376H-6Z" fill="#E4DCF2"/><path d="M72-66a30 30 0 1 0 22 48a26 26 0 0 1-22-48Z" fill="${G}"/>`+[[24,20,6],[132,-52,7],[180,8,5],[232,-62,6],[386,-58,7],[438,6,5],[120,30,4]].map(a=>star(...a)).join(''),
 beach:`<path d="M-6 236H466V300H-6Z" fill="#8FC1D9"/><path d="M-6 284Q120 270 230 282T466 276V376H-6Z" fill="#F3E2B8"/><circle cx="60" cy="-40" r="26" fill="${G}"/><path d="M160 288a18 18 0 0 1 36 0z" fill="${P}"/>`+star(26,300,8),
 party:`<path d="M-6-90H466V-78Q230-28-6-78Z" fill="#fff" opacity=".55"/>`+[[40,-66,P],[104,-54,G],[168,-47,'#6FA3C7'],[232,-45,P],[296,-47,G],[360,-54,'#6FA3C7'],[420,-66,P]].map(([x,y,c])=>`<path d="M${x-15} ${y}h30l-15 26z" fill="${c}"/>`).join('')+balloon(28,40,'#E58FB0',290)+`<path d="M-6 290H466V376H-6Z" fill="#fff" opacity=".6"/>`};
// extras: boots are cut to the shape of the feet
const EXTRA={glasses:()=>window.FE_WEAR.glasses,boots:()=>`<g clip-path="url(#eBody)"><path d="M50 250H122V300H50ZM212 250H284V300H212Z" fill="${G}"/><path d="M50 250H122V260H50ZM212 250H284V260H212Z" fill="${P}"/></g>`,balloon:()=>balloon(416,40,P,200)};
const LINES=['Naps like it is a sport.','Always finds the good snacks.','Remembers your birthday. And your shoe size.','Dances only when the kettle boils.','Will hold your hand on the scary part.','Has strong opinions about soup.','Laughs before finishing the joke.','Late, but brought cake.','Keeps one button from every coat.','Says hello to every dog, by name.','Is learning the trumpet. Sorry.','Thinks clouds are showing off.','Writes thank-you notes to the moon.','Once outstared a goose.','Wears pajamas to important meetings.','Never skips dessert or the credits.','Believes in second breakfast.','Has a secret handshake with a snail.','Gives directions using bakeries.','Splashes first, asks later.'];
const SKY=['The Lost Sock','The Teapot','The Sleepy Goose','The Left Shoe','The Big Umbrella','The Runaway Kite','The Second Sandwich','The Tall Giraffe','The Rowboat','The Good Biscuit','The Paper Crown','The Wobbly Ladder'];
const NAMES=['Pickle','Maple','Waffles','Nora','Teddy','Olive','Bean','Clover','Juniper','Moose','Peaches','Ziggy','Fern','Noodle','Poppy','Walter'];
const pick=a=>a[Math.floor(Math.random()*a.length)];
let me={color:'#5B4694',back:'#C9DCEA',shape:'dots',wear:'bow',scene:'meadow',glasses:false,boots:false,balloon:false,join:false,line:0,name:'',f:[]};
try{const o=JSON.parse(localStorage.getItem(KEY));if(o&&Array.isArray(o.f))me={...me,...o}}catch(e){}
const esc=t=>t.replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
const size=n=>Math.min(38,Math.round(560/Math.max(n.length,1)));
// the shortest set of lines that joins every freckle, like a drawing between stars
function joined(){const f=me.f,inn=[0],out=f.map((_,i)=>i).slice(1),L=[];while(out.length&&f.length){let b=[1/0];for(const i of inn)for(const j of out){const d=Math.hypot(f[i][0]-f[j][0],f[i][1]-f[j][1]);if(d<b[0])b=[d,i,j]}L.push([b[1],b[2]]);inn.push(b[2]);out.splice(out.indexOf(b[2]),1)}return L}
const about=()=>me.join&&me.f.length>2?'Freckle constellation: '+SKY[me.f.reduce((a,f)=>a+f[0]+f[1],0)%SKY.length]:LINES[me.line%LINES.length];
// line=true gives the black-and-white coloring page; words=false leaves the text for the canvas to draw
function draw(line,words=true){
  const paper=line?'#fff':me.back,look=line?`fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"`:`fill="${me.color}"`,cut=line?INK:paper;
  return (line?'':`<rect y="-90" width="460" height="460" fill="${paper}"/>`)
  +`<g${line?' class="ln"':''}>${SCENES[me.scene]||''}</g><g class="all"><path d="${TAIL}" fill="none" stroke="${line?INK:me.color}" stroke-width="${line?5:8}" stroke-linecap="round"/><path class="body" d="${BODY}" ${look}/>`
  +`<g clip-path="url(#eBody)" fill="${paper}"${line?` stroke="${INK}"`:''}>`+(me.join?`<g fill="none" stroke="${cut}" stroke-width="1.8">`+joined().map(([a,b])=>`<path class="jn" d="M${me.f[a][0]} ${me.f[a][1]}L${me.f[b][0]} ${me.f[b][1]}"/>`).join('')+'</g>':'')+me.f.map(([x,y,r])=>`<g transform="translate(${x} ${y}) scale(${r})"${line?` stroke-width="${(2.4/r).toFixed(2)}"`:''}>${SHAPE[me.shape]}</g>`).join('')+'</g>'
  +`<path d="${EAR}" fill="none" stroke="${cut}" stroke-width="${line?5:8}" stroke-linecap="round"/><circle cx="326" cy="116" r="6" fill="${cut}"/>`
  +`<g${line?' class="ln"':''}>${window.FE_WEAR[me.wear]||''}${Object.keys(EXTRA).filter(k=>me[k]).map(k=>EXTRA[k]()).join('')}</g></g>`
  +(words?`<text x="230" y="325" text-anchor="middle" font-family="Anybody,sans-serif" font-weight="800" style="font-stretch:125%" font-size="${size(me.name)}" fill="${INK}">${esc(me.name)}</text><text x="230" y="351" text-anchor="middle" font-family="Instrument Sans,sans-serif" font-weight="500" font-size="13" fill="${INK}">${about()}</text><text x="230" y="365" text-anchor="middle" font-family="Instrument Sans,sans-serif" font-weight="600" font-size="9" fill="${INK}">thefreckledelephant.com</text>`:'')}
const DEFS=`<defs><clipPath id="eBody"><path d="${BODY}"/></clipPath><style>.ln *{fill:#fff;stroke:${INK};stroke-width:4;stroke-linejoin:round}.ln [fill=none],.ln [fill=none] *{fill:none}</style></defs>`;
function show(move){$('eArt').innerHTML=DEFS+draw(false);$('eUndo').disabled=$('eClear').disabled=!me.f.length;
  if(move&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const a=$('eArt').querySelector('.all');a.style.transformOrigin='230px 292px';a.animate(move==='hop'?[{transform:'none'},{transform:'translateY(-34px) rotate(-3deg)'},{transform:'none'},{transform:'scale(1.04,.95)'},{transform:'none'}]:[{transform:'none'},{transform:'scale(1.02,.975)'},{transform:'none'}],{duration:move==='hop'?620:190,easing:'ease-out'})}
  $('eCount').textContent=me.f.length?`${me.f.length} freckle${me.f.length>1?'s':''}`:'No freckles yet. Tap the elephant to add some.';
  try{localStorage.setItem(KEY,JSON.stringify(me))}catch(e){}}
function add(x,y){if(me.f.length>=MAX){$('eCount').textContent="That's all the freckles that fit.";return false}
  me.f.push([Math.round(x),Math.round(y),+(4+Math.random()*3.5).toFixed(1)]);return true}
const inside=(x,y)=>$('eArt').querySelector('.body').isPointInFill(new DOMPoint(x,y));
let last=null;
const spot=e=>{const p=new DOMPoint(e.clientX,e.clientY).matrixTransform($('eArt').getScreenCTM().inverse());return [p.x,p.y]};
$('eArt').addEventListener('pointerdown',e=>{const p=spot(e);if(!inside(...p))return;e.preventDefault();last=p;if(add(...p))show('squish')});
addEventListener('pointermove',e=>{if(!last)return;const p=spot(e);if(Math.hypot(p[0]-last[0],p[1]-last[1])<20||!inside(...p))return;last=p;if(add(...p))show()});
for(const t of ['pointerup','pointercancel'])addEventListener(t,()=>last=null);
// a finger on the elephant draws freckles; anywhere else it scrolls the page
$('eArt').addEventListener('touchstart',e=>{const t=e.touches[0];if(e.touches.length===1&&inside(...spot(t)))e.preventDefault()},{passive:false});
function some(){let n=0,tries=0;while(n<10&&tries++<900){const x=66+Math.random()*350,y=54+Math.random()*225;
  if([[0,0],[13,0],[-13,0],[0,13],[0,-13]].some(d=>!inside(x+d[0],y+d[1]))||Math.hypot(x-326,y-116)<32||me.f.some(f=>Math.hypot(f[0]-x,f[1]-y)<17))continue;if(!add(x,y))break;n++}return n}
$('eSome').addEventListener('click',()=>{if(some())show('squish')});
$('eUndo').addEventListener('click',()=>{me.f.pop();show()});
$('eClear').addEventListener('click',()=>{me.f=[];show()});
for(const k of ['color','back','shape','wear','scene'])document.querySelectorAll(`[name=e-${k}]`).forEach(r=>{r.checked=r.value===me[k];r.addEventListener('change',()=>{me[k]=r.value;show()})});
for(const k of ['glasses','boots','balloon','join']){const c=$('e-'+k);c.checked=!!me[k];c.addEventListener('change',()=>{me[k]=c.checked;show()})}
$('eLine').addEventListener('click',()=>{me.join=$('e-join').checked=false;me.line=(me.line+1+Math.floor(Math.random()*(LINES.length-1)))%LINES.length;show('squish')});
$('eWow').addEventListener('click',()=>{for(const k of ['color','back','shape','wear','scene']){const o=[...document.querySelectorAll(`[name=e-${k}]`)],c=pick(o);c.checked=true;me[k]=c.value}
  for(const k of ['glasses','boots','balloon'])me[k]=$('e-'+k).checked=Math.random()<.35;me.join=$('e-join').checked=Math.random()<.25;
  me.line=Math.floor(Math.random()*LINES.length);if(!me.name||NAMES.includes(me.name))me.name=$('eName').value=pick(NAMES.filter(n=>n!==me.name));me.f=[];some();some();show('hop')});
$('eName').value=me.name;$('eName').addEventListener('input',()=>{me.name=$('eName').value.trim().slice(0,16);show()});
async function picture(){const W=1600,k=W/460,c=document.createElement('canvas');c.width=c.height=W;const g=c.getContext('2d'),i=new Image();
  i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -90 460 460" width="${W}" height="${W}">${DEFS}${draw(false,false)}</svg>`);await i.decode();g.drawImage(i,0,0,W,W);
  g.fillStyle=INK;g.textAlign='center';try{g.fontStretch='expanded'}catch(e){}g.font=`800 ${size(me.name)*k}px Anybody,sans-serif`;g.fillText(me.name,W/2,415*k);
  try{g.fontStretch='normal'}catch(e){}g.font=`500 ${13*k}px "Instrument Sans",sans-serif`;g.fillText(about(),W/2,441*k);g.font=`600 ${9*k}px "Instrument Sans",sans-serif`;g.fillText('thefreckledelephant.com',W/2,455*k);
  return new Promise((r,j)=>c.toBlob(b=>b?r(b):j(Error('no picture')),'image/png'))}
$('eSave').addEventListener('click',async()=>{const say=$('eSay');try{const b=await picture(),f=new File([b],'my-freckled-elephant.png',{type:'image/png'});
    if(matchMedia('(hover:none)').matches&&navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});say.textContent='';return}
    const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),20000);say.textContent='Saved. Look in your downloads.'}
  catch(e){if(e.name!=='AbortError')say.textContent="That didn't save. Take a screenshot instead."}});
$('ePrint').addEventListener('click',()=>{let s=$('sheet');if(!s){s=document.createElement('div');s.id='sheet';document.body.append(s)}
  s.innerHTML=`<svg viewBox="0 -90 460 460">${DEFS.replace('eBody','eBody2')}${draw(true).replace('#eBody','#eBody2')}</svg>`;document.body.classList.add('sheet');print()});
addEventListener('afterprint',()=>document.body.classList.remove('sheet'));
show();
})();
