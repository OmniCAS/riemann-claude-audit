## 陈述

**广义黎曼猜想（GRH，Dirichlet L 函数的情形）。** 对每个 \(N\ge1\) 与每个模 \(N\) 的**本原** [[dirichlet-character|Dirichlet 特征]] \(\chi\)，[[dirichlet-l-function|\(L\) 函数]] \(L(s,\chi)\) 在临界带 \(0<\operatorname{Re}s<1\) 中的每个零点都满足 \(\operatorname{Re}s=\tfrac12\)。

\(N=1\) 时 \(\chi\) 是模 1 的特征，\(L(s,\chi)=\zeta(s)\)，这一条就是[[riemann-hypothesis|黎曼猜想]]。只看临界带，是因为带外的零点已经完全清楚：\(\operatorname{Re}s\ge1\) 上没有零点（[[l-nonvanishing-re-one]]），\(\operatorname{Re}s\le0\) 上只有由[[character-parity|奇偶性]]决定的平凡零点（[[trivial-zeros]]、[[completed-dirichlet-l-function]]），非本原特征另有虚轴上的零点（[[l-function-imprimitive-factors]]）。

**几种等价形式。** 下面是开发的四个最终命题，写成数学（Lean 原文见 `lean/Challenge/Final.lean`，其中 \(L\) 是 Mathlib 的 `DirichletCharacter.LFunction`）：

- **(S2) 半平面形式**（`DirichletLNonvanishingRightOfHalf`）：对一切 \(N\ge1\)、一切模 \(N\) 的 \(\chi\) 与一切 \(\operatorname{Re}s>\tfrac12\)，若 \(\chi\neq\mathbf 1_N\) 或 \(s\neq1\)，则 \(L(s,\chi)\neq0\)（[[final-statement-nonvanishing]]）。
- **(S3) 一切特征的临界线**（`DirichletLZerosOnLine`）：对一切 \(\chi\)，\(0<\operatorname{Re}s<1\) 且 \(L(s,\chi)=0\) 推出 \(\operatorname{Re}s=\tfrac12\)（[[final-statement-critical-line-all]]）。
- **(S4) 本原特征的临界线**（`PrimitiveDirichletLZerosOnLine`）：同上，加假设 `χ.IsPrimitive`（[[final-statement-critical-line-primitive]]）。这就是上面的经典陈述。
- **(S1)**：Mathlib 的 `RiemannHypothesis`，即 \(N=1\) 的情形（[[final-statement-rh]]、[[mathlib-riemann-hypothesis]]）。

**命题（经典，证明完整）。** (S2)、(S3)、(S4) 两两等价，且都蕴含 (S1)。

*证明。* \((\mathrm{S4})\Rightarrow(\mathrm{S3})\)：若 \(0<\operatorname{Re}s<1\) 且 \(L(s,\chi)=0\)，因为多出的 Euler 因子在 \(\operatorname{Re}s>0\) 上不为零，诱导 \(\chi\) 的本原特征 \(\chi^*\) 也在 \(s\) 处为零，由 (S4) 得 \(\operatorname{Re}s=\tfrac12\)。\((\mathrm{S3})\Rightarrow(\mathrm{S4})\) 显然。\((\mathrm{S3})\Rightarrow(\mathrm{S2})\)：设 \(\operatorname{Re}s>\tfrac12\)；若 \(\operatorname{Re}s\ge1\)，由 \(\operatorname{Re}s\ge1\) 上的非零性；若 \(\tfrac12<\operatorname{Re}s<1\)，零点会违反 (S3)。\((\mathrm{S2})\Rightarrow(\mathrm{S4})\)：设 \(\psi\) 本原，\(0<\operatorname{Re}s<1\)，\(L(s,\psi)=0\)。\(\operatorname{Re}s>\tfrac12\) 直接与 (S2) 矛盾（\(s\neq1\)）；若 \(\operatorname{Re}s<\tfrac12\)，\(\Gamma\) 因子在 \(\operatorname{Re}s>0\) 上不为零，完全 \(L\) 函数在 \(s\) 处为零，由 \(\bar\psi\) 的[[functional-equation-dirichlet|函数方程]]得 \(L(1-s,\bar\psi)=0\)，而 \(\operatorname{Re}(1-s)>\tfrac12\)，与 (S2) 矛盾。\((\mathrm{S2})\Rightarrow(\mathrm{S1})\)：取 \(N=1\)，再用 \(\zeta\) 的函数方程反射（[[rh-from-right-half-plane]]）。∎

