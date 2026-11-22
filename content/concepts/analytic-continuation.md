## 内容

**恒等定理。** 设 \(U\subset\mathbb C\) 是连通开集，\(f,g\) 在 \(U\) 上全纯。若 \(f=g\) 在一个于 \(U\) 中有聚点的集合上成立（例如在某个小开集上），则 \(f=g\) 在整个 \(U\) 上成立（[[identity-theorem-isolated-zeros]]）。证明：\(f-g\) 在聚点处的 Taylor 系数全为 0，使 \(f-g\) 在该点附近恒为零的点集既开又闭。

**延拓的唯一性。** 设 \(f\) 在开集 \(V\) 上全纯，\(V\subset U\)，\(U\) 连通。若存在 \(U\) 上的全纯函数 \(F\) 使 \(F|_V=f\)，则这样的 \(F\) 只有一个：两个这样的函数在 \(V\) 上相等，由恒等定理在 \(U\) 上相等。称 \(F\) 为 \(f\) 到 \(U\) 的**解析延拓**。亚纯函数同理：极点是孤立点，挖去后区域仍连通。

**"级数之外的值"。** [[riemann-zeta-function|\(\zeta\)]] 的级数 \(\sum n^{-s}\) 只在 \(\operatorname{Re}s>1\) 收敛，它在那里定义的全纯函数有唯一的延拓到连通开集 \(\mathbb C\setminus\{1\}\)。凡是写 \(\zeta(s)\)（\(\operatorname{Re}s\le1\)），指的都是这个延拓的值；\(L(s,\chi)\) 同理（[[dirichlet-l-function]]）。唯一性保证了不论用哪种方法（分部求和、\(\theta\) 函数、[[hurwitz-zeta|Hurwitz \(\zeta\)]]）构造延拓，得到的都是同一个函数。

**恒等式的保持。** 在 \(\operatorname{Re}s>1\) 上用级数或 Euler 乘积证明的恒等式，只要两边都在一个连通区域上亚纯，就在整个区域上成立。例如共轭对称 \(\zeta(\bar s)=\overline{\zeta(s)}\)：两边在 \(\operatorname{Re}s>1\) 上逐项相等（系数是实数），而 \(s\mapsto\overline{\zeta(\bar s)}\) 也在 \(\mathbb C\setminus\{1\}\) 上全纯，所以等式处处成立。

## 直观理解

级数是函数的一种表示，不是函数本身。\(\sum_{n\ge0}z^n\) 只在 \(|z|<1\) 收敛，它表示的函数 \(1/(1-z)\) 却定义在 \(\mathbb C\setminus\{1\}\) 上；在 \(z=2\) 处这个函数的值是 \(-1\)，但这不说明 \(1+2+4+\cdots\) "等于" \(-1\)。

全纯函数的刚性极强：在任意一个小圆盘上的值决定了它在整个连通区域上的值。所以"延拓"不是选择，而是发现：如果能延拓，结果只有一个。困难在于存在性，需要找到在更大区域上收敛的表示。

## 例子

**交错 \(\zeta\) 函数。** 令 \(\eta(s)=\sum_{n\ge1}(-1)^{n-1}n^{-s}\)。对 \(\operatorname{Re}s>1\)，减去偶数项的两倍，
\[
\eta(s)=\zeta(s)-2\cdot2^{-s}\zeta(s)=(1-2^{1-s})\,\zeta(s).
\]
\(\eta\) 的级数在 \(\operatorname{Re}s>0\) 收敛（[[dirichlet-series|Dirichlet 级数]]，部分和有界），所以 \(\zeta(s)=\eta(s)/(1-2^{1-s})\) 给出 \(\zeta\) 到 \(\operatorname{Re}s>0\) 的延拓（除去 \(1-2^{1-s}=0\) 的点 \(s=1+2\pi ik/\log2\)；其中 \(k\neq0\) 的点上 \(\eta\) 也为零，是可去的）。

- **在 \(s=1\)。** \(1-2^{1-s}=(s-1)\log2+O((s-1)^2)\)，\(\zeta(s)=\tfrac1{s-1}+O(1)\)，所以 \(\eta(1)=\log2\)；这正是 \(1-\tfrac12+\tfrac13-\cdots=\log2\)。
- **在 \(s=\tfrac12\)。** 数值上 \(\eta(\tfrac12)\approx0.604899\)，\(1-2^{1/2}\approx-0.414214\)，于是 \(\zeta(\tfrac12)\approx0.604899/(-0.414214)\approx-1.460355\)。这个值不是 \(\sum n^{-1/2}\)（后者发散），而是延拓的值。

