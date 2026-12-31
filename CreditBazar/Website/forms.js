'use strict';
const entries=[],profile={},drafts={};
const names=products.map(p=>p.name);
const nameField=['Full name','text','Aarav Demo'],firm=['Firm name','text','Sample Financial Services'],phone=['Mobile number','tel','9000000000'],email=['Work email','email','partner@example.com'],city=['City','text','Mumbai'],state=['State or union territory','text','Maharashtra'],partner=['Partner ID','text','CB-DEMO-401'],ref=['Enquiry reference','text','CB-EXAMPLE'],msg=['Message','area','Please arrange a call to discuss the next steps.'],product=['Banking product',names,'Personal Loan'],amount=['Amount required (₹)','money','1000000'];
const yes=['Yes','No'], formSpecs={
 join:['Become a Partner','Introduce your business to the CreditBazar partnership team.','Partner enquiries',[
 ['Contact details',nameField,phone,['Firm name (optional)','optional',firm[2]],['Work email (optional)','email',email[2]],state,city],
 ['Business profile',['Current profile',['Existing DSA','Channel partner','Loan consultant','Telecalling agency','Financial firm','New business','Other'],'Existing DSA'],['Products of interest','products','Personal Loan|Business Loan']],
 ['Mobile verification',['Demo OTP','otp','246810']]],'I agree to be contacted about a CreditBazar partnership.','assessment','Continue to assessment'],
 assessment:['Business assessment','Plan the products, team capacity and infrastructure for your partnership.','Assessments',[
 ['Business details',ref,firm,city,['Years in business','num','5'],['Bank or NBFC tie-ups','text','Two lenders'],['Partnership model',['Independent DSA','Channel partner','Corporate partnership','Discuss with team'],'Channel partner']],
 ['Monthly business',['Personal loans (₹)','num','2000000'],['Business loans (₹)','num','1500000'],['Home loans & LAP (₹)','num','5000000'],['Other products (₹)','num','500000']],
 ['Team and support',['Total staff','num','12'],['Telecallers','num','7'],['Sales executives','num','4'],['Office setup',['Owned','Rented','Shared','Required'],'Rented'],['Current seats','num','10'],['Extra seats needed','num','4'],['Salary support',yes,'Yes'],['Workstation support',yes,'Yes'],['Expansion plan','area','Add four seats and expand the home loan team.']]],'I confirm this assessment can be reviewed by the partnership team.','onboarding','Preview onboarding'],
 onboarding:['Partner onboarding','For approved partners. Preview the details and document checklist for activating a partner ID.','Onboarding',[
 ['Registration',ref,firm,['Business type',['Individual','Proprietorship','Partnership','LLP','Private limited','Other'],'Proprietorship'],['Authorised signatory','text','Aarav Demo'],['GST registration',['Registered','Not registered','Not applicable'],'Registered'],['Office location','text','Mumbai, Maharashtra']],
 ['Verification checklist',['Business proof','doc','Ready'],['Identity & PAN verification','doc','Ready'],['Bank verification','doc','Ready'],['Partnership agreement','doc','Ready']]],'I understand that the checklist is illustrative and no agreement is signed.','portal','View partner account'],
 salary:['Staff salary support','Request a review of the monthly cost of expanding your team.','Salary support',[
 ['Staff requirements',partner,city,['Role',['Telecaller','Sales executive','Team leader','Operations','Other'],'Sales executive'],['Number of staff','money','4'],['Monthly salary per person (₹)','money','25000'],['Support period (months)','money','3']]],'I understand the support amount is subject to review.','workspace','Request workstation support'],
 workspace:['Workstation support','Request fixed workstation pricing for a location.','Workstations',[
 ['Workstation requirements',partner,city,['Seats required','money','6'],['Monthly budget per seat (₹)','num','4500'],['Facilities',['Desk only','Desk and computer','Complete calling setup','Custom requirements'],'Desk and computer'],['Preferred start month','month','2027-02']]],'I agree to discuss availability and costs with the team.','portal/requests','View requests'],
 'new-case':['Submit a loan case','Record a referral for a customer who has given permission.','Partner cases',[
 ['Customer details',partner,['Customer name','text','Kiran Sample'],phone,city,product,amount],
 ['Financial profile',['Employment',['Salaried','Self-employed','Business owner','Student','Other'],'Salaried'],['Monthly income (₹)','num','95000'],['Existing EMIs (₹)','num','12500'],['Document status',['To be collected','Ready for review','Partial'],'Ready for review']]],'I confirm the customer has authorised this referral and contact about the selected product.','portal/cases','Track partner cases'],
 apply:['Customer enquiry','Tell us what you need for yourself or your business.','Direct enquiries',[
 ['Loan requirement',product,amount,nameField,phone,city,['Employment',['Salaried','Self-employed','Business owner','Student','Other'],'Salaried'],['Preferred callback',['Morning','Afternoon','Evening'],'Afternoon']]],'I agree to be contacted about my chosen banking product.','customer','View application status'],
 support:['Partner support','Get help with applications, payouts or your office setup.','Help desk',[
 ['Support request',partner,phone,['Topic',['Case update','Payout','IT & infrastructure','Onboarding','Salary support','Workstation','Other'],'IT & infrastructure'],msg]],'I agree to be contacted about this request.','portal/requests','View requests'],
 contact:['Contact us','Choose what you would like to discuss with CreditBazar.','Contact',[
 ['Contact request',nameField,phone,city,['I am a',['Partner','Customer'],'Partner'],['Topic',['Partnership','Product information','Service availability','Rewards','Other'],'Partnership'],msg]],'I agree to receive a response to this request.','home','Back to home'],
 grievance:['Grievance support','Preview how a complaint would be recorded. This demo does not send complaints.','Grievances',[
 ['Grievance details',nameField,phone,['I am a',['Partner','Customer'],'Customer'],['Reference (optional)','optional','DEMO-123'],['Issue',['Service','Privacy','Payouts','Application status','Other'],'Service'],msg]],'I agree to be contacted about this grievance.','home','Back to home']
};
let working=null;
function makeField([label,kind,sample],i,values){
 let id='f'+i,v=values[label]||'', base=`id="${id}" name="${esc(label)}" ${kind==='optional'||label.includes('(optional)')?'':'required'}`,control;
 if(kind==='products')return `<fieldset class="full"><legend>${label}</legend><div class="checks">${['All banking products',...names].map(n=>`<label class="check"><input type="checkbox" name="${label}" value="${esc(n)}" ${v.split('|').includes(n)?'checked':''}>${n}</label>`).join('')}</div></fieldset>`;
 if(kind==='doc')kind=['Ready','Pending','Not applicable'];
 if(Array.isArray(kind))control=`<select ${base}><option value="">Select</option>${kind.map(a=>`<option value="${esc(a)}" ${a===v?'selected':''}>${a}</option>`).join('')}</select>`;
 else if(kind==='area')control=`<textarea ${base} maxlength="500" rows="3" placeholder="Use sample information only">${esc(v)}</textarea>`;
 else{
 const numeric=['num','money'].includes(kind),type=numeric?'number':['tel','email','month'].includes(kind)?kind:'text';
 control=`<input ${base} type="${type}" value="${esc(v)}" placeholder="${kind==='otp'?'246810':kind==='tel'?'10 digits':numeric?'0':'Enter '+esc(label.toLowerCase())}" ${numeric?'min="'+(kind==='money'?1:0)+'" max="'+(/seats|staff|telecallers|executives|months|years/i.test(label)?10000:9999999999)+'" step="1"':kind==='tel'?'pattern="[6-9][0-9]{9}" maxlength="10" title="Enter a 10-digit Indian mobile number starting with 6 to 9." inputmode="numeric"':kind==='otp'?'pattern="246810" maxlength="6" title="Use the demo code 246810" inputmode="numeric"':'maxlength="120"'}>`;
 }
 return `<label class="field ${kind==='area'?'full':''}" for="${id}">${esc(label)}${control}</label>`
}
function formPage(key,pid){
 const spec=formSpecs[key], p=products.find(a=>a.id===pid),draft=drafts[key]||{};
 working={key,spec,stage:0,values:{...draft}};
 if(p)working.values[product[0]]=p.name;
 if(profile.ref&&['onboarding','assessment'].includes(key))Object.assign(working.values,{[ref[0]]:profile.ref,[firm[0]]:profile.firm,[city[0]]:profile.city});
 return `<section class="warm"><div class="wrap formpage"><aside>${title(key==='apply'?'Customer services':['contact','grievance'].includes(key)?'Get in touch':'CreditBazar partners',spec[0],spec[1])}<div id="stages"></div>${key==='join'?`<small>Already a partner? ${link('login','Partner login','under')}</small>`:''}${['salary','workspace','assessment','join'].includes(key)?link('benefits','Explore partner benefits','under sideLink'):''}</aside><div class="paper" id="formContainer"></div></div></section>`
}
function drawForm(){
 const {stage,spec,key,values}=working,stepsList=spec[3],step=stepsList[stage],last=stage===stepsList.length-1;
 $('#stages').innerHTML=stepsList.length>1?stepsList.map(([t],i)=>`<div class="stage ${i<=stage?'current':''}" ${i===stage?'aria-current="step"':''}><span>${i<stage?icon('check',17):i+1}</span>${t}</div>`).join(''):photo(['apply','contact','grievance'].includes(key)?3:0,'landscape');
 $('#formContainer').innerHTML=`<div class="between formtitle"><h2>${step[0]}</h2><button class="under" id="fill" type="button">Fill sample data</button></div>${notice()}
 ${key==='join'&&last?`<p>Simulate verification for ••••••${esc(values[phone[0]]?.slice(-4))}. Use code <b>246810</b>. No SMS will be sent.</p>`:''}
 ${key==='onboarding'&&last?'<p>Mark sample document readiness only. No files, KYC numbers or bank details are collected.</p>':''}
 <form id="previewForm" autocomplete="off"><div class="formgrid">${step.slice(1).map((f,i)=>makeField(f,i,values)).join('')}</div><div id="formSummary"></div>
 ${last?`<label class="check consent"><input type="checkbox" name="consent" required><span>${spec[4]}</span></label>`:''}
 <div role="alert" id="formerror"></div><div class="actions">${stage?'<button type="button" class="btn outline" id="prev">Back</button>':''}<button class="btn" type="submit">${last?'Submit preview':'Continue'}</button></div></form>`;
 const form=$('#previewForm'),save=()=>{const fd=new FormData(form);for(const [label] of step.slice(1))values[label]=fd.getAll(label).map(a=>a.trim()).join('|')};
 $('#fill').onclick=()=>{for(const [label,,s]of step.slice(1))values[label]=label===product[0]&&values[label]?values[label]:label===ref[0]&&profile.ref?profile.ref:s;drawForm()};
 if(stage)$('#prev').onclick=()=>{save();working.stage--;drawForm();scrollForm()};
 const summary=()=>{
 const fields=[...form.querySelectorAll('input[type=number]')].map(x=>+x.value||0);
 let line='';
 if(key==='assessment'&&stage===1)line='Total monthly business · '+rupee(fields.reduce((a,b)=>a+b,0));
 if(key==='salary'||key==='workspace')line='Estimated monthly cost · '+rupee(fields[0]*fields[1]);
 $('#formSummary').textContent=line;
 };
 form.oninput=()=>{$('#formerror').textContent='';summary()};summary();
 form.onchange=e=>{if(e.target.name==='Products of interest'&&e.target.checked){let all=$$('.checks input',form);if(e.target===all[0])all.slice(1).forEach(x=>x.checked=false);else all[0].checked=false}};
 form.onsubmit=e=>{
 e.preventDefault();save();
 const invalid=step.slice(1).find(([k,kind])=>!values[k]&&kind!=='optional'&&!k.includes('(optional)'));
 if(invalid){$('#formerror').textContent='Please complete “'+invalid[0]+'”.';return}
 if(key==='assessment'&&last&&+values.Telecallers + +values['Sales executives']>+values['Total staff']){$('#formerror').textContent='Total staff must cover the telecalling and sales teams.';return}
 if(!last){working.stage++;drawForm();scrollForm();return}
 const data={...values};delete data['Demo OTP'];
 const feed=(key==='apply'||data['I am a']==='Customer')?'customer':'b2b';
 const id='CB-'+(feed==='b2b'?'P':'C')+'-'+(1001+entries.length);
 const record={id,key,feed,sheet:spec[2],data,status:'Received',time:new Date().toLocaleString('en-IN',{timeZone:'Asia/Kolkata'})};
 entries.unshift(record);
 if(key==='assessment')Object.assign(profile,{ref:values[ref[0]],firm:values[firm[0]],city:values[city[0]]});
 if(key==='join')Object.assign(profile,{ref:id,firm:values['Firm name (optional)']||'',city:values[city[0]]});
 $('#formContainer').innerHTML=`<div class="success">${icon('check',50)}<h2>Preview submitted</h2><p>Reference <strong>${id}</strong></p><div class="bar"><div><small>Google Sheets preview</small><h3>${feed==='b2b'?'CreditBazar B2B':'CreditBazar Customers'}</h3><p>${spec[2]}</p></div>${icon('sheet',32)}</div><p>This sample row is available until you refresh the page. Nothing was sent to Google or to a lender.</p><div class="actions">${button(spec[5],spec[6])+link('sheets/'+feed+'/'+key,'View sample row','under')}</div></div>`;
 scrollForm();
 };
}
function scrollForm(){$('#formContainer')?.scrollIntoView({block:'start',behavior:'instant'})}

