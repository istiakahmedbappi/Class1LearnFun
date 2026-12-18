/* Shared helpers for the Learn with Fun pages (same saved progress as index.html) */
"use strict";
/* players: each child's progress is saved under their own name */
const PLAYER=localStorage.getItem('lwf-player')||'';
const KEY='lwf-v1'+(PLAYER?':'+PLAYER:'');
const S=Object.assign({lang:'bn',sound:true,voice:true,stars:0,games:{},diff:'mid'},JSON.parse(localStorage.getItem(KEY)||'{}'));
const players=()=>{try{return JSON.parse(localStorage.getItem('lwf-players')||'[]')}catch(e){return[]}};
function setPlayer(name){name=String(name||'').trim().slice(0,20);if(!name)return;const list=players();
  if(!list.includes(name)){if(!list.length&&!localStorage.getItem('lwf-v1:'+name)&&localStorage.getItem('lwf-v1'))localStorage.setItem('lwf-v1:'+name,localStorage.getItem('lwf-v1'));list.push(name);localStorage.setItem('lwf-players',JSON.stringify(list))}
  localStorage.setItem('lwf-player',name);location.reload()}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const t=(bn,en)=>S.lang==='bn'?bn:en;
const BD='০১২৩৪৫৬৭৮৯';
const n=x=>S.lang==='bn'?String(x).replace(/[0-9]/g,d=>BD[d]):String(x);
const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const bi=p=>`${t(p[0],p[1])}<small>${t(p[1],p[0])}</small>`;
const TIGER='<circle cx="26" cy="28" r="17" fill="#ef6c00"/><circle cx="94" cy="28" r="17" fill="#ef6c00"/><circle cx="26" cy="28" r="8" fill="#ffe0b2"/><circle cx="94" cy="28" r="8" fill="#ffe0b2"/><circle cx="60" cy="64" r="46" fill="#ff9800"/><path d="M60 18v14M48 20l3 12M72 20l-3 12M16 58h14M16 70h12M104 58H90M104 70H92" stroke="#3e2723" stroke-width="5" stroke-linecap="round"/><ellipse cx="60" cy="86" rx="27" ry="19" fill="#fff8e1"/><circle cx="43" cy="58" r="7" fill="#3e2723"/><circle cx="77" cy="58" r="7" fill="#3e2723"/><circle cx="45" cy="56" r="2.5" fill="#fff"/><circle cx="79" cy="56" r="2.5" fill="#fff"/><path d="M53 75h14l-7 8z" fill="#3e2723"/><path d="M60 83c0 6-5 9-10 7M60 83c0 6 5 9 10 7" stroke="#3e2723" stroke-width="3" fill="none" stroke-linecap="round"/>';

/* sound + voice */
let ac=null;
function beep(fs,dur=.12,type='sine'){if(!S.sound)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const t0=ac.currentTime;fs.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;const s=t0+i*dur;g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(type==='sine'?.32:.2,s+.015);g.gain.exponentialRampToValueAtTime(.0001,s+dur);o.connect(g);g.connect(ac.destination);o.start(s);o.stop(s+dur+.03)})}catch(e){}}
const sfx={ok:()=>{beep([784,1047,1568],.09);setTimeout(()=>beep([2093],.18),280)},bad:()=>beep([392,311],.18),win:()=>beep([523,659,784,1047],.15),tap:()=>beep([520],.05),pop:()=>beep([900,1300],.05,'square')};
let voices=[];function loadV(){try{voices=speechSynthesis.getVoices()}catch(e){}}
if('speechSynthesis' in window){loadV();speechSynthesis.onvoiceschanged=loadV}
/* natural-sounding voices first: neural/online voices (Edge, Windows, Android network voices), then Google, then the rest */
const NICE={bn:/nabanita|pradeep|tanishaa|bashkar|ban-network|bn-bd-x/i,en:/\bana\b|jenny|aria|emma|ava|ana online|samantha|tpf|tpc|iol|sfg/i};
function vScore(v,lang){const nm=v.name||'',l=(v.lang||'').toLowerCase();return(/natural|neural|online|wavenet|studio|premium|enhanced|network/i.test(nm+' '+(v.voiceURI||''))?8:0)+(NICE[lang].test(nm+' '+(v.voiceURI||''))?4:0)+(/google/i.test(nm)?3:0)+(lang==='bn'&&/bd/.test(l)?2:0)+(lang==='en'&&/us|gb|in/.test(l)?1:0)+(v.localService===false?1:0)}
const isNet=v=>v.localService===false||/network|online/i.test((v.name||'')+' '+(v.voiceURI||''));
const OFF=()=>navigator.onLine===false;
function bestVoice(lang){let vs=voices.filter(v=>v.lang&&v.lang.toLowerCase().replace('_','-').startsWith(lang));if(OFF()&&vs.some(v=>!isNet(v)))vs=vs.filter(v=>!isNet(v));if(!vs.length)return null;
  const want=localStorage.getItem('lwf-voice-'+lang);const mine=want&&vs.find(v=>v.name===want);if(mine)return mine;return vs.sort((a,b)=>vScore(b,lang)-vScore(a,lang))[0]}