**Mathlib 中的共轭对称。** `riemannZeta_conj` 的证明正是上面的论证：在 \(\operatorname{Re}z>1\) 上逐项验证，再用恒等定理 `AnalyticOnNhd.eqOn_of_preconnected_of_eventuallyEq` 推到连通集 \(\{1\}^c\) 上；\(s=1\) 处单独检查约定值是实数 {{status:mathlib}}。

## 在本问题中的作用

- **最终陈述说的是延拓。** (S1)–(S4) 中的零点都是延拓 `riemannZeta`、`DirichletCharacter.LFunction` 的零点，临界带里根本没有级数可用 {{status:code-review}}。Mathlib 用 Hurwitz \(\zeta\) 与 Jacobi \(\theta\) 函数的 Mellin 变换构造这些延拓 {{status:mathlib}}。
- **末端推导用到的恒等式在整个平面成立。** 函数方程 `riemannZeta_one_sub` 与 `IsPrimitive.completedLFunction_one_sub` 是全平面上的恒等式；本站认证的推导用它们在 \(\operatorname{Re}s<\tfrac12\) 处反射零点 {{status:certified}}（[[rh-from-right-half-plane]]）。
- **带窗口的 Landau 判据假设延拓存在。** 判据（主线论文 Theorem 2.4）要求 Mellin 变换 \(A(s)\) 延拓为 \(\mathbb C\) 上的亚纯函数，结论是关于延拓的极点的 {{status:paper}}；经典的 [[landau-nonnegative-coefficients|Landau 定理]]说的正是延拓在收敛横坐标处受阻。
- **开发自己用的延拓论证。** 归档的 `Deduction.LFunctionConjugation.hurwitz_conj_real` 先在 \(\operatorname{Re}s>1\) 上逐项证明 Hurwitz \(\zeta\) 的共轭关系，减去 \(s=1\) 处的极点后用恒等定理 `AnalyticOnNhd.eq_of_eventuallyEq` 推到整个 \(\mathbb C\)；由此得到 `Deduction.LFunction_conj`：\(L(\bar s,\chi^{-1})=\overline{L(s,\chi)}\)，供窗口判据配对 \(\chi\) 与 \(\bar\chi\) 使用 {{status:code-review}}。

## 常见误区

- **延拓不是求和法。** \(\zeta(-1)=-\tfrac1{12}\) 是延拓的值，不说明 \(1+2+3+\cdots\) 收敛到 \(-\tfrac1{12}\)。
- **唯一性需要连通。** 在 \(\mathbb C\setminus\{0\}\) 上，\(\log z\) 没有单值的延拓；\(\zeta\) 的情形没有这个问题，因为 \(\mathbb C\setminus\{1\}\) 连通且 \(\zeta\) 在那里单值全纯。
- **Mathlib 在极点处也给值。** `riemannZeta 1` 有一个约定值（[[mathlib-junk-values]]），它不是延拓的值（延拓在 1 处没有定义）。
- **`LSeries` 不会自动延拓。** Mathlib 的 `LSeries` 在级数不绝对收敛处取 0，延拓是另外定义的函数（[[dirichlet-series]]）。

## 出处

\(- L\). V. Ahlfors, *Complex Analysis*（Ahlfors 1979）：恒等定理与解析延拓。
- Titchmarsh 1986（*The Theory of the Riemann Zeta-Function*）：\(\zeta\) 的各种延拓与 \(\eta\) 函数。
- Mathlib（提交 `0df444a360eaa60ab8c11dca51a86af692955474`）：`Mathlib/Analysis/Analytic/Uniqueness.lean`（`AnalyticOnNhd.eqOn_of_preconnected_of_eventuallyEq`、`AnalyticOnNhd.eq_of_eventuallyEq`）；`Mathlib/Analysis/Analytic/IsolatedZeros.lean`（`AnalyticOnNhd.eqOn_of_preconnected_of_frequently_eq`）；`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`（`differentiableAt_riemannZeta`、`analyticOn_riemannZeta`）；`Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean`（`riemannZeta_conj`）。
- 主线论文（paper-adriazola-route）§2.3 Theorem 2.4（窗口定理的假设）。
- 归档：`src/Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/LFunctionConj.lean`（`Deduction.LFunctionConjugation.hurwitz_conj_real`、`Deduction.LFunction_conj`）；`src/Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/GchiConj.lean`（`Deduction.Gchi_conj_LFunction`）。
- 本仓库：`lean/Solution/Endgame.lean`。
