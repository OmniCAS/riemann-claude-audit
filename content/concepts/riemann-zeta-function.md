## 定义

对 \(\operatorname{Re}s>1\)，**黎曼 \(\zeta\) 函数**（Riemann zeta function）由绝对收敛的 [[dirichlet-series|Dirichlet 级数]]定义：

\[
\zeta(s)=\sum_{n\ge1}n^{-s}\qquad(\operatorname{Re}s>1).
\]

它在 \(\operatorname{Re}s>1\) 上全纯，并且[[analytic-continuation|解析延拓]]为 \(\mathbb C\) 上的亚纯函数，唯一的极点是 \(s=1\) 处的单极点，留数为 1。在收敛域之外，“\(\zeta(s)\) 的值”一律指这个延拓的值。

**两种标准的延拓。**

1. 初等的延拓（到 \(\operatorname{Re}s>0\)）。对 \(\operatorname{Re}s>1\) 作分部求和，记 \(\{x\}\) 为小数部分：
\[
\zeta(s)=s\int_1^\infty\lfloor x\rfloor x^{-s-1}\,dx=\frac{s}{s-1}-s\int_1^\infty\{x\}\,x^{-s-1}\,dx .
\]
右端的积分对 \(\operatorname{Re}s>0\) 绝对收敛，所以右端给出 \(\operatorname{Re}s>0\) 上除 \(s=1\) 外全纯的延拓。由 \(\tfrac{s}{s-1}=1+\tfrac1{s-1}\) 直接读出极点与留数，并得到 Laurent 展开
\[
\zeta(s)=\frac1{s-1}+\gamma+O(s-1),\qquad \gamma=1-\int_1^\infty\{x\}x^{-2}\,dx ,
\]
其中 \(\gamma\) 是 [[euler-mascheroni-constant|Euler 常数]]。

2. Riemann 的 \(\theta\) 函数方法（到整个复平面）。令 \(\omega(x)=\sum_{n\ge1}e^{-\pi n^2x}\)。Poisson 求和给出 \(1+2\omega(1/x)=\sqrt x\,\bigl(1+2\omega(x)\bigr)\)，由此对 \(\operatorname{Re}s>1\) 有
\[
\Lambda(s):=\pi^{-s/2}\Gamma(s/2)\,\zeta(s)=\frac1{s(s-1)}+\int_1^\infty\bigl(x^{s/2}+x^{(1-s)/2}\bigr)\,\omega(x)\,\frac{dx}{x}.
\]
右端的积分是整函数，所以 \(\Lambda\)（[[completed-zeta|完全 \(\zeta\) 函数]]）在 \(\mathbb C\) 上亚纯，只在 \(s=0,1\) 有单极点，并且右端在 \(s\mapsto1-s\) 下不变。Mathlib 走的是同一条路：`riemannZeta` 定义为偶 [[hurwitz-zeta|Hurwitz \(\zeta\) 函数]]在参数 \(a=0\) 处的值，后者由 Jacobi \(\theta\) 函数的 Mellin 变换构造。

**基本性质。**

