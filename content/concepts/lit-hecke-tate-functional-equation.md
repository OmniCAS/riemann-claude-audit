## 陈述

这一束是 Hecke \(L\) 函数的解析性质：亚纯延拓、函数方程与在 \(\operatorname{Re}s\ge1\) 上不为零，外加 Dirichlet \(L\) 函数在 \(s=1\) 处对数导数的经典估计（[[hecke-characters]]、[[log-derivative-l]]）。记 \(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\)。

| 条目 | 代码中的陈述 | 进入路线 | 判定 | 状态 |
|---|---|---|---|---|
| L14 \(s=1\) 处的对数导数 | 存在 \(C\)，使对每个模 \(q>1\) 的本原 Dirichlet 特征 \(\chi\)，\(\Bigl|\dfrac{L'}{L}(1,\chi)-\sum_{\rho}\dfrac1{1-\rho}\Bigr|\le C\log(3q)\)，\(\rho\) 取遍 \(0<\operatorname{Re}\rho<1\)、\(\lvert\operatorname{Im}\rho\rvert\le1\) 的零点（计重数） | B8 | 特殊情形（只在 \(s=1\)） | {{status:classical}} |
| L15 Hecke–Tate 函数方程 | \(E\) 为 CM 域，\(\Phi\) 为 CM 型，\(\chi\) 为酉 Hecke 特征，关于 \(\Phi\) 的无穷型 \(n\neq0\)，导子指数为 \(a\)。则 \(\chi\) 与 \(\chi^{-1}\) 的完全 \(L\) 函数 \(\Lambda,\Lambda'\) 是整函数，且 \(\Lambda(s)=\varepsilon_\infty(n)\,\varepsilon_{\mathrm{fin}}(\chi,a,s)\,\Lambda'(1-s)\) | B4；经 L19 | 特殊情形 | {{status:classical}} |
| L16 部分 \(\zeta\) 函数的函数方程 | \(F\) 全实，\(n=[F:\mathbb Q]\)，\(\mathfrak d\) 为差分，理想类 \(C,C'\) 满足 \(CC'=[\mathfrak d]\)。则部分 \(\zeta\) 函数 \(Z_C,Z_{C'}\) 满足 \(d_F^{s/2}\Gamma_{\mathbb R}(s)^nZ_C(s)=d_F^{(1-s)/2}\Gamma_{\mathbb R}(1-s)^nZ_{C'}(1-s)\) | 经 L19 | 忠实 | {{status:classical}} |
| L21 Hecke \(L\) 函数为整函数且在 \(1\) 处非零 | \(\chi\) 为数域 \(K\) 的酉 Hecke 特征。若 \(\chi\) 不是 \(\lvert\cdot\rvert^{it}\)，则 \(L(s,\chi)\) 延拓为整函数；若 \(\chi\neq1\)，则 \(L(s,\chi)\) 在 \(s=1\) 处连续且 \(L(1,\chi)\neq0\) | B8 | 忠实 | {{status:classical}} |
| L22 部分 Hecke \(L\) 函数 | 对有限素位集 \(T\)：若酉的 \(\chi\) 不是 \(\lvert\cdot\rvert^{it}\)，则去掉 \(T\) 中 Euler 因子的 \(L^T(s,\chi)\) 延拓为整函数，在 \(\operatorname{Re}s\ge1\) 上不为零；\((s-1)\zeta_K^T(s)\) 也延拓为整函数，在 \(\operatorname{Re}s\ge1\) 上不为零 | B5、B8 | 忠实 | {{status:classical}} |

### 与原陈述的差别

L15 只对 CM 域上关于一个 CM 型有非零无穷型的酉 Hecke 特征陈述，完全 \(L\) 函数的 Gamma 因子与根数按代码自己的定义取。函数方程对任意数域的任意 Hecke 特征成立，所以这是特殊情形；条件 \(n\neq0\) 排除了有极点的情形，结论里的“整函数”因此是对的。

L14 是 Dirichlet \(L\) 函数的经典展开 \(\frac{L'}{L}(s,\chi)=\sum_{\lvert\gamma-t\rvert\le1}\frac1{s-\rho}+O(\log q(\lvert t\rvert+2))\) 限制到 \(s=1\) 的情形，所以是特殊情形；\(L\) 函数是 Mathlib 的定义。L16 的类是宽理想类，所以只出现 \(\Gamma_{\mathbb R}(s)^n\)。L21 与 L22 是 Hecke \(L\) 函数的延拓定理与它在 \(\operatorname{Re}s=1\) 上的非零性，L22 只是去掉了有限个在 \(\operatorname{Re}s\ge1\) 上不为零的 Euler 因子。

## 例子

L16 在 \(F=\mathbb Q\) 时只有一个类，\(\mathfrak d=(1)\)，\(C=C'\)，\(Z_C=\zeta\)，等式就是 Riemann 的函数方程 \(\Gamma_{\mathbb R}(s)\zeta(s)=\Gamma_{\mathbb R}(1-s)\zeta(1-s)\)（[[functional-equation-zeta]]）。在 \(s=2\) 处验证：左边是 \(\pi^{-1}\Gamma(1)\cdot\tfrac{\pi^2}6=\tfrac\pi6\)；右边 \(\Gamma_{\mathbb R}(-1)=\pi^{1/2}\Gamma(-\tfrac12)=-2\pi\)，\(\zeta(-1)=-\tfrac1{12}\)，乘积也是 \(\tfrac\pi6\)。

L22 在 \(K=\mathbb Q\)、\(T=\{2\}\)、\(\chi=1\) 时说 \((s-1)(1-2^{-s})\zeta(s)\) 是整函数，在 \(\operatorname{Re}s\ge1\) 上不为零；它在 \(s=1\) 处的值是 \(\tfrac12\)。

## 在本问题中的作用

解析框架只用 Mathlib 中 Dirichlet \(L\) 函数的性质；这一束是几何核心另外需要的数域 \(L\) 函数。L14 是 theta 局部输入束 B8 的字段；选取辅助素数时，它把 \(\frac{L'}{L}(1,\chi)\) 与零点和 \(\sum_\rho\frac1{1-\rho}\) 相比较（[[log-derivative-l]]、[[tail-and-log-derivative]]）。L15 是非内窥束 B4 的一个字段，又与 L16 一起用来证明定制陈述 L19（[[lit-siegel-klingen-deligne-ribet]]）。L21、L22 进入 theta 局部输入束 B8，L22 也进入解析束 B5；这两个束里同时有 Rallis 内积公式与倍化方法，后者的公式中出现的正是部分 \(L\) 函数（[[rallis-inner-product-formula]]）。五条都在代码中无条件地证明，不用 \(O\)（[[literature-module]]）{{status:code-review}}。

## 出处

- Hecke 1918、1920（Hecke \(L\) 函数的延拓与函数方程）；Tate 1967（理想元上的证明与局部根数）；Neukirch 1999（部分 \(\zeta\) 函数的函数方程、Hecke \(L\) 级数）；Davenport 2000（\(\frac{L'}{L}\) 按零点的展开）；Landau 1918（\(\operatorname{Re}s=1\) 上不为零）。
- alpoge-lean-archive，文献模块（`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`）：
  - L14 `logDerivOne`；`GlobalTheory.Mem.An.LogDerOne`（`src/Development/AbelianVarietyTheory/PublishedTheorems/AutomorphicForms₂/LogDerOne.lean`），零点和 `zsum χ 0 1`（`…/Definitions/Foundations/RayPrimes.lean`）。
  - L15 `heckeTateFunctionalEquation'`；`GlobalTheory.Published.HeckeTateFunctionalEquation`（`…/PublishedTheorems/Divisors₂/HeckeTateFunctionalEquationCM.lean`），`IsCompletedL`（`…/BlockTheory/DivisorBase/CompletedLStripBounds.lean`）。
  - L16 `partial_zeta_functional_equation_of_literature`；`GlobalTheory.Published.PartialZetaFunctionalEquation`（`…/Divisors₂/PartialZetaFunctionalEquation.lean`）。
  - L21 `hecke_l_entire_and_nonzero_at_one_of_literature`；`GlobalTheory.Published.HeckeLEntireAndNonzeroAtOne`（`…/TwistedTraceFormula/HeckeLEntireAndNonzeroAtOne.lean`），`IsHeckeL`（`…/Definitions/Divisors/EntireEqOfHalfPlane.lean`）。
  - L22 `hecke_l_partial_continuation_of_literature`；`GlobalTheory.Published.HeckeLPartialContinuation`（`…/TwistedTraceFormula/HeckeLPartialContinuationHolds.lean`）。