const isNatural=v=>!!v&&/natural|neural|online|wavenet|network/i.test(v.name+' '+(v.voiceURI||''));
const vRate=(lang,v)=>(+localStorage.getItem('lwf-rate')||1)*(isNatural(v)?(lang==='bn'?.92:.95):(lang==='bn'?.85:.88));
/* Android app: the phone's own voices */
let NVOICES=[];
function nVoice(lang){if(!NVOICES.length)return undefined;const want=localStorage.getItem('lwf-voice-'+lang);let best=-1,bs=-1;
  NVOICES.forEach((v,i)=>{const l=(v.lang||'').toLowerCase().replace('_','-');if(!l.startsWith(lang))return;if(OFF()&&isNet(v)&&NVOICES.some(x=>!isNet(x)&&(x.lang||'').toLowerCase().replace('_','-').startsWith(lang)))return;if(want&&(v.name===want||v.voiceURI===want)){best=i;bs=999;return}const sc=vScore(v,lang);if(sc>bs){bs=sc;best=i}});return best<0?undefined:best}
document.addEventListener('DOMContentLoaded',()=>{const N=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.TextToSpeech;if(N&&N.getSupportedVoices)N.getSupportedVoices().then(r=>{NVOICES=(r&&r.voices)||[]}).catch(()=>{})});
const hasBnVoice=()=>!!(window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.TextToSpeech)||!!bestVoice('bn');
const NB='(?<![ঀ-৿])',NA='(?![ঀ-৿])';
const FIX_BN=[[/[×✕]/g,' গুণ '],[/÷/g,' ভাগ '],[/(\S)\s*[−–]\s*(\S)/g,'$1 বিয়োগ $2'],[/\+/g,' যোগ '],[/=\s*\?/g,' সমান কত'],[/=/g,' সমান '],[/>/g,' বড় '],[/</g,' ছোট '],[/৳\s*/g,''],[/\?/g,'?'],
 [new RegExp(NB+'বর্গ কিমি'+NA,'g'),'বর্গকিলোমিটার'],[new RegExp(NB+'কিমি'+NA,'g'),'কিলোমিটার'],[new RegExp(NB+'সেমি'+NA,'g'),'সেন্টিমিটার'],[new RegExp(NB+'মিমি'+NA,'g'),'মিলিমিটার'],[new RegExp(NB+'মিলি'+NA,'g'),'মিলিলিটার'],[new RegExp(NB+'কেজি'+NA,'g'),'কেজি'],
 [/১ম/g,'প্রথম'],[/২য়/g,'দ্বিতীয়'],[/৩য়/g,'তৃতীয়'],[/৪র্থ/g,'চতুর্থ'],[/৫ম/g,'পঞ্চম'],[/৬ষ্ঠ/g,'ষষ্ঠ'],[/৭ম/g,'সপ্তম'],[/৮ম/g,'অষ্টম'],[/৯ম/g,'নবম'],[/১০ম/g,'দশম'],
 [/([০-৯]+):([০-৯]{2})/g,'$1টা $2 মিনিট'],[/ডি\.সি\./g,'ডিসি']];
const FIX_EN=[[/[×✕]/g,' times '],[/÷/g,' divided by '],[/(\S)\s*[−–]\s*(\S)/g,'$1 minus $2'],[/\+/g,' plus '],[/=\s*\?/g,' equals what'],[/=/g,' equals '],[/>/g,' is greater than '],[/</g,' is less than '],[/৳\s*(\d+)/g,'$1 taka'],
 [/\bkm²/g,'square kilometres'],[/(\d)\s*km\b/g,'$1 kilometres'],[/(\d)\s*cm\b/g,'$1 centimetres'],[/(\d)\s*mm\b/g,'$1 millimetres'],[/(\d)\s*kg\b/g,'$1 kilograms'],[/(\d)\s*g\b/g,'$1 grams'],[/(\d)\s*ml\b/g,'$1 millilitres'],[/(\d)\s*L\b/g,'$1 litres'],[/\bcm\b/g,'centimetres'],[/\bmm\b/g,'millimetres'],[/\bkg\b/g,'kilograms'],[/\bml\b/g,'millilitres']];
