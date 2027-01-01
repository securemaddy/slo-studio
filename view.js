
const $=id=>document.getElementById(id);
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const paths={globe:'M12 2a10 10 0 1 1 0 20a10 10 0 1 1 0-20M2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20',design:'M3 7h5m4 0h9M3 17h10m4 0h4M8 4v6h4V4zM13 14v6h4v-6z',lab:'M9 3h6m-5 0v7L4 20q0 1 1 1h14q1 0 1-1l-6-10V3M7 15h10',review:'M5 4h14v18H5zM9 2h6v4H9zM8 13l3 3 5-6',book:'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5q-6-2-10 1v15',download:'M12 3v12m-5-5 5 5 5-5M3 15v6h18v-6',plus:'M4 12h16M12 4v16',pulse:'M2 12h5l3-9 4 18 3-9h5',clock:'M12 2a10 10 0 1 0 .01 0M12 6v6l4 2',check:'M12 2l9 4v6q0 6-9 10-9-4-9-10V6zM8 12l3 3 5-6',edit:'M4 16L17 3l4 4L8 20l-5 1zM14 6l4 4',folder:'M2 5h8l2 3h10v12H2z',target:'M12 2a10 10 0 1 0 .01 0M12 6a6 6 0 1 0 .01 0M12 11a1 1 0 1 0 .01 0',pie:'M10 3A9 9 0 1 0 21 14H10zM14 2v8h8a9 9 0 0 0-8-8',arrow:'M4 12h16m-6-6 6 6-6 6'};
const icon=k=>k?`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.8"><path d="${paths[k]}"/></svg>`:'';
const bt=(action,label,ico='',cl='')=>`<button type="button" data-action="${action}" class="${cl}">${icon(ico)}${label}</button>`;
const note=(s,c='')=>`<div class="note ${c}">${s}</div>`;
const key='slo-studio.v2.6';
let validateNext=false;
let wizard=null,wizardStep=0;
let landing=true;
let state=sample(),index=0,page=0,tab='Target',o,report='',draft;
function validate(x,imported=false){
 const m=make();
 if(!x||x.version!==2||typeof x.sample!=='boolean'||!Array.isArray(x.items)||!x.items.length||x.items.length>24)throw Error();
 for(const k of ['service','team','journey','deps','impact'])if(typeof x[k]!=='string')throw Error();
 for(const a of x.items){
 if(a.approval==='Agreed')a.approval='Reviewed';
 if(a.drafts)for(const d of Object.values(a.drafts))if(d?.approval==='Agreed')d.approval='Reviewed';
 for(const k of ['proof','owners','reviewed','revision','signedRevision','expiry','minSample','sparsePolicy'])if(a[k]===undefined)a[k]=k==='proof'?'':m[k];
 if(!valid(a.revision,1,1e9)||!['Request review','Pause risky releases'].includes(a.sparsePolicy))throw Error();
 for(const k of ['asOf','reference','confirmed','bound','previous'])if(a[k]===undefined)a[k]='';
 if(a.evidenceMode===undefined)a.evidenceMode=x.sample?'Illustrative':'Unspecified';
 if(a.coverage===undefined)a.coverage='Not assessed';
 if(!evidenceModes.includes(a.evidenceMode)||!coverageModes.includes(a.coverage))throw Error();
 if(typeof a.origin==='undefined')a.origin=x.sample?'Example':'Legacy import';
 if(!['Example','Manual','Imported','Legacy import'].includes(a.origin))throw Error();
 if(!a.records)a.records=[];
 if(typeof a.reviewed==='string'&&a.reviewed&&Array.isArray(a.records)&&!a.records.length)a.records.push({owners:'Not captured in earlier version',revision:a.signedRevision,date:a.reviewed,objective:a.name,confirmed:''});
 if(Array.isArray(a.records)&&a.records.some(r=>r?.snapshot!==undefined&&typeof r.snapshot!=='string'))throw Error();
 if(!Array.isArray(a.records)||!a.records.every(r=>r&&['owners','revision','date','objective','confirmed'].every(k=>typeof r[k]==='string')))throw Error();
 if(imported||((a.confirmed||a.bound)&&!isConfirmed(x,a))){
 if(imported||a.approval==='Reviewed')invalidate(a,true);
 a.bound='';a.confirmed='';
 if(imported&&a.origin==='Manual')a.origin='Imported';
 }
 if(x.sample){a.origin='Example';a.evidenceMode='Illustrative';a.coverage='Not assessed'}
 if(a.drafts!==undefined){
 if(!a.drafts||typeof a.drafts!=='object'||Array.isArray(a.drafts))throw Error();
 for(const [method,d] of Object.entries(a.drafts)){
 if(!(models.includes(method)||models.some(t=>kinds.some(k=>method===t+'|'+k)))||!d||typeof d!=='object'||Object.values(d).some(v=>typeof v!=='string'||v.length>250000)||!kinds.includes(d.kind)||!daysList.includes(d.days)||!align.includes(d.alignment)||!['Pending','Reviewed'].includes(d.approval))throw Error();
 }
 }
 if(!Object.keys(m).every(k=>typeof a[k]==='string'&&a[k].length<250000)||!kinds.includes(a.kind)||!models.includes(a.mode)||!daysList.includes(a.days)||!align.includes(a.alignment)||!['Pending','Reviewed'].includes(a.approval))throw Error();
 }
 if(!validBands(x.bands))x.bands=[...bandsDefault];
 return x
}
const align=['Same scope and window','Calendar month','Different scope or exclusions','Independent measurement',pending];
try{const data=localStorage.getItem(key)||localStorage.getItem('slo-studio.v2.5')||localStorage.getItem('slo-studio.v2.4')||localStorage.getItem('slo-studio.v2.3');if(data)state=validate(JSON.parse(data))}catch{}
function save(){
 if(practice){$('saved').textContent='Practice only · Your original draft is preserved';return}
 try{localStorage.setItem(key,JSON.stringify(state));$('saved').textContent='Saved in this browser · No telemetry'}catch{$('saved').textContent='Session only · Export to keep changes'}
}
// Examples are deliberately hints, never prefilled observations.
const fieldHints={
 service:'Example: Checkout API',team:'Example: Payments team',journey:'Example: Customer completes payment without duplicate charge',
 deps:'Example: Payment provider; queue pending transactions on timeout',impact:'Example: Customers cannot place paid orders',
 name:'Example: Checkout success',good:'Example: A valid checkout completes successfully within the defined scope.',
 total:'Example: Every eligible attempt, including timeouts and failures.',source:'Example: Edge request logs, Prometheus counters or OpenTelemetry traces.',
 proof:'Define the observable test for success; use the same population and one count per outcome.',
 exclude:'Example: Exclude synthetic tests; define retries and malformed requests explicitly.',
 gaps:'Example: Mark missing intervals unknown; compare with independent traffic counts.',
 target:'Justify from user needs and observed performance, not a default number of nines.',
 volume:'Total eligible events across the entire selected window (including bad events).',
 used:'Failures within the same window; for time methods use the indicated unit.',
 history:'Example: 99.94, 99.91, 99.97 from comparable complete windows.',
 asOf:'Use the last included complete UTC day; allow for telemetry ingestion delay.',
 reference:'Example: Grafana dashboard or query identifier. Avoid secrets.',
 rationale:'Explain the user impact, historical baseline and achievable improvement plan.',
 contract:'Example: Calendar month, regions, exclusions, measurement and remedy eligibility.',
 terms:'Example: Service credit review under the agreed contract.',
 caution:'Example: Require owner review and stronger canary checks.',
 stop:'Example: Pause risky changes; document emergency exceptions.',
 resume:'Example: Owner confirms recovery, corrective actions and rollback readiness.'
};
function field(k,label,type='text',a=o){
 const val=esc(a[k]),attr=`data-field="${k}"`;
 const ctrl=Array.isArray(type)?`<select ${attr}>${type.map(v=>`<option ${v===a[k]?'selected':''}>${esc(v)}</option>`).join('')}</select>`:type==='area'?`<textarea ${attr} rows="2">${val}</textarea>`:`<input ${attr} value="${val}" maxlength="2000" ${type==='date'?'type="date"':''} ${type==='n'?'inputmode="decimal"':''}>`;
 return `<label>${label}${ctrl}${fieldHints[k]?'<small class="fieldHint">'+esc(fieldHints[k])+'</small>':''}</label>`;
}
const pair=(a,b)=>`<div class="pair">${a}${b}</div>`;
const trio=(...a)=>`<div class="trio">${a.join('')}</div>`;
const n=(k,label)=>field(k,label,'n');
const heading=(h,s)=>`<div><h2>${h}</h2><p>${s}</p></div>`;
function homeMarkup(){
 const active=(practice?'Practice · ':state.sample?'Example · ':'Your draft · ')+esc(state.service||'Untitled service');
 return `<div class="welcome">
 <div class="welcomeCopy"><h1>Learn reliability. Design objectives. Simulate failure.</h1><p>Go from the first SLI to a defensible SLO with guided calculations, six realistic practice cases and an incident lab.</p></div>
 <div class="welcomeNote"><b>Free, open-source and browser-based</b><p>Use illustrative or historical data to explore decisions. Your work stays in your browser.</p></div>
 </div>
 <h2 class="intentHeading">What would you like to do?</h2>
 <div class="intentGrid">
  <section class="intent learnIntent"><div class="intentIcon">${icon('book')}</div><h3>Learn reliability engineering</h3><p>Understand SLI, SLO, error budget and SLA through a simple pizza analogy, worked examples and a five-question quiz.</p><div class="intentActions">${bt('homeLearn','Learn with pizza','arrow','primary')}${bt('homeWorked','Walk through Checkout','','link')}${bt('homeMyths','Common myths','','link')}${bt('homeQuiz','Take the quiz','','link')}</div></section>
  <section class="intent designIntent"><div class="intentIcon">${icon('design')}</div><h3>Design my SLO</h3><p>New to SRE? Describe an API in plain language and get a suggested measurement plan. Experienced users can open the advanced designer.</p><div class="intentActions">${bt('homeAssistant','Help me design my first SLO','arrow','primary')}${bt('homeDesign','Design a service','','link')}${bt('homeGuide','Read the usage guide','','link')}${bt('homeWalkthrough','Guided walkthrough','','link')}</div></section>
  <section class="intent labIntent"><div class="intentIcon">${icon('lab')}</div><h3>Experiment with reliability</h3><p>Explore checkout, banking, Kubernetes, Kafka, Spark or AI inference. Change failures and response times to see their effect on the budget.</p><div class="intentActions">${bt('homeExamples','Browse service examples','arrow','primary')}${bt('homeLab','Try the incident lab','','link')}<a class="httpExplore" href="http/index.html" target="_blank" rel="noopener">HTTP Explorer</a></div></section>
 </div>
 <div class="resumePanel row wrap"><div><b>${active}</b><p>${practice?'Resume your exercise or return to your original draft.':state.sample?'Open the supplied example, or create your own service.':'Continue working on your saved service design.'}</p></div><div class="line wrap">${practice?bt('homeReturn','Return to draft','','ghost'):''}${bt('resumeWork',practice?'Continue practice':state.sample?'Open workspace':'Resume my design','arrow','primary')}</div></div>
 <nav class="homeLinks" aria-label="Resources">${bt('homeGuide','Usage guide','book','link')}<a href="https://github.com/securemaddy/slo-studio/blob/main/USER-GUIDE.md" target="_blank" rel="noopener">Full guide</a><a href="https://github.com/securemaddy/slo-studio" target="_blank" rel="noopener">GitHub</a><a href="https://github.com/securemaddy/slo-studio/issues" target="_blank" rel="noopener">Feedback</a></nav>`
}
const stepHelp={
 Service:['Define the customer outcome','Name the service, owner, critical journey, dependencies and impact.'],
 Measurement:['Define what counts as good','Choose the accounting method, eligible population, success test and telemetry source.'],
 Target:['Set a defendable target','Use one complete representative window and justify the target from evidence and user needs.'],
 SLA:['Compare the customer promise (optional)','Only compare equivalent measurement scope, timing and exclusions. Leave blank when no SLA applies.'],
 Alerts:['Explore alert candidates','Check paired burn-rate windows with representative traffic and missing-data handling.'],
 Policy:['Agree the response','Document low or exhausted budget actions, exceptions and recovery conditions.'],
 Incident:['Test reliability trade-offs','Change duration, failure fraction or response time and inspect projected budget and alert signals.'],
 Review:['Review and take away','Resolve automated findings, review assumptions with service owners and export your design.']
};
const designSteps=[['Service','Service details'],['Measurement','Define SLI'],['Target','SLO & budget'],['SLA','SLA'],['Alerts','Alerts'],['Policy','Policy'],['Incident','Simulate'],['Review','Review']];
function designPath(){
 const current=page===1?'Incident':page===2?'Review':tab;
 const pos=Math.max(0,designSteps.findIndex(([k])=>k===current));
 const [title,tip]=stepHelp[current]||stepHelp.Target;
 const b=budget(o);const mobileBudget=b.error?'Enter valid target and matching measurements to calculate the budget.':'Baseline SLI '+sliLabel(b)+' · '+signedPct(b.remaining)+' budget remaining';
 return '<div class="pathHead"><b>Design path</b><small>Step '+(pos+1)+' of 8 · optional SLA</small></div><nav class="designSteps" aria-label="Design steps">'+designSteps.map(([k,label],i)=>'<button type="button" data-action="step-'+k+'" class="'+(k===current?'current':'')+'" '+(k===current?'aria-current="step"':'')+'><span>'+(i+1)+'</span><b>'+label+'</b></button>').join('')+'</nav><div class="mobileBudget">'+esc(mobileBudget)+'</div><div class="stepCoach"><div><b>'+title+'</b><p>'+tip+'</p></div><div class="line wrap">'+(pos>0?bt('step-'+designSteps[pos-1][0],'Previous','','ghost'):'')+(pos<7?bt('step-'+designSteps[pos+1][0],current==='SLA'?'Next / skip SLA':'Next step','arrow','primary'):bt('export','Export design','download','primary'))+'</div></div>'
}
function renderHeader(){
 $('home').hidden=!landing;
 $('studio').hidden=landing;
 $('home').innerHTML=landing?homeMarkup():'';
 $('designPath').innerHTML=designPath();
 const pathNav=$('designPath').querySelector('.designSteps'),activeStep=pathNav?.querySelector('.current');
 if(activeStep&&pathNav.scrollWidth>pathNav.clientWidth)pathNav.scrollLeft=activeStep.offsetLeft-pathNav.offsetLeft;
 $('start').innerHTML='<div class="line wrap startMain">'+bt('guide','How to use','book','ghost')+(practice?bt('returnDraft','Return to draft','arrow','primary'):bt('blank','Design a service','plus','ghost'))+'</div><details class="learningMenu"><summary>Learning resources</summary><div class="line wrap">'+bt('learn','Learn with pizza','book','ghost')+bt('examples','Service examples','folder','ghost')+bt('myths','Common myths','target','ghost')+bt('quiz','Quiz · 5 questions','check','ghost')+'<a class="httpExplore" href="http/index.html" target="_blank" rel="noopener">HTTP Explorer</a></div></details>';
 $('exercise').innerHTML=practice?'<details id="practiceBar"><summary>Practice · '+esc(scenarios[practice.i].service)+'</summary><div class="row wrap"><div class="grow"><b>'+scenarios[practice.i].task+'</b><p>'+scenarios[practice.i].tryIt+'</p></div>'+bt('examples','Switch example','folder')+'</div></details>':'';
 const total=state.items.reduce((s,x)=>s+review(state,x).length,0);
 $('pages').innerHTML=bt('home','Home','',landing?'on':'')+['Designer','Incident lab','Design review'].map((t,i)=>bt('page'+i,t+(i===2&&total?` <span class="badge">${total}</span>`:''),['design','lab','review'][i],!landing&&i===page?'on':'')).join('') +
   '<a class="explorerNav" href="http/index.html" target="_blank" rel="noopener" aria-label="HTTP Explorer (opens in a new tab)">'+icon('globe')+'<span>HTTP Explorer</span></a>';
 $('actions').innerHTML=landing?bt('homeGuideHeader','Guide','book','ghost'):bt('export','Export','download','primary');
 $('intro').innerHTML=`<div class="intro row"><div><div class="line"><h1>${esc(state.service||'Untitled service')}</h1><button aria-label="Edit service" data-action="service" class="ghost">${icon('edit')}</button>${state.sample?'<span class="tag">Example</span>':''}</div><p>${esc(state.team||'Owner missing')} · ${esc(state.journey||'Define a user journey')}</p></div><div class="line">${bt('files','Project','folder')}${bt('new','Add objective','plus','primary')}</div></div>`;
 $('cards').innerHTML=state.items.map((a,i)=>{
 const c=kinds.indexOf(a.kind);
 return `<button class="obj ${i===index?'on':''}" aria-pressed="${i===index}" data-action="pick${i}"><i class="c${c}">${icon(['pulse','clock','check','clock','target','design'][c])}</i><span class="name"><b>${esc(a.name||a.kind)}</b><small>${a.days} days · ${a.mode}</small><small>${esc(evidenceLabel(state,a))}</small></span><strong>${targetOK(a.target)?percent(+a.target):'—'}</strong></button>`
 }).join('');
}
function ring(b){
 const f=Math.max(0,Math.min(100,b.remaining)),color=b.left<0?'#ff939f':f<25?'#ffc373':'#64e7cb';
 const value=b.remaining < -99999?'<−99,999%':Math.abs(b.remaining)<.01&&b.remaining!==0?(b.remaining<0?'−':'')+'<0.01%':signedPct(b.remaining);
 return `<div class="ring"><svg viewBox="0 0 160 160" aria-hidden="true">${Array.from({length:80},(_,i)=>`<path d="M80 6v12" stroke-width="3.3" stroke="${i<f*.8?color:'#ffffff26'}" transform="rotate(${i*4.5} 80 80)"/>`).join('')}</svg><div><b style="color:${color};font-size:${value.length>8?16:value.length>5?22:30}px">${esc(value)}</b><small>remaining</small></div></div>`;
}
function summary(b,sim=false,baseline=false){
 if(b.error)return note('<b>Budget calculation pending</b><p>'+esc(b.error)+'</p><p>Open SLO &amp; budget and enter a justified target and complete measurements.</p>','warn');
 const stat=(k,v)=>`<div><small>${k}</small><b>${v}</b></div>`;
 return `<section class="dark"><div class="row"><h2>${icon('pie')}${baseline?'Baseline budget':sim?'Projected budget':'Error budget'}</h2><span class="tag ${b.left<0?'bad':b.left===0?'warn':''}">${b.status}</span></div>
 <p><small>${esc(sim?'Fixed-window scenario · not live status':evidenceLabel(state,o))}</small></p><div class="line space">${ring(b)}<div><small>${b.time?'Downtime':'Bad '+b.unit} allowed</small><b class="big">${b.show(b.cap)}</b><p>per ${o.days} days</p><p>${b.show(Math.abs(b.left))} ${b.left<0?'over budget':'left'}</p></div></div>
 <div class="stats divider">${stat('SLI',sliLabel(b))}${stat('Used',b.show(b.bad))}${stat('Consumed',num(100-b.remaining,9)+'%')}</div>
 ${bt(sim&&!baseline?'mathLab':'math','Show calculation','design','cta')}${sim?'':bt('page1','Simulate an incident','lab','cta')}</section>`;
}
function findings(a,i,limit=100){
 return review(state,a).slice(0,limit).map(r=>`<button class="finding" data-action="fix${i}-${r.tab}"><span class="tag ${r.level==='Fix'?'bad':'warn'}">${r.level}</span><span><b>${r.tab}</b><small>${r.msg}</small></span><span>→</span></button>`).join('')||note('No outstanding automated checks. Confirm the model with service owners.','ok')
}
function mini(){
 return `<section class="mini"><div class="row"><h2>${icon('review')}Design review</h2>${bt('page2','View all →','','link')}</div>${findings(o,index,2)}</section>`
}
const tabs=['Measurement','Target','SLA','Alerts','Policy'];
function editor(){
 let body='';
 if(tab==='Target')body=heading('Reliability target','Choose a target and a rolling period. Changing the period sets previous measurements aside.')+
 pair(n('target','SLO target (%)'),field('days','Rolling window (days)',daysList))+
 (!state.sample&&o.origin!=='Example'?pair(field('evidenceMode','Data mode',evidenceModes),field('coverage','Telemetry coverage',coverageModes)):'')+
 '<details class="dataGuide" open><summary>Which data should I use?</summary><p><b>Observed:</b> aggregate matching good and eligible events from the same scope and completed UTC window. Use logs, metrics, traces or synthetic checks appropriate to your SLI.</p><p><b>Historical:</b> use complete representative windows for trend and feasibility. Avoid mixing different definitions, windows or duplicate retries.</p><p><b>Illustrative:</b> enter realistic assumed counts to explore trade-offs. Do not confirm hypothetical data or treat results as production status.</p></details>'+
 `<div class="chips">${['99','99.5','99.9','99.95','99.99','99.999'].map(t=>bt('set'+t,t+'%','',+o.target===+t?'on':'')).join('')}</div>`+
 `<div class="divider"><h3>Window measurements</h3><p>${o.mode==='Events'?'Include all eligible events, including failures.':o.mode==='Good minutes'?'Each one-minute interval receives one vote.':'Use elapsed unavailable seconds, including fractions.'}</p></div>`+
 pair(o.mode==='Events'?n('volume','Eligible events'):`<label>Window size<input disabled value="${num(o.days*(o.mode==='Good minutes'?1440:86400))} ${o.mode==='Good minutes'?'minutes':'seconds'}"></label>`,n('used',o.mode==='Events'?'Bad events':o.mode==='Good minutes'?'Bad minutes':'Downtime (seconds)'))+
 field('history','Prior comparable windows (%) · comma separated')+'<div id="history"></div>'+
 field('asOf','Last included day (UTC, optional)','date')+'<div id="datePanel"></div><div class="line wrap">'+bt('yesterday','Use last complete day')+bt('bands','Date guidance','design','link')+'</div><div id="comparison"></div>'+
 (state.sample||o.origin==='Example'?note('Training data · Change the date or measurements to explore another scenario.'):field('reference','Dashboard or query reference (optional)')+'<div id="verification"></div>'+bt('confirmCounts','Confirm source (optional)','check')+'<p>Only self-confirm observed counts after checking a completed UTC window, source and complete coverage. Use Illustrative mode for hypothetical inputs.</p>')+
 field('rationale','Why this target? Include any improvement plan.','area')+(state.sample||o.origin==='Example'?bt('blank','Start a new design','plus','primary'):'<div class="divider"><h3>Review notes</h3><p>Optional self-review snapshot. Production readiness is not evaluated; this does not signify stakeholder approval or release permission.</p></div>'+pair(field('owners','Reviewer (optional)'),n('expiry','Review reminder (days)'))+'<div id="signoff"></div>'+bt('approve','Record draft review','check','primary'));
 if(tab==='Measurement')body=heading('Define the indicator','Count each eligible outcome once. Make the success condition observable.')+
 pair(field('name','Objective name'),field('kind','Indicator type',kinds))+field('mode','Accounting method',models)+
 field('good','Good outcome · numerator','area')+field('total','Eligible population · denominator','area')+field('source','Telemetry source')+field('proof',proofLabels[o.kind],'area')+
 '<details class="dataGuide"><summary>Examples by indicator type</summary><p><b>Availability:</b> successful eligible requests / all eligible requests.</p><p><b>Latency:</b> eligible requests satisfying the latency threshold / all eligible requests, with an explicit failure rule.</p><p><b>Correctness:</b> validated correct outcomes / eligible outcomes. Define the independent evidence.</p><p><b>Freshness:</b> eligible checks meeting a freshness threshold / all eligible checks.</p><p><b>Composite:</b> eligible outcomes satisfying the full joint condition / all eligible outcomes.</p></details>'+field('exclude','Exclusions and retries','area')+field('gaps','Missing data and empty intervals','area')+
 note('Each indicator type and accounting method keeps a separate draft. Editing the definition sets previous counts aside. Enter fresh measurements under Target.')+
 bt('remove','Remove this objective','','ghost');
 if(tab==='SLA')body=heading('Customer agreement','Optional. Compare only when the indicator, clock, scope and exclusions match.')+n('sla','External target (%) · leave blank for none')+field('contract','Scope, region, calendar, maintenance and measurement source','area')+field('alignment','Measurement basis · confirm after editing scope',align)+field('terms','Agreed remedy and escalation','area')+pair(n('fees','Eligible fees (currency units)'),n('credit','Illustrative credit (%)'))+'<div id="contractResult"></div>';
 if(tab==='Alerts')body=heading('Multi-window burn rates','Set the share of the total budget each long window may consume.')+trio(n('fast','Fast page (%)'),n('slow','Slow page (%)'),n('ticket','Ticket (%)'))+(o.mode==='Events'?n('minSample','Minimum events for incident timing estimates'):'')+'<div id="ruleTable"></div>'+note('Each pair requires both bad ratios above threshold. Either page pair can trigger. Group alerts by service and objective, suppress tickets while paging and check telemetry gaps separately.')+bt('page1','Test an incident','lab')+(o.mode==='Events'?bt('backtest','Backtest minute counts','clock'):'');
 if(tab==='Policy')body=heading('Release policy','Agree actions with product and on-call owners. Always check canary and control health, active incidents and rollback readiness.')+n('warn','Extra review at or below (%)')+field('sparsePolicy','Positive budget below one whole failure',['Request review','Pause risky releases'])+field('caution','Low budget action','area')+field('stop','At limit or breached · exceptions','area')+field('resume','Conditions for resuming releases','area')+'<div id="decision"></div>';
 return `<section><nav aria-label="Objective settings">${tabs.map(t=>bt('tab'+t,t,'',t===tab?'on':'')).join('')}</nav><div class="fields">${lesson(tab)}${body}</div><div class="row divider">${bt('guide','How it works','book','link')}${bt(tab==='Policy'?'page1':'tab'+tabs[(tabs.indexOf(tab)+1)%5],tab==='Policy'?'Next · Simulate →':'Next · '+tabs[(tabs.indexOf(tab)+1)%5]+' →','','primary')}</div></section>`;
}
function decision(a,b){
 if(b.error)return 'Correct the inputs before applying policy.';
 if(b.remaining<=0)return a.stop.trim()||'Missing exhaustion policy. Escalate to the owner.';
 if(b.left===0)return 'Positive fractional budget. One more failure would breach the target. '+(a.sparsePolicy==='Pause risky releases'?'Conservative override — pause risky releases.':'Request owner review before releasing.');
 if(!valid(a.warn,0,100,2))return 'Set a valid warning threshold before applying the low-budget policy.';
 return b.remaining<=+a.warn?(a.caution.trim()||'Ask the owner for a low-budget policy.'):'The example policy calls for a standard review of incident status, rollback readiness and canary health.'
}
const span=m=>m%1440===0?m/1440+'d':m%60===0?m/60+'h':m+'m';
function alerts(a){
 return rules(a).map(r=>r.error?[r.error]:[r.action,span(r.long)+' + '+span(r.short),num(r.burn,4)+'×',r.unreachable?'Unreachable':'> '+percent(r.threshold)]);
}
function table(head,rows){return `<div class="scroll"><table><thead><tr>${head.map(h=>'<th>'+h+'</th>').join('')}</tr></thead><tbody>${rows.map(row=>'<tr>'+row.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`}
function credit(a){return !a.sla||(!a.fees&&!a.credit)?'':valid(a.fees,0,1e12,2)&&valid(a.credit,0,100,3)?'Illustrative credit if triggered — '+num(a.fees*a.credit/100,2)+' currency units. Verify eligibility and caps.':'Enter valid fees and a credit between 0 and 100%.'}
function update(){
 save();renderHeader();
 const b=budget(o);
 if(page===1){simulate(b);return}
 if(page===2)return;
 $('right').innerHTML=summary(b)+mini();
 if(tab==='Target'){
 const h=priorResults(o);
 const status=approvalStatus(o);
 const displayStatus=status==='Reviewed'?'Self-reviewed draft':status;
 if(!state.sample&&o.origin!=='Example'){
 const prev=o.previous?'<details class="space"><summary>Previous measurement · excluded</summary><p>'+esc(o.previous)+'</p></details>':'';
 $('verification').innerHTML=note(esc(isConfirmed(state,o)?'Self-confirmed '+o.confirmed+' · not independently verified':'Unconfirmed. Select Observed and check complete coverage, source and completed UTC end date. Illustrative data remains a scenario.'),isConfirmed(state,o)?'ok':'warn')+prev;
 }
 if(!state.sample&&o.origin!=='Example'){
 $('signoff').innerHTML=note('Revision '+esc(o.revision)+' · '+displayStatus+(o.reviewed?' · Last reviewed '+esc(o.reviewed.slice(0,10))+' UTC for revision '+esc(o.signedRevision):''),status==='Reviewed'?'ok':'');
 if(o.records?.length)$('signoff').innerHTML+='<details class="space"><summary>Review snapshots ('+o.records.length+')</summary>'+o.records.map(r=>'<details class="space"><summary>'+esc(recordText(r))+'</summary><pre>'+esc(r.snapshot||'Earlier version · Full definition unavailable.')+'</pre></details>').join('')+'</details>';
 }
 $('datePanel').innerHTML=datePanel();$('comparison').innerHTML=budgetLesson(o,b);
 $('history').innerHTML=h&&h.length&&targetOK(o.target)?note(`${h.filter(x=>x>=+o.target).length} of ${h.length} prior windows met the target. Range ${percent(Math.min(...h))} – ${percent(Math.max(...h))}.`,h.some(x=>x<+o.target)?'warn':'ok'):note('Enter historical values from 0 to 100 to assess feasibility.','warn');
 }
 if(tab==='SLA')$('contractResult').innerHTML=note('Scenario · '+agreement(o,b)+'<p>'+esc(dateText(state,o))+'</p>')+'<p>'+credit(o)+'</p>';
 if(tab==='Alerts')$('ruleTable').innerHTML=b.error?note(b.error,'bad'):table(['Route','Both windows','Burn','Bad ratio'],alerts(o))+'<p>Long windows start at 1h, 6h and 3d. This designer shortens them for smaller budgets to keep burn at least 1×. Short windows are about 1/12 as long. Backtest with representative traffic.</p>';
 if(tab==='Policy')$('decision').innerHTML=note('Simulated policy outcome · '+esc(decision(o,b))+'<p>'+esc(dateText(state,o))+'</p>');
}


