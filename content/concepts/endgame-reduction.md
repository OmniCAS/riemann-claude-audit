## 陈述

对整数\(N\ge1\)与模\(N\)的 Dirichlet 特征\(\chi\)（[[dirichlet-character]]），\(L(s,\chi)\)表示\(\sum_{n\ge1}\chi(n)n^{-s}\)在\(\mathbb C\)上的亚纯延拓：\(\chi\)非主时它是整函数，\(\chi\)为主特征时它只有一个单极点\(s=1\)（[[dirichlet-l-function]]）。模\(1\)的唯一特征给出\(\zeta(s)\)。最终陈述是下面四条。

- **(S1)** 对每个\(s\in\mathbb C\)：若\(\zeta(s)=0\)，\(s\notin\{-2,-4,-6,\dots\}\)且\(s\ne1\)，则\(\operatorname{Re}s=\tfrac12\)。
- **(S2)** 对每个\(N\ge1\)、模\(N\)的每个 Dirichlet 特征\(\chi\)以及每个满足\(\operatorname{Re}s>\tfrac12\)的\(s\)：若\(\chi\)非主或\(s\ne1\)，则\(L(s,\chi)\ne0\)。
- **(S3)** 对每个\(N\ge1\)、模\(N\)的每个 Dirichlet 特征\(\chi\)（本原与否均可）以及每个满足\(0<\operatorname{Re}s<1\)的\(s\)：若\(L(s,\chi)=0\)，则\(\operatorname{Re}s=\tfrac12\)。
- **(S4)** 与 (S3) 相同，但只对本原特征\(\chi\)。

形式化以五个 Lean 声明结束，它们的陈述就是这些：(S1) 出现两次：两个声明的类型是两个不同的常量，按定义展开后是同一个类型（[[final-statement-rh]]）；然后是 (S2)、(S3)、(S4)。(S1) 是黎曼猜想（[[riemann-hypothesis]]），对所有\(s\in\mathbb C\)陈述，而不限于临界带；(S2) 是 Dirichlet \(L\)函数广义黎曼猜想的半平面形式，(S3) 是它的临界线形式（[[grh-dirichlet]]）。

**定理 1。** 由 (S2) 可推出 (S1)、(S3) 与 (S4)。

(S2) 是[[one-sided-criterion]]的推论 3；路线的其余部分声称证明的就是它。定理 1 是借助函数方程从半平面过渡到临界线的经典论证。

陈述中有几处是有意为之。\(s=1\)是极点而不是零点；形式化的陈述在那里给\(\zeta\)与\(L(\cdot,\chi)\)一个有限的值（[[mathlib-junk-values]]），所以 (S1) 与 (S2) 明确把它排除。(S1) 没有排除\(s=0\)，因为\(\zeta(0)=-\tfrac12\)。(S3) 对\(\operatorname{Re}s\le0\)不作任何断言：非本原特征的\(L(s,\chi)\)在直线\(\operatorname{Re}s=0\)上有零点（见例子）。(S4) 是 (S3) 的特例。

## Gamma 因子、Euler 因子与换级

记\(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\)（[[gamma-function]]）。

**引理 2（Gamma 因子）。** \(\Gamma_{\mathbb R}\)没有零点，它的极点恰是\(0,-2,-4,\dots\)；所以\(1/\Gamma_{\mathbb R}\)是整函数，零点恰是这些点。对\(\mathfrak a\in\{0,1\}\)与\(\operatorname{Re}s>0\)，\(\Gamma_{\mathbb R}(s+\mathfrak a)\)有限且不为零。

*证明。* \(\Gamma\)没有零点，单极点恰在\(0,-1,-2,\dots\)，所以\(1/\Gamma\)是整函数，零点恰在这些点；\(\pi^{-s/2}\)是没有零点的整函数。\(\Gamma(s/2)\)的极点是\(s/2\in\{0,-1,-2,\dots\}\)的点。若\(\operatorname{Re}s>0\)，则\(\operatorname{Re}\frac{s+\mathfrak a}2>0\)，不是极点。\(\blacksquare\)

