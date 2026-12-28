/// <reference types="vite/client" />
import before from './before.jpg?inline';
import after from './after.jpg?inline';
import './compare.css';

document.title='Petalwood Cove · Library comparison';
document.body.innerHTML=`
<main id="comparison">
  <div class="caption"><h1>Petalwood Cove</h1><a href="./">Open live scene →</a></div>
  <div class="pair">
    <img alt="Previous library" src="${before}">
    <img alt="Revised library" src="${after}">
    <div class="divider"><span>↔</span></div>
    <input type="range" min="0" max="100" value="50" aria-label="Before and after divider">
  </div>
  <div class="caption"><strong>Before</strong><span>Drag to compare</span><strong>After</strong></div>
</main>`;
const slider=document.querySelector<HTMLInputElement>('#comparison input')!;
slider.oninput=()=>slider.parentElement!.style.setProperty('--split',slider.value+'%');
