/// <reference types="vite/client" />
import libraryBefore from './before.jpg?inline';
import libraryAfter from './after.jpg?inline';
import './compare.css';

import treeBefore from './tree-before.jpg?inline';
import treeAfter from './tree-after.jpg?inline';
import studioBefore from './studio-before.png?inline';
import studioAfter from './studio-after.png?inline';

const params=new URLSearchParams(location.search);
const mode=params.has('studio')?'studio':params.has('treehouse')?'treehouse':'library';
const {before,after,title,link}={
  studio:{before:studioBefore,after:studioAfter,title:'Studio materials',link:'?studio'},
  treehouse:{before:treeBefore,after:treeAfter,title:'Treehouse',link:'?treehouse'},
  library:{before:libraryBefore,after:libraryAfter,title:'Library',link:'./'},
}[mode];
document.title='Petalwood Cove · '+title+' comparison';
document.body.innerHTML=`
<main id="comparison">
  <div class="caption"><h1>Petalwood Cove</h1><a href="${link}">Open live scene →</a></div>
  <div class="pair" style="aspect-ratio:${mode==="treehouse"?"47/30":"8/5"}">
    <img alt="${title} before" src="${before}">
    <img alt="${title} after" src="${after}">
    <div class="divider"><span>↔</span></div>
    <input type="range" min="0" max="100" value="50" aria-label="Before and after divider">
  </div>
  <div class="caption"><strong>Before</strong><span>Drag to compare</span><strong>After</strong></div>
</main>`;
const slider=document.querySelector<HTMLInputElement>('#comparison input')!;
slider.oninput=()=>slider.parentElement!.style.setProperty('--split',slider.value+'%');
