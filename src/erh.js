import {lang, tr} from './i18n.js';
import {escapeHTML as e, renderMarkdown, renderMathText as math} from './markdown.js';
import './erh.css';
import {argumentHTML, bindArgument} from './erh-argument.js';

const md=import.meta.glob(['../content/openai/*.md','../content/en/openai/*.md'], {eager:true,query:'?raw',import:'default'});
const source=(id,en=lang==='en')=>md['../content/'+(en?'en/':'')+'openai/'+id+'.md'];
const chapters=()=>[
  ['start',tr('从 RH 到数域','From RH to number fields'),tr('把素数换成素理想。手算高斯整数的欧拉因子，再回到有理数域。','Replace primes by prime ideals. Compute Euler factors in the Gaussian integers and specialize back to the rationals.')],
  ['proof',tr('一位数字与两个相反的界','One digit and two conflicting bounds'),tr('从偏离临界线的零点出发，经由共同频带、张量和重数，读懂定理 5.5 与 5.6。','Trace an off-line zero through common bands, tensors and multiplicity to Theorems 5.5 and 5.6.')],
  ['lean',tr('在 Lean 中核对五个命题','Five statements in Lean'),tr('追踪延拓和有理数域特化。对读两份外部审计，查阅两个提交之间的文件比对。','Check continuation and specialization. Read two external audits and compare files across two commits.')],
  ['compare',tr('与十一月路线对读','Compare the November approach'),tr('用模 7 和模 31 的分解看清非阿贝尔情形，再对照两种重数构造与后续的 project-zeros。','Factor a cubic modulo 7 and 31, compare two multiplicity constructions and place project-zeros in context.')],
  ['sources',tr('原文、核验与后续工作','Sources, checks and follow-up work'),tr('按问题选择原始论文、Lean 声明、独立检查和算术张量几何的先修章节。','Navigate the original paper, Lean statements, independent checks and the arithmetic tensor geometry prerequisites.')]
];
const href=id=>'#/openai/'+id;
const num=i=>String(i+1).padStart(2,'0');
export const erhTitle=id=>(chapters().find(x=>x[0]===id)||chapters()[0])[1];
export function erhNotice(id, archive=false){
  return `<div class="erh-context"><span>${archive?tr('十一月路线 · 旧版材料','November approach · Archive'):tr('十二月新主线 · OpenAI 384','December guide · OpenAI 384')}</span><a href="${href(id)}">${e(erhTitle(id))} →</a></div>`;
}

export function erhResults(q){
  if(!q.trim())return '';
  const terms=q.toLowerCase().split(/\s+/).filter(Boolean);
  const hits=chapters().filter(([id,title])=>{
    const text=('OpenAI 384 ERH '+title+' '+source(id,true)+' '+source(id,false)).toLowerCase();
    return terms.every(t=>text.includes(t));
  });
  return hits.length?`<section class="list-group erh-hits"><h2 class="group-title">OpenAI · 384</h2>${hits.map(([id,title])=>`<a class="row" href="${href(id)}">${e(title)} →</a>`).join('')}</section>`:'';
}

