import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=name=>readFileSync(new URL(name,import.meta.url),'utf8');
const {registry,notes,retryAdvice}=runInNewContext(read('codes.js')+';({registry,notes,retryAdvice})');
assert.equal(registry.length,64);
assert.equal(new Set(registry.map(r=>r[0])).size,64);
for(const [code,title,url] of registry){
 assert.ok(title&&code>=100&&code<=599);
 assert.match(url,/^https:\/\/www\.(iana\.org|rfc-editor\.org)\//);
 assert.equal(notes[code].length,3);
 assert.ok(retryAdvice[code]?.length>20,code);
 assert.ok(notes[code].every(value=>value.length>15));
}
const nodes={},el=id=>nodes[id]??={style:{},children:[],value:''};
runInNewContext(read('codes.js')+'\n'+read('explorer.js'),{document:{getElementById:el},window:{addEventListener(){},scrollTo(){}},location:{hash:''}});
assert.match(retryAdvice[507],/separate user action/);
assert.match(retryAdvice[304],/cached representation/);
assert.match(retryAdvice[417],/100-continue/);
assert.match(retryAdvice[421],/different connection/);
assert.match(notes[451][1],/origin server or intermediary/);
const modes=['good','bad','excluded'];
for(const rate of modes)for(const miss of modes)for(const wrong of [false,true]){
 el('rate').value=rate;el('miss').value=miss;el('wrong').checked=wrong;el('budget').onchange();
 const total=999100+600*(rate!=='excluded')+300*(miss!=='excluded');
 const fail=500+600*(rate==='bad')+300*(miss==='bad')+100*wrong;
 assert.equal(el('eligible').textContent,total.toLocaleString('en-US'));
 assert.equal(el('bad').textContent,fail.toLocaleString('en-US'));
 assert.equal(el('remaining').textContent,((1-fail/(total/1000))*100).toFixed(2)+'%');
 assert.equal(el('ratio').textContent,((1-fail/total)*100).toFixed(5)+'%');
 assert.ok(el('outcome').textContent.includes(fail>total/1000?'SLO breached':'Within target'));
}
el('initial').onclick();assert.equal(el('eligible').textContent,'999,700');
assert.equal(el('remaining').textContent,'-20.04%');
for(let r=0;r<=4;r++)for(let layers=1;layers<=5;layers++){
 el('retryCount').value=r;el('depth').value=layers;el('depth').oninput();
 let calls=1;for(let hop=0;hop<layers;hop++)calls*=r+1;
 assert.equal(el('last').textContent,calls.toLocaleString('en-US'));
 assert.equal(el('single').textContent,String(r+1))
}
el('retryReset').onclick();assert.equal(el('last').textContent,'27');assert.match(el('aggregate').textContent,/39/);
el('limit').value=30;el('errors').value=750;
runInNewContext(read('504.html').split('<script>')[1].split('</script>')[0],{document:{getElementById:el,querySelectorAll:()=>[]}});
for(const time of [29,30,31]){
 el('latency').value=time;el('latency').oninput();
 assert.ok(el('result').innerHTML.includes(time<30?'200 OK':'504 Gateway Timeout'));
}
for(const n of [0,750,1000,1250,2000]){
 el('errors').value=n;el('errors').oninput();
 assert.equal(el('left').textContent,(100-n/10)+'%');
 assert.equal(el('sli').textContent,((1000000-n)/10000).toFixed(3)+'%')
}
console.log('PASS 64 entries, 18 eligibility scenarios, 25 retry combinations, 3 deadline and 5 budget boundaries');
