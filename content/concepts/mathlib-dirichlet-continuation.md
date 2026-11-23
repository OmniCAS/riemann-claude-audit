## 陈述

在本站固定的 Mathlib 版本中，文件 `Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` 对每个 \(N\ge1\)（Lean 写作实例参数 `[NeZero N]`）与每个模 \(N\) 的 [[dirichlet-character|Dirichlet 特征]] \(\chi\)（本原与否均可）证明了下面几件事。记 \(L(s,\chi)\) 为 `DirichletCharacter.LFunction χ s`（[[mathlib-dirichlet-l-function]]）。

1. **延拓。** \(L(\cdot,\chi)\) 是 \(\mathbb C\to\mathbb C\) 的全函数，构造为 Hurwitz \(\zeta\) 函数的线性组合；当 \(\operatorname{Re}s>1\) 时它等于级数 \(\sum_{n\ge1}\chi(n)n^{-s}\)（`LFunction_eq_LSeries`）。若 \(\chi\neq1\)，它在 \(\mathbb C\) 上处处可微（`differentiable_LFunction`）；一般地，只要 \(s\neq1\) 或 \(\chi\neq1\)，它在 \(s\) 处可微（`differentiableAt_LFunction`）。模 1 时它就是 \(\zeta\)（`LFunction_modOne_eq`）。
2. **改变模数。** 若 \(M\mid N\)，\(\chi\) 是模 \(M\) 的特征，\(\chi_N\) 是它诱导的模 \(N\) 的特征，则在 \(\chi\neq1\) 或 \(s\neq1\) 时
\[
L(s,\chi_N)=L(s,\chi)\prod_{p\mid N}\bigl(1-\chi(p)p^{-s}\bigr)
\]
（`LFunction_changeLevel`；整除 \(M\) 的素数处因子等于 1）。
3. **完全 \(L\) 函数。** \(\Gamma\) 因子 `gammaFactor χ s` 对偶（even）特征是 \(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\)，对奇特征是 \(\Gamma_{\mathbb R}(s+1)\)。完全 \(L\) 函数 \(\Lambda(s,\chi)\)（`completedLFunction`）满足：若 \(s\neq0\) 或 \(N\neq1\)，则 \(L(s,\chi)=\Lambda(s,\chi)/\gamma_\chi(s)\)（`LFunction_eq_completed_div_gammaFactor`）。
4. **函数方程。** 若 \(\chi\) 本原，则对一切 \(s\)
\[
\Lambda(1-s,\chi)=N^{s-1/2}\,\varepsilon(\chi)\,\Lambda(s,\chi^{-1}),\qquad \varepsilon(\chi)=\frac{\tau(\chi)}{i^{\mathfrak a}\sqrt N},
\]
其中 \(\tau(\chi)\) 是 [[gauss-sum|Gauss 和]]，\(\mathfrak a\in\{0,1\}\) 按 \(\chi\) 偶、奇取值（`IsPrimitive.completedLFunction_one_sub`，`rootNumber`）。
5. **\(\operatorname{Re}s\ge1\) 上不为零。** 若 \(\chi\neq1\) 或 \(s\neq1\)，且 \(\operatorname{Re}s\ge1\)，则 \(L(s,\chi)\neq0\)（`LFunction_ne_zero_of_one_le_re`，在 `Mathlib/NumberTheory/LSeries/Nonvanishing.lean`）。

与教科书的写法相比有两处不同：Mathlib 的完全 \(L\) 函数不含因子 \(N^{s/2}\)，所以函数方程右边出现 \(N^{s-1/2}\)；奇特征的 \(\Gamma\) 因子取 \(\Gamma_{\mathbb R}(s+1)\)，与教科书的 \((N/\pi)^{(s+1)/2}\Gamma(\tfrac{s+1}2)\) 只差一个与 \(s\) 有关的指数因子。两者给出同一个[[functional-equation-dirichlet|函数方程]]。

## 直观理解

