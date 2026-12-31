'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const rupee=v=>'₹'+Math.round(v).toLocaleString('en-IN');
const icons={
 menu:'M3 6h18M3 12h18M3 18h18',close:'M5 5l14 14M19 5 5 19',down:'M6 9l6 6 6-6',user:'M15.7 7.4a3.7 3.7 0 1 1-7.4 0 3.7 3.7 0 1 1 7.4 0M4.5 21v-1.4a6 5.6 0 0 1 6-5.6h3a6 5.6 0 0 1 6 5.6V21',check:'M4 12l5 5L20 6',
 play:'M9 7.5 16 12l-7 4.5zM22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0',
 map:'M12 21s7.1-7.1 7.1-12A7.1 7.1 0 1 0 4.9 9c0 4.9 7.1 12 7.1 12ZM15 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0M6 17.5C0 18.5 0 22.5 12 22.5s12-4 6-5',
 staff:'M11 7a3.4 3.4 0 1 1-6.8 0A3.4 3.4 0 0 1 11 7M2 19v-2a5 5 0 0 1 5-5h1q2 0 3.3 1M14 4a3 3 0 0 1 0 6M22.6 16.5a5.4 5.4 0 1 1-10.8 0 5.4 5.4 0 0 1 10.8 0M15.4 13.7h3.7m-3.7 1.5h3.7m-3.4-1.5c3.8 0 3.1 3.3.1 3.3l2.8 2.6',
 desk:'M2 14h12m-10 0v7M3.5 3h13v8h-13zM10 11v3m7.5 3v4m-3 0h6m-7.5-4v-3h5l1-5h3l-1.4 8z',
 bank:'M2 8l10-6 10 6v1H2zM4 18v-6m5 0v6m6 0v-6m5 0v6M2 21h20M12 6v.1',
 pay:'M15.3 7a5 5 0 1 1-10 0 5 5 0 0 1 10 0M8.8 4.5h3.3m-3.3 1.6h3.3M9 4.5c3.5 0 3 3.2 0 3.2l2.5 2.1M2 14.5h3.7l2 1.3h5.7c2.6 0 2.6 3 0 3H10m5-.9 4.8-3.5c1.9-1.4 3.6.8 1.4 2.3l-6.1 4.7H7L4 20H2',
 growth:'M3 20V4m0 16h18M6 15l5-5 3 3 7-8m-6 0h6v6',
 shield:'M12 2 3.5 5v6c0 5 3 8.5 8.5 11 5.5-2.5 8.5-6 8.5-11V5L12 2Zm-4 9 3 3 5-5',
 file:'M5 2h9l5 5v15H5zM14 2v6h5M8 12h8m-8 4h6',gift:'M3 11v10h18V11m-19 0V7h20v4H2m10-4v14M12 7C3 8 4 2 7 2c2.7 0 5 5 5 5s2.3-5 5-5c3 0 4 6-5 5Z',
 monitor:'M2 4h20v13H2zM12 17v4m-4 0h8M9 8l-3 2.5 3 2.5m6-5 3 2.5-3 2.5',
 team:'M15 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0M6 21v-2a6 6 0 0 1 12 0v2M6 6a3 3 0 1 0 0 6m12-6a3 3 0 1 1 0 6M1 20v-1a5 5 0 0 1 4-5m18 6v-1a5 5 0 0 0-4-5',
 chart:'M4 21h3V11H4zM11 21h3V4h-3zM18 21h3V8h-3z',sheet:'M3 3h18v18H3zM3 9h18M3 15h18M9 9v12m6-12v12',
 clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
 calc:'M5 2h14v20H5zM8 6h8M9 11h.1m5.9 0h.1M9 15h.1m5.9 0h.1M9 19h.1m5.9 0h.1',phone:'M6 2h12v20H6zM11 19h2',
 help:'M22 12A10 10 0 1 1 2 12a10 10 0 0 1 20 0M9 9a3 3 0 1 1 4 2.8c-.8.3-1 .8-1 2.2m0 3v.1',
 wallet:'M20 8V5H3v15h17v-4M3 5l14-3v3m-2 5h7v5h-7a2.5 2.5 0 0 1 0-5Zm.5 2.5h.1',
 plus:'M4 12h16m-8-8v16',pause:'M9 5v14m6-14v14'
};
function icon(name,n=22){return `<svg width="${n}" height="${n}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="${n>=30?1.32:1.75}" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[name]}"/></svg>`}
const products=[
 ['personal','Personal Loan',0,'Personal','Plan for a wedding, travel or an unexpected expense.','Salaried and self-employed applicants','Monthly take-home income, existing EMIs and requested tenure','Recent salary slips or income records, bank statements and identity proof','How much can you comfortably repay each month?'],
 ['home','Home Loan',1,'Property','Plan the purchase or construction of a home.','Home buyers and owners building a home','Property location, purchase cost, own contribution and joint income','Agreement or allotment letter, property papers and income records','Is the property ready to move into or under construction?'],
 ['business','Business Loan',2,'Business','Buy equipment, add a location or fund a new order.','Business owners and MSMEs','Time in business, annual turnover, current debt and funding purpose','Business proof, banking history, tax returns and financial statements','How will this funding change your monthly cash flow?'],
 ['lap','Loan Against Property',3,'Property','Explore borrowing against a residential or commercial property.','Property owners and business promoters','Ownership, property use, approximate value and current loans','Title documents, property records, bank statements and income proof','Is there an existing loan on this property?'],
 ['transfer','Balance Transfer',4,'Personal','Compare the cost of moving an existing loan to a different lender.','Borrowers with a running loan','Outstanding amount, remaining months, current rate and transfer costs','Loan statement, repayment schedule, closure estimate and income proof','What is the total cost after fees over the same remaining term?'],
 ['od','Overdraft & Cash Credit',6,'Business','Discuss a revolving credit facility for day-to-day operations.','Traders, manufacturers and service businesses','Monthly cash cycle, peak inventory, receivables and existing limits','Sales records, stock statements, bank history and financials','During which months do you need the most working capital?'],
 ['vehicle','Vehicle Loan',7,'Personal','Explore financing for a new or used vehicle.','Individual and commercial vehicle buyers','Vehicle age, on-road price, down payment and desired term','Dealer quotation or valuation, income proof and bank records','How much of the purchase price can you pay upfront?'],
 ['education','Education Loan',8,'Personal','Prepare a funding plan for studies in India or overseas.','Students and co-applicants','Institution, admission status, fee schedule and family contribution','Admission letter, fee details, academic and co-applicant records','Which tuition and living expenses need to be covered?'],
 ['msme','MSME Finance',9,'Business','Plan stock purchases or expansion for a small enterprise.','Micro, small and medium enterprises','Business activity, demand cycle, turnover and projected cash flow','Business registration, financial statements and tax records where available','Is this a one-time investment or a recurring funding need?'],
 ['project','Project Funding',10,'Business','Structure a discussion around a capital-intensive project.','Established businesses and project sponsors','Project cost, sponsor contribution, permits and construction milestones','Project report, approvals, projections and audited financials','At what stages will you need funds released?'],
 ['equipment','Machinery Loan',11,'Business','Explore funding for machinery or production upgrades.','Manufacturing and service enterprises','Equipment price, expected output, useful life and own contribution','Vendor quotation, business financials and bank history','How much additional output will this machine generate?'],
 ['topup','Loan Top-up',12,'Property','Discuss an additional funding need on an existing home loan.','Existing home loan borrowers','Current outstanding, property value and proposed use','Current loan statement, property details and income records','How would the extra repayment fit into your monthly budget?'],
 ['commercial','Commercial Property Loan',13,'Property','Plan a purchase for an office, shop or commercial unit.','Professionals and business owners','Location, premises cost, use of property and funding plan','Property papers, seller documents and business financials','Will the business occupy the unit or rent it out?']
].map(([id,name,art,cat,summary,who,consider,docs,ask])=>({id,name,art,cat,summary,who,consider,docs,ask}));
const benefits=[
 ['staff','Staff salary support','Tell us how many people you plan to hire and what each role will cost. We’ll review the support available for your team.','salary','Request salary support'],
 ['desk','Fixed workstation cost','Share your location and seat count to discuss a fixed cost per workstation for your team.','workspace','Request workstations'],
 ['pay','Partner payouts','Review how each product pays, which cases qualify at sanction and when you can expect payment.','portal/payouts','Preview payouts'],
 ['monitor','IT & infrastructure','Ask for help with your office setup, digital tools and case tracking.','support','Request IT support'],
 ['gift','Onboarding rewards','Check which joining milestones qualify for rewards under your partnership plan.','contact','Ask about rewards'],
 ['team','Corporate partner network','Discuss which banks, NBFCs and other lenders serve your products and locations.','products','Explore products']
];
const steps=[
 ['user','Introduce your business','Tell us your city, business profile and the banking products you want to offer.','join','Start an enquiry'],
 ['chart','Plan your growth','Share monthly volumes and team size. Select the salary and workstation support you need.','assessment','Assess your business'],
 ['shield','Complete onboarding','Review your commercial terms and the document checklist. Approved partners receive a partner ID.','onboarding','View onboarding'],
 ['file','Submit and track cases','Use your partner account to refer customers with their consent, review case progress and track payouts.','portal','View partner dashboard']
];
const faqItems=[
 ['Who can become a CreditBazar partner?','Direct selling agents (DSAs), loan consultants, channel partners, telecalling agencies and financial firms can enquire. New distributors can also request a discussion.'],
 ['Can I apply for staff and workstation support together?','Yes. Select both in the business assessment. The partnership team reviews your city, team size, expected volume and commercial terms before confirming support.'],
 ['How are partner payouts calculated?','Payouts depend on the product, lender and agreed milestone. The partner dashboard shows a separate ledger for pending, eligible and paid cases.'],
 ['Can I track a customer’s loan application?','Use the Cases section in the partner dashboard to review a reference number, status and next step. Refer a customer only with their permission.'],
 ['Can I enquire about a loan for myself?','Yes. Choose your product and select “Enquire as a customer”. Customer enquiries follow a separate process from partner applications.']
];
const photoLabel=['Financial consultants reviewing a case together','Residential apartments at sunset','A business owner working in his shop','A couple planning their finances'];
function photo(i,cls=''){return `<div role="img" aria-label="${photoLabel[i]}" class="photo ${cls}" style="--x:${i%2*100}%;--y:${Math.floor(i/2)*100}%"></div>`}
function art(i){const extra=i>=9;i%=9;return `<div aria-hidden="true" class="object ${extra?'more':''}" style="background-position:${i%3*50}% ${Math.floor(i/3)*50}%"></div>`}
function link(id,label,cls=''){return `<a class="${cls}" href="#${id}">${label}</a>`}
function button(id,label,cls=''){return link(id,label,'btn '+cls)}
function eyebrow(label){return `<div class="kicker">${label}</div>`}
function faq(items=faqItems,title='Partner questions'){return `<section class="wrap section faq reveal"><div>${eyebrow('Frequently asked questions')}<h2>${title}</h2>${link('contact','Contact our team','under')}</div><div>${items.map(([q,a])=>`<details><summary>${q}${icon('plus',20)}</summary><p>${a}</p></details>`).join('')}</div></section>`}
function ticks(list){return `<ul class="ticks">${list.map(i=>`<li>${icon('check',19)}<span>${i}</span></li>`).join('')}</ul>`}
function notice(msg='Use sample details only. This preview keeps entries in this tab until you refresh.'){return `<div class="notice">${icon('shield',20)}<span><b>Preview only.</b> ${msg}</span></div>`}
function title(k,h,p=''){return `${eyebrow(k)}<h1>${h}</h1>${p?`<p class="lead">${p}</p>`:''}`}
function cleanID(str){return String(str||'').replace(/[^a-z0-9/-]/gi,'').slice(0,100)}

