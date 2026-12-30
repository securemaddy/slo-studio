// Model. Event and minute compliance uses integer arithmetic in 1/100000 percent.
const models=['Events','Good minutes','Continuous time'];
const evidenceModes=['Unspecified','Illustrative','Observed','Unavailable'];
const coverageModes=['Not assessed','Complete','Incomplete'];
const kinds=['Availability','Latency','Correctness','Freshness','Composite','Custom'];
const examples=[
 ['Availability','Successful responses, including valid business declines','All valid checkout calls, including timeouts and overload rejections','Edge request log joined to application outcome','Exclude malformed and test calls. Count each request once.','99.9','1000000','250','99.94, 99.91, 99.97','99.8'],
 ['Latency','Successful responses in ≤ 500 ms','All successful checkout requests','Edge timing histogram with a 500 ms boundary','Exclude failed calls here. Track them under availability.','99','999750','6200','99.4, 98.9, 99.3',''],
 ['Correctness','Orders with exactly one correct payment and confirmation by the deadline','Unique accepted orders whose 10 minute deadline has passed','Order ledger reconciled with payment records','Deduplicate retries by order ID. Include missing confirmations as bad.','99.99','500000','8','99.998, 99.997, 99.996',''],
 ['Freshness','Checks where the latest record is ≤ 15 minutes old','Every scheduled one-minute check','Feed watermark monitor','Count missing scheduled checks as bad.','99.5','43200','35','',''],
 ['Composite','Attempts confirmed correctly within five seconds','All valid attempts including timeouts','Client traces joined to confirmed orders','Deduplicate client retries by checkout ID.','99.5','1000000','450','',''],
 ['Custom','','','','','99.9','1000000','0','','']
];
function make(i=0){
 const [name,good,total,source,exclude,target,volume,used,history,sla]=examples[i];
 return {evidenceMode:'Illustrative',coverage:'Not assessed',origin:'Example',asOf:'',reference:'',confirmed:'',bound:'',previous:'',proof:proofs[i],owners:'',reviewed:'',revision:'1',signedRevision:'',expiry:'90',minSample:'10',sparsePolicy:'Request review',name,kind:kinds[i],mode:models[0],days:'30',good,total,source,exclude,target,volume,used,history,sla,
 gaps:i===5?'':'Check coverage against independent counts. Mark gaps unknown and alert the owner.',
 rationale:i<3?'Protect checkout completion during peak traffic.':'',approval:'Pending',alignment:sla?'Same scope and window':pending,
 terms:sla?'Review service credits for affected merchants.':'',contract:'',fees:'',credit:'',
 fast:'2',slow:'5',ticket:'10',warn:'25',caution:'Require a smaller canary and owner review.',
 stop:'Pause risky changes. Permit reviewed emergency and security fixes.',
 resume:'Verify recovery, positive budget, canary health and owner approval before resuming.',
 rps:'10',share:'25',fail:'50',detect:'2',mitigate:'8',recover:'0',minutes:'10',seconds:'120'};
}
function sample(){return {version:2,service:'Checkout API',team:'Payments',journey:'Complete a purchase without a duplicate charge',deps:'Payment gateway and order ledger',impact:'Failed checkouts and lost orders',sample:true,items:[make(0),make(1),make(2)]}}
const num=(v,p=6)=>Number(v).toLocaleString('en-US',{maximumFractionDigits:p});
const percent=v=>num(v,8)+'%';
const valid=(v,min,max,places=0)=>typeof v==='string'&&/^\d+(\.\d+)?$/.test(v)&&v>=min&&v<=max&&(v.split('.')[1]||'').length<=places;
const targetOK=v=>valid(v,.00001,99.99999,5);
const daysList=['7','28','30','90'];
function duration(sec){
 const sign=sec<0?'−':'',s=Math.abs(sec);
 return sign+[Math.floor(s/3600)+'h',Math.floor(s%3600/60)+'m',num(s%60,7)+'s'].filter(x=>!/^0[hms]$/.test(x)).join(' ')||'0s'
}
function completeWindow(a,now=Date.now()){
 const end=Date.parse(a.asOf+'T00:00:00Z'),today=Math.floor(now/86400000)*86400000;
 return /^\d{4}-\d{2}-\d{2}$/.test(a.asOf)&&Number.isFinite(end)&&end<today&&end>=Date.parse('0001-04-01T00:00:00Z')&&new Date(end).toISOString().slice(0,10)===a.asOf;
}
function budget(o){
 if(o.evidenceMode==='Unavailable')return {error:'No measurements yet. Define the SLI and collect data, or explicitly choose illustrative inputs.'};
 if(o.evidenceMode==='Observed'&&o.source?.startsWith('Not instrumented yet'))return {error:'No measurement source has been instrumented. Use an instrumentation plan or illustrative inputs.'};
 if(o.evidenceMode==='Observed'&&(o.coverage!=='Complete'||!completeWindow(o)))return {error:'Observed full-window SLI requires a completed UTC window and complete telemetry coverage. Unknown data cannot be assumed healthy. Use illustrative mode for practice.'};
 const event=o.mode===models[0],minute=o.mode===models[1],time=o.mode===models[2];
 const n=event?+o.volume:o.days*(minute?1440:86400);
 if(!targetOK(o.target)||!daysList.includes(o.days)||!models.includes(o.mode))return {error:'Enter an SLO above 0 and below 100 with up to five decimals.'};
 if(event&&!valid(o.volume,1,1e12))return {error:'Enter 1 to 1 trillion eligible events. Zero traffic gives no SLI.'};
 if(!valid(o.used,0,n,time?5:0))return {error:'Bad outcomes must be between zero and the full window total. Use whole counts, or seconds with up to five decimals.'};
 const loss=10000000-Math.round(o.target*1e5),raw=n*loss/1e7;
 const cap=time?raw:Number(BigInt(n)*BigInt(loss)/10000000n);
 const bad=+o.used,delta=BigInt(n)*BigInt(loss)-BigInt(Math.round(bad*(time?1e5:1)))*(time?100n:10000000n);
 const left=time?Number(delta)/1e7:cap-bad,remaining=Number(delta)/n/loss*100;
 return {event,minute,time,n,loss,raw,cap,bad,left,remaining,sli:(n-bad)/n*100,unit:event?'events':minute?'minutes':'seconds',show:v=>time?duration(v):num(v),status:left<0?'Breached':delta===0n?'At limit':left===0?'No whole failures left':'Within target'};
}
function agreement(o,b){
 if(!o.sla)return 'No SLA attached';
 if(!valid(o.sla,.00001,100,5))return 'Invalid SLA target';
 if(o.alignment===pending)return 'Comparison paused. Confirm that the contract matches this measurement.';
 if(o.alignment!=='Same scope and window')return 'Separate measurement required. No direct comparison.';
 
 if(b.error)return 'Check the SLO inputs';
 const short=BigInt(b.n)*BigInt(10000000-Math.round(o.sla*1e5))<BigInt(Math.round(b.bad*(b.time?1e5:1)))*(b.time?100n:10000000n);
 return (short?'Below':'Meets')+' SLA threshold · '+num(o.target-o.sla)+' pp internal margin';
}
function rules(o){
 // Preserve the 30-day reference windows. Cap the long window at the
 // selected share of the period to avoid recommending burns below 1.
 return [['Page','fast',60],['Page','slow',360],['Ticket','ticket',4320]].map(([action,key,base])=>{
 const f=o[key];if(!valid(f,.01,100,3))return {error:'Budget shares must be 0.01–100% with up to three decimals.'};
 const span=o.days*1440*f/100,long=Math.min(base,Math.floor(span+1e-9)),short=Math.max(1,Math.round(long/12));
 if(long<=short)return {error:'Increase the budget share to allow two distinct windows.'};
 const burn=span/long,threshold=burn*(100-o.target);
 return {action,key,long,short,burn,threshold,unreachable:threshold>=100-1e-10};
 });
}
function priorResults(o){
 let a=o.history.trim().split(/[,\n]/).map(x=>x.trim());
 return o.history.trim()===''?[]:a.every(v=>valid(v,0,100,6))?a.map(Number):null;
}
function incident(o,b){
 if(b.error)return b;
 if(!b.event){
 const val=b.time?o.seconds:o.minutes;
 if(!valid(val,0,b.n-b.bad,b.time?5:0))return {error:'Choose a duration or interval count within the remaining good portion of the window.'};
 const after=budget({...o,used:String(+(b.bad+Number(val)).toFixed(5))});
 return {after,added:+val};
 }
 if(!valid(o.rps,.00001,1e9,5)||![o.share,o.fail].every(s=>valid(s,0,100,5))||![o.detect,o.mitigate,o.recover].every(s=>valid(s,0,129600,3)))return {error:'Enter positive traffic, percentages from 0 to 100 and nonnegative minute durations.'};
 const full=+o.detect + +o.mitigate,end=full + +o.recover,rate=o.rps*60,frac=o.share*o.fail/10000;
 if(!end||end>o.days*1440||rate*end>b.n+.000001)return {error:'Incident time and traffic must fit inside the selected window. Check traffic and duration.'};
 const at=t=>{let r=Math.min(+o.recover,Math.max(0,t-full));return rate*frac*(Math.min(full,t)+(r?r-r*r/(2*o.recover):0))};
 if(rate*end>b.n-b.bad+.000001)return {error:'Incident traffic and earlier failures must both fit in the window. Prior failures are outside the incident.'};
 const added=Math.round(at(end));
 if(b.bad+added>b.n)return {error:'The combined failure count exceeds the fixed eligible volume.'};
 const after=budget({...o,used:String(b.bad+added)});
 const exhaust=b.raw<=b.bad?0:frac?(b.raw-b.bad)/(rate*frac):Infinity;
 return {after,added,full,end,rate,frac,at,exhaust,burn:frac*1e7/b.loss,traffic:Math.round(rate*end)};
}
function review(s,o){
 const b=budget(o),h=priorResults(o),issues=[];
 const add=(tab,msg,level='Review')=>issues.push({tab,msg,level});
 const d=dateAdvice(s,o);
 if(d.band>0||d.age===0||d.label==='Check date')add('Target',d.label+' · '+d.tip);
 if(!s.sample&&!isConfirmed(s,o))add('Target','These inputs are hypothetical, unavailable or unconfirmed. For observed data, select Observed, check coverage and record a completed window, source and counts.');
 if(o.evidenceMode==='Observed'&&o.source?.startsWith('Not instrumented yet'))return {error:'No measurement source has been instrumented. Use an instrumentation plan or illustrative inputs.'};
 if(o.evidenceMode==='Observed'&&(o.coverage!=='Complete'||!completeWindow(o)))add('Target','Observed evidence is incomplete or the window is not complete. Do not treat unknown outcomes as good.','Fix');
 if(![s.team,s.service,s.journey,s.impact,s.deps].every(t=>t.trim()))add('Service','Document the owner, journey, business impact and dependencies.','Fix');
 if(![o.name,o.good,o.total,o.source,o.exclude,o.gaps].every(t=>t.trim()))add('Measurement','Complete the measurement definition, including exclusions and missing data.','Fix');
 const issue=evidenceIssue(o);
 if(issue)add('Measurement',issue,'Fix');
 if(!valid(o.minSample,1,1e9))add('Alerts','Set a positive whole sample minimum.','Fix');
 if(o.kind==='Availability'&&/\b(ms|seconds?|milliseconds?|latency|within)\b|\dms\b/i.test(o.good))add('Measurement','A timing condition may combine latency with availability. Check whether Composite is a better label.');
 if(b.error)add('Target',b.error,'Fix');
 else {
 if(!b.time&&b.left===0&&b.remaining>0)add('Policy','Positive budget remains, but one more failure would breach the target. Review the fractional allowance policy.');
 if(b.left<0)add('Policy','This scenario exceeds the budget. Explore the recovery policy.');
 else if(b.remaining===0||(b.left>0&&b.remaining<=+o.warn))add('Policy','Budget is constrained. Review the release policy.');
 const rr=rules(o);
 if(rr.some(r=>r.error||r.unreachable))add('Alerts','At least one threshold is invalid or unreachable. Adjust the budget fractions.','Fix');
 else if(!b.time&&rr.some(r=>r.short*b.n/(o.days*1440)*r.threshold/100<1))add('Alerts','One bad outcome can cross a short-window threshold at average volume. Backtest both windows before paging.');
 }
 if(!h)add('Target','Use comma-separated historical SLI percentages from 0 to 100.','Fix');
 else if(!h.length)add('Target','Add historical windows to test feasibility.');
 else if(h.some(v=>v<+o.target))add('Target',h.filter(v=>v<+o.target).length+' of '+h.length+' prior windows missed this target. Document an improvement plan.');
 if(!o.rationale.trim())add('Target','Record why this target fits the user journey.');
 if(!valid(o.expiry,1,3650))add('Target','Review interval must be 1–3,650 days.','Fix');
 if(approvalStatus(o)==='Expired')add('Target','Your optional review reminder is due. Revisit the design assumptions.');
 if(o.sla){
 if(!valid(o.sla,.00001,100,5))add('SLA','Correct the SLA percentage.','Fix');
 if(o.alignment===pending)add('SLA','Confirm whether the contract still uses the same scope, measurement and window.','Fix');
 else if(o.alignment!=='Same scope and window')add('SLA','Measure contract performance separately. The scopes or windows differ.');
 else if(+o.sla>=+o.target)add('SLA','Internal objective has no positive margin over the SLA.');
 if(agreement(o,b).startsWith('Below'))add('SLA','SLI is below the comparable SLA threshold. Review contractual terms.','Fix');
 if(!o.terms.trim()||(o.alignment!=='Same scope and window'&&!o.contract.trim()))add('SLA','Document the contract boundary and breach consequence.');
 }
 if(!valid(o.warn,0,100,2)||![o.stop,o.resume,o.caution].every(x=>x.trim()))add('Policy','Set a warning percentage and define release, exception and recovery actions.','Fix');
 return issues.sort((a,b)=>a.level.localeCompare(b.level));
}

