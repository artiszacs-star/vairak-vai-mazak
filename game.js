(()=>{'use strict';
const DB=window.VVM,MI={};{const M=window.VVM_MORE||{};for(const k in M){const a=DB[k]=DB[k]||[],s=new Set(a.flatMap(x=>[x[0],x[2]]));for(const x of M[k])if(!s.has(x[0])&&!s.has(x[2])){s.add(x[0]);a.push(x)}}}
const $=i=>document.getElementById(i),L={lv:1,en:2,pl:3};
const T={
lv:{title:'Vairāk vai mazāk',sub:'Divas bildes, viens jautājums. Cik ilgi vari nekļūdīties?',theme:'Tēma',who:'Spēlētāji',hp:'Dzīvības',play:'Sākt spēli',again:'Spēlēt vēlreiz',menu:'Izvēlne',rec:'Rekords: {0}',src:'Svars, ātrums un iedzīvotāju skaits ir aptuveni. Attēli: Wikimedia Commons.',on:'Skaņa',off:'Bez skaņas',score:'Pareizi',best:'Rekords',over:'Spēle beigusies',nrec:'Jauns rekords!',win:'Uzvar {0}. spēlētājs!',full:'Pareizas atbildes pēc kārtas un kopā',photo:'Foto',
 mix:'Viss kopā',svars:'Svars',atrums:'Ātrums',kalni:'Kalni',ekas:'Būves',upes:'Upes',platiba:'Platība',iedzivotaji:'Iedzīvotāji',gads:'Vēsture',ziemeli:'Pilsētas',kosmoss:'Kosmoss',ezeri:'Ezeri',salas:'Salas',cilveki:'Slaveni cilvēki',
 q:{svars:['Cik sver?','Vairāk','Mazāk'],atrums:['Kāds ir lielākais ātrums?','Ātrāk','Lēnāk'],kalni:['Cik augsts ir kalns?','Augstāks','Zemāks'],ekas:['Cik augsta ir būve?','Augstāka','Zemāka'],upes:['Cik gara ir upe?','Garāka','Īsāka'],platiba:['Cik liela ir platība?','Lielāka','Mazāka'],iedzivotaji:['Cik ir iedzīvotāju?','Vairāk','Mazāk'],gads:['Kurā gadā tas radās?','Vēlāk','Agrāk'],ziemeli:['Kur tā atrodas?','Tālāk ziemeļos','Tālāk dienvidos'],kosmoss:['Cik liels ir diametrs?','Lielāks','Mazāks'],ezeri:['Cik liels ir ezers?','Lielāks','Mazāks'],salas:['Cik liela ir sala?','Lielāka','Mazāka'],cilveki:['Kurā gadā dzimis?','Vēlāk','Agrāk']},
 m:'milj.',b:'mljrd.',bc:'p.m.ē.',N:'Z',S:'D'},
en:{title:'More or less',sub:'Two pictures, one question. How long can you go without a mistake?',theme:'Theme',who:'Players',hp:'Lives',play:'Start game',again:'Play again',menu:'Menu',rec:'Record: {0}',src:'Weight, speed and population are approximate. Pictures: Wikimedia Commons.',on:'Sound',off:'Muted',score:'Correct',best:'Record',over:'Game over',nrec:'New record!',win:'Player {0} wins!',photo:'Photo',
 mix:'Everything',svars:'Weight',atrums:'Speed',kalni:'Mountains',ekas:'Buildings',upes:'Rivers',platiba:'Area',iedzivotaji:'Population',gads:'History',ziemeli:'Cities',kosmoss:'Space',ezeri:'Lakes',salas:'Islands',cilveki:'Famous people',
 q:{svars:['How much does it weigh?','More','Less'],atrums:['What is the top speed?','Faster','Slower'],kalni:['How high is the mountain?','Higher','Lower'],ekas:['How tall is it?','Taller','Shorter'],upes:['How long is the river?','Longer','Shorter'],platiba:['How big is the area?','Bigger','Smaller'],iedzivotaji:['How many people live there?','More','Fewer'],gads:['Which year did it begin?','Later','Earlier'],ziemeli:['Where is it?','Further north','Further south'],kosmoss:['How big is the diameter?','Bigger','Smaller'],ezeri:['How big is the lake?','Bigger','Smaller'],salas:['How big is the island?','Bigger','Smaller'],cilveki:['When were they born?','Later','Earlier']},
 m:'million',b:'billion',bc:'BC',N:'N',S:'S'},
pl:{title:'Więcej czy mniej',sub:'Dwa zdjęcia, jedno pytanie. Jak długo wytrwasz bez błędu?',theme:'Temat',who:'Gracze',hp:'Życia',play:'Rozpocznij grę',again:'Zagraj ponownie',menu:'Menu',rec:'Rekord: {0}',src:'Masa, prędkość i liczba ludności są przybliżone. Zdjęcia: Wikimedia Commons.',on:'Dźwięk',off:'Bez dźwięku',score:'Dobrze',best:'Rekord',over:'Koniec gry',nrec:'Nowy rekord!',win:'Wygrywa gracz {0}!',photo:'Zdjęcie',
 mix:'Wszystko',svars:'Masa',atrums:'Prędkość',kalni:'Góry',ekas:'Budowle',upes:'Rzeki',platiba:'Powierzchnia',iedzivotaji:'Ludność',gads:'Historia',ziemeli:'Miasta',kosmoss:'Kosmos',ezeri:'Jeziora',salas:'Wyspy',cilveki:'Sławni ludzie',
 q:{svars:['Ile waży?','Więcej','Mniej'],atrums:['Jaka jest największa prędkość?','Szybciej','Wolniej'],kalni:['Jak wysoka jest góra?','Wyższa','Niższa'],ekas:['Jak wysoka jest budowla?','Wyższa','Niższa'],upes:['Jak długa jest rzeka?','Dłuższa','Krótsza'],platiba:['Jak duża jest powierzchnia?','Większa','Mniejsza'],iedzivotaji:['Ilu ma mieszkańców?','Więcej','Mniej'],gads:['W którym roku powstało?','Później','Wcześniej'],ziemeli:['Gdzie leży?','Dalej na północ','Dalej na południe'],kosmoss:['Jak duża jest średnica?','Większa','Mniejsza'],ezeri:['Jak duże jest jezioro?','Większe','Mniejsze'],salas:['Jak duża jest wyspa?','Większa','Mniejsza'],cilveki:['W którym roku urodzony?','Później','Wcześniej']},
 m:'mln',b:'mld',bc:'p.n.e.',N:'N',S:'S'}};
/* mazākā pieļaujamā starpība un sākuma (vieglā) starpība; r = attiecība, d = starpība */
const G={svars:['r',1.5,5],atrums:['r',1.35,3],kalni:['r',1.06,1.9],ekas:['r',1.07,2.4],upes:['r',1.18,3],platiba:['r',1.12,4],iedzivotaji:['r',1.22,4],gads:['d',4,45],ziemeli:['d',1.1,18],kosmoss:['r',1.06,2.4],ezeri:['r',1.25,5],salas:['r',1.25,5],cilveki:['d',4,90]};
const KEYS=Object.keys(DB),ls=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem('vvm-'+k));localStorage.setItem('vvm-'+k,JSON.stringify(v))}catch{return null}};
const nl=(navigator.language||'en').slice(0,2),O=Object.assign({theme:'mix',who:1,hp:1,lang:L[nl]?nl:'en',snd:true},ls('opt'));if(!T[O.lang])O.lang='en';if(O.theme!=='mix'&&!DB[O.theme])O.theme='mix';
let best=ls('best')||{},seen=ls('seen')||{n:0};
const t=(k,...a)=>String(T[O.lang][k]).replace(/\{(\d)\}/g,(m,i)=>a[i]);
const num=(v,d=0)=>{const s=new Intl.NumberFormat(O.lang,{minimumFractionDigits:0,maximumFractionDigits:d,useGrouping:'always'}).format(v);return s.replace(/ /g,'\u00a0')};
const dg=v=>v>=100?0:v>=10?1:2;
function fmt(k,v){const N='\u00a0';
 if(k==='svars')return'≈'+N+(v>=1000?num(v/1000,v>=1e5?0:1)+N+'t':v>=1?num(v,1)+N+'kg':num(v*1000,v<.01?1:0)+N+'g');
 if(k==='atrums')return(v<10?num(v,2):num(v))+N+'km/h';
 if(k==='kalni')return num(v)+N+'m';if(k==='ekas')return num(v,1)+N+'m';if(k==='upes')return num(v)+N+'km';if(k==='kosmoss')return v>=1e6?'≈'+N+num(v/1e6,v>=1e7?0:1)+N+t('m')+N+'km':num(v)+N+'km';
 if(k==='platiba')return num(v,v<100?2:0)+N+'km²';if(k==='ezeri'||k==='salas')return'≈'+N+num(v,v<100?1:0)+N+'km²';
 if(k==='iedzivotaji')return'≈'+N+(v>=1e9?num(v/1e9,2)+N+t('b'):v>=1e6?num(v/1e6,v>=1e7?0:1)+N+t('m'):num(v));
 if(k==='gads'||k==='cilveki')return v<0?Math.round(-v)+N+t('bc'):String(Math.round(v));
 return num(Math.abs(v),1)+'°'+N+t(v<0?'S':'N')}
