'use strict';

// Sem suporte ou com movimento reduzido, nada é escondido e o conteúdo aparece direto.
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const observador=new IntersectionObserver(entradas=>entradas.forEach(({isIntersecting,target})=>{if(isIntersecting){target.classList.remove('oculto');observador.unobserve(target)}}),{threshold:.1});
  for(const item of document.querySelectorAll('section>:not(ul,ol),section li,footer img,footer p')){item.classList.add('oculto','revelar');observador.observe(item)}
}

const menu=document.getElementById('menu');
document.addEventListener('click',evento=>{if(evento.target.closest('#menu a')||!evento.target.closest('#menu'))menu.open=false});
document.addEventListener('keydown',evento=>{if(evento.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}});
