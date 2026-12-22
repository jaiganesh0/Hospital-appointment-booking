import {makeRecords,filter,validName,load} from '@/logic.js';
import {APP} from '@/config.js';
const $=id=>document.getElementById(id),el=(t,text)=>{const e=document.createElement(t);if(text!=null)e.textContent=text;return e};
const save=(k,v)=>{try{localStorage.setItem(APP.key+k,JSON.stringify(v))}catch{toast('Storage is full or blocked')}};
const get=(k,d)=>{try{return load(localStorage,APP.key+k,d)}catch{return d}};
let timer;function toast(m){$('toast').textContent=m;$('toast').className='on';clearTimeout(timer);timer=setTimeout(()=>$('toast').className='',2000)}
const added=get('added',[]),marks=new Set(get('marks',[])),f=get('filters',{});let page=0;
const rows=[...added,...makeRecords(APP.records,APP.cats,APP.stats)];
const fill=(id,list,all)=>{if(all)$(id).add(new Option(all,''));list.forEach(x=>$(id).add(new Option(x)))};
fill('cat',APP.cats,'All categories');fill('st',APP.stats,'All statuses');fill('nc',APP.cats);
$('q').value=f.q||'';$('cat').value=f.cat||'';$('st').value=f.st||'';$('bm').checked=!!f.bm;$('nm').value=get('draft','');
function render(){const q={q:$('q').value,cat:$('cat').value,st:$('st').value,bm:$('bm').checked};save('filters',q);
const t=performance.now(),out=filter(rows,q,marks),ms=(performance.now()-t).toFixed(1),pages=Math.max(1,Math.ceil(out.length/12));page=Math.min(page,pages-1);
$('info').textContent=`${out.length} results in ${ms} ms, page ${page+1} of ${pages}`;
$('stats').replaceChildren(...[['Total',rows.length],['Matching',out.length],['Bookmarked',marks.size]].map(([a,b])=>{const d=el('div',a+': ');d.append(el('strong',b));return d}));
$('list').replaceChildren(...out.slice(page*12,page*12+12).map(r=>{const li=el('li'),b=el('button',marks.has(r.id)?'★ Saved':'☆ Save');b.setAttribute('aria-pressed',marks.has(r.id));b.setAttribute('aria-label','Bookmark '+r.name);
b.onclick=()=>{marks.has(r.id)?marks.delete(r.id):marks.add(r.id);save('marks',[...marks]);toast('Bookmarks updated');render()};li.append(el('h3',r.name),el('p',r.cat+' · '+r.status),b);return li}))}
['q','cat','st','bm'].forEach(i=>$(i).addEventListener('input',()=>{page=0;render()}));
$('prev').onclick=()=>{page=Math.max(0,page-1);render()};$('next').onclick=()=>{page++;render()};
$('nm').oninput=()=>save('draft',$('nm').value);
$('f').onsubmit=e=>{e.preventDefault();const name=$('nm').value.trim();if(!validName(name)){$('err').textContent='Enter 2 to 40 letters';return}
const r={id:-Date.now(),name,cat:$('nc').value,status:APP.stats[0]};added.unshift(r);rows.unshift(r);save('added',added);$('nm').value='';save('draft','');$('err').textContent='';toast('Saved');render()};
const tabs=[...document.querySelectorAll('[role=tab]')];
function pick(n){tabs.forEach((t,i)=>{t.setAttribute('aria-selected',i===n);t.tabIndex=i===n?0:-1;$('p'+i).hidden=i!==n});if(n===2&&!$('wx').children.length)weather()}
tabs.forEach((t,i)=>{t.onclick=()=>pick(i);t.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=(i+d+tabs.length)%tabs.length;pick(n);tabs[n].focus()}}});
async function weather(){const box=$('wx');box.replaceChildren(...APP.cities.map(()=>{const l=el('li');l.className='skel';return l}));
try{const cards=await Promise.all(APP.cities.map(async([n,a,o])=>{const r=await fetch(`${APP.api}?latitude=${a}&longitude=${o}&current=temperature_2m,wind_speed_10m`,{signal:AbortSignal.timeout(8000)});if(!r.ok)throw new Error(r.status);const {current:c}=await r.json(),li=el('li');li.append(el('h3',n),el('p',`${c.temperature_2m} °C, wind ${c.wind_speed_10m} km/h`));return li}));box.replaceChildren(...cards)}
catch{box.replaceChildren(el('li','Weather is unavailable. Check the connection and press Refresh.'));toast('Could not load weather')}}
$('reload').onclick=weather;pick(0);render();