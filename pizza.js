// This lesson never writes to the designer's state or browser storage.
function pizzaMetrics(late){
 if(!Number.isInteger(late)||late<0||late>100)throw RangeError('Use 0–100 late deliveries.');
 const b=budget({mode:'Events',days:'30',volume:'100',used:String(late),target:'98'});
 return {onTime:100-late,allowed:b.cap,left:b.left,met:b.left>=0,credit:100-late<95};
}
function renderPizza(late){
 const result=pizzaMetrics(late);
 const {onTime,allowed,left,met,credit}=result;
 const entry=(term,meaning,value)=>'<div class="row"><div><b>'+term+'</b><small>'+meaning+'</small></div><strong>'+value+'</strong></div>';
 $('lateCount').value=String(late);
 $('lateValue').textContent=late+' / 100';
 const balance=left<0?(-left)+' over budget':left===0?'Exactly at limit':left+' remaining';
 const why=credit?'Below 95% on time, the customer receives a credit. Both targets were missed.':!met?'The team missed its 98% target, but kept the 95% customer promise. No credit is due.':left===0?'Exactly 98% on time. The team met its target and used the entire error budget.':'Both targets are met. The team still has room within its error budget.';
 $('pizzaResult').innerHTML=entry('SLI','Measured on-time rate',onTime+' / 100 = '+onTime+'%')+
 entry('SLO','Team target ≥ 98%',met?'Met':'Missed')+
 entry('Error budget',allowed+' late deliveries allowed',balance)+
 entry('SLA','Customer promise ≥ 95%',credit?'Credit due':'Met')+
 note(why,credit?'bad':met?'ok':'warn');
}
function pizzaAction(action){
 if(action==='learn'){
  renderPizza(3);$('pizza').showModal();$('pizza').scrollTop=0;return true;
 }
 if(['late2','late3','late5','late6','pizzaReset'].includes(action)){
  renderPizza(action==='pizzaReset'?3:Number(action.slice(4)));return true
 }
 if(action==='pizzaZoom'){
  const zoom=$('pizza').classList.toggle('zoom');
  $('pizza').querySelector('.poster').setAttribute('aria-pressed',String(zoom));
  $('pizza').querySelector('figcaption').textContent=zoom?'Click to return to the exercise':'Original example · 3 late orders · Click to enlarge';
  $('pizza').scrollTop=0;$('pizza').scrollLeft=0;return true
 }
 if(action==='pizzaClose'||action==='pizzaCheckout'){
  $('pizza').close();
  if(action==='pizzaCheckout'){
   if(landing){openPractice(0,1);return true}
   if(state.sample&&state.service==='Checkout API'&&state.items[0].kind==='Availability'){
    index=0;page=1;draw();
   }else show('Try checkout training?', '<p>Explore the API example in a practice session. Your original draft is preserved.</p>'+bt('tryCheckout','Start checkout exercise','lab','choice'));
  }
  return true
 }
 if(action==='tryCheckout'){$('dialog').close();openPractice(0,1);return true}
 if(action==='checkoutReplace'){
  $('dialog').close();state=sample();index=0;page=1;tab='Target';draw();return true
 }
 return false
}
$('lateCount').oninput=e=>renderPizza(Number(e.target.value));
$('pizza').onclose=()=>{
 if($('pizza').classList.contains('zoom'))pizzaAction('pizzaZoom')
};
