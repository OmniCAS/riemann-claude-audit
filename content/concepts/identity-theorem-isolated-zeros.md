## 陈述

设 \(U\subset\mathbb C\) 是连通开集，\(f\colon U\to\mathbb C\) 全纯。

1. **恒等定理。** 若 \(f\) 的零点集在 \(U\) 中有聚点，则 \(f\equiv0\)。等价地，两个在 \(U\) 上全纯的函数若在一个于 \(U\) 中有聚点的集合上相等，则在整个 \(U\) 上相等（[[analytic-continuation]] 的唯一性就来自这里）。
2. **零点孤立且有有限阶。** 若 \(f\not\equiv0\) 且 \(f(z_0)=0\)，则存在唯一的整数 \(m\ge1\) 与 \(z_0\) 附近的全纯函数 \(g\)，使 \(g(z_0)\neq0\) 且 \(f(z)=(z-z_0)^mg(z)\)。\(m\) 称为零点的阶，等于使 \(f^{(k)}(z_0)\neq0\) 的最小 \(k\)。特别地，\(z_0\) 的某个去心邻域中 \(f\) 没有零点。
3. **对数导数。** 在 \(z_0\) 附近
\[
\frac{f'}{f}(z)=\frac{m}{z-z_0}+\frac{g'}{g}(z),
\]
其中 \(g'/g\) 在 \(z_0\) 处全纯。所以 \(f'/f\) 在零点处有单极点，留数等于阶数 \(m\)。若 \(f\) 亚纯且在 \(z_0\) 有 \(m\) 阶极点，同样的计算给出留数 \(-m\)。

在 Mathlib 中，局部形式是 `AnalyticAt.eventually_eq_zero_or_eventually_ne_zero`（要么在一个邻域上恒为零，要么在一个去心邻域上处处不为零），整体形式是 `AnalyticOnNhd.eqOn_zero_of_preconnected_of_frequently_eq_zero`；零点的阶是 `analyticOrderAt`，取值在 \(\mathbb N\cup\{\infty\}\) 中，`AnalyticAt.analyticOrderAt_eq_natCast` 就是上面第 2 条的分解；`meromorphicOrderAt_logDeriv_eq_neg_one` 说对数导数在零点与极点处的亚纯阶是 \(-1\)，即单极点 {{status:mathlib}}。

## 直观理解

全纯函数在一点的全部 Taylor 系数决定了它在整个连通区域上的值，所以它不能在一小块上为零而在别处不为零；若某一阶导数不为零，Taylor 展开的首项 \(a_m(z-z_0)^m\) 就主导了附近的行为，零点只能是孤立的。对数导数把乘法变成加法：\((z-z_0)^m\) 贡献 \(m/(z-z_0)\)，其余因子贡献一个全纯函数。于是“零点的阶”变成了“留数”，可以被积分或 Taylor 系数探测到。

## 例子

**一个二阶零点。** \(f(z)=\sin^2z\) 在 \(0\) 处 \(f=f'=0\)，\(f''(0)=2\neq0\)，阶 \(m=2\)；\(f'/f=2\cot z=\tfrac2z-\tfrac{2z}3+O(z^3)\)，留数 \(2\)。

**\(\zeta\) 的零点与 \(-\zeta'/\zeta\)。** 在 \(\zeta\) 的阶为 \(m\) 的零点 \(\rho\) 处，\(-\zeta'/\zeta\) 的留数是 \(-m\)；在极点 \(s=1\) 处，\(\zeta\) 有一阶极点，\(-\zeta'/\zeta\) 的留数是 \(+1\)。所以 \(-\zeta'/\zeta(s)\cdot\tfrac{1}{s(s-1)}\) 在 \(\rho\) 处的留数是 \(-m/(\rho(\rho-1))\)（[[contour-shift-residues]]）。对实零点 \(\rho\in(0,1)\)，\(\rho(\rho-1)<0\)，留数为正 \(m/(\rho(1-\rho))\)。

**零点集离散。** 由第 2 条，\(\zeta\) 在 \(\mathbb C\setminus\{1\}\) 上的零点集没有聚点（在 \(s=1\) 附近 \(\zeta\) 很大，也没有零点），因此任何紧集中只有有限个零点。Mathlib 中这是 `isDiscrete_riemannZetaZeros` 与 `IsCompact.inter_riemannZetaZeros_finite` {{status:mathlib}}。

