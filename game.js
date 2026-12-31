{
const $=s=>document.querySelector(s),app=$('#app'),nav=$('#nav');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const HOME='https://andysanker.github.io/midnight-at-the-castle/'; // where guests go when this page is shown inside another site
// ---------- the game's content: edit freely ----------
const PHYSICAL=['A small limp','A slow wink','Tugging one ear','Tapping the nose twice','Looking over the shoulder','Standing on one leg','Drumming with the fingers','A loud sniff'];
const LIMP='A small limp';
const TASKS=['Run around with a pan on your head','Conduct an orchestra with a wooden spoon','Propose to a houseplant','Sit in the bathtub and sing a Beatles song','Hug the fridge and tell it that you love it','Moo out of the window','Sing opera into the toilet','Lie on the floor and swim','Ride a broom through the living room','Wear a towel as a cape and save someone'],SPARE=2; // the last SPARE tasks are a backup: they join in when the others have been used
// name, icon, short text, house, favourite spells to choose from
const VOLDEMORT=['Voldemort','dark','','Slytherin',['Avada Kedavra']],DUMBLEDORE=['Dumbledore','lamp','','Gryffindor',['Lumos','Expecto Patronum','Legilimens']];
const HARRY=['Harry Potter','shield','You survive Voldemort. But if he tries to kill you, you must draw a lightning bolt on your forehead.','Gryffindor',['Expelliarmus','Expecto Patronum','Accio']];
const MOODY=['Mad-Eye Moody','glass','You have only one good eye. Cover the other one all evening.','Hufflepuff',['Stupefy','Lumos','Accio','Avada Kedavra']]; // the books never say which house he was in
const LUPIN=['Remus Lupin','moon','At {w} you become a werewolf. From then on, you kill anyone who talks with you.','Gryffindor',['Riddikulus','Expecto Patronum','Stupefy']];
const GEORGE=['George Weasley','rocket','You lost your right ear. You hear nothing from your right side.','Gryffindor',['Accio','Alohomora','Riddikulus']];
const FRED=['Fred Weasley','rocket','','Gryffindor',['Accio','Alohomora','Riddikulus']];
const HELPER=['Minerva McGonagall','lamp','','Gryffindor',['Expecto Patronum','Lumos','Alohomora','Accio']]; // only when the number of players is odd
// the rest join in this order, so that every house has at least two people. Snape comes first, because he shares Voldemort's spell
const OTHERS=[['Severus Snape','pot','You never smile.','Slytherin',['Avada Kedavra']],['Cedric Diggory','shield','You always play fair.','Hufflepuff',['Lumos','Accio','Expelliarmus']],['Draco Malfoy','coin','This party is beneath you.','Slytherin',['Expelliarmus','Stupefy','Lumos']],['Luna Lovegood','moon','You see things that nobody else sees.','Ravenclaw',['Expecto Patronum','Lumos','Stupefy']],['Cho Chang','broom','You are always ready for a match.','Ravenclaw',['Expecto Patronum','Expelliarmus','Alohomora']],['Hermione Granger','book','You always know the answer.','Gryffindor',['Wingardium Leviosa','Alohomora','Expecto Patronum']],['Nymphadora Tonks','cup','You trip over things.','Hufflepuff',['Stupefy','Lumos','Wingardium Leviosa']],['Ron Weasley','rook','You are always hungry.','Gryffindor',['Wingardium Leviosa','Expecto Patronum','Stupefy']],['Filius Flitwick','book','You are small but mighty.','Ravenclaw',['Wingardium Leviosa','Accio','Lumos']],['Horace Slughorn','pot','You love famous people.','Slytherin',['Lumos','Accio','Legilimens']],['Neville Longbottom','plant','You have forgotten something.','Gryffindor',['Riddikulus','Expelliarmus','Stupefy']],['Pomona Sprout','plant','You talk to the plants.','Hufflepuff',['Lumos','Wingardium Leviosa','Alohomora']],['Ginny Weasley','broom','You are faster than your brothers.','Gryffindor',['Expecto Patronum','Stupefy','Riddikulus']]];
const ICON={shield:'M50 16l28 10v22q0 26-28 38-28-12-28-38V26z|M50 26v48q18-9 18-27V32z',book:'M20 28q18-8 30 2 12-10 30-2v46q-18-8-30 2-12-10-30-2z|M54 34q10-6 21-3v36q-12-2-21 3z',rook:'M28 22h10v8h8v-8h8v8h8v-8h10v20l-8 6 4 24h8v10H24V72h8l4-24-8-6z|M52 48h8l4 24H52z',moon:'M58 16a34 34 0 1 0 22 50A30 30 0 0 1 58 16z|M72 26l3 8 8 3-8 3-3 8-3-8-8-3 8-3z',plant:'M30 58h40l-6 26H36zM47 58q-4-22-24-28 2 24 24 28zM53 58q0-28 24-38 2 30-24 38zM46 60q-2-26 4-42 8 18 4 42z|M52 64h12l-4 16h-8z',coin:'M50 18a32 32 0 1 1 0 64 32 32 0 0 1 0-64z|M50 26a24 24 0 1 1 0 48 24 24 0 0 1 0-48zM50 34l5 11 12 1-9 8 3 12-11-7-11 7 3-12-9-8 12-1z',cup:'M22 34h46v26q0 18-18 18H40q-18 0-18-18zM68 40h6q10 0 10 11T74 62h-6v-7h5q4 0 4-4t-4-4h-5zM18 82h54v5H18z|M28 40h8v22q0 6 4 10-12-2-12-12z',glass:'M26 16h48v8h-4q0 16-14 26 14 10 14 26h4v8H26v-8h4q0-16 14-26-14-10-14-26h-4z|M38 30h24q-3 9-12 15-9-6-12-15zM50 58q12 8 13 18H37q1-10 13-18z',pot:'M22 34h56v8h-4q8 34-24 38-32-4-24-38h-4zM30 78l-4 10h7l4-7zM70 78l4 10h-7l-4-7z|M34 46h9q-5 16 5 28-18-6-14-28zM40 28a6 6 0 1 1 .1 0zM58 24a8 8 0 1 1 .1 0z',key:'M34 20a18 18 0 0 1 16 26l30 30v10H68v-8h-8v-8h-8L42 60a18 18 0 1 1-8-40z|M32 30a8 8 0 1 1 0 16 8 8 0 0 1 0-16z',broom:'M78 14l8 8-40 40-8-8zM38 52l12 12q-2 18-30 24 2-30 18-36z|M40 60l4 4-14 18zM34 58l3 3-11 17z',rocket:'M50 12q20 16 18 44l-6 12H38l-6-12q-2-28 18-44zM32 54L20 70l16-2zM68 54l12 16-16-2zM42 72h16l-8 18z|M50 32a8 8 0 1 1 0 16 8 8 0 0 1 0-16z',lamp:'M44 10h12v8h10v8H34v-8h10zM32 30h36l6 46H26zM24 80h52v8H24z|M50 38q12 18 0 32-12-14 0-32z',dark:'M42 44h16v38H42zM30 84h40v6H30zM50 10q14 18 0 30-14-12 0-30z|M52 44h6v38h-6zM50 22q5 8 0 14-5-6 0-14z'};
const icon=(k,bad)=>{const[a,b]=ICON[k].split('|');return`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="50" fill="${bad?'#12100e':'#1c2b40'}"/><circle cx="50" cy="50" r="45" fill="none" stroke="#c99a4a" stroke-width="2"/><g transform="translate(11 11) scale(.78)"><path fill="${bad?'#c2352a':'#f0d493'}" d="${a}"/><path fill="${bad?'#ff9a7d':'#b07a31'}" d="${b}"/></g></svg>`};
// ---------- dealing ----------
function H(s){let h=2166136261;for(const c of s){h^=c.codePointAt(0);h=Math.imul(h,16777619)}h^=h>>>16;h=Math.imul(h,2246822507);h^=h>>>13;h=Math.imul(h,3266489909);return(h^h>>>16)>>>0}
function rng(s){let a=H(s);return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function shuf(a,r){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function deal(g){const r=rng(g.s),n=g.n.length,o=shuf([...Array(n).keys()],r),P=g.n.map(name=>({name,role:'N',mate:-1}));
 const put=(i,who,role)=>{P[i].who=who;P[i].role=role;P[i].house=who[3]};put(o[0],VOLDEMORT,'V');put(o[1],DUMBLEDORE,'D');if(n%2)put(o[2],HELPER,'X');const q=o.slice(n%2?3:2);
 for(let i=0;i<q.length;i+=2){P[q[i]].mate=q[i+1];P[q[i+1]].mate=q[i];P[q[i]].pair=P[q[i+1]].pair=i/2}
 // George and Fred are the first pair; everyone else is dealt at random
 const f=r()<.5?0:1,left=shuf(q.slice(2),r);put(q[f],FRED,'N');put(q[1-f],GEORGE,'E');
 const SNAPE=OTHERS[0],cast=q.length<6?[HARRY,SNAPE]:[HARRY,MOODY,LUPIN,...OTHERS];left.forEach((x,i)=>{const w=cast[i];put(x,w,w===HARRY?'H':w===MOODY?'M':w===LUPIN?'L':'N')});
 const moody=P.find(p=>p.who===MOODY);if(moody&&P.filter(p=>p.house==='Hufflepuff').length<2)moody.house='Gryffindor';
 // every mark is shared by at least two people, spells by three at most where that is possible, and no two people have the same three
 const k=Math.max(3,Math.floor(n/2.4)),pool=[LIMP,...shuf(PHYSICAL.filter(x=>x!==LIMP),r)].slice(0,k);let t=0;
 for(;;){const max=3+Math.floor(t++/3000),c={};P.forEach(p=>{p.sp=p.who[4][Math.floor(r()*p.who[4].length)];c[p.sp]=(c[p.sp]||0)+1});if(Object.values(c).some(x=>x<2||x>max))continue;
  const b=shuf([...Array(n).keys()].map(i=>pool[i%k]),r),m=moody?b[P.indexOf(moody)]:LIMP;P.forEach((p,i)=>p.m=[b[i]===m?LIMP:b[i]===LIMP?m:b[i],p.sp,p.house]);if(new Set(P.map(p=>p.m.join())).size===n||t>60000)break}
 return P}
const B62='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
// the whole game travels in the link as letters and digits
const low=x=>x.toLowerCase(),MIN=6,MAX=20,okN=n=>n>=MIN&&n<=MAX,maskOf=(all,off)=>all.reduce((m,x,i)=>off.includes(low(x))?m:m+2**i,0),playing=(all,mask)=>all.filter((_,i)=>Math.floor(mask/2**i)%2);
function enc(g){let x=1n,o='';for(const b of new TextEncoder().encode([g.s,g.e,g.w,'*'+g.mask.toString(36),...g.all].join('\n')))x=x*256n+BigInt(b);for(;x;x/=62n)o=B62[Number(x%62n)]+o;return o}
function dec(s){if(!/^[0-9A-Za-z]{20,4000}$/.test(s))throw 0;let x=0n;for(const c of s)x=x*62n+BigInt(B62.indexOf(c));const b=[];for(;x>1n;x/=256n)b.unshift(Number(x%256n));const[k,e,w,m,...all]=new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(b)).split('\n');if(!k||!/^\d\d:\d\d$/.test(e)||!/^\d\d:\d\d$/.test(w)||!/^\*[0-9a-z]{1,8}$/.test(m)||all.length>30)throw 0;const mask=parseInt(m.slice(1),36),n=playing(all,mask);if(!okN(n.length))throw 0;return{s:k,e,w,mask,all,n}}
const inside=self!==top,base=()=>inside?HOME:location.href.split('#')[0],link=()=>base()+'#'+code;
// each guest's own code, shown when two people talk
const tag=i=>(H(G.s+'s'+i)%46656).toString(36),myLink=()=>`${base()}#t${S.me}-${tag(S.me)}`,readTalk=s=>{const m=/#t(\d+)-([0-9a-z]+)$/.exec(s);return m&&P?.[+m[1]]&&tag(+m[1])===m[2]?+m[1]:null};
// ---------- state ----------
const KEY='castle-midnight-6';let G=null,P=null,code='',S={v:'home'},log=[],st,open=false,err='',booting=true;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({code,S,log}))}catch{}};
const me=()=>P[S.me],now=()=>Date.now(),hm=t=>new Date(t).toTimeString().slice(0,5);
const mins=h=>+h.slice(0,2)*60+ +h.slice(3),leftMs=(t=now())=>{const d=new Date(t),x=((mins(G.e)*60000-((d.getHours()*60+d.getMinutes())*60+d.getSeconds())*1000-d.getMilliseconds())%864e5+864e5)%864e5;return x>864e5-18e5?0:x}, // and nothing is left in the half hour after // until the game ends
 leftText=()=>{const s=Math.ceil(leftMs()/1000),z=n=>String(n).padStart(2,'0'),h=Math.floor(s/3600);return(h?h+':'+z(Math.floor(s/60)%60):Math.floor(s/60))+':'+z(s%60)},lastMin=()=>leftMs()<=60000,CLOCK=[120,60,30,10],
 wolfAt=t=>(mins(hm(t))-mins(G.w)+1440)%1440<480;
