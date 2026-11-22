## 陈述

对每个 \(N\ge1\)、每个模 \(N\) 的 [[dirichlet-character|Dirichlet 特征]] \(\chi\) 与每个 \(\operatorname{Re}s\ge1\) 的 \(s\)，若 \(\chi\neq\mathbf 1_N\) 或 \(s\neq1\)，则

\[
L(s,\chi)\neq0 .
\]

特别地，\(\chi\neq\mathbf 1_N\) 时 \(L(1,\chi)\neq0\)。这是 Mathlib 的 `DirichletCharacter.LFunction_ne_zero_of_one_le_re`，特例是 `LFunction_apply_one_ne_zero`；模 1 时就是 \(\zeta\) 在 \(\operatorname{Re}s\ge1\) 上不为零（[[zeta-nonvanishing-re-one]]）。非本原特征可以归结为本原特征，因为多出的 Euler 因子在 \(\operatorname{Re}s>0\) 上不为零（[[l-function-imprimitive-factors]]）。

**证明梗概。** 分三种情形。

1. **\(\operatorname{Re}s>1\)。** Euler 乘积绝对收敛，\(|L(s,\chi)|\ge\prod_p(1+p^{-\sigma})^{-1}=\zeta(2\sigma)/\zeta(\sigma)>0\)（\(\sigma=\operatorname{Re}s\)）。
2. **\(\operatorname{Re}s=1\)，且 \(\chi^2\neq\mathbf 1_N\) 或 \(s\neq1\)：3-4-1 不等式。** 对 \(\sigma>1\)，由 Euler 乘积的对数，
\[
\log\bigl|L(\sigma,\mathbf 1_N)^3L(\sigma+it,\chi)^4L(\sigma+2it,\chi^2)\bigr|=\sum_{p\nmid N}\sum_{k\ge1}\frac{p^{-k\sigma}}k\bigl(3+4\cos\theta_{p,k}+\cos2\theta_{p,k}\bigr)\ge0,
\]
其中 \(e^{i\theta_{p,k}}=\chi(p)^kp^{-ikt}\)，因为 \(3+4\cos\theta+\cos2\theta=2(1+\cos\theta)^2\ge0\)。若 \(L(1+it,\chi)=0\)，令 \(\sigma\to1^+\)：第一个因子 \(\asymp(\sigma-1)^{-3}\)，第二个是 \(O((\sigma-1)^4)\)，第三个有界（条件保证 \(L(s,\chi^2)\) 在 \(1+2it\) 没有极点），乘积趋于 0，与“不小于 1”矛盾。
3. **实特征 \(\chi\neq\mathbf 1_N\)，\(s=1\)。** 这时 \(\chi^2=\mathbf 1_N\)，上一步失效。考虑 \(F(s)=\zeta(s)L(s,\chi)=\sum_na_nn^{-s}\)，\(a_n=\sum_{d\mid n}\chi(d)\)。\(a_n\) 积性，在 \(p^k\) 处为 \(k+1\)、\(1\) 或 \(0\)（按 \(\chi(p)=1,0,-1\) 与 \(k\) 的奇偶），所以 \(a_n\ge0\) 且 \(a_{m^2}\ge1\)。若 \(L(1,\chi)=0\)，则 \(F\) 的极点被抵消，\(F\) 是整函数；由非负系数的 [[landau-nonnegative-coefficients|Landau 定理]]，\(F\) 的 Dirichlet 级数在一切实数 \(s\) 处收敛，但 \(F(\tfrac12)\ge\sum_ma_{m^2}/m=\infty\)，矛盾。Mathlib 走的是同一个正性思路，用 \(\zeta(-2)=0\) 得到矛盾。对 \(\chi=\chi_D\)，[[class-number-formula-dirichlet|类数公式]]直接给出 \(L(1,\chi_D)>0\)。

## 直观理解

\(L(1,\chi)\neq0\) 等价于素数在模 \(N\) 的各个与 \(N\) 互素的同余类中均匀分布（[[dirichlet-theorem-primes-ap]]）：由[[character-orthogonality|正交关系]]，类 \(a\) 中素数的 \(\sum p^{-s}\) 是 \(\tfrac1{\varphi(N)}\log\tfrac1{s-1}\) 加上诸 \(\bar\chi(a)\log L(s,\chi)\)，后者在 \(s=1\) 有界当且仅当 \(L(1,\chi)\neq0\)。3-4-1 论证的意思是：若 \(L(1+it,\chi)=0\)，则对大多数素数 \(\chi(p)p^{-it}\approx-1\)，于是 \(\chi^2(p)p^{-2it}\approx+1\)，\(L(s,\chi^2)\) 在 \(1+2it\) 附近会像 \(\zeta\) 在 1 附近那样变大，这不可能。实特征在 \(s=1\) 是唯一要单独处理的情形，也是定量上最难的情形（Siegel 零点）。

## 例子

