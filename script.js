const toggle=document.querySelector('.nav-toggle');
const nav=document.querySelector('#nav');
toggle?.addEventListener('click',()=>{
 const open=nav.classList.toggle('open');
 toggle.setAttribute('aria-expanded',open?'true':'false');
});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
 nav.classList.remove('open');toggle?.setAttribute('aria-expanded','false');
}));
const year=document.querySelector('#year'); if(year) year.textContent=new Date().getFullYear();
const modal=document.querySelector('#quick-modal');
const closeQuick=()=>{if(!modal)return;modal.classList.remove('open');modal.setAttribute('aria-hidden','true');try{localStorage.setItem('tvc-quick-dismissed',String(Date.now()+7*24*60*60*1000));}catch(e){}};
modal?.querySelectorAll('[data-close-quick]').forEach(el=>el.addEventListener('click',closeQuick));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal?.classList.contains('open'))closeQuick();});
const showQuick=()=>{if(!modal)return;let dismissed=0;try{dismissed=Number(localStorage.getItem('tvc-quick-dismissed')||0)}catch(e){}if(Date.now()<dismissed)return;modal.classList.add('open');modal.setAttribute('aria-hidden','false');};
document.querySelectorAll('[data-open-quick]').forEach(el=>el.addEventListener('click',showQuick));
if(modal){let engaged=false;const engage=()=>{if(engaged)return;engaged=true;window.removeEventListener('scroll',onScroll);setTimeout(showQuick,18000);};const onScroll=()=>{if(window.scrollY>window.innerHeight*.55)engage();};window.addEventListener('scroll',onScroll,{passive:true});setTimeout(()=>{if(!engaged)engage();},30000);}