由 (S2) 推出 (S1)、(S3)、(S4) 这一部分正是开发的末端推导，本站用 comparator 认证了它的 Lean 证明，公理只有三条标准公理（[[endgame-reduction]]、[[our-comparator-endgame]]）{{status:certified}}。这四个命题在归档中有 Lean 证明，全部模块的内核重放由第三方报告通过 {{status:third-party}}；但 (S2) 本身的数学证明（深部陈述，[[deep-statement-every-character]]）至今只有部分被人读懂 {{status:unverified}}。所以 GRH **没有**被本站或任何经人审阅的文本确立；这里能说的只是：开发声称证明了它，并且陈述忠实。

## 直观理解

**零点就是素数分布的误差。** 由[[explicit-formula|显式公式]]，\(\psi(x,\chi)=\sum_{n\le x}\Lambda(n)\chi(n)\) 等于 \(-\sum_\rho x^\rho/\rho\) 加上较小的项（\(\chi\neq\mathbf 1\)），和遍历 \(L(s,\chi)\) 的非平凡零点。实部为 \(\beta\) 的零点贡献大小约 \(x^\beta\) 的项，所以 GRH 对 \(\chi\) 成立当且仅当 \(\psi(x,\chi)=O(x^{1/2+\varepsilon})\)（[[twisted-chebyshev]]）。经[[character-orthogonality|正交关系]]，模 \(q\) 的全部特征满足 GRH 给出算术级数中素数的平方根误差：\(q\le x\) 时 \(\psi(x;q,a)=x/\varphi(q)+O(x^{1/2}\log^2x)\)，与 \(q\) 无关地一致成立。

**为什么半平面形式就够。** 函数方程把 \(L(s,\chi)\) 的零点 \(\rho\) 映到 \(L(s,\bar\chi)\) 的零点 \(1-\rho\)，共轭关系 \(L(\bar s,\bar\chi)=\overline{L(s,\chi)}\) 再把它映回 \(L(s,\chi)\) 的零点 \(1-\bar\rho\)：同一个 \(L\) 函数的带内零点关于 \(\operatorname{Re}s=\tfrac12\) 镜像对称。一个 \(\operatorname{Re}\rho<\tfrac12\) 的零点必然伴随一个 \(\operatorname{Re}>\tfrac12\) 的零点。所以只需排除右半个临界带，这正是开发与第一部的带窗口判据所做的。

**为什么人们相信它。** 有限域上曲线的类比（Weil 定理，第二部的模型）已被证明；数值计算在很大的范围内没有发现反例；而“\(\chi(p)\) 像随机的单位根”这一启发式恰好预言平方根抵消。GRH 的已知推论很多，例如：实特征没有 Siegel 零点（[[exceptional-zero-landau-page]]）；模 \(p\) 的最小二次非剩余 \(\ll(\log p)^2\)。

**无条件地知道什么。** 经典方法得到的结论离 GRH 很远。零点区域：存在 \(c>0\)，使 \(L(s,\chi)\) 在 \(\sigma\ge1-c/\log(q(|t|+2))\) 中没有零点，唯一可能的例外是一个实特征的一个实零点（[[zero-free-region-dirichlet]]）；Siegel 定理说这个例外零点满足 \(\beta\le1-c(\varepsilon)q^{-\varepsilon}\)，但常数 \(c(\varepsilon)\) 不可有效计算（[[siegel-theorem]]）；零点密度估计说 \(\operatorname{Re}s\ge\sigma>\tfrac12\) 中的零点为数很少（[[zero-density-estimates]]）；Bombieri–Vinogradov 定理在对模数平均的意义下给出与 GRH 同样强的算术级数误差，常被称为“平均意义下的 GRH”。对 \(\zeta\)，已知无穷多个零点在临界线上，并且按个数计至少有五分之二在线上。但即便对单个特征，也没有任何 \(\sigma<1\) 被证明使 \(\operatorname{Re}s>\sigma\) 中没有零点；开发声称的结论比所有这些都强得多。

## 例子

**实特征的零点。** 用 mpmath 沿临界线搜索 \(|L(\tfrac12+it,\chi)|\) 的极小点并求根，得到（虚部，四舍五入）：

- \(\chi_{-4}\)：\(\pm6.0209,\ \pm10.2438\)；
- \(\chi_{-3}\)：\(\pm8.0397,\ \pm11.2492\)。

实特征的 \(L(s,\chi)\) 在实轴上取实值，零点关于实轴对称，于是 \(\rho,\bar\rho,1-\rho,1-\bar\rho\) 四点一组；在线上时四点合为两点。

