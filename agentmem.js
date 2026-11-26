'use strict';
const demos = [
 ['button_unmask_swap_ep1','simulation','RoboMME · Simulation','ButtonUnmaskSwap','Track the target identity after objects are revealed and rearranged.'],
 ['conveyor_ep47','simulation','RoboDojo-Mem · Simulation','Match from conveyor','Remember a reference object and select a matching candidate later.'],
 ['cup_reveal','real','Real robot','Cup Reveal','Use an earlier color observation to identify the hidden target.'],
 ['block_swap','real','Real robot','Block Swap','Exchange two similar blocks through a buffer while retaining their identities.'],
 ['pattern_lock','real','Real robot','Pattern Lock','Reproduce the order of a human demonstration across four marked locations.']
];
const container=document.querySelector('#rollouts');
demos.forEach(([id,kind,group,title,description])=>{
 const article=document.createElement('article'); article.className='rollout';article.dataset.kind=kind;
 article.innerHTML=`<div class="rollout-title"><div><p class="eyebrow">${group}</p><h3>${title}</h3></div><p>${description}</p></div><video controls playsinline preload="none" poster="media/${id}_v4.jpg" aria-label="${title} rollout with Agent logs"><source src="media/${id}_v4.mp4" type="video/mp4"><a href="media/${id}_v4.mp4">Download video</a></video>`;
 container.append(article);
});
const videos=[...document.querySelectorAll('video')];
videos.forEach(v=>v.addEventListener('play',()=>videos.forEach(other=>{if(other!==v)other.pause()})));
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
 document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('selected',b===button);b.setAttribute('aria-pressed',String(b===button))});
 document.querySelectorAll('.rollout').forEach(a=>{a.hidden=button.dataset.filter!=='all'&&a.dataset.kind!==button.dataset.filter;if(a.hidden)a.querySelector('video').pause()});
}));
