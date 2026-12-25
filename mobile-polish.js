(()=>{
function apply(){
 const a=document.querySelector('nav[aria-label="MegTube online"] a');if(!a||a.querySelector('img'))return;
 a.setAttribute('aria-label','MegTube.com');const image=document.createElement('img');image.src='./wordmark.png';image.alt='MegTube.com';image.width=130;image.height=25;a.replaceChildren(image);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply,{once:true});else apply();
})();
