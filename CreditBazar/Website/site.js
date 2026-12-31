'use strict';
const logo=`<a class="brand" href="#home" aria-label="CreditBazar home"><img src="assets/logo.webp" alt="CreditBazar"></a>`;
const pages=[
 ['Home','home'],
 ['Become a Partner',[['partners','Partner programme'],['benefits','Partner benefits'],['join','Become a Partner'],['assessment','Business assessment'],['onboarding','Partner onboarding'],['salary','Staff salary support'],['workspace','Workstation support'],['support','Partner help desk']]],
 ['Products',[['products','All banking products'],...products.slice(0,7).map(p=>['product/'+p.id,p.name]),['apply','Customer enquiry']]],
 ['Calculators',[['calculator/emi','EMI calculator'],['calculator/eligibility','Loan eligibility'],['calculator/foir','FOIR calculator'],['calculator/transfer','Balance transfer'],['compare','Compare offers']]],
 ['Credit Score','score'],
 ['About Us',[['about','About CreditBazar'],['guides','Knowledge centre'],['contact','Contact us'],['grievance','Grievance support']]]
];
const navLinks=arr=>arr.map(([id,label])=>link(id,label)).join('');
function header(path){
 if (navigationPaused) {
  const joining=path==='join';
  const top=pages.map(([label,items])=>{
    if(joining&&items==='home')return link('home',label,'top home-return');
    if(label==='Become a Partner')return link('join',label,'top'+(joining?' active':''));
    const active=label==='Home'&&!joining;
    return `<button type="button" disabled class="top ${active?'active':''}">${label}${Array.isArray(items)?icon('down',15):''}</button>`;
  }).join('');
  $('#header').innerHTML=`<div class="wrap navrow${joining?' partner-header':''}">${logo}
   <nav id="nav" aria-label="Main navigation">${top}</nav>
   <div class="row navbuttons"><button type="button" class="btn navlogin" disabled>${icon('user',19)}Partner Login</button>
   <button id="mobile" type="button" disabled aria-label="Menu unavailable">${icon('menu',26)}</button></div></div>`;
  return;
 }
 const current=(v)=>Array.isArray(v)?v.some(([id])=>id===path||id.startsWith('product/')&&path.startsWith('product/')):v===path;
 $('#header').innerHTML=`<div class="wrap navrow">${logo}<nav id="nav" aria-label="Main navigation">${pages.map(([label,items])=>Array.isArray(items)?`<div class="drop"><button class="top ${current(items)?'active':''}" aria-expanded="false" data-menu>${label}${icon('down',15)}</button><div class="dropmenu">${navLinks(items)}</div></div>`:link(items,label,'top '+(current(items)?'active':''))).join('')}<div class="mobileLinks">${link('customer','Customer dashboard')+link('admin','Admin preview')+button('join','Become a Partner')}</div></nav><div class="row navbuttons">${button('login',icon('user',19)+'Partner Login','navlogin')}<button id="mobile" aria-expanded="false" aria-controls="nav" aria-label="Open menu">${icon('menu',26)}</button></div></div>`;
}
function footer(){
 $('footer').innerHTML=`<div class="wrap"><div class="footgrid"><div>${logo}<p>Banking and financial products for DSAs, loan consultants and financial firms across India.</p><span>creditbazar.co.in</span></div>
 ${[['Partnerships',[['partners','Partner programme'],['benefits','Benefits'],['join','Become a Partner'],['login','Partner login'],['support','Partner support']]],['Customer services',[['products','Banking products'],['apply','Loan enquiry'],['score','Credit score'],['calculator/emi','Calculators'],['customer','Customer dashboard']]],['CreditBazar',[['about','About us'],['guides','Knowledge centre'],['contact','Contact us'],['admin','Admin preview'],['sheets','Google Sheets preview']]]].map(([h,a])=>`<div><h4>${h}</h4>${navLinks(a)}</div>`).join('')}</div><div class="bottom"><span>© CreditBazar · Private design preview</span><div class="row">${navLinks([['privacy','Privacy'],['terms','Terms & conditions'],['grievance','Grievances']])}</div></div><small>Illustrative preview. Partner benefits are subject to the agreed terms. Lenders decide approvals, rates and disbursements.</small></div>`;
}
const ribbon=`<svg class="ribbon" aria-hidden="true" viewBox="0 0 1500 150" preserveAspectRatio="none"><defs><linearGradient id="thread"><stop stop-color="#f0c38a" stop-opacity=".4"/><stop offset=".38" stop-color="#f7d69e" stop-opacity=".2"/><stop offset=".67" stop-color="#fce2b0"/><stop offset="1" stop-color="#efbe6c"/></linearGradient></defs>${Array.from({length:9},(_,i)=>`<path d="M-20 ${54+i*8} C 250 ${180+i*2} 450 ${95+i*8} 760 ${129+i*6} S 1250 ${182+i*2} 1520 ${6+i*6}" fill="none" stroke="url(#thread)" stroke-width="${i===0?1.7:.85}" opacity="${i===0?.92:.4}"/>`).join('')}</svg>`;
function band(){return `<section class="band"><div class="wrap strip">${[['map','40+ Cities','Across India','about'],['staff','Staff Salary','Support for partners','salary'],['desk','Fixed Cost','Per workstation','workspace'],['pay','Partner Payouts','On eligible sanctions','benefits']].map(([ic,t,s,p])=>link(p,`<span class="ink">${icon(ic,42)}</span><span><b>${t}</b><small>${s}</small></span>`,'perks')).join('')}</div></section>`}
function hero(){return `<section class="hero"><div class="hero-img" role="img" aria-label="Two CreditBazar business partners in a sunlit office"></div><div class="veil"></div><div class="wrap hero-text">
${eyebrow('DSA & Channel Partner Programme')}
<h1>Grow your loan<br><em>business with us.</em></h1>
<p>Partner with CreditBazar to offer more banking products, support your team and track every case in one place.</p>
<div class="actions">${button('join','Become a Partner','gold')}<button class="btn glass" data-how="0">${icon('play',23)} How it works</button></div>
</div>${ribbon}</section>${band()}`}