/* ---------- bildes no Vikipēdijas ---------- */
const IM={},wait={};for(const[k,p]of Object.entries(window.VVM_IMG||{})){const f=p.split('/').pop();IM[k]=k==='Gentoo penguin'?'https://upload.wikimedia.org/wikipedia/commons/'+p:`https://thumb.wikimedia.org/wikipedia/commons/thumb/${p}/960px-${f}${/svg$/.test(f)?'.png':''}`}
for(const k in DB)for(const x of DB[k])if(x[5]&&!IM[x[0]]&&!MI[k+x[0]])MI[k+x[0]]=x[5];
const im=(k,it)=>MI[k+it[0]]?`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(MI[k+it[0]])}?width=960`:IM[it[0]];
let pend=[];
function pics(list){const need=[...new Set(list)].filter(x=>!IM[x]&&!pend.includes(x));if(!need.length)return;
 for(let i=0;i<need.length;i+=50){const b=need.slice(i,i+50);pend.push(...b);
  fetch('https://en.wikipedia.org/w/api.php?'+new URLSearchParams({action:'query',format:'json',formatversion:'2',origin:'*',redirects:'1',prop:'pageimages',piprop:'thumbnail',pithumbsize:'960',pilimit:'50',titles:b.join('|')})).then(r=>r.json()).then(j=>{
   const back={};for(const x of[...(j.query.normalized||[]),...(j.query.redirects||[])])back[x.to]=back[x.from]||x.from;
   for(const p of j.query.pages){const k=back[p.title]||p.title;if(p.thumbnail)IM[k]=p.thumbnail.source;(wait[k]||[]).forEach(f=>f());delete wait[k]}
  }).catch(()=>{}).finally(()=>{pend=pend.filter(x=>!b.includes(x))})}}
