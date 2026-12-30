// Deterministic guided API SLO draft. Never contacts a telemetry provider.
const apiConcerns=['Successful service responses','Fast responses','Correct business outcomes','Correct and fast outcomes'];
const apiSources=['Not instrumented yet','Application or gateway logs','Prometheus / OpenTelemetry','APM / CloudWatch / Datadog','Independent business records or probes','Other source'];
const wizardTitles=['Describe your API','What matters to users?','Plan how to measure it','Explore a target','Review your draft'];
const wizardNotes=['Start with your service and the task a user needs to accomplish.','Choose one measurable outcome. You can add more objectives later.','Choose a measurement boundary and identify the evidence you need.','Choose your evidence type before experimenting with target percentages.','Review the suggestion and open the advanced designer when ready.'];
function newWizard(){
 return {service:'',team:'',journey:'',deps:'',impact:'',concern:apiConcerns[0],eligible:'',success:'',failures:'',limit:'',measurement:apiSources[0],location:'',verification:'',exclude:'',gaps:'',dataMode:'Unavailable',coverage:'Not assessed',volume:'',used:'',days:'28',asOf:'',reference:'',history:'',target:'',rationale:''};
}
function wizardObjective(w){
 const kind=['Availability','Latency','Correctness','Composite'][apiConcerns.indexOf(w.concern)]||'Custom',a=cleanObjective(kinds.indexOf(kind));
 const timing=kind==='Latency'||kind==='Composite';
 a.name=w.service.trim()+' · '+kind;
 a.good='Eligible attempts that '+w.success.trim()+(timing?' within '+w.limit.trim()+' ms':'')+'.';
 a.total=w.eligible.trim();
 a.source=w.measurement+(w.location.trim()?' · '+w.location.trim():'');
 a.proof=(w.verification.trim()||'Define and verify the observable success condition before adoption.')+' Failure rule: '+w.failures.trim()+(timing?' · Boundary: end-to-end elapsed '+w.limit.trim()+' ms.':'');
 a.exclude=w.exclude.trim()||'Define invalid/test attempts and retry deduplication before adoption.';
 a.gaps=w.gaps.trim()||'Compare with independent eligible counts; incomplete or unknown telemetry must not be considered healthy.';
 a.evidenceMode=w.dataMode;a.coverage=w.dataMode==='Observed'?w.coverage:'Not assessed';a.days=w.days;a.target=w.target.trim();a.rationale=w.rationale.trim();
 if(w.dataMode!=='Unavailable'){a.volume=w.volume.trim();a.used=w.used.trim();a.history=w.history.trim()}
 if(w.dataMode==='Observed'){a.asOf=w.asOf;a.reference=w.reference.trim()}
 return a
}
function wizardPilot(w){
 return {version:2,sample:false,service:w.service.trim(),team:w.team.trim(),journey:w.journey.trim(),deps:w.deps.trim(),impact:w.impact.trim(),items:[wizardObjective(w)]}
}
function wizardControl(k,label,type='text',hint=''){
 return field(k,label,type,wizard)+(hint?'<p class="wizardHint">'+esc(hint)+'</p>':'')
}
function wizardError(message){
 const el=$('wizardError');if(el)el.textContent=message;
}
function wizardPage(){
 draft=wizard;
 const w=wizard, f=wizardControl;
 let body='';
 if(wizardStep===0)body=pair(f('service','Service name'),f('team','Owning team (recommended)'))+f('journey','What is the user trying to do?','area','Example: a shopper checks whether an item is in stock.')+f('impact','What happens when users cannot do this?','area')+f('deps','Important dependencies or fallback (optional)','area');
 if(wizardStep===1)body=f('concern','Which outcome matters most?',apiConcerns)+f('eligible','Which attempts should count?','area','Example: all valid inventory lookups at the edge, including timeouts and overload rejections.')+f('success','How do you recognize a successful attempt?','area','Example: return accurate stock status, including correctly reported out-of-stock results.')+f('failures','What should count as a bad attempt?','area','Example: timeouts, overload rejects, server failures or wrong stock status. Do not count missing responses as success.')+f('limit','Time limit in milliseconds (required for fast outcomes)','n','For latency, define the timing boundary from a user-relevant starting point to completion.');
 if(wizardStep===2)body=f('measurement','Where can you observe the outcome?',apiSources)+f('location','Boundary or data location','area','Example: ingress access logs plus application outcome, or client-to-server request tracing.')+f('verification','How will you check success and count every eligible attempt once?','area','For correctness, use an independent source of truth, such as a ledger or reconciliation check.')+f('exclude','Which requests are excluded? How are retries counted?','area')+f('gaps','How will you detect missing telemetry?','area')+note('Measurement plan: aggregate total and bad outcomes using the same scope and completed window. Confirm coverage against an independent count. Keep synthetic probes separate from real-user requests.','');
 if(wizardStep===3){
 body='<div class="wizardChoices">'+[['Unavailable','No measurements yet','Create an instrumentation plan without inventing counts.'],['Illustrative','Use fictional counts','Experiment with explicit example data.'],['Observed','I have historical counts','Use complete UTC windows and matching telemetry.']].map(([k,label,desc])=>'<button type="button" data-action="wizard-data-'+k+'" class="wizardChoice '+(w.dataMode===k?'on':'')+'" aria-pressed="'+(w.dataMode===k)+'"><b>'+label+'</b><span>'+desc+'</span></button>').join('')+'</div>';
 body+=pair(f('days','Rolling window (days)',daysList),f('target','Candidate target % (optional)','n','Choose a candidate only. A strict target needs user and team agreement.'));
 if(w.dataMode!=='Unavailable'){
 body+=(w.dataMode==='Illustrative'?bt('wizard-example','Load fictional 100,000 attempts / 100 bad','design','ghost'):'')+pair(f('volume','Total eligible attempts','n'),f('used','Bad attempts','n'))+f('history','Prior comparable SLI percentages (optional)','text');
 if(w.dataMode==='Observed')body+=f('coverage','Telemetry coverage',coverageModes)+f('asOf','Last included completed UTC day','date')+f('reference','Dashboard or query reference','text')+note('Observed calculations require explicitly complete telemetry and a completed UTC day. Missing or uncertain coverage is not healthy. Confirmation remains manual in the designer.','warn');
 }
 body+=f('rationale','Why would this target fit customer needs? (optional)','area')+note('You may leave the target and data blank. The proposal stays unconfirmed; no production SLO is selected automatically.');
 }
 if(wizardStep===4){
 const a=wizardObjective(w),b=budget(a);
 body='<div class="wizardResult"><h3>'+esc(a.name)+'</h3><p><b>SLI specification (what)</b><br>'+esc(a.good)+'</p><p><b>Eligible population</b><br>'+esc(a.total)+'</p><p><b>Implementation (how)</b><br>'+esc(a.source)+'<br>'+esc(a.proof)+'</p><p><b>Evidence mode</b> · '+esc(a.evidenceMode)+' · '+esc(a.coverage)+'</p><p><b>Candidate target</b> · '+(targetOK(a.target)?esc(a.target)+'% over '+esc(a.days)+' rolling days':'Not chosen')+'</p></div>';
 if(!b.error)body+=note('Scenario SLI '+sliLabel(b)+' · '+b.show(b.cap)+' bad events allowed · '+signedPct(b.remaining)+' budget remaining. '+b.status+'. No production readiness evaluated.','ok');
 else body+=note(esc(b.error)+' You can save a measurement plan without calculating an SLO.','warn');
 if(w.dataMode!=='Unavailable'){
 const rows=['99','99.9','99.95','99.99'].map(t=>{const q=budget({...a,target:t});return [t+'%',q.error?'—':q.show(q.cap),q.error?'Not evaluable':q.status]});
 body+='<h3>Compare candidate targets</h3>'+table(['Target','Bad events allowed','Scenario result'],rows)+'<p>Comparison uses your selected data. It does not recommend a target. Check customer needs, feasibility and historical variation.</p>';
 }
 body+='<h3>Before production adoption</h3><ul><li>Instrument the agreed success and eligible outcomes with the same scope and retry rule.</li><li>Verify complete telemetry coverage and comparable windows.</li><li>Check customer expectations, existing commitments and historical feasibility.</li><li>Agree the target, alert ownership and budget policy with stakeholders.</li></ul>';
 if(w.dataMode==='Unavailable')body+=note('No data yet: use this draft to implement the measurement plan. The designer will not show a healthy SLI or budget until you enter a valid scenario or observed data.');
 body+=note('The design and any numeric results are draft proposals. This tool cannot verify telemetry, approve production changes or determine contractual compliance.');
 }
 const nav='<div class="line wrap wizardNav">'+bt('close','Cancel','','ghost')+(wizardStep>0?bt('wizard-back','Back','','ghost'):'')+(wizardStep<4?bt('wizard-next','Continue','arrow','primary'):bt('wizard-open','Open draft in designer','arrow','primary'))+'</div>';
 show('Guide me through my first SLO','<div class="wizard"><div class="wizardProgress" aria-label="Step '+(wizardStep+1)+' of 5">'+wizardTitles.map((t,i)=>'<span class="'+(i===wizardStep?'on':i<wizardStep?'done':'')+'" '+(i===wizardStep?'aria-current="step"':'')+'>'+ (i+1) +'</span>').join('')+'<small>Step '+(wizardStep+1)+' of 5</small></div><h2>'+wizardTitles[wizardStep]+'</h2><p>'+wizardNotes[wizardStep]+'</p><div class="fields space">'+body+'</div><p id="wizardError" class="wizardError" role="alert"></p>'+nav+'</div>')
}
function wizardAction(action){
 if(action==='homeAssistant'){
 if(practice){show('Return to your saved draft first','<p>Return from practice before starting a new proposal. Your current draft will not be changed.</p>'+bt('close','Cancel','','ghost')+bt('wizard-leave','Return to draft','arrow','primary'));return true}
 wizard=newWizard();wizardStep=0;wizardPage();return true
 }
 if(action==='wizard-leave'){$('dialog').close();leavePractice();return true}
 if(!action.startsWith('wizard-'))return false;
 if(!wizard)return true;
 const w=wizard;
 if(action==='wizard-back'){wizardStep=Math.max(0,wizardStep-1);wizardPage();return true}
 if(action.startsWith('wizard-data-')){
 const mode=action.slice(12);
 if(['Unavailable','Illustrative','Observed'].includes(mode)&&mode!==w.dataMode){Object.assign(w,{dataMode:mode,coverage:'Not assessed',volume:'',used:'',history:'',asOf:'',reference:''})}
 wizardPage();return true
 }
 if(action==='wizard-example'&&w.dataMode==='Illustrative'){w.volume='100000';w.used='100';w.history='';wizardPage();return true}
 if(action==='wizard-next'){
 if(wizardStep===0&&(!w.service.trim()||!w.journey.trim())){wizardError('Enter the service name and the user task.');return true}
 if(wizardStep===1){
 if(!w.eligible.trim()||!w.success.trim()||!w.failures.trim()){wizardError('Describe eligible attempts, successful outcomes and failures.');return true}
 if([apiConcerns[1],apiConcerns[3]].includes(w.concern)&&!valid(w.limit,.001,1e9,3)){wizardError('Enter a positive time limit in milliseconds for this latency objective.');return true}
 }
 if(wizardStep===3){
 if(w.dataMode==='Observed'&&w.measurement==='Not instrumented yet'){wizardError('Select an actual measurement source in step 3, or choose no measurements or fictional counts.');return true}
 if(w.target&&!targetOK(w.target.trim())){wizardError('Enter a candidate target above 0 and below 100%, or leave it blank.');return true}
 if(w.dataMode!=='Unavailable'&&(w.volume||w.used)&&(!valid(w.volume.trim(),1,1e12)||!valid(w.used.trim(),0,+w.volume))){wizardError('Provide matching whole event counts: bad attempts must not exceed total eligible attempts. Or leave both blank.');return true}
 }
 wizardStep=Math.min(4,wizardStep+1);wizardPage();return true
 }
 if(action==='wizard-open'){
 if(!state.sample){show('Replace existing draft?','<p>The current saved service will be replaced only if you confirm. Export it first if you want to keep it.</p>'+bt('backupDraft','Export existing JSON','download','choice')+'<div class="line wrap">'+bt('wizard-return','Back to proposal')+bt('wizard-replace','Replace and open draft','arrow','primary')+'</div>');return true}
 action='wizard-replace'
 }
 if(action==='wizard-return'){wizardPage();return true}
 if(action==='wizard-replace'){
 state=wizardPilot(w);index=page=0;tab='Target';landing=false;wizard=null;$('dialog').close();draw();return true
 }
 return true
}
