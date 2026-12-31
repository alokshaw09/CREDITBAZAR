'use strict';
const calcSpecs={
 emi:['EMI calculator','Estimate equal monthly instalments at a constant interest rate.',['amount','rate','months']],
 eligibility:['Loan eligibility','Estimate a loan amount using your own repayment limit. This is a planning estimate, not a lender decision.',['income','fixed','limit','rate','months']],
 foir:['FOIR calculator','See what share of monthly income would go towards fixed obligations, including a proposed EMI.',['income','fixed','extra']],
 transfer:['Balance transfer','Compare two rates on the same outstanding balance and remaining term. Include all switching costs.',['outstanding','months','old','newrate','fees']],
 compare:['Compare offers','Enter two lender quotes for the same principal and tenure. Add all relevant upfront charges.',['amount','months','a','fa','b','fb']]
};
const sliders={
 amount:['Loan amount',10000,50000000,1000000,10000],outstanding:['Outstanding balance',10000,50000000,1500000,10000],
 rate:['Annual interest rate',0,40,10.5,.05,'%'],months:['Tenure',1,360,60,1,'months'],income:['Net monthly income',1000,1000000,100000,1000],fixed:['Existing monthly obligations',0,1000000,20000,500],limit:['Your repayment limit',10,90,45,1,'%'],extra:['Proposed monthly EMI',0,500000,15000,500],
 old:['Current annual rate',0,40,13,.05,'%'],newrate:['New annual rate',0,40,10,.05,'%'],fees:['Total switching costs',0,300000,20000,500],
 a:['Offer A · annual rate',0,40,11,.05,'%'],b:['Offer B · annual rate',0,40,10.75,.05,'%'],fa:['Offer A · charges',0,300000,8000,100],fb:['Offer B · charges',0,300000,18000,100]
};
function emi(p,r,n){const monthly=r/1200;return monthly?p*monthly/(1-(1+monthly)**(-n)):p/n}
function estimate(t,v){
 const {amount,rate,months,income,fixed,extra,limit,old,newrate,outstanding,fees,a,b,fa,fb}=v;
 if(t==='emi'){const m=emi(amount,rate,months),total=m*months;return ['Monthly EMI',rupee(m),amount/total,[['Principal',rupee(amount)],['Total interest',rupee(total-amount)],['Total repayment',rupee(total)]],'Excludes fees. The gold segment shows principal as a share of total repayments.']}
 if(t==='eligibility'){const budget=Math.max(0,income*limit/100-fixed);return ['Estimated loan amount',rupee(budget/emi(1,rate,months)),budget/income,[['Maximum total outgo',rupee(income*limit/100)],['Existing obligations',rupee(fixed)],['Available monthly EMI',rupee(budget)]],'The gold segment shows how much of your income is available for a new EMI under your selected limit.']}
 if(t==='foir'){const ratio=(fixed+extra)/income;return ['Fixed obligations to income',(ratio*100).toFixed(1)+'%',Math.min(ratio,1),[['Existing obligations',rupee(fixed)],['Monthly total',rupee(fixed+extra)],['Income remaining',rupee(income-fixed-extra)]],'The gold segment shows the share of income committed to payments, capped at 100% on this chart.']}
 if(t==='transfer'){const m=emi(outstanding,old,months),next=emi(outstanding,newrate,months),net=(m-next)*months-fees;return [net>=0?'Estimated net savings':'Extra cost of transfer',rupee(Math.abs(net)),null,[['Current EMI',rupee(m)],['New EMI',rupee(next)],['Change before charges',rupee((m-next)*months)],['Switching costs',rupee(fees)]],'Compares the remaining instalments over the same term, after the costs you enter.']}
 const first=emi(amount,a,months),second=emi(amount,b,months),ta=first*months+fa,tb=second*months+fb;
 return [Math.round(ta)===Math.round(tb)?'Same rounded cost':(ta<tb?'Offer A':'Offer B')+' costs less by',rupee(Math.abs(Math.round(ta)-Math.round(tb))),null,[['Offer A · EMI',rupee(first)],['Offer B · EMI',rupee(second)],['A · total with fees',rupee(ta)],['B · total with fees',rupee(tb)]],'Sample quotes only. Totals include instalments and the charges entered above.']
}
function calcPage(t,pid){
 const [h,desc,keys]=calcSpecs[t],p=products.find(x=>x.id===pid);
 const label=k=>t==='transfer'&&k==='months'?'Remaining term':sliders[k][0];
 return `<section class="warm"><div class="wrap section">${title('Financial tools',h,desc)}
 <div class="row tabs">${Object.keys(calcSpecs).map(k=>link((k==='compare'?'compare':'calculator/'+k)+(p?'/'+p.id:''),{emi:'EMI',eligibility:'Eligibility',foir:'FOIR',transfer:'Balance transfer',compare:'Compare offers'}[k],'chip '+(t===k?'on':''))).join('')}</div>
 <div class="calculator"><div id="sliders" class="paper">${keys.map(k=>{
 let [name,min,max,val,inc,unit='₹']=sliders[k];
 if(p?.id==='home'&&k==='months')val=240;
 return `<div class="slider"><div class="between"><label for="n-${k}">${label(k)} (${unit})</label><input id="n-${k}" type="number" min="${min}" max="${max}" value="${val}" step="${inc<1?.01:1}" data-num="${k}"></div>
 <input aria-label="${label(k)} slider" type="range" min="${min}" max="${max}" step="${inc}" value="${val}" data-ctrl="${k}"></div>`}).join('')}<button id="calcReset" class="under">Reset values</button></div><div><div class="inkpanel" aria-live="polite" id="result"></div><div class="actions">${button('apply'+(p?'/'+p.id:''),'Enquire as a customer')+link('new-case'+(p?'/'+p.id:''),'Submit a case','under')}</div></div></div>
 <p>Illustrative estimates in Indian rupees. The inputs are examples. Actual rates and charges depend on the lender. Monthly payments are rounded for display.</p></div></section>`
}
function setupCalc(t){
 const calc=()=>{const v={};
 for(const k of calcSpecs[t][2]){
 const n=$('#n-'+k),r=$('[data-ctrl="'+k+'"]');
 if(!n.value||!n.validity.valid){$('#result').innerHTML=`<h3>Check the input</h3><p>${sliders[k][0]} must be between ${n.min} and ${n.max}. ${+n.step===1?'Use whole numbers.':'Use up to two decimals.'}</p>`;return}
 v[k]=+n.value;r.value=n.value;r.style.setProperty('--fill',100*(+r.value-r.min)/(r.max-r.min)+'%');
 }
 const [label,value,ratio,rows,note]=estimate(t,v);
 $('#result').innerHTML=`<div class="resulthead"><div><div class="kicker">${label}</div><h2>${value}</h2></div>${ratio!==null?`<div role="img" aria-label="${Math.round(100*ratio)} percent" style="--part:${100*ratio}%" class="donut"></div>`:icon('calc',43)}</div>${rows.map(([x,y])=>`<div class="line"><span>${x}</span><b>${y}</b></div>`).join('')}<small>${note}</small>`
 };
 $('#sliders').oninput=e=>{const k=e.target.dataset.ctrl;if(k)$('#n-'+k).value=e.target.value;calc()};
 $('#calcReset').onclick=()=>{$$('[data-num]').forEach(el=>el.value=el.defaultValue);calc()};calc();
}
function score(){
 return `<div class="warm"><section class="wrap section duo"><div>${title('Customer services','Explore your credit score.','See how a credit score and repayment summary would appear in your account.')}${notice('No credit bureau is connected. No PAN, real OTP or personal details are needed.')}</div>
 <section id="scorePanel" class="paper"><h2>Credit score preview</h2><form id="scoreDemo"><div class="line"><span>Sample profile</span><b>Riya Demo</b></div><div class="line"><span>Mobile</span><b>•••••• 0000</b></div><div class="line"><span>PAN</span><b>••••••••••</b></div><label class="check consent"><input type="checkbox" required>I want to view a fictional credit report for this demonstration.</label><button class="btn">Preview verification</button></form></section></section></div>
 ${faq([['Does this check affect my credit history?','This preview performs no credit check and does not communicate with a bureau.'],['Can I get my actual score here?','The design shows a fictional sample. A live score would require an authorised provider and customer consent.'],['Is this an approval?','No. The sample score is illustrative and has no connection to any lender or application.']],'Credit score questions')}`
}
function setupScore(){
 const panel=$('#scorePanel');
 $('#scoreDemo').onsubmit=e=>{e.preventDefault();panel.innerHTML=`<h2>Verify mobile</h2><p>Demo code <b>246810</b>. No SMS has been sent.</p><form id="verify"><label class="field">Sample OTP<input required type="text" autocomplete="off" inputmode="numeric" pattern="246810" title="Enter 246810" maxlength="6"></label><div class="actions"><button class="btn">See sample report</button><button type="button" class="under" data-refresh>Start again</button></div></form>`;
 $('#verify').onsubmit=e=>{e.preventDefault();panel.innerHTML=`${eyebrow('Fictional credit report')}<div class="gauge"><strong>780</strong><small>Sample score</small></div><div class="line"><span>Active accounts</span><b>3</b></div><div class="line"><span>On-time payments</span><b>24 of 24</b></div><div class="line"><span>Credit utilisation</span><b>21%</b></div><div class="actions">${button('products','Explore products')}<button class="under" data-refresh>Start again</button></div>`}
 };
}

