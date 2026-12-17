import {lang,tr} from './i18n.js';
import {strip,tabs,bind} from './widgets.js';
import {renderMathText as math} from './markdown.js';
export function home(root,paths){
  const t=tr;
  root.innerHTML=`<div class="page erh-home">
    <div class="erh-hero">
      <div>
        <div class="erh-kicker">OPENAI · 384 <span>${t('课程更新','Course updated')} 2026.12.16</span></div>
        <h1>${t('黎曼猜想','The Riemann Hypothesis')}</h1>
        <h2>${t('开带内的零点为何都在这条线上？','Why must every zero in the strip lie on this line?')}</h2>
        <p>${t('把有理数域换成任意数域，素数换成素理想。OpenAI 第 384 组给出的定理说，每一个这样的 Dedekind ζ 函数，在开带内的零点都落在临界线上。','Replace the rationals by any number field and primes by prime ideals. The theorem in OpenAI family 384 puts every zero of its Dedekind zeta function in the open strip on the critical line.')}</p>
        <div class="erh-formula">${math(String.raw`\(\zeta_K(\rho)=0,\ \ 0<\Re\rho<1\) \(\Longrightarrow\ \Re\rho=\tfrac12\)`)}</div>
        <p>${t('取 K = ℚ 就得到经典黎曼猜想。真正困难的是反过来想，如果有一个零点偏离临界线，它会迫使素数怎样分布？','Taking K = ℚ recovers classical RH. The hard question runs in reverse. If one zero were off the line, what pattern would it force on the primes?')}</p>
        <div class="actions"><a class="button primary" href="#/openai/start">${t('从数域读起','Start with number fields')} →</a><a class="button" href="#/graph">${t('浏览证明图','Proof map')}</a></div>
      </div>
      <figure class="erh-plot">
        <figcaption>${t('试着移动一个假想零点的实部','Change the real part of a hypothetical zero')}</figcaption>
        <div data-output="beta" aria-live="polite">${strip(60)}</div>
        ${tabs('beta',[50,55,60,65],60,t('假想实部','Hypothetical real part'))}
      </figure>
    </div>
    <div class="erh-status"><b>${t('证明与核验','Evidence')}</b><span>${t('12 月 11 日版预印本附有 Lean 证明。Sutherland 对五个最终声明的独立检查均通过。本站比对了两个提交中的 1,087 个文件对象，未自行重跑内核。','The 11 December preprint is accompanied by Lean proofs. Sutherland reports successful checks of five final statements. This site compared 1,087 file objects across two commits without rerunning the kernel.')} <a href="#/openai/lean">${t('核验范围','Scope')} ↗</a></span></div>
    ${paths}
  </div>`;
  bind(root,'beta',strip);
}
