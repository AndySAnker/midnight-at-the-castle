// Plays the films. One video element is reused, so that a single tap early on lets it play with sound later.
window.Film=(()=>{
const box=document.getElementById('film'),v=document.createElement('video'),blobs={};v.playsInline=true;v.preload='auto';box.append(v);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const shape=()=>innerHeight>innerWidth?'p':'l';
const WIDE=['clock-120','clock-60','clock-30','clock-10','intro','murder','happy','wolf','end','end-win','end-lose'];
const file=k=>`media/${WIDE.includes(k)?k:k+'-'+shape()}.mp4?v=21`;
// Subtitles for the story: start, end, text
const STORY=[[1.2,8.1,'It is the last night of the year, and the old castle has opened its doors for one great feast.'],[9,16,'But this evening, a cold wind ran through the corridors. One by one, the candles went out.'],[16.9,24.2,'A dark wizard had slipped inside. He wears the face of a guest, and he is standing among you now.'],[24.9,35.5,'His first spell tore every pair apart, and stole their memory of each other. Find them again, before the night is over.'],[35.9,44.2,'But an old and very wise wizard is here tonight. He means to hunt the dark wizard down, if he can stay alive.'],[44.8,51,'And beware of the full moon. At {w}, one of you will no longer be yourself.'],[52,57.2,'A letter is waiting for each of you. But first, hear the rules.']];
const END=[[1.8,8.9,'The last bell of the night is ringing. Come closer, all of you, and stand where the light can reach you.'],[10.3,17.3,'Some of you found each other in the dark. Some of you did not, and some of you will never leave this castle.'],[21.2,99,'But one question is still waiting for its answer. The dark wizard is standing among you. Old wizard, who is he?']];
const WIN=[[.8,5.6,'{g}!'],[6.6,12.2,'It is true. The candles light themselves, and the dark wizard has nowhere left to hide.'],[12.4,16.7,'It was {v} all along.'],[17.9,99,'The spell is broken. Happy New Year!']];
const LOSE=[[.8,5.6,'{g}'],[6.5,12.1,'{no}'],[14.5,22.1,'The castle belongs to the dark wizard now. The windows go dark, one by one.'],[22.3,99,'{v} was Voldemort.']];
const GRAVE_AT=9.85; // when the gravestone appears in the murder film
let open=false,ok=false,done=null,raf=0;
function unlock(){if(ok||open)return;ok=true;v.src='media/blip.mp4';v.play().catch(()=>{ok=false})}
document.addEventListener('click',unlock,true);
async function preload(ks){for(const k of ks){const f=file(k);if(blobs[f])continue;try{const r=await fetch(f);if(r.ok)blobs[f]=URL.createObjectURL(await r.blob())}catch{}}}
function close(){cancelAnimationFrame(raf);v.pause();box.classList.remove('on');box.querySelectorAll(':scope>:not(video)').forEach(e=>e.remove());open=false;const d=done;done=null;d?.()}
function add(tag,cls,txt=''){const e=document.createElement(tag);e.className=cls;e.textContent=txt;box.append(e);return e}
// kinds: intro {w}, murder {a: name on the grave, from: start time}, happy {a,b}, wolf {text}, end, end-win and end-lose {g,v,dead}; quiet mutes it
function play(kind,o={},then){if(open){done=null;close()}open=true;done=then||null;box.classList.add('on');const f=file(kind),s=shape();v.muted=!!o.quiet;v.volume=1;v.src=blobs[f]||f;if(o.from)v.addEventListener('loadedmetadata',()=>{v.currentTime=o.from},{once:true});
 const cap=add('div','cap'),skip=add('button','skip line','Skip');skip.onclick=close;let fr;
 if(kind==='murder'){fr=add('div','frame');const fit=()=>{const W=Math.max(innerWidth,innerHeight*16/9);fr.style.width=W+'px';fr.style.height=W*9/16+'px'};fit();const n=o.a||'?',z=Math.min(o.a?5.2:8,24/Math.max(4,n.length)*(o.a?1.5:2));
  fr.innerHTML=[[36.5,2.5,'Here lies'],[46,z,n],[56,1.95,o.a?'murdered on the last night of the year':'Find the body']].map(([y,k,t])=>`<b style="top:${y}%;width:${t===n?20:16.5}%;font-size:${k}cqw">${esc(t)}</b>`).join('')}
 // the clock tower: the hands run forward to the real time, and stop when the bell strikes at 3 seconds
 let hands=null;const LEFT={'clock-120':'Two hours left','clock-60':'One hour left','clock-30':'30 minutes left','clock-10':'10 minutes left. Pair up now!'}[kind];
 if(LEFT){const W=Math.max(innerWidth,innerHeight*16/9),[h,m]=(o.e||'23:00').split(':').map(Number),to=h*60+m-kind.slice(6)+1440;fr=add('div','frame');fr.style.width=W+'px';fr.style.height=W*9/16+'px';fr.innerHTML='<svg class="hands" viewBox="-100 -100 200 200" aria-hidden="true"><path d="M-3 16L-2.6-28C-10-35-8-42 0-57C8-42 10-35 2.6-28L3 16Z"/><path d="M-2.2 20L-1.6-60C-6-65-4.5-72 0-90C4.5-72 6-65 1.6-60L2.2 20Z"/><circle r="6"/><circle r="2" class="pin"/></svg>';const[a,b]=fr.querySelectorAll('path'),svg=fr.firstChild;
  hands=t=>{let x=Math.min(1,Math.max(0,(t-.45)/2.55));x=x*x*(3-2*x);const n=to-120*(1-x);a.setAttribute('transform',`rotate(${n/2%360})`);b.setAttribute('transform',`rotate(${n*6%360})`);svg.style.opacity=Math.max(0,Math.min(1,t/.4,((v.duration||99)-t)/.45))};hands(0)}
 const caps=LEFT?[[3.05,99,LEFT]]:kind==='intro'?STORY.map(([a,b,t])=>[a,b,t.replace('{w}',o.w||'ten o’clock')]):kind==='murder'?[[5.2,7.5,'Avada Kedavra!']]:kind==='happy'?[[8.5,99,o.a?`${o.a} and ${o.b} found each other!`:'They found each other!']]:kind==='end'?END:kind==='end-win'||kind==='end-lose'?(kind==='end-win'?WIN:LOSE).map(([a,b,t])=>[a,b,t.replace('{g}',o.g||(o.dead?'Dumbledore is dead. Nobody speaks.':'Nobody speaks.')).replace('{v}',o.v||'').replace('{no}',o.g?'But it is the wrong name. And somewhere in this room, somebody smiles.':'And somewhere in this room, somebody smiles.')]):[[.8,3.6,'It is {w}.'.replace('{w}',o.w||'ten o’clock')],[4,99,'The moon is full. One of you has changed.']];
 const tick=()=>{if(!open)return;const t=v.currentTime,c=caps.find(([a,b])=>t>=a&&t<b);cap.classList.toggle('on',!!c?.[2]);if(c&&cap.textContent!==c[2])cap.textContent=c[2];hands?hands(t):fr?.classList.toggle('on',t>GRAVE_AT+.9);raf=requestAnimationFrame(tick)};
 v.onended=close;v.onerror=()=>{if(open)close()};
 v.play().then(tick,()=>{if(!open)return;const g=add('button','gate','Tap to watch');g.onclick=()=>{g.remove();v.currentTime=0;v.play().then(tick,close)}})}
return{play,close,preload,busy:()=>open,GRAVE_AT}
})();
