const el=id=>document.getElementById(id);
const families=['All codes','Information','Success','Redirection','Client error','Server error'];
const keywords={401:'auth login',403:'permissions denied',404:'missing',418:'teapot',429:'rate limit throttling',502:'proxy',503:'outage',504:'timeout upstream'};
const frequent=[200,400,401,403,404,429,500,502,503,504];
const family=n=>Math.floor(n/100);
const url=n=>n===504?'504.html':'#'+n;
let selected=0;
el('filters').innerHTML=families.map((f,i)=>'<button class="c'+i+'" data-family="'+i+'">'+(i?i+'xx · ':'')+f+'</button>').join('');
function render(){
 const terms=el('q').value.trim().toLowerCase().split(/\s+/).filter(Boolean);
 const matches=registry.filter(([n,title])=>{
   const hay=[n,title,keywords[n]||'',family(n)+'xx',families[family(n)],notes[n][0]].join(' ').toLowerCase();
   return (!selected||family(n)===selected)&&terms.every(t=>hay.includes(t))
 });
 if(!terms.length&&!selected)matches.sort((a,b)=>Number(frequent.includes(b[0]))-Number(frequent.includes(a[0])));
 el('total').textContent=matches.length+' status '+(matches.length===1?'code':'codes');
 el('cards').innerHTML=matches.map(([n,title])=>'<a class="entry c'+family(n)+'" href="'+url(n)+'"><span>'+n+'</span>'+title+'<i>'+(n===504?'Interactive timeout lab':families[family(n)])+'</i></a>').join('')||'<p class="empty">No matching registry entry. Clear the filters or try a status like 429. Vendor-specific codes are outside this catalog.</p>';
 for(const b of el('filters').children)b.setAttribute('aria-pressed',+b.dataset.family===selected);
 return matches
}
el('filters').onclick=e=>{if(e.target.dataset.family!==undefined){selected=+e.target.dataset.family;render()}};
el('q').oninput=render;
el('clear').onclick=()=>{selected=0;el('q').value='';render();el('q').focus()};
el('find').onsubmit=e=>{e.preventDefault();const m=render();if(m.length===1)location.href=url(m[0][0]);else el('total').scrollIntoView({block:'center'})};
function reference(code,ref){
 if(code===417)return 'https://www.rfc-editor.org/rfc/rfc9110.html#section-10.1.1';
 if(code===507)return 'https://www.rfc-editor.org/rfc/rfc4918.html#section-11.5';
 if(code===451)return 'https://www.rfc-editor.org/rfc/rfc7725.html#section-4';
 if(code===429)return 'https://www.rfc-editor.org/rfc/rfc6585.html#section-4';
 return ref
}
function route(){
 const n=Number(location.hash.slice(1)),index=registry.findIndex(([code])=>code===n);
 if(n===504){location.replace('504.html');return}
 el('catalog').hidden=index>=0;el('detail').hidden=index<0;
 if(index<0){document.title='HTTP Explorer v1.1 · SLO Studio';const anchor=location.hash.slice(1);if(['budget','retries','no-response'].includes(anchor))el(anchor).scrollIntoView();else window.scrollTo(0,0);return}
 const [,title,ref]=registry[index], [meaning,check,rule]=notes[n],f=family(n);
 document.title=n+' '+title+' · HTTP Explorer';
 const adjacent=[registry[index-1],registry[index+1]].filter(Boolean).map(([code,name])=>'<a href="'+url(code)+'">'+code+' '+name+'</a>').join(' ');
 el('detail').innerHTML='<p><a href="#codes">All status codes</a> / '+f+'xx / '+families[f]+'</p><section class="c'+f+'"><span class="code">'+n+'</span><h1 class="detailTitle" tabindex="-1">'+title+'</h1><p>'+meaning+'</p><h3>What to check</h3><p>'+check+'</p><h3>Should I retry?</h3><p>'+retryAdvice[n]+'</p><h3>Does it affect the SLO?</h3><p>'+rule+'</p><a href="'+reference(n,ref)+'">HTTP reference</a><a href="#retries">Retry lab</a><a href="#budget">Budget lab</a><a href="504.html">Try the timeout lab</a></section><p>'+adjacent+'</p>';
 el('detail').querySelector('h1').focus({preventScroll:true});window.scrollTo(0,0)
}
function budget(){
 const rate=el('rate').value,miss=el('miss').value;
 el('rateHint').textContent={bad:'A customer below the agreed quota was blocked.',good:'The service correctly enforced a limit and the objective measures policy enforcement.',excluded:'Over-quota attempts fall outside this service commitment.'}[rate];
 el('missHint').textContent={bad:'The item should exist, but routing or storage failed.',good:'The requested item does not exist. A negative lookup is the correct answer.',excluded:'This group falls outside the agreed lookup population.'}[miss];
 const total=1000000-(rate==='excluded'?600:0)-(miss==='excluded'?300:0);
 const bad=500+(rate==='bad'?600:0)+(miss==='bad'?300:0)+(el('wrong').checked?100:0);
 el('blind').textContent=el('wrong').checked?'The outcome check catches all 100 incorrect replies.':'A status-only SLI misses 100 real failures. With outcome checks, the SLI would be '+((total-bad-100)*100/total).toFixed(5)+'%.';
 const consumed=bad*100000/total;
 el('eligible').textContent=total.toLocaleString('en-US');el('bad').textContent=bad.toLocaleString('en-US');
 el('ratio').textContent=((total-bad)*100/total).toFixed(5)+'%';
 el('remaining').textContent=(100-consumed).toFixed(2)+'%';
 el('spent').style.width=Math.min(100,consumed)+'%';
 el('spent').style.background=consumed>100?'#ff9486':'#a7e3ce';
 el('outcome').textContent=consumed.toFixed(2)+'% consumed · '+(bad*1000>total?'SLO breached':bad*1000===total?'At limit':'Within target');
 el('whole').textContent=Math.floor(total/1000).toLocaleString('en-US')+' whole failures allowed'
}
el('budget').onchange=budget;el('initial').onclick=()=>{el('rate').value='bad';el('miss').value='excluded';el('wrong').checked=true;budget()};
function amplification(){
 const retries=Number(el('retryCount').value),layers=Number(el('depth').value);
 const attempts=1+retries,peak=attempts**layers;
 el('retryValue').value=retries;el('depthValue').value=layers;
 el('last').textContent=peak.toLocaleString('en-US');el('single').textContent=String(attempts);
 el('chain').innerHTML=Array.from({length:layers},(_,i)=>{
  const count=attempts**(i+1);
  return '<div><span>Layer '+(i+1)+'</span><i aria-hidden="true"><em style="width:'+(count/peak*100)+'%"></em></i><b>'+count.toLocaleString('en-US')+'</b></div>'
 }).join('');
 const sum=Array.from({length:layers},(_,i)=>attempts**(i+1)).reduce((a,b)=>a+b,0);
 el('aggregate').textContent='With retries at every layer, '+peak.toLocaleString('en-US')+' reach the last service. Total calls across all links: '+sum.toLocaleString('en-US')+'.';
 el('formula').textContent='(1 initial call + '+retries+' '+(retries===1?'retry':'retries')+') raised to '+layers+' = '+peak.toLocaleString('en-US')+' downstream '+(peak===1?'attempt':'attempts')+'.';
}
el('retryCount').oninput=el('depth').oninput=amplification;
el('retryReset').onclick=()=>{el('retryCount').value=2;el('depth').value=3;amplification()};
amplification();
window.addEventListener('hashchange',route);render();budget();route();
