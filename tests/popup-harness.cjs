const vm = require('node:vm');
const {read} = require('./helpers.cjs');

class Element {
  constructor(tag='div') {
    this.tagName=tag.toUpperCase();
    this.children=[];
    this.listeners=new Map();
    this.attrs=new Map();
    this.classes=new Set();
    this.classList={
      toggle:(key,force)=>{const on=force===undefined?!this.classes.has(key):Boolean(force); if(on)this.classes.add(key);else this.classes.delete(key);return on;},
      contains:key=>this.classes.has(key)
    };
    this.checked=false;
    this.disabled=false;
    this.value='';
    this.textContent='';
  }
  append(...children){for(const child of children){child.parentElement=this;this.children.push(child);}}
  setAttribute(key,value){this.attrs.set(key,String(value));}
  addEventListener(type,listener){if(!this.listeners.has(type))this.listeners.set(type,[]);this.listeners.get(type).push(listener);}
  dispatch(type){if(this.disabled)return;for(const listener of this.listeners.get(type)||[])listener({target:this});}
}
function makePopup(){
  const ids=['features','master','save-status','all','none','reset','exercise-width','width-value','hero','mode','count','meter'];
  const elements=Object.fromEntries(ids.map(id=>[id,Object.assign(new Element(),{id})]));
  new Element().append(elements['save-status']);
  for(const id of ['master','all','none','reset','exercise-width'])elements[id].disabled=true;
  const find=(el,id)=>el.id===id?el:el.children.map(child=>find(child,id)).find(Boolean);
  const document={
    querySelector:selector=>elements[selector.slice(1)]||null,
    querySelectorAll:selector=>selector==='#meter span'?elements.meter.children:[],
    createElement:tag=>new Element(tag),
    getElementById:id=>elements[id]||find(elements.features,id)||null
  };
  const writes=[],callbacks=[],listeners=[];
  let readCallback;
  const runtime={};
  const chrome={runtime,storage:{
    local:{get:(key,cb)=>{readCallback=cb;},set:(data,cb)=>{writes.push(JSON.parse(JSON.stringify(data.settings)));callbacks.push(cb);}},
    onChanged:{addListener:cb=>listeners.push(cb)}
  }};
  vm.runInNewContext(read('extension/popup.js'),{document,chrome});
  const finish=(cb,arg,error)=>{if(error)runtime.lastError={message:error};try{cb(arg);}finally{delete runtime.lastError;}};
  return {
    get:id=>document.getElementById(id),
    writes,
    pending:()=>callbacks.length,
    load:(settings,error)=>finish(readCallback,{settings},error),
    ack:error=>{if(!callbacks.length)throw Error('No pending write');finish(callbacks.shift(),undefined,error);},
    external:(settings,area='local')=>listeners.forEach(cb=>cb({settings:{newValue:settings}},area)),
    click:id=>document.getElementById(id).dispatch('click'),
    toggle:(id,value)=>{const el=document.getElementById(id);if(el.disabled)return;el.checked=value;el.dispatch('change');},
    width:value=>{const el=elements['exercise-width'];if(el.disabled)return;el.value=String(value);el.dispatch('input');}
  };
}
module.exports={makePopup};