const blank=()=>({dead:{},doom:{},found:{},scar:null,pairs:{},joy:{},press:[],named:null,hit:false,over:false});
// ---------- live signals ----------
// Two free public MQTT relays are used side by side, so one may fail. They carry short codes such as "t3-5", never names.
const RELAYS=(new URLSearchParams(location.search).get('relay')||'wss://broker.hivemq.com:8884/mqtt,wss://broker.emqx.io:8084/mqtt').split(',');
let nets=[],heard=0;const topic=()=>'midnight-castle/'+G.s+H(G.s+'t').toString(36),sign=m=>m+'.'+(H(G.s+m)%46656).toString(36);
const up=()=>nets.filter(c=>c.connected);
const pub=(c,t,b,retain)=>new Promise(r=>{const k=setTimeout(()=>r(false),6000);c.publish(`${topic()}/${t}`,b,{qos:1,retain,properties:{messageExpiryInterval:43200}},e=>{clearTimeout(k);r(!e)})});
async function send(m){for(let i=0;i<8&&!up().length;i++)await new Promise(r=>setTimeout(r,500));
 const e={id:now().toString(36)+Math.random().toString(36).slice(2,6),t:m[0]==='g'?Math.max(now(),(log.at(-1)?.t||0)+1):now(),m},b=JSON.stringify([e.id,e.t,sign(m)]);if(!up().length)return null;
 const ok=await Promise.any(up().map(c=>pub(c,'e/'+e.id,b,true).then(x=>x||Promise.reject()))).catch(()=>false);if(!ok)return null;handle(e,true);return e}
function connect(){nets.forEach(c=>c.end(true));nets=[];if(!G||!hosting()&&S.me==null&&!S.name)return;const T=topic();
 nets=RELAYS.map(u=>{const c=mqtt.connect(u,{protocolVersion:5,keepalive:20,connectTimeout:9000,reconnectPeriod:3000,clean:true});
  c.on('connect',()=>{c.subscribe(T+'/#',{qos:1},()=>{dot();c.publish(T+'/ask',String(log.length))});if(S.prev&&S.me==null)c.subscribe(S.prev.T+'/ask',{qos:1})});c.on('close',dot);c.on('error',()=>{});
  c.on('message',(t,b,pk)=>{try{if(S.prev&&t===S.prev.T+'/ask'){c.publish(S.prev.T+'/log',JSON.stringify([S.prev.e]),{qos:1});return}if(!t.startsWith(T+'/'))return;const k=t.slice(T.length+1),v=String(b);
   // someone came back: the big screen, or else any phone, sends them everything that has happened
   if(k==='ask'){if(log.length>+v){const at=now();setTimeout(()=>{if(heard<at&&c.connected)c.publish(T+'/log',JSON.stringify(log.map(x=>[x.id,x.t,sign(x.m)])),{qos:1})},hosting()&&S.me==null?50:900+Math.random()*2500)}}
   else if(k==='log'){const l=JSON.parse(v);if(l.length>=log.length)heard=now();l.forEach(x=>got(x))}else got(JSON.parse(v),!pk.retain)}catch{}});return c})}