**引理 3（Euler 因子）。** 设\(\chi\)是 Dirichlet 特征，\(p\)是素数，\(\operatorname{Re}s\ne0\)。则\(1-\chi(p)p^{-s}\ne0\)。

*证明。* 若\(\chi(p)=0\)，这个因子是\(1\)。否则\(\chi(p)\)是单位根，而\(|\chi(p)p^{-s}|=p^{-\operatorname{Re}s}\ne1\)。\(\blacksquare\)

**引理 4（换级）。** 设\(\chi\)是模\(N\)的特征，\(\psi\)是诱导它的模\(M\mid N\)本原特征：\(\gcd(n,N)=1\)时\(\chi(n)=\psi(n)\)，否则\(\chi(n)=0\)（[[induced-character]]）。

1. \(\chi(-1)=\psi(-1)\)，所以\(\chi\)与\(\psi\)的奇偶性相同（[[character-parity]]）。
2. \(\overline\chi\)由\(\overline\psi\)诱导，而\(\overline\psi\)是模\(M\)的本原特征。
3. \(\chi\)是主特征当且仅当\(\psi\)是模\(1\)的平凡特征，其\(L\)函数是\(\zeta\)。
4. 若\(\psi\)非平凡或\(s\ne1\)，则
\[
L(s,\chi)=L(s,\psi)\prod_{p\mid N}\bigl(1-\psi(p)p^{-s}\bigr).
\]

*证明。* 第 1 条成立是因为\(-1\)与\(N\)互素。第 2 条：\(\overline\chi\)在与\(N\)互素的整数上与\(\overline\psi\)一致，而\(\overline\psi\)不是从\(M\)的真因子诱导来的，否则\(\psi\)也是。第 3 条：\(\chi\)为主特征当且仅当对所有与\(N\)互素的\(n\)有\(\psi(n)=1\)，对本原的\(\psi\)这意味着\(M=1\)。第 4 条：当\(\operatorname{Re}s>1\)时，Euler 乘积给出
\[
L(s,\chi)=\prod_{p\nmid N}\bigl(1-\psi(p)p^{-s}\bigr)^{-1}=L(s,\psi)\prod_{p\mid N}\bigl(1-\psi(p)p^{-s}\bigr),
\]
其中\(p\mid M\)的因子都是\(1\)。两边都是\(\mathbb C\)上的亚纯函数，除了\(\psi\)平凡时的\(s=1\)之外没有极点，所以等式在所述范围内成立（[[l-function-imprimitive-factors]]）。\(\blacksquare\)

## 零点的对称

**定理 5（函数方程）。** 设\(\psi\)是模\(M\)的本原特征，奇偶性为\(\mathfrak a\in\{0,1\}\)，即\(\psi(-1)=(-1)^{\mathfrak a}\)，令\(\Lambda(s,\psi)=\Gamma_{\mathbb R}(s+\mathfrak a)L(s,\psi)\)。若\(M>1\)，\(\Lambda(s,\psi)\)是整函数；若\(M=1\)，\(\Lambda(s)=\Gamma_{\mathbb R}(s)\zeta(s)\)除了\(s=0\)与\(s=1\)处的单极点外全纯。两种情形下都有
\[
\Lambda(1-s,\psi)=\varepsilon(\psi)\,M^{s-1/2}\,\Lambda(s,\overline\psi),\qquad\varepsilon(\psi)=\frac{\tau(\psi)}{i^{\mathfrak a}\sqrt M},\quad|\varepsilon(\psi)|=1 .
\]

这是经典结果（[[functional-equation-dirichlet]]，[[completed-dirichlet-l-function]]，[[completed-zeta]]）；本页不证明它。除 (S2) 与引理 2–4 之外，它是定理 1 唯一的输入。