// Consecutive one-minute event counts. Use complete lookbacks only.
function backtest(a,text){
 if(a.mode!=='Events'||!targetOK(a.target))throw Error('Choose an event objective with a valid target.');
 const rows=text.trim().split(/\r?\n/);
 if(rows.length>129600)throw Error('Use up to 90 days of minute counts.');
 const n=[0],bad=[0];
 for(const [i,row] of rows.entries()){
 const pair=row.split(',').map(x=>x.trim());
 if(pair.length!==2||!valid(pair[0],0,1e10)||!valid(pair[1],0,+pair[0]))throw Error('Check minute '+(i+1)+'. Use eligible,bad with whole counts.');
 n.push(n[i]+Number(pair[0]));bad.push(bad[i]+Number(pair[1]));
 }
 return rules(a).map(r=>{
 if(r.error||r.unreachable)return ['Unavailable','—','—','—'];
 let first=null,hits=0,unknown=0;
 for(let t=r.long;t<n.length;t++){
 const pass=w=>{
 const count=n[t]-n[t-w];
 if(!count)return null;
 return (bad[t]-bad[t-w])/count*100>r.threshold+1e-10;
 };
 const l=pass(r.long),s=pass(r.short);
 if(l===null||s===null){unknown++;continue}
 if(l&&s){first??=t;hits++}
 }
 return [r.action+' '+span(r.long),rows.length<r.long?'Need '+r.long+' rows':first?'Minute '+first:unknown===rows.length-r.long+1?'Unknown':'None',hits,unknown]
 });
}
// Policy choices in Studio are editable examples, not external standards.
const pending='Reconfirm scope and window';
const proofLabels={
 Availability:'Which service errors and timeouts count as bad?',
 Latency:'Timing boundary, threshold and unit',
 Correctness:'Source of truth and reconciliation rule',
 Freshness:'Timestamp or watermark and maximum age',
 Composite:'Required outcomes and shared attempt identifier',
 Custom:'How will an independent check verify this result?'
};
const proofs=['Count gateway timeouts, rejected overload and server failures.',
'From edge receipt to response completion, 500 ms.',
'Compare each accepted order ID to the ledger. Require exactly one matching payment.',
'Compare event watermark with scheduled time. Maximum age 15 minutes.',
'Join checkout ID to confirmed payment and verify elapsed time ≤ 5 s.',''];
const scopeFields=['kind','mode','days','name','good','total','source','exclude','gaps','proof','contract','sla'];
const designFields=['evidenceMode','coverage','reference','asOf',...scopeFields,'alignment','target','rationale','history','terms','credit','fees','fast','slow','ticket','warn','caution','stop','resume','sparsePolicy','minSample','owners','expiry'];
function invalidate(a,scope){
 if(a.approval==='Reviewed')a.revision=String(+a.revision+1);
 a.approval='Pending';
 if(scope&&a.alignment==='Same scope and window')a.alignment=pending;
}
function approvalStatus(a,now=Date.now()){
 if(a.origin==='Example'||a.approval!=='Reviewed')return 'Draft';
 const start=Date.parse(a.reviewed);
 if(!valid(a.expiry,1,3650)||!Number.isFinite(start)||start>now||a.signedRevision!==a.revision)return 'Draft';
 return now-start>=+a.expiry*86400000?'Expired':'Reviewed'
}
function evidenceIssue(a){
 if(!a.proof.trim())return proofLabels[a.kind];
 if(kinds.some((k,i)=>k!==a.kind&&[examples[i][0],examples[i][2],examples[i][4],proofs[i]].some(v=>v&&[a.name,a.good,a.source,a.proof].some(t=>t.trim().toLowerCase()===v.toLowerCase()))))
 return 'The indicator still uses a different template’s name, outcome, source or verification rule. Check the measurement.';
 const spec=a.good+' '+a.proof;
 if(a.kind==='Correctness'&&!/reconcil|ledger|expected|ground truth|match|audit|compar|verif|validat/i.test(a.proof))return 'Describe how an independent source verifies the business outcome.';
 if(['Latency','Freshness'].includes(a.kind)&&!/[0-9.]+\s*(ms|s|m|h|d|milliseconds?|seconds?|minutes?|hours?|days?)\b/i.test(spec))return 'Specify a numerical limit and time unit.';
 return '';
}
function sparse(a,x,r){
 if(!valid(a.minSample,1,1e9))return true;
 return x.traffic<+a.minSample||x.rate*r.short<+a.minSample||(x.frac>0&&x.at(x.end)<1)
}
function signedPct(n){
 if(n!==0&&Math.abs(n)<.01)return n<0?'−<0.01%':'<0.01%';
 return percent(+n.toFixed(2))
}
function sliLabel(b){
 return num(b.sli,12)+'%';
}