const got=([id,t,x],direct)=>{const m=String(x).split('.')[0];if(sign(m)===x&&typeof id==='string'&&t>0)handle({id,t,m},direct)};
const hosting=()=>['board','rule'].includes(S.v)||S.host;
// the big screen's buttons stay out of sight until somebody asks for them
let menu=false,menuT=0;const setMenu=on=>{menu=on;clearTimeout(menuT);if(on)menuT=setTimeout(()=>{menu=false;if(S.v==='board')refresh()},30000)};
const dot=()=>{const d=$('#live');if(!d)return;d.classList.toggle('ok',up().length>0&&isAwake());d.textContent=!up().length?'No connection. The game needs internet.':S.me!=null||!hosting()?'':isAwake()?(menu?'This screen stays awake.':''):'This computer may fall asleep. Turn off sleep mode.'};
// direct: it came straight from the sender just now, so the moment it arrived counts, not the sender's clock
// A reset: "r", the new seed and the two times. The names stay on the phones, so nobody has to scan again.
function follow(m){const x=/^r([0-9A-Za-z]{6,12})-(\d\d)(\d\d)-(\d\d)(\d\d)-([0-9a-z]{1,8})$/.exec(m),name=S.me!=null?me().name:S.name;if(!x||!name)return;queue.length=0;Film.close();queue.length=0;const f=S.f,mask=parseInt(x[6],36),n=playing(G.all,mask);if(!okN(n.length))return;G={s:x[1],e:x[2]+':'+x[3],w:x[4]+':'+x[5],mask,all:G.all,n};P=deal(G);const i=n.indexOf(name),v=i<0?'away':'again';code=enc(G);log=[];my=null;clearTimeout(mt);S=i<0?{v,name,f,seen:{}}:{v,me:i,f,seen:{}};history.replaceState(null,'',location.pathname+location.search+'#'+code);replay();go(v);connect();try{navigator.vibrate?.([200,100,200])}catch{}}
function handle(e,direct){if(e.m[0]==='r')return follow(e.m);if(log.some(x=>x.id===e.id))return;if(direct)e.a=now();const late=log.length&&log.at(-1).t>e.t;log.push(e);log.sort((a,b)=>a.t-b.t||(a.id<b.id?-1:1));save();if(late){st=blank();log.forEach(x=>x!==e&&apply(x,false));settle()}apply(e,true,direct)}
function apply({id,t,m,a},live,direct){const c=m[0],i=+m.slice(1),p=P[i],fresh=live&&(direct||now()-t<90000);
 if(c==='t'){const[x,y]=m.slice(1).split('-').map(Number);meeting(x,y,a||t,t,id);if(live&&direct&&y===S.me&&['card','talk','scan','pick','met','pair','notes','rules','nope'].includes(S.v)&&!Film.busy())go('met',{o:x})}
 if(c==='f'&&p&&!st.found[i]){settle();if(!st.dead[i])return;st.found[i]=1;if(hosting()&&S.me==null&&fresh)show(()=>Film.play('murder',{a:p.name,from:Film.GRAVE_AT,auto:1},next))}
 if(c==='p'&&p&&!gone(i,a||t)){st.press.push({i,t:a||t,id});if(live)match()}
 if(c==='w'){const T=a||t,[a1,b]=P.filter(x=>x.pair===i);if(!a1||st.pairs[i]||[a1,b].some(x=>gone(P.indexOf(x),T)))return;st.pairs[i]=id;st.joy[i]=T;if(T+SCREAM>now())setTimeout(settle,T+SCREAM-now()+15);if(S.me!=null&&me().pair===i)news('win'+i,()=>{try{navigator.vibrate?.([100,60,100,60,300])}catch{}if(!st.over)go('pair')})}
 if(c==='e'&&!st.over){st.over=true;settle();if(S.me!=null)news('over'+id,()=>{try{navigator.vibrate?.([200,100,200])}catch{}go(judge()?'judge':'over');if(lostD())board(61000)});else if(hosting()&&fresh)show(()=>Film.play('end',{},finale))}
 if(c==='g'&&st.named==null){st.named=i;st.hit=p?.role==='V';if(S.me!=null){if(live&&['judge','judgeq','over'].includes(S.v)){go('over');board(st.hit?31000:27000)}}else if(hosting()&&fresh)show(finale)}
 if(live){settle();refresh()}}
// Two people talk. Voldemort, or the werewolf once the moon is full, dooms the other one; the victim is told a few seconds later, and ten seconds after that every screen shows it.
const DEATH=5000,SCREAM=10000,known=i=>st.doom[i]&&now()>=st.doom[i].at+SCREAM;
const gone=(i,T)=>st.doom[i]&&st.doom[i].at<=T,safe=i=>P[i].pair!=null&&st.pairs[P[i].pair];
function meeting(x,y,T,sent,id){if(!P[x]||!P[y]||x===y||st.over||gone(x,T)||gone(y,T))return;const at=T+DEATH,is=r=>P[x].role===r?x:P[y].role===r?y:-1;let k=is('V');if(k<0&&wolfAt(sent))k=is('L');if(k<0)return;const o=k===x?y:x;if(safe(o)||st.doom[o])return;
 if(P[k].role==='V'&&P[o].role==='H')st.scar={at,id};else st.doom[o]={at,id,by:P[k].role};for(const x of[at,at+SCREAM])if(x>now())setTimeout(settle,x-now()+15)}
function settle(){if(!P||!st)return;const N=now();for(const k in st.doom){const i=+k,d=st.doom[k];
  if(!st.dead[i]&&(d.at<=N||st.over)){if(safe(i)){delete st.doom[k];continue}st.dead[i]=d.by;if(S.me===i)news('dead'+d.id,()=>{try{navigator.vibrate?.([400,150,400])}catch{}if(!st.over)go('dead')});refresh()}
  if(st.dead[i]&&d.at+SCREAM<=N&&N-d.at<70000&&!st.over&&(hosting()||S.me!=null))news('kill'+d.id,()=>{refresh();Film.play('murder',{auto:1},next)})}
 for(const k in st.joy)if(st.joy[k]+SCREAM<=N&&N-st.joy[k]<70000&&!st.over&&(hosting()||S.me!=null))news('joy'+k,()=>{refresh();const[a,b]=P.filter(x=>x.pair===+k);Film.play('happy',{a:a.name,b:b.name,auto:1},next)});
 if(st.scar&&(st.scar.at<=N)&&S.me!=null&&me().role==='H'&&!st.over)news('spark'+st.scar.id,()=>go('spark'))}
// each person sees their own news once, also when the phone was locked at the time
function news(k,f){S.seen??={};try{const o=JSON.parse(localStorage.getItem(KEY));if(o.code===code&&o.S.me===S.me)Object.assign(S.seen,o.S.seen)}catch{}if(S.seen[k])return;show(()=>{if(S.seen[k])return next();S.seen[k]=1;save();f();if(!Film.busy())next()})}
const queue=[];function show(f){queue.push(f);next()}
function next(){if(document.hidden||Film.busy()||booting)return;setTimeout(()=>{if(!Film.busy()&&!document.hidden)queue.shift()?.()},60)}
// the end: the big screen waits for Dumbledore's word, then shows how it went
const judge=()=>S.me!=null&&me().role==='D'&&!st.dead[S.me]&&st.named==null;
const lostD=()=>st.dead[P.findIndex(p=>p.role==='D')];
const ending=then=>Film.play(st.hit?'end-win':'end-lose',{g:P[st.named]?.name,v:P.find(p=>p.role==='V').name,dead:!!lostD()},then);
const board=ms=>setTimeout(()=>{if(S.v==='over'&&!Film.busy())go('end')},ms);
function finale(){if(S.v==='end')return next();if(st.named==null&&!lostD()){go('court');return next()}ending(()=>{go('end');next()})}
function refresh(){if(!Film.busy()&&['board','card','pair','over','talk','dead'].includes(S.v)&&!open)draw()}
function replay(){st=blank();log.forEach(x=>apply(x,false));settle()}
// ---------- pairing: two presses within 5 seconds, by the relay's clock ----------
let my=null,mt=0;
// Two different tasks for a couple; partners both get the first. Both phones must agree, so it hangs on the couple's own number, and hardly on what happened before
function tasksFor(h,more){const n=TASKS.length,m=n-SPARE,a0=h%n,b0=(a0+1+(h>>>9)%(n-1))%n,a=more||a0<m?a0:(h>>>5)%m;let b=more||b0<m?b0:(h>>>13)%m;if(b===a)b=(a+1)%m;return[a,b]}
// Every phone works out the same couples from the same list; each press counts once
function couples(){const wait=[],out=[];for(const x of[...st.press].sort((a,b)=>a.t-b.t||(a.id<b.id?-1:1))){for(let k=wait.length;k--;)if(x.t-wait[k].t>5300||wait[k].i===x.i)wait.splice(k,1);const o=wait.find(p=>p.i===P[x.i].mate)||wait[0];if(o){wait.splice(wait.indexOf(o),1);out.push([o,x])}else wait.push(x)}return out}
function match(){if(!my||S.v!=='wait'||!couples().some(c=>c.some(x=>x.id===my.id)))return;clearTimeout(mt);const id=my.id;my=null;setTimeout(()=>{const c=couples().find(c=>c.some(x=>x.id===id));if(S.v!=='wait')return;if(!c)return go('pair',{m:'Nobody pressed at the same time as you.'});
 const ids=c.map(x=>x.id).sort(),same=P[c[0].i].mate===c[1].i,old=Math.min(c[0].t,c[1].t)-15000,k=tasksFor(H(G.s+ids.join('')),couples().filter(o=>o.every(x=>x.t<old)).length>=TASKS.length-SPARE)[same||ids[0]===id?0:1];go('task',{k,same})},1000)}