**命题 6（零点的对称）。** 设\(\chi\)是模\(N\)的 Dirichlet 特征，奇偶性为\(\mathfrak a\)，本原与否均可，且\(L(s,\chi)=0\)，\(\operatorname{Re}s\ne0\)，\(s\ne1\)。则\(s\)是\(\Gamma_{\mathbb R}(s+\mathfrak a)\)的极点，或者\(L(1-s,\overline\chi)=0\)。

*证明。* 设模\(M\)的本原特征\(\psi\)诱导\(\chi\)；由引理 4，它的奇偶性是\(\mathfrak a\)。因为\(s\ne1\)，引理 4 给出\(0=L(s,\chi)=L(s,\psi)\prod_{p\mid N}(1-\psi(p)p^{-s})\)，由引理 3 乘积不为零，所以\(L(s,\psi)=0\)。设\(s\)不是\(\Gamma_{\mathbb R}(s+\mathfrak a)\)的极点。由于\(s\ne0,1\)，\(\Lambda(\cdot,\psi)\)在\(s\)处全纯（\(M=1\)时也是），且\(\Lambda(s,\psi)=\Gamma_{\mathbb R}(s+\mathfrak a)L(s,\psi)=0\)。对本原特征\(\overline\psi\)用定理 5，得\(\Lambda(1-s,\overline\psi)=\varepsilon(\overline\psi)M^{s-1/2}\Lambda(s,\psi)=0\)。由于\(1-s\ne0,1\)，\(\Lambda(\cdot,\overline\psi)\)在\(1-s\)处全纯，又因为\(1/\Gamma_{\mathbb R}\)是整函数（引理 2），
\[
L(1-s,\overline\psi)=\Lambda(1-s,\overline\psi)\cdot\Gamma_{\mathbb R}(1-s+\mathfrak a)^{-1}=0 .
\]
最后，\(\overline\chi\)由\(\overline\psi\)诱导且\(1-s\ne1\)，引理 4 给出\(L(1-s,\overline\chi)=L(1-s,\overline\psi)\prod_{p\mid N}(1-\overline\psi(p)p^{s-1})=0\)。\(\blacksquare\)

假设\(\operatorname{Re}s\ne0\)用于消去 Euler 因子，并保证\(s\ne0\)；最后一步不需要这个假设，因为一个因子为零，乘积就为零。

## 定理 1 的证明

*(S3)。* 设\(\chi\)是模\(N\)的特征，\(L(s,\chi)=0\)，\(0<\operatorname{Re}s<1\)。则\(s\ne1\)，\(1-s\ne1\)，\(\operatorname{Re}s\ne0\)。由引理 2，\(s\)不是\(\Gamma_{\mathbb R}(s+\mathfrak a)\)的极点，所以命题 6 给出\(L(1-s,\overline\chi)=0\)。若\(\operatorname{Re}s>\tfrac12\)，对\(\chi\)在\(s\)处用 (S2) 会得到\(L(s,\chi)\ne0\)；所以\(\operatorname{Re}s\le\tfrac12\)。若\(\operatorname{Re}(1-s)>\tfrac12\)，对\(\overline\chi\)在\(1-s\)处用 (S2) 会得到\(L(1-s,\overline\chi)\ne0\)；所以\(\operatorname{Re}(1-s)\le\tfrac12\)。因此\(\operatorname{Re}s=\tfrac12\)。

*(S4)* 是 (S3) 对本原\(\chi\)的特例。

