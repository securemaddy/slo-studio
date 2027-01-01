import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=name=>readFileSync(new URL(name,import.meta.url),'utf8');
const {registry,notes}=runInNewContext(read('codes.js')+';({registry,notes})');
assert.equal(registry.length,64);
assert.equal(new Set(registry.map(r=>r[0])).size,64);
for(const [code,title,url] of registry){
 assert.ok(title&&code>=100&&code<=599);
 assert.match(url,/^https:\/\/www\.(iana\.org|rfc-editor\.org)\//);
 assert.equal(notes[code].length,3);
 assert.ok(notes[code].every(value=>value.length>15));
}
const nodes={},el=id=>nodes[id]??={style:{},children:[],value:''};
runInNewContext(read('codes.js')+'\n'+read('explorer.js'),{document:{getElementById:el},window:{addEventListener(){},scrollTo(){}},location:{hash:''}});
for(const rate of [false,true])for(const miss of [false,true])for(const wrong of [false,true]){
 Object.assign(el('rate'),{checked:rate});el('miss').checked=miss;el('wrong').checked=wrong;el('budget').onchange();
 const total=999100+600*rate+300*miss,fail=500+600*rate+300*miss+100*wrong;
 assert.equal(el('remaining').textContent,((1-fail/(total/1000))*100).toFixed(2)+'%');
 assert.equal(el('ratio').textContent,((1-fail/total)*100).toFixed(5)+'%');
}
console.log('PASS 64 registry entries and eight classification scenarios');