async function press(){go('wait');try{navigator.vibrate?.(60)}catch{}const e=await send('p'+S.me);if(S.v!=='wait')return;if(!e)return go('pair',{m:'No connection. Try again.'});my={id:e.id,t:e.t};match();if(my)mt=setTimeout(()=>{if(my){my=null;if(S.v==='wait')go('pair',{m:'Nobody pressed at the same time as you.'})}},7500)}
// ---------- talking: one scans the other's code ----------
let cam=null,ct=0;const stopCam=()=>{clearTimeout(ct);cam?.getTracks().forEach(t=>t.stop());cam=null};
async function startCam(){const v=$('#cam');try{const s=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:'environment',width:{ideal:1280}}});if(S.v!=='scan'||$('#cam')!==v)return s.getTracks().forEach(t=>t.stop());cam=s;v.srcObject=s;await v.play()}catch{if(S.v==='scan')go('pick',{m:'The camera did not start. Choose the name instead.'});return}
 const c=document.createElement('canvas'),g=c.getContext('2d',{willReadFrequently:true});let det=null;try{if('BarcodeDetector'in self&&(await BarcodeDetector.getSupportedFormats()).includes('qr_code'))det=new BarcodeDetector({formats:['qr_code']})}catch{}
 const look=async()=>{if(S.v!=='scan'||!cam)return;try{if(v.videoWidth){let txt;if(det)txt=(await det.detect(v))[0]?.rawValue;else{const k=Math.min(1,720/Math.max(v.videoWidth,v.videoHeight));c.width=v.videoWidth*k;c.height=v.videoHeight*k;g.drawImage(v,0,0,c.width,c.height);txt=jsQR(g.getImageData(0,0,c.width,c.height).data,c.width,c.height,{inversionAttempts:'dontInvert'})?.data}
  if(txt){const o=readTalk(txt);if(o!=null&&o!==S.me)return meet(o);const h=$('#hint');if(h)h.textContent=o===S.me?'That is your own code.':'That code is not a guest in this game.'}}}catch{}ct=setTimeout(look,110)};look()}
async function meet(o){stopCam();if(o===S.me||st.over)return go('talk');if(st.dead[o])return go('talk',{m:P[o].name+' is dead.'});go('met',{o,w:1});if(await send(`t${S.me}-${o}`)){if(S.v==='met')go('met',{o})}else go('talk',{m:'No connection. Scan again.'})}
// ---------- views ----------
const go=(v,x={})=>{err='';open=false;if(v!=='board'||S.v!=='board')setMenu(false);Object.assign(S,{v,x});if(['board','rule'].includes(v))S.host=true;save();draw();scrollTo(0,0)};
const list=(act,f)=>`<div class="people">${P.map((p,i)=>f(p,i)?`<button data-a="${act}" data-i="${i}">${esc(p.name)}</button>`:'').join('')}</div>`;
const marks=m=>`<dl class="marks">${['Physical','Spell','House'].map((k,i)=>`<div><dt>${k}</dt><dd>${m[i]}</dd></div>`).join('')}</dl>`;
const head=(k,t,bad)=>`<div class="role">${icon(k,bad)}<h2>${t}</h2></div>`;
const alive=(p,i)=>i!==S.me&&!st.dead[i],later='five seconds later';
function clue(){const r=rng(G.s+'c'),v=P.find(p=>p.role==='V').m[0],own=P.find(p=>p.role==='D').m[0],alt=[...new Set(P.map(p=>p.m[0]))].filter(x=>x!==v&&x!==own);return shuf([v,alt[Math.floor(r()*alt.length)]],r)}
function card(p){const wolf=p.role==='L'&&wolfAt(now()),own=`<h3>Your own marks</h3>${marks(p.m)}`;let h;
 if(p.role==='V')h=head('dark','Voldemort',1)+`<p>Anyone who talks with you dies ${later}.</p>`+own;
 else if(p.role==='X')h=head(p.who[1],p.who[0])+`<p>You have no partner. Dumbledore is ${esc(P.find(x=>x.role==='D').name)}. Help him to find Voldemort. If he wins, you win.</p>`+own;
 else if(p.role==='D')h=head('lamp','Dumbledore')+`<p>Ask people one question: are you Voldemort? If it is him, you die. When the night ends, you must name him.</p>${own}<h3>Your clue</h3><p>Voldemort has one of these physical marks:</p><dl class="marks">${clue().map((x,i)=>`<div><dt>${i?'or':'Either'}</dt><dd>${x}</dd></div>`).join('')}</dl>`;
 else{const t=wolf?`You are a werewolf now. Anyone who talks with you dies ${later}.`:p.who[2].replace('{w}',G.w),bro={E:'Find your brother Fred',N:p.who===FRED?'Find your brother George':''}[p.role];
  h=head(p.who[1],p.who[0],wolf)+(t?`<p>${t}</p>`:'')+own+(st.found[p.mate]?'<h3>Your partner is dead</h3><p>Help Dumbledore to find Voldemort.</p>':`<h3>${bro||'Find your partner'}</h3>${marks(P[p.mate].m)}`)}
 return h}