Mathlib 不是从级数出发、一步步延拓，而是先对 \(\mathbb Z/N\mathbb Z\) 上的任意函数 \(\Phi\) 用 Hurwitz \(\zeta\) 函数造出整个复平面上的 \(L(\Phi,s)\)，再取 \(\Phi=\chi\)。所以 `LFunction` 从一开始就是全函数，“延拓”这件事体现为定理 `LFunction_eq_LSeries`：它与级数在收敛域上相等。这也解释了为什么它与 `LSeries` 不同：`LSeries χ s` 是级数本身，在级数不收敛的 \(\operatorname{Re}s\le1\) 上按约定取 0。

第 3 条写成除法而不是乘法，是为了在 \(\Gamma\) 因子的极点上也成立。Lean 中 \(x/0=0\)，而 Mathlib 让 \(\Gamma\) 在极点 \(0,-1,-2,\dots\) 取值 0，于是 \(\Gamma_{\mathbb R}(-2n)=0\)（`Gammaℝ_eq_zero_iff`）。在这些点上除法给出 0；偶的非平凡特征，\(L\) 在这些点恰好有[[trivial-zeros|平凡零点]]，所以约定值与真值一致。唯一的例外是 \(N=1\)、\(s=0\)：\(\zeta(0)=-\tfrac12\neq0\)，而 \(\Lambda(0)/\Gamma_{\mathbb R}(0)\) 在 Lean 中等于 0。条件“\(s\neq0\) 或 \(N\neq1\)”排除的正是这一点。

## 例子

**模 4 的函数方程，在 \(s=1\) 处手算。** 设 \(\chi_{-4}\) 是模 4 的非平凡特征，本原、奇，实值，所以 \(\chi_{-4}^{-1}=\chi_{-4}\)，\(\mathfrak a=1\)，\(\gamma_\chi(s)=\Gamma_{\mathbb R}(s+1)\)。

- \(L(1,\chi_{-4})=1-\tfrac13+\tfrac15-\cdots=\tfrac\pi4\)，\(\Gamma_{\mathbb R}(2)=\pi^{-1}\Gamma(1)=\tfrac1\pi\)，所以 \(\Lambda(1,\chi_{-4})=\tfrac14\)。
- \(L(0,\chi_{-4})=-\tfrac14\sum_{a=1}^{4}a\,\chi_{-4}(a)=-\tfrac14(1-3)=\tfrac12\)，\(\Gamma_{\mathbb R}(1)=\pi^{-1/2}\Gamma(\tfrac12)=1\)，所以 \(\Lambda(0,\chi_{-4})=\tfrac12\)。
- \(\tau(\chi_{-4})=\sum_a\chi_{-4}(a)e^{2\pi ia/4}=i-(-i)=2i\)，\(\varepsilon(\chi_{-4})=\tfrac{2i}{i\cdot2}=1\)。

函数方程在 \(s=1\) 处要求 \(\Lambda(0,\chi_{-4})=4^{1/2}\cdot1\cdot\Lambda(1,\chi_{-4})=2\cdot\tfrac14=\tfrac12\)，与左边一致。

**除法形式的例外点。** 取 \(N=1\)，\(s=0\)：\(\Lambda(0)\) 是有限数，\(\Gamma_{\mathbb R}(0)\) 在 Lean 中为 0，所以 \(\Lambda(0)/\Gamma_{\mathbb R}(0)=0\neq\zeta(0)=-\tfrac12\)。取 \(N=2\) 的平凡特征 \(\chi_0\)，\(s=0\)：由第 2 条，\(L(0,\chi_0)=\zeta(0)(1-2^{0})=0\)，与除法给出的 0 一致，所以 \(N\neq1\) 时不需要排除 \(s=0\)。

## 在本问题中的作用

