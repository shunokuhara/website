(()=>{
 const menu=document.querySelector('.intl-toggle'),nav=document.querySelector('header nav');
 if(!menu)return;
 function show(open){
   nav.classList.toggle('open',open);
   menu.setAttribute('aria-expanded',String(open));
   menu.textContent=open?'×':'☰'
 }
 menu.onclick=()=>show(!nav.classList.contains('open'));
 nav.addEventListener('click',()=>show(false));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){show(false);menu.focus()}});
 document.addEventListener('click',e=>{if(e.target!==menu)show(false)})
})();

(()=>{
 const range=document.querySelector('#delegate'),panel=range.closest('.balance');
 const steps=range.dataset.steps.split('|');
 function update(){
   const t=range.value/range.max;
   const gap=6*Math.abs(2*t-1);
   for(const [name,share] of [['human',1-t],['ai',t]]){
     const disc=panel.querySelector('.'+name);
     disc.style.width=(35+42*share-9*Math.abs(2*t-1)*share)+'%';
     disc.style[name==='human'?'left':'right']=(5-gap)+'%';
   }
   panel.querySelector('output').textContent=steps[range.value];
   range.setAttribute('aria-valuetext',steps[range.value]);
 }
 range.addEventListener('input',update);
 update();
})();