const EXAMPLE=()=>`<figure class="ex"><figcaption>An example</figcaption><div class="paper">${head('book','Hermione Granger')}<h3>Your own marks</h3><b>This is you</b>${marks(['Standing on one leg','Alohomora','Gryffindor'])}<div class="hl"><h3>Find your partner</h3><b>The person you are looking for</b>${marks(['A loud sniff','Lumos','Hufflepuff'])}</div></div></figure>`;
const pairsN=()=>P.filter(p=>p.mate>=0).length/2,has=w=>P.some(p=>p.who===w);
const RULES=()=>{const n=pairsN()*2;return[
['Who is who','castle',['<b>1 Voldemort.</b> Whoever talks with him, dies.','<b>1 Dumbledore.</b> He must find out who Voldemort is.',`<b>${n} guests.</b> Each has a secret partner to find.`,...(P.length%2?['<b>1 McGonagall.</b> She has no partner. She helps Dumbledore, and wins if he does.']:[])]],
['Your three marks','hall',['Something physical, a favourite spell, and a house.','At least two people share each mark.','Nobody has the same three as you.'],EXAMPLE],
['Talk','hall',['One of you scans the other’s code. Then you talk.','Only 1:1, never more than two people.','You each say three things about your own marks: two are true, one is a lie.','Dumbledore only asks one question: are you Voldemort?']],
['Death','grave',['If you talk with Voldemort, you die.','Your phone tells you that you are dead. Lie down until somebody finds you.','Ten seconds later, all the screens scream.','When you have been found, you are out of the game.','The dead never tell who did it.']],
['Find your partner','castle',['Both open Pair up and press the button within 5 seconds.','Each phone shows an odd task. Say nothing. Do it, both at once.','Doing the same thing? You found each other, and you win.','Ten seconds later, all the screens show that a pair is united.']],
['Special guests','guest',['<b>Harry Potter</b> survives Voldemort, but must draw a lightning bolt on his forehead.',...(has(MOODY)?['<b>Mad-Eye Moody</b> covers one eye.']:[]),'<b>George Weasley</b> hears nothing from his right side.',...(has(LUPIN)?[`<b>Remus Lupin</b> becomes a werewolf at ${G.w}, and then kills like Voldemort.`]:[])]],
['How it ends','castle',['Pairs win when they find each other.',`At ${G.e}, Dumbledore must name Voldemort. If he is right, he wins.`,'If he is wrong or dead, Voldemort wins.']]]};
const V={
home:()=>`<div class="start"><h1>Midnight at the castle</h1><p>A New Year’s game of secret roles.</p>${inside?`<p class="msg">This is a preview. Play it at <a style="color:inherit" href="${HOME}">${HOME.replace('https://','')}</a>.</p>`:''}<button class="hot wide" data-a="new">Set up a game</button>${G?`<button class="wide" data-a="${S.me!=null?'card':'board'}">Back to the game</button>`:''}<button class="line wide" data-a="join">Join with a link</button><button class="line wide" data-a="films">Test sound and films</button></div>`,
films:()=>`<h2>Sound and films</h2><p>Turn the sound up. One of them is loud.</p><button class="wide" data-a="fI">Intro</button><button class="wide" data-a="fM">Murder</button><button class="wide" data-a="fH">Partners found</button><button class="wide" data-a="fW">Full moon</button><button class="wide" data-a="fC">Countdown: one hour left</button><button class="wide" data-a="fL">The last 15 seconds</button><button class="wide" data-a="fE1">The ending begins</button><button class="wide" data-a="fE2">Dumbledore is right</button><button class="wide" data-a="fE3">Voldemort wins</button><button class="line wide" data-a="home">Back</button>`,
new:()=>{const f=S.f||{};return`<h2>Who is playing?</h2>${err?`<p class="msg" role="alert">${esc(err)}</p>`:''}<label for="names">One name per line</label><textarea id="names" rows="12" autocomplete="off">${esc(f.n||'')}</textarea><h3>Who is here now?</h3><p>Tap those who come later. You can let them in with a reset.</p><div class="people here" id="here"></div><div id="duo"></div><p><small id="cnt"></small></p><label for="wolf">Full moon</label><input id="wolf" type="time" value="${esc(f.w||'22:00')}"><label for="end">The game ends</label><input id="end" type="time" value="${esc(f.e||'23:00')}"><button class="hot wide" data-a="make">Start the intro</button><button class="line wide" data-a="home">Back</button>`},
rule:()=>{const R=RULES(),i=S.x.i||0,[t,,l,ex]=R[i];return`<div class="rule"><div class="${ex?'two':''}"><div><h2>${t}</h2><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul></div>${ex?ex():''}</div><div class="row"><button class="line" data-a="rb">${i?'Back':'Intro again'}</button><button class="line" data-a="say">Read aloud</button><button class="hot" data-a="rn">${i<R.length-1?'Next':'Show the QR code'}</button></div></div>`},
board:()=>{const D=Object.keys(st.dead).filter(known),d=D.length,lost=D.some(i=>!st.found[i]),names=D.filter(i=>st.found[i]).map(i=>esc(P[i].name)),w=Object.keys(st.pairs).filter(k=>st.over||now()>=st.joy[k]+SCREAM).length;return`<div class="board">${qr()}<div><h2>${lastMin()?'The last minute!':d||w?'The night goes on':'Scan to learn who you are'}</h2><p>${lost?'Somebody has been murdered. Find the body.':d||w?'Trust no one.':'<b>Take out your phone and turn the volume all the way up.</b> Then scan the code, pick your name, and show nobody.'}</p><div class="left${lastMin()?' hot':''}" id="left" role="timer" aria-label="Time left">${leftText()}</div><div class="stats"><span>${P.length-d} alive</span>${names.length?`<span>Dead: ${names.join(', ')}</span>`:''}<span>${w} of ${pairsN()} pairs found</span>${has(LUPIN)?`<span>Full moon ${G.w}</span>`:''}<span>Ends ${G.e}</span></div><p id="live" role="status"></p>${menu?`<div class="row"><button data-a="rules0">Rules</button><button class="line" data-a="intro">Intro</button><button class="line" data-a="copy">Copy link</button><button class="line" data-a="who">Play on this device</button><button class="line" data-a="endq">End the game</button><button class="line" data-a="reset">Reset the game</button><button class="line" data-a="home">Start page</button></div>`:''}</div></div><button class="line corner" data-a="menu" aria-expanded="${menu}">${menu?'Hide the menu':'Menu'}</button>`},
join:()=>`<h2>Join the game</h2>${err?`<p class="msg" role="alert">${esc(err)}</p>`:''}<label for="jc">Paste the link</label><textarea id="jc" rows="4" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea><button class="hot wide" data-a="dojoin">Join</button><button class="line wide" data-a="home">Back</button>`,
who:()=>{const w=G.all.filter(x=>!G.n.includes(x));return`<h2>Who are you?</h2>${list('am',()=>1)}${w.length?`<h3>Not in this game</h3><p>Tap your name to join after the next reset.</p><div class="people">${w.map(x=>`<button class="line" data-a="later" data-n="${esc(x)}">${esc(x)}</button>`).join('')}</div>`:''}`},
away:()=>`<h2>${esc(S.name)}, you are not in this game</h2><p>Keep this page open. You join by yourself when the game is reset.</p><button class="line wide" data-a="who2">I am somebody else</button>`,
sure:()=>`<h2>You are ${esc(P[S.x.i].name)}?</h2><p>Make sure nobody can see your screen.</p><button class="hot wide" data-a="yes">Yes</button><button class="line wide" data-a="who">No</button>`,
card:()=>open?`<div class="paper">${card(me())}</div><button class="wide" data-a="shut">Hide</button>`:`<button class="letter" data-a="open" aria-label="Open your letter"><img src="media/letter.jpg" alt="" width="1500" height="1000"></button><h2>Your letter</h2><p>Tap to open it when nobody is looking.</p>`,
talk:()=>`<h2>Talk</h2>${S.x?.m?`<p class="msg" role="alert">${esc(S.x.m)}</p>`:''}<p>One of you scans the other’s code. Then you talk.</p><button class="hot wide" data-a="scan">Scan their code</button><p id="live" role="status"></p><h3>Or let them scan yours</h3>${qr(myLink(),'Your code')}`,
scan:()=>`<h2>Scan their code</h2><div class="cam"><video id="cam" playsinline muted></video></div><p id="hint" role="status">Hold the camera over their screen.</p><button class="wide" data-a="talk">Cancel</button><button class="line wide" data-a="pick">The camera does not work</button>`,
pick:()=>`<h2>Who are you talking with?</h2>${S.x?.m?`<p class="msg" role="alert">${esc(S.x.m)}</p>`:''}${list('picked',alive)}<button class="line wide" data-a="talk">Cancel</button>`,
met:()=>{const o=P[S.x.o];return`<h2>You and ${esc(o.name)}</h2>${S.x.w?'<p>Connecting…</p>':`<p>${me().role==='D'?'Ask one question: are you Voldemort?':o.role==='D'?'Dumbledore asks one question: are you Voldemort? Answer him.':'You each say three things about your own marks. Two are true, one is a lie.'}</p>`}<button class="wide" data-a="card">Done talking</button>`},
judge:()=>`<h2>The night is over</h2><p>Dumbledore, who is Voldemort? You have one guess. Everyone is waiting.</p>${list('judgeq',(p,i)=>i!==S.me)}`,
judgeq:()=>`<h2>${esc(P[S.x.i].name)} is Voldemort?</h2><button class="hot wide" data-a="judged">Yes, I am sure</button><button class="line wide" data-a="judge">No</button>`,
over:()=>`<h2>The night is over</h2><p>Go to the big screen.${me().role==='D'&&st.named!=null?' You have spoken.':''}</p>${st.named!=null||lostD()?'<button class="line wide" data-a="fE">Watch the ending here</button><button class="line wide" data-a="end">Show all roles</button>':''}`,
court:()=>`<div class="rule"><h2>Dumbledore, who is Voldemort?</h2><p>Look at your phone and choose.</p><div class="row"><button class="line" data-a="nojudge">Continue without him</button></div></div>`,
pair:()=>me().pair!=null&&st.pairs[me().pair]?`<h2>You found each other</h2><p>You and ${esc(P[me().mate].name)} have won. Voldemort can no longer hurt you.</p><button class="line wide" data-a="fH">Watch the film again</button>`:`<h2>Found your partner?</h2>${S.x?.m?`<p class="msg" role="alert">${esc(S.x.m)}</p>`:''}<p>Press within 5 seconds of each other.</p><button class="press" data-a="press">Pair up</button><p id="live" role="status"></p>`,
wait:()=>`<h2>Waiting for the other</h2><button class="press wait" disabled>…</button>`,
task:()=>`<h2>Do this now</h2><div class="paper task">${TASKS[S.x.k]}</div><p>Say nothing. Show nobody. Just do it.</p><button class="hot wide" data-a="same">We did the same thing</button><button class="wide" data-a="diff">We did different things</button>`,
nope:()=>`<h2>Not your partner</h2><p>You were not given the same task. Keep looking.</p><button class="wide" data-a="card">Continue</button>`,
notes:()=>`<h2>Notes</h2><textarea id="notes" rows="12" placeholder="Who said what?">${esc(S.notes||'')}</textarea>`,
rules:()=>`<h2>Rules</h2>${RULES().map(([t,,l])=>`<h3>${t}</h3><p>${l.join(' ')}</p>`).join('')}<button class="line wide" data-a="home">Start page</button>`,
spark:()=>`<h2>Voldemort tried to kill you</h2><p>You are Harry Potter, so you survive. Now draw a lightning bolt on your forehead.</p><button class="hot wide" data-a="card">Continue</button>`,
dead:()=>st.found[S.me]?'<h2>You are out of the game</h2><p>Never tell who did it. Stay for the ending.</p>':'<h2>You are dead</h2><p>Lie down where you are. Do not move or speak until somebody finds you.</p>'+(known(S.me)?'<button class="hot wide" data-a="found">Somebody found me</button>':'<p>In ten seconds, every screen will scream.</p>'),
wolf:()=>`<h2>The moon is full</h2><p>You are a werewolf now. Anyone who talks with you dies ${later}.</p><button class="hot wide" data-a="card">Continue</button>`,
endq:()=>`<h2>End the game?</h2><p>Dumbledore then has to name Voldemort. Gather everyone at the big screen.</p><button class="hot wide" data-a="end1">End the game</button><button class="line wide" data-a="board">Keep playing</button>`,
reset:()=>{const[e,w]=nextTimes();return`<h2>Reset the game?</h2><p>Everybody gets a new role, and everyone is alive again. The phones follow by themselves, so only people who are new have to scan.</p><h3>Who plays now?</h3><div class="people here" id="here"></div><p><small id="cnt"></small></p><label for="wolf">Full moon</label><input id="wolf" type="time" value="${w}"><label for="end">The game ends</label><input id="end" type="time" value="${e}"><button class="hot wide" data-a="again">Reset and deal new roles</button><button class="wide" data-a="new">Change the names</button><button class="line wide" data-a="${st.over?'end':'board'}">Cancel</button>`},
again:()=>`<h2>A new game has started</h2><p>Forget who you were. You have a new letter.</p><button class="hot wide" data-a="card">Show my letter</button>`,
end:()=>{const f=r=>P.findIndex(p=>p.role===r),v=f('V'),g=f('D'),row=(k,x)=>`<div><dt>${k}</dt><dd>${x}</dd></div>`,nm=i=>esc(P[i].name)+(st.dead[i]?' (dead)':'');return`<h2>${st.hit?'Dumbledore found Voldemort':'Voldemort won'}</h2><div class="paper"><dl class="marks">${row('Voldemort',nm(v))}${row('Dumbledore',nm(g))}${P.length%2?row('McGonagall',nm(f('X'))):''}${P[st.named]?row('His guess',esc(P[st.named].name)):''}</dl><h3>The pairs</h3><dl class="marks">${P.map((p,i)=>p.mate>i?row(st.pairs[p.pair]?'Won':'Lost',`${nm(i)}, ${p.who[0]}<br>${nm(p.mate)}, ${P[p.mate].who[0]}`):'').join('')}</dl></div>${S.host&&S.me==null?'<button class="hot wide" data-a="reset">Reset and play again</button>':''}<button class="line wide" data-a="home">Start page</button>`}};
const NAV=['again','card','talk','scan','pick','met','judge','judgeq','over','pair','task','nope','notes','rules','spark','dead','wolf'],FREE=['home','new','join','films'];
let hideT;
function qr(l=link(),t='QR code to join the game'){try{const q=qrcode(0,'L');q.addData(l);q.make();return`<div class="qr">${q.createSvgTag({scalable:true,margin:0,cellSize:4}).replace('<svg','<svg role="img" aria-label="'+t+'"').replaceAll('"white"','"#f3e6c4"').replaceAll('"black"','"#1b1208"')}</div>`}catch{return`<p class="msg">${esc(l)}</p>`}}
function draw(){if(!V[S.v]||!P&&!FREE.includes(S.v)||S.me==null&&NAV.includes(S.v))S.v='home';
 const out=S.me!=null&&st.dead[S.me]&&!st.over;if(out&&NAV.includes(S.v)&&!['dead','notes','rules'].includes(S.v))S.v='dead';if(S.v!=='scan')stopCam();
 const n=NAV.includes(S.v);app.innerHTML=(n?`<div class="top"><span>${esc(me().name)}${st.dead[S.me]?', dead':''}</span><span>${hm(now())}</span></div>`:'')+V[S.v]();
 app.classList.toggle('host',['board','rule','court'].includes(S.v)||S.v==='end'&&S.me==null);nav.hidden=!n;
 const pic=S.v==='rule'?RULES()[S.x.i||0][1]:S.v==='dead'?'grave':S.v==='court'?'guest':innerHeight>innerWidth?'castle-tall':'castle';const u=`url(media/${pic}.jpg)`,b=$('#bg');b.classList.toggle('dim',['rules','notes','new','talk','pick','reset'].includes(S.v));if(b.dataset.u!==u){b.dataset.u=u;b.style.backgroundImage=u}
 const cur={again:'card',scan:'talk',pick:'talk',met:'talk',judge:'card',judgeq:'card',over:'card',spark:'card',wolf:'card',task:'pair',nope:'pair'}[S.v]||S.v;
 nav.innerHTML=(out?[['dead','You are dead'],['rules','Rules']]:[['card','Letter'],['talk','Talk'],['pair','Pair up'],['notes','Notes'],['rules','Rules']]).map(([a,t])=>`<button data-a="${a}" aria-current="${a===cur}">${t}</button>`).join('');
 if(S.v==='new'||S.v==='reset')count();if(S.v==='scan'&&!cam)startCam();if(G&&(hosting()||S.me!=null))dot()}