function cleanSpeech(txt,lang){let s=String(txt).replace(/<[^>]+>/g,' ').replace(/\p{Extended_Pictographic}|️|‍/gu,' ');(lang==='bn'?FIX_BN:FIX_EN).forEach(([a,b])=>{s=s.replace(a,b)});return s.replace(/\s+/g,' ').trim()}
let SAYQ=false;
const NTTS=()=>window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.TextToSpeech;
let nttsQ=Promise.resolve();
let BN_NATIVE_OK=true;
function say(bn,en,opt={}){if(!S.voice)return;const N=NTTS();
  if(N){let lang=opt.lang||S.lang;if(lang==='bn'&&!BN_NATIVE_OK)lang='en';const txtBn=cleanSpeech(bn,'bn'),txtEn=cleanSpeech(en,'en');const rate=(opt.rate||1)*(+localStorage.getItem('lwf-rate')||1)*(lang==='bn'?.9:.95),pitch=opt.pitch||1;const vb=nVoice('bn'),ve=nVoice('en');
    if(!SAYQ){try{N.stop()}catch(e){}nttsQ=Promise.resolve()}
    const en1=()=>N.speak({text:txtEn,lang:'en-US',voice:ve,rate,pitch,volume:1}).catch(()=>N.speak({text:txtEn,lang:'en-US',rate,pitch,volume:1})).catch(()=>N.speak({text:txtEn,rate,pitch,volume:1}).catch(()=>{}));
    nttsQ=nttsQ.then(()=>lang==='bn'?N.speak({text:txtBn,lang:'bn-BD',voice:vb,rate,pitch,volume:1}).catch(()=>N.speak({text:txtBn,lang:'bn-BD',rate,pitch,volume:1})).catch(()=>N.speak({text:txtBn,lang:'bn-IN',rate,pitch,volume:1})).catch(()=>{BN_NATIVE_OK=false;return en1()}):en1());return}
  if(!('speechSynthesis' in window))return;
  try{const ss=speechSynthesis;let lang=opt.lang||S.lang,txt=lang==='bn'?bn:en;if(!voices.length)loadV();let v=bestVoice(lang);if(lang==='bn'&&!v){lang='en';txt=en;v=bestVoice('en')}
  txt=cleanSpeech(txt,lang);const parts=txt.split(/(?<=[।.!?])\s+/).filter(x=>x.trim());if(!parts.length)return;
  const mk=(pt,voice)=>{const u=new SpeechSynthesisUtterance(pt);if(voice){u.voice=voice;u.lang=voice.lang}else u.lang=lang==='bn'?'bn-BD':'en-US';u.rate=(opt.rate||1)*vRate(lang,voice);u.pitch=opt.pitch||1;u.volume=1;
    /* a voice that fails (e.g. an online voice with no internet): try again with a local voice */
    u.onerror=e=>{if(voice&&e.error!=='interrupted'&&e.error!=='canceled'){const loc=voices.find(x=>x.localService&&x.lang.toLowerCase().startsWith(lang))||null;if(loc!==voice)ss.speak(mk(pt,loc))}};return u};
  const go=()=>{try{ss.resume()}catch(e){}parts.forEach(pt=>ss.speak(mk(pt,v)))};
  /* Chrome can drop a speak() that comes right after cancel(), so wait a moment */
  if(!SAYQ&&(ss.speaking||ss.pending)){ss.cancel();setTimeout(go,80)}else go()}catch(e){}}
/* browsers only allow speech after the first tap: unlock it then */
(function(){const unlock=()=>{try{if('speechSynthesis' in window&&!NTTS()){loadV();const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u);speechSynthesis.resume()}}catch(e){}
  document.removeEventListener('pointerdown',unlock,true);document.removeEventListener('keydown',unlock,true)};
  document.addEventListener('pointerdown',unlock,true);document.addEventListener('keydown',unlock,true);
  /* Chrome on Windows sometimes gets stuck in a paused state */
  setInterval(()=>{try{if('speechSynthesis' in window&&!speechSynthesis.speaking)speechSynthesis.resume()}catch(e){}},5000)})();
function hush(){try{const N=NTTS();if(N)N.stop();else speechSynthesis.cancel()}catch(e){}}

/* feedback */
let buddyT;
function buddy(txt,kind){let b=$('#buddy');if(!b){b=document.createElement('div');b.id='buddy';b.className='buddy';b.innerHTML=`<svg viewBox="0 0 120 120">${TIGER}</svg><span></span>`;document.body.appendChild(b)}b.querySelector('span').textContent=txt;b.className='buddy show '+kind;clearTimeout(buddyT);buddyT=setTimeout(()=>b.className='buddy',Math.max(1500,txt.length*55))}
function confetti(){const e=['⭐','🎉','🌸','✨','🎈'];for(let i=0;i<22;i++){const s=document.createElement('span');s.className='conf';s.textContent=pick(e);s.style.left=rand(0,96)+'vw';s.style.animationDelay=(Math.random()*.6)+'s';document.body.appendChild(s);setTimeout(()=>s.remove(),2600)}}

