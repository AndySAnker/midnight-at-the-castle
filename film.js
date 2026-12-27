// Plays the films. One video element is reused, so that a single tap early on lets it play with sound later.
window.Film=(()=>{
const box=document.getElementById('film'),v=document.createElement('video'),blobs={};v.playsInline=true;v.preload='auto';box.append(v);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const shape=()=>innerHeight>innerWidth?'p':'l';
const file=k=>k==='intro'?'media/intro.mp4':`media/${k}-${shape()}.mp4`;
// Subtitles for the story: start, end, text
const STORY=[[1.2,8.1,'It is the last night of the year, and the old castle has opened its doors for one great feast.'],[9,16,'But this evening, a cold wind ran through the corridors. One by one, the candles went out.'],[16.9,24.2,'A dark wizard had slipped inside. He wears the face of a guest, and he is standing among you now.'],[25,35.2,'His first spell tore every pair apart, and stole their memory of each other. Find them again, before midnight.'],[36,43.8,'Help has come from another world. One guest is here to hunt the dark wizard down.'],[44.7,51,'And beware of the full moon. At {w}, one of you will no longer be yourself.'],[52,57.2,'A letter is waiting for each of you. But first, hear the rules.']];
let open=false,ok=false,done=null,raf=0;
function unlock(){if(ok||open)return;ok=true;v.src='media/blip.mp4';v.play().catch(()=>{ok=false})}
document.addEventListener('click',unlock,true);
async function preload(ks){for(const k of ks){const f=file(k);if(blobs[f])continue;try{const r=await fetch(f);if(r.ok)blobs[f]=URL.createObjectURL(await r.blob())}catch{}}}
function close(){cancelAnimationFrame(raf);v.pause();box.classList.remove('on');box.querySelectorAll(':scope>:not(video)').forEach(e=>e.remove());open=false;const d=done;done=null;d?.()}
function add(tag,cls,txt=''){const e=document.createElement(tag);e.className=cls;e.textContent=txt;box.append(e);return e}
// kinds: intro {w}, murder {a}, happy {a,b}, wolf {text}; quiet mutes it
function play(kind,o={},then){if(open){done=null;close()}open=true;done=then||null;box.classList.add('on');const f=file(kind),s=shape();v.muted=!!o.quiet;v.volume=1;v.src=blobs[f]||f;
 const cap=add('div','cap'),skip=add('button','skip line','Skip');skip.onclick=close;let fr;
 if(kind==='murder'){const p=s==='p';fr=add('div','frame');const fit=()=>{const r=p?9/16:16/9,W=Math.max(innerWidth,innerHeight*r);fr.style.width=W+'px';fr.style.height=W/r+'px'};fit();const n=o.a||'A guest';const z=Math.min(p?9.4:5.2,(p?46:24)/Math.max(4,n.length)*1.5);
  fr.innerHTML=GRAVE[s].map(([y,k,t])=>`<b style="top:${y}%;width:${t==='N'?(p?42:20):(p?33:16.5)}%;font-size:${t==='N'?z:k}cqw">${t==='N'?esc(n):t}</b>`).join('')}
 const caps=kind==='intro'?STORY.map(([a,b,t])=>[a,b,t.replace('{w}',o.w||'ten o’clock')]):kind==='murder'?[[9,99,o.text||'']]:kind==='happy'?[[2.9,99,o.a?`${o.a} and ${o.b} found each other!`:'They found each other!']]:[[4,99,o.text||'The moon is full.']];
 const tick=()=>{if(!open)return;const t=v.currentTime,c=caps.find(([a,b])=>t>=a&&t<b);cap.classList.toggle('on',!!c?.[2]);if(c&&cap.textContent!==c[2])cap.textContent=c[2];fr?.classList.toggle('on',t>7.6);raf=requestAnimationFrame(tick)};
 v.onended=()=>{if(kind==='intro'||o.auto)close();else{skip.textContent='Continue'}};v.onerror=()=>{if(open)close()};
 v.play().then(tick,()=>{if(!open)return;const g=add('button','gate',kind==='murder'?'Someone is standing behind you. Tap to turn around.':'Tap to begin');g.onclick=()=>{g.remove();v.currentTime=0;v.play().then(tick,close)}})}
const GRAVE={p:[[43.4,4,'Here lies'],[50,9,'N'],[56.4,3.5,'murdered on the last night of the year']],l:[[36.5,2.5,'Here lies'],[46,5,'N'],[56,1.95,'murdered on the last night of the year']]};
return{play,close,preload,busy:()=>open,GRAVE}
})();