function lab(){
 return `<section class="fields">${heading('Incident lab','Model an incident inside the existing window. The total stays fixed as previously good outcomes turn bad.') }
 ${lesson('Lab')}${o.mode==='Events'?`<div class="chips">${bt('demo','10 min incident')+bt('tail',state.service==='Checkout API'?'Checkout replay':'Recovery tail')+bt('spike','Short spike')+bt('slow','Slow degradation')}</div>
 ${trio(n('rps','Events / second'),n('share','Affected (%)'),n('fail','Failure rate (%)'))}
 ${trio(n('detect','Detection (min)'),n('mitigate','Mitigation (min)'),n('recover','Recovery (min)'))}
 <p>Peak impact lasts through detection and mitigation. During recovery, failures fall linearly to zero. Counts round to the nearest event.</p>`:o.mode===models[1]?n('minutes','Additional failed one-minute windows'):n('seconds','Additional downtime (seconds)')}
 <div id="projection"></div></section>`
}
function plot(b,x){
 const y0=b.remaining,y1=100*(1-(b.bad+x.at(x.end))/b.raw),hi=Math.max(0,y0,1),lo=Math.min(0,y1),y=v=>18+(hi-v)/(hi-lo)*136;
 let points=[];
 for(let i=0;i<=100;i++)points.push((65+495*i/100)+','+y(100*(1-(b.bad+x.at(x.end*i/100))/b.raw)));
 const line=points.join(' '),ticks=[hi,(hi+lo)/2,lo];
 return `<svg viewBox="0 0 580 190" class="chart" role="img" aria-label="Modelled budget from ${percent(y0)} to ${percent(y1)}"><defs><linearGradient id="shade" x2="0" y2="1"><stop stop-color="#6854ed" stop-opacity=".25"/><stop offset="1" stop-color="#6854ed" stop-opacity=".02"/></linearGradient></defs>
 ${ticks.map(t=>`<path d="M65 ${y(t)}h495" stroke="#e0e4ed"/><text x="58" y="${y(t)+4}" text-anchor="end" font-size="12" fill="#55617b">${Math.round(t)}%</text>`).join('')}
 <polygon points="65,154 ${line} 560,154" fill="url(#shade)"/><path d="M65 ${y(0)}h495" stroke="#cc5661" stroke-dasharray="5 5"/><polyline points="${line}" fill="none" stroke="#5d49e1" stroke-width="3.5"/>
 ${[+o.detect,x.full].map(t=>`<path d="M${65+t/x.end*495} 18v136" stroke="#767f9a" stroke-dasharray="3 4"/>`).join('')}
 <text x="65" y="180" font-size="13" fill="#55617b">Start</text><text x="560" y="180" text-anchor="end" font-size="13" fill="#55617b">${num(x.end)} min</text></svg>`
}
// Constant eligible traffic, healthy lead-in, minute evaluations. Probe both
// windows through recovery. The first matching pair is a candidate, not a page.
function firstSignal(o,x,r){
 const b=budget(o);
 if(r.error||r.unreachable)return 'Unavailable';
 if(sparse(o,x,r))return 'Insufficient data';
 if((r.long+x.end)*x.rate>b.n-b.bad)return 'Check volume';
 let fractional=false;
 for(let t=1;t<=Math.min(Math.ceil(x.end),Math.ceil(x.full)+Math.ceil(+o.recover));t++){
 const counts=[r.long,r.short].map(w=>({bad:x.at(Math.min(t,x.end))-x.at(Math.max(0,t-w)),eligible:w*x.rate}));
 if(counts.every(c=>c.bad/c.eligible*100>r.threshold+1e-10)){
 if(counts.every(c=>c.bad>=1))return t+' min';
 fractional=true;
 }
 }
 return fractional?'Insufficient data':'None'
}
function tooSparse(o,b,x){return b.event&&(!valid(o.minSample,1,1e9)||x.traffic<+o.minSample||(x.frac>0&&x.at(x.end)<1))}
function simulate(b){
 const x=incident(o,b);
 if(x.error){$('projection').innerHTML=note(x.error,'bad');$('right').innerHTML=summary(b,true,true);return}
 const z=x.after;
 if(tooSparse(o,b,x)){
 $('projection').innerHTML=note('Insufficient data. Expected '+num(x.rate*x.end)+' events and '+num(x.at(x.end))+' failures. No alert times or projected decision. Review actual counts or the minimum sample in Alerts.','warn');
 $('right').innerHTML=summary(b,true,true);return
 }
 $('projection').innerHTML=`<div class="divider"><div class="row"><h3>Budget remaining</h3><b>${signedPct(b.remaining)} → ${signedPct(z.remaining)}</b></div>
 ${b.event?plot(b,x)+`<p>Detected at ${num(o.detect)} min · Mitigated at ${num(x.full)} min · Recovered at ${num(x.end)} min</p>`:''}
 ${table(['Measure','Before','After'],[['Bad '+b.unit,b.show(b.bad),z.show(z.bad)],['SLI',sliLabel(b),sliLabel(z)],['SLO',b.status,z.status]])}</div>
 ${b.event?`<div class="divider"><h3>Modelled alert timing</h3>${table(['Route','Both windows','First signal'],rules(o).map(r=>r.error?[r.error]:[r.action,span(r.long)+' + '+span(r.short),firstSignal(o,x,r)]))}
 <p>Both incident volume and each short window must meet your sample minimum. Both windows must contain at least one expected failure at evaluation time. Estimate at one-minute intervals during the incident, with constant traffic and healthy lead-in windows. Prior failures fall outside those windows. “Check volume” means the assumed traffic plus a full lead-in cannot fit the eligible volume. No alert delivery delay is included. Validate with real traffic.</p></div>`:''}
 ${'<div class="line wrap">'+bt('page0','Return to designer','design')+bt('page2','Review design →','review','primary')+'</div>'}`;
 $('right').innerHTML=summary(z,true)+`<section><h2>Incident impact</h2><p>${z.show(x.added)} additional bad ${b.unit}</p>
 ${b.event?`<p>${num(x.traffic)} eligible events during the incident · ${num(x.burn,3)}× peak burn</p><p>Time to exhaust at constant peak load — ${isFinite(x.exhaust)?num(x.exhaust,3)+' min':'No burn'}</p>`:''}
 <p>Scenario · ${agreement(o,z)}</p>${note('Simulated policy outcome · '+esc(decision(o,z))+'<p>'+esc(dateText(state,o))+'</p>',z.left<=0?'bad':'')}
 <p>Budget recovery depends on when past failures leave the rolling window and on future traffic. Service recovery alone does not restore the budget.</p></section>`
}
function reviews(){
 return `<div class="stack"><section>${heading('Service design review','All outcomes are simulated. They cannot verify instrument accuracy, contractual obligations or deployment safety.')}
 <div class="space">${table(['Objective','Target','SLI','Budget left','Checks to review'],state.items.map(a=>{const b=budget(a);return [a.name,targetOK(a.target)?percent(a.target):'—',b.error?'—':sliLabel(b),b.error?'—':signedPct(b.remaining),review(state,a).length]}))}</div></section>
 ${state.items.map((a,i)=>`<section><div class="row"><h2>${esc(a.name||a.kind)}</h2>${bt('fix'+i+'-Measurement','Edit','edit','link')}</div><p><b>${esc(evidenceLabel(state,a))}</b> · ${esc(approvalStatus(a)==='Reviewed'?'Self-reviewed draft':approvalStatus(a))} · Production readiness not evaluated</p><p>${esc(a.good)} / ${esc(a.total)}</p>${findings(a,i)}<p>${esc(dateText(state,a))}</p><p>Simulated policy outcome · ${esc(decision(a,budget(a)))}</p></section>`).join('')}</div>`;
}
function draw(){
 o=state.items[index];
 $('workspace').innerHTML=page===2?reviews():`<div class="grid"><div class="stack">${page===0?editor():lab()}</div><div class="stack" id="right" aria-live="polite"></div></div>`;
 update();
 const selected=$('cards').querySelector('.on');
 if(selected)$('cards').scrollLeft=selected.offsetLeft-$('cards').offsetLeft-2;
}
function show(title,html){
 $('title').textContent=title;$('content').innerHTML=html;
 if(!$('dialog').open)$('dialog').showModal();
 $('dialog').scrollTop=0;
 $('title').focus?.();
}
function service(create,keep=false){
 if(!keep)draft=create?{firstKind:'Availability',service:'',team:'',journey:'',deps:'',impact:''}:{...state};
 show(create?'New service':'Service details',`<div class="fields space">${pair(field('service','Service name','text',draft),field('team','Owner','text',draft))}${field('journey','Critical user journey','text',draft)}${field('deps','Dependencies and fallback behaviour','area',draft)}${field('impact','Business impact of failure','area',draft)}
 ${create?field('firstKind','First objective',kinds,draft)+note(state.sample?'You can use historical or illustrative measurements. Start without production access.':'One local draft is saved in this browser. Starting a new service replaces '+esc(state.service)+'. Export a copy first.','warn'):''}
 <div class="line wrap">${create&&!state.sample?bt('backupDraft','Export existing JSON','download'):''}${bt('close','Cancel','','ghost')}${bt(create?'create':'apply',create?'Continue to SLI':'Save service','','primary')}</div></div>`);
}
function choose(){
 show('Add an objective','<p>'+(state.sample&&state.service==='Checkout API'?'Training templates use illustrative inputs.':'Choose an indicator. Each objective starts with blank measurements and no SLA.')+'</p>'+kinds.map((k,i)=>bt('add'+i,k+' · '+(i===5?'Start blank':esc(state.sample&&state.service==='Checkout API'?examples[i][1]:proofLabels[k])),'plus','choice')).join(''));
}
function guide(){
 show('How to use SLO Studio',`<p>Choose Learn, Design or Experiment on Home. In the workspace, the Design path shows where you are and lets you jump directly to any step. Follow these eight instructions to turn a user journey into a reliability design.</p>
 <h3>1 · Learn the four concepts</h3><p>Select Learn with pizza. Try three late orders to compare the measured SLI, internal SLO, remaining budget and fictional customer SLA. Try six to see both targets missed.</p>
 <h3>2 · Explore a worked example</h3><p>Select Service examples → Checkout API → Availability. Open Designer → Target and Show calculation. At 99.9% over 30 days, 1,000,000 eligible requests and 250 bad requests allow 1,000 failures and leave 750 (75%). Return to draft restores your original work.</p>
 <h3>3 · Define your service and SLI</h3><p>Select Design a service. Enter the owner, critical user journey, dependencies and impact. Save the service. In Measurement, define good and eligible outcomes, a source, evidence, exclusions and gap handling. Choose events, good minutes or continuous time. Use Add objective for other outcomes. Export your current draft before replacing it.</p>
 <h3>4 · Set a target and window</h3><p>In Target, choose a justified SLO and rolling period. Enter eligible and bad counts or bad time. Use the last complete UTC day with finalised telemetry for current planning. Compare representative history. Hypothetical data is fine for practice. Confirm observed data only after checking its dashboard or query. Show calculation explains the allowance and budget consumed.</p>
 <h3>5 · Compare an SLA if applicable</h3><p>In SLA, enter the customer promise, scope and remedy. Confirm whether the accounting rules and window match before comparing. A different contract window requires separate evidence.</p>
 <h3>6 · Explore alerts and policy</h3><p>In Alerts, inspect paired burn rates. Both windows must exceed a pair's threshold. Backtest event counts with representative data. In Policy, document actions at low or exhausted budget, exceptions and recovery requirements. Alert thresholds and release decisions here are simulated.</p>
 <h3>7 · Simulate an incident</h3><p>Try Checkout replay in Incident lab with the original Availability inputs. At 10 requests/s, 25% affected, and 50% failures among affected events, detection of 2 minutes, mitigation of 8 minutes and recovery of about 2.667 minutes spend 110% of the budget. Reduce detection to 1 minute and mitigation to 7; 5% remains. Open Show calculation to see why. Explore the other cases and sparse traffic too.</p>
 <h3>8 · Review and export</h3><p>Open Design review and follow the checks back to the settings. For your own design, use Record draft review under Target to keep a local snapshot. Export Markdown for discussion and JSON for re-import via Project → Validate JSON. Review exports for sensitive information. Try Common myths and Quiz to check your understanding.</p>
 <p><b>Expected outcome:</b> a meaningful indicator, justified objective, understood error budget, alert candidates and a policy proposal to review with stakeholders. This tool has no production telemetry or deployment authority.</p>
 <h3>References</h3><p><a href="https://sre.google/workbook/implementing-slos/" target="_blank" rel="noopener">Google · Implementing SLOs</a> · <a href="https://sre.google/workbook/alerting-on-slos/" target="_blank" rel="noopener">Alerting</a> · <a href="https://sre.google/workbook/error-budget-policy/" target="_blank" rel="noopener">Example policy</a> · <a href="https://www.linkedin.com/blog/engineering/infrastructure/hodor-overload-scenarios-and-the-evolution-of-their-detection-a" target="_blank" rel="noopener">LinkedIn · Overload</a> · <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html" target="_blank" rel="noopener">AWS · SLO accounting</a></p><p>All templates and policies are illustrative. This independent tool runs locally. Avoid secrets and customer data.</p>`)
}
function recordText(r){return 'Revision '+r.revision+' · '+r.objective+' · '+r.owners+' · '+r.date+(r.confirmed?' · Evidence confirmed '+r.confirmed:'')}
function markdown(s){
 const lines=['# '+s.service+' — draft reliability review','Planning exercise only. No live monitoring, contractual determination or release authorisation.','Date bands in days · '+(s.bands||bandsDefault).join(' / '),s.sample?'Illustrative service. Replace example data before adoption.':'Validate inputs before adoption.','Owner — '+s.team,'Journey — '+s.journey,'Dependencies — '+s.deps,'Impact — '+s.impact];
 for(const a of s.items){
 const b=budget(a),x=incident(a,b);
 lines.push('## '+a.name+' · '+a.kind,'Evidence status — '+evidenceLabel(s,a),'Coverage — '+a.coverage+' · Production readiness not evaluated','Measurement plan — Collect eligible and bad '+(a.mode==='Events'?'outcomes':'intervals or time')+' from the specified source; validate scope, missing telemetry and deduplication; review with the owner. Never mix synthetic and real-user counts silently.','Window end UTC — '+(a.asOf||'Unspecified')+' · Reference — '+(a.reference||'Unspecified')+' · Confirmed — '+(a.confirmed||'No'),dateText(s,a),'Method — '+a.mode,'Good — '+a.good,'Eligible — '+a.total,'Telemetry — '+a.source,'Evidence — '+a.proof,'Exclusions — '+a.exclude,'Gaps — '+a.gaps,'Target — '+a.target+'% over '+a.days+' rolling days','Historical windows (%) — '+a.history,'Rationale — '+a.rationale+' · '+(approvalStatus(a)==='Reviewed'?'Self-reviewed draft':approvalStatus(a)),'Revision '+a.revision+' · Reviewer — '+a.owners+' · Last review — '+(a.reviewed||'Never')+' · Reviewed revision — '+a.signedRevision+' · Review interval — '+a.expiry+' days','Positive fractional budget policy — '+a.sparsePolicy,'Minimum incident sample — '+a.minSample);
 if(b.error)lines.push(b.error);
 else lines.push('SLI '+sliLabel(b)+' · '+num(b.bad)+' bad of '+num(b.n)+' '+b.unit,'Allowed '+b.show(b.cap)+' · '+signedPct(b.remaining)+' left · '+b.status,'### Alert candidates · exceed both ratios',...alerts(a).map(r=>r.join(' / ')),'Validate with observed traffic, especially for sparse windows.');
 lines.push('SLA — '+(a.sla?a.sla+'% · '+a.alignment+' · '+a.contract+' · '+a.terms+' · '+agreement(a,b)+' '+credit(a):'None'),
 'Policy at ≤ '+a.warn+'% — '+a.caution,'At exhaustion — '+a.stop,'Resume — '+a.resume,'Simulated policy outcome — '+decision(a,b),'### Fixed-volume incident scenario');
 if(x.error)lines.push(x.error);
 else if(b.event&&(!valid(a.minSample,1,1e9)||x.traffic<+a.minSample||(x.frac>0&&x.at(x.end)<1)))lines.push('Insufficient data for incident projection or alert timing.');
 else {
 if(b.event)lines.push(a.rps+' events/s · '+a.share+'% affected · '+a.fail+'% failing · '+[a.detect,a.mitigate,a.recover].join(' / ')+' min detection, mitigation and linear recovery · '+num(x.burn)+'× peak burn.');
 lines.push('Added '+b.show(x.added)+' bad '+b.unit+' · projected SLI '+sliLabel(x.after)+' · '+signedPct(x.after.remaining)+' remaining · '+agreement(a,x.after),'Simulated incident policy outcome — '+decision(a,x.after));
 }
 lines.push('### Checks',...review(s,a).map(v=>'- '+v.level+' · '+v.tab+' — '+v.msg),'Confirm measurement accuracy and review with the owning team.');
 }
 const archived=s.items.flatMap(a=>(a.records||[]).map(r=>'### '+recordText(r)+'\n\n'+(r.snapshot?'    '+r.snapshot.replaceAll('\n','\n    '):'Legacy entry without full snapshot.')));
 if(archived.length)lines.push('## Archived reviews','Historical snapshots are excluded from the current calculations.',...archived);
 return lines.join('\n\n').replaceAll('<','&lt;').replaceAll('>','&gt;')
}
function download(file,data,type){
 const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([data],{type}));link.download=file;link.click();setTimeout(()=>URL.revokeObjectURL(link.href),4000)
}
function project(){
 show('Project',`<p>One local draft. Export before replacing it. Import Studio 2.x JSON. Review the evidence and SLA scope again after import.</p>${bt('export','Export current design','download','choice')+bt('blank','Create new service','plus','choice')+bt('validate','Validate JSON','review','choice')+bt('import','Replace with v2 JSON','folder','choice')+bt('reset','Restore checkout example','pulse','choice')}`)
}
function changeMode(mode,kind=o.kind){
 const keys=['evidenceMode','coverage','previous','reference','asOf','proof','target','days','kind','good','total','source','exclude','gaps','used','history','volume','sla','contract','terms','alignment','approval','rationale','credit','fees'];
 const drafts=o.drafts||={};
 drafts[o.mode+'|'+o.kind]=Object.fromEntries(keys.map(k=>[k,o[k]]));
 const autoName=!o.name.trim()||(o.name===o.kind&&o.named!=='yes');
 const slot=mode+'|'+kind;
 const old=drafts[slot]||(drafts[mode]?.kind===kind?drafts[mode]:null);
 const fallback={...cleanObjective(),name:kind,kind,volume:'',used:'',days:o.days,target:o.target,total:mode===models[1]?'Every one-minute interval in the rolling window':mode===models[2]?'All elapsed seconds in the rolling window':''};
 invalidate(o,true);
 for(const k of keys)o[k]=old?.[k]??fallback[k];
 if(autoName)o.name=kind;
 o.kind=kind;o.mode=mode;o.confirmed='';o.bound='';o.approval='Pending';invalidate(o,true);draw()
}
document.addEventListener('input',e=>{
 const k=e.target.dataset.field;if(!k)return;
 const v=e.target.value;
 if($('dialog').open){draft[k]=v;return}
 if(k==='mode'){if(o.mode!==v)changeMode(v);return}
 if(k==='kind'){if(o.kind!==v)changeMode(o.mode,v);return}
 if(k==='evidenceMode'&&o.evidenceMode!==v){archiveEvidence(state,o);invalidate(o,false);o.evidenceMode=v;draw();return}
 if(k==='asOf'&&o.asOf!==v&&o.evidenceMode==='Observed'){o.coverage='Not assessed';const c=document.querySelector('[data-field=coverage]');if(c)c.value=o.coverage}
 if(k==='name')o.named='yes';
 if(o[k]!==v&&definitionKeys.includes(k))archiveEvidence(state,o);
 if(o[k]!==v&&(observationKeys.includes(k)||['coverage','evidenceMode'].includes(k))){o.confirmed='';o.bound=''}
 if(o[k]!==v&&(designFields.includes(k)||observationKeys.includes(k))){
 invalidate(o,scopeFields.includes(k));
 const sel=document.querySelector('[data-field="alignment"]');if(sel&&k!=='alignment')sel.value=o.alignment
 }
 o[k]=v;
 
 if(k==='days'){draw();return}
 if(k==='target'){
 for(const el of document.querySelectorAll('.chips button'))el.classList.toggle('on',+el.dataset.action.slice(3)===+v);

 }
 update()
});
$('importer').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;
 try{
 if(file.size>2e6)throw Error();
 const s=validate(JSON.parse(await file.text()),true);
 state=s;landing=false;index=0;page=validateNext?2:0;validateNext=false;tab='Target';$('dialog').close();draw();
 }catch{show('Import failed','<p>Choose a valid SLO Studio v2 JSON project under 2 MB.</p>')}
 e.target.value=''
};
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-action]');if(!btn)return;
 let a=btn.dataset.action;
 const close=()=>$('dialog').close();
 if(wizardAction(a))return;
 if(a==='home'){landing=true;draw();return}
 if(a==='resumeWork'){landing=false;draw();return}
 if(a==='homeLab'){openPractice(0,1);return}
 if(a==='homeWorked'){openPractice(0,0);return}
 if(a==='homeWalkthrough'){return show('Design your first SLO','<p>Begin with a real user journey, or use fictional representative data to practice. No production connection is required.</p><ol><li>Define service and customer outcome.</li><li>Choose good and eligible outcomes and a measurement source.</li><li>Enter a justified target, window and matching measurements.</li><li>Compare an optional SLA; explore alerts and policy.</li><li>Simulate a failure, review assumptions and export.</li></ol><p>Each step includes examples and the next action. You can skip optional sections and jump to any step.</p>'+bt('homeAssistant','Start guided design','arrow','primary')+bt('walkthroughExample','Explore worked Checkout','design','choice'))}
 if(a==='walkthroughExample'){close();openPractice(0,0);return}
 const entryActions={homeLearn:'learn',homeMyths:'myths',homeQuiz:'quiz',homeDesign:'blank',homeGuide:'guide',homeGuideHeader:'guide',homeExamples:'examples',homeReturn:'returnDraft'};
 a=entryActions[a]||a;
 if(a.startsWith('step-')){
  const step=a.slice(5);landing=false;
  if(step==='Service'){draw();return service(false)}
  if(step==='Incident'||step==='Review'){page=step==='Incident'?1:2;draw();return}
  page=0;tab=step;draw();return
 }

 if(a==='close')return close();
 if(trainingAction(a)||pizzaAction(a))return;
 if(a==='validate')return show('Validate a saved design','<p>Import a Studio JSON file and open Design review. This replaces the local draft.</p>'+(!state.sample?bt('backupDraft','Export existing JSON','download','choice'):'')+bt('validateFile','Choose JSON and replace','folder','primary space'));
 if(a==='validateFile'){validateNext=true;return $('importer').click()}
 if(a==='confirmCounts'){
 const reason=requirements(state,o);
 if(reason)return show('Check evidence','<p>'+esc(reason)+'</p>');
 if(!isConfirmed(state,o)){invalidate(o,false);o.confirmed=new Date().toISOString();o.bound=evidenceKey(state,o)}
 draw();return
 }
 if(a==='bands')return dateSettings();
 if(a==='yesterday'){const el=document.querySelector('[data-field="asOf"]');el.value=utcDay(Date.now()-dayMs);el.dispatchEvent(new Event('input',{bubbles:true}));return}
 if(a==='applyBands'||a==='resetBands'){
 const values=a==='resetBands'?[...bandsDefault]:[draft.recent,draft.check,draft.baseline].map(v=>valid(v,0,3650)?Number(v):NaN);
 if(!validBands(values)){$('bandError').textContent='Enter three increasing whole numbers from 0 to 3,650.';return}
 if(JSON.stringify(state.bands||bandsDefault)!==JSON.stringify(values))state.items.forEach(item=>invalidate(item,false));state.bands=values;close();draw();return
 }
 if(a==='approve'){
 if(approvalStatus(o)==='Reviewed')return show('Already reviewed','<p>A snapshot exists for this revision.</p>');
 if(state.sample||o.origin==='Example')return show('Training data','<p>Create a service to save personal design reviews.</p>'+bt('blank','Create service','plus','primary space'));

 if(!valid(o.expiry,1,3650)||budget(o).error||![o.name,o.total,o.good].every(x=>x.trim()))return show('Complete your draft','<p>Enter the objective name, good and eligible outcomes, valid counts, target and review interval. You can review historical and hypothetical designs.</p>');
 if(approvalStatus(o)==='Expired')invalidate(o,false);
 o.approval='Reviewed';o.signedRevision=o.revision;o.reviewed=new Date().toISOString();
 (o.records??=[]).push({owners:o.owners.trim()||'Self-review',revision:o.revision,date:o.reviewed,objective:o.name,confirmed:o.confirmed,snapshot:snapshot(state,o)});
 draw();return
 }
 if(a==='inspect'){close();landing=false;page=2;draw();return}
 if(a==='backtest')return backtestDialog();
 if(a==='sampleTest'||a==='runTest'){
 if(a==='sampleTest')$('series').value=Array.from({length:4500},(_,i)=>i<4480?'100,0':'100,10').join('\n');
 try{$('result').innerHTML=table(['Pair','First match','Minutes firing','Unknown'],backtest(o,$('series').value))}
 catch(err){$('result').innerHTML=note(esc(err.message),'warn')}
 return
 }
 if(a==='guide')return guide();
 if(a==='service'||a==='blank')return service(a==='blank');
 if(a==='files')return project();
 if(a==='new')return state.items.length>=24?show('Project limit','<p>Export and start another project for more than 24 objectives.</p>'):choose();
 if(a==='import'){validateNext=false;if(!state.sample)return show('Replace this draft?','<p>Importing JSON replaces '+esc(state.service)+'. Export the existing draft first if you need it.</p>'+bt('backupDraft','Export existing JSON','download','choice')+bt('chooseImport','Choose JSON and replace','folder','primary space')+bt('close','Cancel','','ghost'));return $('importer').click()}
 if(a==='chooseImport'){validateNext=false;return $('importer').click()}
 if(a==='backupDraft')return download('slo-studio-backup.json',JSON.stringify(state,null,2),'application/json');
 if(a==='backToService')return service(true,true);
 if(a==='export'){
 report=markdown(state);return show('Export design',`<p>Markdown includes scenarios and archived reviews. JSON also includes inactive drafts. Check for private information before sharing.</p><pre>${esc(report)}</pre><div class="line wrap">${bt('md','Markdown','download','primary')+bt('json','Project JSON','download')}</div>`)
 }
 if(a==='md')return download('reliability-review.md',report,'text/markdown');
 if(a==='json')return download('slo-studio-v2.6.json',JSON.stringify(state,null,2),'application/json');
 if(a==='reset'||a==='remove')return show(a==='reset'?'Replace this draft?':'Remove this objective?',a==='remove'&&state.items.length===1?'<p>Add a second objective before removing this one.</p>':'<p>This cannot be undone. Export first to keep a copy.</p>'+(!state.sample?bt('backupDraft','Export existing JSON','download','choice'):'')+bt(a==='reset'?'restore':'delete','Confirm','','primary space')+bt('close','Cancel','','ghost'));
 if(a==='restore'){landing=false;state=sample();index=page=0;tab='Target';close()}
 else if(a==='delete'){state.items.splice(index,1);index=0;close()}
 else if(a==='create'||a==='replaceService'||a==='apply'){
 if(!draft.service.trim()){ $('content').querySelector('input').focus();return }
 if(a==='create'&&!state.sample){return show('Replace existing draft?','<p>This replaces '+esc(state.service)+' with '+esc(draft.service)+'. Your saved measurements and review snapshots will be removed from the active draft.</p>'+bt('backupDraft','Export existing JSON','download','choice')+'<div class="line wrap">'+bt('backToService','Back to form')+bt('replaceService','Replace and continue','arrow','primary')+'</div>')}
 if(a==='create'||a==='replaceService'){landing=false;const {firstKind,...serviceData}=draft;state={...serviceData,version:2,sample:false,items:[cleanObjective(kinds.indexOf(firstKind))]};index=page=0;tab='Measurement'}
 else {
 const changed=['team','service','journey','impact','deps'].filter(k=>draft[k]!==state[k]);
 if(changed.length)state.items.forEach(item=>{
 const scope=changed.some(k=>['service','journey'].includes(k));
 if(scope){archiveEvidence(state,item);for(const d of Object.values(item.drafts||{}))for(const k of observationKeys)d[k]=''}
 invalidate(item,scope)
 });
 state={...draft,sample:state.sample}
 }
 close()
 }
 else if(a.startsWith('add')){const obj=state.sample&&state.service==='Checkout API'&&a!=='add5'?make(+a.slice(3)):cleanObjective(+a.slice(3));if(state.sample)obj.origin='Example';index=state.items.push(obj)-1;page=0;tab='Measurement';close()}
 else if(a.startsWith('pick')){index=+a.slice(4);if(page===2)page=0}
 else if(a.startsWith('page')){landing=false;page=+a.slice(4)}
 else if(a.startsWith('tab')){landing=false;page=0;tab=a.slice(3)}
 else if(a.startsWith('set')){if(o.target!==a.slice(3))invalidate(o,false);o.target=a.slice(3)}
 else if(a.startsWith('fix')){
 const [i,t]=a.slice(3).split('-');index=+i;page=0;
 if(t==='Service'){draw();return service(false)}
 tab=t
 }
 else if(['demo','tail','spike','slow'].includes(a)){
 const vals={tail:['10','25','50','2','8','2.667'],demo:['10','25','50','2','8','0'],spike:['100','10','50','1','1','0'],slow:['1','10','10','10','40','10']}[a];
 ['rps','share','fail','detect','mitigate','recover'].forEach((k,i)=>o[k]=vals[i])
 }
 draw()
});