/* question UI */
function head(st,bn,en,extra=''){const other=S.lang==='bn'?en:bn;st.innerHTML=`<div class="qbar"><button class="spk" aria-label="listen">🔊</button><div><div class="qtext">${S.lang==='bn'?String(bn).replace(/(^|>)([^<]*)/g,(m,x,y)=>x+n(y)):en}</div><div class="qsub">${other}</div></div></div>${extra}`;const go=()=>say(bn,en);st.querySelector('.spk').onclick=go;setTimeout(go,250)}
function choice(st,api,o){head(st,o.bn,o.en,`<div class="visual">${o.visual||''}</div><div class="opts"></div>`);const box=st.querySelector('.opts');
  o.options.forEach(v=>{const b=document.createElement('button');b.className='opt';b.innerHTML=o.render?o.render(v):n(v);
    b.onclick=()=>{if(String(v)===String(o.answer)){b.classList.add('right');box.querySelectorAll('.opt').forEach(x=>x.disabled=true);burstAt(b);api.ok();if(o.onRight){SAYQ=true;try{o.onRight()}finally{SAYQ=false}}}else{b.classList.add('wrong');b.disabled=true;api.bad(o.hint)}};box.appendChild(b)});
  if(o.small)box.querySelectorAll('.opt').forEach(b=>b.style.fontSize=o.small)}

/* quiz engine: QUIZ = {id:{ic,bn,en,c,make(stage,api)}} ; host element must contain #qzMenu, #qzPlay */
const GOOD=[['দারুণ!','Great!'],['সাবাশ!','Well done!'],['চমৎকার!','Super!'],['ঠিক হয়েছে!','Correct!']];
/* friendly words, with the child's name (or "bondhu") */
const CHEER=[['গুড!','Good!'],['ভেরি গুড!','Very good!'],['সুপার!','Super!'],['ফ্যান্টাস্টিক!','Fantastic!'],['ব্রাভো!','Bravo!'],['অসাধারণ!','Amazing!'],['দারুণ!','Great!'],['এক্সেলেন্ট!','Excellent!'],['সাবাশ!','Well done!'],['আয়াতাস্টিক!','Ayatastic!'],['ওয়াও!','Wow!'],['পারফেক্ট!','Perfect!']];
const OOPS=[['আবার চেষ্টা করো!','Try again!'],['তুমি পারবে!','You can do it!'],['প্রায় হয়ে গেছে!','Almost there!'],['আরেকবার!','One more try!'],['হাল ছেড়ো না!','Don\'t give up!'],['চিন্তা নেই, আবার!','No worries, again!']];
let lastCh=-1,lastOo=-1;
function pickNew(a,last){let i=rand(0,a.length-1);if(a.length>1&&i===last)i=(i+1)%a.length;return i}
const nameFill=p=>[p[0].split('{n}').join(PLAYER||'বন্ধু'),p[1].split('{n}').join(PLAYER||'friend')];
const who=()=>PLAYER||t('বন্ধু','friend');
/* activity log for the parents' report: time, right and wrong per activity */
const PAGE=(location.pathname.split('/').pop()||'index.html').replace('.html','')||'index';
let LOGKEY=PAGE,LOGNAME=null;
function setLog(key,name){LOGKEY=key;LOGNAME=name||null}
function logEnt(){S.log=S.log||{};const L=S.log[LOGKEY]||(S.log[LOGKEY]={ok:0,bad:0,sec:0});if(LOGNAME)L.n=LOGNAME;else if(!L.n){const tt=document.title.split(' · ');L.n=[tt[0],tt[1]||tt[0]]}return L}
function logHit(ok){try{const L=logEnt();ok?L.ok++:L.bad++;L.last=Date.now();save()}catch(e){}}
function cheer(){logHit(true);lastCh=pickNew(CHEER,lastCh);const p=CHEER[lastCh];buddy(t(...p)+' '+who()+' ⭐','ok');say(p[0],p[1],{rate:1,pitch:1.25})}
function oops(hint){logHit(false);lastOo=pickNew(OOPS,lastOo);const p=OOPS[lastOo];buddy(t(...p)+' '+who()+(hint?' · '+hint:' 💪'),'no');say(p[0],p[1],{rate:.95,pitch:1.1})}
/* tap fun: every button bounces and sparkles */
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function sparkle(x,y,k=7,em=['✨','⭐','💫','🌟']){if(calm())return;for(let i=0;i<k;i++){const s=document.createElement('span');s.className='spark';s.textContent=pick(em);const a=Math.PI*2*i/k+Math.random()*.6,d=34+Math.random()*44;s.style.left=x+'px';s.style.top=y+'px';s.style.setProperty('--dx',(Math.cos(a)*d).toFixed(0)+'px');s.style.setProperty('--dy',(Math.sin(a)*d).toFixed(0)+'px');document.body.appendChild(s);setTimeout(()=>s.remove(),800)}}
function burstAt(el){const r=el.getBoundingClientRect();sparkle(r.left+r.width/2,r.top+r.height/2,14,['⭐','🌟','✨','🎉'])}
document.addEventListener('pointerdown',e=>{const el=e.target.closest&&e.target.closest('button,a,.opt,.card,.pcard,.ob,.ctry,.pin,[data-v],[data-g]');if(!el)return;
  if(!(el instanceof SVGElement)&&!el.disabled){el.classList.remove('tapfx');void el.offsetWidth;el.classList.add('tapfx');setTimeout(()=>el.classList.remove('tapfx'),420)}
  sparkle(e.clientX,e.clientY)},{passive:true});
