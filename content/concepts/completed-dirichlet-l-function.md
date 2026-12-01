## 定义

记 \(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\)（[[gamma-function]]）。设 \(\chi\) 是模 \(N\) 的 [[dirichlet-character|Dirichlet 特征]]，奇偶指标为 \(\mathfrak a\)（\(\chi(-1)=(-1)^{\mathfrak a}\)，[[character-parity]]）。\(\chi\) 的 **\(\Gamma\) 因子**是
\[
\gamma_\chi(s)=\Gamma_{\mathbb R}(s+\mathfrak a)=\pi^{-(s+\mathfrak a)/2}\,\Gamma\Bigl(\frac{s+\mathfrak a}2\Bigr),
\]
\(\chi\) 的**完全 L 函数**（completed L-function）是
\[
\Lambda(s,\chi)=\gamma_\chi(s)\,L(s,\chi).
\]
这个定义对任意模数的任意特征都有意义，\(\Gamma\) 因子只依赖于奇偶性。取模 \(1\) 的特征，\(\Lambda(s,\mathbf 1_1)=\Gamma_{\mathbb R}(s)\zeta(s)\) 就是[[completed-zeta|完全 zeta 函数]]。

对本原特征（这时 \(N\) 是导子），常用的是对称的归一化
\[
\xi(s,\chi)=\Bigl(\frac N\pi\Bigr)^{(s+\mathfrak a)/2}\Gamma\Bigl(\frac{s+\mathfrak a}2\Bigr)L(s,\chi)=N^{(s+\mathfrak a)/2}\,\Lambda(s,\chi).
\]
两者只差一个处处不为零的整函数因子 \(N^{(s+\mathfrak a)/2}\)，零点与极点相同。[[functional-equation-dirichlet|函数方程]]在两种归一化下分别读作
\[
\xi(s,\chi)=\varepsilon(\chi)\,\xi(1-s,\bar\chi),\qquad
\Lambda(1-s,\chi)=\varepsilon(\chi)\,N^{s-1/2}\,\Lambda(s,\bar\chi),
\]
其中 \(\varepsilon(\chi)\) 是根数（[[gauss-sum]]）。由 \(\xi\) 的形式推出 \(\Lambda\) 的形式，只需把 \(s\) 换成 \(1-s\)、用 \(\varepsilon(\chi)\varepsilon(\bar\chi)=1\)，再代入 \(\xi=N^{(s+\mathfrak a)/2}\Lambda\)。

完全 L 函数的零点与极点可以用局部阶数精确描述。

第一，\(\Gamma\) 没有零点，\(1/\Gamma\) 是整函数，所以 \(1/\gamma_\chi\) 是整函数，它的零点恰为 \(s=-\mathfrak a-2k\)（\(k\ge0\)），都是单零点。于是 \(L(s,\chi)=\Lambda(s,\chi)\cdot\gamma_\chi(s)^{-1}\) 是亚纯函数之间的恒等式，在每一点 \(s_0\) 处
\[
\operatorname{ord}_{s_0}L(s,\chi)=\operatorname{ord}_{s_0}\Lambda(s,\chi)+\begin{cases}1,&s_0\in\{-\mathfrak a,-\mathfrak a-2,\dots\},\\0,&\text{其他}.\end{cases}
\]

第二，在右半平面 \(\operatorname{Re}s>0\) 上，\((s+\mathfrak a)/2\) 的实部为正，不是 \(\Gamma\) 的极点，所以 \(\gamma_\chi(s)\) 有限且不为零（[[endgame-reduction]]）。因此在 \(\operatorname{Re}s>0\) 上 \(L(s,\chi)\) 与 \(\Lambda(s,\chi)\) 的零点相同、阶数相同；主特征的 \(L\) 函数在 \(s=1\) 的单极点也原样保留在 \(\Lambda\) 中。