// V2.2 distinguishes training examples, manual evidence and imported drafts.
const definitionKeys=['kind','mode','days','good','total','source','exclude','gaps','proof'];
const observationKeys=['volume','used','history','asOf','reference'];
function cleanObjective(i=5){
 const a=make(5);
 return {...a,name:i===5?'':kinds[i],kind:kinds[i],volume:'',used:'',origin:'Manual',evidenceMode:'Unspecified',coverage:'Not assessed',target:'',alignment:pending}
}
function evidenceKey(s,a){
 return JSON.stringify([s.service,s.journey,a.evidenceMode,a.coverage,...definitionKeys.map(k=>a[k]),...observationKeys.map(k=>a[k])])
}
function isConfirmed(s,a){
 return !s.sample&&a.origin!=='Example'&&a.evidenceMode==='Observed'&&a.coverage==='Complete'&&completeWindow(a)&&!!a.confirmed&&a.bound===evidenceKey(s,a)
}
function evidenceLabel(s,a){
 if(s.sample||a.origin==='Example')return 'Example · illustrative only';
 return (a.evidenceMode==='Unavailable'?'No measurements':a.evidenceMode==='Illustrative'?'Illustrative scenario':a.evidenceMode==='Observed'?'Observed inputs':'Unspecified scenario')+(isConfirmed(s,a)?' · self-confirmed':' · unconfirmed')
}
function requirements(s,a){
 if(s.sample||a.origin==='Example')return 'Examples are for training. Start a design to record your own measurements.';
 if(a.evidenceMode!=='Observed'||a.coverage!=='Complete')return 'Select Observed data and explicitly confirm complete telemetry coverage. Do not confirm illustrative or unknown counts.';
 if(!completeWindow(a))return 'Choose a completed UTC day before today. Partial days and future dates cannot be confirmed.';
 if(!s.service.trim()||!s.journey.trim())return 'Enter a service and critical user journey.';
 if(![a.good,a.total,a.source,a.proof,a.exclude,a.gaps].every(x=>x.trim())||evidenceIssue(a))return 'Finish the measurement definition and verification rule first.';
 if(budget(a).error)return budget(a).error;
 if(!priorResults(a))return 'Correct the historical percentages.';
 if(!a.reference.trim())return 'Enter a source reference for these counts, such as a dashboard or query name.';
 const date=new Date(a.asOf+'T00:00:00Z');
 if(dateAdvice(s,a).label==='Check date'||!Number.isFinite(+date)||date.toISOString().slice(0,10)!==a.asOf||!completeWindow(a))return 'Choose a completed UTC window end date before today.';
 return ''
}
function archiveEvidence(s,a){
 if(a.used||a.volume||a.history||a.reference||a.asOf){
 const view=[s.service,s.journey,a.kind,a.mode,a.days+' days',a.good,a.total,a.source,a.exclude,a.gaps,a.proof,
 'Eligible '+(a.mode===models[0]?a.volume:'derived from period'),'Bad '+a.used,'History '+a.history,'End '+a.asOf,'Reference '+a.reference];
 a.previous=view.join(' · ');
 }
 for(const k of observationKeys)a[k]='';
 a.confirmed='';a.bound='';a.coverage='Not assessed';
}

