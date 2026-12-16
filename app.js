import {modules} from './modules.js';
import {labs,validValue} from './calculators.js';
import {interpretations} from './interpretations.js';
import {caseImage,cover,contextCaption} from './imagery.js?v=visual1';
import {renderVisualization} from './visualizations.js?v=rapi2';
import {guides} from './guide.js?v=visual1';
const $=id=>document.getElementById(id);
const option=$('choice'), nav=$('nav');
const element=(tag,text)=>Object.assign(document.createElement(tag),{textContent:text});
function showPhoto(prefix,meta,copy) {
 const panel=$(prefix+'-figure'), img=$(prefix+'-img'), cap=$(prefix+'-credit');
 if(!meta){panel.hidden=true;return;}
 img.alt=meta.alt;
 if(img.getAttribute?.('src')!==meta.src){img.src=meta.src;img.srcset=meta.small+' 680w, '+meta.src+' 1200w';img.sizes=prefix==='hero'?'(max-width: 780px) calc(100vw - 32px), min(45vw, 550px)':'(max-width: 780px) calc(100vw - 64px), min(66vw, 880px)';}
 const source=Object.assign(element('a','Foto: '+meta.author),{href:meta.source,target:'_blank',rel:'noopener'});
 const license=Object.assign(element('a',meta.license),{href:meta.licenseLink,target:'_blank',rel:'noopener'});
 cap.replaceChildren(element('span',copy||meta.caption),element('span',' '),source,element('span',' · '),license,element('span',' · gambar diperkecil dan dipangkas pada tampilan.'));
 panel.hidden=false;
}
function chapterGuide(num){
 const guide=guides[num], box=$('guide'), watch=$('watch'); box.hidden=watch.hidden=!guide;
 box.replaceChildren();watch.replaceChildren();if(!guide)return;
 const story=element('p',guide.scene);story.className='story-lead';
 const label=element('p','JEJAK HERITAGE KOTA LAMA · CERITA SIMULASI');label.className='badge';
 const list=element('dl','');
 list.append(element('dt','Yang dipelajari'),element('dd',guide.learn),element('dt','Cara mencoba'),element('dd',guide.try));
 const jump=Object.assign(element('a','Langsung ke simulasi ↓'),{href:'#simulasi',className:'source-link'});
 jump.addEventListener('click',e=>{e.preventDefault();$('simulasi').scrollIntoView({block:'start'});});
 box.append(label,element('h3','Di bab ini'),story,list,jump);
 watch.append(element('h3','Yang perlu diperhatikan'),element('p',guide.watch));
}
const projectCatalog={
 tourdev:{name:'TourDev',url:'https://yeriksinggalen.github.io/karya-inovasi/tourdev/',info:'Perancangan paket wisata dan simulasi kelayakan biaya.'},
 tourism360:{name:'Tourism360',url:'https://yeriksinggalen.github.io/karya-inovasi/tourism360/',info:'Reservasi dan pengaturan kuota kunjungan.'},
 tourcom:{name:'TourCom',url:'https://yeriksinggalen.github.io/karya-inovasi/tourcom/',info:'Promosi destinasi dan pengukuran kinerja kampanye.'}
};
const recommendedProject={
 1:['tourdev','Lihat bagian Aplikasi lengkap: ikuti alur dari segmen pasar dan rancangan perjalanan sampai paket wisata. Kalkulator titik impas dapat dicoba pada Pertemuan 10.'],
 9:['tourism360','Bandingkan kuota kunjungan dengan jumlah peserta dalam itinerary. Perhatikan apa yang berubah ketika kapasitas dibatasi.'],
 10:['tourdev','Ubah harga dan biaya paket untuk melihat kapan pendapatan mulai menutup biaya penyelenggaraan.'],
 11:['tourcom','Coba bandingkan kinerja promosi saat jumlah tayangan, klik, atau anggaran berubah.']
};
const companions=$('website-pendamping');
function showCompanions(num){
 const title=element('h3','Pilihan website pendamping');title.id='website-pendamping-title';
 companions.replaceChildren(title,element('p','Opsional. Pilih website yang ingin dieksplorasi sebagai pembanding. Simulasi PMB 102 di atas tetap bisa digunakan. Website pendamping memakai data contoh.'));
 const focus=recommendedProject[num];
 if(focus){
  const [key,task]=focus, project=projectCatalog[key];
  const card=element('div','');card.className='companion-pick';
  const tag=element('p','Disarankan untuk pertemuan ini');tag.className='badge';
  card.append(tag,Object.assign(element('a','Buka '+project.name+' ↗'),{href:project.url,target:'_blank',rel:'noopener',className:'companion-main'}),element('p',task));
  companions.append(card);
 }
 const list=element('ul','');list.className='companion-list';
 for(const [key,project] of Object.entries(projectCatalog)){
  if(focus&&focus[0]===key)continue;
  const item=element('li','');
  item.append(Object.assign(element('a','Buka '+project.name+' ↗'),{href:project.url,target:'_blank',rel:'noopener'}),element('span',project.info));
  list.append(item);
 }
 companions.append(list);
}
// Teks interpretasi berbentuk "Label: isi. Label: isi." ditampilkan sebagai daftar.
function interpretationParts(text){
  const parts=text.split(/(?:^|(?<=[.?!’]) )([A-Z][^.:?!]{2,48}): /).slice(1);
  if(parts.length<4)return text?[element('p',text)]:[];
  const list=element('dl','');
  for(let i=0;i<parts.length;i+=2)list.append(element('dt',parts[i]),element('dd',parts[i+1].trim()));
  return [element('h4','Catatan per bagian'),list];
}
const route=m=>'#p'+String(m.n).padStart(2,'0');
const anchors=modules.map(m=>{
  const a=Object.assign(document.createElement('a'),{href:route(m),title:m.title});
  const num=element('span',String(m.n).padStart(2,'0'));num.className='nav-num';
  a.append(num,element('span',m.short));return a;
});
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
  const target=$('preset-chart');
  target.replaceChildren();
  const chart=labs[m.n]?null:renderVisualization({module:m,variant:m.variants[option.selectedIndex]||m.variants[0]});
  if(chart){target.append(chart);$('bars').className='compact-values'+(chart.pmbRows?'':' values-in-chart');}
  else {$('bars').className=labs[m.n]?'compact-values':'';}
  $('result').textContent=interpretation;
}
function renderModel(num){
  const panel=$('model'), model=labs[num];
  panel.replaceChildren(); panel.hidden=!model; if(!model)return;
  const node=(tag,txt)=>Object.assign(document.createElement(tag),{textContent:txt});
  const h=node('h3',model.title), d=node('p',model.help), grid=node('div',''), out=node('div',''), chartArea=node('div','');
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
        out.replaceChildren(node('p',f.label+': masukkan nilai dalam batas yang ditampilkan.'));chartArea.replaceChildren();
        return;
      }
      values[f.key]=v;
    }
    const result=model.run(values), list=node('dl','');
    for(const [k,v] of result.lines)list.append(node('dt',k),node('dd',v));
    const visual=renderVisualization({module:modules.find(m=>m.n===num),state:values,computed:result});
    const shown=visual?.pmbRows&&result.lines.every(([k,v])=>visual.pmbRows.some(([l,t])=>l===k&&t===v));
    out.replaceChildren(...(shown?[]:[list]),node('p',result.note));
    chartArea.replaceChildren(); if(visual)chartArea.append(visual);
  };
  for(const el of elements){el.addEventListener('input',update);el.addEventListener('change',update);}
  panel.append(h,d);
  if(model.links){const list=node('ul','');for(const [text,href] of model.links){const item=node('li','');item.append(Object.assign(node('a',text),{href,target:'_blank',rel:'noopener'}));list.append(item);}panel.append(list);}
  panel.append(grid,chartArea,out);update();
}
let active=0, first=true;
function render(){
  active=modules.findIndex(m=>route(m)===location.hash.toLowerCase()); if(active<0)active=0;
  const m=modules[active];
  anchors.forEach((a,i)=>i===active?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  $('label').textContent='Pertemuan '+String(m.n).padStart(2,'0')+' · '+(active+1)+' dari '+modules.length;
  $('progress').style.width=((active+1)/modules.length*100)+'%';
  const current=anchors[active];
  if(nav.scrollWidth>nav.clientWidth)nav.scrollTo?.({left:current.offsetLeft-nav.clientWidth/2+current.offsetWidth/2,behavior:first?'auto':'smooth'});first=false;
  $('title').textContent=m.title; document.title='P'+String(m.n).padStart(2,'0')+' · '+m.title+' | PMB 102';
  chapterGuide(m.n);showPhoto('case',caseImage[m.n],contextCaption[m.n]);
  $('context').textContent=m.context; $('source').href=m.url; $('source').textContent='Buka sumber asli ↗';
  $('instruction').textContent=m.instruction; $('choiceLabel').textContent='Pilih tampilan atau skenario';
  option.replaceChildren(...m.variants.map(v=>Object.assign(document.createElement('option'),{textContent:v[0]})));
  $('takeaway').textContent=m.takeaway;
  $('interpretation').replaceChildren(...interpretationParts(interpretations[m.n]||''));
  $('interpretation').hidden=!interpretations[m.n];
  for(const [id,idx] of [['prev',active-1],['next',active+1]]){
    $(id).hidden=!modules[idx]; if(modules[idx]){$(id).href=route(modules[idx]);$(id+'-title').textContent=modules[idx].short;}
  }
  show(active);
  renderModel(m.n);
  showCompanions(m.n);
}
option.addEventListener('change',()=>show(active));
window.addEventListener('hashchange',()=>{if(location.hash==='#lab'||location.hash==='#simulasi')return;render();$('lab').scrollIntoView({block:'start'});});
$('hero-jump').addEventListener('click',e=>{e.preventDefault();$('lab').scrollIntoView({block:'start'});});
showPhoto('hero',cover);
render();