// after a late game, suggest times that have not passed yet
const nextTimes=()=>{const ago=(mins(hm(now()))-mins(G.e)+1440)%1440,at=m=>hm(Math.ceil((now()+m*60000)/900000)*900000);return ago<480?[at(120),at(60)]:[G.e,G.w]};
const names=()=>$('#names').value.split('\n').map(s=>s.trim()).filter(Boolean);
const guests=()=>S.v==='reset'?G.all:names(),offs=()=>S.v==='reset'?S.x.off:(S.f?.away||[]),
duo=()=>{const l=guests().filter(x=>offs().includes(low(x)));return S.v==='new'&&l.length===2?l:null}, // two who come later can play from the start, as each other's partner
count=()=>{const g=guests(),off=offs(),two=duo(),on2=two&&S.f?.duo,n=g.filter(x=>on2||!off.includes(low(x))).length;if($('#duo'))$('#duo').innerHTML=two?`<p>If you play only once, ${esc(two[0])} and ${esc(two[1])} can be each other’s partner and join when they arrive.</p><button class="wide${on2?'':' line'}" data-a="duo" aria-pressed="${!!on2}">${on2?`${esc(two[0])} and ${esc(two[1])} are partners`:`Make ${esc(two[0])} and ${esc(two[1])} partners`}</button>`:'';$('#here').innerHTML=g.map(x=>{const on=!off.includes(low(x));return`<button data-a="flip" data-n="${esc(x)}" aria-pressed="${on}">${esc(x)}<small>${on?'plays':S.v==='reset'?'not playing':on2?'plays from arrival':'comes later'}</small></button>`}).join('');
 $('#cnt').textContent=n+(n===1?' player. ':' players. ')+(n<MIN?`You need at least ${MIN}.`:n>MAX?`The most is ${MAX}.`:n%2?'An odd number, so one guest has no partner and helps Dumbledore.':'')};
