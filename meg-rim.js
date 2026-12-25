(()=>{'use strict';
 const visibility=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>target.classList.toggle('meg-rim-visible',isIntersecting)),{rootMargin:'30px'});
 const selectors='button,a[role="button"],a.button,a.btn,a.ref-action,a.sn-cta,a.action,a.buy,a.go,a[name="Button"],a[data-framer-name="Button"],a[data-framer-name="CTA"]';
 const artwork='.mt-person,.mt-card,.mt-card button,#brain .mb-team button,.home-card,.public-plan,.home-films>button,.home-albums>button';
 function decorative(el){return el.matches(artwork)||[...el.querySelectorAll('img')].some(i=>i.getBoundingClientRect().height>48)}
 function mark(el,ultra=false){
  if(!el||el.matches('input,[data-meg-no-rim]')||decorative(el)||el.classList.contains('meg-rim-host'))return;
  el.classList.add('meg-rim-host');if(ultra)el.classList.add('meg-ultra-rim');
  const light=document.createElement('span');light.className='meg-edge-light';light.setAttribute('aria-hidden','true');el.append(light);
  visibility.observe(el);
 }
 function scan(){
  document.querySelectorAll('.meg-rim-host').forEach(el=>{
   if(decorative(el)||!el.matches(selectors)){
    visibility.unobserve(el);el.classList.remove('meg-rim-host','meg-rim-visible','meg-ultra-rim');
    el.querySelector(':scope>.meg-edge-light')?.remove();
   }
  });
  document.querySelectorAll('#public-plans .public-plan').forEach(card=>{
   const title=card.querySelector('h3')?.textContent.trim();
   if(!title||card.querySelector('a,button'))return;
   const link=document.createElement('a');link.className='button meg-plan-action';
   link.href=title==='Free'?'/studio/':'/pricing#pricing';
   link.textContent=title==='Free'?'Open free Studio':'Compare '+title;
   link.setAttribute('aria-label',title==='Free'?'Open free Studio':'Compare '+title+' plan');
   const arrow=document.createElement('span');arrow.className='meg-action-arrow';arrow.textContent=' ›';arrow.setAttribute('aria-hidden','true');link.append(arrow);
   card.append(link);
  });
  document.querySelectorAll(selectors).forEach(el=>mark(el));
 }
 let queued=false;
 const observer=new MutationObserver(()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;scan()})});
 function init(){scan();observer.observe(document.body,{childList:true,subtree:true});}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