function strip(beta){
  const t=tr;
  const zeros=[14.134725,21.022040,25.010858];
  const Y=y=>222-6.5*y;
  const X=x=>48+244*x;
  const b=beta/100;
  const hypot=beta!==50;
  const mirror=x=>`<circle cx="${X(x)}" cy="${Y(8)}" r="5.3" fill="var(--surface)" stroke="var(--accent-2)" stroke-width="2.5"/>`;
  return `<svg viewBox="0 0 352 265" role="img" aria-label="${t('开带内前三个正虚部零点，铜色虚线演示反设','First three positive ordinates. Dashed copper segment for a hypothetical pair.')}">
    <rect x="48" y="27" width="244" height="195" fill="var(--accent-soft)" opacity=".55"/>
    ${[0,5,10,15,20,25,30].map(y=>`<path d="M48 ${Y(y)}H292" stroke="var(--line)"/><text x="38" y="${Y(y)+4}" text-anchor="end">${y}</text>`).join('')}
    <path d="M48 27V222H292V27" fill="none" stroke="var(--edge)"/>
    <path d="M170 27V222" stroke="var(--accent)" stroke-width="1.7"/>
    <text x="48" y="17">Im s</text><text x="170" y="17" text-anchor="middle" class="erh-mid">Re s = ½</text>
    ${zeros.map(y=>`<circle cx="170" cy="${Y(y)}" r="5" fill="var(--accent)"/><text x="181" y="${Y(y)+4}" class="erh-mid">${y.toFixed(4)}</text>`).join('')}
    ${hypot?`<path d="M${X(1-b)} ${Y(8)}H${X(b)}" stroke="var(--accent-2)" stroke-dasharray="3 3"/>${mirror(1-b)}${mirror(b)}<text class="erh-hyp" x="170" y="192" text-anchor="middle">${t('假想的一对零点','Hypothetical pair')}</text>`:''}
    <text x="48" y="241" text-anchor="middle">0</text><text x="170" y="241" text-anchor="middle">½</text><text x="292" y="241" text-anchor="middle">1</text><text x="301" y="226">Re s</text>
  </svg>
  <div class="erh-caption">${t('实心点取自','Solid dots from')} <a href="https://www.lmfdb.org/zeros/zeta/">LMFDB</a>${t('，只画前三个正虚部。',' (first three positive ordinates).')}</div>
  <p class="erh-readout">${hypot?t('空心点仅作反设。','Hollow dots are hypothetical. '):t('取临界线作基准。','Use the critical line as a baseline. ')}${t('当 x = 10²⁰ 时，幂次','At x = 10²⁰ the power ')} x<sup>β</sup> ${t('是 √x 的 ','equals ')}<strong>${(10**((beta-50)/5)).toLocaleString('en-US')}${t(' 倍',' × √x')}</strong>${t('，单项的尺度不决定整个和。','. Other terms can cancel it.')}</p>`;
}

const tabs=(name,values,selected,label)=>`<div class="erh-tabs" role="group" aria-label="${label}">${values.map(n=>`<button type="button" data-${name}="${n}" aria-pressed="${n===selected}">${name==='beta'?'β = '+(n/100).toFixed(2):'p = '+n}</button>`).join('')}</div>`;
function bind(root,key,draw){
  const buttons=root.querySelectorAll('[data-'+key+']');
  for(const button of buttons)button.addEventListener('click',()=>{
    for(const el of buttons)el.setAttribute('aria-pressed',String(button===el));
    root.querySelector('[data-output="'+key+'"]').innerHTML=draw(Number(button.dataset[key]));
  });
}

