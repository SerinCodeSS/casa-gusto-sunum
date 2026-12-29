/* Menü, bowl kurucu, çalışma saatleri. Ürün ve fiyatlar menu.js'de. */
const AZHAR=matchMedia('(prefers-reduced-motion:reduce)').matches;
{
const $=i=>document.getElementById(i),low=s=>s.toLocaleLowerCase('tr').replace(/[çğıöşüâî]/g,c=>'cgiosuai'['çğıöşüâî'.indexOf(c)]);
const kac=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),vir=s=>s.split(' · ').join(', ');
const sim=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${SIMGE[k]||''}</svg>`;
document.querySelectorAll('svg[data-s]').forEach(s=>{s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');s.innerHTML=SIMGE[s.dataset.s]});
const AL={G:['Gluten','G','Gluten içeren tahıllar'],S:['Süt','S','Süt ve süt ürünleri'],Y:['Yumurta','Y','Yumurta'],A:['Sert kabuklu yemiş','A','Sert kabuklu yemişler'],B:['Balık','B','Balık'],Soya:['Soya','yaprak','Soya ve ürünleri'],Kereviz:['Kereviz','yaprak','Kereviz ve ürünleri'],Susam:['Susam','yaprak','Susam ve ürünleri'],Hardal:['Hardal','yaprak','Hardal ve ürünleri']};
$('fnot').textContent=FIYAT_NOTU;
$('kis').innerHTML=Object.values(AL).map(a=>`<li>${sim(a[1])}${a[2]}</li>`).join('');

/* ---- menü ---- */
const isaret=new Set();
const alMetin=(al,not)=>al==='-'?'Alerjen içermez':[al?'Alerjen: '+al.split(' ').map(k=>AL[k][0].toLocaleLowerCase('tr')).join(', ')+'.':'',not||''].join(' ').trim();
const urun=([ad,fiyat,icerik,kcal,al,not],pizza)=>{let et='',cl='';
 if(isaret.size&&al!=='-'){const v=(al||'').split(' ').filter(k=>isaret.has(k));if(v.length){cl='var';et=v.map(k=>AL[k][0]).join(', ')+(/göre|yorsa/.test(not||'')?' içerebilir':' içerir')}else if(!al||not)et='Ekibimize sorun'}
 const alt=[alMetin(al,not),kcal].filter(Boolean).join(' ');
 return`<article class="${cl}"><div class="sat"><h3>${kac(ad)}</h3>${fiyat!=null?`<p>${fiyat}<small>TL</small></p>`:''}</div>${icerik?`<p class="icerik">${kac(vir(icerik))}</p>`:''}${alt?`<p class="alt">${kac(alt)}</p>`:''}${et?`<span class="et">${et}</span>`:''}${pizza?`<button type="button" class="uc3" data-pizza="${kac(ad)}">3D gör</button>`:''}</article>`};
const bolum=(k,uyar)=>{const uy=x=>uyar(x[0]+' '+(x[2]||'')),u=k.urunler.filter(uy);let n=u.length;
 const ek=(k.ekler||[]).map(e=>{const l=e.liste?e.liste.filter(uyar):e.urunler.filter(uy);n+=l.length;return!l.length?'':`<div class="ek"><h3 class="eb">${e.ad}</h3>${e.liste?`${isaret.size?'<span class="et">Garnitürlerin alerjen bilgisini ekibimize sorun</span>':''}<ul class="gar">${l.map(x=>`<li>${x}</li>`).join('')}</ul>`:`<div class="urn">${l.map(x=>urun(x)).join('')}</div>`}</div>`}).join('');
 const kisa=k.urunler.every(x=>!x[2]);
 return[n,`<section class="bol" id="k-${k.id}"><div class="bb"><h2>${k.ad}</h2><p>${k.alt}</p></div><i class="bayrak" aria-hidden="true"></i>${k.uyari?`<p class="kuy">${k.uyari}</p>`:''}${u.length?`<div class="urn${kisa&&u.length>8?' kisa':''}">${u.map(x=>urun(x,k.id==='pizza')).join('')}</div>`:''}${ek}</section>`]};
$('kat').innerHTML=MENU.map(k=>`<a href="#k-${k.id}">${k.ad}</a>`).join('');
$('alcip').innerHTML=Object.keys(AL).map(k=>`<button type="button" data-a="${k}" aria-pressed="false">${AL[k][0]}</button>`).join('');
let goz,kgoz;
function ciz(){const q=low($('ara').value.trim());$('sil').hidden=!q;
 const b=MENU.map(k=>bolum(k,a=>low(a).includes(q))).filter(x=>x[0]);
 $('liste').innerHTML=b.map(x=>x[1]).join('')||'<p class="bos">Bu aramayla eşleşen ürün yok. Bir malzeme adı deneyin: mantar, tavuk, fesleğen.</p>';
 const m=[];if(q)m.push(b.reduce((t,x)=>t+x[0],0)+' ürün bulundu.');if(isaret.size)m.push([...isaret].map(k=>AL[k][0]).join(', ')+' içeren '+document.querySelectorAll('#liste .var').length+' ürün soluk gösteriliyor.');$('sonuc').textContent=m.join(' ');
 goz?.disconnect();goz=new IntersectionObserver(l=>l.forEach(e=>e.isIntersecting&&e.target.classList.add('gor')),{rootMargin:'0px 0px -12% 0px'});kgoz?.disconnect();kgoz=new IntersectionObserver(l=>l.forEach(e=>e.isIntersecting&&katSec(e.target.id)),{rootMargin:'-34% 0px -65% 0px'});document.querySelectorAll('.bol').forEach(s=>{goz.observe(s);kgoz.observe(s)})}
$('ara').addEventListener('input',ciz);$('sil').addEventListener('click',()=>{$('ara').value='';ciz();$('ara').focus()});
$('alcip').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.a;isaret.has(k)?isaret.delete(k):isaret.add(k);b.setAttribute('aria-pressed',isaret.has(k));ciz()});
$('kat').addEventListener('click',()=>{if($('ara').value){$('ara').value='';ciz()}});
$('liste').addEventListener('click',e=>{const b=e.target.closest('[data-pizza]');if(b)dispatchEvent(new CustomEvent('pizza-goster',{detail:b.dataset.pizza}))});
const katSec=k=>{for(const a of $('kat').children){const on=a.hash==='#'+k;on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current');if(on)$('kat').scrollTo({left:a.offsetLeft-$('kat').clientWidth/2+a.offsetWidth/2,behavior:AZHAR?'auto':'smooth'})}};
ciz();
document.querySelectorAll('[data-rehber]').forEach(b=>b.addEventListener('click',()=>$('rehber').showModal()));
$('rehber').addEventListener('click',e=>{if(e.target===$('rehber'))$('rehber').close()});

/* ---- bowl kurucu ---- */
const BM=MENU.find(k=>k.id==='bowl');
if(BM){const ekl=a=>BM.ekler.find(e=>e.ad===a),mez=ekl('Mezeler').urunler,gar=ekl('Garnitürler').liste,tav=ekl('Tavuk').urunler;
 const say=(m,k)=>+(m.match(new RegExp('(\\d+)( çeşit)? '+k))||[0,0])[1];
 const boy=BM.urunler.filter(u=>say(u[2],'meze')).map(u=>({u,m:say(u[2],'meze'),g:say(u[2],'garnitür'),sabit:/ızgara tavuk/i.test(u[2])}));
 const sec={b:0,t:1,m:[4,0],g:[8,0,11,1]};
 // çizim: [biçim, renkler]
 const CM={Haydari:['krem','#fbfaf0','#7fa05a'],'Havuç Tarator':['krem','#f3b06a','#e07b28'],'Enginar Salatası':['parca','#cfd59a','#e98f3a','#8fae4a'],'Rus Salatası':['krem','#f6edcf','#e98f3a'],'Avokado Salatası':['parca','#9dbb52','#d5452f','#c8dc8c'],'Babagannuş':['krem','#c9ab7c','#8d3b22'],'Hint Usulü Raita':['krem','#f4f6e6','#5c9447'],'Yoğurtlu Köz Patlıcan':['krem','#ece2cf','#7c5a63'],
 'Çeri Domates':['top','#d5301f','#ee6b4d'],'Mısır':['tane','#f4c430','#e0a81c'],'Kornişon Turşu':['dilim','#8a9a3a','#bccb6a'],'Haşlanmış Nohut':['tane','#e3c07e','#cfa45c'],'Bezelye':['tane','#6da63a','#4f8a28'],'Siyah Zeytin':['halka','#2b2230','#4a3c4d'],'Yeşil Zeytin':['halka','#93a03a','#b5be5e'],'Közlenmiş Kapya':['serit','#c22a17','#8f1a0d'],Brokoli:['agac','#3d8a2e','#5fae45'],'Jalapeño Turşusu':['halka','#5f9a34','#9cc46a'],'Salatalık':['dilim','#3f8a3a','#d6e8b0'],'Pancar Turşusu':['serit','#8d1a4c','#b43a70']};
 const CT=['#d79a55','#8a4a1c','#a5310f','#e6cf9d','#d4541f','#dda022'];
 const zar=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const tut=new Set();
 function dilimCiz(id,a0,a1,b,c1,c2,c3){const r=zar(id.length*77+c1.charCodeAt(2)),yeni=!tut.has(id);let o='',n={krem:1,tane:26,parca:13,top:6,dilim:6,halka:8,serit:8,agac:6,tavuk:17}[b];const N=[];
  for(let i=0;i<n;i++){let en=null,m=-1;for(let k=0;k<14;k++){const a=a0+(a1-a0)*(.12+.76*r()),q=30+Math.sqrt(r())*46,x=Math.cos(a)*q,y=Math.sin(a)*q,d=N.reduce((t,p)=>Math.min(t,Math.hypot(p[0]-x,p[1]-y)),99);if(d>m){m=d;en=[x,y,a]}}N.push(en)}
  if(b==='krem'){const a=(a0+a1)/2,q=56,w=Math.min(27,(a1-a0)*q*.54),x=Math.cos(a)*q,y=Math.sin(a)*q;let d='';for(let i=0;i<=40;i++){const t=i/40*6.2832,R=w*(1+.09*Math.sin(t*3+c1.length)+.05*Math.sin(t*7));d+=(i?'L':'M')+(x+Math.cos(t)*R).toFixed(1)+' '+(y+Math.sin(t)*R).toFixed(1)}
   o=`<path d="${d}Z" fill="${c1}" stroke="#0002"/><path d="M${x-w*.5} ${y}q${w*.5} ${-w*.75} ${w} ${-w*.05}M${x-w*.4} ${y+w*.35}q${w*.4} ${-w*.4} ${w*.8} 0" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3.4" stroke-linecap="round"/>`;for(let i=0;i<9;i++)o+=`<ellipse cx="${(x+(r()-.5)*w*1.4).toFixed(1)}" cy="${(y+(r()-.5)*w*1.4).toFixed(1)}" rx="2.1" ry="1.1" transform="rotate(${r()*180|0} ${x} ${y})" fill="${c2}"/>`;return`<g class="${yeni?'dus':''}" style="--i:0">${o}</g>`}
  N.forEach(([x,y,a],i)=>{const s=.85+r()*.35,d=r()*360|0,c=i%2?c2:c1;let g='';
   if(b==='tane')g=`<circle r="4" fill="${c}"/><circle cx="-1.2" cy="-1.4" r="1.2" fill="#fff" opacity=".5"/>`;
   if(b==='top')g=`<circle r="8.5" fill="${c1}"/><circle r="6.6" fill="${c2}"/><path d="M-4 0a4 4 0 0 1 8 0M-3 3a4 3 0 0 0 6 0" fill="#f6d9a0" opacity=".75"/>`;
   if(b==='dilim')g=`<circle r="9" fill="${c1}"/><circle r="7.2" fill="${c2}"/><path d="M0-4v8M-3.6-2l7.2 4M-3.6 2l7.2-4" stroke="#fff" stroke-opacity=".7" stroke-width="1.5"/>`;
   if(b==='halka')g=`<circle r="5" fill="none" stroke="${c}" stroke-width="4"/>`;
   if(b==='serit')g=`<path d="M-11 2Q0-7 11 2" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M-9 0Q0-8 8-1" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.6"/>`;
   if(b==='agac')g=`<path d="M-2 0h4l1 9h-6z" fill="#b9d28c"/>`+[[0,-4,6],[-6,0,5],[6,0,5],[-3,-7,4],[4,-7,4]].map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="${q[2]}" fill="${q[0]>0?c2:c1}"/>`).join('');
   if(b==='parca')g=`<rect x="-6" y="-5" width="12" height="10" rx="3.5" fill="${[c1,c2,c3][i%3]}"/>`;
   if(b==='tavuk')g=`<path d="M-11-3Q-7-10 1-8T11-2Q12 6 3 8T-10 5Q-13 1-11-3Z" fill="${c1}" stroke="#0003" stroke-width="1"/><path d="M-6-3Q0-7 6-3" stroke="#fff" stroke-opacity=".4" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
   o+=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g class="${yeni?'dus':''}" style="--i:${i}"><g transform="rotate(${b==='agac'?0:d}) scale(${s.toFixed(2)})">${g}</g></g></g>`});return o}
 const pr=zar(9);let pilav='';for(let i=0;i<330;i++){const a=pr()*6.283,q=Math.sqrt(pr())*82;pilav+=`<ellipse cx="${(Math.cos(a)*q).toFixed(1)}" cy="${(Math.sin(a)*q).toFixed(1)}" rx="4.2" ry="1.5" transform="rotate(${pr()*180|0} ${(Math.cos(a)*q).toFixed(1)} ${(Math.sin(a)*q).toFixed(1)})" fill="${pr()>.5?'#fffaf0':'#efe3c6'}"/>`}
 const tavAd=()=>{const B=boy[sec.b];return B.sabit?0:sec.t};
 function kase(){const B=boy[sec.b],w=B.m*1.35+B.g,tA=1.85,bir=(Math.PI*2-tA)/w;let a=-2.4,o='';const kul=new Set();
  const ekle=(id,ac,...v)=>{if(v[0]){const k=id+a.toFixed(2);kul.add(k);o+=dilimCiz(k,a,a+ac,...v)}a+=ac};
  ekle('t'+tavAd(),tA,'tavuk',CT[tavAd()]||'#c07a3c');
  for(let i=0;i<Math.max(B.m,B.g);i++){if(i<B.m){const x=sec.m[i]!=null?mez[sec.m[i]][0]:0;ekle('m'+x,bir*1.35,...(x?CM[x]||['krem','#f3ead0','#8fae4a']:[]))}if(i<B.g){const x=sec.g[i]!=null?gar[sec.g[i]]:0;ekle('g'+x,bir,...(x?CM[x]||['parca','#8fae4a','#d5452f','#f4c430']:[]))}}
  $('kase').innerHTML=`<defs><radialGradient id="kg"><stop offset=".78" stop-color="#4d5650"/><stop offset=".9" stop-color="#77827a"/><stop offset="1" stop-color="#4b534d"/></radialGradient></defs><ellipse cx="6" cy="10" rx="104" ry="102" fill="#1d1f18" opacity=".16"/><circle r="104" fill="url(#kg)"/><circle r="92" fill="#363d38"/><circle r="88" fill="#d9ccaa"/>${pilav}${o}`;tut.clear();kul.forEach(k=>tut.add(k))}
 const cip=(l,on,dolu,t)=>`<div class="cip">${l.map((x,i)=>`<button type="button" data-t="${t}" data-i="${i}" aria-pressed="${on(i)}" ${dolu&&!on(i)?'aria-disabled="true"':''}>${x}</button>`).join('')}</div>`;
 function ozet(){const B=boy[sec.b],m=sec.m.map(i=>mez[i]),g=sec.g.map(i=>gar[i]),T=tav[tavAd()];$('oad').textContent=`${B.u[0]}, ${B.u[1]} TL`;
  const mt=[T[0],...m.map(x=>x[0]),...g].join(', ')+' ve basmati pilav.';$('oic').textContent=mt;
  const a=[...new Set([T,...m].flatMap(x=>(x[4]||'').split(' ').filter(k=>AL[k])))];$('oal').textContent=(a.length?'Tavuk ve mezelerdeki alerjenler: '+a.map(k=>AL[k][0].toLocaleLowerCase('tr')).join(', ')+'. ':'')+'Soslara göre değişebilir, ekibimize sorun.';return`${B.u[0]} (${B.u[1]} TL): ${mt}`}
 function bciz(){const B=boy[sec.b];sec.m=sec.m.slice(0,B.m);sec.g=sec.g.slice(0,B.g);const od=document.activeElement?.dataset,ok=od?.t&&`[data-t="${od.t}"][data-i="${od.i}"]`;
  $('boylar').innerHTML=boy.map((x,i)=>`<button type="button" data-b="${i}" aria-pressed="${i===sec.b}">${x.u[0]}<small>${x.u[1]} TL</small></button>`).join('');
  $('secim').innerHTML=`<div class="gr"><h3>Tavuk <span>${B.sabit?'Bu bowl’da ızgara':'1 çeşit'}</span></h3>${cip(B.sabit?[tav[0][0]]:tav.map(x=>x[0]),i=>i===tavAd(),false,'t')}</div><div class="gr"><h3>Meze <span>${sec.m.length}/${B.m} seçildi</span></h3>${cip(mez.map(x=>x[0]),i=>sec.m.includes(i),sec.m.length>=B.m,'m')}</div><div class="gr"><h3>Garnitür <span>${sec.g.length}/${B.g} seçildi</span></h3>${cip(gar,i=>sec.g.includes(i),sec.g.length>=B.g,'g')}</div>`;
  if(ok)$('secim').querySelector(ok)?.focus({preventScroll:true});kase();ozet()}
 $('boylar').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;sec.b=+b.dataset.b;bciz();$('boylar').children[sec.b].focus({preventScroll:true})});
 $('secim').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.getAttribute('aria-disabled'))return;const {t,i}=b.dataset;if(t==='t'){if(!boy[sec.b].sabit)sec.t=+i}else{const l=sec[t],k=l.indexOf(+i);k>=0?l.splice(k,1):l.push(+i)}bciz()});
 const kar=n=>[...Array(n).keys()].map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
 $('karisik').addEventListener('click',()=>{const B=boy[sec.b];sec.t=kar(tav.length)[0];sec.m=kar(mez.length).slice(0,B.m);sec.g=kar(gar.length).slice(0,B.g);tut.clear();bciz()});
 $('kopya').addEventListener('click',async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(ozet());b.textContent='Kopyalandı'}catch{b.textContent='Kopyalanamadı'}setTimeout(()=>b.textContent='Seçimi kopyala',1800)});
 bciz()}

/* ---- çalışma saatleri (İzmir saatiyle) ---- */
const GUN=['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'],sa=h=>String(Math.floor(h)).padStart(2,'0')+'.'+String(Math.round(h%1*60)).padStart(2,'0');
const DE={8:'’de',9:'’da',10:'’da',11:'’de',12:'’de'},YE={17:'’ye',18:'’e',19:'’a',20:'’ye',21:'’e',22:'’ye',23:'’e'};
function saat(){const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Istanbul',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
 const g=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday),h=+p.hour+p.minute/60,b=SAATLER[g],ac=b&&h>=b[0]&&h<b[1];let t,k;
 if(ac){k=`Açık, ${sa(b[1])}${YE[b[1]]||'’e'} kadar`;t=`Şu an açığız, ${sa(b[1])}${YE[b[1]]||'’e'} kadar bekleriz`}
 else{let d=0;if(!(b&&h<b[0])){d=1;while(d<8&&!SAATLER[(g+d)%7])d++}const y=SAATLER[(g+d)%7],ne=d===0?'Bugün':d===1?'Yarın':GUN[(g+d)%7];k=`Kapalı, ${ne.toLocaleLowerCase('tr')} ${sa(y[0])}${DE[y[0]]||''} açılıyor`;t=`Şu an kapalıyız, ${ne.toLocaleLowerCase('tr')} ${sa(y[0])}${DE[y[0]]||''} açıyoruz`}
 $('durum').hidden=false;$('durum').textContent=k;$('durum').classList.toggle('acik',!!ac);$('ilb').textContent=t;
 const A=7,Z=22,y=x=>((x-A)/(Z-A)*100).toFixed(1)+'%';
 $('hafta').innerHTML=[1,2,3,4,5,6,0].map(i=>{const s=SAATLER[i];return`<div class="${i===g?'bug':''}"><span>${GUN[i]}</span><b>${s?`<s class="ac" style="left:${y(s[0])};width:${((s[1]-s[0])/(Z-A)*100).toFixed(1)}%">${sa(s[0])}–${sa(s[1])}</s>`:'<s>Kapalı</s>'}${i===g&&h>A&&h<Z?`<u style="left:${y(h)}" title="Şu an"></u>`:''}</b></div>`}).join('')}
saat();setInterval(saat,30000);
/* arama motorları için: saat ve fiyatlar da menu.js'den okunur, iki yerde güncelleme gerekmez */
{const L=JSON.parse($('ld').textContent),D=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],i=h=>sa(h).replace('.',':');
 L.openingHoursSpecification=SAATLER.flatMap((s,g)=>s?[{'@type':'OpeningHoursSpecification',dayOfWeek:D[g],opens:i(s[0]),closes:i(s[1])}]:[]);
 L.hasMenu={'@type':'Menu',url:'https://www.casagusto.tr/#menu',hasMenuSection:MENU.map(k=>({'@type':'MenuSection',name:k.ad,hasMenuItem:k.urunler.map(u=>({'@type':'MenuItem',name:u[0],...(u[2]&&{description:vir(u[2])}),offers:{'@type':'Offer',price:u[1],priceCurrency:'TRY'}}))}))};$('ld').textContent=JSON.stringify(L)}
}