*(S1)。* 设\(\zeta(s)=0\)，\(s\ne1\)，\(s\notin\{-2,-4,\dots\}\)。由于\(\zeta(0)=-\tfrac12\)，也有\(s\ne0\)，所以由引理 2，\(s\)不是\(\Gamma_{\mathbb R}\)的极点。由于\(s\ne0,1\)，\(\Lambda(s)=\Gamma_{\mathbb R}(s)\zeta(s)=0\)，而定理 5 取\(M=1\)给出\(\Lambda(1-s)=\Lambda(s)=0\)。由于\(1-s\ne0,1\)，\(\zeta(1-s)=\Lambda(1-s)\,\Gamma_{\mathbb R}(1-s)^{-1}=0\)。\(\zeta\)是模\(1\)特征的\(L\)函数，且\(s\ne1\)，\(1-s\ne1\)；所以取\(N=1\)的 (S2) 分别用在\(s\)与\(1-s\)处，给出\(\operatorname{Re}s\le\tfrac12\)与\(\operatorname{Re}(1-s)\le\tfrac12\)。因此\(\operatorname{Re}s=\tfrac12\)。\(\blacksquare\)

(S1) 的证明不用 Euler 因子，也不限于临界带：\(\operatorname{Re}s\le0\)处若有平凡零点以外的零点，它会被反射成\(\operatorname{Re}(1-s)\ge1\)处的零点，而这被 (S2) 排除。

## 例子

*直线\(\operatorname{Re}s=0\)上的零点。* 设\(\chi\)是由模\(4\)的特征\(\chi_{-4}\)诱导的模\(12\)特征。由于\(\chi_{-4}(2)=0\)，\(\chi_{-4}(3)=-1\)，引理 4 给出\(L(s,\chi)=L(s,\chi_{-4})(1+3^{-s})\)。这个因子在\(3^{-s}=-1\)，即\(s=(2k+1)\pi i/\log3\)处为零，最近的是\(\pm2.8596\,i\)。它们是\(L(s,\chi)\)的实部为\(0\)的零点，并且不被反射：\(1-s\)的实部是\(1\)，那里没有\(L\)函数为零。这时命题 6 的假设\(\operatorname{Re}s\ne0\)不成立，这是 (S3) 限于\(0<\operatorname{Re}s<1\)的原因之一。离开这条直线，这个因子不会为零；例如在\(\operatorname{Re}s=0.3\)上，\(|1+3^{-s}|\ge1-3^{-0.3}=0.2808\)。另一个原因是点\(s=0\)：对每个非主的偶特征\(\chi\)（本原的也不例外），\(L(0,\chi)=0\)。

*平凡零点与点\(0\)。* 平凡零点是\(\Gamma_{\mathbb R}\)的那些使\(\Lambda\)有限的极点。在\(s=-2\)处，\(\Lambda(-2)=\Lambda(3)=\pi^{-3/2}\Gamma(\tfrac32)\zeta(3)=\zeta(3)/(2\pi)=0.19131\)，有限且不为零，而\(\Gamma_{\mathbb R}\)有极点；所以\(\zeta(-2)=\Lambda(-2)/\Gamma_{\mathbb R}(-2)=0\)。在\(s=0\)处二者都有极点：\(\Lambda(s)=\Lambda(1-s)\sim-1/s\)，因为\(\Lambda\)在\(1\)处的留数是\(\pi^{-1/2}\Gamma(\tfrac12)=1\)，而\(\Gamma_{\mathbb R}(s)\sim2/s\)。因此\(\zeta(0)=-\tfrac12\)，这一点不是零点，(S1) 的证明必须单独把它排除。

## 在本问题中的作用

定理 1 是这条路线的最后一步。它是从 (S2) 出发的条件推导，而路线声称从[[one-sided-criterion]]与[[one-sided-bound]]推出 (S2)；本页的任何内容都与 (S2) 是否成立无关。这个推导只用到函数方程、Gamma 函数与 Euler 因子。在判据的推论 3 中，从模\(N\)的特征过渡到它诱导的模\(18480N\)的特征时，引理 4 是反方向使用的：\(L(s,\chi)\)的零点也是乘积\(L(s,\chi)\prod(1-\chi(p)p^{-s})\)的零点，所以那里不需要 Euler 因子不为零。在从 (S2) 到最终陈述的推导中，引理 3 只在命题 6 中用到；它还用在[[choice-of-d]]的定理 2 的证明中。反过来，(S3) 加上\(L(s,\chi)\)在\(\operatorname{Re}s\ge1\)上不为零这一经典事实（[[zeta-nonvanishing-re-one]]）又给出 (S2)，所以 (S2) 与 (S3) 是 Dirichlet \(L\)函数广义黎曼猜想的两种等价形式。