let Q=null;
const DIFF={easy:['সহজ','Easy',3],mid:['মাঝারি','Medium',4],hard:['কঠিন','Hard',6]};
const OPTN=()=>DIFF[S.diff||'mid'][2];const HARD=()=>S.diff==='hard';
function quizMenu(QUIZ,box){box.innerHTML=`<div class="diffbar">${t('কঠিনতা','Difficulty')}: ${Object.entries(DIFF).map(([k,d])=>`<button data-d="${k}" class="${(S.diff||'mid')===k?'on':''}">${k==='easy'?'🙂':k==='mid'?'😎':'🔥'} ${t(d[0],d[1])}</button>`).join('')}</div><div class="grid">${Object.entries(QUIZ).map(([id,g])=>{const s=S.games[id]||{best:0};return `<button class="card" style="--c:${g.c}" data-q="${id}"><span class="ic">${g.ic}</span><span class="nm">${t(g.bn,g.en)}</span><span class="st">${'⭐'.repeat(s.best||0)}${'☆'.repeat(3-(s.best||0))}</span></button>`}).join('')}</div>`;
  box.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>startQuiz(QUIZ,b.dataset.q,box));box.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{S.diff=b.dataset.d;save();sfx.tap();quizMenu(QUIZ,box)})}
function startQuiz(QUIZ,id,menuBox){if(Q)clearTimeout(Q.timer);setLog(PAGE+':'+id,[QUIZ[id].ic+' '+QUIZ[id].bn,QUIZ[id].ic+' '+QUIZ[id].en]);Q={id,g:QUIZ[id],i:0,total:HARD()?10:8,score:0,res:[],QUIZ,menuBox};menuBox.innerHTML=`<div class="top" style="position:static"><button class="ibtn" id="qzBack">⬅️</button><div class="prog" id="qzProg"></div></div><div id="qzStage"></div>`;gameClock(menuBox.querySelector('.top'));$('#qzBack').onclick=()=>{clearTimeout(Q.timer);hush();quizMenu(QUIZ,menuBox)};qNext()}
function qNext(){if(Q.i>=Q.total)return qFinish();Q.first=true;Q.busy=false;$('#qzProg').innerHTML=Array.from({length:Q.total},(_,i)=>`<i class="${i<Q.i?(Q.res[i]?'d':'x'):i===Q.i?'c':''}"></i>`).join('');
  const api={ok(){if(Q.busy)return;Q.busy=true;sfx.ok();cheer();if(Q.first)Q.score++;Q.res[Q.i]=Q.first;Q.timer=setTimeout(()=>{Q.i++;qNext()},1600)},bad(m){Q.first=false;sfx.bad();oops(m)}};
  Q.g.make($('#qzStage'),api)}
function qFinish(){stopClock();const sc=Q.score,stars=sc>=Q.total-1?3:sc>=Q.total-3?2:1;const st=S.games[Q.id]||(S.games[Q.id]={best:0,level:1,plays:0});st.plays=(st.plays||0)+1;st.best=Math.max(st.best||0,stars);S.stars+=stars;save();sfx.win();confetti();
  const nm=PLAYER?' '+PLAYER:'';const ttl=(stars===3?t('অসাধারণ','Amazing'):stars===2?t('খুব ভালো','Very good'):t('ভালো চেষ্টা','Good try'))+nm+'!';
  $('#qzStage').innerHTML=`<div class="center"><svg viewBox="0 0 120 120" style="width:110px">${TIGER}</svg><h1>${ttl}</h1><div class="bigstars">${[1,2,3].map(i=>`<span style="animation-delay:${i*.2}s">${i<=stars?'⭐':'☆'}</span>`).join('')}</div><p>${t(`${n(Q.total)}টির মধ্যে ${n(sc)}টি প্রথমবারেই ঠিক!`,`${sc} of ${Q.total} right on the first try!`)}<br>⏱️ ${timeTaken()}</p><div class="btnrow"><button class="bbtn g" id="qzAgain">${t('🔁 আবার খেলি','🔁 Play again')}</button><button class="bbtn" id="qzMenu2">${t('🎮 অন্য খেলা','🎮 Other games')}</button></div></div>`;
  $('#qzProg').innerHTML='';say(ttl,ttl);$('#qzAgain').onclick=()=>startQuiz(Q.QUIZ,Q.id,Q.menuBox);$('#qzMenu2').onclick=()=>quizMenu(Q.QUIZ,Q.menuBox)}

