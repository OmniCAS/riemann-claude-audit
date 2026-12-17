import {lang,tr as t} from './i18n.js';
import {escapeHTML as e,renderMarkdown,renderMathText as math} from './markdown.js';
import {syllabus,nodes,targets,lesson,pdf,pathTo,number,manuscript,upstream} from './course.js';
import {glossary} from './glossary.js';
import {audit,manifest} from './widgets.js';
import {card,wireLab} from './lab.js';
import {argumentHTML,bindArgument} from './erh-argument.js';
import practice from '../content/practice.json';
const raw=import.meta.glob('../content/{openai,en/openai}/*.md',{eager:true,query:'?raw',import:'default'});
const text=(id,locale=lang)=>raw['../content/'+(locale==='en'?'en/':'')+'openai/'+id+'.md'];
const outcome = (arr)=>t(...arr);
export const name = c=>outcome(c.title);
export const sectionHead=(title,sub='')=>`<div class="erh-kicker">OPENAI · 384</div><h1>${title}</h1>${sub?`<p class="erh-lead">${sub}</p>`:''}`;
const groups=()=>[t('问题与证明轮廓','Statement and strategy'),t('解析数论','Analytic number theory'),t('算术上界','Arithmetic bound'),t('几何下界','Geometric lower bound'),t('推论与核验','Consequences and checks')];
const entry = c=>`<a class="erh-entry" href="${lesson(c.id)}"><span>${number(c.index)}</span><div><strong>${name(c)}</strong><p>${outcome(c.summary)}</p></div><span>→</span></a>`;
export const paths = ()=>`<section class="erh-syllabus"><h2>${t('从哪里开始读？','Where to start')}</h2>
  <div class="paths">${[
    ['start','沿十章精读','Read the ten chapters','先在一个二次域里动手，再补上解析和几何两条线。','Start in a quadratic field and build the analytic and geometric arguments.'],
    ['proof','先看最后的矛盾','Start at the contradiction','比较定理 5.5 和 5.6，再倒查每项假设从何而来。','Compare Theorems 5.5 and 5.6, then trace each hypothesis back to its source.'],
    ['lean','从声明检查证明','Check the statements','对照五个最终命题，进入带行号与依赖的 Lean 源码。','Inspect the five targets, numbered sources and their imports.']
  ].map(([id,z,en,a,b])=>`<a href="${lesson(id)}"><strong>${t(z,en)} ↗</strong><p>${t(a,b)}</p></a>`).join('')}</div>
  <h2>${t('证明的两个支点','The two bounds')}</h2>
  ${[syllabus[5],syllabus[7]].map(entry).join('')}
  <div class="actions"><a class="button" href="#/book">${t('查看完整目录','Full contents')} →</a>
   <a href="https://atg.lookeng.cn/?lang=${lang}#/papers/384-1">${t('算术张量几何站 · 384','Arithmetic tensor geometry · 384')} ↗</a></div></section>`;
