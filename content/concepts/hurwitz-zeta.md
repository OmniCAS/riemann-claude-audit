## 定义

对 \(0<a\le1\) 与 \(\operatorname{Re}s>1\)，**Hurwitz \(\zeta\) 函数**是
\[
\zeta(s,a)=\sum_{n\ge0}(n+a)^{-s}.
\]
\(a=1\) 时它就是 \(\zeta(s)\)。它延拓为 \(\mathbb C\) 上的亚纯函数，唯一的极点是 \(s=1\) 处的单极点，留数为 1（[[analytic-continuation|解析延拓]]）。在负整数处它的值由 Bernoulli 多项式给出：
\[
\zeta(-k,a)=-\frac{B_{k+1}(a)}{k+1}\quad(k\ge0),\qquad\text{特别地}\quad \zeta(0,a)=\tfrac12-a .
\]

**延拓与负整数处的值（一个证明）。** 对 \(\operatorname{Re}s>1\)，把 \(\Gamma(s)(n+a)^{-s}=\int_0^\infty t^{s-1}e^{-(n+a)t}dt\) 对 \(n\) 求和：
\[
\Gamma(s)\,\zeta(s,a)=\int_0^\infty t^{s-1}\frac{e^{(1-a)t}}{e^t-1}\,dt .
\]
\((1,\infty)\) 上的部分对一切 \(s\) 收敛，是整函数。在 \((0,1)\) 上用 Bernoulli 多项式的母函数 \(\dfrac{te^{xt}}{e^t-1}=\sum_{n\ge0}B_n(x)\dfrac{t^n}{n!}\)（取 \(x=1-a\)）逐项积分，得 \(\sum_{n\ge0}\dfrac{B_n(1-a)}{n!\,(s+n-1)}\)：在 \(s=1-n\) 处有单极点，留数 \(B_n(1-a)/n!\)。再除以 \(\Gamma(s)\)：\(n=0\) 给出 \(s=1\) 处留数为 1 的极点；\(n\ge1\) 时 \(\Gamma\) 在 \(1-n\) 处的留数是 \((-1)^{n-1}/(n-1)!\)，极点相消，得到 \(\zeta(1-n,a)=(-1)^{n-1}B_n(1-a)/n=-B_n(a)/n\)（用 \(B_n(1-x)=(-1)^nB_n(x)\)）。这就是上面的公式。

**Dirichlet L 函数的分解。** 设 \(\chi\) 是模 \(N\) 的 Dirichlet 特征。把 \(n\) 按模 \(N\) 的同余类分组，\(n=a+mN\)（\(1\le a\le N\)，\(m\ge0\)）：
\[
L(s,\chi)=\sum_{a=1}^{N}\chi(a)\sum_{m\ge0}(a+mN)^{-s}=N^{-s}\sum_{a=1}^{N}\chi(a)\,\zeta\Bigl(s,\frac aN\Bigr).
\]
右边是有限个亚纯函数的线性组合，所以 \(L(s,\chi)\) 延拓到 \(\mathbb C\)。在 \(s=1\) 处各项的留数都是 \(N^{-1}\chi(a)\)，总留数 \(N^{-1}\sum_a\chi(a)\)；\(\chi\) 非平凡时它为 0，\(L(s,\chi)\) 是整函数（[[dirichlet-l-function]]）。更精确地，\(\zeta(s,a)=\tfrac1{s-1}-\psi(a)+O(s-1)\)，\(\psi=\Gamma'/\Gamma\)（\(a=1\) 时常数项是 \(-\psi(1)=\gamma\)）。所以对非平凡的 \(\chi\)，
\[
L(1,\chi)=-\frac1N\sum_{a=1}^{N}\chi(a)\,\psi\Bigl(\frac aN\Bigr).
\]

**共轭关系。** 对实数 \(a\)，\(\overline{\zeta(\bar s,a)}=\zeta(s,a)\)：在 \(\operatorname{Re}s>1\) 上逐项成立，再由恒等定理推到整个定义域。代入上面的分解并用 \(\overline{\chi(a)}=\bar\chi(a)\)，
\[
L(\bar s,\bar\chi)=\overline{L(s,\chi)}\qquad(s\neq1\ \text{或}\ \chi\neq1).
\]
所以 \(L(s,\chi)\) 的零点 \(\rho\) 对应 \(L(s,\bar\chi)\) 的零点 \(\bar\rho\)；\(\chi\) 是实特征时零点关于实轴对称。

**Mathlib 的写法。** 参数 \(a\) 取在圆周 \(\mathbb R/\mathbb Z\)（`UnitAddCircle`）上，`hurwitzZeta a s = hurwitzZetaEven a s + hurwitzZetaOdd a s`，偶、奇两部分分别由 Jacobi \(\theta\) 函数的 Mellin 变换构造；对 \(a\in[0,1]\) 与 \(\operatorname{Re}s>1\)，它等于 \(\sum_{n\ge0}(n+a)^{-s}\)（`hasSum_hurwitzZeta_of_one_lt_re`）。`riemannZeta` 就定义为 `hurwitzZetaEven 0`，而 \(L\) 函数定义为 `ZMod.LFunction`：\(N^{-s}\sum_{j\in\mathbb Z/N}\Phi(j)\,\zeta(s,j/N)\)。

## 直观理解

Dirichlet 特征只看 \(n\bmod N\)，所以 \(L(s,\chi)\) 是"每个同余类的 \(\zeta"\)按 \(\chi\) 加权的和。Hurwitz \(\zeta\) 就是一个同余类的 \(\zeta\)：等差数列 \(a,a+N,a+2N,\dots\) 上的 \(\sum n^{-s}\)，缩放 \(N\) 之后成为 \(\sum(m+a/N)^{-s}\)。

