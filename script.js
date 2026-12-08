const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// суреттер: файл жоқ болса — әдемі заглушка қалады
function pic(el){const s=el.dataset.src;if(!s)return;const i=new Image();i.onload=()=>{el.style.backgroundImage=`url(${s})`;el.classList.add('ok')};i.src=s}
const nat=[['Қатонқарағай','katon-karagai','Қазақстандағы ең ірі ұлттық саябақтардың бірі. Қарағайлы орман, мұздықтар мен жайлаулар.'],
['Марқакөл','markakol','Таулы биіктіктегі таза көл, шамамен 1450 м. Айналасы қорық аумағы.'],
['Рахман қайнары','rakhmanovskie','Радонды емдік бұлақтар. Қазақстанның Алтайындағы ең танымал демалыс орындарының бірі.'],
['Бұқтырма','buktyrma','Ертіс өзеніндегі ірі су қоймасы. Көлі теңіздей кең, жағасы таулы.'],
['Алтай таулары','altai-mountains','Мұзтау (Белуха) — Алтайдың ең биік шыңы, 4 506 м.']];
const pts=[['Өскемен',49.948,82.628,'oskemen-city','Ертіс пен Үлбі құйылысындағы облыс орталығы, 1720 жылы бекініс болып құрылған.'],
['Бұқтырма',49.62,83.28,'buktyrma','Ертіс бойындағы ірі су қоймасы мен бөгет.'],
['Шілікті',47.75,85.45,'shilikti','Зайсан ауданындағы сақ қорғандарының алқабы. Екінші Алтын адам осында табылған.'],
['Қатонқарағай',49.17,85.61,'katon-karagai','Ұлттық саябақтың орталығы, Алтайға қақпа.'],
['Марқакөл',48.75,85.8,'markakol','Таулы көл және қорық.'],
['Берел',49.32,86.21,'history-berel','Бұқтырма алқабындағы сақ ақсүйектерінің қорғандары.'],
['Рахман қайнары',49.07,86.53,'rakhmanovskie','Радонды емдік бұлақтар.']];
const tl=[['б.з.б. II мыңж.','Андронов мәдениеті Алтайда қалыптасты.'],['б.з.б. VIII–III ғ.','Сақ дәуірі: Шілікті, Берел қорғандары.'],['1720','Өскемен бекінісі құрылды.'],['1949','Семей полигонында алғашқы сынақ.'],['1989','«Невада — Семей» қозғалысы құрылды.'],['1991','Семей полигоны жабылды.'],['2003','Шілікті алқабында екінші Алтын адам табылды.'],['2022','Абай облысы бөлініп шықты.']];
const qz=[['Екінші Алтын адам қай алқаптан табылды?',['Шілікті','Есік','Түркістан'],0],['Өскемен қай жылы бекініс болып құрылды?',['1820','1720','1920'],1],['Қай өзендердің құйылысында Өскемен орналасқан?',['Іле мен Шарын','Жайық пен Сыр','Ертіс пен Үлбі'],2],['Семей ядролық полигоны қашан жабылды?',['1991','1949','2001'],0],['2022 жылы Семей қай облыстың құрамына кірді?',['Абай','Жетісу','Шығыс Қазақстан'],0]];
// мәзір
$('#menu').innerHTML=$$('section[data-title]').map(s=>`<a href="#${s.id}">${s.dataset.title}</a>`).join('');
$('#burger').onclick=()=>{const o=$('#menu').classList.toggle('open');$('#burger').setAttribute('aria-expanded',o)};
$('#menu').onclick=e=>{if(e.target.tagName=='A')$('#menu').classList.remove('open')};
$('#go').onclick=()=>$('#about').scrollIntoView({behavior:'smooth'});
// модал
function open(t,d,src){$('#mt').textContent=t;$('#md').textContent=d||'';const p=$('#mp');p.className='pic';p.style.backgroundImage='';p.dataset.src=src;pic(p);$('#modal').hidden=false;$('#mx').focus()}
const close=()=>$('#modal').hidden=true;$('#mx').onclick=close;$('#modal').onclick=e=>{if(e.target.id=='modal')close()};addEventListener('keydown',e=>e.key=='Escape'&&close());
// табиғат
$('#nat').innerHTML=nat.map((n,i)=>`<button class="card" data-i="${i}"><div class="pic" data-src="images/${n[1]}.jpg" role="img" aria-label="${n[0]}"></div><h3>${n[0]}</h3><p>${n[2]}</p></button>`).join('');
$$('#nat .card').forEach(b=>b.onclick=()=>{const n=nat[b.dataset.i];open(n[0],n[2],`images/${n[1]}.jpg`)});
// карта (Leaflet + OpenStreetMap)
if(window.L){const m=L.map('mapbox',{scrollWheelZoom:false,dragging:!L.Browser.mobile,tap:false,minZoom:5});
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:12,attribution:'© OpenStreetMap'}).addTo(m);
m.fitBounds([[47,80],[51.4,87.6]]);
pts.forEach(p=>L.marker([p[1],p[2]],{title:p[0],icon:L.divIcon({className:'',html:`<button class="pin"><span>${p[0]}</span></button>`,iconSize:[44,44],iconAnchor:[22,22]})}).on('click',()=>open(p[0],p[4],`images/${p[3]}.jpg`)).addTo(m))}
else $('#mapbox').textContent='Картаны жүктеу үшін интернет қажет.';
// галерея
$('#gal').innerHTML=[...nat.map(n=>[n[0],n[1]]),['Өскемен','oskemen-city'],['Берел','history-berel']].map((g,i)=>`<div class="pic" style="min-height:${i%3?200:280}px" data-src="images/${g[1]}.jpg" data-t="${g[0]}" role="img" aria-label="${g[0]}" tabindex="0"></div>`).join('');
$$('#gal .pic').forEach(p=>p.onclick=p.onkeydown=e=>{if(e.type=='click'||e.key=='Enter')open(p.dataset.t,'',p.dataset.src)});
// уақыт шкаласы
$('#tl').innerHTML=tl.map((t,i)=>`<button data-i="${i}">${t[0]}</button>`).join('');
$$('#tl button').forEach(b=>b.onclick=()=>{$$('#tl button').forEach(x=>x.classList.remove('on'));b.classList.add('on');$('#tlx').textContent=tl[b.dataset.i][1]});$('#tl button').click();
// викторина
let sc=0,qi=0;function ask(){const q=qz[qi];if(!q){$('#q').innerHTML=`<p class="res">Нәтиже: ${sc} / ${qz.length}<br>${sc>3?'Керемет, сіз нағыз саяхатшысыз!':'Тағы бір айналым жасап көріңіз!'}</p><p class="c"><button class="btn" id="re">ҚАЙТА БАСТАУ</button></p>`;$('#re').onclick=()=>{sc=qi=0;ask()};return}
$('#q').innerHTML=`<div class="qq"><p>${qi+1} / ${qz.length}</p><h3>${q[0]}</h3>${q[1].map((o,i)=>`<button class="o" data-i="${i}">${o}</button>`).join('')}</div>`;
$$('#q .o').forEach(b=>b.onclick=()=>{const r=+b.dataset.i==q[2];sc+=r;b.classList.add(r?'ok':'no');$$('#q .o')[q[2]].classList.add('ok');$$('#q .o').forEach(x=>x.disabled=true);setTimeout(()=>{qi++;ask()},1200)})}ask();
// прогресс және бекет
const secs=$$('section[data-title]');
function prog(){const h=document.documentElement;$('#bar i').style.width=(scrollY/(h.scrollHeight-innerHeight)*100)+'%';let k=0;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.4)k=i});$('#stop').textContent=`Бекет ${k+1}/${secs.length}: ${secs[k].dataset.title}`;$('#stop').classList.toggle('on',scrollY>200);$$('#menu a').forEach((a,i)=>a.classList.toggle('on',i==k))}
addEventListener('scroll',prog,{passive:true});prog();
// пайда болу анимациясы
$$('.pic[data-src]').forEach(pic);
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&(e.target.classList.add('in'),io.unobserve(e.target))),{threshold:.12});
$$('.wrap > .two,.wrap > .cards,.spot,.stats').forEach(e=>{e.classList.add('rv');io.observe(e)});