export function erhHome(root){
  const t=tr;
  root.innerHTML=`<div class="page erh-home">
    <div class="erh-hero">
      <div>
        <div class="erh-kicker">OPENAI · 384 <span>${t('导读更新','Guide updated')} 2026.12.16</span></div>
        <h1>${t('黎曼猜想','The Riemann Hypothesis')}</h1>
        <h2>${t('开带内的零点为何都在这条线上？','Why must every zero in the strip lie on this line?')}</h2>
        <p>${t('把有理数域换成任意数域，素数换成素理想。OpenAI 第 384 组给出的定理说，每一个这样的 Dedekind ζ 函数，在开带内的零点都落在临界线上。','Replace the rationals by any number field and primes by prime ideals. The theorem in OpenAI family 384 puts every zero of its Dedekind zeta function in the open strip on the critical line.')}</p>
        <div class="erh-formula">${math(String.raw`\(\zeta_K(\rho)=0,\ \ 0<\Re\rho<1\) \(\Longrightarrow\ \Re\rho=\tfrac12\)`)}</div>
        <p>${t('取 K = ℚ 就得到经典黎曼猜想。真正困难的是反过来想，如果有一个零点偏离临界线，它会迫使素数怎样分布？','Taking K = ℚ recovers classical RH. The hard question runs in reverse. If one zero were off the line, what pattern would it force on the primes?')}</p>
        <div class="actions"><a class="button primary" href="#/openai/start">${t('从数域读起','Start with number fields')} →</a><a class="button" href="#/openai/proof">${t('直接看证明','Go to the proof')}</a></div>
      </div>
      <figure class="erh-plot">
        <figcaption>${t('试着移动一个假想零点的实部','Change the real part of a hypothetical zero')}</figcaption>
        <div data-output="beta" aria-live="polite">${strip(60)}</div>
        ${tabs('beta',[50,55,60,65],60,t('假想实部','Hypothetical real part'))}
      </figure>
    </div>
    <div class="erh-status"><b>${t('证明与核验','Evidence')}</b><span>${t('12 月 11 日版预印本附有 Lean 证明。Sutherland 对五个最终声明的独立检查均通过。本站比对了两个提交中的 1,087 个文件对象，未自行重跑内核。','The 11 December preprint is accompanied by Lean proofs. Sutherland reports successful checks of five final statements. This site compared 1,087 file objects across two commits without rerunning the kernel.')} <a href="#/openai/lean">${t('核验范围','Scope')} ↗</a></span></div>
    <section class="erh-syllabus"><h2>${t('沿着 OpenAI 的证明读','Reading the OpenAI proof')}</h2>
    <p>${t('先弄清要证明的命题，再看同一族张量为何会被要求同时很大和很小。','Start with the exact claim. Then see why a single tensor family would have to be both large and small.')}</p>
    ${chapters().map(([id,title,note],i)=>`<a class="erh-entry" href="${href(id)}"><span>${num(i)}</span><div><strong>${e(title)}</strong><p>${e(note)}</p></div><span>→</span></a>`).join('')}</section>
    <div class="erh-archive"><h2>${t('回到原书与算术张量几何','The original book and arithmetic tensor geometry')}</h2>
      <p>${t('原书前十章可以补齐经典背景。其后的 theta 提升链、PDF 总稿和代码图记录的是十一月的工作。十二月的证明使用不同的张量构造。','Use the first ten chapters for classical background. The theta lifts, manuscript and code graph in the original book document the November work. The December proof uses a different tensor construction.')}</p>
      <div class="actions"><a href="#/book/part-problem">${t('经典背景','Classical background')}</a><a href="#/november">${t('十一月原站总览','November overview')}</a><a href="#/papers">${t('原稿与文献','Manuscripts')}</a><a href="https://atg.lookeng.cn/?lang=${lang==='en'?'en':'zh'}#/papers/384-1">${t('算术张量几何','Arithmetic tensor geometry')} ↗</a></div>
    </div>
  </div>`;
  bind(root,'beta',strip);
}

export function gaussian(p){
  const roots=Array.from({length:p},(_,i)=>i).filter(i=>(i*i+1)%p===0);
  const split=roots.length===2, ram=p===2;
  const ring=ram?String.raw`\(\mathbb F_2[\epsilon]/(\epsilon^2)\)`:split?String.raw`\(\mathbb F_{${p}}\times\mathbb F_{${p}}\)`:String.raw`\(\mathbb F_{${p*p}}\)`;
  const norm=split?p+' , '+p:String(ram?p:p*p);
  const factor=math(String.raw`\((1-${ram||split?p:p*p}^{-s})^{${split?'-2':'-1'}}\)`);
  return `<div class="erh-local"><div><small>${tr('模 p 的根','Roots mod p')}</small>${roots.join(', ')||tr('无根','None')}</div>
    <div><small>${tr('商环','Quotient')}</small>${math(ring)}</div>
    <div><small>${tr('素理想范数','Prime ideal norms')}</small>${norm}</div>
    <div><small>${tr('欧拉因子','Euler factor')}</small>${factor}</div></div>
    <p>${ram?tr('分歧。1 是二重根，只有一个范数为 2 的素理想。','Ramified. The root 1 is double. There is one prime ideal of norm 2.'):split?tr('分裂。两个不同的根给出两个素理想。','Split. Two distinct roots give two prime ideals.'):tr('惰性。多项式不可约，商环是一个含 p² 个元素的域。','Inert. The polynomial is irreducible and the quotient is a field with p² elements.')}</p>`;
}

