const vm=require('node:vm');
const {read}=require('./helpers.cjs');

class Node {
 constructor(tag='div'){
  this.tagName=tag.toUpperCase();this.attrs=new Map();this.textContent='';this.disabled=false;this.clicks=0;
  this.properties=new Map();this.style={setProperty:(key,value)=>this.properties.set(key,String(value))};
  this.listeners=new Map();
 }
 setAttribute(k,v){this.attrs.set(k,String(v));}
 getAttribute(k){return this.attrs.has(k)?this.attrs.get(k):null;}
 hasAttribute(k){return this.attrs.has(k);}
 removeAttribute(k){this.attrs.delete(k);}
 toggleAttribute(k,force){const on=force===undefined?!this.hasAttribute(k):!!force;if(on)this.setAttribute(k,'');else this.removeAttribute(k);return on;}
 addEventListener(k,fn){this.listeners.set(k,fn);}
 click(){if(this.disabled)return;this.clicks++;this.listeners.get('click')?.();}
 querySelector(){return null;}
 querySelectorAll(){return [];}
 closest(){return null;}
}
function makeContent(){
 const root=new Node('html'),body=new Node('body'),panel=new Node(),check=new Node('button');
 const native=new Node('button');native.textContent='Show Calculator';
 native.addEventListener('click',()=>{native.textContent=native.textContent==='Show Calculator'?'Hide Calculator':'Show Calculator';});
 let hasPanel=true,hasCheck=true,buttons=[native],proxy=null,logo=null;
 const notices=[];
 const byAttributes=(nodes,s)=>nodes.filter(el=>s.split(',').some(part=>{const m=part.trim().match(/^\[([^=\]]+)\]$/);return m&&el.hasAttribute(m[1]);}));
 panel.contains=el=>buttons.includes(el)||notices.includes(el);
 panel.querySelector=s=>{
  if(s==='button[data-km-calculator-toggle]')return buttons.find(el=>el.tagName==='BUTTON'&&el.hasAttribute('data-km-calculator-toggle'))||null;
  if(s==='[data-testid="exercise-check-answer"]')return hasCheck?check:null;
  return null;
 };
 panel.querySelectorAll=s=>{
  if(s==='button,[role="button"]')return buttons;
  if(s==='div,span,p')return notices;
  return byAttributes([...buttons,...notices],s);
 };
 const document={
  documentElement:root,body,
  querySelector:s=>{
   if(s==='[data-testid="content-library-content-panel"]')return hasPanel?panel:null;
   if(s==='[data-testid="exercise-check-answer"]')return hasCheck?check:null;
   if(s==='#km-floating-calculator')return proxy;
   if(s==='[data-testid="header-logo"] svg')return logo;
   if(s==='[data-testid="content-library-content-panel"] button[data-km-calculator-toggle]')return hasPanel?panel.querySelector('button[data-km-calculator-toggle]'):null;
   return null;
  },
  querySelectorAll:s=>byAttributes([...buttons,...notices],s),
  createElement:tag=>{const el=new Node(tag);el.remove=()=>{if(proxy===el)proxy=null;};return el;}
 };
 body.appendChild=el=>{proxy=el;};
 const changes=[];let load,observer;let observeOptions;const timers=new Map();let nextTimer=0;
 const chrome={storage:{local:{get:(key,cb)=>{load=cb;}},onChanged:{addListener:cb=>changes.push(cb)}}};
 const sandbox={document,chrome,
  MutationObserver:class{constructor(fn){observer=fn;}observe(target,options){observeOptions=options;}},
  setTimeout:fn=>{const id=++nextTimer;timers.set(id,fn);return id;},
  clearTimeout:id=>timers.delete(id),
  requestAnimationFrame:fn=>fn(),
  getComputedStyle:()=>({getPropertyValue:key=>key==='font-family'?'Fixture Sans':key==='font-size'?'14px':''})
 };
 const api=vm.runInNewContext(read('extension/content.js')+'\n({safe,mark,scan,markCalculatorUI,syncCalculatorProxy,syncLogoIcon});',sandbox);
 return {root,panel,native,api,notices,Node,
  load:settings=>load({settings}),
  external:(settings,area='local')=>changes.forEach(cb=>cb({settings:{newValue:settings}},area)),
  getProxy:()=>proxy,
  setButtons:value=>{buttons=value;},
  setPanel:value=>{hasPanel=value;},
  setCheck:value=>{hasCheck=value;},
  setLogo:value=>{logo=value;},
  mutate:()=>observer([]),
  pending:()=>timers.size,
  flush:()=>{for(const [id,fn] of [...timers]){timers.delete(id);fn();}},
  observerOptions:()=>observeOptions
 };
}
module.exports={makeContent,Node};
