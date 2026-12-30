// Interactive lessons use the same budget and incident model as the editor.
const scenarios=[
 {service:'Checkout API',topic:'Availability',icon:'pulse',task:'Can you keep the SLO during a slow rollback?',tryIt:'Select Checkout replay in Incident lab. Shorten detection to 1 minute and mitigation to 7. Compare the remaining budget.'},
 {service:'Bank transfers',topic:'Correctness',icon:'check',task:'Did every accepted transfer settle exactly once?',tryIt:'Compare a 99.99% target with 99.999%. Investigate duplicate and missing transfers even if the overall ratio meets the target.',
 team:'Payments integrity',journey:'Move money once, to the right account',deps:'Transfer ledger and settlement reconciliation',impact:'Incorrect balances or duplicate payments',
 spec:{kind:'Correctness',name:'Correct settlement',target:'99.99',volume:'500000',used:'12',history:'99.998,99.992,99.997',good:'Transfers with exactly one matching debit and credit for the correct amount, currency and accounts within 15 minutes',total:'Unique accepted transfers whose settlement deadline has elapsed',source:'Transfer journal joined to both account ledgers',proof:'Reconcile each transfer ID against expected ledger entries. Flag mismatches, duplicates and missing entries.',exclude:'Deduplicate client retries using the transfer ID. Exclude requests declined before acceptance.',gaps:'Count missing settlement entries as bad. Flag gaps in the acceptance journal as unknown.',rationale:'Detect rare incorrect settlements separately from API response success.',rps:'2',share:'10',fail:'50',detect:'1',mitigate:'5',recover:'2'}},
 {service:'Kubernetes platform',topic:'Good minutes',icon:'design',task:'Can developers deploy across the cluster?',tryIt:'Add 14 failed minutes in Incident lab. Compare the result with 15. A failed minute can contain successful probes.',
 team:'Platform engineering',journey:'Schedule a test workload in every supported zone',deps:'API server, scheduler, networking and worker capacity',impact:'Delayed deployments during an incident',
 spec:{kind:'Availability',name:'Deployment probes',mode:'Good minutes',target:'99.95',days:'28',volume:'',used:'6',minutes:'14',history:'99.98,99.93,99.97',good:'Minutes in which a scheduled test pod reaches Ready in all three zones before the probe deadline',total:'Every UTC minute in the rolling 28-day period',source:'External synthetic deployer with per-zone outcomes',proof:'Create one pod per zone each minute and check readiness by the end of that minute.',exclude:'Include maintenance and capacity failures. Count each minute only once, even when several zones fail.',gaps:'Missing probe results count as bad in this conservative example. Monitor the probe runner separately.',rationale:'Represent the developer deployment experience across zones.'}},
 {service:'Kafka streaming',topic:'Processing latency',icon:'clock',task:'How many events reach consumers within 2 seconds?',tryIt:'Test a consumer slowdown. Change affected traffic from 20% to 40% and compare failures. Partition lag alone cannot establish delivery time.',
 team:'Streaming',journey:'See an order update promptly',deps:'Broker, consumer group and destination store',impact:'Customers see stale order status',
 spec:{kind:'Latency',name:'End-to-end delivery',target:'99.9',volume:'30000000',used:'14000',history:'99.94,99.87,99.96',good:'Events committed to the destination within 2 seconds of producer acknowledgement',total:'All acknowledged event IDs at least 2 seconds old',source:'Producer acknowledgements matched to completed writes by event ID',proof:'Compare matched timestamps across synchronised clocks with a 2 second limit.',exclude:'Deduplicate retried writes by event ID. Include events with no consumer completion.',gaps:'Treat unmatched IDs as late. Flag clock skew or missing producer data as unknown.',rationale:'Measure time to visible updates instead of broker health.',rps:'200',share:'20',fail:'75',detect:'2',mitigate:'6',recover:'2'}},
 {service:'EMR / Spark pipeline',topic:'Data freshness',icon:'clock',task:'Is the newest complete dataset ready for analysts?',tryIt:'Raise the target from 99.5% to 99.9%. See why one missed hourly check can breach a high target, even if every Spark job eventually succeeds.',
 team:'Data platform',journey:'Query an up-to-date hourly report',deps:'EMR jobs, object storage and table metadata',impact:'Reports show outdated figures',
 spec:{kind:'Freshness',name:'Hourly freshness',target:'99.5',volume:'720',used:'2',history:'99.72,99.44,99.86',good:'Hourly checks where the latest complete partition is no more than 75 minutes old',total:'Every scheduled hourly check over 30 days',source:'Independent hourly query of the published table watermark',proof:'Compare the scheduled timestamp with the latest complete partition watermark. Maximum age 75 minutes.',exclude:'Use one check per hour. Include delayed jobs and skip duplicate checks.',gaps:'A missed check counts as bad. Alert separately on a broken monitor.',rationale:'Protect reporting deadlines even when batch retries succeed.',rps:'0.00028',share:'100',fail:'100',detect:'60',mitigate:'60',recover:'0'}},
 {service:'AI inference',topic:'Composite SLI',icon:'target',task:'Did users receive a usable answer quickly enough?',tryIt:'Compare the peak burn with a 99.5% target and a 99.9% target. This checks delivery and format. Factual accuracy needs a separate evaluation.',
 team:'Inference platform',journey:'Receive a complete structured response within 3 seconds',deps:'Model endpoint and response validator',impact:'Timeouts or malformed output interrupt the workflow',
 spec:{kind:'Composite',name:'Usable responses',target:'99.5',volume:'2000000',used:'6000',history:'99.7,99.6,99.2',good:'Valid attempts returning a complete, schema-valid response in 3 seconds or less',total:'All eligible production inference attempts, including timeouts and overload rejections',source:'Client traces joined to response validator outcomes',proof:'Join by attempt ID. Require successful completion, schema validation and elapsed time ≤ 3 seconds.',exclude:'Exclude invalid input and test traffic. Count a slow malformed response only once.',gaps:'Count timeouts as bad. Flag lost client traces for independent coverage review.',rationale:'Capture whether downstream software can use a response by its deadline.',rps:'25',share:'40',fail:'50',detect:'4',mitigate:'10',recover:'2'}}
];
let practice=null;
function exampleProject(i){
 const s=scenarios[i];
 if(i===0)return sample();
 return {version:2,sample:true,service:s.service,team:s.team,journey:s.journey,deps:s.deps,impact:s.impact,items:[{...make(5),...s.spec}]}
}
function openPractice(i,which=0){
 const home=practice?.home||{state,index,page,tab};
 landing=false;
 practice={home,i};state=exampleProject(i);index=0;page=which;tab='Target';draw();
}
function leavePractice(){
 if(!practice)return;
 ({state,index,page,tab}=practice.home);practice=null;landing=false;draw()
}
function listExamples(){
 show('Service examples','<p>Try a fictional service in the designer. Practice changes last until you return to your draft or switch examples. Export a copy to keep them.</p><div class="caseGrid">'+scenarios.map((s,i)=>{
 const a=exampleProject(i).items[0];
 return '<button class="case" data-action="case-'+i+'"><span class="line"><i class="c'+(i%4)+'">'+icon(s.icon)+'</i><b>'+s.service+'</b></span><small>'+s.topic+' · '+a.target+'% over '+a.days+' days</small><span>'+s.task+'</span></button>'
 }).join('')+'</div>')
}
const myths=[
 ['Every service should aim for 100%.','Choose a target around the cost of user harm.','A dashboard can tolerate a short delay. A transfer ledger needs strong protections against even one incorrect posting. Test the cost of another nine before promising it.'],
 ['HTTP 200 means the request succeeded.','Validate the user outcome.','A payment endpoint could return 200 after charging twice. Compare the expected transaction with the ledger to measure correctness.'],
 ['99.9% always allows 43 minutes of downtime.','The unit and the window decide.','Over 30 days, continuous time permits 43 minutes and 12 seconds. A good-minute objective allows 43 whole bad minutes. One million requests allow 1,000 failures, with no reliable conversion to downtime.'],
 ['Missing an SLO automatically breaches the SLA.','Check both thresholds and their definitions.','At 97% on-time delivery you miss a 98% team goal while meeting a 95% promise. If contract dates or exclusions differ, obtain separate measurements.'],
 ['An exhausted budget always freezes deployments.','Apply the policy the team agreed to.','Teams might pause risky releases, permit emergency repairs or require extra review. A simulation cannot authorise production changes.'],
 ['Recovery instantly restores the error budget.','Past failures stay in the rolling window.','Recovery can stop new failures. The ratio also changes as good traffic arrives and old events leave the window. Track those events before predicting recovery.']
];
function mythsPage(){
 show('Six common misconceptions','<p>Open a claim to see what changes in practice.</p>'+myths.map(([claim,fact,example],i)=>'<details class="myth" '+(i===0?'open':'')+'><summary>'+String(i+1).padStart(2,'0')+' · '+claim+'</summary><p><b>'+fact+'</b></p><p>'+example+'</p></details>').join('')+bt('quiz','Check your understanding →','','primary space'))
}
const questions=[
 ['SLO and SLA','For the same requests and month, the SLO is 99.9%, the SLA is 99.5%, and the measured SLI is 99.7%. What happened?',2,[
 ['Both were met.','99.7% falls short of the 99.9% internal target.'],['Both were missed.','The customer threshold is lower than the measured 99.7%.'],['SLO missed, SLA met.','99.5% ≤ 99.7% < 99.9%. The internal budget is exceeded, but the promise holds.'],['SLO met, SLA missed.','The internal target is the stricter one in this example.']]],
 ['Error budget','The SLO is 99.9% across 1,000,000 requests. There have been 250 failures. At this fixed volume, how much budget remains?',1,[
 ['25%','250 of the 1,000 permitted failures have been used. That is the consumed share.'],['75%','1,000,000 × 0.001 = 1,000 allowed. The remaining 750 are 75% of that allowance.'],['99.975%','This is the observed good-request percentage, the SLI.'],['750%','750 is a count. Divide by the 1,000 allowed failures before converting to a percentage.']]],
 ['Measurement units','A request-based objective permits 1,000 failed requests this month. How many minutes of downtime does that guarantee?',3,[
 ['43 minutes and 12 seconds','That is a continuous-time allowance for 99.9% over 30 days.'],['1,000 minutes','Requests do not each represent a minute of service.'],['Zero minutes','A full outage could still affect fewer than 1,000 requests at low traffic.'],['There is no fixed duration.','The affected volume depends on traffic, duration and whether the failure is partial.']]],
 ['Burn rate','Your SLO is 99.9%. During one hour, 1% of requests fail. What is the burn rate over that hour?',0,[
 ['10×','The allowed ratio is 0.1%. The observed 1% divided by 0.1% is 10. Check both alert windows before paging.'],['1×','A 1× burn would mean exactly 0.1% failed.'],['0.1×','That reverses the division. Put the observed bad ratio first.'],['100×','A 100× burn here would require a 10% failure rate.']]],
 ['Recovery','The service is healthy again after a short outage. What happens to the 30-day rolling error budget?',1,[
 ['It immediately returns to 100%.','Service recovery does not remove the earlier failed requests.'],['Failures still count until they leave the window.','New successes can improve the ratio as older events expire. The timing depends on traffic and the age of the failures.'],['It resets at midnight on the first of the month.','A rolling window advances continuously. A calendar month has a different boundary.'],['It can never recover.','Old failures eventually leave the rolling window.']]]
];
let answers=[];
function scoreQuiz(){return answers.filter((v,i)=>questions[i][2]===v).length}
function quizPage(){
 const i=answers.length;
 if(i===questions.length){
  show('Your result','<div class="quizScore">'+scoreQuiz()+' / '+i+'</div><p>Review any question or start a fresh attempt. Your score stays in this tab.</p>'+questions.map(([topic],j)=>bt('reviewQ-'+j,(answers[j]===questions[j][2]?'✓ ':'↻ ')+topic,'','choice')).join('')+'<div class="line wrap space">'+bt('retryQuiz','Try again','','primary')+bt('examples','Try a service')+'</div>');
  return
 }
 renderQuestion(i,false)
}
function renderQuestion(i,reviewing){
 const [topic,question,right,options]=questions[i],picked=answers[i],done=picked!==undefined;
 const buttons=options.map(([choice,why],j)=>{
 const verdict=j===right?(j===picked?'Your choice · Correct':'Correct'):j===picked?'Your choice':'';
 return done?'<div class="answer '+(j===right?'ok':j===picked?'warn':'')+'"><b>'+choice+'</b> '+(verdict?'<strong>'+verdict+'</strong>':'')+'<p>'+why+'</p></div>':bt('answer-'+i+'-'+j,String.fromCharCode(65+j)+'. '+choice,'','choice')
 }).join('');
 show('Question '+(i+1)+' of '+questions.length,'<div class="bar"><div style="width:'+(100*(i+Number(done))/questions.length)+'%"></div></div><div class="row space"><span class="tag">'+topic+'</span><small>'+(answers.length?'Score '+scoreQuiz()+' / '+answers.length:'Choose one answer')+'</small></div><h3 class="question">'+question+'</h3>'+(done?note(picked===right?'Correct. Here is how each option compares.':'Review your choice and the correct answer below.',picked===right?'ok':'warn'):'')+buttons+(done?bt('quiz',reviewing?'Back to results':i===questions.length-1?'See results →':'Next question →','','primary space'):''))
}

