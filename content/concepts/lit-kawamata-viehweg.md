## 陈述

这一束是复代数几何中消没与延拓的五条：Kawamata–Viehweg 消没、nef 线丛的数值性质、Nadel 消没与孤立的非 klt 点、\(L^2\) 延拓，以及点分离。nef、big、Kawamata–Viehweg 与解析形式的 Nadel 消没见 [[kawamata-viehweg-vanishing]]；这里补上偶对的语言，再写代码的陈述。

设 \(X\) 是 \(\mathbb C\) 上 \(n\) 维正规射影簇，\(\Delta\) 是有效 \(\mathbb Q\) 除子，某个 \(m(K_X+\Delta)\) 是 Cartier 除子。对 \(X\) 之上的素除子 \(E\)（在某个双有理模型 \(f\colon Y\to X\) 上），由 \(K_Y=f^*(K_X+\Delta)+\sum_Ea(E)E\) 定义**偏差** \(a(E)\)。若中心经过 \(x\) 的每个 \(E\) 都有 \(a(E)>-1\)，称偶对 \((X,\Delta)\) 在 \(x\) 处 **klt**；若都有 \(a(E)\ge-1\)，称为 **lc**。不是 klt 的点构成闭集，即非 klt 轨迹；它是乘子理想 \(\mathcal J(X,\Delta)\) 的零点集。代数形式的 Nadel 消没定理说：若 \(N\) 是线丛，\(N-(K_X+\Delta)\) 是 nef 且 big 的，则对 \(i>0\) 有 \(H^i(X,N\otimes\mathcal J(X,\Delta))=0\)。

| 条目 | 代码中的陈述 | 进入路线 | 判定 | 状态 |
|---|---|---|---|---|
| L178 Kawamata–Viehweg 消没 | \(k\) 代数闭、特征零，\(X/k\) 是 \(D\) 维光滑射影整概形，\(K\) 是典范丛，\(N\) nef 且 big：对 \(q>0\) 有 \(H^q(X,K\otimes N)=0\) | B9 | 忠实；概念未展开 | {{status:classical}} |
| L181 nef 线丛的数值性质 | \(k\) 代数闭，\(X/k\) 射影，维数 \(D\)：(i) nef 线丛 \(N_1,\dots,N_D\) 的相交数非负；(ii) \(X\) 整时，nef 的 \(N\) 为 big 当且仅当 \((N^D)>0\)；(iii) nef 的 \(L\) 满足 \(h^0(L^m)=\frac{(L^D)}{D!}m^D+O(m^{D-1})\) | B9；经 L172 | 忠实 | {{status:classical}} |
| L180 Nadel 消没与孤立的非 klt 点 | (i) \(X,\Delta,m\) 如上，\(M_0\) nef 且 big，\(r>0\)，线丛 \(N\) 与 \(K_X+\Delta+\tfrac1rM_0\) 数值等价：存在理想层 \(J\)，零点集恰为 \((X,\Delta)\) 的非 klt 轨迹，并且对 \(i>0\) 有 \(H^i(X,J\otimes N)=0\)。(ii) \((X,\Delta)\) 处处 klt，\(N_0\) nef 且 big，\(x\) 是闭点，\(c_e>0\)（\(1\le e\le n\)）使经过 \(x\) 的每个 \(e\) 维子簇 \(Z\) 都有 \((N_0^e\cdot Z)>(rc_e)^e\)，且 \(\sum_ee/c_e\le1\)：存在 \(m>0\) 与有效 Cartier 除子 \(D_0\equiv\tfrac mrN_0\)，使在 \(x\) 的某个邻域里 \((X,\Delta+\tfrac1mD_0)\) 是 lc 的，在 \(x\) 以外 klt，在 \(x\) 处不是 klt | B9 | 较弱（第一部分） | {{status:classical}} |
| L179 \(L^2\) 延拓 | \(Y\) 是 \(n\) 维紧复流形，带一个正线丛；\(L,E\) 是带度量的线丛，\(L\) 的截面 \(s_1,\dots,s_n\) 只有有限个公共零点 \(P\)，在那里 Jacobi 行列式 \(J_s(P)\neq0\)，且 \(|s|^2\le1\)；令 \(\psi=n\log|s|^2\)。若对 \(\alpha\in[1,1+\delta]\)，\(E\) 的度量的曲率加上 \(\alpha\,i\partial\bar\partial\psi\) 在零点之外半正，则零点上的每个函数 \(f\) 都延拓为 \(K_Y\otimes E\) 的截面 \(F\)，并且 \(\int_Y\frac{2^n}{1+\delta^2\psi^2}|F|^2e^{-\psi}\) 不超过 \(\frac{34}{\delta}\cdot\frac{2^{n+1}\pi^n}{(n-1)!}\) 乘以 \(f(P)/J_s(P)\) 的加权平方和 | B9 | 特殊情形 | {{status:classical}} |
| L182 点分离 | \(X\) 如上，\((X,\Delta)\) 处处 klt，\(N_0\) nef 且 big，线丛 \(M\) 与 \(K_X+\Delta+\tfrac1rN_0\) 数值等价，\(x_1\neq x_2\) 是闭点，\(c_e>0\) 使经过 \(x_1\) 或 \(x_2\) 的每个 \(e\) 维子簇 \(Z\) 都有 \((N_0^e\cdot Z)>(rc_e)^e\)，且 \(\sum_e2^{1/e}e/c_e\le1\)：\(M\) 有一个截面恰在 \(x_1,x_2\) 中的一个点为零 | 协体积界 | 较弱 | {{status:classical}} |

