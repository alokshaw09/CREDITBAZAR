'use strict';
const cases=[
 ['CB-P-814','Nisha Demo','Personal Loan',800000,'In review','Income proof'],
 ['CB-P-810','Karan Sample','Home Loan',4000000,'Sanctioned','Review sanction terms'],
 ['CB-P-807','Maya Demo','Business Loan',1500000,'Disbursed','Payout review'],
 ['CB-P-804','Ali Sample','Loan Against Property',3000000,'Disbursed','Complete'],
 ['CB-P-800','Gita Demo','Balance Transfer',900000,'Documents pending','Loan statement']
];
const payouts=[['CB-P-810','Home Loan','Sanction','₹18,000','Eligible'],['CB-P-807','Business Loan','Disbursement','₹22,500','Pending'],['CB-P-804','Loan Against Property','Disbursement','₹30,000','Paid']];
function login(){return `<div class="warm"><section class="wrap section duo">${photo(0)}<div>${title('Sign-in preview','Partner login','Choose a sample account. No credentials are required and no accounts will be created.')}<div class="loginopts">${[['portal','Partner dashboard','Submit cases and track payouts','file'],['customer','Customer dashboard','Track a direct enquiry','user'],['admin','Admin dashboard','Review forms and Google Sheets routing','sheet']].map(([k,h,d,i])=>link(k,icon(i,30)+`<span><b>${h}</b><small>${d}</small></span>`,'loginopt')).join('')}</div>${link('join','Register as a partner','under')}</div></section></div>`}
function tbl(cols,rows){return `<div class="tablewrap" tabindex="0"><table><thead><tr>${cols.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`}
function stats(rows){return `<div class="stats">${rows.map(([x,y])=>`<div class="stat"><small>${x}</small><b>${y}</b></div>`).join('')}</div>`}
function sampleEntry(k,idx){
 const d={};formSpecs[k][3].forEach(s=>s.slice(1).forEach(([label,,sample])=>{if(label!=='Demo OTP')d[label]=sample}));
 return {id:'SAMPLE-'+(idx+1),time:'Example',key:k,feed:k==='apply'||k==='grievance'?'customer':'b2b',data:d,sheet:formSpecs[k][2],status:k==='join'?'In review':'Received',sample:true}
}
const examples=Object.keys(formSpecs).map(sampleEntry);
function sheets(feed='b2b',key){
 feed=feed==='customer'?'customer':'b2b';
 const keys=Object.keys(formSpecs).filter(k=>['contact','grievance'].includes(k)||(feed==='b2b'?k!=='apply':k==='apply'));
 if(!keys.includes(key))key=keys[0];
 const rows=entries.filter(e=>e.feed===feed&&e.key===key),ex=sampleEntry(key,keys.indexOf(key));
 ex.feed=feed;if(ex.data['I am a'])ex.data['I am a']=feed==='b2b'?'Partner':'Customer';
 const all=[...rows,ex],labels=Object.keys(ex.data);
 return `<div class="wrap section">${title('Admin preview','Google Sheets','Two separate files keep partner submissions and direct customer enquiries apart. Choose a file and a tab to see the proposed columns.')}
 ${notice('This is a local simulation. No Google account is connected. The last row in each tab is an example.')}
 <div class="row tabs">${['b2b','customer'].map((f,i)=>link('sheets/'+f,icon('sheet',20)+(i?'CreditBazar Customers':'CreditBazar B2B'),'chip '+(feed===f?'on':''))).join('')}</div>
 <div class="paper spreadsheet"><div class="between"><h3>${formSpecs[key][2]}</h3>${link('admin','Admin dashboard','under')}</div><div class="row tabs">${keys.map(k=>link('sheets/'+feed+'/'+k,formSpecs[k][2]+' ('+entries.filter(e=>e.feed===feed&&e.key===k).length+')','sheetTab '+(k===key?'on':''))).join('')}</div>
 ${tbl(['Reference','Submitted (IST)','Status',...labels,'Consent'],all.map(e=>[e.sample?'Example':`<button data-entry="${e.id}" class="under">${e.id}</button>`,esc(e.time),e.status,...labels.map(l=>esc(e.data[l]||'—').replaceAll('|',', ')),'Demo only']))}</div>
 <div class="actions">${button(key,formSpecs[key][0])+link('admin','Review submissions','under')}</div></div>`
}
function showEntry(id){
 const e=[...entries,...examples].find(a=>a.id===id);if(!e)return;
 openModal(`<div class="modalinner">${eyebrow(e.id)}<h2 id="modalTitle">${e.sheet}</h2><p>${e.feed==='b2b'?'CreditBazar B2B':'CreditBazar Customers'} · ${e.status}</p>
 ${Object.entries(e.data).map(([x,y])=>`<div class="line"><span>${esc(x)}</span><b>${esc(y||'—').replaceAll('|',', ')}</b></div>`).join('')}<div class="actions">${button('sheets/'+e.feed+'/'+e.key,'View sheet','outline')}<button class="btn" id="review">Change status</button></div></div>`);
 $('#review').onclick=()=>{const choices=['Received','In review','Follow-up','Closed'];openModal(`<div class="modalinner"><h2 id="modalTitle">Update status</h2><p>${e.id} · Test data only</p><label class="field">Review status<select id="nextStatus">${choices.map(c=>`<option ${c===e.status?'selected':''}>${c}</option>`).join('')}</select></label><div class="actions"><button class="btn" id="statusSave">Save preview</button></div></div>`);
 $('#statusSave').onclick=()=>{e.status=$('#nextStatus').value;modal.close();render(false)}};
}
const caseRows=()=>[...entries.filter(e=>e.key==='new-case').map(e=>[e.id,e.data['Customer name'],e.data['Banking product'],Number(e.data[amount[0]])||0,e.status,'Awaiting review']),...cases];
function dashboard(key,tab){
 const admin=key==='admin',customer=key==='customer',all=[...entries,...examples];
 const tabs=admin?[['admin','Overview'],['admin/b2b','Partner submissions'],['admin/customer','Customer submissions'],['sheets','Google Sheets']]:customer?[['customer','My applications'],['score','Credit score'],['contact','Contact support']]:[['portal','Overview'],['portal/cases','Cases'],['portal/docs','Documents'],['portal/payouts','Payouts'],['portal/requests','Requests'],['portal/reports','Reports'],['support','Help desk']];
 const partnership=entries.filter(e=>e.feed==='b2b'),list=caseRows();
 let html='';
 if(admin){
 const filtered=all.filter(e=>!tab||e.feed===tab);
 html=stats([['New preview submissions',entries.length],['B2B entries',partnership.length],['Direct entries',entries.length-partnership.length],['Separate files',2]])+`<section class="paper"><div class="between"><h3>Submission register</h3><input type="search" id="find" aria-label="Search submissions" placeholder="Search submissions"></div>
 ${tbl(['Reference','File','Form','Contact or firm','Status','Action'],filtered.map(e=>[e.id,e.feed==='b2b'?'B2B':'Customers',e.sheet,esc(e.data['Full name']||e.data['Firm name']||e.data['Customer name']||e.data['Partner ID']),e.status,`<button class="under" data-entry="${e.id}">Review</button>`]))}<p>Counts cover your preview entries only. SAMPLE rows illustrate how each form appears.</p></section>`
 }else if(customer){
 const direct=entries.filter(e=>e.key==='apply');
 html=`<section class="paper"><h3>Direct applications</h3>${tbl(['Reference','Product','Requirement','Status','Next step'],[...direct.map(e=>[e.id,esc(e.data[product[0]]),e.data[amount[0]]?rupee(e.data[amount[0]]):'—',e.status,'Check for updates']),['CB-C-DEMO','Home Loan','₹40,00,000','In review','Await property review']])}</section><div class="bar"><div><h3>Need help with an application?</h3><p>Include your reference in a sample support request.</p></div>${button('contact','Contact support','outline')}</div>`
 }else{
 const metrics=stats([['Total cases',list.length],['Disbursed',rupee(4500000)],['Pending payout',rupee(22500)],['Paid',rupee(30000)]]);
 const report=`<section class="paper chart"><h3>Disbursements · sample months</h3><div class="bars">${[18,29,22,39,36,45].map((v,i)=>`<div><strong>₹${v}L</strong><div class="column" style="--h:${v*3}px"></div><span>${['Jul','Aug','Sep','Oct','Nov','Dec'][i]}</span></div>`).join('')}</div></section>`;
 const links=`<div class="paper shortcuts"><h3>Quick actions</h3>${navLinks([['new-case','Submit a loan case'],['salary','Request salary support'],['workspace','Request workstation support'],['products','Product guides'],['calculator/emi','Open calculators']])}</div>`;
 const table=`<section class="paper"><div class="between"><h3>Loan cases</h3><input id="find" type="search" placeholder="Search cases" aria-label="Search cases"></div>${tbl(['Case ID','Customer','Product','Amount','Status','Next step'],list.map(([id,n,p,a,s,k])=>[id,esc(n),esc(p),a?rupee(a):'—',s,k]))}</section>`;
 if(tab==='cases')html=table;
 else if(tab==='payouts')html=metrics+`<section class="paper"><h3>Partner payout ledger</h3>${tbl(['Case ID','Product','Milestone','Payout','Status'],payouts)}<p>Illustrative amounts only. Check your commercial terms for the applicable rates and milestones.</p></section>`;
 else if(tab==='docs')html=`<section class="paper"><h3>Document checklist</h3><p>Tick the items to simulate a review. No files are uploaded.</p>${list.map(([id,n,p])=>`<details><summary>${id} · ${esc(n)}${icon('plus')}</summary><p>${products.find(v=>v.name===p)?.docs||'Income documentation'}</p><div class="checks">${['Consent recorded','Identity checked','Product documents ready'].map(t=>`<label class="check"><input type="checkbox">${t}</label>`).join('')}</div></details>`).join('')}</section>`;
 else if(tab==='requests')html=`<section class="paper"><h3>Support requests</h3>${tbl(['Reference','Type','Status'],[...partnership.filter(e=>['workspace','salary','support'].includes(e.key)).map(e=>[e.id,e.sheet,e.status]),['REQ-DEMO','Workstation support','In review']])}<div class="actions">${button('salary','Salary support')+button('workspace','Workstation support','outline')}</div></section>`;
 else if(tab==='reports')html=metrics+report+`<section class="paper"><h3>Case mix</h3>${tbl(['Product','Cases','Requested value'],[...new Set(list.map(r=>r[2]))].map(name=>{const a=list.filter(r=>r[2]===name);return [esc(name),a.length,rupee(a.reduce((total,r)=>total+r[3],0))]}))}</section>`;
 else html=metrics+`<div class="dashgrid">${report+links}</div>`+table;
 }
 return `<section class="warm"><div class="wrap section dashboard"><div class="between"><div>${title(link('login','Switch demo account'),admin?'Admin dashboard':customer?'Customer dashboard':'Partner dashboard')}</div>${admin?button('sheets','View Google Sheets'):button(customer?'apply':'new-case',customer?'New enquiry':'Submit a case')}</div>
 <div class="row tabs">${tabs.map(([url,label])=>link(url,label,'chip '+(url===key+(tab?'/'+tab:'')?'on':''))).join('')}</div>${notice('Sample account and illustrative data. Changes last until you refresh.')}${html}</div></section>`
}