/* page chrome: top bar with home, title, language */
function chrome(titleBn,titleEn,onLang){const bar=$('#bar');const draw=()=>{document.documentElement.lang=S.lang;bar.innerHTML=`<a class="ibtn" href="index.html" aria-label="home" style="text-decoration:none">🏠</a><div class="grow"><b style="font-size:1.1rem">${t(titleBn,titleEn)}</b></div><div class="pill">⭐ ${n(S.stars)}</div><div class="lang"><button data-l="bn" class="${S.lang==='bn'?'on':''}">বাংলা</button><button data-l="en" class="${S.lang==='en'?'on':''}">EN</button></div>`;bar.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{S.lang=b.dataset.l;save();draw();onLang&&onLang()})};draw();return draw}
function tabs(defs,onShow){const box=$('#tabs');let cur=null;const draw=()=>{box.innerHTML=defs.map(d=>`<button data-tab="${d.id}" class="${d.id===cur?'on':''}">${d.ic} ${t(d.bn,d.en)}</button>`).join('');box.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>go(b.dataset.tab))};
  const go=id=>{cur=id;const d=defs.find(x=>x.id===id)||defs[0];setLog(PAGE+':'+d.id,[d.ic+' '+d.bn,d.ic+' '+d.en]);hush();draw();$$('.pane').forEach(p=>p.classList.toggle('on',p.id==='pane-'+id));onShow(id);window.scrollTo(0,0)};const h=location.hash.slice(1);go(defs.some(d=>d.id===h)?h:defs[0].id);return{go,draw,get cur(){return cur}}}
const img=(k,cls='',alt='')=>`<img src="images/photos/${k}.jpg" class="${cls}" alt="${alt}" loading="lazy" onerror="this.style.display='none'">`;

/* pick k wrong answers + the right one, k from difficulty */
const withOpts=(ans,pool)=>shuffle([ans,...shuffle(pool.filter(x=>String(x)!==String(ans))).slice(0,OPTN()-1)]);
/* developer credit */
function credit(){if($('#credit'))return;const f=document.createElement('footer');f.id='credit';f.className='credit-foot';f.innerHTML=`${t('তৈরি করেছেন','Developed by')} <b>Istiak Ahmed Bappi</b> · <a href="mailto:istiakbappi@gmail.com">istiakbappi@gmail.com</a>`;document.body.appendChild(f)}
document.addEventListener('DOMContentLoaded',credit);
/* visit counter (abacus.jasoncameron.dev: free, no sign-up, sends no personal data) */
(function(){const NS='class1learnfun',API='https://abacus.jasoncameron.dev/';
 const get=k=>fetch(API+'get/'+NS+'/'+k).then(r=>r.ok?r.json():{value:0}).then(j=>j.value||0);
 const hit=k=>fetch(API+'hit/'+NS+'/'+k).then(r=>r.json()).then(j=>j.value||0);
 function paint(v,u){const txt=t(`👀 মোট ${n(v)} বার খেলা হয়েছে · 👨‍👩‍👧 ${n(u)} জন ব্যবহারকারী`,`👀 Played ${v} times · 👨‍👩‍👧 ${u} users`);
  document.querySelectorAll('.visitCount').forEach(e=>{e.textContent=txt;e.style.display=''})}
 function msg(x){document.querySelectorAll('.visitCount').forEach(e=>{e.textContent=x;e.style.display=''})}
 function run(){let f=document.getElementById('credit');
  if(f&&!f.querySelector('.visitCount')){const d=document.createElement('div');d.className='visitCount';f.appendChild(d)}
  const c0=JSON.parse(localStorage.getItem('lwf-vc')||'null');if(c0)paint(c0[0],c0[1]);else msg(t('👀 ভিজিট গোনা হচ্ছে…','👀 Counting visits…'));
  const first=!localStorage.getItem('lwf-counted'),sess=!sessionStorage.getItem('lwf-visit');
  Promise.all([sess?hit('visits'):get('visits'),first?hit('users'):get('users')]).then(([v,u])=>{
   if(sess)sessionStorage.setItem('lwf-visit','1');if(first)localStorage.setItem('lwf-counted','1');
   localStorage.setItem('lwf-vc',JSON.stringify([v,u]));paint(v,u)}).catch(()=>{if(!c0)msg(t('👀 ইন্টারনেট চালু থাকলে ভিজিট সংখ্যা দেখা যাবে','👀 Connect to the internet to see visits'))})}
 document.addEventListener('DOMContentLoaded',()=>setTimeout(run,300))})();