- **Euler 乘积**（[[euler-product]]）。对 \(\operatorname{Re}s>1\)，\(\zeta(s)=\prod_p(1-p^{-s})^{-1}\)，乘积绝对收敛，所以 \(\zeta(s)\neq0\)；取对数导数得 \(-\zeta'(s)/\zeta(s)=\sum_n\Lambda(n)n^{-s}\)，\(\Lambda\) 是 [[von-mangoldt-function|von Mangoldt 函数]]。
- **函数方程**（[[functional-equation-zeta]]）。对称形式 \(\Lambda(1-s)=\Lambda(s)\)；非对称形式（Mathlib 的写法，要求 \(s\notin\{0,-1,-2,\dots\}\) 且 \(s\neq1\)）
\[
\zeta(1-s)=2(2\pi)^{-s}\,\Gamma(s)\cos\!\bigl(\tfrac{\pi s}{2}\bigr)\,\zeta(s).
\]
- **[[trivial-zeros|平凡零点]]**。\(\zeta(-2)=\zeta(-4)=\dots=0\)：在 \(s=-2n\)（\(n\ge1\)）处 \(\Gamma(s/2)\) 有极点而 \(\Lambda(-2n)=\Lambda(1+2n)\) 有限非零，所以 \(\zeta=\Lambda/\bigl(\pi^{-s/2}\Gamma(s/2)\bigr)\) 为零。\(s=0\) 不是零点。
- **[[critical-strip-line|临界带]]**。\(\zeta\) 在 \(\operatorname{Re}s\ge1\) 上没有零点（[[zeta-nonvanishing-re-one]]），由函数方程在 \(\operatorname{Re}s\le0\) 上只有平凡零点。其余的零点称为**非平凡零点**，都在开带 \(0<\operatorname{Re}s<1\) 内，关于实轴（因为 \(\zeta(\bar s)=\overline{\zeta(s)}\)）与直线 \(\operatorname{Re}s=\tfrac12\)（因为函数方程）对称。[[riemann-hypothesis|黎曼猜想]]断言它们都在这条直线上。

## 直观理解

Dirichlet 级数把整数的乘法结构变成函数：算术基本定理就是 Euler 乘积，素数的分布就藏在 \(-\zeta'/\zeta=\sum\Lambda(n)n^{-s}\) 的奇点里。\(-\zeta'/\zeta\) 在 \(s=1\) 处有留数 \(+1\) 的极点，在阶为 \(m_\rho\) 的零点 \(\rho\) 处有留数 \(-m_\rho\) 的极点；把 \(\sum_{n\le x}\Lambda(n)\) 写成 Perron 积分并左移积分线，极点 \(s=1\) 给出主项 \(x\)，每个零点给出一项 \(-m_\rho x^\rho/\rho\)。所以“零点的实部不超过 \(\tfrac12\)”与“素数计数的误差不超过 \(x^{1/2+\varepsilon}\)”是同一件事的两面（[[explicit-formula|显式公式]]）。

函数方程说明 \(\zeta\) 只有“一半”是新信息：\(\operatorname{Re}s>1\) 由级数控制，\(\operatorname{Re}s<0\) 由反射控制，难点全在临界带里。由对称性，“\(\operatorname{Re}s>\tfrac12\) 上没有零点”已经等价于黎曼猜想；这份开发正是证明右半平面形式，再用函数方程反射。

## 例子

**\(\zeta(2)=\pi^2/6\)。** 这是 Basel 问题；Mathlib 中是 `riemannZeta_two` {{status:mathlib}}。与 Euler 乘积合起来，\(\prod_p(1-p^{-2})=6/\pi^2\)，即两个“随机”整数互素的概率。

**\(\zeta(0)=-\tfrac12\)。** 在 \(s=0\) 附近，\(\Lambda(s)=\Lambda(1-s)\) 的主部来自 \(s=1\) 处的极点：\(\Lambda(s)\sim\tfrac{1}{(1-s)-1}=-\tfrac1s\)；而 \(\pi^{-s/2}\Gamma(s/2)\sim\tfrac2s\)。两者相除，\(\zeta(0)=(-\tfrac1s)/(\tfrac2s)=-\tfrac12\)。Mathlib 中是 `riemannZeta_zero` {{status:mathlib}}。

**\(\zeta(-1)=-\tfrac1{12}\)。** 在非对称函数方程中取 \(s=2\)：
\[
\zeta(-1)=2(2\pi)^{-2}\,\Gamma(2)\cos(\pi)\,\zeta(2)=\frac{2}{4\pi^2}\cdot1\cdot(-1)\cdot\frac{\pi^2}{6}=-\frac1{12}.
\]
一般地 \(\zeta(-k)=(-1)^kB_{k+1}/(k+1)\)（[[bernoulli-numbers|Bernoulli 数]]），Mathlib 中是 `riemannZeta_neg_nat_eq_bernoulli` {{status:mathlib}}。取 \(s=3\) 则 \(\cos(3\pi/2)=0\)，得到平凡零点 \(\zeta(-2)=0\)。这些值属于延拓，不是发散级数 \(1+2+3+\cdots\) 的“和”。

**极点。** \((s-1)\zeta(s)\to1\)（\(s\to1\)），Mathlib 中是 `riemannZeta_residue_one` {{status:mathlib}}；更精确地 \(\zeta(s)-\tfrac1{s-1}\to\gamma\)。

**\((0,1)\) 上没有实零点。** 对实数 \(0<s<1\)，交错级数 \((1-2^{1-s})\zeta(s)=\sum_{n\ge1}(-1)^{n-1}n^{-s}\) 的项单调递减，和在 \(1-2^{-s}\) 与 \(1\) 之间，是正数；而 \(1-2^{1-s}<0\)，所以 \(\zeta(s)<0\)。经典的 Landau 论证（假设对一切大 \(x\) 成立的单侧界）要用到这一点，主线论文 §2.1 也把它列为所用的经典事实之一。

**零点的规模。** 第一个非平凡零点约为 \(\tfrac12+14.1347\,i\)；虚部在 \((0,T]\) 内的非平凡零点个数为 \(\tfrac{T}{2\pi}\log\tfrac{T}{2\pi}-\tfrac{T}{2\pi}+O(\log T)\)（[[zero-counting-riemann-von-mangoldt]]）。这两条是经典结果，Mathlib 中没有 {{status:classical}}。

## 在本问题中的作用

- **最终陈述 (S1)。** 开发的第一个最终定理 `riemannHypothesis` 的类型是 Mathlib 的 `RiemannHypothesis`，其中的 \(\zeta\) 就是 Mathlib 的 `riemannZeta`（[[mathlib-riemann-hypothesis]]、[[final-statement-rh]]）。名字没有被重定义或遮蔽 {{status:code-review}}；这条定理在 Lean 内核下成立只有第三方报告 {{status:third-party}}。
- **末端推导。** 模 1 的唯一特征的 \(L\) 函数就是 \(\zeta\)（Mathlib 的 `LFunction_modOne_eq`）。于是深部陈述（[[deep-statement-every-character]]）取 \(N=1\) 给出“\(\zeta\) 在 \(\operatorname{Re}s>\tfrac12\)、\(s\neq1\) 上不为零”，再用函数方程把 \(\operatorname{Re}s<\tfrac12\) 的零点 \(\rho\) 反射为 \(1-\rho\)，得到 RH（[[rh-from-right-half-plane]]）。反射时要排除余弦因子的零点，它们恰好落在平凡零点与 \(s=0\) 上，而 \(\zeta(0)=-\tfrac12\neq0\)。这一推导本站用 comparator 核验过（`RHAudit.rh_of_right` 与 `RHAudit.endgame_riemannHypothesis`）{{status:certified}}；它以深部陈述为假设，不检查深部陈述本身。
- **解析归约。** \(\zeta\) 进入第一部的平滑 Chebyshev 函数 \(G(x)=\sum_{n\le x}\Lambda(n)(x/n-1)-x\log x+(1+\gamma)x\)（[[smoothed-chebyshev-functions]]）。它的 Mellin 变换是 \(-\zeta'(s)/\zeta(s)\cdot\tfrac{1}{s(s-1)}\) 减去 \(s=1\) 处的主部，所以在 \(s=1\) 处解析，极点恰好在 \(\zeta\) 的零点。减去的 \(x\log x-(1+\gamma)x\) 用到的正是上面的 Laurent 展开 {{status:paper}}。在归档里它是 `Formalism.Gz`（以及 `Deduction.G`）{{status:code-review}}；在层级函数 \(G_\Lambda\) 中它是权重为 1 的那一项（[[weighted-g-lambda]]）。

## 常见误区

- **Mathlib 在 \(s=1\) 也给 \(\zeta\) 一个值。** `riemannZeta` 是 \(\mathbb C\to\mathbb C\) 的全函数，在极点处取约定值 \(\zeta(1)=(\gamma-\log4\pi)/2\approx-0.9769\)（`riemannZeta_one`，[[mathlib-junk-values]]）{{status:mathlib}}。因为它不为零（`riemannZeta_one_ne_zero`），陈述中的条件 \(s\neq1\) 是多余的；而 `riemannZeta_ne_zero_of_one_le_re` 这样的引理连 \(s=1\) 也成立，那只是约定值的性质，不是数学内容。
- **“零点”包括平凡零点。** 在 Mathlib 里 \(\{s:\ \texttt{riemannZeta}\ s=0\}\) 包含 \(-2,-4,-6,\dots\)；陈述 RH 时必须把它们排除，否则命题为假。Mathlib 写作 \(\neg\exists n\in\mathbb N,\ s=-2(n+1)\)，\(n=0\) 对应 \(-2\)。\(s=0\) 不必排除，因为它不是零点。
- **零点的重数。** RH 只关心零点的位置；零点计数 \(N(T)\) 按重数计。窗口判据中零点以“阶数乘权重”的方式进入留数，阶数为 0 时那一项消失。
- **级数只在 \(\operatorname{Re}s>1\) 收敛。** 在 Mathlib 中，`LSeries` 在级数不收敛处取 0，不是延拓；最终陈述用的是 `riemannZeta`（以及 `DirichletCharacter.LFunction`），不是 `LSeries`。
- **临界带是开带。** 边界线 \(\operatorname{Re}s=0,1\) 上没有零点，这是素数定理级别的事实，不是定义。

## 出处

\(- E\). C. Titchmarsh, *The Theory of the Riemann Zeta-Function*, 2nd ed., revised by D. R. Heath-Brown, Oxford 1986（Titchmarsh 1986）：延拓与函数方程、\(\operatorname{Re}s=1\) 上不为零；第一个零点的数值。
- Davenport 2000（*Multiplicative Number Theory*）：\(\theta\) 函数与函数方程、\(N(T)\)。
- Washington 1997（*Introduction to Cyclotomic Fields*）：\(\zeta(1-n)\) 与 Bernoulli 数。
- Mathlib（本站固定版本：提交 `0df444a360eaa60ab8c11dca51a86af692955474`，tag v4.33.1）：`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`（`riemannZeta`、`riemannZeta_zero`、`riemannZeta_neg_two_mul_nat_add_one`、`riemannZeta_one_sub`、`zeta_eq_tsum_one_div_nat_cpow`、`riemannZeta_residue_one`）；`Mathlib/NumberTheory/LSeries/HurwitzZetaEven.lean`（由 Jacobi \(\theta\) 函数的 Mellin 变换构造）；`Mathlib/NumberTheory/LSeries/HurwitzZetaValues.lean`（`riemannZeta_two`、`riemannZeta_neg_nat_eq_bernoulli`）；`Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean`（`riemannZeta_one`、`riemannZeta_one_ne_zero`）；`Mathlib/NumberTheory/EulerProduct/DirichletLSeries.lean`（`riemannZeta_eulerProduct_tprod`）；`Mathlib/NumberTheory/LSeries/Nonvanishing.lean`（`riemannZeta_ne_zero_of_one_le_re`）；`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`（`LFunction_modOne_eq`）。
- 主线论文（paper-adriazola-route）§2.1（\(G\) 的定义 (2.1)、Mellin 变换 (2.3)–(2.4) 与所用的四条经典事实）、§2.6（显式公式与数值图）。
- 归档：`src/Statements.lean`、`src/Main.lean`；`src/Formalism/GammaFactorNonvanishing/RhOfRight.lean`（`Formalism.VW.rh_of_right`）；`src/Formalism/StatementOC.lean`（`Formalism.Gz`）；`src/Development/AutomorphicArithmetic/DedekindLFunctions/CharFamily.lean`（`Deduction.G`）。
- 本仓库：`lean/Solution/Endgame.lean`（`RHAudit.rh_of_right`、`RHAudit.endgame_riemannHypothesis`）、`lean/comparator/endgame.json`。
