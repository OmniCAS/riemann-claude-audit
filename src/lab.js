import {tr as t} from './i18n.js';
import {gaussian,tabs,bind} from './widgets.js';
import {lesson} from './course.js';

export function carries(d,x,y){
  const n=4+27*d, target=n-297-81, z=((target-x-y)%243+243)%243;
  const u=[x,y,z];
  const rows=[3,4].map((j,i)=>{
    const b=3**j, o=2-i;
    const carry=(n-(i?54:0)-u.reduce((s,a)=>s+a%b,0))/b;
    const digits=u.map(a=>Math.floor(a/b)%3);
    return {j,carry,digits,residue:((carry-o)%3+3)%3};
  });
  return {n,target,u,whole:(target-x-y-z)/243,rows};
}
export function price(a){
  return {loss:Math.log(2/(1+2**(-a))),cost:Math.log(Math.hypot(1,2**a))};
}
export function card(id){
  if(id==='start')return `<div class="erh-demo">${tabs('prime',[2,3,5,7,13,17],5,t('选择素数','Select prime'))}<div data-output="prime" aria-live="polite">${gaussian(5)}</div></div>`;
  if(id==='tensors')return `<div class="erh-demo" data-sim="tensor"><h3>${t('二进位的损失有多大？','How large is the loss at 2?')}</h3>
  <p>${t('把单位距离的对角张量改成 diag(1, 2ᵃ)，归一化 λ = 1。实数处的范数在增长，损失会跟着无限增长吗？','Use the unit-distance diagonal tensor diag(1, 2ᵃ) with λ = 1. The real norm grows. Does the loss grow without bound?')}</p>
  <label>a <input type="range" data-a min="0" max="10" value="1"></label><div role="status"></div>
  <p>${t('上方的量趋近 log 2，下面的量却没有上限。全局不等式在这个例子里有余量。','The first quantity approaches log 2. The second is unbounded. This example has slack in the global inequality.')}</p></div>`;
  return `<div class="erh-demo" data-sim="digit"><h3>${t('调换三份读数','Redistribute the three shares')}</h3>
  <p>${t('令 y = 4 + 27d，固定 z₃ = 297 和 z₄ = 81。改变 d 或前两份，让第三份自动补足模 243 的余数。','Set y = 4 + 27d with z₃ = 297 and z₄ = 81. Change d or either of the first two shares. The third completes the residue modulo 243.')}</p>
  <div class="sliders">${[['d',2,2],['U₁',242,38],['U₂',242,37]].map(([label,max,v])=>`<label>${label} <input type="range" min="0" max="${max}" value="${v}"><output>${v}</output></label>`).join('')}</div>
  <div role="status"></div><button data-reset>${t('恢复书中例子','Restore example')}</button>
  <p>${t('整体进位保住整数等式。逐位进位只需在模 3 下读出。这个小模型只检验拆分恒等式。','The global carry restores an integer identity. Each digit carry only needs to be read modulo 3. This model tests the splitting identities alone.')}</p></div>`;
}
export function wireLab(root){
  bind(root,'prime',gaussian);
  for(const el of root.querySelectorAll('[data-sim]')){
    const inputs=[...el.querySelectorAll('input')];
    function update(){
      const target=el.querySelector('[role=status]');
      const values=inputs.map(input=>{if(input.nextElementSibling)input.nextElementSibling.value=input.value;return +input.value});
      if(el.dataset.sim==='digit'){
        const {n,target:w,u,whole,rows}=carries(...values);
        target.innerHTML=`<p>y = ${n}　 w = ${w} = ${u.join(' + ')} + (${whole}) × 243</p>
        <div class="scroll"><table><thead><tr><th>j</th><th>Cⱼ</th><th>${t('三份数字','Digits')}</th><th>(Cⱼ − oⱼ) mod 3</th></tr></thead>
        <tbody>${rows.map(({j,carry,digits,residue})=>`<tr><td>${j}</td><td>${carry}</td><td>${digits.join(' + ')} ≡ ${residue}</td><td>${residue}</td></tr>`).join('')}</tbody></table></div>`;
      }else{
        const a=values[0],{loss,cost}=price(a);
        target.innerHTML=`<p>a = ${a}　 T = diag(1, ${2**a})</p>`+
          [['log 2 − log(1 + 2⁻ᵃ)',loss],['½ log(1 + 4ᵃ)',cost]].map(([name,v])=>`<div class="bar"><span>${name}</span> <b>${v.toFixed(5)}</b><i style="width:${100*v/cost}%"></i></div>`).join('');
      }
    }
    el.addEventListener('input',update);update();
    el.querySelector('[data-reset]')?.addEventListener('click',()=>{inputs.forEach(i=>i.value=i.defaultValue);update()});
  }
}
export function lab(root){
  root.innerHTML=`<div class="page reading lab"><div class="erh-kicker">OPENAI · 384</div><h1>${t('三个可复算的例子','Three reproducible examples')}</h1>
    <p class="erh-lead">${t('选一组小参数，观察证明中各个量怎样变化。有限次计算只能检验例子。','Vary small parameters to see how the quantities in the proof behave. Each calculation checks a finite example.')}</p>
    ${[['start','高斯整数的欧拉因子','Gaussian Euler factors'],['tensors','局部损失与整体成本','Local loss and global cost'],['digits','进位和模数','Carries and moduli']].map(([id,z,e],i)=>`<section><h2>0${i+1}　${t(z,e)}</h2>${card(id)}<a href="${lesson(id)}">${t('回到对应章节','Read the chapter')} →</a></section>`).join('')}</div>`;
  wireLab(root)
}
