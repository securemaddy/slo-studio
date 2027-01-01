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
const advice=['','Track the final response or handoff before deciding whether a retry is necessary.','Verify the application outcome before repeating a successful or accepted operation.','Check the destination, redirect limit and method semantics before following a redirect or replaying a write.','Correct the request or resolve the cause first. Avoid repeating writes unless duplicate effects are prevented.','Retry only transient failures when replay is safe. Respect Retry-After, use backoff with jitter and stay within the caller’s deadline.'];
function route(){
 const n=Number(location.hash.slice(1)),index=registry.findIndex(([code])=>code===n);
 if(n===504){location.replace('504.html');return}
 el('catalog').hidden=index>=0;el('detail').hidden=index<0;
 if(index<0){document.title='HTTP Explorer · SLO Studio';if(location.hash==='#budget')el('budget').scrollIntoView();else window.scrollTo(0,0);return}
 const [,title,ref]=registry[index], [meaning,check,rule]=notes[n],f=family(n);
 document.title=n+' '+title+' · HTTP Explorer';
 const adjacent=[registry[index-1],registry[index+1]].filter(Boolean).map(([code,name])=>'<a href="'+url(code)+'">'+code+' '+name+'</a>').join(' ');
 el('detail').innerHTML='<p><a href="#codes">All status codes</a> / '+f+'xx / '+families[f]+'</p><section class="c'+f+'"><span class="code">'+n+'</span><h1 class="detailTitle" tabindex="-1">'+title+'</h1><p>'+meaning+'</p><h3>What to check</h3><p>'+check+'</p><h3>Should I retry?</h3><p>'+([305,306,418,510].includes(n)?'Check the implementation before taking any automatic action.':n===425?'Wait until the handshake is complete and avoid early data.':advice[f])+'</p><h3>Does it affect the SLO?</h3><p>'+rule+'</p><a href="'+ref+'">HTTP specification</a><a href="504.html">Try the timeout lab</a></section><p>'+adjacent+'</p>';
 el('detail').querySelector('h1').focus({preventScroll:true});window.scrollTo(0,0)
}
function budget(){
 const total=1000000-(el('rate').checked?0:600)-(el('miss').checked?0:300);
 const bad=500+(el('rate').checked?600:0)+(el('miss').checked?300:0)+(el('wrong').checked?100:0);
 const consumed=bad*100000/total;
 el('eligible').textContent=total.toLocaleString('en-US');el('bad').textContent=bad.toLocaleString('en-US');
 el('ratio').textContent=((total-bad)*100/total).toFixed(5)+'%';
 el('remaining').textContent=(100-consumed).toFixed(2)+'%';
 el('spent').style.width=Math.min(100,consumed)+'%';
 el('spent').style.background=consumed>100?'#ff9486':'#a7e3ce';
 el('outcome').textContent=consumed.toFixed(2)+'% consumed · '+(bad*1000>total?'SLO breached':bad*1000===total?'At limit':'Within target');
 el('whole').textContent=Math.floor(total/1000).toLocaleString('en-US')+' whole failures allowed'
}
el('budget').onchange=budget;el('initial').onclick=()=>{el('rate').checked=el('wrong').checked=true;el('miss').checked=false;budget()};
window.addEventListener('hashchange',route);render();budget();route();