// A selected date is the last included UTC calendar day. Thresholds are teaching defaults.
const dayMs=86400000;
const utcDay=t=>new Date(t).toISOString().slice(0,10);
const bandsDefault=[7,30,90];
function validBands(arr){
 return Array.isArray(arr)&&arr.length===3&&arr.every((v,i)=>Number.isInteger(v)&&v>=0&&v<=3650&&(!i||v>arr[i-1]))
}
function dateAdvice(s,a,now=Date.now()){
 const today=Math.floor(now/dayMs)*dayMs;
 const end=Date.parse(a.asOf+'T00:00:00Z');
 const dates=t=>utcDay(t-(Number(a.days)-1)*dayMs)+' to '+utcDay(t)+' UTC';
 const suggested=dates(today-dayMs);
 const [recent,check,baseline]=validBands(s.bands)?s.bands:bandsDefault;
 if(!a.asOf)return {label:s.sample?'Undated example':'Undated scenario',suggested,tip:'For a current proposal, use the latest complete period with finalised telemetry.'};
 if(!/^\d{4}-\d{2}-\d{2}$/.test(a.asOf)||!Number.isFinite(end)||end<Date.parse('0001-04-01T00:00:00Z')||utcDay(end)!==a.asOf||end>today)return {label:'Check date',suggested,tip:'Use a valid past or present UTC end date for observed data. You can still model hypothetical counts.'};
 const age=(today-end)/dayMs;
 const band=age<=recent?0:age<=check?1:age<=baseline?2:3;
 const tips=['Check for outages, demand peaks and gaps before extrapolating.','Check whether releases, traffic or dependencies changed after this period.','Useful for comparing previous behaviour. Collect a recent representative window for a current proposal.','Use this period for learning or incident analysis. Collect recent measurements before proposing a current target.'];
 return {label:['Recent window','Check for changes','Historical baseline','Historical analysis'][band],age,band,period:dates(end),suggested,tip:age===0?'Today is still in progress in UTC. Check for a partial day and ingestion delays.':tips[band]};
}
function dateText(s,a,now=Date.now()){
 const d=dateAdvice(s,a,now);
 return d.label+(d.period?' · '+d.period+' · '+d.age+' days old':'')+'. '+d.tip
}
function snapshot(s,a){
 const fields=['evidenceMode','coverage','name','kind','mode','days','target','good','total','source','exclude','gaps','proof','volume','used','history','asOf','reference','origin','rationale','sla','alignment','contract','terms','fees','credit','fast','slow','ticket','minSample','warn','caution','sparsePolicy','stop','resume','expiry'];
 return JSON.stringify({service:s.service,team:s.team,journey:s.journey,deps:s.deps,impact:s.impact,example:s.sample,windowAtReview:dateText(s,a),bands:s.bands||bandsDefault,...Object.fromEntries(fields.map(k=>[k,a[k]]))},null,2)
}
