const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* WhatsApp number that receives quote requests (Soufiane, 2026-12-24) */
const WHATSAPP_NUMBER='212705008826';
/* Web address of the leads sheet script (07-WEBSITE/leads-sheet/Code.gs). Requests are saved only from the live site. */
const LEADS_URL='https://script.google.com/macros/s/AKfycbwUyjq9z9fzThOXJg8KTGbJE2KNbZDU2yPzuT4HRQZB5IYff0_kjmnbLmBQo3AY9vUfyA/exec';

const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
let language='fr', step=1;
$$('[data-ar]').forEach(el=>el.dataset.fr=el.textContent);
$$('[data-ph-ar]').forEach(el=>el.dataset.phFr=el.placeholder);
$$('[data-alt-ar]').forEach(el=>el.dataset.altFr=el.alt);
const t=(fr,ar)=>language==='fr'?fr:ar;
function updateForm(){ $('#stepcount').textContent=t('Étape '+step+' sur 2','المرحلة '+step+' من 2');$('#formtitle').textContent=step===1?t('Votre besoin','حدد احتياجاتك'):t('Vos coordonnées','بيانات التواصل');$('#progress').style.width=step===1?'50%':'100%'; const service=$('#service'),freq=$('#frequency');$('#summarytext').textContent=[service.selectedOptions[0]?.textContent,$('#area').value,freq.selectedOptions[0]?.textContent].filter(Boolean).join(' · '); }
$('#lang').onclick=()=>{language=language==='fr'?'ar':'fr';document.documentElement.lang=language;document.documentElement.dir=language==='ar'?'rtl':'ltr';$$('[data-ar]').forEach(el=>el.textContent=language==='ar'?el.dataset.ar:el.dataset.fr);$$('[data-ph-ar]').forEach(el=>el.placeholder=language==='ar'?el.dataset.phAr:el.dataset.phFr);$$('[data-alt-ar]').forEach(el=>el.alt=language==='ar'?el.dataset.altAr:el.dataset.altFr);$('#lang-txt').textContent=t('AR','FR');$('#lang').setAttribute('aria-label',t('Changer de langue','تغيير اللغة'));updateForm()};
const drawer=$('#drawer'),dbg=$('#drawer-bg');
const setDrawer=o=>{drawer.classList.toggle('open',o);drawer.setAttribute('aria-hidden',!o);dbg.hidden=!o;$('#menu').setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';if(o)$('#drawer-close').focus()};
$('#menu').onclick=()=>setDrawer(true);$('#drawer-close').onclick=()=>setDrawer(false);dbg.onclick=()=>setDrawer(false);
$$('#drawer a').forEach(a=>a.addEventListener('click',()=>setDrawer(false)));
addEventListener('keydown',e=>{if(e.key==='Escape'&&drawer.classList.contains('open'))setDrawer(false)});

function showStep(n){step=n;$('#step1').hidden=n!==1;$('#step2').hidden=n!==2;$('#form-content').hidden=false;$('#done').hidden=true;updateForm()}
function valid(id){for(const el of $$(id+' input,'+id+' select,'+id+' textarea'))if(!el.checkValidity()){el.reportValidity();return false}return true}
$('#next').onclick=()=>{if(valid('#step1')){showStep(2);$('#name').focus({preventScroll:true});$('#form').scrollIntoView({block:'center',behavior:'smooth'})}};
$('#back').onclick=()=>{showStep(1);$('#service').focus({preventScroll:true})};
$$('.pick').forEach(b=>b.onclick=()=>{showStep(1);$('#service').value=b.dataset.service;$('#devis').scrollIntoView({behavior:reduce?'auto':'smooth'});setTimeout(()=>$('#area').focus({preventScroll:true}),500)});
const v=id=>{const el=$(id);if(!el)return '';return el.tagName==='SELECT'?(el.value?el.selectedOptions[0].dataset.fr||el.selectedOptions[0].textContent:''):el.value.trim()};
function waMessage(){const lines=['Bonjour Bahia Clean, je souhaite un devis.','Type d’espace : '+v('#service'),'Quartier : '+v('#area'),v('#size')&&'Surface : '+v('#size'),v('#frequency')&&'Fréquence : '+v('#frequency'),v('#condition')&&'Type de nettoyage : '+v('#condition'),v('#details')&&'Précisions : '+v('#details'),'Nom : '+v('#name'),'Téléphone : '+v('#phone'),'Contact préféré : '+v('#contact')];
 return lines.filter(Boolean).join('\n')}
function saveLead(){if(!LEADS_URL||location.hostname!=='bahiaclean.ma')return;
 const q=new URLSearchParams(location.search),id='BC-'+Date.now().toString(36).toUpperCase()+'-'+Math.random().toString(36).slice(2,6).toUpperCase().padEnd(4,'0');
 let ref='';try{ref=document.referrer?new URL(document.referrer).hostname:''}catch(e){}
 const lead={id,name:v('#name'),phone:v('#phone'),service:v('#service'),area:v('#area'),size:v('#size'),frequency:v('#frequency'),condition:v('#condition'),details:v('#details'),contact:v('#contact'),lang:language,source:q.get('utm_source')||ref||'Direct',campaign:q.get('utm_campaign')||'',website:$('#website').value};
 try{fetch(LEADS_URL,{method:'POST',body:JSON.stringify(lead),keepalive:true}).catch(()=>{})}catch(e){}}
$('#form').onsubmit=e=>{e.preventDefault();if(step===1){$('#next').click();return}if(valid('#step2')){saveLead();const wa='https://wa.me/'+WHATSAPP_NUMBER+'?text='+encodeURIComponent(waMessage());$('#wa-retry').href=wa;window.open(wa,'_blank','noopener');$('#form-content').hidden=true;$('#done').hidden=false;$('#form').reset();$('#done').scrollIntoView({block:'center',behavior:'smooth'})}};
$('#restart').onclick=()=>{showStep(1);$('#service').focus({preventScroll:true})};
if('IntersectionObserver' in window){const cta=$('.mobile-cta');new IntersectionObserver(entries=>cta.classList.toggle('show',!entries[0].isIntersecting),{threshold:.15}).observe($('#cinematic'));}

/* WhatsApp links */
$$('.wa-link').forEach(a=>{if(WHATSAPP_NUMBER){a.href='https://wa.me/'+WHATSAPP_NUMBER+'?text='+encodeURIComponent('Bonjour Bahia Clean, je souhaite un devis.');a.target='_blank';a.rel='noopener'}else{a.title='WhatsApp bientôt disponible : utilisez le formulaire de devis'}});
/* Header (Nurya-style): transparent over the hero, solid white once scrolled, hides when scrolling down past the hero, shows again when scrolling up */
const siteTop=$('#site-top'),heroEl=$('#cinematic');let lastY=scrollY,ticking=false;
const onScroll=()=>{const y=scrollY,heroEnd=(heroEl?heroEl.offsetHeight:600)-90;
 siteTop.classList.toggle('solid',y>40);
 if(y>heroEnd&&y>lastY+4&&!drawer.classList.contains('open'))siteTop.classList.add('hide');else if(y<lastY-4||y<=heroEnd)siteTop.classList.remove('hide');
 lastY=y;ticking=false};
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();
/* Calm scroll reveal */

const revealEls=$$('.reveal, .service-card, .process-item, .story-photo, .story-copy, .quote-form, .faqs details, .value');
if(!reduce&&'IntersectionObserver' in window){document.documentElement.classList.add('js-motion');
 revealEls.forEach(el=>{el.classList.add('reveal');const sib=[...el.parentElement.children].filter(c=>c.classList.contains('reveal'));const i=sib.indexOf(el);el.style.setProperty('--d',(Math.min(i,5)*0.08)+'s')});
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
 revealEls.forEach(el=>io.observe(el))}

/* Hero slider: work / result / capability. Auto every 6 s, swipe on touch, dots, pauses on hover/focus/hidden tab. */
(()=>{const track=$('.cine-track');if(!track)return;const slides=$$('.cine-track .cine-scene'),dots=$$('.hero-dot'),hero=$('#cinematic');let i=0,timer=null;const DELAY=6000;
 const go=n=>{i=(n+slides.length)%slides.length;track.style.transform='translateX('+(-100*i)+'%)';slides.forEach((s,k)=>{s.classList.toggle('is-active',k===i);s.setAttribute('aria-hidden',k!==i)});dots.forEach((d,k)=>{d.classList.remove('on');void d.offsetWidth;d.classList.toggle('on',k===i);d.setAttribute('aria-selected',k===i)});restart()};
 const restart=()=>{clearTimeout(timer);if(!reduce&&!hero.classList.contains('hero-slider-paused'))timer=setTimeout(()=>go(i+1),DELAY)};
 const pause=p=>{hero.classList.toggle('hero-slider-paused',p);p?clearTimeout(timer):restart()};
 dots.forEach(d=>d.onclick=()=>go(+d.dataset.i));
 hero.addEventListener('mouseenter',()=>pause(true));hero.addEventListener('mouseleave',()=>pause(false));
 hero.addEventListener('focusin',()=>pause(true));hero.addEventListener('focusout',()=>pause(false));
 document.addEventListener('visibilitychange',()=>pause(document.hidden));
 let x0=null,y0=null;hero.addEventListener('touchstart',e=>{if(e.target.closest('a,button,input,select'))return;x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
 hero.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){const rtl=document.documentElement.dir==='rtl';go(i+((dx<0)!==rtl?1:-1))}},{passive:true});
 go(0)})();
/* Back to top */
(()=>{const b=$('#to-top');if(!b)return;const upd=()=>b.classList.toggle('show',scrollY>700);addEventListener('scroll',upd,{passive:true});upd();
 b.onclick=()=>{scrollTo({top:0,behavior:reduce?'auto':'smooth'});$('#main')?.focus?.({preventScroll:true})}})();

/* Before/after slider */
$$('.ba-frame').forEach(fr=>{const r=fr.querySelector('.ba-range');const set=()=>fr.style.setProperty('--pos',r.value+'%');r.addEventListener('input',set);set()});
/* Preview the hidden réalisations section with ?preview=realisations (internal review only) */
if(new URLSearchParams(location.search).get('preview')==='realisations'){const s=$('#realisations');if(s)s.hidden=false}
/* Cinematic bands: slow zoom while in view */
if(!reduce&&'IntersectionObserver' in window){const bo=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('in-view',e.isIntersecting)),{threshold:.15});$$('.cine-band').forEach(b=>bo.observe(b))}