### 与原陈述的差别

L178 就是 Kawamata–Viehweg 消没定理，域取任意特征零的代数闭域；典范丛是代码自己的结构，本页没有展开，判定栏标“概念未展开”。代码由 L180 第一部分与 L181 的陈述推出它（取 \(\Delta=0\)，光滑簇处处 klt，零点集为空的理想 \(J\) 是单位理想）。L181 是 Kleiman 的非负性、nef 除子 big 的数值判别与 nef 除子的渐近 Riemann–Roch。

L180 的第一部分比 Nadel 定理弱：Nadel 定理对确定的理想 \(\mathcal J(X,\Delta)\) 断言消没，代码只断言存在某个零点集相同的理想。第二部分是孤立非 klt 点的经典构造的偶对形式：在给定点造一个有效除子，使这一点成为孤立的非 klt 点，数值条件正是 \(\sum_ee/c_e\le1\) 这一形式。

L182 比经典的点分离定理弱：对光滑 \(X\)，在这类数值条件下 \(K_X+L\) 的截面同时满射到两点的纤维上，对 klt 偶对也有相应的形式；代码只断言有一个截面恰在其中一点为零。条件中的 \(2^{1/e}\) 是两点时把每点所需的体积加倍的结果。

L179 是 Ohsawa–Takegoshi \(L^2\) 延拓定理的对数典范形式，子簇取为 \(n\) 个截面的有限个非退化公共零点，流形取为紧的、带正线丛的，所以是特殊情形；常数 \(\frac{34}{\delta}\) 与权 \(\frac1{1+\delta^2\psi^2}\) 是这一形式的常数与权。

## 例子

在椭圆曲线上，L182 的数值条件是最优的。设 \(X=E\) 是椭圆曲线，\(n=1\)，\(K_E=0\)，\(\Delta=0\) 是 klt 的。唯一的 \(e=1\) 的子簇是 \(E\) 本身，条件变成 \(\deg N_0/r>c_1\) 与 \(2/c_1\le1\)，即 \(\deg M=\deg N_0/r>2\)，也就是 \(\deg M\ge3\)。这时 \(M\) 很丰沛，截面分离任意两点。

