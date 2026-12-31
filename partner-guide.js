'use strict';
// Figures provided as examples for the private layout review, separate from current coverage.
const sampleNetwork = [
  ['bank','275+','Lending partners'],
  ['map','4,000+','Cities covered'],
  ['pay','₹1.4 lakh Cr+','Loans disbursed']
];
const careers = [
  ['file','Loan agents','Help customers compare lenders and prepare a complete application.'],
  ['bank','Ex-bankers','Put your knowledge of lender policies and documentation to work.'],
  ['chart','Financial analysts','Help applicants understand their income, commitments and repayment options.'],
  ['growth','Mutual fund agents','Support clients who ask about borrowing for a personal or business need.'],
  ['calc','Chartered accountants','Help business owners organise their financial records for a lender.'],
  ['builder','Builders','Connect prospective buyers with home finance options for their purchase.']
];
const duties = [
 ['user','Find prospective customers','Ask what the borrower wants to fund, how much they need and when.'],
 ['team','Guide borrowers','Explain the available options, costs, repayment terms and application process.'],
 ['file','Check the documents','Review the lender’s checklist with the applicant and flag missing paperwork.'],
 ['check','Follow the case through','With the borrower’s consent, connect them with the lender and follow up through the decision and disbursement.']
];
const lessons = [
 ['Loan products','Loan types, interest rates, eligibility and repayment schedules.'],
 ['Communication skills','How to ask useful questions and explain differences between offers.'],
 ['Customer rapport','How to build trust and understand a borrower’s priorities.'],
 ['Customer service','How to keep customers updated and handle queries after submission.'],
 ['Lending guidelines','An introduction to RBI guidance and individual lender policies.']
];
const onboardingJourney = [
 ['file','Apply','Register your contact details and prepare the required documents.'],
 ['phone','Receive a call','The CreditBazar team reviews your enquiry and arranges a discussion.'],
 ['team','Meet your manager','Discuss lead sourcing, product options, case handling and payouts.'],
 ['shield','Sign the agreement','Review the terms and sign the DSA agreement to complete onboarding after approval.']
];
const guideAnswers = [
 ['Who can become a CreditBazar partner?','Loan professionals, consultants, business owners and new distributors can apply. The team reviews each profile before onboarding.'],
 ['Which documents do I need?','Keep an active mobile number and PAN ready. Individuals may need Aadhaar, while firms may need a GST certificate. The team confirms the applicable checklist.'],
 ['What are the eligibility criteria?','The programme is intended for resident Indian citizens. Age and professional details are checked during onboarding. No specific degree is required to enquire.'],
 ['How does online DSA registration work?','The process starts with your name, mobile number and email. A call and a meeting follow. Approved applicants then sign a partner agreement.'],
 ['What support does CreditBazar offer?','Eligible partners can request staff salary support, fixed workstation costs, IT assistance and onboarding rewards. Availability depends on the agreed plan.'],
 ['How do partners earn?','The product, lender and agreed milestone determine the payout. The agreement specifies which cases qualify at sanction and which require disbursement.']
];
Object.assign(icons,{
 mail:'M3 4.5h18A1 1 0 0 1 22 5.5v13a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-13a1 1 0 0 1 1-1ZM2 6l10 7L22 6',
 builder:'M2 14h20M4 14v-2a8 8 0 0 1 6-7.75M20 14v-2a8 8 0 0 0-6-7.75M10 9V3h4v6M3 14v3h18v-3M6 17v3h12v-3',
 idcard:'M2 4h20v16H2zM7.5 12a2.2 2.2 0 1 1 .01 0M4.5 16a3.1 2.8 0 0 1 6.2 0M14 9h5m-5 4h5m-5 3h3'
});