function manifest(){
  return `<section class="erh-manifest"><h2>${tr('逐文件比对','Compare individual files')}</h2>
    <p>${tr('输入路径的一部分，例如 Rational.lean。每行可分别打开审计版和对照版。哈希相同只表示该文件内容相同。','Enter part of a path such as Rational.lean. Both revisions are linked. Matching hashes establish equality of file contents only.')}</p>
    <input data-lookup type="search" placeholder="Rational.lean" aria-label="${tr('查找文件','Find file')}">
    <p data-total role="status"></p><div data-rows></div>
    <a href="https://github.com/OmniCAS/riemann-claude-audit/blob/main/scripts/compare-384.py">${tr("复算脚本","Recheck script")} ↗</a> · <a href="./erh-384.json" download>${tr('下载完整比对清单','Download the full comparison')} ↓</a>
  </section>`;
}
async function audit(root){
  const el=root.querySelector('.erh-manifest');
  const total=el.querySelector('[data-total]');
  try{
    const r=await fetch('./erh-384.json');
    if(!r.ok)throw Error();
    const {files,before,after}=await r.json();
    if(![before,after].every(x=>/^[0-9a-f]{40}$/.test(x))||!Array.isArray(files))throw Error();
    const search=el.querySelector('[data-lookup]');
    function update(){
      const hits=files.filter(x=>x.path.toLowerCase().includes(search.value.toLowerCase().trim()));
      total.textContent=tr(`匹配 ${hits.length} 个文件，其中 ${hits.filter(x=>x.before!==x.after).length} 个有变化。${hits.length>8?'显示前 8 个。':''}`,`${hits.length} matches, ${hits.filter(x=>x.before!==x.after).length} changes. ${hits.length>8?'Showing the first 8.':''}`);
      el.querySelector('[data-rows]').innerHTML=hits.slice(0,8).map(x=>`<div><code>${e(x.path)}</code><br>${[before,after].map((rev,i)=>`<a href="https://github.com/openai/math/blob/${rev}/${e(x.path)}">${rev.slice(0,8)} ↗</a>`).join(' · ')}<small>${e(x.before.slice(0,10))} ${x.before===x.after?'=':'≠'} ${e(x.after.slice(0,10))}</small></div>`).join('');
    }
    search.addEventListener('input',update);update();
  }catch{total.textContent=tr('清单暂时无法加载，请刷新重试。','Could not load the comparison. Please refresh.');}
}

export function erhPage(root, id, resolve){
  const entries=chapters(),index=Math.max(0,entries.findIndex(x=>x[0]===id));
  const [page,title,note]=entries[index];
  const body=renderMarkdown(source(page),resolve);
  const widget=`<div class="erh-demo">${tabs('prime',[2,3,5,7,13,17],5,tr('选择素数','Select prime'))}<div data-output="prime" aria-live="polite">${gaussian(5)}</div></div>`;
  const step=(entry,i)=>`<a href="${href(entry[0])}" ${index===i?'aria-current="page"':''}><small>${num(i)}</small>${e(entry[1])}</a>`;
  root.innerHTML=`<div class="page erh-layout">
    <aside><a class="erh-kicker" href="#/">OPENAI · 384</a><nav>${entries.map(step).join('')}</nav>
      <a class="erh-old" href="#/november">${tr('十一月原书','November book')} ↗</a>
    </aside>
    <article class="article">
      <div class="crumbs"><a href="#/">${tr('总览','Overview')}</a> / ERH · ${num(index)} / 05</div>
      <h1>${e(title)}</h1><p class="erh-lead">${e(note)}</p>
      ${page==='proof'?argumentHTML():''}
      <div class="prose">${body.html.replace('<p>{{SPLIT}}</p>',()=>widget)}</div>
      ${page==='lean'?manifest():''}
      <nav class="erh-pager">${index?`<a href="${href(entries[index-1][0])}">← ${e(entries[index-1][1])}</a>`:`<a href="#/">← ${tr('总览','Overview')}</a>`}
      ${index+1<entries.length?`<a href="${href(entries[index+1][0])}">${e(entries[index+1][1])} →</a>`:`<a href="#/book">${tr('回到原书','Original book')} →</a>`}</nav>
    </article>
    <aside class="erh-outline"><h4>${tr('本页提纲','On this page')}</h4>${body.headings.map(h=>`<button data-scroll="${e(h.id)}">${e(h.text)}</button>`).join('')}</aside>
  </div>`;
  if(page==='start')bind(root,'prime',gaussian);
  if(page==='lean')audit(root);
  if(page==='proof')bindArgument(root);
  const active=root.querySelector('nav a[aria-current]');
  if(active.parentNode.scrollWidth>active.parentNode.clientWidth)active.parentNode.scrollLeft=active.offsetLeft-active.parentNode.offsetLeft-10;
}
