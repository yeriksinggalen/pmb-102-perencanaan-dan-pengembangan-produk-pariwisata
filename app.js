import {modules} from './modules.js';
const $=id=>document.getElementById(id);
const option=$('choice'), nav=$('nav');
const route=m=>'#p'+String(m.n).padStart(2,'0');
const anchors=modules.map(m=>Object.assign(document.createElement('a'),{href:route(m),textContent:String(m.n).padStart(2,'0')+' · '+m.short}));
nav.append(...anchors);
function show(i){
  const m=modules[i], [name,values,interpretation,min=0,max=Math.max(...m.variants.flatMap(v=>v[1]))]=m.variants[option.selectedIndex]||m.variants[0];
  const bars=values.map((v,j)=>{
    const row=document.createElement('div'), label=document.createElement('span'), track=document.createElement('div'), bar=document.createElement('i');
    row.className='bar'; track.className='track'; track.setAttribute('aria-hidden','true');
    label.textContent=m.terms[j]+': '+v+m.unit;
    bar.style.width=Math.max(0,Math.min(100,(v-min)/(max-min)*100))+'%';
    track.append(bar); row.append(label,track); return row;
  });
  $('bars').replaceChildren(...bars);
  $('result').textContent=interpretation;
}
let active=0;
function render(){
  active=modules.findIndex(m=>route(m)===location.hash.toLowerCase()); if(active<0)active=0;
  const m=modules[active];
  anchors.forEach((a,i)=>i===active?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  $('label').textContent='Pertemuan '+String(m.n).padStart(2,'0');
  $('title').textContent=m.title; document.title='P'+String(m.n).padStart(2,'0')+' · '+m.title+' | PMB 102';
  $('context').textContent=m.context; $('source').href=m.url; $('source').textContent='Buka sumber asli ↗';
  $('instruction').textContent=m.instruction; $('choiceLabel').textContent='Pilih tampilan atau skenario';
  option.replaceChildren(...m.variants.map(v=>Object.assign(document.createElement('option'),{textContent:v[0]})));
  $('takeaway').textContent=m.takeaway;
  for(const [id,idx] of [['prev',active-1],['next',active+1]]){
    $(id).hidden=!modules[idx]; if(modules[idx])$(id).href=route(modules[idx]);
  }
  show(active);
}
option.addEventListener('change',()=>show(active));
window.addEventListener('hashchange',()=>{if(location.hash==='#lab')return;render();$('lab').scrollIntoView({block:'start'});});
render();
