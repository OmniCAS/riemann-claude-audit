// Canonical reading order. The dependency diagram uses its own order: two branches meet in 5.5 and 5.6.
export const ref = 'd8a83e95f2784780115951f4e26343f0de305676';
export const upstream = 'https://github.com/openai/math/blob/' + ref + '/';
export const manuscript = upstream+'preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/';
export const archive = 'https://github.com/OmniCAS/riemann-claude-audit/tree/archive/november-rh';
export const prefix = 'OAI.NumberTheory.ExtendedRiemannHypothesis.';
export const pathTo = (name,line=1) => '#/code-graph?m='+encodeURIComponent(name.includes('ComparatorChallenges.') || name.startsWith('OAI.') ? name : prefix + name)+'&L='+line;
export const pdf = page=>'#/paper/384?p='+page;
export const lesson = id=>'#/openai/'+id;
export const number = index=>String(index+1).padStart(2,'0');
export const syllabus = [
  ['start',1,'1.1','Rational',17,'从素数到素理想','From primes to prime ideals',
   '在高斯整数中分解 2、3 和 5。为什么取有理数域就回到经典 RH？','Factor 2, 3 and 5 in the Gaussian integers. Why do the rationals recover classical RH?'],
  ['proof',36,'5.5 · 5.6','Comparison.CriticalLine',22,'一位数字与两个相反的界','One digit and two conflicting bounds',
   '从三行矩阵预览整篇论文。上界对每一族成立，下界只需构造一族。','Read the argument through a three-row matrix. Every family obeys the upper bound. One family attains the lower bound.'],
  ['zeros',21,'3.4','Primes.Theorem',123,'零点怎样改变素数计数','How zeros affect prime counts',
   '从显式公式与共轭类出发，解释怎样把反例传到伽罗瓦扩张。','Use the explicit formula and conjugacy classes to carry a counterexample into a Galois extension.'],
  ['bands',20,'3.3','Primes.Excess',17,'在多个尺度上同时偏多','A simultaneous excess across scales',
   '平滑、选择频带，再删去端点。每一步会花掉多少误差余量？','Smooth, select bands and trim the endpoints. How much of the surplus survives each step?'],
  ['tensors',29,'4.2 · 4.3','Price.Tangent',308,'放置张量与阿代尔比较','Placed tensors and adelic comparison',
   '张量的因子放在哪里？比较无穷处的大小和有限处的整除信息。','Where are the factors placed? Compare size at infinity with divisibility at finite places.'],
  ['pressure',63,'9.2 → 5.5','Activation.Theorem',109,'从局部整除到算术上界','From divisibility to the arithmetic bound',
   '用压力的斜率读取幂次，再把次数限制转回标签的限制。','Read degrees from the slope of pressure, then transfer a degree constraint back to labels.'],
  ['digits',89,'13.2','Comparison.UnboundedGain',23,'两个进位与一位读数','Two carries and a digit',
   '如何让输出多透露一位，同时保住每个方向要求的重数？','Can the output reveal another digit while retaining the required multiplicities in every direction?'],
  ['assembly',91,'14.3 → 5.6','Comparison.UnboundedGain',32,'从角位移到几何下界','From angular displacement to the lower bound',
   '追踪种子、整数修正与组装，回到同一族上的矛盾。','Follow seeds, integer corrections and assembly back to a contradiction for the same family.'],
  ['consequences',1,'1.2','LFunction.CriticalStrip',37,'零点、极点与推论的边界','Zeros, poles and the limits of the corollary',
   '循环子群上的限制给出什么？从二次域算到 Artin 极点的可能位置。','What does restriction to cyclic subgroups tell us? Work from quadratic fields to possible Artin poles.'],
  ['lean',37,'1.1 · 1.2','Main',16,'在 Lean 中核对五个命题','Five statements in Lean',
   '沿最终声明检查解析延拓、非平凡零点、外部核验和版本差异。','Check continuation, nontrivial zeros, independent verification and version differences.'],
].map(([id,page,label,file,line,zh,en,z,e],index)=>({id,page,label,file,line,title:[zh,en],summary:[z,e],index}));
export const targets = [
  ['ERH','ExtendedRiemannHypothesis',110,'FormalConjectures',245,'extended_riemann_hypothesis','任意数域的 Dedekind ζ 延拓','Dedekind zeta continuation over every number field'],
  ['RH','ExtendedRiemannHypothesis',58,'Main',24,'riemannHypothesis','经典 ζ 的非平凡零点','Nontrivial zeros of classical zeta'],
  ['GRH','ExtendedRiemannHypothesis',81,'FormalConjectures',179,'generalized_riemann_hypothesis','本原 Dirichlet 特征','Primitive Dirichlet characters'],
  ['Hecke','HeckeArtin',66,'Main',30,'exists_heckeLFunction','有限阶特征，开带内全纯','Finite-order characters, holomorphic in the open strip'],
  ['Artin','HeckeArtin',102,'Main',38,'exists_artinLFunction','开带内零点和极点的位置','Location of zeros and poles in the strip']
];
export const nodes = [
 ['3.4','zeros',21,'反例传到正规闭包','Counterexample in the normal closure','若底域的 ζ 在开带内有零点，取平凡表示代入阶数不等式，顶域在同一点也有零点。函数方程把反例放在右半带。','Apply the order inequality to the trivial representation. A zero downstairs forces a zero upstairs. Reflection gives one in the right half of the strip.'],
 ['3.3','bands',20,'同一套频带','One system of bands','先固定充分大的合适素数 q。一次选择要让每个指定尺度的加权素数和都超过主项。几何构造只使用频带的形状。','Fix a sufficiently large suitable prime q. A single choice must give an excess at every required scale. Only the shape of the bands is used for the construction.'],
 ['4.2 · 4.3','tensors',29,'同一对泛函','Shared functionals','选择同一个全局泛函 H 和约化泛函 J。后续两个定理都计算同一个净增量。','Choose a global functional H and its reduction J. Both later theorems measure the same net increment.'],
 ['5.5','pressure',36,'所有构造的上界','Upper bound for all','重数 m 放大素数偏差。扣除低位预算后，任何合格构造的每输出净增量都至多为 o(1)。','Multiplicity m amplifies the prime excess. After deducting the low-digit allowance, every admissible family has gain at most o(1) per output.'],
 ['5.6','assembly',36,'一个构造的下界','Lower bound for one','不需要偏多不等式。对同一组数据和泛函，找到一族净增量至少为 cA − o(A) 的构造。','No excess inequality is needed. For the same data and functionals construct a family with gain at least cA − o(A).'],
 ['1.1','proof',37,'同一族上的矛盾','Contradiction','把 5.6 的构造代入 5.5，两边除以趋于无穷的 A，正的常数不可能小于等于零。取有理数域就得到 RH。','Insert the construction of 5.6 into 5.5. Divide by A and pass to the limit. A positive constant cannot be at most zero. Specialization to the rationals yields RH.'],
 ['1.2','consequences',1,'L 函数的推论','Consequences for L-functions','再用 3.4 控制 Artin 函数的阶数。线上极点并未被排除。','Apply 3.4 again to the orders of Artin functions. Poles on the line are still allowed.']
];
