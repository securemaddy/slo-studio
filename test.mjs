import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const html=readFileSync('index.html','utf8'),nodes={},listeners={};
const el=id=>nodes[id]??={innerHTML:'',firstChild:{setAttribute(){}},querySelector(){return null},showModal(){this.open=true},close(){this.open=false}};
const context={document:{getElementById:el,addEventListener(k,f){listeners[k]=f},querySelectorAll:()=>[],querySelector:()=>null}};
const run=code=>runInNewContext(code,context);
run(html.split('<script>')[1].split('</script>')[0]);
const click=action=>listeners.click({target:{closest:()=>({dataset:{action}})}});
const input=(field,value)=>listeners.input({target:{dataset:{field},value}});
const check=(expr,want)=>assert.deepEqual(JSON.parse(JSON.stringify(run(expr))),want,expr);
check('budget(o).cap',1000);
check('budget(o).remaining',75);
check('percent(budget(o).sli)','99.975%');
check('rules(o).map(r=>[r.long,r.short,r.burn])',[[60,5,14.4],[360,30,6],[4320,360,1]]);
check("['7','28','30','90'].every(days=>rules({...o,days}).every(r=>r.burn>=1))",true);
check('budget({...o,volume:"500",used:"0"}).cap',0);
check('budget({...o,volume:"0"}).error.length>0',true);
check('budget({...o,target:"99.99999",volume:"1000000000000"}).cap',100000);
check('budget({...o,used:"1100"}).remaining',-10);
check('budget({...o,used:"1000"}).status','At limit');
check('budget({...o,used:"1000001"}).error.length>0',true);
check('priorResults({...o,history:"99,NaN"})',null);
check('priorResults({...o,history:""})',[]);
check('agreement({...o,alignment:align[1]},budget(o)).startsWith("Separate")',true);
check('agreement(o,budget({...o,used:"2000"})).startsWith("Meets")',true);
check('agreement(o,budget({...o,used:"2001"})).startsWith("Below")',true);
for(const tab of ['Target','SLA','Measurement','Alerts','Policy'])click('tab'+tab);
click('page1');click('demo');check('incident(o,budget(o)).added',750);
click('tail');check('incident(o,budget(o)).added',850);
check('incident(o,budget(o)).after.remaining',-10);
check('firstSignal(o,incident(o,budget(o)),rules(o)[0])','7 min');
click('spike');click('slow');click('page2');click('fix0-Measurement');
input('mode','Good minutes');input('used','0');check('budget(o).cap',43);
input('good','My interval');input('mode','Continuous time');input('used','0');
check('budget(o).cap',2592);
input('target','99.99');check('duration(budget(o).cap)','4m 19.2s');
input('used','259.2');check('budget(o).status','At limit');
input('mode','Good minutes');check('o.good','My interval');
input('mode','Events');check('o.source','Edge request log joined to application outcome');
check('o.used','250');
click('new');click('add3');check('o.source','Feed watermark monitor');check('state.items.length',4);
click('pick0');check('o.name','Availability');
click('export');assert.match(nodes.content.innerHTML,/Checkout API/);click('close');
check('validate(JSON.parse(JSON.stringify(state))).items.length',4);
assert.throws(()=>run('validate({version:1})'));
click('guide');click('close');click('files');click('blank');input('service','<script>');click('create');
assert.match(nodes.intro.innerHTML,/&lt;script&gt;/);
check('state.items.length',1);check('!!budget(o).error',true);
console.log('Model and simulated UI checks passed');
check("backtest(make(),Array(60).fill('100,2').join('\\n'))[0]",['Page 1h','Minute 60',1,0]);
check("backtest(make(),Array(60).fill('0,0').join('\\n'))[0]",['Page 1h','Unknown',0,1]);
assert.throws(()=>run("backtest(make(),'1,2')"));
click('restore');click('tabAlerts');click('backtest');click('sampleTest');
assert.match(nodes.result.innerHTML,/Minute 4489/);
console.log('Backtest checks passed');

