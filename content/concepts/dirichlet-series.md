## 内容

**定义。** 给定数列 \(a:\mathbb N_{\ge1}\to\mathbb C\)，它的 **Dirichlet 级数**是
\[
D_a(s)=\sum_{n\ge1}a_n\,n^{-s},\qquad n^{-s}=e^{-s\log n},\quad s=\sigma+it .
\]
由于 \(|n^{-s}|=n^{-\sigma}\)，收敛性只取决于 \(\sigma=\operatorname{Re}s\)。

**收敛横坐标。** 若级数在 \(s_0\) 处收敛，则它在每个 \(\operatorname{Re}s>\operatorname{Re}s_0\) 处收敛，且在每个扇形 \(|\arg(s-s_0)|\le\theta<\tfrac\pi2\) 上一致收敛（分部求和）。所以存在 \(\sigma_c\in[-\infty,\infty]\)（**收敛横坐标**），级数在 \(\operatorname{Re}s>\sigma_c\) 收敛、在 \(\operatorname{Re}s<\sigma_c\) 发散；同样有**绝对收敛横坐标** \(\sigma_a\)，且
\[
\sigma_c\le\sigma_a\le\sigma_c+1 .
\]
在 \(\operatorname{Re}s>\sigma_c\) 上 \(D_a\) 全纯，可以逐项求导：\(D_a'(s)=-\sum a_n\log n\,n^{-s}\)。系数由函数唯一决定：若 \(D_a(\sigma)=0\) 对一列 \(\sigma\to+\infty\) 成立，则所有 \(a_n=0\)。

**乘积与卷积。** 在两个级数共同的绝对收敛半平面里，
\[
D_a(s)\,D_b(s)=D_{a*b}(s),\qquad (a*b)(n)=\sum_{d\mid n}a(d)\,b(n/d),
\]
这是把 \((dm)^{-s}=d^{-s}m^{-s}\) 按乘积 \(n=dm\) 重新分组。Dirichlet 卷积是数论函数的乘法，单位元是 \(\delta(n)=[n=1]\)。

**三个基本例子。**

| 系数 | 级数 | \(\sigma_c\) | \(\sigma_a\) |
|---|---|---|---|
| \(a_n=1\) | \(\zeta(s)\) | 1 | 1 |
| \(a_n=\chi(n)\)，\(\chi\) 非平凡 | \(L(s,\chi)\) | 0 | 1 |
| \(a_n=\Lambda(n)\) | \(-\zeta'(s)/\zeta(s)\) | 1 | 1 |

第二行：部分和 \(\sum_{n\le x}\chi(n)\) 有界，分部求和给出 \(\sigma>0\) 时收敛；而 \(\sum|\chi(n)|n^{-\sigma}\) 在 \(\sigma\le1\) 时发散。第三行来自 [[euler-product|Euler 乘积]]取对数导数，\(\Lambda\) 是 [[von-mangoldt-function|von Mangoldt 函数]]。

**从函数回到系数（Perron 公式）。** 对 \(c>\max(0,\sigma_a)\) 与非整数 \(x>0\)，
\[
\sum_{n\le x}a_n=\frac1{2\pi i}\int_{c-i\infty}^{c+i\infty}D_a(s)\,\frac{x^s}{s}\,ds ,
\]
积分条件收敛（[[perron-formula]]）。把 \(1/s\) 换成 \(1/(s(s-1))\)，核衰减得更快，积分绝对收敛，左边换成带斜坡权重的和 \(\sum_n a_n(x/n-1)_+\)。这正是第一部选择斜坡权重的原因。

## 直观理解

Dirichlet 级数之于乘法，就像幂级数之于加法：幂级数的乘积对应系数的加法卷积 \(\sum_{i+j=n}\)，Dirichlet 级数的乘积对应乘法卷积 \(\sum_{dm=n}\)。所以积性函数的级数分解成素数上的乘积，算术基本定理变成函数恒等式。

令 \(u=\log n\)，\(n^{-s}=e^{-su}\)：Dirichlet 级数是一个阶梯函数的 Laplace 变换（[[laplace-transform]]）。\(\operatorname{Re}s\) 控制衰减，\(\operatorname{Im}s\) 是频率。收敛区域是半平面而不是圆盘；系数非负时，函数在实轴上的收敛横坐标处必有奇点（[[landau-nonnegative-coefficients]]），这是第一部判据的出发点。

## 例子

**条件收敛与绝对收敛不同。** 对模 4 的非平凡特征 \(\chi_4\)，\(s=\tfrac12\) 处的级数 \(1-\tfrac1{\sqrt3}+\tfrac1{\sqrt5}-\tfrac1{\sqrt7}+\cdots\) 是项递减趋于 0 的交错级数，收敛；但 \(\sum n^{-1/2}\) 发散，所以不绝对收敛。这就是 \(\sigma_c=0<1=\sigma_a\)。在 \(s=1\) 处级数收敛到 \(\pi/4\)。

**\(\zeta^2\) 的系数是除数个数。** \((1*1)(n)=\sum_{d\mid n}1=d(n)\)，所以 \(\zeta(s)^2=\sum d(n)n^{-s}\)。取 \(n=12\)：分解 \(12=dm\) 有 \((1,12),(2,6),(3,4),(4,3),(6,2),(12,1)\) 六种，\(d(12)=6\)。

**\(\Lambda*1=\log\)。** \(n=12\) 的因子是 \(1,2,3,4,6,12\)，
\[
\sum_{d\mid12}\Lambda(d)=\Lambda(2)+\Lambda(3)+\Lambda(4)=\log2+\log3+\log2=\log12 ,
\]
其余因子不是素数幂，\(\Lambda\) 为 0。写成级数就是 \(\zeta(s)\cdot\bigl(-\zeta'(s)/\zeta(s)\bigr)=-\zeta'(s)=\sum\log n\,n^{-s}\)。同理 \(\mu*1=\delta\) 给出 \(\zeta(s)\sum\mu(n)n^{-s}=1\)。

**斜坡权重。** 对 \(n\ge1\)、\(\operatorname{Re}s>1\)，
\[
\int_n^\infty\Bigl(\frac xn-1\Bigr)x^{-s-1}\,dx=\frac1n\cdot\frac{n^{1-s}}{s-1}-\frac{n^{-s}}{s}=\frac{n^{-s}}{s(s-1)} .
\]
所以把 \(\Lambda(n)\) 乘以斜坡 \((x/n-1)_+\) 再求和，Mellin 变换就是 Dirichlet 级数 \(-\zeta'/\zeta\) 除以 \(s(s-1)\)。

**反过来验证。** 对 \(c>1\)、\(y>0\)，\(\frac1{2\pi i}\int_{(c)}y^s\frac{ds}{s(s-1)}=(y-1)_+\)。当 \(y>1\) 时把积分线左移：被积函数在 \(s=1\) 的留数是 \(y\)，在 \(s=0\) 的留数是 \(y^0/(0-1)=-1\)，合计 \(y-1\)；当 \(y<1\) 时右移，\(|y^s|\to0\) 且没有极点，积分为 0。\(y=1\) 两边都是 0，斜坡连续，这是它比 Perron 公式中的阶跃函数好的地方。

## 在本问题中的作用

- **平滑 Chebyshev 函数。** 第一部的 \(G\) 与 \(G_\chi\) 是带斜坡权重的素数和（[[smoothed-chebyshev-functions]]）；上面的积分把它们的 Mellin 变换化为 \(-\tfrac{L'}{L}(s,\chi)\big/\bigl(s(s-1)\bigr)\) 加上抵消 \(s=1\) 处主部的项（[[mellin-transform-chebyshev]]），这一恒等式由主线论文 §2.1 在文中证明 {{status:paper}}。[带窗口的 Landau 判据](#/book/s-landau)就是在这个 Mellin 变换上工作的（[[windowed-landau-criterion]]）。
- **对数导数。** \(-\zeta'/\zeta=\sum\Lambda(n)n^{-s}\) 与 \(-L'/L=\sum\Lambda(n)\chi(n)n^{-s}\)（[[log-derivative-l]]）把零点变成极点，零点就是这样进入判据的。
- **最终陈述不用级数。** (S1)–(S4) 用的是 `riemannZeta` 与 `DirichletCharacter.LFunction` {{status:code-review}}。它们是[[analytic-continuation|解析延拓]]，不是级数 `LSeries`；后者只在 \(\operatorname{Re}s>1\) 上与它们相等（[[dirichlet-l-function]]）{{status:mathlib}}。

## 常见误区

- **Mathlib 的 `LSeries` 在不绝对收敛处取 0。** `LSeries f s` 定义为 \(\sum'\) 求和，而 \(\mathbb C\) 中的可和就是绝对可和；不可和时值为 0（`LSeries.eq_zero_of_not_LSeriesSummable`）。所以即使级数在 \(s=1\) 处条件收敛到 \(\pi/4\)，`LSeries χ₄ 1` 也是 0，而 `LFunction χ₄ 1` 才是 \(\pi/4\)。
- **Mathlib 在 \(n=0\) 处放一个 0 项。** `LSeries.term f s 0 = 0`，所以数列 \(f\) 在 0 处的值无关紧要。
- **横坐标可以是 \(\pm\infty\)。** Mathlib 的 `abscissaOfAbsConv` 取值在扩展实数 `EReal` 中。
- **收敛横坐标处不一定有奇点。** \(L(s,\chi_4)\) 的 \(\sigma_c=0\)，函数却是整函数；与幂级数不同，Dirichlet 级数的收敛边界上可以没有任何奇点。只有系数非负时，Landau 定理才保证实点 \(\sigma_c\) 是奇点；第一部的判据正是绕开这一条件的版本。
- **级数的收敛域不是函数的定义域。** \(\zeta\) 的级数只在 \(\operatorname{Re}s>1\) 收敛，函数却延拓到 \(\mathbb C\setminus\{1\}\)。

## 出处

- Davenport 2000（*Multiplicative Number Theory*）：特征的 \(L\) 级数与收敛性。
- Montgomery–Vaughan 2007（*Multiplicative Number Theory I*）：Dirichlet 级数的收敛横坐标、唯一性与卷积。
- Mathlib（本站固定版本：提交 `0df444a360eaa60ab8c11dca51a86af692955474`）：`Mathlib/NumberTheory/LSeries/Basic.lean`（`LSeries.term`、`LSeries`、`LSeriesSummable`、`LSeries.eq_zero_of_not_LSeriesSummable`）；`Mathlib/NumberTheory/LSeries/Convergence.lean`（`LSeries.abscissaOfAbsConv`）；`Mathlib/NumberTheory/LSeries/Convolution.lean`（`LSeries.convolution`、`LSeries_convolution`）；`Mathlib/NumberTheory/LSeries/Dirichlet.lean`（`ArithmeticFunction.LSeries_zeta_eq_riemannZeta`、`ArithmeticFunction.LSeries_vonMangoldt_eq_deriv_riemannZeta_div`、`ArithmeticFunction.LSeries_zeta_mul_Lseries_moebius`）。
- 主线论文（paper-adriazola-route）§2.1（斜坡的 Mellin 积分与 (2.3)–(2.4)）。
- 本仓库 `paper/parts/01-analytic/03-background.tex`（斜坡及其 Mellin 反演）。