const page=u=>{const f=u.match(/FilePath\/([^?]+)/);if(f)return'https://commons.wikimedia.org/wiki/File:'+f[1];const m=u.match(/wikipedia\/(commons|en)\/(?:thumb\/)?\w\/\w\w\/([^/?]+)/);return m?(m[1]==='commons'?'https://commons.wikimedia.org':'https://en.wikipedia.org')+'/wiki/File:'+m[2]:null};
const warm={};function preload(k,it){const go=()=>{const u=im(k,it);if(u&&!warm[u]){const i=warm[u]=new Image;i.src=u}};if(im(k,it))return go();pics([it[0]]);(wait[it[0]]=wait[it[0]]||[]).push(go)}
/* ---------- skaņa ---------- */
let AC;function tone(f,a,d,v=.14,type='sine'){if(!O.snd)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext);if(AC.state==='suspended')AC.resume();const n=AC.currentTime+a,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+.012);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g).connect(AC.destination);o.start(n);o.stop(n+d+.05)}catch{}}
const good=()=>{const b=523*Math.pow(1.0595,Math.min(score[turn],12));[1,1.26,1.5].forEach((r,i)=>tone(b*r,i*.075,.5))},bad=()=>{tone(196,0,.5,.2,'triangle');tone(147,.14,.7,.2,'triangle')};
/* ---------- kartītes ---------- */
function panel(k,it,at,open){const e=document.createElement('div');e.className='pn';e.dataset.at=at;
 e.innerHTML=`<div class="ph"><img alt="" decoding="async"></div><div class="sh"></div><div class="in"><div class="nm"></div><div class="vl"></div><div class="ask"><button class="go hi"><svg viewBox="0 0 24 24"><path d="M12 3 2 19h20z" fill="currentColor"/></svg><span></span></button><button class="go alt lo"><svg viewBox="0 0 24 24"><path d="M12 21 2 5h20z" fill="currentColor"/></svg><span></span></button></div></div><div class="cr"></div>`;
 const q=s=>e.querySelector(s),ig=q('img');e.it=it;e.k=k;e.txt=()=>{q('.nm').textContent=it[L[O.lang]];const a=T[O.lang].q[k];q('.hi span').textContent=a[1];q('.lo span').textContent=a[2];if(!e.busy)q('.vl').textContent=fmt(k,it[4]);const u=im(k,it),pg=u&&page(u);q('.cr').innerHTML=pg?`<a target="_blank" rel="noopener"></a>`:'';if(pg){q('.cr a').href=pg;q('.cr a').textContent=t('photo')}};
 e.open=o=>{q('.vl').hidden=!o;q('.ask').hidden=!!o};e.open(open);
 q('.hi').onclick=()=>pick(1);q('.lo').onclick=()=>pick(-1);
 const set=()=>{const u=im(k,it);if(!u)return;const f=q('.ph');if(k==='platiba'||(k==='iedzivotaji'&&(!it[5]||/\.svg$/i.test(it[5]))))f.classList.add('flag');else if(/\.(svg|png)/i.test(u)&&k==='gads')f.classList.add('logo');ig.onload=()=>ig.classList.add('ok');ig.onerror=()=>{if(MI[k+it[0]]){delete MI[k+it[0]];im(k,it)?set():((wait[it[0]]=wait[it[0]]||[]).push(set),pics([it[0]]))}};ig.src=u;e.txt()};
 im(k,it)?set():(pics([it[0]]),wait[it[0]]=wait[it[0]]||[]).push(set);e.txt();return e}
