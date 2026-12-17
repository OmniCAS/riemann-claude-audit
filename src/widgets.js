import {tr} from './i18n.js';
import {escapeHTML as e, renderMathText as math} from './markdown.js';
export function strip(beta){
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

export const tabs=(name,values,selected,label)=>`<div class="erh-tabs" role="group" aria-label="${label}">${values.map(n=>`<button type="button" data-${name}="${n}" aria-pressed="${n===selected}">${name==='beta'?'β = '+(n/100).toFixed(2):'p = '+n}</button>`).join('')}</div>`;
export function bind(root,key,draw){
  const buttons=root.querySelectorAll('[data-'+key+']');
  for(const button of buttons)button.addEventListener('click',()=>{
    for(const el of buttons)el.setAttribute('aria-pressed',String(button===el));
    root.querySelector('[data-output="'+key+'"]').innerHTML=draw(Number(button.dataset[key]));
  });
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

export function manifest(){
  return `<section class="erh-manifest"><h2>${tr('逐文件比对','Compare individual files')}</h2>
    <p>${tr('输入路径的一部分，例如 Rational.lean。每行可分别打开审计版和对照版。哈希相同只表示该文件内容相同。','Enter part of a path such as Rational.lean. Both revisions are linked. Matching hashes establish equality of file contents only.')}</p>
    <input data-lookup type="search" placeholder="Rational.lean" aria-label="${tr('查找文件','Find file')}">
    <p data-total role="status"></p><div data-rows></div>
    <a href="https://github.com/OmniCAS/riemann-claude-audit/blob/main/scripts/compare-384.py">${tr("复算脚本","Recheck script")} ↗</a> · <a href="./erh-384.json" download>${tr('下载完整比对清单','Download the full comparison')} ↓</a>
  </section>`;
}
export async function audit(root){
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
