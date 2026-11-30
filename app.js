// menu mobilne
(function(){var b=document.getElementById('burger'),h=document.getElementById('top');
b.addEventListener('click',function(){var o=h.classList.toggle('otw');b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Zamknij menu':'Otwórz menu')});
document.querySelectorAll('#menu a').forEach(function(a){a.addEventListener('click',function(){h.classList.remove('otw');b.setAttribute('aria-expanded','false')})});
// aktywna pozycja menu
var linki=[].slice.call(document.querySelectorAll('.menu a[href^="#"]'));
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){linki.forEach(function(l){l.classList.toggle('akt',l.getAttribute('href')==='#'+x.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});
linki.forEach(function(l){var s=document.querySelector(l.getAttribute('href'));if(s)io.observe(s)})}
// karuzele: strzałki i przeciąganie myszą
document.querySelectorAll('.str').forEach(function(s){var t=document.getElementById(s.dataset.tor);var bt=s.querySelectorAll('button');
function krok(){var c=t.children[0];return c?c.getBoundingClientRect().width+20:300}
bt[0].addEventListener('click',function(){t.scrollBy({left:-krok(),behavior:'smooth'})});
bt[1].addEventListener('click',function(){t.scrollBy({left:krok(),behavior:'smooth'})})});
document.querySelectorAll('.tor').forEach(function(t){var x0,s0,ruch=false,dol=false;
t.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;dol=true;ruch=false;x0=e.clientX;s0=t.scrollLeft});
window.addEventListener('pointermove',function(e){if(!dol)return;var d=e.clientX-x0;if(Math.abs(d)>5){ruch=true;t.classList.add('ciag')}if(ruch)t.scrollLeft=s0-d});
window.addEventListener('pointerup',function(){if(!dol)return;dol=false;if(ruch){var c=t.children[0],w=c?c.getBoundingClientRect().width+20:300;t.classList.remove('ciag');t.scrollTo({left:Math.round(t.scrollLeft/w)*w,behavior:'smooth'})}});
t.addEventListener('click',function(e){if(ruch){e.preventDefault();ruch=false}},true);
t.addEventListener('dragstart',function(e){e.preventDefault()})});
})();