\(\deg M=2\) 时结论不成立。取 \(M=\mathcal O(2O)\)，\(O\) 是原点，\(E\) 写成 Weierstrass 形式 \(y^2=x^3+ax+b\)；\(H^0(E,M)\) 由 \(1\) 与 \(x\) 张成。对不是 \(2\) 阶点的 \(P\)，取 \(x_1=P\)、\(x_2=-P\neq P\)，则 \(x(P)=x(-P)\)，于是截面 \(c_0+c_1x\) 在 \(P\) 处为零就在 \(-P\) 处为零，没有截面恰在其中一点为零。所以 \(2^{1/e}\) 这个因子在一维时不能去掉。

## 在本问题中的作用

这些是阿基米德侧有效算术 Hilbert–Samuel 不等式的工具：它的 Chow 形式行列式论证需要 Hodge 丛高次幂的截面，用消没控制上同调，用点分离造出在给定点取值不同的截面（[[arithmetic-hilbert-samuel]]、[[kawamata-viehweg-vanishing]]、[[cusp-form-covolume-bound]]）。L182 是协体积界的十五个输入之一，直接进入最终蕴含（[[open-literature-statements]]）；L178–L181 是算术几何束 B9 的字段，L181 还用于证明体积的下界 L172（[[lit-arithmetic-hilbert-samuel]]）。五条都在代码中无条件地证明，不用 \(O\)（[[literature-module]]）{{status:code-review}}。

## 出处

- Kawamata 1982、Viehweg 1982（消没定理）；Kleiman 1966（nef 除子的数值理论）；Nadel 1990（乘子理想与消没）；Angehrn–Siu 1995（有效的自由性与点分离）；Kollár 1997（Singularities of pairs：klt 与 lc、偶对的 Angehrn–Siu 定理）；Lazarsfeld 2004（Positivity in algebraic geometry：nef 与 big、Nadel 消没的代数形式、Angehrn–Siu 定理）；Ohsawa–Takegoshi 1987、Manivel 1993、Demailly 2016（\(L^2\) 延拓及其对数典范形式）；Silverman 2009（Weierstrass 方程与 \(\mathcal O(2O)\) 的截面）。
- paper-jaswal-zenodo §6（协体积输入 (12)：在正性与 klt 假设下恰在两点之一为零的截面，并与 Kollár 1997 定理 5.9 及 Angehrn–Siu 1995 定理 0.3、推论 0.4 的满射形式比较；输入 (14) 中的 Kawamata–Viehweg 消没由偶对的 Nadel 消没证明）。
- alpoge-lean-archive，文献模块（`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`）；陈述在 `src/Development/AbelianVarietyTheory/PublishedTheorems/Divisors₂/` 下：
  - L178 `kawamata_viehweg_of_literature`，由 `GlobalTheory.KVFromPair.kawamataViehweg_of_nadelVanishingPair` 从 `GlobalTheory.nefNumerics_outright` 与 Nadel 消没推出；`GlobalTheory.Published.KawamataViehweg`（`KawamataViehweg.lean`）。
  - L181 `nef_numerics_of_literature`；`GlobalTheory.Published.NefNumerics := NefProductNonneg ∧ NefBigIff ∧ NefRiemannRoch`（`ExistsAlgClosedBaseChange.lean`；nef 与 big 的定义 `IsNef`、`IsBig` 在 `src/Development/AbelianVarietyTheory/Definitions/Divisors/LineBundleGlobalSectionsDimCongrPicardClass.lean`）。
  - L180 `nadel_vanishing_and_non_klt_divisor_of_literature`；`GlobalTheory.Published.NadelVanishingAndNonKltDivisor := NadelVanishingPair ∧ IsolatedNonKltDivisor`（`IsLogCanonicalMultipleCanonical.lean`，偏差与 `KltAt`、`LcAt` 在同一文件）。
  - L179 `l2_extension_log_canonical_of_literature`；`L2ExtensionLogCanonical`（`L2ExtensionLogCanonical.lean`，\(\psi\) 是 `psi`，常数是 `resConst`）。
  - L182 `point_separation_pair_of_literature`；`GlobalTheory.Published.PointSeparationPair`（`PointSeparationPair.lean`）。