/* ---------- spēle ---------- */
let A,B,C,k,score,hp,turn,st='menu',step=0,order=[],tm=0,ses=0;
const mix=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const gap=(k,a,b)=>G[k][0]==='r'?Math.max(a,b)/Math.min(a,b):Math.abs(a-b);
const need=k=>{const d=Math.min((score[0]+score[1])/14,1),[m,lo,hi]=G[k];return m==='r'?Math.exp(Math.log(hi)*(1-d)+Math.log(lo)*d):hi*(1-d)+lo*d};
const sk=(k,it)=>k+it[0];
function mark(k,it){seen[sk(k,it)]=++seen.n;ls('seen',seen)}
/* nākamā vieta: vispirms tās, kas sen nav redzētas; virziens uz pusēm */
function next(k,cur,not=[]){const all=mix([...DB[k]]).filter(x=>x!==cur&&!not.includes(x)).sort((a,b)=>(seen[sk(k,a)]||0)-(seen[sk(k,b)]||0));if(!cur)return mid(k,all);
 let fresh=all.filter(x=>!seen[sk(k,x)]);if(fresh.length<Math.min(8,all.length*.12)){/* viss redzēts: sāk jaunu apli, pēdējās 35% vēl atpūšas */
  const q=DB[k].filter(x=>seen[sk(k,x)]).sort((a,b)=>seen[sk(k,a)]-seen[sk(k,b)]);q.slice(0,Math.ceil(q.length*.65)).forEach(x=>delete seen[sk(k,x)]);fresh=all.filter(x=>!seen[sk(k,x)])}
 const dir=Math.random()<.5?1:-1;for(let r=0,m=need(k);r<7;r++){const ok=fresh.filter(x=>gap(k,x[4],cur[4])>=m),w=ok.filter(x=>Math.sign(x[4]-cur[4])===dir);if(w.length)return w[0];if(ok.length&&r>2)return ok[0];m=r>4?G[k][1]:(m+G[k][1])/2}
 const lim=Math.ceil(all.length*.6);let n=need(k);const lo=G[k][1];
 for(let r=0;r<8;r++){const ok=all.slice(0,lim).filter(x=>gap(k,x[4],cur[4])>=n&&((k!=='gads'&&k!=='cilveki')||Math.round(x[4])!==cur[4])),w=ok.filter(x=>Math.sign(x[4]-cur[4])===dir);if(w.length)return w[0];if(ok.length&&r>3)return ok[0];n=r>5?lo:(n+lo)/2}
 return all.find(x=>gap(k,x[4],cur[4])>=lo)||all[0]}