## 在本问题中的作用

- **Mellin 变换的极点都是单极点。** \(G\) 与 \(G_\chi\) 的 Mellin 变换含因子 \(-L'/L\)；由第 3 条，它在 \(\operatorname{Re}s>0\) 中的极点恰好在零点处，都是单极点，留数是 \(-m/(\rho(\rho-1))\)（[[mellin-transform-chebyshev]]）{{status:paper}}。带窗口的 Landau 判据的数学形式正要求“极点都是单极点、实极点处留数为正”（[[windowed-landau-criterion]]、[[positive-residue-real-zeros]]）。
- **归档中的对应。** 归档的 `Deduction.logDeriv_local` 就是第 3 条：若 \(f\) 在 \(\rho\) 处解析且不在 \(\rho\) 的邻域上恒为零，则存在 \(m\)（\(m=0\) 当且仅当 \(f(\rho)\neq0\)，且 \(m\) 等于 `analyticOrderAt f ρ`）与在 \(\rho\) 处解析的 \(h\)，使在去心邻域中 \(f'/f=m/(s-\rho)+h\)。`Deduction.poleData` 用它验证极点数据 `PoleData` 的字段 `pole`（极点处的主部是 \(c/(s-\rho)\)，\(c\neq0\)，实极点处 \(c>0\)）；字段 `iso`（极点孤立）是第 2 条 {{status:code-review}}。
- **最近的极点存在。** 判据证明中“离展开点最近的极点”之所以存在、且除可数个展开点外只有一个或一对共轭，要用到极点集闭且离散（[[pole-location-lemmas]]）{{status:paper}}。

## 常见误区

- **需要连通性。** 在两个不相交圆盘的并上，一个函数可以在一块上恒为零而在另一块上不为零。
- **聚点必须在定义域内。** \(\sin(1/z)\) 在 \(\mathbb C\setminus\{0\}\) 上的零点 \(1/(k\pi)\) 聚于 \(0\)，但 \(0\) 不在定义域内，函数并不恒为零。
- **零点的阶不是留数的符号。** \(f'/f\) 在零点处的留数总是正整数，但乘上核 \(1/(s(s-1))\) 后留数的符号由 \(\rho(\rho-1)\) 决定；判据用的是后者。
- **Mathlib 的约定值。** `analyticOrderAt f z₀` 在 \(f\) 不解析的点取 \(0\)，在 \(f\) 局部恒为零时取 \(\infty\)（[[mathlib-junk-values]]）。

## 出处

- Ahlfors 1979（*Complex Analysis*, 3rd ed.）：恒等定理、零点的阶与对数导数的留数。
- Stein–Shakarchi 2003（E. M. Stein, R. Shakarchi, *Complex Analysis*, Princeton）：同上。
- 主线论文（paper-adriazola-route）§2.1（\(G\) 的 Mellin 变换的极点与留数）、§2.2 Lemma 2.3（最近的极点）。
- Mathlib（本站固定版本 tag v4.33.1）：`Mathlib/Analysis/Analytic/IsolatedZeros.lean`（`AnalyticAt.eventually_eq_zero_or_eventually_ne_zero`、`AnalyticOnNhd.eqOn_zero_of_preconnected_of_frequently_eq_zero`）；`Mathlib/Analysis/Analytic/Order.lean`（`analyticOrderAt`、`AnalyticAt.analyticOrderAt_eq_natCast`）；`Mathlib/Analysis/Meromorphic/Order.lean`（`meromorphicOrderAt_logDeriv_eq_neg_one`）；`Mathlib/NumberTheory/LSeries/ZetaZeros.lean`（`isDiscrete_riemannZetaZeros`、`IsCompact.inter_riemannZetaZeros_finite`）。
- 归档：`src/Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/LogDerivLocal.lean`（`Deduction.logDeriv_local`）、`poleData.lean`（`Deduction.poleData`）；`src/Development/AutomorphicArithmetic/DedekindLFunctions/LandauZeroFreeCriterion.lean`（`Deduction.PoleData`）。
