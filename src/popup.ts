let current:Settings = { ...defaults };
let ready = false;
let saving = false;
let pending = false;
const root = document.querySelector<HTMLElement>('#features')!;
const master = document.querySelector<HTMLInputElement>('#master')!;
const saveStatus = document.querySelector<HTMLElement>('#save-status')!;
const all = document.querySelector<HTMLButtonElement>('#all')!;
const none = document.querySelector<HTMLButtonElement>('#none')!;
const reset = document.querySelector<HTMLButtonElement>('#reset')!;
const widthControl = document.querySelector<HTMLInputElement>('#exercise-width')!;
const widthValue = document.querySelector('#width-value')!;
const groups: [string, Feature[]][] = [
 ['Layout', ['navigation','footer','spacing']],
 ['Distractions', ['donations','comments','khanmigo','recommendations']],
 ['Visual noise', ['rewards','illustrations']]
];
const names = {navigation:'Navigation & exercise controls',footer:'Site footer',spacing:'Exercise sizing & spacing',donations:'Donation banners',comments:'Comments & discussions',khanmigo:'Khanmigo prompts',recommendations:'Recommendations',rewards:'Points & badges',illustrations:'Decorative illustrations'};
const symbols = {navigation:'▤',footer:'▁',spacing:'↕',donations:'♡',comments:'≡',khanmigo:'✧',recommendations:'↗',rewards:'☆',illustrations:'◈'};
function normalize(value?:Partial<Settings>) {
 const next = {...defaults};
 for (const key of (['enabled', ...features.map(([k])=>k)] as ('enabled'|Feature)[])) if (typeof value?.[key] === 'boolean') next[key] = value![key]!;
 next.exerciseWidth=normalizeWidth(value?.exerciseWidth);
 return next;
}
function message(text:string, error=false) {
 saveStatus.textContent=text;
 saveStatus.parentElement!.classList.toggle('error',error);
}
function render(){
 widthControl.value=String(current.exerciseWidth);
 widthValue.textContent=current.exerciseWidth+' px';
 widthControl.disabled=!ready||!current.enabled||!current.navigation;
 master.checked=current.enabled;
 master.disabled=!ready;
 root.classList.toggle('inactive',!current.enabled);
 document.querySelector('#hero')!.classList.toggle('paused',!current.enabled);
 document.querySelector('#mode')!.textContent=current.enabled?'Active':'Paused';
 const count=features.filter(([k])=>current[k]).length;
 document.querySelector('#count')!.textContent=current.enabled?count+' of '+features.length+' filters enabled':'Original interface restored';
 document.querySelectorAll('#meter span').forEach((el,i)=>el.classList.toggle('on',current.enabled&&i<count));
 for(const [key] of features){const input=document.getElementById(key) as HTMLInputElement;input.checked=current[key];input.disabled=!ready||!current.enabled;}
 all.disabled=none.disabled=!ready||!current.enabled;
 reset.disabled=!ready;
}
function save(){
 pending=true;
 render();
 if(saving)return;
 flush();
}
function flush(){
 if(!pending)return;
 pending=false;saving=true;message('Saving…');
 chrome.storage.local.set({settings:{...current}},()=>{
  const error=chrome.runtime.lastError;
  saving=false;
  if(pending){flush();return;}
  if(error){message('Could not save. Try again.',true);return;}
  message('Saved on this device');
 });
}
for(const [name,keys] of groups){
 const section=document.createElement('section');section.className='group';
 const heading=document.createElement('h3');heading.textContent=name;
 const list=document.createElement('div');list.className='group-list';
 for(const key of keys){
  const row=document.createElement('label');row.className='feature';
  const symbol=document.createElement('span');symbol.className='symbol';symbol.textContent=symbols[key];symbol.setAttribute('aria-hidden','true');
  const title=document.createElement('strong');title.textContent=names[key];
  const toggle=document.createElement('span');toggle.className='toggle';
  const input=document.createElement('input');input.type='checkbox';input.id=key;input.disabled=true;input.setAttribute('aria-label',names[key]);
  input.addEventListener('change',()=>{current[key]=input.checked;save();});
  const slider=document.createElement('span');slider.className='switch';toggle.append(input,slider);row.append(symbol,title,toggle);list.append(row);
 }
 section.append(heading,list);root.append(section);
}
for(const _ of features)document.querySelector('#meter')!.append(document.createElement('span'));
widthControl.addEventListener('input',()=>{current.exerciseWidth=normalizeWidth(Number(widthControl.value));save();});
master.addEventListener('change',()=>{current.enabled=master.checked;save();});
all.addEventListener('click',()=>{for(const [key] of features)current[key]=true;save();});
none.addEventListener('click',()=>{for(const [key] of features)current[key]=false;save();});
reset.addEventListener('click',()=>{current={...defaults};save();});
chrome.storage.onChanged.addListener((changes,area)=>{if(area==='local'&&changes.settings&&ready&&!saving&&!pending){current=normalize(changes.settings.newValue);render();}});
chrome.storage.local.get('settings',data=>{if(chrome.runtime.lastError){message('Could not load settings',true);return;}current=normalize(data.settings);ready=true;render();message('Saved on this device');});