function mid(k,all){const s=[...DB[k]].sort((a,b)=>a[4]-b[4]),n=s.length;return all.find(x=>{const i=s.indexOf(x)/n;return i>.2&&i<.8})||all[0]}
const theme=()=>{if(O.theme!=='mix')return O.theme;if(!order.length){order=mix([...KEYS]);if(order[0]===k)order.push(order.shift())}return order.shift()};
function deal(){k=theme();step=0;const a=mid(k,mix([...DB[k]]).sort((a,b)=>(seen[sk(k,a)]||0)-(seen[sk(k,b)]||0))),b=next(k,a);return[a,b]}
let plan;function prep(){plan=O.theme==='mix'&&step>=4?null:next(k,B.it,[A.it]);if(plan)preload(k,plan)}
function start(){ses++;clearTimeout(tm);document.querySelectorAll('.pn').forEach(e=>e.remove());score=[0,0];hp=[O.hp,O.hp];turn=0;order=[];k=null;const[a,b]=deal(); A=panel(k,a,0,true);B=panel(k,b,1,false);$('tab').append(A,B);mark(k,a);mark(k,b);prep();st='ask';$('menu').hidden=$('end').hidden=true;$('hud').hidden=false;$('md').className='';hud()}
function pick(d){if(st!=='ask')return;st='show';const ok=Math.sign(B.it[4]-A.it[4])===d,me=ses,v=B.it[4],el=B.querySelector('.vl');B.busy=true;B.open(true);const t0=performance.now(),from=k==='gads'||k==='cilveki'?(v<0?0:Math.max(0,A.it[4])):0,D=850;
 const run=n=>{if(me!==ses)return;const p=Math.min((n-t0)/D,1),e=1-Math.pow(1-p,3);el.textContent=fmt(k,p<1?from+(v-from)*e:v);if(p<1)return requestAnimationFrame(run);B.busy=false;B.txt();done(ok)};requestAnimationFrame(run);tone(880,0,.06,.06)}
function done(ok){const me=ses;$('md').className=ok?'w':'b';if(ok){score[turn]++;good();if(O.who===1){const b=O.theme+O.hp;if(score[0]>(best[b]||0)){best[b]=score[0];newRec=true;ls('best',best)}}}else{hp[turn]--;bad()}hud();
 const over=hp[turn]<=0;tm=setTimeout(()=>{if(me!==ses)return;if(over)return finish();if(O.who===2)turn=1-turn;move()},over?1900:ok?1150:2100)}
