import {tr} from "./i18n.js";
import {renderMathText as math} from "./markdown.js";

const stages=()=>[
  [tr("反设","Hypothesis"),tr("一个零点偏离中线","An off-line zero"),
    tr("函数方程允许把零点移到中线右边。显式公式给出振荡项。需要控制相消，才能让偏差在许多取样区间同时保留下来。","The functional equation lets us work to the right of the line. The explicit formula gives oscillations. The next step controls cancellation across a family of sampling intervals."),2],
  ["3.3",tr("共用的频带","Common bands"),
    tr("选定一个充分大、完全分裂且上方素理想为主理想的素数 q。对每个充分大的 X，选出一套频带。在这套频带上，所需的各个缩放参数都看到同一个共轭类中的素数偏多。","Choose a sufficiently large completely split prime q with principal primes above it. For every sufficiently large X there is a band system in which all the required dilations see an excess of primes in the same conjugacy class."),2],
  ["4.2 → 5.5",tr("每一族的上界","Upper bound for every family"),
    tr("在变化的素数处得到的同余约束越多，留给输出精确值的增量就越小。用阿代尔比较把局部约束合在一起，得到每一个合格构造的净增量 e(T) 都至多为 o(1)。","Congruences at varying primes reduce the room for additional exact information. Adelic comparison combines the local constraints. The gain e(T) of every admissible construction is at most o(1)."),4],
  ["5.6",tr("构造一族的下界","Lower bound for one family"),
    tr("沿用同一套频带几何与同一对张量泛函。在固定的 q 处编码额外数字，找到一族合格构造。它的 e(T) 至少以正系数乘 A 的速度增长。","Keep the same band geometry and the same pair of tensor functionals. Encode additional digits at the fixed q. One admissible family has gain e(T) growing at least as fast as a positive constant times A."),5],
  ["1.1",tr("同一族上的矛盾","Contradiction for that family"),
    tr("把下界给出的那一族代入全称上界。两边同除以 A，右端趋于零，左端趋于一个正数。若二者允许换用不同的泛函，这一步就不成立。","Apply the universal upper bound to the family constructed for the lower bound. Divide by A. The right side tends to zero and the left to a positive constant. Changing functionals between the bounds would invalidate this step."),5]
];
function detail(i){
  const [name,title,reason,section]=stages()[i];
  return `<strong>${name} · ${title}</strong><p>${reason}</p><button type="button" data-scroll="sec-${section}">${tr("跳到正文","Read this step")} ↓</button>`;
}
export function argumentHTML(){
  return `<section class="erh-logic">
    <h2>${tr("矛盾出在哪里？","Where is the contradiction?")}</h2>
    <div class="erh-branches">${stages().map(([name,title],i)=>`<button type="button" data-stage="${i}" aria-pressed="${i===4}"><small>${name}</small>${title}</button>`).join('')}</div>
    <div class="erh-inequality">${math(String.raw`\(\underbrace{cA-o(A)}_{\text{5.6}}\ \le\ e(T)\ \le\ \underbrace{o(1)}_{\text{5.5}}\) \(\qquad c>0,\ A\to\infty\)`)}</div>
    <div aria-live="polite" data-reason>${detail(4)}</div>
  </section>`;
}
export function bindArgument(root){
  const buttons=root.querySelectorAll("[data-stage]");
  for(const button of buttons)button.addEventListener("click",()=>{
    for (const b of buttons)b.setAttribute("aria-pressed",String(b===button));
    root.querySelector("[data-reason]").innerHTML=detail(+button.dataset.stage);
  });
}
