
(()=>{
 const here=new URL('.',document.currentScript.src).href;
 const root=document.documentElement;
 if(!root.dataset.v8Theme)root.dataset.v8Theme=root.dataset.v8Default||'light';
 function paint(){
  const sidebar=document.querySelector('.sidebar-brand');
  if(sidebar&&!sidebar.querySelector('.meg-portable-wordmark')){
   const mark=new Image();mark.src=here+'wordmark.png';mark.alt='MegTube.com';mark.className='meg-portable-wordmark';mark.width=190;mark.height=41;mark.style.cssText='display:block;width:100%;max-width:190px;height:auto;max-height:48px;object-fit:contain;border-radius:10px';sidebar.prepend(mark);
  }
  document.querySelectorAll('.prism-art img').forEach(img=>{if(!img.dataset.megFamily){img.dataset.megFamily='1';img.src=here+'family.png';}});

  document.querySelectorAll('.brand-row .brand-title,.mt-signature,.header .brand').forEach(e=>{
   if(e.dataset.megBrand||e.querySelector('button'))return;e.dataset.megBrand='1';
   const image=new Image();image.src=here+'wordmark.png';image.alt='MegTube.com';image.style.cssText='width:100%;max-width:230px;height:auto;display:block;border-radius:10px';
   e.replaceChildren(image);
  });
 }
 document.addEventListener('DOMContentLoaded',paint,{once:true});paint();
 let queued=false;new MutationObserver(()=>{if(!queued){queued=true;setTimeout(()=>{queued=false;paint()},250)}}).observe(document.body,{childList:true,subtree:true});
})();