const cta=()=>`<section class="wrap callout reveal"><div>${eyebrow('Join CreditBazar')}<h2>Let’s grow your business.</h2></div>${button('join','Become a Partner','gold')}</section>`;
function cards(ps){return ps.map(p=>link('product/'+p.id,`${art(p.art)}<h3>${p.name}</h3><span class="cardlink">Explore details</span>`,'pcard')).join('')}
function catalogue(full=false){
return `<section class="wrap ${full?'catpage':'section reveal'}">
<div class="between">${full?title('Product directory','Banking products','Find a product for your customer or start an enquiry for yourself.'):`<div>${eyebrow('Product portfolio')}<h2>Banking products</h2></div>${link('products','View all products','under')}`}</div>
${full?`<div class="between tabs" id="productFilter"><div class="row">${['All','Personal','Business','Property'].map((x,i)=>`<button class="chip" aria-pressed="${i===0}" data-filter="${x}">${x}</button>`).join('')}</div><input id="searchProducts" type="search" aria-label="Search products" placeholder="Search products"></div>`:''}
<div class="productGrid" id="productGrid">${cards(full?products:products.slice(0,5))}</div>
${full?`<div class="bar"><div><h3>Looking for another banking product?</h3><p>Tell us the details of your requirement.</p></div>${button('contact','Talk to our team','outline')}</div>`:''}</section>`}
function productPage(p){
 const hasCalc=p.id!=='od';
 return `<section class="subhero"><div class="wrap pair"><div>${title(link('products','Banking products')+' / '+p.cat,p.name,p.summary)}<div class="actions">${button('new-case/'+p.id,'Submit a case')+button('apply/'+p.id,'Enquire as a customer','outline')}</div></div>${art(p.art)}</div></section>
<section class="wrap section split"><article><h2>Preparing a case</h2>${[['Who it’s for',p.who],['Details to discuss',p.consider],['Indicative documents',p.docs],['Fees and charges','Ask the lender for a written breakdown of charges and applicable taxes. Check the total cost before proceeding']].map(([k,v])=>`<div class="entry"><h3>${k}</h3><p>${v}.</p></div>`).join('')}<small>Actual documents and eligibility depend on the lender and applicant profile.</small></article>
<aside class="paper wash">${photo(p.cat==='Property'?1:p.cat==='Business'?2:3,'landscape')}${eyebrow('Partner discussion guide')}<h3>${p.ask}</h3><p>Use this question to start a customer conversation. Never upload customer documents in this preview.</p>${hasCalc?button('calculator/'+(p.id==='transfer'?'transfer':'emi')+'/'+p.id,p.id==='transfer'?'Check transfer savings':'Estimate monthly EMI') :button('contact','Discuss this product')}</aside></section>
${faq([['How do I start a '+p.name.toLowerCase()+' enquiry?','For a customer referral, select “Submit a case” and confirm customer permission. For your own requirement, choose “Enquire as a customer”.'],['Does an enquiry guarantee approval?','No. The lender decides whether to offer credit after reviewing the full application.'],['Where will updates appear?','Partners can check the Cases tab. Direct customers can use the customer dashboard.']],'Product questions')}`;
}
function programme(){return `<section class="wrap section duo reveal">${photo(0)}<div>${eyebrow('Why CreditBazar')}<h2>What does your <em>team need?</em></h2><p class="lead">Whether you work independently or run a sales floor, choose the support you need for your next stage of growth.</p>
<div class="minirows">${benefits.slice(0,3).map(([ic,t,d])=>`<details><summary>${icon(ic,27)}<span>${t}</span>${icon('plus',18)}</summary><p>${d}</p></details>`).join('')}</div>${link('benefits','See all partner benefits','under')}<small class="terms">Terms & conditions apply.</small></div></section>`}
function network(){return `<section class="warm"><div class="wrap section duo reverse reveal"><div>${eyebrow('Partner resources')}<h2>What would the EMI be?</h2><p class="lead">Walk a customer through monthly repayments, compare two offers or estimate the cost of switching lenders.</p><div class="actions">${button('calculator/emi','Try the calculators')+link('score','Explore credit score','under')}</div></div>${photo(3,'landscape')}</div></section>`}
function home(){
 return hero()+catalogue()+programme()+network()+faq()+cta();
}
function intro(k,h,p,ph,id,label){return `<section class="warm"><div class="wrap pageintro duo"><div>${title(k,h,p)}<div class="actions">${button(id,label)}<button class="under" data-how="0">How it works</button></div></div>${photo(ph,'landscape')}</div></section>`}
function tiles(rows){return `<div class="tiles">${rows.map(([ic,t,p,id,c])=>`<article class="tile reveal">${icon(ic,34)}<h3>${t}</h3><p>${p}</p>${link(id,c,'under')}</article>`).join('')}</div>`}
function partnership(page){
 if(page==='benefits')return `<div class="wrap section">${title('Partner programme','Partner benefits','Explore the support available to your team. Benefits and payouts depend on eligibility and your signed commercial terms.')+tiles(benefits)}</div>${cta()}`;
 if(page==='about')return intro('About CreditBazar','A network built for loan partners.','We bring DSAs, financial firms and loan consultants together with banks, NBFCs and other lenders across 40+ Indian cities.',2,'contact','Get in touch')+band()+programme()+cta();
 return intro('B2B partnerships','Build your lending business.','For independent DSAs, channel partners, financial firms and telecalling teams. Start with your product mix and the cities you serve.',0,'join','Become a Partner')+`<div class="wrap section">${eyebrow('Getting started')}<h2>Your partnership journey</h2><div class="process">${steps.map(([ic,t,p,id,c])=>`<article class="reveal">${icon(ic,32)}<h3>${t}</h3><p>${p}</p>${link(id,c,'under')}</article>`).join('')}</div></div>`+band()+programme()+faq()+cta()
}
const modal=$('#modal');
function openModal(html,cls=''){
 modal.className=cls;
 modal.innerHTML=`<button class="close" aria-label="Close dialog" data-close>${icon('close')}</button>`+html;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
}
let animationTimer=0;
function how(i=0,autoplay=false){
 clearTimeout(animationTimer);
 const [ic,t,p,id,c]=steps[i];
 openModal(`<div class="movie"><div class="scene">${icon(ic,82)}</div><div class="frames">${steps.map((x,j)=>`<button aria-label="Show ${x[1]}" data-how="${j}" class="${i===j?'selected':''}"></button>`).join('')}</div></div>
 <div class="modalinner">${eyebrow('How it works · '+(i+1)+' of 4')}<h2 id="modalTitle">${t}</h2><p>${p}</p><div class="between"><div class="row">${i<3?`<button class="btn" data-how="${i+1}">Next step</button>`:button('join','Become a Partner')}${i<3?`<button class="chip" data-toggle="${i}" data-auto="${autoplay}">${autoplay?'Pause':'Play'}</button>`:''}</div>${link(id,c,'under')}</div></div>`,'moviebox');
 if(autoplay&&i<3)animationTimer=setTimeout(()=>how(i+1,true),5350);
}
modal.addEventListener('close',()=>clearTimeout(animationTimer));
const guides=[
 ['Preparing a loan case','A short checklist for the first conversation.',0,['Start with the purpose of the loan, preferred monthly payment and timing. Ask the customer before sharing their details.','Identify the right product and check the lender’s current requirements. Use the approved document channel only.','Record the reference number and agree on the next follow-up. Keep the customer informed as the case progresses.'],'new-case','Submit a case'],
 ['Comparing home loan offers','Read beyond the monthly instalment.',1,['Use the same amount and tenure for both quotes. Record the rate type and the upfront charges in writing.','Compare the total of payments and fees. For a floating rate, ask how a rate change would affect the instalment or tenure.','The calculator uses constant rates. Ask for a final repayment schedule before deciding.'],'compare','Compare two offers'],
 ['Planning a sales team','Budget for new staff and office seats.',2,['List each role you plan to hire, salary per person and intended start month. Separate new hires from existing staff.','Estimate seats by shift and location. Include any technology or infrastructure you already have.','Submit your assessment to discuss eligibility and review any support offered in writing.'],'assessment','Start an assessment']
];
function knowledge(index){
 const g=guides[index];
 if(g)return `<div class="wrap section duo"><article>${title(link('guides','Knowledge centre'),g[0])}${g[3].map(a=>`<p>${a}</p>`).join('')}${button(g[4],g[5])}</article>${photo(g[2])}</div>`;
 return `<div class="wrap section">${title('Resources','Knowledge centre')}<div class="tiles">${guides.map(([t,p,i])=>link('guide/'+i,photo(i,'landscape')+`<h3>${t}</h3><p>${p}</p><span class="under">Read guide</span>`,'tile')).join('')}</div></div>`+faq()
}
function policy(type){
 const privacy=type==='privacy';
 return `<article class="wrap section readable">${title('Design preview',privacy?'Privacy notice':'Terms & conditions')}${notice('Please use fictional details. These pages describe the current demo only.')}
 <h3>${privacy?'Information in this preview':'Partnership programme'}</h3><p>${privacy?'Forms hold your test entries in temporary browser memory. Refreshing clears them. The preview sends no form data to Google Sheets, GARUDA CRM, lenders or credit bureaus.':'Support, rewards and payout illustrations are examples. Actual eligibility and payment milestones depend on a signed partner agreement. No contract is created here.'}</p>
 <h3>${privacy?'Customer consent':'Loan enquiries and calculators'}</h3><p>${privacy?'Use customer data only with permission for the stated purpose. Never enter real PAN, Aadhaar, financial records, passwords or OTPs here.':'This demo provides no loan offer, sanction, credit report or payment. Calculator estimates use the assumptions on screen. Confirm all charges and terms with the lender.'}</p>
 <h3>Questions and concerns</h3><p>The contact and grievance forms demonstrate the proposed support process. No messages are sent. Official company and grievance contact details are pending confirmation.</p>${button('grievance','Preview grievance form')}</article>`
}