每个同余类都贡献一个留数相同的极点（每个类都含"同样多"的整数）；特征的正交性让这些极点相互抵消，这就是非平凡特征的 \(L\) 函数为整函数的原因。

Mathlib 的构造也有直观的含义：平移格 \(a+\mathbb Z\) 的 \(\theta\) 函数 \(\sum_ne^{-\pi(n+a)^2t}\) 经 Poisson 求和变成 \(t^{-1/2}\sum_ne^{2\pi ina}e^{-\pi n^2/t}\)，平移变成了相位。所以 Hurwitz \(\zeta\) 的 Mellin 变换在 \(s\mapsto1-s\) 下落到带相位 \(e^{2\pi ina}\) 的级数上，而不是回到自己；把偶、奇两部分分开处理，正是为了分别对应 \(\cos\) 与 \(\sin\) 两种相位。

Hurwitz \(\zeta\) 本身没有 Euler 乘积（\(n+a\) 不构成乘法结构），所以它没有黎曼猜想：对有理数 \(a\neq\tfrac12,1\)，\(\zeta(s,a)\) 在 \(\operatorname{Re}s>1\) 中就有零点。算术只在加权组合 \(L(s,\chi)\) 中出现。

## 例子

**\(a=\tfrac12\)。** \(\sum_{n\ge0}(n+\tfrac12)^{-s}=2^s\sum_{n\ge0}(2n+1)^{-s}=2^s(1-2^{-s})\zeta(s)\)，即
\[
\zeta\bigl(s,\tfrac12\bigr)=(2^s-1)\,\zeta(s).
\]
在 \(s=0\)：左边 \(\tfrac12-\tfrac12=0\)，右边 \((1-1)\zeta(0)=0\)。在 \(s=-1\)：右边 \((\tfrac12-1)\cdot(-\tfrac1{12})=\tfrac1{24}\)；左边 \(-B_2(\tfrac12)/2\)，\(B_2(x)=x^2-x+\tfrac16\)，\(B_2(\tfrac12)=\tfrac14-\tfrac12+\tfrac16=-\tfrac1{12}\)，得到 \(\tfrac1{24}\)。两边一致。

**模 4 的特征。** \(\chi_4(1)=1\)、\(\chi_4(3)=-1\)，所以
\[
L(s,\chi_4)=4^{-s}\Bigl(\zeta\bigl(s,\tfrac14\bigr)-\zeta\bigl(s,\tfrac34\bigr)\Bigr).
\]
两个 Hurwitz \(\zeta\) 在 \(s=1\) 的极点留数都是 1，相减后消失。由上面的公式与 \(\psi\) 的反射公式 \(\psi(1-x)-\psi(x)=\pi\cot\pi x\)，
\[
L(1,\chi_4)=-\tfrac14\bigl(\psi(\tfrac14)-\psi(\tfrac34)\bigr)=\tfrac14\,\pi\cot\tfrac\pi4=\frac\pi4 ,
\]
即 Leibniz 级数 \(1-\tfrac13+\tfrac15-\cdots\)。在 \(s=0\)：\(\zeta(0,\tfrac14)-\zeta(0,\tfrac34)=\tfrac14-(-\tfrac14)=\tfrac12\)，所以 \(L(0,\chi_4)=\tfrac12\)。在 \(s=2\)，数值上右边等于 Catalan 常数 \(0.915966\ldots=1-\tfrac19+\tfrac1{25}-\cdots\)。

## 在本问题中的作用