// SRE-201. Sparse or rounded-away impact may never generate a timed alert.
for(const [rps,fail] of [['0.00001','100'],['0.001','50']]){
 click('restore');click('page1');input('rps',rps);input('share','100');input('fail',fail);
 check('rules(o).every(r=>firstSignal(o,incident(o,budget(o)),r)==="Insufficient data")',true);
 assert.match(nodes.projection.innerHTML,/Insufficient data/);
 assert.doesNotMatch(nodes.projection.innerHTML,/First signal/);
 assert.match(run('markdown(state)'),/Insufficient data for incident/);
}
click('restore');
for(const [v,valid] of [['6000',false],['6250',true]]){
 input('volume',v);check('!incident(o,budget(o)).error',valid);
}
// SRE-202. Compare only with an explicitly confirmed alignment.
for(const k of ['days','source','good','total','exclude','gaps','contract','sla','proof']){
 click('restore');input(k,k==='days'?'7':k==='sla'?'99.7':'Changed measurement');
 input('volume','1000000');input('used','250');
 check('o.alignment===pending',true);
 check('agreement(o,budget(o)).startsWith("Comparison paused")',true);
 assert.doesNotMatch(run('markdown(state)'),/Meets SLA threshold|Below SLA threshold/);
 click('page1');assert.match(nodes.right.innerHTML,/Comparison paused/);
 click('page0');click('tabSLA');input('alignment','Same scope and window');
 assert.match(nodes.contractResult.innerHTML,/Meets SLA threshold/);
}
click('restore');check('validate(JSON.parse(JSON.stringify(state)),true).items[0].alignment===pending',true);
// SRE-203. A kind switch creates its own definition. Old definitions survive.
click('tabMeasurement');input('kind','Correctness');check('o.source','');check('o.good','');
check('review(state,o).some(i=>i.level==="Fix"&&i.tab==="Measurement")',true);
input('source','My independent ledger');input('kind','Availability');check('o.source',run('make().source'));
input('kind','Correctness');check('o.source','My independent ledger');
check('!!evidenceIssue({...make(),kind:"Correctness"})',true);
check('[0,1,2,3,4].every(i=>!evidenceIssue(make(i)))',true);
check('validate(JSON.parse(JSON.stringify(state))).items.length',3);
// SRE-204. Fractional tolerance, exact exhaustion and breach differ.
for(const [count,bad,policy] of [[500,0,'Positive fractional'],[1500,1,'Positive fractional'],[1000,1,'Pause risky'],[1000,2,'Pause risky']]){
 click('restore');input('volume',String(count));input('used',String(bad));check('decision(o,budget(o)).startsWith("'+policy+'")',true)
}
click('restore');input('volume','500');input('used','0');input('sparsePolicy','Pause risky releases');
assert.match(run('decision(o,budget(o))'),/Conservative override/);
input('volume','1000000000000');input('used','1000000001');
check('budget(o).status','Breached');check('sliLabel(budget(o))','99.8999999999%');
// SRE-205. Approvals are revision-specific, time-limited and local.
function newService(){
 click('blank');
 for(const [k,v] of Object.entries({service:'Search API',team:'Discovery',journey:'Find a product',impact:'Lost conversions',deps:'Index with cached fallback'}))input(k,v);
 click('create');if(run('state.service')!=='Search API'||nodes.dialog.open)click('replaceService');
}
function enterEvidence(){
 input('evidenceMode','Observed');
 for(const [k,v] of Object.entries({target:'99.9',volume:'1000000',used:'100',history:'99.98,99.99',asOf:'2025-10-30',reference:'Search query #10'}))input(k,v);
 input('coverage','Complete');click('confirmCounts');check('isConfirmed(state,o)',true)
}
function searchDesign(){
 newService();
 input('name','Search success');input('kind','Latency');input('kind','Availability');check('o.name','Search success');
 for(const [k,v] of Object.entries({good:'Valid response without service faults',total:'Production searches including timeouts',source:'Search edge metrics',proof:'Count all 5xx and timeouts',exclude:'Exclude load tests',gaps:'Report unknown when gaps occur'}))input(k,v);
 click('tabTarget');enterEvidence();input('rationale','Support product search');input('owners','Discovery');click('approve');
}
searchDesign();
check('approvalStatus(o)','Reviewed');
check('approvalStatus(o,Date.parse(o.reviewed)+90*86400000)','Expired');
input('used','333');check('approvalStatus(o)','Draft');check('o.revision','2');
click('confirmCounts');click('approve');check('approvalStatus(o)','Reviewed');
input('stop','Emergency fixes only');check('approvalStatus(o)','Draft');check('o.revision','3');
click('approve');check('approvalStatus(o)','Reviewed');
click('service');input('journey','Changed customer outcome');click('apply');check('approvalStatus(o)','Draft');check('o.alignment===pending',true);
check('[o.volume,o.used,o.history,o.confirmed]',['','','','']);
click('approve');check('approvalStatus(o)','Draft');click('close');
console.log('SRE-201 through SRE-205 regression checks passed');
click('restore');input('warn','');input('used','1001');
check('decision(o,budget(o))===o.stop',true);
input('volume','6000');click('page1');
assert.match(nodes.right.innerHTML,/Baseline budget/);
assert.doesNotMatch(nodes.right.innerHTML,/Projected budget/);
console.log('Reviewer follow-up cases passed');
click('restore');input('target','99.99');input('rps','0.04');input('share','100');input('fail','5');
check('firstSignal(o,incident(o,budget(o)),rules(o)[0])','Insufficient data');
console.log('Sub-event window timing check passed');
// SRE-206. Real service templates and Custom must never inherit checkout data.
click('restore');input('owners','Training');click('approve');check('approvalStatus(o)','Draft');click('close');
click('service');input('service','Demo copy');click('apply');check('state.sample',true);
assert.match(run('markdown(state)'),/Example · illustrative only/);
newService();
for(let i=0;i<6;i++){
 click('new');click('add'+i);
 check('[o.volume,o.used,o.history,o.target,o.sla,o.source,o.good,o.proof,o.rationale]',Array(9).fill(''));
 check('!!budget(o).error',true);input('owners','Discovery');click('approve');check('approvalStatus(o)','Draft');click('close');
}
assert.doesNotMatch(run('markdown(state)'),/99.94, 99.91|Payment gateway|Meets SLA|Checkout API/);
searchDesign();input('owners','New team');
check('o.records[0].owners','Discovery');
assert.match(run('markdown(state)'),/Revision 1 · Search success · Discovery/);
click('approve');check('o.records.length',2);
check('validate(JSON.parse(JSON.stringify(state))).items[0].confirmed===o.confirmed',true);
check('validate(JSON.parse(JSON.stringify(state)),true).items[0].confirmed','');
check('validate(JSON.parse(JSON.stringify(state)),true).items[0].records[0].owners','Discovery');
// SRE-207. Definition and evidence changes revoke prior confirmation.
for(const k of ['source','good','total','exclude','gaps','days','proof']){
 searchDesign();input(k,k==='days'?'7':'Changed '+k);
 check('[o.volume,o.used,o.history,o.asOf,o.reference,o.confirmed]',Array(6).fill(''));
 check('o.previous.includes("99.98,99.99")',true);
 check('approvalStatus(o)','Draft');
 assert.doesNotMatch(run('markdown(state)').split('## Archived reviews')[0],/99.98,99.99/);
 assert.match(run('markdown(state)').split('## Archived reviews')[1],/99.98,99.99/);
 click('approve');check('approvalStatus(o)','Draft');click('close');
}
searchDesign();input('good','Return relevant results successfully');enterEvidence();click('approve');
check('approvalStatus(o)','Reviewed');
input('kind','Latency');check('o.name','Search success');check('o.volume','');
input('kind','Availability');check('o.name','Search success');check('o.volume','1000000');check('o.confirmed','');
check('approvalStatus(o)','Draft');
console.log('SRE-206, SRE-207, provenance, names and decision history passed');
// SRE-208 through 210. Dates are guidance. Review snapshots are distinct from scenario data.
click('restore');
check('[0,7,8,30,31,90,91].map(age=>dateAdvice(state,{...o,asOf:utcDay(Date.UTC(2026,11,30)-age*dayMs)},Date.UTC(2026,11,30)).band)',[0,0,1,1,2,2,3]);
check('dateAdvice(state,{...o,asOf:"2024-03-01",days:"28"}).period','2024-02-03 to 2024-03-01 UTC');
check('dateAdvice(state,{...o,asOf:"2026-02-29"}).label','Check date');
check('dateAdvice(state,{...o,asOf:"2099-01-01"}).label','Check date');
check('dateAdvice(state,o,Date.UTC(2026,11,30)).suggested','2026-11-30 to 2026-12-29 UTC');
input('asOf','2020-01-01');check('budget(o).remaining',75);
assert.match(nodes.datePanel.innerHTML,/Historical analysis/);
assert.match(nodes.comparison.innerHTML,/1,000/);
click('page1');click('tail');assert.match(nodes.right.innerHTML,/Simulated policy outcome/);
assert.match(nodes.right.innerHTML,/Historical analysis/);
check('incident(o,budget(o)).after.remaining',-10);
click('page2');assert.match(nodes.workspace.innerHTML,/Simulated policy outcome/);
assert.doesNotMatch(run('markdown(state)'),/Current action|authorised to deploy/);
click('page0');click('bands');input('recent','31');click('applyBands');check('validBands([31,30,90])',false);
input('recent','3');click('applyBands');check('state.bands',[3,30,90]);
newService();input('name','Login');input('good','Completed logins');input('total','Valid attempts');
click('tabTarget');input('target','99.9');input('volume','1000000');input('used','100');input('asOf','2020-01-01');click('approve');
check('approvalStatus(o)','Reviewed');check('isConfirmed(state,o)',false);
check('JSON.parse(o.records[0].snapshot).target','99.9');
input('target','99.95');click('approve');
check('o.records.map(r=>JSON.parse(r.snapshot).target)',['99.9','99.95']);
check('validate(JSON.parse(JSON.stringify(state)),true).items[0].records.length',2);
assert.match(run('markdown(state)'),/Archived reviews/);
click('tabPolicy');assert.match(nodes.decision.innerHTML,/Simulated policy outcome/);
console.log('UTC guidance, historical simulation and revision snapshots passed');
// Pizza lesson. The saved artwork must survive embedding byte for byte.
const encoded=html.match(/id="sliceArt"[^>]+base64,([^"]+)"/)[1];
assert.ok(readFileSync('reliability-by-the-slice.png').equals(Buffer.from(encoded,'base64')));
newService();
const before=run('JSON.stringify(state)');
click('learn');
assert.equal(nodes.pizza.open,true);
assert.match(nodes.pizzaResult.innerHTML,/97%/);
assert.match(nodes.pizzaResult.innerHTML,/1 over budget/);
for(let late=0;late<=100;late++){
 nodes.lateCount.oninput({target:{value:String(late)}});
 check('pizzaMetrics('+late+')',{onTime:100-late,allowed:2,left:2-late,met:late<=2,credit:late>5});
}
click('late2');assert.match(nodes.pizzaResult.innerHTML,/Exactly at limit/);
click('late5');assert.match(nodes.pizzaResult.innerHTML,/No credit is due/);
click('late6');assert.match(nodes.pizzaResult.innerHTML,/Credit due/);
click('pizzaReset');assert.equal(nodes.lateCount.value,'3');
click('pizzaCheckout');check('[practice.i,page]',[0,0]);click('returnDraft');
assert.equal(run('JSON.stringify(state)'),before);
click('restore');click('learn');click('pizzaCheckout');check('page',0);click('returnDraft');
console.log('Pizza illustration, 101 delivery cases, navigation and draft isolation passed');
// Studio 2.4 lessons and draft isolation. Exercise the same buttons as the UI.
const localDrafts=new Map();
context.localStorage={setItem:(k,v)=>localDrafts.set(k,v),getItem:k=>localDrafts.get(k)};
newService();input('name','My unpublished objective');click('tabPolicy');
const home24=run('JSON.stringify([state,index,page,tab])'),stored24=localDrafts.get('slo-studio.v2.6');
assert.ok(stored24.includes('My unpublished objective'));
const lessonHas=text=>assert.ok(nodes.content.innerHTML.includes(text),'Missing lesson text '+text);
click('examples');
check('scenarios.length',6);
for(const [i,cap,added] of [[0,1000,750],[1,50,42],[2,20,14],[3,30000,16200],[4,3,2],[5,10000,4500]]){
 lessonHas('data-action="case-'+i+'"');click('case-'+i);
 check('budget(o).cap',cap);
 check('review(state,o).some(r=>r.level==="Fix")',false);
 check('validate(JSON.parse(JSON.stringify(state))).items[0].kind===o.kind',true);
 check('incident(o,budget(o)).added',added);
 click('math');lessonHas('Budget consumed');lessonHas('Paired alert windows');
 if(i===0){lessonHas('SLA margin');lessonHas('99.975%');lessonHas('14.4×');lessonHas('750 whole events');}
 if(i===2)lessonHas('20.16 minutes');
 click('close');click('page1');
 if(i===4){
  assert.ok(nodes.projection.innerHTML.includes('Insufficient data'));
  assert.ok(!nodes.right.innerHTML.includes('mathLab'));
  check('calculationView(o,true).includes("Insufficient data")',true);
  click('page0');input('target','99.9');check('budget(o).cap',0);
 }else{
  click('mathLab');lessonHas('Projected bad');lessonHas('Budget remaining');
  if(i===0){lessonHas('First modelled match at minute 7');lessonHas('125×');lessonHas('At limit')}
  if(i===2)lessonHas('one more bad minute');
  click('close');
  if(i===2){input('minutes','15');check('incident(o,budget(o)).after.status','Breached')}
  if(i===3){input('share','40');check('incident(o,budget(o)).added',32400)}
 }
 click('page2');click('examples');
}
click('close');click('files');click('import');lessonHas('Your original draft is safe');click('close');
assert.ok(stored24===localDrafts.get('slo-studio.v2.6'));
click('returnDraft');assert.ok(home24===run('JSON.stringify([state,index,page,tab])'));
click('learn');click('pizzaCheckout');check('[practice.i,page]',[0,0]);
click('returnDraft');assert.ok(home24===run('JSON.stringify([state,index,page,tab])'));
click('myths');assert.equal(nodes.content.innerHTML.match(/<details class="myth"/g).length,6);
click('quiz');lessonHas('Choose one answer');
for(const picks of [[0,0,0,0,0],[1,1,1,1,1],[2,2,2,2,2],[3,3,3,3,3],[2,1,3,0,1]]){
 click('retryQuiz');
 for(const [i,pick] of picks.entries()){
  const id='answer-'+i+'-'+pick;
  lessonHas(id);click(id);click(id);check('answers.length',i+1);
  for(const label of run('questions['+i+'][3].map(a=>a[1])'))lessonHas(label);
  click('quiz');
 }
 check('scoreQuiz()',picks.filter((v,i)=>v===[2,1,3,0,1][i]).length);
 click('reviewQ-1');lessonHas('Back to results');click('quiz');
}
lessonHas('5 / 5');click('retryQuiz');check('scoreQuiz()',0);click('close');
assert.ok(home24===run('JSON.stringify([state,index,page,tab])'));
check('calculationView({...make(),mode:"Continuous time",used:"120"},false).includes("43.2 minutes")',true);
check('calculationView({...make(),volume:"500",used:"0"},false).includes("one more bad event")',true);
check('calculationView({...make(),good:"<b>Example</b>"},false).includes("&lt;b&gt;Example")',true);
check('calculationView({...make(),volume:"0"},false).includes("Zero traffic")',true);
check('calculationView({...make(),days:"7"},false).includes("10,080")',true);
check('calculationView({...make(),alignment:pending},false).includes("Comparison paused")',true);
console.log('2.4 passed · Six services, worked calculations, all quiz choices, myths, storage and draft isolation');

// A discoverable, actionable usage guide should retain all eight steps.
assert.ok(nodes.start.innerHTML.includes('How to use'));
click('guide');
assert.ok(nodes.content.innerHTML.includes('8 · Review and export'));
assert.ok(nodes.content.innerHTML.includes('Checkout replay'));
assert.ok(nodes.content.innerHTML.includes('Project → Validate JSON'));
click('close');
console.log('Usage guide checks passed');
// Home intentions, navigation, and draft preservation.
click('restore');
const savedHome=run('JSON.stringify(state)');
click('home');
assert.equal(nodes.home.hidden,false);
assert.equal(nodes.studio.hidden,true);
for (const action of ['homeLearn','homeDesign','homeExamples','homeLab','resumeWork','homeGuide','homeQuiz','homeMyths']) assert.ok(nodes.home.innerHTML.includes('data-action="'+action+'"'),action);
assert.ok(run('JSON.stringify(state)')===savedHome);
click('homeLearn');assert.ok(nodes.pizza.open);
click('pizzaCheckout');check('[landing,page,practice.i]',[false,0,0]);click('step-Incident');
assert.equal(nodes.studio.hidden,false);
click('tail');check('incident(o,budget(o)).after.remaining',-10);
click('returnDraft');assert.equal(run('JSON.stringify(state)'),savedHome);
click('home');click('homeExamples');assert.ok(nodes.content.innerHTML.includes('Kubernetes platform'));
click('case-2');check('[landing,page,practice.i]',[false,0,2]);
click('step-Incident');check('page',1);
click('step-Measurement');check('[page,tab]',[0,'Measurement']);
assert.ok(nodes.designPath.innerHTML.includes('aria-current="step"'));
click('home');assert.ok(nodes.home.innerHTML.includes('Continue practice'));
click('homeReturn');assert.equal(run('JSON.stringify(state)'),savedHome);
click('home');click('homeDesign');assert.ok(nodes.dialog.open);
click('close');check('landing',true);assert.equal(run('JSON.stringify(state)'),savedHome);
click('homeDesign');for(const [k,v] of Object.entries({service:'Inventory API',team:'Inventory',journey:'Check stock before purchase',deps:'Stock store',impact:'Unable to order'}))input(k,v);
click('create');check('[state.service,landing,page,tab]', ['Inventory API',false,0,'Measurement']);
click('step-Target');input('target','99.9');input('volume','1000000');input('used','250');
const inventory=run('JSON.stringify(state)');
click('step-Policy');assert.ok(nodes.workspace.innerHTML.includes('Next · Simulate'));
click('page1');click('step-Review');check('page',2);
click('home');assert.ok(nodes.home.innerHTML.includes('Resume my design'));
click('homeLab');check('[practice.i,page]',[0,1]);click('returnDraft');
assert.equal(run('JSON.stringify(state)'),inventory);
click('home');click('resumeWork');check('[landing,page]',[false,2]);
click('step-Measurement');check('[page,tab]',[0,'Measurement']);
assert.ok(nodes.designPath.innerHTML.includes('data-action="step-Service"'));
console.log('Home paths, design navigation, incident practice, custom draft preservation passed');


// v2.5: explicitly confirm replacing custom drafts; cancellation retains the original.
click('home');click('homeDesign');input('service','Replacement API');click('create');
check('state.service','Inventory API');lessonHas('Replace and continue');
click('backToService');check('draft.service','Replacement API');click('close');
check('state.service','Inventory API');
click('homeDesign');input('service','Replacement API');click('create');click('replaceService');check('state.service','Replacement API');
click('step-Target');assert.ok(nodes.workspace.innerHTML.includes('Which data should I use?'));
click('home');click('homeWalkthrough');lessonHas('Start guided design');click('close');
click('homeWorked');check('[practice.i,page]',[0,0]);click('returnDraft');check('state.service','Replacement API');
console.log('2.5 guided journey, contextual evidence and safe draft replacement passed');

// v2.6 guided API design, evidence selection, and completed-window safeguards.
const oldDraft=run('JSON.stringify(state)');
click('home');click('homeAssistant');click('wizard-next');check('wizardStep',0);
input('service','Orders API');input('journey','Submit an order');input('team','Commerce');click('wizard-next');
click('wizard-next');check('wizardStep',1);
input('eligible','All valid order submission attempts');input('success','return a durable order acknowledgement');input('failures','Timeouts, overload and failed acknowledgements');click('wizard-next');
click('wizard-next');check('wizardStep',3);
click('wizard-data-Observed');click('wizard-next');check('wizardStep',3);
click('wizard-data-Unavailable');click('wizard-next');check('wizardStep',4);
assert.match(nodes.content.innerHTML,/No data yet/);
click('wizard-open');assert.equal(run('JSON.stringify(state)'),oldDraft);
click('wizard-return');click('wizard-open');click('wizard-replace');
check('[state.service,o.evidenceMode,o.target,o.volume]',['Orders API','Unavailable','','']);
assert.match(run('budget(o).error'),/No measurements yet/);
assert.match(run('markdown(state)'),/Measurement plan/);
click('home');click('homeAssistant');input('service','Orders API');input('journey','Submit an order');click('wizard-next');
input('eligible','Valid submissions');input('success','return an acknowledgement');input('failures','Timeouts and errors');click('wizard-next');
input('measurement','Application or gateway logs');input('location','Ingress');input('verification','Match order records');input('exclude','Exclude tests');input('gaps','Compare with independent counts');click('wizard-next');
click('wizard-data-Illustrative');click('wizard-example');input('target','99.9');click('wizard-next');
assert.match(nodes.content.innerHTML,/At limit/);click('wizard-open');click('wizard-replace');
check('budget(o).cap',100);check('budget(o).status','At limit');check('isConfirmed(state,o)',false);
input('evidenceMode','Observed');check('[o.volume,o.used,o.coverage]',['','','Not assessed']);
input('volume','100000');input('used','100');input('asOf',run('utcDay(Date.now())'));input('reference','Ingress query');input('coverage','Complete');assert.match(run('budget(o).error'),/completed UTC window/);
click('confirmCounts');check('isConfirmed(state,o)',false);click('close');
input('asOf',run('utcDay(Date.now()-dayMs)'));check('o.coverage','Not assessed');
input('coverage','Incomplete');assert.match(run('budget(o).error'),/Unknown data/);
input('coverage','Complete');check('budget(o).status','At limit');click('confirmCounts');check('isConfirmed(state,o)',true);
console.log('2.6 guided API design, safe replacement, no-data, illustrative and observed safeguards passed');

// Include companion HTTP labs in the existing CI regression suite.
await import('./http/test.mjs');
