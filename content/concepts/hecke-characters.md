## 定义

数域 \(K\) 的 **Hecke 特征**（Hecke character）是理想元类群上的连续同态 \(\chi\colon C_K=\mathbb A_K^\times/K^\times\to\mathbb C^\times\)（[[adeles-ideles]]）；取值在单位圆上时称为酉的。它分解为局部分量之积 \(\chi=\prod_v\chi_v\)，几乎所有有限位上 \(\chi_v\) 在 \(\mathcal O_v^\times\) 上平凡（不分歧）。\(\chi\) 的**导子**是 \(\mathfrak f=\prod\mathfrak p^{a_{\mathfrak p}}\)，\(a_{\mathfrak p}\) 是使 \(\chi_{\mathfrak p}\) 在 \(1+\mathfrak p^{a}\) 上平凡的最小 \(a\)。对 \(\mathfrak p\nmid\mathfrak f\)，令 \(\chi(\mathfrak p)=\chi_{\mathfrak p}(\varpi_{\mathfrak p})\)，并乘性地延拓到与 \(\mathfrak f\) 互素的理想上。有限阶的 Hecke 特征恰是某个射线类群的特征。

酉的 \(\chi\) 的 **Hecke \(L\) 函数**是
\[
L(s,\chi)=\prod_{\mathfrak p\nmid\mathfrak f}\bigl(1-\chi(\mathfrak p)N(\mathfrak p)^{-s}\bigr)^{-1},\qquad\operatorname{Re}s>1 .
\]
\(\chi=1\) 时它是 **Dedekind zeta 函数** \(\zeta_K(s)=\sum_{\mathfrak a}N(\mathfrak a)^{-s}\)。

定理（Hecke）。补上无穷位的 Gamma 因子与 \((|d_K|N\mathfrak f)^{s/2}\) 后，\(\Lambda(s,\chi)\) 延拓为 \(\mathbb C\) 上的亚纯函数，只在 \(\chi=|\cdot|^{it}\) 时有极点，并满足 \(\Lambda(s,\chi)=W(\chi)\Lambda(1-s,\bar\chi)\)，\(|W(\chi)|=1\)。

命题。(a) \(K=\mathbb Q\) 时，有限阶 Hecke 特征与本原 [[dirichlet-character|Dirichlet 特征]]一一对应，\(\chi(p)\) 就是 Dirichlet 特征在 \(p\) 处的值。(b) 对数域的二次扩张 \(E/F\)，类域论的二次特征 \(\eta_{E/F}\) 是 \(F\) 的 Hecke 特征（[[global-class-field-theory]]），并且 \(\zeta_E(s)=\zeta_F(s)L(s,\eta_{E/F})\)；对交换域 \(E/\mathbb Q\)，\(\zeta_E\) 是 \(\operatorname{Gal}(E/\mathbb Q)\) 的特征对应的 Dirichlet \(L\) 函数之积（[[cyclotomic-fields]]）。(c)（Siegel–Klingen）设 \(F\) 全实，\(\chi\) 是有限阶 Hecke 特征，\(k\ge1\)，并且在每个实位上 \(\chi_v(-1)=(-1)^k\)。则 \(L(1-k,\chi)\) 是 \(\mathbb Q(\chi)\) 中的非零数。

## 证明

定理的证明见出处：可以用 theta 函数的变换公式，也可以用理想元上的 Poisson 求和。(a)：由 \(C_{\mathbb Q}\cong\mathbb R_{>0}\times\widehat{\mathbb Z}^\times\)，有限阶特征在 \(\mathbb R_{>0}\) 上平凡，经某个 \((\mathbb Z/N)^\times\) 分解。(b)：比较 \(\mathfrak p\) 处的 Euler 因子。\(\mathfrak p\) 在 \(E\) 中分裂时左边是 \((1-N\mathfrak p^{-s})^{-2}\)，惯性时是 \((1-N\mathfrak p^{-2s})^{-1}=(1-N\mathfrak p^{-s})^{-1}(1+N\mathfrak p^{-s})^{-1}\)，分歧时是 \((1-N\mathfrak p^{-s})^{-1}\)，分别对应 \(\eta(\mathfrak p)=1,-1,0\)。(c) 的证明见出处。∎

## 例子