第三，若 \(\chi\) 是非主的本原特征，\(\Lambda(s,\chi)\) 是整函数（它是 \(\theta\) 级数的 Mellin 变换，见[[functional-equation-dirichlet]]），并且由函数方程，它在 \(\operatorname{Re}s<0\) 与 \(\operatorname{Re}s=0\) 上都不为零。代入第一条：\(L(s,\chi)\) 在左半平面的零点恰是 \(s=-\mathfrak a-2k\)，都是单零点，这就是平凡零点；\(\Lambda\) 的零点恰是 \(L\) 的非平凡零点。

第四，其余情形由此推出。若 \(\chi\) 非主但不本原，\(\Lambda(s,\chi)=\Lambda(s,\chi^*)\prod_{p\mid N}(1-\chi^*(p)p^{-s})\)（\(\chi\) 与 \(\chi^*\) 同奇偶，[[l-function-imprimitive-factors]]），它仍是整函数，只在虚轴上多出零点。模 \(1\) 的特征是例外：\(\zeta(0)=-\tfrac12\neq0\)，\(\Gamma_{\mathbb R}(s)\) 在 \(s=0\) 的极点没有被抵消，所以 \(\Lambda(s,\mathbf 1_1)\) 在 \(s=0\) 与 \(s=1\) 都有单极点。对 \(N>1\)，\(\Lambda(s,\mathbf 1_N)=\Lambda(s,\mathbf 1_1)\prod_{p\mid N}(1-p^{-s})\)，乘积在 \(s=0\) 的零点抵消了这个极点，只剩 \(s=1\) 处的极点。

## 直观理解

\(\Gamma_{\mathbb R}(s)=\int_{\mathbb R}e^{-\pi x^2}|x|^{s}\,\tfrac{dx}{|x|}\) 是实数域上的局部 zeta 积分，可以看成无穷素位处的 Euler 因子：有限素位 \(p\) 贡献 \((1-\chi(p)p^{-s})^{-1}\)，无穷素位贡献 \(\Gamma_{\mathbb R}(s+\mathfrak a)\)，导子贡献 \(N^{s/2}\)。补上无穷处的因子之后，完全 L 函数成为 \(\theta\) 级数的 Mellin 变换，函数方程才成为干净的 \(s\leftrightarrow1-s\) 对称。

## 例子

\(\chi_{-3}\)（奇，\(N=3\)）。\(\xi(s,\chi_{-3})=(3/\pi)^{(s+1)/2}\Gamma(\tfrac{s+1}2)L(s,\chi_{-3})\)。在 \(s=1\)，\(L(1,\chi_{-3})=\tfrac{\pi}{3\sqrt3}\)，所以 \(\xi(1)=\tfrac3\pi\cdot\Gamma(1)\cdot\tfrac{\pi}{3\sqrt3}=\tfrac1{\sqrt3}\)。在 \(s=0\)，\(L(0,\chi_{-3})=-\tfrac13\bigl(1\cdot1+2\cdot(-1)\bigr)=\tfrac13\)，所以 \(\xi(0)=\bigl(\tfrac3\pi\bigr)^{1/2}\Gamma(\tfrac12)\cdot\tfrac13=\tfrac1{\sqrt3}\)。\(\xi(0)=\xi(1)\)，正是 \(\chi_{-3}\) 为实特征、根数为 \(1\) 时函数方程的要求。不含导子的归一化下 \(\Lambda(1)=\pi^{-1}\Gamma(1)\cdot\tfrac{\pi}{3\sqrt3}=\tfrac1{3\sqrt3}\)，\(\Lambda(0)=\pi^{-1/2}\Gamma(\tfrac12)\cdot\tfrac13=\tfrac13\)，满足 \(\Lambda(0)=3^{1/2}\,\Lambda(1)\)，即 \(s=1\) 时的 \(\Lambda(1-s,\chi)=\varepsilon(\chi)N^{s-1/2}\Lambda(s,\bar\chi)\)。

