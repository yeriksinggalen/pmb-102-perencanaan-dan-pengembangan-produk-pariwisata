import {modules} from './modules.js';
import {labs,validValue} from './calculators.js';
import {interpretations} from './interpretations.js';
const $=id=>document.getElementById(id);
const option=$('choice'), nav=$('nav');
const route=m=>'#p'+String(m.n).padStart(2,'0');
const anchors=modules.map(m=>Object.assign(document.createElement('a'),{href:route(m),textContent:String(m.n).padStart(2,'0')+' · '+m.short}));
nav.append(...anchors);
function show(i){
  const m=modules[i], [name,values,interpretation,min=0,max=(m.unit==='/100'||m.unit==='%'?100:Math.max(...m.variants.flatMap(v=>v[1])))]=m.variants[option.selectedIndex]||m.variants[0];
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
function renderModel(num){
  const panel=$('model'), model=labs[num];
  panel.replaceChildren(); panel.hidden=!model; if(!model)return;
  const node=(tag,txt)=>Object.assign(document.createElement(tag),{textContent:txt});
  const h=node('h3',model.title), d=node('p',model.help), grid=node('div',''), out=node('div','');
  grid.className='model-fields'; out.className='model-results';out.setAttribute('aria-live','polite');
  const elements=model.fields.map(f=>{
    const container=node('div',''), id='model-'+f.key, label=node('label',f.label);
    label.setAttribute('for',id);
    const input=document.createElement(f.options?'select':'input');input.id=id;
    if(f.options){for(const [value,name] of f.options)input.append(Object.assign(node('option',name),{value}));}
    else {input.type='number';input.inputMode='numeric';input.min=f.low;input.max=f.high;input.step=f.step;input.required=true;}
    input.value=f.value;container.append(label,input);grid.append(container);return input;
  });
  const update=()=>{
    const values={};
    for(const [i,f] of model.fields.entries()){
      const raw=elements[i].value, v=f.options?raw:Number(raw);
      if(raw===''||!validValue(f,v)){
        out.replaceChildren(node('p',f.label+': masukkan nilai dalam batas yang ditampilkan.'));
        return;
      }
      values[f.key]=v;
    }
    const result=model.run(values), list=node('dl','');
    for(const [k,v] of result.lines)list.append(node('dt',k),node('dd',v));
    out.replaceChildren(list,node('p',result.note));
  };
  for(const el of elements){el.addEventListener('input',update);el.addEventListener('change',update);}
  panel.append(h,d);
  if(model.links){const list=node('ul','');for(const [text,href] of model.links){const item=node('li','');item.append(Object.assign(node('a',text),{href,target:'_blank',rel:'noopener'}));list.append(item);}panel.append(list);}
  panel.append(grid,out);update();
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
  $('interpretation').textContent=interpretations[m.n]||'';
  $('interpretation').hidden=!interpretations[m.n];
  for(const [id,idx] of [['prev',active-1],['next',active+1]]){
    $(id).hidden=!modules[idx]; if(modules[idx])$(id).href=route(modules[idx]);
  }
  show(active);
  renderModel(m.n);
}
option.addEventListener('change',()=>show(active));
window.addEventListener('hashchange',()=>{if(location.hash==='#lab')return;render();$('lab').scrollIntoView({block:'start'});});
render();