\(E=\mathbb Q(\zeta_{12})=\mathbb Q(\sqrt{-1},\sqrt{-3})\)，\(F=\mathbb Q(\sqrt3)\)，\(\eta=\eta_{E/F}\)。由 (b)，
\[
\zeta_E=\zeta\,L(s,\chi_{-4})L(s,\chi_{-3})L(s,\chi_{12}),\qquad\zeta_F=\zeta\,L(s,\chi_{12}),\qquad L_F(s,\eta)=L(s,\chi_{-4})L(s,\chi_{-3}).
\]
核对一个 Euler 因子：\((12/5)=-1\)，\(5\) 在 \(F\) 中惯性，\(N\mathfrak p=25\)；\(5\) 模 \(12\) 的阶是 \(2\)，所以 \(\mathfrak p\) 在 \(E\) 中分裂，左边的因子是 \((1-25^{-s})^{-1}\)；右边是 \((1-5^{-s})^{-1}(1+5^{-s})^{-1}\)，因为 \(\chi_{-4}(5)=1\)，\(\chi_{-3}(5)=-1\)。负整数处的值用 \(L(1-k,\chi)=-B_{k,\chi}/k\) 计算（[[dirichlet-l-function]]）：
\[
L_F(0,\eta)=\tfrac12\cdot\tfrac13=\tfrac16,\quad\zeta_F(-1)=\bigl(-\tfrac1{12}\bigr)(-2)=\tfrac16,\quad L_F(-2,\eta)=\bigl(-\tfrac12\bigr)\bigl(-\tfrac29\bigr)=\tfrac19,\quad\zeta_F(-3)=\tfrac1{120}\cdot46=\tfrac{23}{60}.
\]
\(\eta\) 在 \(F\) 的两个实位上都是奇的，所以 (c) 适用于奇数 \(k\) 的 \(L_F(1-k,\eta)\) 与偶数 \(k\) 的 \(\zeta_F(1-k)\)，与上面的有理数一致。这些值进入 [[siegel-mass-formula]] 的例子。

## 在本问题中的作用

主线在三处用 Hecke 特征。其一，\(E\) 的 Weil 数据要一个分裂特征：\(E\) 的酉 Hecke 特征 \(\upsilon\)，满足 \(\upsilon(\bar x)=\upsilon(x)^{-1}\)，在有限部分为单位的理想元上等于 \(\prod_v\Phi_v(x)/|\Phi_v(x)|\)，限制到 \(E^+\) 上是 \(\eta_{E/E^+}\)。它是 Weil 意义下 \(A_0\) 型的特征；\(\chi_{\mathrm f}=\upsilon|\cdot|^{-1/2}\) 在 \(E^\times\) 上是代数的，它在 \(\alpha\) 处的值定出真空根 \(s_0\)（[[weil-data-e]]）。存在性只在 \(E\) 含 \(5040\) 次本原单位根、且每个单位根是 \(\delta/\bar\delta\)（\(\delta\) 为单位，\(\prod_v\Phi_v(\delta)=1\)）时证明，这对主线的 \(E\) 成立。其二，扭与给定权的特征都是 \(\mathrm U(1)\) 的自守特征，即 \(\mathrm U(1)(\mathbb A_E)\) 上在有理点上平凡的特征；给定权 \(e\) 与驯顺部分 \(\psi\)，只要公式 \(\prod_v u_v^{e(v)}\prod_w\psi_w(u)\) 在 \(\mathrm U(1)(E)\) 的整元（即单位根）上取 \(1\)，这样的特征就存在，并且只有有限个（[[chosen-places]]、[[sizes-of-data]]）。其三，\(L\) 值：定理 C 中出现 \(\mathrm U(1)\) 的特征的 Hecke \(L\) 值，它们是从 \(\mathrm U(1)\) 出发的 theta 提升的范数平方，扭与未扭的 \(L\) 值之比的高度控制每次提升的代价（[[character-lift-hecke-l]]、[[twisted-value-heights]]、[[critical-pairs]]）；交换恒等式的常数也含部分 \(L\) 值（[[exchange-identity]]）。这里用的是定理的弱形式：\(L\) 函数只对实的 \(s\) 处理，延拓到 \(s=1\)，在 \(\psi^2\ne1\) 时于 \([1,\infty)\) 上不为零；函数方程只对一类驯顺分歧的特征、在实的自变量上比较绝对值。命题 (c) 不用。

## 出处

- Neukirch 1999（Hecke 特征、Hecke \(L\) 级数及其函数方程）；Tate 1967（理想元上的证明，载于 Cassels–Fröhlich 1967）；Weil 1956（\(A_0\) 型特征）。
- Washington 1997（\(L(1-k,\chi)=-B_{k,\chi}/k\)，交换域的 Dedekind zeta 函数的分解）；Siegel 1970（全实域上 \(L\) 函数在负整数处的值的有理性）。
- Lean（提交 `72fead10`）：`Lib/ClassField/Global/CMSplittingCharacters.lean`（`New.nonempty_splittingChar`：分裂特征的存在）；`Lib/Weil/Construction/FiniteMultiplier.lean`（`New.chiFin`）；`Lib/ClassField/HeckeCharacter/AlgebraicValues.lean`（`New.WeilData.chiFinAlgebraic`、`New.WeilData.norm_map_chiFin`）；`Lib/ClassField/HeckeCharacter/Basic.lean`（`New.AutChar`、`New.AutChar.exists_hasWeight_of_prod_eq_one`、`New.AutChar.finite_setOf_hasWeight`）；`Lib/ClassField/HeckeL/ContinuationAtOne.lean`（`New.IsHeckeOfType.exists_analyticAt_one_eulerProd`、`New.IsHeckeOfType.eulerProd_ne_zero`）；`Lib/SiegelWeil/Tower/FunctionalEquation.lean`（实自变量上的函数方程）；`New/Derivatives/Field/WeilData.lean`（`New.Parameters.instWeilDataE`）。
- Liu，*The Rhythm of Primes*，附录 B.8，定理 B.18–B.19，第 464 页；§10.3，命题 10.10，第 43 页；§10.4，命题 10.14，第 45 页。