export function contents(root){
 root.innerHTML=`<section class="page reading">${sectionHead(t('从一条直线到两条界','From one line to two bounds'),t('默认熟悉复分析、初等代数数论与线性代数。每两章解决一个问题。先读第 2 章也可以，随时从图上补足依赖。','Assumes complex analysis, basic algebraic number theory and linear algebra. Each pair of chapters addresses one question. You can also start at chapter 2 and use the map to fill gaps.'))}
 <div class="actions"><a href="#/graph">${t('证明图','Proof map')} →</a><a href="#/list">${t('概念速查','Glossary')} →</a><a href="#/computations">${t('动手实验','Lab')} →</a></div>
 ${groups().map((g,i)=>`<section><h2>${'ⅠⅡⅢⅣⅤ'[i]}　${g}</h2>${syllabus.slice(i*2,i*2+2).map(entry).join('')}</section>`).join('')}</section>`;
}
const steps=(selected)=>syllabus.map(c=>`<a href="${lesson(c.id)}" ${selected===c.id?'aria-current="page"':''}><small>${number(c.index)}</small>${name(c)}</a>`).join('');
export const targetsHTML=()=>`<section class="targets"><h2>${t('五个题面与解答位置','Five challenges and their solutions')}</h2>
<p>${t('左侧简记只概括范围。分别打开题面和解答，逐项检查假设、量词和例外。','The summaries only indicate scope. Open each target and solution to compare hypotheses, quantifiers and exceptions.')}</p>
${targets.map(([key,challenge,start,file,line,symbol,z,en])=>`<div><strong>${key}</strong><span>${t(z,en)}<code>${symbol}</code></span>
<a href="${pathTo('ComparatorChallenges.'+challenge,start)}">${t('题面','Target')}</a><a href="${pathTo(file,line)}">${t('解答','Proof')} →</a></div>`).join('')}</section>`;
const exercise=(id)=>{
 const p=practice.find(x=>x.id===id);
 return !p?'':`<section class="exercise"><h2>${t('停下来算一算','Check your understanding')}</h2><p>${math(outcome(p.question))}</p>
 ${['hint','solution'].map((field,i)=>`<details><summary>${i?t('核对解答','Check the answer'):t('提示','Hint')}</summary><p>${math(outcome(p[field]))}</p></details>`).join('')}</section>`;
};
export function chapter(root,c){
 let {html,headings}=renderMarkdown(text(c.id));
 if(c.id==='start')html=html.replace('<p>{{SPLIT}}</p>',()=>card(c.id));
 if(['digits','tensors'].includes(c.id))html=html.replace('<h2 id="sec-5">',()=>card(c.id)+'<h2 id="sec-5">');
 const prev=syllabus[c.index-1],next=syllabus[c.index+1];
 root.innerHTML=`<div class="page erh-layout">
 <aside><a class="erh-kicker" href="#/book">${t('全书目录','Contents')} · ${number(c.index)} / 10</a><nav>${steps(c.id)}</nav></aside>
 <article class="article"><div class="crumb">${groups()[Math.floor(c.index/2)]}　/　${c.label}</div>
 <h1>${name(c)}</h1><p class="erh-lead">${outcome(c.summary)}</p>
 <div class="actions mini"><a href="${pdf(c.page)}">PDF · p. ${c.page}</a><a href="${pathTo(c.file,c.line)}">${t('相关 Lean 模块','Related Lean module')}</a><a href="#/graph?step=${[5,5,0,1,2,3,4,4,6,5][c.index]}">${t('在证明图中查看','Locate on map')}</a></div>
 ${c.id==='lean'?targetsHTML():c.id==='proof'?argumentHTML():''}
 <div class="prose">${html}</div>
 ${c.id==='lean'?manifest():exercise(c.id)}
 <nav class="erh-pager"><a href="${prev?lesson(prev.id):'#/book'}">← ${prev?name(prev):t('目录','Contents')}</a>
 <a href="${next?lesson(next.id):'#/papers'}">${next?name(next):t('论文与资料','Manuscript')} →</a></nav></article>
 <aside class="erh-outline"><h4>${t('本页提纲','On this page')}</h4>${headings.map(h=>`<button data-scroll="${e(h.id)}">${e(h.text)}</button>`).join('')}</aside></div>`;
 wireLab(root);
 if(c.id==='proof')bindArgument(root);
 if(c.id==='lean')audit(root);
 const active=root.querySelector('nav [aria-current]');
 if(active && active.parentElement.scrollWidth>active.parentElement.clientWidth)active.parentElement.scrollLeft=active.offsetLeft-active.parentElement.offsetLeft-10;
}
export function map(root,step){
 const selected=nodes[step]?step:5;
 const node=i=>`<button data-stage="${i}" ${i===selected?'aria-pressed="true"':'aria-pressed="false"'}><small>${nodes[i][0]}</small> ${t(nodes[i][3],nodes[i][4])}</button>`;
 root.innerHTML=`<div class="page proofmap">${sectionHead(t('证明如何合拢？','How does the proof close?'),t('点选一条命题，查看它用了什么、给下一步留下什么。箭头表示数学依赖。','Select a statement to see what it needs and supplies. Arrows represent mathematical dependence.'))}
 <div class="graph-body"><div class="flow">
 <div class="flow-col">${node(0)}<i>↓</i>${node(1)}</div>
 <div class="flow-col">${node(2)}</div>
 <svg viewBox="0 0 200 28" preserveAspectRatio="none" aria-hidden="true"><path d="M50 0V26 M150 0V26 M50 0L150 26 M150 0L50 26 M47 22L50 26L53 22 M147 22L150 26L153 22"/></svg>
 ${node(3)}${node(4)}
 <svg viewBox="0 0 200 28" preserveAspectRatio="none" aria-hidden="true"><path d="M50 0V10H150V0 M100 10V26 M97 22L100 26L103 22"/></svg>
 <div class="flow-col wide">${node(5)}<i>↓</i>${node(6)}</div>
 </div><aside class="mapdetail" aria-live="polite"></aside></div>
 <div class="formula">${math(String.raw`\( \underbrace{cA-o(A)}_{5.6} \ \le\ e(T) \ \le\ \underbrace{o(1)}_{5.5} \)`)} <small>c &gt; 0 · A → ∞</small></div>
 <p>${t('图中从 3.3 到 5.6 的箭头只传递频带的几何条件。算术上界还要使用素数偏多。两边都固定 H 与 J。','The arrow from 3.3 to 5.6 transfers only band geometry. The arithmetic upper bound also needs the prime excess. Both use the same H and J.')}</p></div>`;
 function show(i){
  const [label,id,page,z,en,desc,d]=nodes[i];
  for(const b of root.querySelectorAll('[data-stage]'))b.setAttribute('aria-pressed',String(i===Number(b.dataset.stage)));
  root.querySelector('.mapdetail').innerHTML=`<div class="erh-kicker">`+label+`</div><h2>${t(z,en)}</h2><p>${t(desc,d)}</p>
   <div class="actions"><a class="button primary" href="${lesson(id)}">${t('阅读推导','Derivation')} →</a><a href="${pdf(page)}">PDF · p. ${page}</a></div>`;
 }
 root.querySelectorAll('[data-stage]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.stage);show(i);history.replaceState(null,'','#/graph?step='+i)});
 show(selected);
}
export function lookup(root,query,id){
 const q=query.trim().toLowerCase();
 const contains=str=>q.split(/\s+/).every(word=>str.toLowerCase().includes(word));
 const hits=glossary.filter(([key,...s])=>id?id===key:contains(key+' '+s.join(' ')));
 const chapters=q&&!id?syllabus.filter(c=>contains(['OpenAI 384 ERH',c.id,c.label,...c.title,...c.summary,text(c.id,'zh'),text(c.id,'en')].join(' '))):[];
 const sourceHit=q&&contains('OpenAI 384 '+text('sources','zh')+text('sources','en'));
 const leanHits=targets.filter(row=>q&&contains(row.join(' ')));
 root.innerHTML=`<div class="page reading">${sectionHead(q?t('检索结果','Search results'):t('概念速查','Glossary'))}
 <form class="finder"><input type="search" aria-label="${t('关键词','Keywords')}" value="${e(query)}" placeholder="${t('试试 重数、Artin 或 5.6','Try multiplicity, Artin or 5.6')}"><button>${t('搜索','Search')}</button></form>
 ${chapters.map(entry).join('')}${leanHits.map(([, , ,file,n,s])=>`<p><a href="${pathTo(file,n)}">Lean · ${s} →</a></p>`).join('')}
 ${sourceHit?`<p><a href="#/papers">${t('文献与核验记录','Sources and checks')} ↗</a></p>`:''}
 ${hits.map(([key,ref,z,en,a,b])=>`<section class="definition"><h2>${t(z,en)}</h2><p>${t(a,b)}</p><a href="${lesson(ref)}">${name(syllabus.find(c=>c.id===ref))} →</a></section>`).join('')}
 ${!chapters.length&&!hits.length&&!leanHits.length&&!sourceHit?`<p>${t('没有匹配项。试试缩短关键词，或按模块名搜索 Lean 源码。','No matches. Try fewer words or search Lean modules by name.')} <a href="#/code-graph">Lean →</a></p>`:''}
 ${(q||id)?`<p><a href="#/list">${t('全部概念','All concepts')} →</a></p>`:''}</div>`;
}
export function papers(root){
 const {html}=renderMarkdown(text('sources'));
 root.innerHTML=`<article class="page reading"><div class="erh-kicker">OPENAI · 384 / 2026.12.11</div>
 <h1>The extended Riemann hypothesis for Dedekind zeta functions</h1>
 <div class="actions"><a class="button primary" href="${pdf(1)}">${t('逐页阅读','Read the paper')} · 145 pp.</a><a href="./research/erh.pdf" download>PDF ↓</a><a href="${manuscript}build/main.tex">TeX ↗</a><a href="${upstream}lean/docs/384.md">Lean ↗</a></div>
 <h2>${t('定位关键命题','Find a statement')}</h2><div class="indexgrid">${nodes.map(([key,id,n,z,en])=>`<a href="${pdf(n)}"><small>${key}</small> ${t(z,en)}<b>p. ${n}</b></a>`).join('')}</div>
 <div class="prose">${html}</div><p><a href="./research/LICENSE.txt">OpenAI · Apache 2.0</a> · <a href="${manuscript}">${t('原始版本','Original edition')} ↗</a></p></article>`;
}
