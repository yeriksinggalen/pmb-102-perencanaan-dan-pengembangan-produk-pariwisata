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
globalThis.document={getElementById:k=>{if(!ids.has(k))ids.set(k,new E());return ids.get(k);},createElement:()=>new E()};
globalThis.location={hash:'#p01'};
globalThis.window=new E();
await import('./app.js');
assert.deepEqual(modules.map(x=>x.n),[1,2,3,4,5,6,7,9,10,11,12,13,14,15]);
let checks=0;
for(const item of modules){
  location.hash='#p'+String(item.n).padStart(2,'0');window.events.hashchange();
  assert.equal(ids.get('title').textContent,item.title);
  assert.match(ids.get('source').href,/^https:/);
  for(const [i,v] of item.variants.entries()){
    const choice=ids.get('choice');choice.selectedIndex=i;choice.events.change();
    assert.equal(ids.get('result').textContent,v[2]);
    assert.deepEqual(ids.get('bars').children.map(x=>x.children[0].textContent),v[1].map((value,j)=>item.terms[j]+': '+value+item.unit));
    checks++;
  }
}
assert.equal(ids.get('next').hidden,true);
console.log(modules.length+' routes and '+checks+' scenarios passed');