let newRec=false;
function move(){const me=ses;$('md').className='';step++;if(plan){C=panel(k,plan,2,false);mark(k,plan);$('tab').append(C);C.offsetWidth;const old=A;A.dataset.at=-1;B.dataset.at=0;C.dataset.at=1;A=B;B=C;setTimeout(()=>old.remove(),750)}
 else{const o=[A,B],[a,b]=deal();A=panel(k,a,2,true);B=panel(k,b,2,false);$('tab').append(A,B);A.style.zIndex=1;A.offsetWidth;o.forEach(e=>e.dataset.at=-1);A.dataset.at=0;B.dataset.at=1;mark(k,a);mark(k,b);setTimeout(()=>o.forEach(e=>e.remove()),750)}
 prep();hud();st='wait';tm=setTimeout(()=>{if(me===ses)st='ask'},420)}
function finish(){st='end';const s=score[0];if(O.who===1&&O.theme==='mix'&&window.TL)TL.score('vvm-'+O.hp,s);$('eH').textContent=O.who===2?t('win',2-turn):newRec?t('nrec'):t('over');$('eS').textContent=O.who===2?score.join(' : '):s;const n=x=>x.it[L[O.lang]]+': '+fmt(k,x.it[4]);$('eT').innerHTML='';[A,B].forEach(x=>{const d=document.createElement('div');d.textContent=n(x);$('eT').append(d)});$('eR').textContent=O.who===2?'':t('rec',best[O.theme+O.hp]||0);$('end').hidden=false;if(newRec||O.who===2)[523,659,784,1046].forEach((f,i)=>tone(f,.1+i*.1,.6));newRec=false;$('ag').focus({preventScroll:true})}
function menu(){ses++;clearTimeout(tm);st='menu';newRec=false;$('menu').hidden=false;$('end').hidden=$('hud').hidden=true;ui()}
const hearts=n=>O.hp>1?`<span class="hp">${'♥'.repeat(n)}<i>${'♥'.repeat(O.hp-n)}</i></span>`:'';
function hud(){const c=$('sc');c.innerHTML=O.who===2?[0,1].map(i=>`<div class="p ${i===turn?'on':''}">${i+1}. <b>${score[i]}</b> ${hearts(hp[i])}</div>`).join(''):`<div class="p">${t('score')} <b>${score[0]}</b> ${hearts(hp[0])}</div><div class="p rc">${t('best')} <b>${best[O.theme+O.hp]||0}</b></div>`;$('tN').textContent=t(k);$('tQ').textContent=T[O.lang].q[k][0]}
function ui(){document.documentElement.lang=O.lang;document.title=t('title');document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));
 $('ths').innerHTML=['mix',...KEYS].map(x=>`<button data-v="${x}">${t(x)}</button>`).join('');
 document.querySelectorAll('[data-k]').forEach(s=>s.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(O[s.dataset.k])===b.dataset.v)));
 $('pb').textContent=t('play');$('ag').textContent=t('again');$('em').textContent=$('mn').textContent=t('menu');$('snd').textContent=t(O.snd?'on':'off');$('rec').textContent=t('rec',best[O.theme+O.hp]||0)}
document.querySelectorAll('[data-k]').forEach(s=>s.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const v=b.dataset.v;O[s.dataset.k]=/^\d$/.test(v)?+v:v;ls('opt',O);ui()}));
$('pb').onclick=$('ag').onclick=start;$('em').onclick=$('mn').onclick=menu;$('snd').onclick=()=>{O.snd=!O.snd;ls('opt',O);ui()};
addEventListener('keydown',e=>{if(e.key==='ArrowUp'||e.key==='ArrowRight')pick(1);else if(e.key==='ArrowDown'||e.key==='ArrowLeft')pick(-1);else if(e.key==='Escape'&&st!=='menu')menu();else return;e.preventDefault()});
ui();
window.__vvm={get s(){return{k,A:A&&A.it,B:B&&B.it,score,hp,turn,st,step}},pick,IM,DB,im,next,O,G,gap};
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
