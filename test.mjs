import assert from 'node:assert/strict';
import {modules} from './modules.js';
class E {constructor(){this.children=[];this.attributes={};this.style={};this.selectedIndex=0;this.events={};}
append(...x){this.children.push(...x);}
replaceChildren(...x){this.children=x;this.selectedIndex=0;}
setAttribute(k,v){this.attributes[k]=v;}
removeAttribute(k){delete this.attributes[k];}
addEventListener(k,v){this.events[k]=v;}
scrollIntoView(){}
}
const ids=new Map();
globalThis.document={getElementById:k=>{if(!ids.has(k))ids.set(k,new E());return ids.get(k);},createElement:()=>new E(),createElementNS:()=>new E()};
globalThis.location={hash:'#p01'};
globalThis.window=new E();
await import('./app.js');
assert.deepEqual(modules.map(x=>x.n),[1,2,3,4,5,6,7,9,10,11,12,13,14,15]);
let checks=0;
for(const item of modules){
  location.hash='#p'+String(item.n).padStart(2,'0');window.events.hashchange();
  assert.equal(ids.get('title').textContent,item.title);
  assert.match(ids.get('source').href,/^https:/);
  const findLinks=node=>[...(node.href?[node]:[]),...node.children.flatMap(findLinks)];
  const choices=findLinks(ids.get('website-pendamping'));
  assert.equal(choices.length,3);
  assert.deepEqual(choices.map(a=>a.href.split('/').at(-2)).sort(),['tourcom','tourdev','tourism360']);
  assert.ok(choices.every(a=>a.rel==='noopener'&&a.target==='_blank'));
  const recommendation={1:'tourdev',9:'tourism360',10:'tourdev',11:'tourcom'}[item.n];
  if(recommendation) assert.equal(choices[0].href.split('/').at(-2),recommendation);
  for(const [i,v] of item.variants.entries()){
    const choice=ids.get('choice');choice.selectedIndex=i;choice.events.change();
    assert.equal(ids.get('result').textContent,v[2]);
    assert.deepEqual(ids.get('bars').children.map(x=>x.children[0].textContent),v[1].map((value,j)=>item.terms[j]+': '+value+item.unit));
    checks++;
  }
}
assert.equal(ids.get('next').hidden,true);
console.log(modules.length+' routes with companion sites and '+checks+' scenarios passed');

import {labs,validValue} from './calculators.js';
assert.deepEqual(Object.keys(labs).map(Number),[3,4,9,10,11,12,13,14,15]);
for(const model of Object.values(labs)){
  const defaults=Object.fromEntries(model.fields.map(f=>[f.key,f.value]));
  assert.ok(model.fields.every(f=>validValue(f,f.value)));
  const mutate=model.fields.flatMap(f=>f.options?f.options.map(([v])=>[f.key,v]):[[f.key,f.low],[f.key,f.high]]);
  for(const [k,v] of mutate){const result=model.run({...defaults,[k]:v});assert.ok(result.note);assert.ok(!JSON.stringify(result).match(/NaN|Infinity/));}
}
const calc=(v,p,n,f=600000)=>labs[10].run({fixed:f,variable:v,price:p,participants:n}).lines;
assert.deepEqual(calc(75000,150000,8).find(x=>x[0]==='Impas'),['Impas','Rp0']);
assert.match(calc(75000,0,8).find(x=>x[0].startsWith('Margin'))[1],/Tidak terdefinisi/);
assert.match(calc(75000,75000,8).at(-1)[1],/Tidak tercapai/);
assert.match(calc(75000,70000,8).at(-1)[1],/Tidak tercapai/);
assert.equal(validValue(labs[10].fields.at(-1),0),false);
assert.equal(validValue(labs[10].fields.at(-1),-1),false);
assert.equal(validValue(labs[9].fields.find(x=>x.key==='site'),-1),false);
assert.match(labs[11].run({reach:1,details:2,bookings:1}).note,/Periksa data/);
assert.match(labs[13].run({offered:0,booked:0,responded:0,satisfied:0,revisit:0}).lines[0][1],/Tidak terdefinisi/);
console.log('9 configurable models and edge cases passed');

import {caseImage,cover} from './imagery.js';
import {guides} from './guide.js';
import {renderVisualization} from './visualizations.js';
import {existsSync} from 'node:fs';
assert.ok(existsSync(new URL(cover.src,import.meta.url)));
assert.equal(Object.keys(guides).length,14);
for(const m of modules){
  assert.ok(guides[m.n]?.scene&&guides[m.n].learn&&guides[m.n].try&&guides[m.n].watch);
  const photo=caseImage[m.n];
  assert.ok(photo?.alt&&photo.author&&photo.licenseLink.startsWith('https'));
  for(const src of [photo.src,photo.small])assert.ok(existsSync(new URL(src,import.meta.url)));
  const model=labs[m.n];
  let chart;
  if(model){
    const state=Object.fromEntries(model.fields.map(x=>[x.key,x.value]));
    chart=renderVisualization({module:m,state,computed:model.run(state)});
  }else chart=renderVisualization({module:m,variant:m.variants[0]});
  assert.ok(chart?.children.length>=2,'Chart is missing for P'+m.n);
}
console.log('14 narrative guides, licensed photo sets and charts passed');