const form=()=>S.f={away:S.f?.away||[],duo:!!S.f?.duo,n:$('#names').value,w:$('#wolf').value,e:$('#end').value};
const voice=new Audio();const say=i=>{if(i===5&&!has(LUPIN))return;voice.src=`media/r${i+1}${i===0&&P.length%2?'x':''}.mp3?v=20`;voice.play().catch(()=>{})},rule=i=>{go('rule',{i});say(i)};
// the big screen must not fall asleep: ask for it, and ask again whenever the computer has let go of it
let lock=null,lockAt=0;const isAwake=()=>!!lock&&!lock.released,awake=async()=>{if(document.hidden||isAwake())return;lockAt=now();try{lock=await navigator.wakeLock?.request('screen')||null;lock?.addEventListener('release',()=>dot())}catch{lock=null}dot()};
// Every deal is random. Of many random deals, take the one that repeats least from the last games on this computer,
// and never make somebody Voldemort who was him in one of the last three.
const PAST='castle-midnight-past';
function fresh(all,off,e=S.f?.e||'23:00',w=S.f?.w||'22:00',two=null){let past=[];try{past=JSON.parse(localStorage.getItem(PAST))||[]}catch{}const mask=maskOf(all,off),n=playing(all,mask),was=past.slice(0,3).map(g=>g.v),last=past[0]?.who||{};let best=null,score=1e9;
 for(let k=0,all_=0;k<80&&all_<20000;all_++){const g={s:Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>b<248?B62[b%62]:'').join('').slice(0,9),e,w,mask,all,n},D=deal(g);if(two&&D[D.find(p=>p.name===two[0]).mate]?.name!==two[1])continue;k++;let x=0;for(const p of D){if(last[low(p.name)]===p.who[0])x++;if(p.role==='V'&&was.includes(low(p.name)))x+=100}if(x<score){score=x;best=[g,D]}if(!x)break}
 const[g,D]=best;try{localStorage.setItem(PAST,JSON.stringify([{v:low(D.find(p=>p.role==='V').name),who:Object.fromEntries(D.map(p=>[low(p.name),p.who[0]]))},...past].slice(0,4)))}catch{}return g}
const started=()=>{ended=false;minute=false;noTower=false;loadLast();replay();save();connect();awake();Film.preload(['murder','happy','wolf','end','end-win','end-lose',...CLOCK.map(m=>'clock-'+m)])};
const A={
 make(){form();const all=names(),two=S.f.duo&&duo(),off=two?[]:S.f.away,n=all.filter(x=>!off.includes(low(x))).length;if(!okN(n)||all.length>30){err=`You need ${MIN} to ${MAX} players.`;return draw()}if(new Set(all.map(low)).size<all.length){err='Two players have the same name. Add a letter.';return draw()}
  G=fresh(all,off,undefined,undefined,two||null);code=enc(G);P=deal(G);log=[];S={v:'rule',f:S.f,x:{i:0},host:true,t0:now()};started();A.intro()},
 reset(){go('reset',{off:G.all.filter(x=>!G.n.includes(x)).map(low)})},
 duo(){S.f.duo=!S.f.duo;save();count()},flip(b){const l=offs(),k=low(b.dataset.n),i=l.indexOf(k);i<0?l.push(k):l.splice(i,1);if(S.v==='new'){S.f??={};S.f.away=l}save();count()},
 later(b){S={v:'away',name:b.dataset.n,f:S.f,seen:{}};go('away');connect()},who2(){S={v:'who',f:S.f};go('who')},
 async again(b){b.disabled=true;if(!okN(G.all.filter(x=>!S.x.off.includes(low(x))).length))return void(b.disabled=false);const f=S.f?{...S.f,away:[...S.x.off]}:S.f,g=fresh(G.all,S.x.off,$('#end').value||G.e,$('#wolf').value||G.w),T=topic(),e=await send('r'+g.s+'-'+g.e.replace(':','')+'-'+g.w.replace(':','')+'-'+g.mask.toString(36));if(!e){b.disabled=false;b.textContent='No connection. Try again';return}
  const prev={T,e:[e.id,e.t,sign(e.m)]};G=g;code=enc(G);P=deal(G);log=[];S={v:'board',f,x:{},host:true,t0:now(),prev};started();go('board')},
 intro(){voice.pause();Film.play('intro',{w:G.w},()=>rule(0))},rules0(){rule(0)},say(){say(S.x.i||0)},rn(){const i=S.x.i||0;if(i<RULES().length-1)rule(i+1);else{voice.pause();go('board');if(!log.length){voice.src='media/r8.mp3?v=20';voice.play().catch(()=>{})}}},rb(){const i=S.x.i||0;i?rule(i-1):A.intro()},
 board(){go('board');connect();awake()},
 async copy(b){try{await navigator.clipboard.writeText(link());b.textContent='Copied'}catch{b.textContent=link()}},
 dojoin(){try{enter($('#jc').value.trim().split('#').pop());go(S.me!=null?'card':'who')}catch{err='That link did not work. Copy the whole link.';draw()}},
 am(b){go('sure',{i:+b.dataset.i})},yes(){const f=S.f;S={v:'card',me:S.x.i,f,seen:{}};replay();go('card');connect();Film.preload(['murder','happy','wolf'])},
 who(){go(S.me!=null?'card':'who')},
 open(){open=true;draw();clearTimeout(hideT);hideT=setTimeout(()=>{if(open){open=false;if(S.v==='card')draw()}},45000)},shut(){open=false;draw()},
 picked(b){meet(+b.dataset.i)},async found(b){b.disabled=true;if(!await send('f'+S.me)){b.disabled=false;b.textContent='No connection. Try again'}},
 judgeq(b){go('judgeq',{i:+b.dataset.i})},async judged(b){b.disabled=true;if(!await send('g'+S.x.i)){b.disabled=false;b.textContent='No connection. Try again'}},
 async nojudge(b){b.disabled=true;if(!await send('g-1')){st.named=-1;finale()}},fE(){ending()},
 press,async same(b){if(!S.x.same)return go('nope');b.disabled=true;if(!await send('w'+me().pair)){b.disabled=false;b.textContent='No connection. Try again'}},diff(){go('pair')},
 async end1(b){if(S.me!=null)return go('card');b.disabled=true;if(!await send('e')){b.disabled=false;b.textContent='No connection. Try again'}},
 fE1(){Film.play('end')},fE2(){Film.play('end-win',{g:'Anna',v:'Anna'})},fE3(){Film.play('end-lose',{g:'Bo',v:'Anna'})},
 menu(){setMenu(!menu);draw()},films(){go('films');loadLast()},fC(){Film.play('clock-60',{e:G?.e})},fL(){if(tw)return;const t=now()+15400,L=()=>t-now();tower(L,23*60,true);voice.src=lastSound||'media/last-minute.mp3?v=20';voice.play().then(()=>{voice.currentTime=60-L()/1000}).catch(()=>{})},fI(){Film.play('intro',{w:G?.w})},fM(){Film.play('murder')},fW(){Film.play('wolf')},fH(){const p=P&&S.me!=null&&me().mate>=0&&st.pairs[me().pair];Film.play('happy',p?{a:me().name,b:P[me().mate].name}:{})}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const a=b.dataset.a;if(S.v==='new'&&a==='home')form();if(S.v==='rule')voice.pause();Object.hasOwn(A,a)?A[a](b):go(a)});