- **最终陈述里的函数都由它构造。** (S1)–(S4) 中的 `riemannZeta` 与 `DirichletCharacter.LFunction` 都是 Mathlib 用 Hurwitz \(\zeta\) 定义的函数 {{status:code-review}}；它们的延拓、函数方程与 \(\operatorname{Re}s\ge1\) 上的非零性也都在 Mathlib 中从这一构造证明 {{status:mathlib}}。
- **共轭关系在窗口判据中。** 第一部的 \(G_\chi=\operatorname{Re}\widehat G_\chi\) 把 \(\chi\) 与 \(\bar\chi\) 配对（[[smoothed-chebyshev-functions]]），需要 \(L(\bar s,\bar\chi)=\overline{L(s,\chi)}\)。Mathlib 中没有找到这条引理；归档自己证明了它：`Deduction.LFunctionConjugation.hurwitz_conj` 给出 Hurwitz \(\zeta\) 的共轭关系，`Deduction.LFunction_conj` 由上面的分解推出 \(L(\bar s,\chi^{-1})=\overline{L(s,\chi)}\)，在[[windowed-landau-criterion|带窗口的 Landau 判据]]的极点数据中使用 {{status:code-review}}。
- **末端推导不直接用它。** 末端只用 `LFunction` 的现成性质（函数方程、Euler 因子关系），不展开到 Hurwitz \(\zeta\) {{status:certified}}。

## 常见误区

- **Mathlib 的参数是模 1 的。** `hurwitzZeta (a + 1) = hurwitzZeta a`；而经典的 \(\zeta(s,a+1)=\zeta(s,a)-a^{-s}\)。两者在 \(a\in(0,1]\) 上一致。
- **\(a=0\) 的项。** Mathlib 的级数 \(\sum_{n\ge0}(n+a)^{-s}\) 对 \(a=0\) 包含 \(n=0\) 项 \(0^{-s}\)，而 Mathlib 约定 \(0^{-s}=0\)（\(s\neq0\)）；所以 `hurwitzZeta 0 = riemannZeta`（`HurwitzZeta.hurwitzZeta_zero`）。
- **在 \(a\to0^+\) 时不连续。** 经典的 \(\zeta(s,a)\) 含 \(n=0\) 项 \(a^{-s}\)，\(a\to0^+\) 时（\(\operatorname{Re}s>0\)）它趋于无穷；而 Mathlib 中 `hurwitzZeta 0` 是 \(\zeta\)。圆周 \(\mathbb R/\mathbb Z\) 上的参数在 \(0\) 处把 \(\zeta(s,1)=\zeta(s)\) 当作值，这与"在 \(a=1\) 处连续"一致，与"在 \(a=0^+\) 处连续"不一致。
- **Hurwitz \(\zeta\) 没有函数方程意义下的对称。** 它的函数方程把 \(\zeta(1-s,a)\) 与周期 \(\zeta\) 函数 \(\sum e^{2\pi ina}n^{-s}\) 联系起来，不是关于自身的对称；对称只对本原特征的组合成立。
- **共轭关系要求共轭特征。** \(L(\bar s,\chi)\) 一般不等于 \(\overline{L(s,\chi)}\)；必须同时把 \(\chi\) 换成 \(\bar\chi=\chi^{-1}\)。

## 出处

- Davenport 2000：Hurwitz \(\zeta\) 与 \(L(s,\chi)\) 的分解；T. M. Apostol, *Introduction to Analytic Number Theory*（Apostol 1976）：Hurwitz \(\zeta\) 的延拓与 \(\zeta(-k,a)\)。
\(- H\). Davenport, H. Heilbronn, J. London Math. Soc. 11 (1936)：\(a\) 为有理数（\(a\neq\tfrac12,1\)）或超越数时 \(\zeta(s,a)\) 在 \(\operatorname{Re}s>1\) 中有零点。
- Mathlib（提交 `0df444a360eaa60ab8c11dca51a86af692955474`）：`Mathlib/NumberTheory/LSeries/HurwitzZeta.lean`（`HurwitzZeta.hurwitzZeta`、`HurwitzZeta.hasSum_hurwitzZeta_of_one_lt_re`、`HurwitzZeta.hurwitzZeta_residue_one`）；`Mathlib/NumberTheory/LSeries/HurwitzZetaEven.lean`（`HurwitzZeta.hurwitzZetaEven`）；`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`（`riemannZeta`、`HurwitzZeta.hurwitzZeta_zero`）；`Mathlib/NumberTheory/LSeries/ZMod.lean`（`ZMod.LFunction`）；`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`（`DirichletCharacter.LFunction`）；`Mathlib/NumberTheory/LSeries/HurwitzZetaValues.lean`（`HurwitzZeta.hurwitzZeta_neg_nat`）。
- 归档：`src/Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/LFunctionConj.lean`（`Deduction.LFunctionConjugation.hurwitz_conj`、`Deduction.LFunction_conj`）；`src/Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/poleData.lean`。