// Read the current objective rather than duplicating example answers.
function calculationView(a,projected){
 const base=budget(a);
 if(base.error)return note(esc(base.error),'warn');
 const x=projected?incident(a,base):null;
 if(x?.error)return note(esc(x.error),'warn');
 if(x&&tooSparse(a,base,x))return note('Insufficient data to project this incident. Use observed counts to assess the budget.','warn');
 const b=x?x.after:base,loss=b.loss/1e5,N=v=>num(v,10);
 const calc=(title,formula,arithmetic,detail='')=>'<div class="calc"><b>'+esc(title)+'</b><p>'+esc(formula)+'</p><code>'+esc(arithmetic)+'</code>'+(detail?'<p>'+esc(detail)+'</p>':'')+'</div>';
 let body='<p>'+esc(a.name||a.kind)+' · '+a.days+' days · '+esc(a.mode)+'. Display values may be rounded.</p>';
 if(a.good&&a.total)body+='<div class="scope"><p><b>Good</b> · '+esc(a.good)+'</p><p><b>Eligible</b> · '+esc(a.total)+'</p></div>';
 if(x){
  if(b.event){
   body+=calc('Exposure','Event rate × incident duration in seconds',N(a.rps)+' × '+N(x.end*60)+' ≈ '+N(x.traffic)+' eligible events');
   body+=calc('Additional failures','Events/min × affected fraction × failure fraction × effective minutes',N(x.rate)+' × '+N(+a.share/100)+' × '+N(+a.fail/100)+' × ('+N(x.full)+' + '+N(a.recover)+' ÷ 2) ≈ '+N(x.added),'Detection plus mitigation gives '+N(x.full)+' minutes at peak. Linear recovery contributes half its duration. Round expected failures to the nearest event.');
   body+=calc('Peak bad ratio','Affected share × failure rate among affected events',percent(a.share)+' × '+percent(a.fail)+' = '+percent(x.frac*100));
   body+=calc('Peak burn rate','Peak bad ratio ÷ allowed bad ratio',percent(x.frac*100)+' ÷ '+percent(loss)+' = '+N(x.burn)+'×');
   body+=calc('Time to exhaust at peak','Remaining allowance before the incident ÷ failures per minute',x.exhaust===0?'Already exhausted':x.frac?N(base.raw-base.bad)+' ÷ '+N(x.rate*x.frac)+' = '+N(x.exhaust)+' min':'No additional burn','This estimate holds peak traffic and impact constant. It does not forecast the rolling recovery date.');
  }
  body+=calc('Projected bad '+b.unit,'Previous bad outcomes + additional bad outcomes',N(base.bad)+' + '+N(x.added)+' = '+N(b.bad),'The eligible total stays fixed.');
 }
 if(!b.event)body+=calc('Window size','Days × '+(b.minute?'minutes':'seconds')+' per day',a.days+' × '+N(b.minute?1440:86400)+' = '+N(b.n)+' '+b.unit);
 body+=calc('SLI','Good '+b.unit+' ÷ eligible '+b.unit+' × 100','('+N(b.n)+' − '+N(b.bad)+') ÷ '+N(b.n)+' × 100 = '+sliLabel(b));
 body+=calc('Allowed error','100% − SLO target','100% − '+percent(a.target)+' = '+percent(loss));
 body+=calc('Error budget','Window total × allowed error fraction',N(b.n)+' × '+N(loss/100)+' = '+N(b.raw)+' '+b.unit,b.time?'Continuous allowance · '+b.show(b.cap):'Round down to '+N(b.cap)+' whole '+b.unit+'. Keep the exact allowance for percentages.');
 if(b.time)body+=calc('Downtime allowance','Seconds ÷ 60 = minutes',N(b.raw)+' ÷ 60 = '+N(b.raw/60)+' minutes');
 body+=calc('Budget consumed','Bad outcomes ÷ exact allowance × 100',N(b.bad)+' ÷ '+N(b.raw)+' × 100 ≈ '+N(100-b.remaining)+'%');
 body+=calc('Budget remaining','100% − consumed percentage','100% − '+N(100-b.remaining)+'% ≈ '+N(b.remaining)+'%',N(Math.abs(b.left))+(b.time?' ':' whole ')+b.unit+(b.left<0?' over budget.':' available.')+' '+b.status+'.');
 if(a.sla){
  body+=a.alignment===align[0]&&valid(a.sla,.00001,100,5)?calc('SLA margin','SLO target − SLA threshold',percent(a.target)+' − '+percent(a.sla)+' = '+N(a.target-a.sla)+' percentage points',agreement(a,b)):note(esc(agreement(a,b)));
  if(valid(a.fees,0,1e12,2)&&valid(a.credit,0,100,3))body+=calc('Illustrative credit if triggered','Eligible fees × credit percentage',N(a.fees)+' × '+percent(a.credit)+' ≈ '+num(a.fees*a.credit/100,2),'Check the contract for eligibility and caps.');
 }
 if(!b.time&&b.left===0&&b.remaining>0)body+=note('A fraction of the allowance remains, but one more bad '+(b.event?'event':'minute')+' would breach the objective.','warn');
 body+='<h3>Paired alert windows</h3><p>Threshold = burn multiple × allowed error. Both windows must exceed the same threshold. The model caps the long window to keep the multiple at least 1×.</p>';
 for(const r of rules(a)){
  if(r.error){body+=note(esc(r.error),'warn');continue}
  const multiple=N(r.burn)+'×';
  body+=calc(r.action+' · '+span(r.long)+' and '+span(r.short),'Window minutes × budget share ÷ long lookback minutes',N(a.days*1440)+' × '+percent(a[r.key])+' ÷ '+r.long+' ≈ '+multiple,multiple+' × '+percent(loss)+' ≈ '+percent(r.threshold)+(r.unreachable?' · unreachable':''));
  if(x&&b.event){
   const signal=firstSignal(a,x,r),t=parseInt(signal,10);
   if(Number.isFinite(t)){
    const ratio=w=>percent(100*(x.at(Math.min(t,x.end))-x.at(Math.max(0,t-w)))/(w*x.rate));
    body+=calc('First modelled match at minute '+t,'Expected failures ÷ eligible events in each lookback',span(r.long)+' → '+ratio(r.long)+' · '+span(r.short)+' → '+ratio(r.short),'Evaluated once a minute, assuming healthy traffic before the incident.');
   }else body+='<p>Modelled signal · '+signal+'</p>'
  }
 }
 return body;
}
function trainingAction(a){
 if(a==='math'||a==='mathLab'){show(a==='math'?'How the budget works':'How the incident changes the budget',calculationView(o,a==='mathLab'));return true}
 if(a==='examples'){listExamples();return true}
 if(/^case-[0-5]$/.test(a)){$('dialog').close();openPractice(Number(a.slice(5)));return true}
 if(a==='returnDraft'){leavePractice();return true}
 if(a==='myths'){mythsPage();return true}
 if(a==='quiz'||a==='retryQuiz'){if(a==='retryQuiz')answers=[];quizPage();return true}
 if(/^answer-[0-4]-[0-3]$/.test(a)){
  const [,i,v]=a.split('-').map(Number);
  if(i===answers.length){answers.push(v);renderQuestion(i,false)}
  return true
 }
 if(answers.length===questions.length&&/^reviewQ-[0-4]$/.test(a)){renderQuestion(Number(a.slice(-1)),true);return true}
 if(practice&&['blank','validate','import','restore','reset','checkoutReplace','validateFile','create'].includes(a)){
  show('Return to your draft first','<p>Your original draft is safe. Export any exercise changes you want to keep before leaving practice.</p>'+bt('export','Export practice','download','choice')+bt('endPractice','Return to draft','arrow','choice'));return true
 }
 if(a==='endPractice'){$('dialog').close();leavePractice();return true}
 return false
}