function registrationPanel(){
 const inputs=[['user','Full Name','text','Your full name'],['phone','Mobile Number','tel','10-digit mobile number'],['mail','Email','email','Your email address']];
 return `<section class="registration-band solo" id="registration">
  <div class="wrap guide-entrance reveal">
   <div class="enrol">
    <div class="enrol-story">
      <div class="enrol-intro">
        ${eyebrow('Online DSA registration')}
        <h1>Start your loan business <em>with CreditBazar.</em></h1>
        <p>Join our network of loan partners. Guide borrowers from their first enquiry to disbursement and earn payouts on eligible cases.</p>
      </div>
      <img class="cityscape" alt="A gold model of the Mumbai skyline and Sea Link" src="assets/mumbai.webp" width="1672" height="941">
    </div>
    <div class="enrol-card">
     <h3>Become a Partner</h3>
     <form id="partnerRegistration" aria-label="DSA partner registration" autocomplete="off" aria-describedby="partnerNote">
       <fieldset>
        ${inputs.map(([ic,label,type,hint])=>`<label class="enrol-input"><span>${label} <b>*</b></span>
         <span class="inset-field">${icon(ic,20)}<input type="${type}" placeholder="${hint}" required
          ${type==='tel'?'inputmode="numeric" maxlength="10" pattern="[6-9][0-9]{9}" title="Enter a 10-digit Indian mobile number."':type==='text'?'minlength="2" maxlength="80"':'maxlength="254"'}></span></label>`).join('')}
        <div class="agreement"><input type="checkbox" id="partnerConsent" required aria-labelledby="consentText"><span id="consentText"><label for="partnerConsent">I agree to the </label><button type="button" data-notice="terms">Terms &amp; Conditions</button> and <button type="button" data-notice="privacy">Privacy Policy</button>.</span></div>
        <button type="submit" class="btn">Sign Up / Sign In</button>
       </fieldset>
     </form>
     <small id="partnerNote">${icon('shield',17)} Preview only. Use sample details. Nothing is sent or saved.</small>
     <div class="partner-status" role="status" aria-live="polite"></div>
    </div>
   </div>
   <div class="network-sample" aria-label="Illustrative figures for design review only">
     <div class="example-note"><strong>Sample figures</strong><small>For design review only</small></div>
     ${sampleNetwork.map(([ic,n,label])=>`<div class="number-set">${icon(ic,31)}<span><strong>${n}</strong><small>${label}</small></span></div>`).join('')}
   </div>
  </div>
 </section>`;
}
function guideRows(items){
 return items.map(([ic,h,p])=>`<div class="duty">${icon(ic,26)}<div><h3>${h}</h3><p>${p}</p></div></div>`).join('')
}
function dsaRole(){
 return `<section class="wrap guide-space role-section reveal">
  <div class="role-copy">${eyebrow('The partner’s role')}<h2>Who is a DSA?</h2>
   <p class="lead">A Direct Selling Agent (DSA) connects people who need finance with banks and non-banking financial companies (NBFCs).</p>
   <p>A customer might be buying a home, financing new machinery or paying for an education. You help them find a suitable product and understand the next step. The lender decides whether to approve the loan.</p>
   <div class="role-offer"><strong>Products to explore</strong><p>Home, personal, business and property loans, vehicle and education finance, machinery, solar and gold loans. Fixed deposits and insurance depend on partner availability.</p></div>
  </div><div class="duty-list">${guideRows(duties)}</div>
 </section>`
}
function partnerCareers(){
 return `<section class="warm"><div class="wrap guide-space reveal">
  <div class="careers-head">${eyebrow('Partner profiles')}<h2>Who can partner with <em>CreditBazar?</em></h2>
  <p>People from many professions can help clients find finance. Here’s how your experience can help.</p></div>
  <div class="profile-options" role="group" aria-label="Choose a profession">${careers.map(([ic,t],i)=>`<button type="button" aria-controls="profileInsight" aria-pressed="${i===0}" data-career="${i}">${icon(ic,28)}${t}</button>`).join('')}</div>
  <div id="profileInsight" aria-live="polite"><h3>${careers[0][1]}</h3><p>${careers[0][2]}</p></div>
 </div></section>`
}
function trainingSection(){
 return `<section class="wrap guide-space training-block reveal">
   <div class="training-text">${eyebrow('Partner training')}<h2>What will you learn?</h2>
    <ul class="lessons">${lessons.map(([t,d])=>`<li>${icon('check',20)}<span><strong>${t}</strong> · ${d}</span></li>`).join('')}</ul>
   </div>
   ${photo(0,'landscape training-photo')}
 </section>`
}
function registrationDetails(){
 const docs=[
  ['phone','Mobile number','For contact and verification'],
  ['idcard','PAN card','For the applicant or entity'],
  ['shield','Aadhaar card','For individuals, where required'],
  ['file','GST certificate','For applicable registered firms']
 ];
 return `<section class="wrap checklist-block reveal">
  <div class="doc-list">
   ${eyebrow('Registration checklist')}<h2>Documents to keep ready</h2>
   <div class="doc-rows">${docs.map(([ic,t,d])=>`<div>${icon(ic,25)}<span><b>${t}</b><small>${d}</small></span></div>`).join('')}</div>
   <small>Do not share identity numbers or documents in this preview.</small>
  </div>
  <div class="qualifications">
   ${eyebrow('Eligibility')}<h2>Who can apply?</h2>
   <dl>${[['Age','Age eligibility is checked during onboarding.'],['Nationality','Applicants should be resident Indian citizens.'],['Education','No specific degree is needed to enquire.'],['Profession','Both working professionals and business owners can apply.']].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
  </div>
 </section>`
}
function journeySection(){
 return `<section class="wrap guide-space journey-guide reveal">
  ${eyebrow('Registration process')}<h2>How to become a DSA partner</h2>
  <ol class="pathway">${onboardingJourney.map(([ic,t,d])=>`<li><span class="milestone">${icon(ic,27)}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>
  <button id="partnerApply" class="btn" type="button">Apply Now</button>
 </section>`
}
function partnerPerks(){
 const extras=[
   ['staff','Staff salary support','Discuss hiring plans and salary support for eligible team members.'],
   ['desk','Fixed workstation cost','Plan your office budget around an agreed cost per seat.'],
   ['monitor','IT and infrastructure','Get help with office setup, case tracking and digital tools.'],
   ['gift','Partner recognition','Review joining rewards and recognition for reaching business milestones.'],
   ['growth','Room to grow','Explore new loan categories and ask about plans with no upfront investment.'],
   ['pay','Faster payouts','Check which products qualify for instant payouts and which follow a scheduled cycle.']
 ];
 return `<section class="warm"><div class="wrap guide-space benefits-guide reveal">
   <div class="benefits-heading">${eyebrow('Benefits and support')}<h2>Why partner with CreditBazar?</h2>
    <p>Start with a simple registration process. As you take on more cases, choose the staffing and office support your business needs.</p>
    <div class="office-image" aria-hidden="true">${art(16)}</div>
   </div>
   <div><div class="benefit-matrix">${guideRows(extras)}</div>
   <small>Benefits, rewards and payment schedules depend on eligibility and your partner agreement.</small></div>
 </div></section>
 <section class="wrap guide-space earnings-guide reveal">
  <div>${eyebrow('Features and earnings')}<h2>How do partners earn?</h2>
  <p>Each case follows a product-specific payout plan. Your agreement sets the commission, payment date and whether a case qualifies at sanction or disbursement.</p>
  <p>For a payout based on disbursed value, the agreed rate applies to the amount the lender actually releases.</p>
  </div>
  <div class="case-guide"><h3>From referral to payout</h3>
  <ol>${['Identify customers who need finance.','Verify the enquiry and record their consent.','Help compare lenders and choose a suitable offer.','Follow up on documents and track disbursement.'].map(t=>`<li>${icon('check',19)}${t}</li>`).join('')}</ol>
  </div>
 </section>`
}
function guideFAQ(){
 return `<section class="wrap guide-space partner-faq reveal">
  ${eyebrow('Frequently asked questions')}<h2>Partner questions</h2>
  ${guideAnswers.map(([q,a],i)=>`<details name="partnerFAQ" ${i===0?'open':''}><summary>${q}${icon('plus',20)}</summary><p>${a}</p></details>`).join('')}
 </section>`;
}
function partnerGuide(){
 return registrationPanel()+dsaRole()+partnerCareers()+trainingSection()+registrationDetails()+journeySection()+partnerPerks();
}

function focusPartnerForm(){
 const form=$('#partnerRegistration');
 $('.enrol-card').scrollIntoView({block:'center',behavior:reduce.matches?'instant':'smooth'});
 $('input',form).focus({preventScroll:true});
}
function setupPartnerPreview(){
 const form=$('#partnerRegistration');
 const status=$('.partner-status');
 const nameField=$('input[type="text"]',form);
 const email=$('input[type="email"]',form);
 $('#partnerApply').addEventListener('click',focusPartnerForm);
 const check=()=>{
  nameField.setCustomValidity(nameField.value && !/\p{L}.*\p{L}/u.test(nameField.value.trim())?'Enter your full name.':'');
  email.setCustomValidity(email.value && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value)?'Enter a valid email address.':'');
 };
 form.addEventListener('input',()=>{status.textContent='';check()});
 form.addEventListener('submit',e=>{
  e.preventDefault();
  check();
  if(!form.reportValidity())return;
  status.textContent='Preview complete. The details passed validation. No account was created and no sign-in request was sent.';
 });
 for(const b of $$('[data-notice]',form)){
  b.addEventListener('click',()=>{
   const privacy=b.dataset.notice==='privacy';
   const copy=privacy?'Use sample details only. This preview does not send your entries to CreditBazar, Google Sheets or any lender. Reloading the page clears the form.':'This preview lets you try the registration process. It does not create an account or enter you into a partnership. Actual terms, eligibility and payouts depend on the signed partner agreement.';
   openModal(`<article class="modalinner partner-notice">${eyebrow('CreditBazar preview')}<h2 id="modalTitle">${privacy?'Privacy Policy':'Terms &amp; Conditions'}</h2><p>${copy}</p></article>`);
  });
 }
 const profiles=$$('[data-career]');
 for(const b of profiles){
  b.addEventListener('click',()=>{
   profiles.forEach(choice=>choice.setAttribute('aria-pressed',String(choice===b)));
   const [,title,description]=careers[Number(b.dataset.career)];
   $('#profileInsight h3').textContent=title;
   $('#profileInsight p').textContent=description;
  });
 }
}