\(\chi_5=(\cdot/5)\)（偶，\(N=5\)）。\(\xi(s,\chi_5)=(5/\pi)^{s/2}\Gamma(s/2)L(s,\chi_5)\)。在 \(s=1\)，\(\xi(1)=(5/\pi)^{1/2}\Gamma(\tfrac12)L(1,\chi_5)=\sqrt5\,L(1,\chi_5)=2\log\tfrac{1+\sqrt5}2\approx0.962424\)（类数公式，[[quadratic-character-field]]）。在 \(s=0\)，\(\Gamma(s/2)\sim2/s\) 有单极点，而 \(L(0,\chi_5)=0\)（[[character-parity]] 的例子），二者抵消，\(\xi(0)=2L'(0,\chi_5)\)。根数为 \(1\)，函数方程给出 \(\xi(0)=\xi(1)\)，即 \(L'(0,\chi_5)=\log\tfrac{1+\sqrt5}2\approx0.481212\)；直接对 \(L(s,\chi_5)\) 数值求导得到同一个值。

平凡零点。奇特征的 \(\Gamma((s+1)/2)\) 在 \(s=-1,-3,\dots\) 有极点，\(\xi\) 在那里有限，所以 \(L(-1,\chi_{-3})=L(-3,\chi_{-3})=\dots=0\)。

函数方程对模不超过 \(30\) 的全部本原特征的数值核对（用 \(\xi\) 的归一化）见[计算一栏](#/computations?at=functional-equations)。

## 在本问题中的作用

从半平面过渡到临界线时（[[endgame-reduction]]），主线在临界带中使用完全 L 函数。设 \(\psi\) 本原，\(0<\operatorname{Re}s<1\)，\(L(s,\psi)=0\)。由第二条 \(\Lambda(s,\psi)=0\)；函数方程给出 \(\Lambda(1-s,\bar\psi)=0\)；\(1-s\) 也在右半平面中，再用一次第二条得 \(L(1-s,\bar\psi)=0\)。若 \(\operatorname{Re}s<\tfrac12\)，则 \(\operatorname{Re}(1-s)>\tfrac12\)，这与半平面 \(\operatorname{Re}s>\tfrac12\) 上的非零性矛盾。所以半平面上的非零性推出临界带中的零点都在临界线上。这里只用到 \(\Gamma\) 因子在右半平面不为零，不涉及左半平面中的抵消。

在[[choice-of-d]]中，完全 L 函数以 \(\Gamma_j(s)L(s,\chi)\) 的形式出现，\(\Gamma_j(s)=\tfrac12\Gamma_{\mathbb R}(s+j)\)，它是本原扭的 theta 级数的 Mellin 变换（[[dirichlet-theta-series]]）。那里需要 \(\Gamma\) 因子在 \(\tfrac12\le\operatorname{Re}s\le1\) 中的一个矩形上有正的下界；这成立，因为 \(\Gamma_{\mathbb R}(s+j)\) 在 \(\operatorname{Re}s>0\) 中既无零点也无极点。

## 常见误区

两种归一化不要混用：\(\xi\) 的函数方程中没有导子的幂，\(\Lambda\) 的函数方程多出 \(N^{s-1/2}\)，把一种归一化的公式用到另一种上，会差一个 \(N\) 的幂。

\(\Gamma\) 因子在左半平面不是无害的：在 \(s=-\mathfrak a-2k\) 处 \(\gamma_\chi\) 有极点，\(L\) 的阶数比 \(\Lambda\) 高 \(1\)。所以“\(L\) 与 \(\Lambda\) 零点相同”只在右半平面成立。

## 出处

- Davenport 2000：\(\Gamma\) 因子、\(\xi(s,\chi)\) 与 \(\theta\) 级数，平凡零点。
- Iwaniec–Kowalski 2004：完全 L 函数与无穷处的局部因子。
- Tate 1967：局部 zeta 积分。
- Lean，commit `72fead10`：Mathlib 的 `DirichletCharacter.gammaFactor`、`DirichletCharacter.completedLFunction` 与 `DirichletCharacter.LFunction_eq_completed_div_gammaFactor`；`Lib/Analytic/ZeroSymmetry.lean` 中的 `New.gammaFactor_eq_zero_or_LFunction_one_sub_eq_zero`；`Lib/Analytic/DirichletTheta.lean` 中的 `New.gaussianMellin_eq`（\(\Gamma_j(s)=\Gamma_{\mathbb R}(s+j)/2\)）与 `New.hasMellin_thetaSeries_char`。