document.addEventListener('input',e=>{if(e.target.id==='notes'){S.notes=e.target.value;save()}if(S.v==='new'){form();count();save()}});
document.addEventListener('keydown',e=>{if(S.v==='rule'&&!Film.busy()){if(e.key==='ArrowRight')A.rn();if(e.key==='ArrowLeft')A.rb()}});
let away=0;document.addEventListener('visibilitychange',()=>{if(document.hidden){away=now();return}if(G){if(now()-away>8000||!up().length)connect();if(hosting())awake()}tick();next()});
// the full moon rises on the big screen for all, and quietly on the werewolf's own phone
let moon=null,ended=false;
// when the time is up, the big screen ends the game by itself
const endsAt=()=>{const d=new Date(S.t0),[h,m]=G.e.split(':');d.setHours(h,m,0,0);if(d<=S.t0)d.setDate(d.getDate()+1);return+d};
let minute=false,wasLast=false,lastSound='',lastFilm='',tw=null,noTower=false;
function loadLast(){for(const[k,set]of[['mp3',u=>lastSound=u],['mp4',u=>lastFilm=u]])if(!(k==='mp3'?lastSound:lastFilm))fetch(`media/last-minute.${k}?v=20`).then(r=>r.ok?r.blob():0).then(b=>{if(b)set(URL.createObjectURL(b))}).catch(()=>{})}
// In the last minute the clock tower fills the big screen. It lies under the films, so that a found pair or a death can still be shown.
function tower(left,end,demo){const el=document.createElement('div');el.id='tower';el.innerHTML=`<div class="pic"><video muted playsinline preload="auto" poster="media/tower.jpg?v=20"></video><svg class="hands" viewBox="-100 -100 200 200" aria-hidden="true"><path d="M-3 16L-2.6-28C-10-35-8-42 0-57C8-42 10-35 2.6-28L3 16Z"/><path d="M-2.2 20L-1.6-60C-6-65-4.5-72 0-90C4.5-72 6-65 1.6-60L2.2 20Z"/><path class="sec" d="M-1.5 26L-.7-92L.7-92L1.5 26Z"/><circle r="6"/><circle r="2.4" class="pin"/></svg></div><b class="num" role="timer"></b><button class="skip line">${demo?'Stop':'Show the QR code'}</button>`;document.body.append(el);
 const v=el.querySelector('video'),num=el.querySelector('.num'),[a,b,c]=el.querySelectorAll('path'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let raf=0,last=-1;v.muted=true;v.src=lastFilm||'media/last-minute.mp4?v=20';v.play().then(()=>{v.currentTime=Math.max(0,60-left()/1000)}).catch(()=>{});
 const close=()=>{cancelAnimationFrame(raf);v.pause();el.remove();tw=null;if(demo)voice.pause()};tw={demo,close};el.querySelector('button').onclick=()=>{if(!demo)noTower=true;close()};
 const loop=()=>{const L=Math.max(0,left()),n=Math.ceil(L/1000),big=n<=10,f=n-L/1000,at=end-L/60000;if(demo&&L<=0)return close();
  if(n!==last){last=n;num.textContent=n||'';num.classList.toggle('big',big);if(!calm){const m=big?'translate(-50%,-50%)':'translate(-50%,0)';num.animate(big?[{transform:m+' scale(1.55)',opacity:0},{transform:m,opacity:1,offset:.16},{transform:m,opacity:1,offset:.72},{transform:m+' scale(.9)',opacity:.15}]:[{transform:m+' scale(1.14)'},{transform:m}],{duration:big?990:320,easing:'ease-out'})}}
  a.setAttribute('transform',`rotate(${at/2%360})`);b.setAttribute('transform',`rotate(${at*6%360})`);const k=Math.min(1,f/.13);c.setAttribute('transform',`rotate(${(59-n+k*(2-k))*6})`);raf=requestAnimationFrame(loop)};loop()}
// the last minute has its own sound on the big screen: it ticks, and counts down from ten
function lastMinute(){const go_=()=>{if(st.over||!lastMin())return;countdown();voice.src=lastSound||'media/last-minute.mp3?v=20';voice.play().then(()=>{voice.currentTime=(60000-leftMs())/1000}).catch(()=>{})};minute=true;setTimeout(go_,Math.max(0,leftMs()-60000)+5)}
function countdown(){const L=leftMs(),big=hosting()&&S.me==null,k=Math.ceil(L/60000),e=$('#left');if(e){e.textContent=leftText();e.classList.toggle('hot',lastMin())}
 if(lastMin()!==wasLast){wasLast=lastMin();if(big)refresh()}
 const on=big&&S.v==='board'&&lastMin()&&!noTower;if(on&&!tw)tower(()=>leftMs(),mins(G.e));if(!on&&tw&&!tw.demo)tw.close();
 if(big&&S.v!=='rule'&&L<=61500&&L>1500&&!minute)lastMinute();if(L>62000)minute=false;
 if(S.me==null&&!big||S.v==='rule')return;const m=CLOCK.find(m=>m===k);if(CLOCK.includes(k-2))Film.preload(['clock-'+(k-2)]);
 // no countdown film when the moon rises in the same minute, and none that comes too late
 if(m&&!(has(LUPIN)&&G.w===hm(now())))news('left'+m,()=>{if(Math.abs(Math.ceil(leftMs()/60000)-m)<2)Film.play('clock-'+m,{auto:1,e:G.e},next)})}
function tick(){if(!P||!st)return;if(st.over&&tw&&!tw.demo)tw.close();if(st.over&&minute){minute=false;voice.pause()}if(hosting()&&S.me==null&&!isAwake()&&now()-lockAt>5000)awake();settle();if(st.over)return;countdown();if(S.host&&S.me==null&&S.t0&&!ended&&now()>=endsAt()&&now()-endsAt()<1800000){ended=true;send('e').then(e=>{if(!e)ended=false})}const w=wolfAt(now());if(w&&moon===false&&has(LUPIN)&&!st.over&&(S.me!=null||hosting()))news('moon',()=>Film.play('wolf',{auto:1,w:G.w},next));moon=w;
 if(w&&S.me!=null&&me().role==='L'&&!st.dead[S.me]&&!(S.seen?.wolf))news('wolf',()=>go('wolf'));const c=$('.top span:last-child');if(c){c.textContent=lastMin()?leftText():hm(now());c.classList.toggle('hot',lastMin())}}
setInterval(tick,1000);
function enter(h){const g=dec(h);if(h!==code){G=g;P=deal(g);code=h;log=[];S={v:'who',f:S.f}}replay();save()}
addEventListener('hashchange',()=>{const o=readTalk(location.hash);if(o!=null&&S.me!=null){history.replaceState(null,'',location.pathname+location.search);if(!st.dead[S.me])meet(o);return}const h=location.hash.slice(1);if(h.length>19&&h!==code)try{enter(h);draw()}catch{}});
const start=d=>{let s=null;try{s=JSON.parse(localStorage.getItem(KEY));if(!s){const o=JSON.parse(localStorage.getItem('castle-midnight-5')||localStorage.getItem('castle-midnight-4')||localStorage.getItem('castle-midnight-3')||localStorage.getItem('castle-midnight-2'));if(o?.S?.f?.n)s={S:{v:'home',f:{n:o.S.f.n}}}}}catch{}s=d?.S?d:s;try{if(s?.code){G=dec(s.code);P=deal(G);code=s.code;log=s.log||[]}S=s?.S||S}catch{}
 const asked=/^#t\d+-/.test(location.hash),talkTo=asked&&S.me!=null?readTalk(location.hash):null;if(asked)history.replaceState(null,'',location.pathname+location.search);const h=location.hash.slice(1);if(h.length>19)try{const was=code;enter(h);if(S.me==null&&!(was===h&&(S.host||S.name)))S.v='who'}catch{}
 if(G&&!st)replay();if(['wait','task'].includes(S.v))S.v='pair';if(S.v==='reset')S.v='board';if(['scan','pick','met'].includes(S.v))S.v='talk';if(st?.over){if(S.me!=null)S.v=S.v==='end'?'end':judge()?'judge':'over';else if(S.host&&S.v!=='end')S.v=st.named!=null||lostD()?'end':'court'}draw();if(G)connect();if(S.me!=null)Film.preload(['murder','happy','wolf']);booting=false;if(S.host&&S.me==null)loadLast();tick();
 next();if(talkTo!=null){if(S.me!=null&&!st.over&&!st.dead[S.me])meet(talkTo)}else if(asked){go('join');err='First scan the code on the big screen.';draw()}};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({code,S,log}));hot?.ready?hot.ready(start):start(hot?.data);
}
