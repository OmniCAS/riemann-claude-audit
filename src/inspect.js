import {tr as t} from './i18n.js';
import {escapeHTML as e} from './markdown.js';
import {name} from './reading.js';
import {syllabus, lesson, prefix, pathTo, upstream, pdf} from './course.js';
const url='./research/erh.pdf';
export async function reader(root,params){
 const p=Math.max(1,Math.min(145,parseInt(params.get('p'),10)||1));
 root.innerHTML=`<div class="readergrid"><aside><a href="#/papers">← ${t('论文与资料','Manuscript')}</a><h3>OpenAI · ERH</h3>
 <div class="readerchapters">${syllabus.map(c=>`<div><a data-p="${c.page}" href="${pdf(c.page)}">p.${c.page}</a><a href="${lesson(c.id)}">${name(c)}</a></div>`).join('')}</div></aside>
 <div class="readerhost"><p>${t('正在载入原文','Loading manuscript')}…</p></div></div>`;
 const host=root.querySelector('.readerhost');
 function mark(n){
  for (const b of root.querySelectorAll('[data-p]'))b.parentNode.classList.toggle('lit',Number(b.dataset.p)===n);
 }
 mark(p);
 const {mountPaperReader}=await import('./paper-reader.js');
 if(!host.isConnected)return;
 const viewer=mountPaperReader(host,{url,initialPage:p,onPage:n=>{
   if(!host.isConnected)return;
   mark(n);history.replaceState(null,'',pdf(n))
 },onOriginal:n=>window.open(url+'#page='+n,'_blank','noopener')});
 return ()=>viewer.destroy();
}
const fullName = m=>m.replace(prefix,'');
const moduleLink=(module,line=1)=>`<a href="${pathTo(module,line)}">${e(fullName(module))}</a>`;
async function get(name){
 const r=await fetch('./research/lean-'+name+'.json'); if(!r.ok)throw Error('Lean data');return r.json();
}
export async function code(root,params){
 const module=params.get('m')||prefix+'Main';
 const data=await get('index');
 if(!root.isConnected)return;
 if(!Object.hasOwn(data,module)){root.innerHTML=`<div class="page reading"><a href="#/code-graph">${t('未收录此模块，回到主声明','Unknown module. Return to Main.')}</a></div>`;return}
 const [chunk,lines,imports]=data[module];
 const deps=[...new Set(imports)];
 const line=Math.min(lines,Math.max(1,parseInt(params.get('L'),10)||(params.has('m')?1:16)));
 const path='lean/'+module.replaceAll('.','/')+'.lean';
 const reverse=Object.keys(data).filter(m=>data[m][2].includes(module));
 const links=arr=>arr.map(m=>moduleLink(m)).join('')||'—';
 const dependency=(arr,z,en)=>`<details ${arr.length&&arr.length<10?'open':''}><summary>${t(z,en)} · ${arr.length}</summary><div class="imports">${links(arr)}</div></details>`;
 root.innerHTML=`<div class="page explorer">
 <div class="erh-kicker">OPENAI · 384 / LEAN 4.34.1</div>
 <h1>${t('沿着导入关系读证明','Trace the imports')}</h1>
 <p>${t('1,081 个证明模块，另有两份题面。只显示本组内的直接 import，模块之间的箭头不代表定理调用。','1,081 proof modules and two challenge files. Only direct imports within this set are shown. Import edges do not imply theorem use.')}</p>
 <div class="actions mini"><a href="#/openai/lean">${t('五个声明与核验','Targets and checks')}</a>${moduleLink(prefix+'Main',16)}${moduleLink(prefix+'FormalConjectures',245)}${moduleLink(prefix+'Rational',85)}<a href="${upstream+path}#L${line}" target="_blank" rel="noopener">GitHub ↗</a></div>
 <section class="codegrid"><aside><label>${t('按模块名检索','Find module')}<input type="search" data-find placeholder="Primes · Rational"></label><div class="matches"></div>
 <h3>${e(fullName(module))}</h3>
 ${dependency(deps,'导入以下模块','Imports')}${dependency(reverse,'被以下模块导入','Imported by')}
 </aside>
 <section><div class="codebar"><b>${e(fullName(module))}.lean</b> <form><label>L <input type="number" min="1" max="${lines}" value="${line}"></label> <button>↵</button></form></div><div class="codepane" tabindex="0"></div></section></section>
 <small>${t('逐文件核对后的原文，按需载入。点击行号可复制当前地址。','Verified source files load on demand. Select a line number to link to it.')} · <a href="./research/LICENSE.txt">OpenAI · Apache 2.0</a></small></div>`;
 const search=root.querySelector('[data-find]');
 function match(){
  const q=search.value.toLowerCase().trim().replaceAll('/','.').replace(/\.lean$/,'');
  const matches=q?Object.keys(data).filter(m=>m.toLowerCase().includes(q)):[];
  root.querySelector('.matches').innerHTML=q?`<small>${matches.length} ${t('个结果','results')}</small><div class="imports">${links(matches)}</div>`:'';
 }
 search.oninput=match;
 root.querySelector('.codebar form').onsubmit=ev=>{ev.preventDefault();location.hash=pathTo(module,+ev.target.querySelector('input').value)};
 const source=(await get(chunk))[module];
 if(!root.isConnected)return;
 const pane=root.querySelector('.codepane');
 const rows=source.trimEnd().split('\n');
 pane.innerHTML=`<pre>${rows.map((s,i)=>`<span ${line===i+1?'class="focus"':''}><a href="${pathTo(module,i+1)}">${i+1}</a> ${e(s)||' '}</span>`).join('')}</pre>`;
 const focus=pane.querySelector('.focus');
 if(focus)pane.scrollTop=focus.offsetTop-pane.clientHeight*.21;
}