**复特征的零点。** \(\chi_1\) 模 5（\(\chi_1(2)=i\)）在 \(|t|<12\) 中找到的零点虚部为 \(-11.2829,\ -9.4429,\ -4.1329,\ 6.1836,\ 8.4572\)，关于实轴**不**对称；\(\bar\chi_1\) 的零点恰是它们的共轭 \(4.1329,\ -6.1836,\dots\)。这正是函数方程把 \(\chi\) 换成 \(\bar\chi\) 的体现。以上零点的实部在数值精度内都是 \(\tfrac12\)。

**方盒中的数值样本。** 对 \(\zeta\) 与模 \(3\)–\(13\) 的全部 37 个非平凡本原特征，[计算一栏](#/computations?at=zero-free-boxes)用辐角原理验证了在方盒 \([0.51,3]\times[-30,30]\) 中没有零点。这只是 (S2) 在有限方盒中的样本，不是证据，也不检验开发的任何一步。

**反射的样子。** 设想 \(L(s,\chi_1)\)（模 5）有一个零点 \(0.6+10i\)。函数方程给出 \(L(s,\bar\chi_1)\) 的零点 \(0.4-10i\)，取共轭又得到 \(L(s,\chi_1)\) 的零点 \(0.4+10i\)。所以偏离临界线的零点总与它关于直线 \(\operatorname{Re}s=\tfrac12\) 的镜像成对出现，(S2) 只需排除实部大于 \(\tfrac12\) 的那一个；若 \(\chi\) 是实的，还要加上关于实轴的镜像，偏离的零点四个一组。

**非本原特征。** 模 15 由 \(\chi_{-3}\) 诱导的特征在 \(\pm1.952i\) 等虚轴上的点有额外零点（[[l-function-imprimitive-factors]]）；(S3) 只看 \(0<\operatorname{Re}s<1\)，它们不构成反例。

![临界线上几个 L 函数的绝对值](figures/l-functions-line.svg)

*图：模 4、模 5（实）与模 3 的本原特征的 \(|L(\tfrac12+it,\chi)|\)，\(0\le t\le30\)：降到 0 处是线上的零点。在临界线右侧的方盒 \([0.51,3]\times[-30,30]\) 中，这些与其余模不超过 13 的本原特征都没有零点，见[计算一栏](#/computations?at=zero-free-boxes)。*

## 在本问题中的作用

- **声称的定理就是这一条。** 开发的五个最终定理中，`LFunction_ne_zero_of_half_lt_re`、`LFunction_eq_zero_re`、`LFunction_eq_zero_re_of_isPrimitive` 的类型就是 (S2)、(S3)、(S4)，`riemannHypothesis` 是 (S1)（[[claimed-theorem]]）。这四个命题的定义在归档的 `src/Statements.lean` 中，只导入 Mathlib，名字没有被遮蔽 {{status:code-review}}。Mathlib 本身有 RH 的定义而没有 GRH；社区仓库的 issue #34 报告了 (S4) 与 formal-conjectures 中独立写成的 GRH 等价的机器证明 {{status:third-party}}（[[formal-conjectures-statements]]、[[statement-conventions]]）。
- **证明的结构。** 全部深部工作只针对本原特征：(ZF) 断言每个本原 \(\psi\) 在 \(\operatorname{Re}s>\tfrac12\) 上 \(L(s,\psi)\neq0\)（[[zf-statement]]），再推到一切特征（[[zf-implies-zf-star]]）。对固定的本原 \(\psi\)，[[windowed-landau-criterion|带窗口的 Landau 判据]]把 \(\psi\) 的[[cyclotomic-level|循环层级]]中全部 \(L\) 函数（\(\zeta\) 与 \(\psi\) 各次幂诱导的本原特征）在 \(\operatorname{Re}s>\theta\) 上的非零性，归结为 \(G_{\mathrm{cyc}\,\psi}(x)\le x^{\theta}\) 在一列窗口上成立 {{status:paper}}。这个窗口不等式与 \(K_\psi\) 中诸特征的 GRH 同等强度（[[window-inequality-strength]]）{{status:paper}}：难点没有被削弱，只是被换成了一个关于素数和的单侧上界，第三至第九部都在证明它（[[window-inequality]]）。
- **例外零点在路线中的位置。** GRH 排除 Siegel 零点，但路线在证明 GRH 之前不能假设它们不存在。第八部选取辅助素数对时因此要绕开可能的例外零点：至多一个例外由跨模数的 Landau–Page 唯一性控制（[[jacobi-sums-over-primes]]），实方盒条件要求实宿主特征在 \(\operatorname{Re}s>1-\tfrac1{400}\) 中没有实零点（[[real-box-thin-scale]]）{{status:paper}}。这是无条件的解析数论与声称的 GRH 相接的地方：前者的弱点被选择数据的方式绕开，而不是被证明不存在。
- **不以 GRH 为假设。** 第八部选取辅助素数时只用无条件的结果：零点区域、Landau–Page 定理与零点密度估计（[[zero-free-region-dirichlet]]、[[exceptional-zero-landau-page]]、[[zero-density-estimates]]）{{status:paper}}。
- **范围。** 陈述只涉及 Dirichlet L 函数，不包括一般数域的 Dedekind \(\zeta\)、Hecke L 函数或自守 \(L\) 函数（[[extended-riemann-hypothesis]]、[[hecke-l-functions]]）。对交换数域 \(K\)，\(\zeta_K(s)=\prod_\chi L(s,\chi^*)\)（\(\chi\) 遍历 \(K\) 对应的特征），所以交换数域的扩展黎曼猜想由这里的 GRH 推出；非交换数域不在范围内（[[timeline-final-grh]]）。

## 常见误区

- **“GRH”一词有多种用法。** 有时指 Dedekind \(\zeta\) 或一切自守 \(L\) 函数（扩展黎曼猜想），有时只指 Dirichlet L 函数。本站的“GRH”只指后者，这也是开发陈述的范围。
- **GRH 没有被证明。** 开发声称证明了它；本站只认证了从 (S2) 到其余陈述的末端推导，(S2) 的证明有第三方的内核检查而没有人读懂的完整数学论证。
- **零点包括平凡零点与虚轴上的零点。** 不限制在 \(0<\operatorname{Re}s<1\) 而说“一切零点在 \(\operatorname{Re}s=\tfrac12\) 上”是假的：\(\chi_{-3}\) 在 \(s=-1\) 为零，模 15 的非本原特征在 \(\operatorname{Re}s=0\) 上有零点。
- **(S2) 中 \(s\neq1\) 的条件。** 它只对平凡特征起作用，排除的是 \(s=1\) 处的极点（Mathlib 在那里取约定值，[[mathlib-junk-values]]）。
- **GRH 比“没有实零点”强得多。** 排除 Siegel 零点只是 GRH 的一个推论；后者对每个特征的全部复零点都有约束。
- **GRH 只关于位置。** 它不说零点是单的，也不说不同 L 函数的零点互不相同；那是另外的猜想（简单零点猜想、零点纵坐标的线性无关猜想）。开发的陈述也只关于位置。

## 出处

- Davenport 2000（*Multiplicative Number Theory*）：GRH 的陈述，显式公式与 GRH 下算术级数中素数的误差项。
- Iwaniec–Kowalski 2004（*Analytic Number Theory*）：GRH 及其推论，零点密度估计与 Bombieri–Vinogradov 定理。
- Hardy 1914（G. H. Hardy, Sur les zéros de la fonction \(\zeta(s)\) de Riemann, C. R. Acad. Sci. Paris 158）；Conrey 1989（J. B. Conrey, More than two fifths of the zeros of the Riemann zeta function are on the critical line, J. reine angew. Math. 399）：临界线上的零点。
- Ankeny 1952（N. C. Ankeny, The least quadratic non residue, Ann. of Math. 55）：GRH 下最小二次非剩余的界。
- Mathlib（固定版本 tag v4.33.1）：`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`（`RiemannHypothesis`）；`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`（`DirichletCharacter.LFunction`、`LFunction_modOne_eq`、`LFunction_changeLevel`、`IsPrimitive.completedLFunction_one_sub`）；`Mathlib/NumberTheory/LSeries/Nonvanishing.lean`（`LFunction_ne_zero_of_one_le_re`）。
- zm-loeffler-grh-statement（Mathlib 有 RH 而无 GRH）；repo-community-issue34（(S4) 与 formal-conjectures 的 GRH 等价）；MIT 的核验记录（verify-mit-sutherland）。
- 主线论文（paper-adriazola-route）§2.3 Theorem 2.4、§2.4 Corollary 2.5（正组合的窗口判据）、§7.4（最终组装）、§8.1（辅助素数所用的经典陈述）。
- 归档：`src/Statements.lean`、`src/Main.lean`。
- 本仓库：`lean/Challenge/Final.lean`、`lean/Solution/Endgame.lean`、`lean/comparator/endgame.json`。