- \(L(1,\chi_{-3})=1-\tfrac12+\tfrac14-\tfrac15+\cdots=\tfrac{\pi}{3\sqrt3}\approx0.604600\)。
- \(L(1,(\cdot/5))=\tfrac{2\log\varepsilon}{\sqrt5}\)，\(\varepsilon=\tfrac{1+\sqrt5}2\)（类数公式，\(h=1\)），约为 \(0.430409\)。
- \(L(1,\chi_{-7})=\pi/\sqrt7\approx1.187410\)（[[quadratic-character-field]]）。
- 复特征 \(\chi_1\) 模 5：\(L(1,\chi_1)\approx0.864806+0.204153i\)。

**实特征情形的系数。** 对 \(\chi_{-3}\)，\(a_n=\sum_{d\mid n}\chi_{-3}(d)\) 在 \(n=1,\dots,12\) 上依次为 \(1,0,1,1,0,0,2,0,1,0,0,1\)：\(a_7=2\)，因为 \(7\equiv1\pmod3\) 在 \(\mathbb Q(\sqrt{-3})\) 中分裂；\(a_2=0\) 而 \(a_4=1\)，因为 2 惯性；\(a_3=a_9=1\)，因为 3 分歧。\(a_n\) 是 \(\mathbb Z[\tfrac{1+\sqrt{-3}}2]\) 中范数为 \(n\) 的理想个数，\(F=\zeta\cdot L(s,\chi_{-3})\) 是这个域的 Dedekind \(\zeta\) 函数，系数非负的原因就在这里。

以上数值由 mpmath 求得，与闭形式一致。3-4-1 不等式在 \(\theta=\pi\) 处取等号：\(3-4+1=0\)，这是它唯一的最小值点，说明常数 3、4、1 不能随意改动。

## 在本问题中的作用

- **平滑函数的定义。** \(G_\chi(x)=\sum_{n\le x}\Lambda(n)\operatorname{Re}\chi(n)(x/n-1)+x\operatorname{Re}\tfrac{L'}{L}(1,\chi)\) 中的线性项要求 \(L(1,\chi)\neq0\)（[[smoothed-chebyshev-functions]]）。有了它，\(G_\chi\) 的 Mellin 变换 \(-\tfrac{L'}{L}(s,\chi)\tfrac1{s(s-1)}+\tfrac{L'}{L}(1,\chi)\tfrac1{s-1}\) 在 \(s=1\) 处解析，主部被线性项抵消；于是在 \(\operatorname{Re}s>0\) 中它的极点恰在 \(L(s,\chi)\) 的零点（主线论文 §2.1，(2.4)–(2.5)）{{status:paper}}。
- **惰性素数恒等式的主项** 含 \(\tfrac{L'}{L}(1,\chi_{-d})\)（[[inert-prime-identity]]）{{status:paper}}。
- **最终陈述 (S2)。** \(\operatorname{Re}s>\tfrac12\) 的半平面包含 \(\operatorname{Re}s\ge1\)，那一部分就是本页的定理；(S2) 的条件“\(\chi\neq1\) 或 \(s\neq1\)”与这里完全相同（[[final-statement-nonvanishing]]）。
- **定量形式。** 第八部需要 \(L(1,\chi)\) 与 \(\operatorname{Re}s=1\) 附近的定量信息：零点区域、Landau–Page 定理与 Siegel 定理（[[zero-free-region-dirichlet]]、[[exceptional-zero-landau-page]]、[[siegel-theorem]]）。开发作为文献输入使用 \(|\tfrac{L'}{L}(1,\chi)-\sum_\rho\tfrac1{1-\rho}|\le C\log3q\)（[[lit-log-derivative-at-one]]）{{status:third-party}}。

## 常见误区

- **平凡特征在 \(s=1\) 是极点，不是零点。** Mathlib 在极点处给 `LFunction` 一个约定值，所以陈述必须排除 \(\chi=\mathbf 1_N\)、\(s=1\) 这一种情形（[[mathlib-junk-values]]）；对 \(N=1\)，约定值 \(\zeta(1)\neq0\)，排除是多余的。
- **“\(L(1,\chi)\neq0\)”是定性的。** 它不给出下界；\(L(1,\chi)\) 对实特征能有多小，正是 Siegel 零点的问题。
- **只有非零性，没有误差项。** \(\operatorname{Re}s=1\) 上不为零（配合 Tauber 型论证）推出算术级数中的素数定理 \(\psi(x;q,a)\sim x/\varphi(q)\)，但给不出误差项；误差项要靠 \(\operatorname{Re}s=1\) 左边的零点区域（[[zero-free-region-dirichlet]]、[[pnt-arithmetic-progressions]]）。

## 出处

- Davenport 2000（*Multiplicative Number Theory*）：Dirichlet 定理，\(L(1,\chi)\neq0\) 的两种证明（复特征与实特征）。
- Mathlib（固定版本 tag v4.33.1）：`Mathlib/NumberTheory/LSeries/Nonvanishing.lean`（`DirichletCharacter.LFunction_ne_zero_of_re_eq_one`、`DirichletCharacter.LFunction_ne_zero_of_one_le_re`、`DirichletCharacter.LFunction_apply_one_ne_zero`、`riemannZeta_ne_zero_of_one_le_re`；文件开头说明了两种情形的证明思路）。
- 主线论文（paper-adriazola-route）§2.1（\(G_\chi\) 的定义 (2.2) 与 Mellin 变换 (2.4)–(2.5)）、Result 3。