/* game clock: shows how long the current game has been running */
let GCLK=null,GSEC=0;
function gameClock(host){clearInterval(GCLK);if(!host)return;host.querySelectorAll('.gclock').forEach(x=>x.remove());const el=document.createElement('div');el.className='pill gclock';host.appendChild(el);const t0=Date.now();
  const f=()=>{if(!el.isConnected){clearInterval(GCLK);return}GSEC=Math.floor((Date.now()-t0)/1000);el.textContent='⏱️ '+n(Math.floor(GSEC/60))+':'+n(String(GSEC%60).padStart(2,'0'))};f();GCLK=setInterval(f,1000)}
const stopClock=()=>clearInterval(GCLK);
const timeTaken=()=>t(`সময় লেগেছে ${n(Math.floor(GSEC/60))} মিনিট ${n(GSEC%60)} সেকেন্ড`,`Time taken: ${Math.floor(GSEC/60)} min ${GSEC%60} sec`);
/* play timer: counts today's play time on every page; friendly break warning after 15 minutes */
(function(){const day=new Date().toISOString().slice(0,10),K='lwf-time:'+day,KW='lwf-warn:'+day;
 let sec=+localStorage.getItem(K)||0;const LIMIT=15*60;
 const fmt=s=>n(Math.floor(s/60))+':'+n(String(s%60).padStart(2,'0'));
 function pill(){let p=document.getElementById('playClock');if(!p){p=document.createElement('div');p.id='playClock';p.title='Play time today';document.body.appendChild(p)}
  p.textContent='⏱️ '+fmt(sec);p.classList.toggle('late',sec>=LIMIT)}
 function warn(){if(document.getElementById('breakBox'))return;const next=sec+5*60;const b=document.createElement('div');b.id='breakBox';
  b.innerHTML=`<div class="bk"><svg viewBox="0 0 120 120" style="width:110px">${TIGER}</svg><h2>${t(`${n(Math.round(sec/60))} মিনিট খেলেছ, ${who()}!`,`You have played ${Math.round(sec/60)} minutes, ${who()}!`)}</h2>
   <p>${t('এবার একটু বিশ্রাম নাও। চোখ বন্ধ করো, পানি খাও, একটু দৌড়াদৌড়ি করো! 👀💧🏃','Time for a little break. Rest your eyes, drink some water and run around! 👀💧🏃')}</p>
   <div class="btnrow"><button class="bbtn g" id="bkOk">${t('ঠিক আছে, বিরতি নিই','OK, break time')}</button><button class="bbtn" id="bkMore">${t('আর ৫ মিনিট','5 more minutes')}</button></div></div>`;
  document.body.appendChild(b);try{sfx.win()}catch(e){}say(`${Math.round(sec/60)} মিনিট হয়ে গেছে। এবার একটু বিশ্রাম নাও, বন্ধু!`,`${Math.round(sec/60)} minutes done. Time for a little break, friend!`);
  b.querySelector('#bkMore').onclick=()=>{localStorage.setItem(KW,String(next));b.remove()};
  b.querySelector('#bkOk').onclick=()=>{localStorage.setItem(KW,String(next));b.querySelector('.bk').innerHTML=`<div style="font-size:70px">😴</div><h2>${t('বিরতি চলছে… পরে আবার দেখা হবে!','Break time… see you later!')}</h2><button class="bbtn" id="bkBack">${t('বড়রা: আবার খুলুন','Grown-ups: open again')}</button>`;b.querySelector('#bkBack').onclick=()=>b.remove()}}
 function tick(){if(document.hidden)return;sec++;try{const L=logEnt();L.sec=(L.sec||0)+1;S.days=S.days||{};S.days[day]=(S.days[day]||0)+1;if(sec%10===0)save()}catch(e){}if(sec%5===0)localStorage.setItem(K,String(sec));pill();const at=+localStorage.getItem(KW)||LIMIT;if(sec>=at)warn()}
 document.addEventListener('DOMContentLoaded',()=>{pill();setInterval(tick,1000)});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){localStorage.setItem(K,String(sec));save()}});
})();