## 出处

- Lean，在 commit `72fead10` 处对照：`Main.lean` 中的五个最终声明 `riemannHypothesis`、`riemannZeta_eq_zero_re`、`LFunction_ne_zero_of_half_lt_re`、`LFunction_eq_zero_re`、`LFunction_eq_zero_re_of_isPrimitive`，以及 `Statements.lean` 中的定义 `RiemannZetaZerosOnLine`（S1）、`DirichletLNonvanishingRightOfHalf`（S2）、`DirichletLZerosOnLine`（S3）、`PrimitiveDirichletLZerosOnLine`（S4）；Mathlib 的 `RiemannHypothesis` 逐字就是 (S1)。`New.grh`（S2，在 `New/Reduction/OneSidedBound.lean` 中）；`New/Main.lean` 中的 `New.zeros_on_line`（由 S2 推 S3）与 `New.zeta_zeros_on_line`（由 S2 推 S1）；(S4) 在 `Main.lean` 中直接由 (S3) 得到。`Lib/Analytic/ZeroSymmetry.lean` 中的 `New.prod_euler_factor_ne_zero`（引理 3，对整除\(N\)的素数之积）、`New.exists_isPrimitive_changeLevel_eq`（引理 4 中本原特征\(\psi\)的存在）、`New.gammaFactor_changeLevel`（引理 4 第 1 条，写成\(\chi\)与\(\psi\)的 Gamma 因子相等）与 `New.gammaFactor_eq_zero_or_LFunction_one_sub_eq_zero`（命题 6）。
- Mathlib（仓库所钉的版本）：`DirichletCharacter.conductor_inv`（引理 4 第 2 条：\(\overline\psi\)是本原的；\(\overline\psi\)诱导\(\overline\chi\)，因为换级与取逆可交换，即 `map_inv`）、`DirichletCharacter.LFunction_changeLevel`（引理 4 第 4 条，它的假设针对诱导用的特征：该特征非平凡或\(s\ne1\)；代码总是直接满足这个假设，所以第 3 条没有单独的声明）、`DirichletCharacter.LFunction_eq_completed_div_gammaFactor`、`DirichletCharacter.IsPrimitive.completedLFunction_one_sub` 与 `DirichletCharacter.rootNumber`（定理 5）、`DirichletCharacter.LFunction_modOne_eq`、`DirichletCharacter.LFunction_ne_zero_of_one_le_re`；`riemannZeta_zero`、`riemannZeta_def_of_ne_zero`、`completedRiemannZeta_one_sub`、`Complex.Gammaℝ_eq_zero_iff`、`Complex.Gammaℝ_ne_zero_of_re_pos`。该库在\(\Gamma_{\mathbb R}\)的极点处给它赋值\(0\)，并在\(s\ne0\)处定义\(L=\Lambda/\Gamma_{\mathbb R}\)；这与上文使用整函数\(1/\Gamma_{\mathbb R}\)的做法一致。它给特征\(\chi\)的 Gamma 因子在\(\chi\)为偶时是\(\Gamma_{\mathbb R}(s)\)，为奇时是\(\Gamma_{\mathbb R}(s+1)\)，与本页相同。
- Liu，*The Rhythm of Primes*，§1.1（第 3 页：五条陈述），定理 9.7 与 9.8（第 38 页），附录 B，引理 B.16 与命题 B.17（第 463 页）；上文的证明依循此书。
- Davenport 2000，第 5、9 章（本原特征，函数方程）；Montgomery–Vaughan 2007，第 10 章；Titchmarsh 1986（\(\zeta\)的函数方程与平凡零点）。
- 数值用双精度计算。