**末端只用这些事实。** 本站在 comparator 中核验的末端推导（[[endgame-reduction]]）只导入 Mathlib，用到的 \(L\) 函数事实全部来自上面几条：模 1 给出 \(\zeta\)、改变模数的 Euler 因子关系、\(L=\Lambda/\gamma_\chi\)、本原特征的函数方程 {{status:certified}}。它们连同 \(\zeta\) 的函数方程与 \(\Gamma\) 的性质，编号为[[standard-facts-m1-m10|标准事实 (M1)–(M10)]]。第 5 条不在本站的证明中；它对 \(\zeta\) 的形式 `riemannZeta_ne_zero_of_one_le_re`（同一文件）被归档中 RH 的第二条推导用到（[[rh-second-route]]）{{status:code-review}}。

**最终陈述只需要这一个文件。** 四个最终命题（[[statements-file]]）用到的 Mathlib 名字 `riemannZeta`、`DirichletCharacter`、`DirichletCharacter.LFunction`、`DirichletCharacter.IsPrimitive` 都可经由这个文件得到：它导入 `LSeries.ZMod`，后者导入 `LSeries.RiemannZeta`。归档的 `Statements.lean` 写的是 `import Mathlib`；社区仓库的一个合并请求说明，把这一行收窄为 `import Mathlib.NumberTheory.LSeries.DirichletContinuation`，定义一字不改。本站没有逐行核对社区版的文件 {{status:unverified}}。

**它决定了陈述的含义。** 最终陈述 (S2)–(S4) 中的 \(L(s,\chi)\) 就是这里的 `LFunction`：对一切特征定义，在带内是真正的解析延拓，而不是在 \(\operatorname{Re}s\le1\) 上取 0 的 `LSeries`（[[statement-faithfulness]]）。

## 常见误区

- **把 `LFunction` 与 `LSeries` 混为一谈。** 两者只在 \(\operatorname{Re}s>1\) 上相等；关于带内零点的陈述必须用 `LFunction`。
- **以为函数方程对一切特征成立。** Mathlib 只对本原特征陈述函数方程；非本原特征先用第 2 条换到诱导它的本原特征。
- **忽略平凡特征在 \(s=1\) 处的值。** 对每个 \(N\)，平凡特征的 \(L(\cdot,\chi_0)\) 在 \(s=1\) 有极点，`LFunction` 在那里的值只是约定值；最终陈述用“\(\chi\neq1\) 或 \(s\neq1\)”把这一点排除，不涉及它（[[statement-conventions]]）。

## 出处

- Mathlib（本站固定版本：提交 `0df444a360eaa60ab8c11dca51a86af692955474`，tag v4.33.1，与归档相同）：`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`（`LFunction`、`LFunction_eq_LSeries`、`differentiableAt_LFunction`、`differentiable_LFunction`、`LFunction_modOne_eq`、`LFunction_changeLevel`、`gammaFactor`、`completedLFunction`、`LFunction_eq_completed_div_gammaFactor`、`rootNumber`、`IsPrimitive.completedLFunction_one_sub`）；`Mathlib/NumberTheory/LSeries/Nonvanishing.lean`（`LFunction_ne_zero_of_one_le_re`、`riemannZeta_ne_zero_of_one_le_re`）；`Mathlib/NumberTheory/LSeries/ZMod.lean`（导入 `LSeries.RiemannZeta`）；`Mathlib/Analysis/SpecialFunctions/Gamma/Deligne.lean`（`Gammaℝ`、`Gammaℝ_eq_zero_iff`）。
- Davenport 2000（*Multiplicative Number Theory*）：本原特征的函数方程与根数；\(L(1,\chi_{-4})=\pi/4\)。
- 本仓库：`lean/Solution/Endgame.lean`（末端推导所用的引理）。
- 社区仓库（repo-community）合并请求 #8，<https://github.com/leanprover-community/riemann-hypothesis/pull/8>：把 `Statements.lean` 的导入收窄为 `Mathlib.NumberTheory.LSeries.DirichletContinuation`。
- 归档：`src/Statements.lean`（`import Mathlib`）；`src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean`（`Claim.zeta`）。