function backtestDialog(){
 show('Backtest event alerts','<p>Paste consecutive one-minute rows, oldest first. Use eligible,bad counts without a header. Each rule needs its full long window. A zero denominator makes the pair unknown. No incident grouping or suppression is applied.</p><textarea aria-label="Minute counts" id="series" rows="6" placeholder="100,0"></textarea><div class="line wrap space">'+bt('runTest','Evaluate','','primary')+bt('sampleTest','Try sample data')+'</div><div id="result"></div><p>Session only. Raw data stays out of saved drafts and exports.</p>')
}
const lessons={
 Measurement:['What should count as good?','An SLI divides good outcomes by eligible outcomes. Pick the unit closest to the customer experience.','For checkout availability, count valid attempts that complete without a service error. Count timeouts in the denominator.','HTTP 200 cannot prove an order was charged correctly. Reconcile the order and payment records in a separate correctness SLI.'],
 Target:['Which target can the team support?','An SLO sets the minimum good fraction over a window. Estimate what users need and compare several representative periods.','Try 28 days for four whole weekly cycles. At 99.9%, one million eligible requests allow 1,000 failures.','A higher target spends more engineering effort. Check what the next nine buys customers. Never infer downtime from request counts.'],
 SLA:['When can I compare an SLA?','An SLA defines a customer commitment and consequences. Skip this tab when there is no agreement.','Check clock, scope, exclusions, telemetry and remedies. Use the same basis only if all measurement rules match.','A calendar month differs from a rolling 30 days. A numerical comparison cannot establish contractual compliance.'],
 Alerts:['What does burn rate tell me?','Divide the observed bad ratio by the allowed bad ratio. A 1% error rate against a 99.9% SLO burns at 10×.','Start with the paired windows below. Both must exceed the threshold. Replay actual minute counts where possible.','Sparse traffic can produce large ratios from a single failure. Inspect sample sizes and missing periods.'],
 Policy:['How would a team respond?','A budget policy describes example actions at low or exhausted budget. It cannot authorise a deployment.','Compare a healthy canary with a failing one at the same budget. Discuss rollback options and emergency fixes.','A positive balance alone cannot tell you it is safe to release.'],
 Lab:['Try a faster response','The incident converts previously good outcomes to bad ones inside a fixed window.','On the original Checkout Availability example, select Checkout replay. Change detection from 2 to 1 minute, then reduce mitigation from 8 to 7.','Service recovery stops further damage. Past failures stay in the rolling window until they age out.']
};
function lesson(k){
 let [title,what,how,risk]=lessons[k];
 if(k==='Lab'&&practice?.i>0){
  title='Explore '+scenarios[practice.i].service;
  how=scenarios[practice.i].tryIt;
  if(practice.i===4)risk='Hourly checks produce very few observations in short windows. Test observed check counts in the designer.'
 }
 return '<details class="lesson"><summary>'+title+'</summary><p>'+what+'</p><p><b>Try this.</b> '+how+'</p><p><b>Watch for this.</b> '+risk+'</p></details>'
}
function datePanel(){
 const d=dateAdvice(state,o);
 return note('<b>'+esc(d.label)+'</b>'+(d.period?' · '+esc(d.period)+' · '+d.age+' days old':'')+'<p>'+esc(d.tip)+'</p><p>Suggested complete '+o.days+'-day window · <b>'+d.suggested+'</b>. Use an earlier end date if logs arrive late.</p>',d.band>0||d.label==='Check date'?'warn':'')
}
function dateSettings(){
 const [r,c,b]=state.bands||bandsDefault;
 draft={recent:String(r),check:String(c),baseline:String(b)};
 show('Date guidance','<p>Days since the last included UTC date. These editable teaching defaults apply to this project. They never block calculations.</p><div class="fields space">'+trio(field('recent','Recent through','n',draft),field('check','Check through','n',draft),field('baseline','Baseline through','n',draft))+'<p>Older windows are labelled historical analysis. Choose increasing whole numbers from 0 to 3,650.</p><p id="bandError" role="alert"></p><div class="line wrap">'+bt('applyBands','Save guidance','','primary')+bt('resetBands','Use 7 / 30 / 90')+'</div></div>')
}
function budgetLesson(a,b){
 if(b.error)return '';
 const rows=[...new Set([+a.target,99,99.9,99.99])].sort((x,y)=>x-y).map(t=>{
 const q=budget({...a,target:String(t)});
 return [percent(t)+(t===+a.target?' • selected':''),q.show(q.cap),q.status]
 });
 return '<details class="lesson"><summary>Compare targets at this volume</summary><p>'+num(b.n)+' '+b.unit+' × '+percent(b.loss/1e5)+' allowed error = '+num(b.raw,7)+' '+b.unit+'. '+(b.time?'Continuous time includes fractional seconds.':'Round down to whole outcomes. The percentage uses the exact allowance.')+'</p>'+table(['Target','Allowed','Result'],rows)+'</details>'
}

draw();

