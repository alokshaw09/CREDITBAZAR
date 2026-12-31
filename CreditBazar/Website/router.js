'use strict';
// Only the partner registration page is available from the homepage during review.
const navigationPaused=true;
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
function route(){
 const raw=cleanID(location.hash.slice(1))||'home';
 const [key,sub,part]=raw.split('/');
 if(navigationPaused){
  if(['join','become-a-partner','partners'].includes(key)){
   return {raw:'join',key:'join',html:partnerGuide()+guideFAQ(),partner:true};
  }
  // Previously bookmarked sections must stay locked as well.
  return {raw:'home',key:'home',html:home(),viewOnly:true};
 }
 const p=products.find(v=>v.id===sub);
 const t=key==='compare'?'compare':Object.hasOwn(calcSpecs,sub)?sub:'emi';
 const form=Object.hasOwn(formSpecs,key);
 let html;
 if(form)html=formPage(key,sub);
 else switch(key){
 case 'partners':case 'benefits':case 'about':html=partnership(key);break;
 case 'products':html=catalogue(true);break;
 case 'product':html=p?productPage(p):catalogue(true);break;
 case 'guide':case 'guides':html=knowledge(key==='guide'&&/^[012]$/.test(sub)?+sub:-1);break;
 case 'terms':case 'privacy':html=policy(key);break;
 case 'calculator':case 'compare':html=calcPage(t,key==='compare'?sub:part);break;
 case 'score':html=score();break;
 case 'login':html=login();break;
 case 'portal':case 'customer':case 'admin':html=dashboard(key,sub);break;
 case 'sheets':html=sheets(sub,part);break;
 default:return {raw,key,html:home(),viewOnly:navigationPaused};
 }
 return {raw,key,html,t,form}
}
function pauseControls(root){
 // Remove actionable destinations too, so middle clicks and Enter cannot follow links.
 for(const a of $$('a',root)){
  if(a.getAttribute('href')==='#join')continue;
  // The Home text link exists only on the partner page. Keep logos and other links locked.
  if(a.matches('#header .partner-header nav a.home-return[href="#home"]'))continue;
  a.removeAttribute('href');
  a.setAttribute('role','link');
  a.setAttribute('aria-disabled','true');
 }
 for(const item of $$('summary',root)){
  item.tabIndex=-1;
  item.setAttribute('aria-disabled','true');
 }
 for(const control of $$('button,input,select,textarea',root)){
  control.disabled=true;
  control.removeAttribute('data-how');
 }
}
function render(up=true){
 if(modal.open)modal.close();
 const {raw,key,html,t,form,viewOnly,partner}=route();
 document.body.classList.toggle('landing-review',!!viewOnly);
 document.body.classList.toggle('nav-paused',navigationPaused);
 header(raw);footer();$('#main').innerHTML=html;
 if(navigationPaused){
  pauseControls($('#header'));
  pauseControls($('footer'));
  if(viewOnly)pauseControls($('#main'));
  if(partner)setupPartnerPreview();
 }
 if(form)drawForm();
 if(key==='calculator'||key==='compare')setupCalc(t);
 if(key==='score')setupScore();
 if($('#productFilter')){
 const filter=()=>{const c=$('[data-filter][aria-pressed=true]').dataset.filter,q=$('#searchProducts').value.toLowerCase().trim();
 $('#productGrid').innerHTML=cards(products.filter(p=>(c==='All'||p.cat===c)&&(p.name+' '+p.id+' '+(p.id==='od'?'cc':'')).toLowerCase().includes(q)))||'<p class="full">No products match. Try another name or category.</p>'};
 $('#searchProducts').oninput=filter;
 $$('[data-filter]').forEach(b=>b.onclick=()=>{$$('[data-filter]').forEach(a=>a.setAttribute('aria-pressed',String(a===b)));filter()})
 }
 if($('#find'))$('#find').oninput=e=>{let found=0;$$('tbody tr').forEach(tr=>{tr.hidden=!tr.textContent.toLowerCase().includes(e.target.value.toLowerCase().trim());if(!tr.hidden)found++});let note=$('#noResults');if(!note){note=document.createElement('p');note.id='noResults';note.textContent='No matching records.';$('.tablewrap').after(note)}note.hidden=found>0};
 document.title=partner?'Become a Partner | CreditBazar':key==='home'?'CreditBazar | DSA & Channel Partner Programme':($('#main h1')?.textContent||'Partner network')+' | CreditBazar';
 if(up){window.scrollTo(0,0);$('#main').focus({preventScroll:true})}
 if(!reduce.matches&&'IntersectionObserver' in window){
 const ob=new IntersectionObserver(items=>items.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('pending');ob.unobserve(e.target)}}),{rootMargin:'90px'});
 $$('.reveal').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight+35){el.classList.add('pending');ob.observe(el)}})
 }
}
function closeMenus(){ $$('[data-menu]').forEach(b=>b.setAttribute('aria-expanded','false')) }
function closeNav(){if(navigationPaused)return;closeMenus();$('#nav').classList.remove('opened');$('#mobile').setAttribute('aria-expanded','false');$('#mobile').setAttribute('aria-label','Open menu');$('#mobile').innerHTML=icon('menu',26)}
document.addEventListener('click',e=>{
 if(e.target.closest('[aria-disabled="true"],:disabled')){
  e.preventDefault();
  return;
 }
 let el=e.target.closest('a,button'),menu=el?.matches('[data-menu]'),open=el?.getAttribute('aria-expanded')==='true';
 if(!e.target.closest('nav')&&!el?.matches('#mobile'))closeNav();
 if(el?.matches('#mobile')){closeNav();if(!open){$('#nav').classList.add('opened');el.setAttribute('aria-expanded','true');el.setAttribute('aria-label','Close menu');el.innerHTML=icon('close',26)}return}
 if(menu){closeMenus();el.setAttribute('aria-expanded',String(!open));return}
 if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();return}
 if(!el)return;
 if(el.tagName==='A'){
 closeNav();if(modal.open)modal.close();
 if(el.matches('.skip')){e.preventDefault();$('#main').focus();return}
 if(navigationPaused&&el.hash==='#join'&&$('#partnerRegistration')){
  e.preventDefault();focusPartnerForm();return
 }
 if(el.hash===location.hash){e.preventDefault();render()}
 return
 }
 const d=el.dataset;
 if('close'in d)modal.close();
 if('how'in d)how(+d.how,!modal.open&&!reduce.matches);
 if('toggle'in d)how(+d.toggle,d.auto!=='true');
 if('entry'in d)showEntry(d.entry);
 if('refresh'in d)render(false)
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeNav()});
window.addEventListener('hashchange',()=>render());
render();