/* parents: choose the voice and speed */
function voicePicker(box){if(!box)return;const N=NTTS();
  const list=lang=>N?NVOICES.map((v,i)=>({k:v.name||v.voiceURI||String(i),nm:v.name||v.voiceURI,l:v.lang})).filter(v=>(v.l||'').toLowerCase().startsWith(lang))
    :voices.filter(v=>(v.lang||'').toLowerCase().startsWith(lang)).map(v=>({k:v.name,nm:v.name,l:v.lang}));
  const cur=lang=>{if(N){const i=nVoice(lang);return i==null?'':(NVOICES[i].name||NVOICES[i].voiceURI)}const v=bestVoice(lang);return v?v.name:''};
  const opts=lang=>{const L=list(lang);if(!L.length)return `<option value="">${t('এই ডিভাইসে নেই','None on this device')}</option>`;const c=cur(lang);
    return L.sort((a,b)=>(isNatural({name:b.nm})?1:0)-(isNatural({name:a.nm})?1:0)).map(v=>`<option value="${v.k.replace(/"/g,'&quot;')}" ${v.k===c?'selected':''}>${isNatural({name:v.nm})?'⭐ ':''}${v.nm} (${v.l})</option>`).join('')};
  const rate=+localStorage.getItem('lwf-rate')||1;
  box.innerHTML=`<h3>🗣️ ${t('কণ্ঠ বাছাই করুন','Choose the voice')}</h3><p style="margin:2px 0 8px;font-size:.9rem">${t('⭐ চিহ্নের কণ্ঠগুলো সবচেয়ে স্বাভাবিক শোনায়। বেছে নিয়ে ▶️ চেপে শুনে দেখুন।','⭐ voices sound the most natural. Pick one and press ▶️ to listen.')}</p>
   <label style="display:block;font-weight:700">বাংলা</label><div style="display:flex;gap:6px"><select id="vpBn" style="flex:1;min-width:0;padding:8px;border-radius:10px">${opts('bn')}</select><button class="smallbtn" id="vpBnT">▶️</button></div>
   <label style="display:block;font-weight:700;margin-top:8px">English</label><div style="display:flex;gap:6px"><select id="vpEn" style="flex:1;min-width:0;padding:8px;border-radius:10px">${opts('en')}</select><button class="smallbtn" id="vpEnT">▶️</button></div>
   ${N&&N.openInstall?`<div style="background:#e3f2fd;border-radius:12px;padding:8px 10px;margin-top:10px;font-size:.9rem">📴 ${t('ইন্টারনেট ছাড়া কথা শুনতে ফোনে বাংলা ও English কণ্ঠ একবার ডাউনলোড করে রাখুন। নিচের বোতাম চেপে "বাংলা (বাংলাদেশ)" ও "English (US)" এর পাশে ডাউনলোড চাপুন।','To hear speech without internet, download the Bangla and English voices once. Tap below, then download "Bangla (Bangladesh)" and "English (US)".')}<br><button class="smallbtn" id="vpInst" style="margin-top:6px">📥 ${t('অফলাইন কণ্ঠ ডাউনলোড','Download offline voices')}</button> <span id="vpBnOk"></span></div>`:''}
   <label style="display:block;font-weight:700;margin-top:8px">${t('কথার গতি','Speed')}: <span id="vpRv"></span></label><input type="range" id="vpR" min="0.7" max="1.3" step="0.05" value="${rate}" style="width:100%">`;
  const rv=()=>{const r=+box.querySelector('#vpR').value;box.querySelector('#vpRv').textContent=r<.9?t('ধীরে','slow'):r>1.1?t('দ্রুত','fast'):t('স্বাভাবিক','normal')};rv();
  box.querySelector('#vpBn').onchange=e=>localStorage.setItem('lwf-voice-bn',e.target.value);box.querySelector('#vpEn').onchange=e=>localStorage.setItem('lwf-voice-en',e.target.value);
  box.querySelector('#vpR').oninput=e=>{localStorage.setItem('lwf-rate',e.target.value);rv()};
  const ib=box.querySelector('#vpInst');if(ib){ib.onclick=()=>N.openInstall().catch(()=>{});if(N.isLanguageSupported)N.isLanguageSupported({lang:'bn-BD'}).then(r=>{box.querySelector('#vpBnOk').textContent=r&&r.supported?t('✅ বাংলা কণ্ঠ আছে','✅ Bangla voice found'):t('⚠️ বাংলা কণ্ঠ নেই','⚠️ No Bangla voice yet')}).catch(()=>{})}
  box.querySelector('#vpBnT').onclick=()=>say(`হ্যালো ${PLAYER||'বন্ধু'}! আমি বাঘু মামা। চলো একসাথে খেলি আর শিখি!`,'Hello!',{lang:'bn'});
  box.querySelector('#vpEnT').onclick=()=>say('',`Hello ${PLAYER||'friend'}! I am Baghu Mama. Let's play and learn together!`,{lang:'en'})}
