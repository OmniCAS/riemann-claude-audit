## 陈述

固定奇偶性\(j\in\{0,1\}\)，令\(w(z)=z^je^{-\pi z^2}\)。对满足\(|c(n)|\le1\)的数列\(c\colon\mathbb N\to\mathbb C\)，定义 **theta 级数**（theta series）
\[
\theta_c(u)=u^{1/2}\sum_{n\ge1}c(n)\,w(nu)\qquad(u>0),
\]
并对\(\operatorname{Re}s>0\)定义权的 Mellin 变换
\[
\Gamma_j(s)=\int_0^\infty w(z)\,z^s\,\frac{dz}z .
\]
若\(\chi(-1)=(-1)^j\)，称 Dirichlet 特征\(\chi\)的奇偶性为\(j\)（[[character-parity]]）；\(\theta_\chi\)是\(c=\chi\)时的 theta 级数。记\(e(x)=e^{2\pi ix}\)。

**定理 1。** 设\(\chi\)是模\(q\)的非主 Dirichlet 特征，奇偶性为\(j\)。

1. （Riemann 公式。）对\(\operatorname{Re}s>0\)，下面的积分绝对收敛，并且
\[
\int_0^\infty\theta_\chi(u)\,u^{s-1/2}\,\frac{du}u=\Gamma_j(s)\,L(s,\chi),\qquad\Gamma_j(s)=\tfrac12\,\pi^{-(s+j)/2}\,\Gamma\bigl(\tfrac{s+j}2\bigr).
\]
2. （变换公式。）若\(\chi\)是本原的，则对每个\(t>0\)有\(|\theta_\chi(1/(qt))|=|\theta_\chi(t)|\)。
3. （对折。）若\(\chi\)是本原的，则
\[
\int_0^\infty|\theta_\chi(u)|\,\frac{du}u=2\int_{q^{-1/2}}^\infty|\theta_\chi(u)|\,\frac{du}u .
\]

第 2 条是 theta 级数的函数方程取绝对值后的形式，所以不出现根数。第 1 条是 Riemann 对\(\Gamma_j(s)L(s,\chi)\)的积分表示，它是完备\(L\)函数\(\Gamma_{\mathbb R}(s+j)L(s,\chi)\)的一半，其中\(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\)（[[completed-dirichlet-l-function]]）；这里只在半平面\(\operatorname{Re}s>0\)上陈述。

## 平凡界与\(\operatorname{Re}s>1\)时的公式

**引理 2。** 对\(t\ge0\)有\(|w(t)|\le3e^{-2t}\)。因此若对所有\(n\)有\(|c(n)|\le1\)且\(t>0\)，则
\[
\sum_{n\ge1}|c(n)\,w(nt)|\le\frac{3e^{-t}}t,\qquad|\theta_c(t)|\le\frac{3e^{-t}}{\sqrt t}.
\]

*证明。* 由\(t^j\le1+t\le e^t\)与\(\pi t^2\ge3t^2\ge3t-1\)（因为\(3t^2-3t+1=3(t-\tfrac12)^2+\tfrac14\)），得\(|w(t)|\le e^{t-\pi t^2}\le e^{1-2t}\le3e^{-2t}\)。令\(r=e^{-2t}\)，和至多\(3\sum_{n\ge1}r^n=3r/(1-r)\)。由\(t+1\le e^t\)与\(e^{-t}\le1\)得\(t+e^{-t}\le e^t\)，即\(te^{-t}\le1-r\)；所以\(3r/(1-r)\le3r/(te^{-t})=3e^{-t}/t\)。对\(\theta_c\)再乘以\(t^{1/2}\)。\(\blacksquare\)

**引理 3。** 设对所有\(n\)有\(|c(n)|\le1\)。对\(\operatorname{Re}s>0\)，\(\Gamma_j(s)=\tfrac12\pi^{-(s+j)/2}\Gamma(\tfrac{s+j}2)\)。对\(\operatorname{Re}s>1\)，
\[
\int_0^\infty\theta_c(u)\,u^{s-1/2}\,\frac{du}u=\Gamma_j(s)\sum_{n\ge1}c(n)n^{-s}.
\]
特别地，对 Dirichlet 特征\(\chi\)与\(c(n)=\chi(n)\mu(n)\)（\(\mu\)是 Möbius 函数），右边等于\(\Gamma_j(s)/L(s,\chi)\)。

*证明。* 代换\(z=(y/\pi)^{1/2}\)给出\(\int_0^\infty z^{s+j}e^{-\pi z^2}\frac{dz}z=\tfrac12\int_0^\infty(y/\pi)^{(s+j)/2}e^{-y}\frac{dy}y=\tfrac12\pi^{-(s+j)/2}\Gamma(\tfrac{s+j}2)\)。左边的被积函数是\(u^{s-1}\sum_nc(n)w(nu)\)，而\(\int_0^\infty w(nu)u^{s-1}du=n^{-s}\Gamma_j(s)\)。当\(\sigma=\operatorname{Re}s>1\)时\(\sum_n|c(n)|n^{-\sigma}\int_0^\infty|w(z)|z^{\sigma-1}dz<\infty\)，所以求和与积分可以交换。对\(c=\chi\mu\)，Euler 乘积给出\(\operatorname{Re}s>1\)时\(L(s,\chi)\sum_n\chi(n)\mu(n)n^{-s}=1\)（[[dirichlet-l-function]]）。\(\blacksquare\)

## Poisson 求和

**引理 4。** 对\(t>0\)与实数\(a\)，
\[
\sum_{n\in\mathbb Z}e(an)\,w(n/t)=i^j\,t\sum_{n\in\mathbb Z}w\bigl((n+a)t\bigr),
\]
两边的级数都绝对收敛。

*证明。* 记\(\hat f(\xi)=\int_{\mathbb R}f(x)e(-x\xi)\,dx\)。Gauss 函数\(g(x)=e^{-\pi x^2}\)满足\(\hat g=g\)。由于\(xe^{-\pi x^2}=-\frac1{2\pi}g'(x)\)且\(\widehat{g'}(\xi)=2\pi i\xi\,\hat g(\xi)\)，\(w\)的 Fourier 变换是\((-i)^jw\)。函数\(F(x)=w((x+a)t)\)是 Schwartz 函数，\(\hat F(k)=e(ka)\,t^{-1}(-i)^jw(k/t)\)。Poisson 求和公式\(\sum_nF(n)=\sum_k\hat F(k)\)给出\(\sum_nw((n+a)t)=(-i)^jt^{-1}\sum_ke(ka)w(k/t)\)；两边乘以\(i^jt\)。\(\blacksquare\)

**引理 5。** 设\(\chi\)是模\(q\)的非主特征，奇偶性为\(j\)，本原与否均可，令\(\check\chi(n)=q^{-1}\sum_{a\bmod q}\chi(a)\,e(an/q)\)。则对\(t>0\)，
\[
\sum_{n\ge1}\check\chi(n)\,w\Bigl(\frac n{qt}\Bigr)=i^j\,t\sum_{n\ge1}\chi(n)\,w(nt),
\]
并且对所有\(n\)有\(|\check\chi(n)|\le1\)。

*证明。* 按模\(q\)的类\(a\)把整数分组：\(\sum_{n\in\mathbb Z}\chi(n)w(nt)=\sum_a\chi(a)S_a\)，其中\(S_a=\sum_{m\in\mathbb Z}w((m+a/q)\,qt)\)。在引理 4 中以\(qt\)代\(t\)、以\(a/q\)代\(a\)，得\(\sum_{n\in\mathbb Z}e(an/q)w(n/(qt))=i^jqt\,S_a\)。乘以\(\chi(a)/q\)并对\(a\)求和：
\[
\sum_{n\in\mathbb Z}\check\chi(n)\,w\Bigl(\frac n{qt}\Bigr)=i^jt\sum_{n\in\mathbb Z}\chi(n)\,w(nt).
\]
\(\chi\)与\(\check\chi\)的奇偶性都是\(j\)（在\(\check\chi(-n)\)中代换\(a\mapsto-a\)），\(w\)也是，所以两边的求和项都是\(n\)的偶函数。在\(n=0\)处，因为\(q\ge2\)有\(\chi(0)=0\)，由正交性（[[character-orthogonality]]）有\(\check\chi(0)=q^{-1}\sum_a\chi(a)=0\)。所以每个对\(\mathbb Z\)的和都是对\(n\ge1\)的和的两倍。最后，\(|\check\chi(n)|\)是一些绝对值不超过\(1\)的数的平均。\(\blacksquare\)

**推论 6。** 设\(\chi\)是模\(q\)的非主特征，奇偶性为\(j\)。则对所有\(t>0\)有\(\bigl|\sum_{n\ge1}\chi(n)w(nt)\bigr|\le3eq\,e^{-t}\)。

*证明。* 当\(t\ge1\)时，引理 2 给出至多\(3e^{-t}/t\le3eq\,e^{-t}\)。当\(0<t<1\)时，引理 5 与对\(\check\chi\)在点\(1/(qt)\)处用引理 2 给出\(t\,\bigl|\sum\chi(n)w(nt)\bigr|\le3e^{-1/(qt)}\,qt\le3e^{1-t}\,qt\)，因为\(-1/(qt)<0<1-t\)。两边除以\(t\)。\(\blacksquare\)

## 定理 1 的证明

*第 1 条。* 令\(g(u)=\sum_{n\ge1}\chi(n)w(nu)\)，则被积函数是\(g(u)u^{s-1}\)。由推论 6，\(|g(u)|\le De^{-u}\)，\(D=3eq\)；因此积分\(G(s)=\int_0^\infty g(u)u^{s-1}du\)在\(\operatorname{Re}s>0\)上绝对且局部一致收敛，\(G\)在那里全纯。函数\(\Gamma_j(s)L(s,\chi)\)在\(\operatorname{Re}s>0\)上也全纯，因为非主特征的\(L(s,\chi)\)是整函数。由引理 3，二者在\(\operatorname{Re}s>1\)上相等，由唯一性定理在\(\operatorname{Re}s>0\)上相等。

*第 2 条。* 对本原的\(\chi\)，[[polya-vinogradov]]的引理 2 给出\(q\check\chi(n)=\overline\chi(n)\,\tau(\chi)\)，且\(|\tau(\chi)|=\sqrt q\)。因为\(w\)是实值的，引理 5 变为
\[
\frac{\tau(\chi)}q\;\overline{g\bigl(1/(qt)\bigr)}=i^j\,t\,g(t),\qquad\text{从而}\qquad q^{-1/2}\,\bigl|g\bigl(1/(qt)\bigr)\bigr|=t\,|g(t)| .
\]
所以\(|\theta_\chi(1/(qt))|=(qt)^{-1/2}|g(1/(qt))|=(qt)^{-1/2}q^{1/2}t\,|g(t)|=t^{1/2}|g(t)|=|\theta_\chi(t)|\)。

*第 3 条。* 积分收敛：它就是第 1 条在\(s=\tfrac12\)处的绝对积分。令\(r=q^{-1/2}\)。映射\(u\mapsto1/(qu)\)是\((0,r)\)到\((r,\infty)\)的递减双射，保持测度\(du/u\)，并由第 2 条保持\(|\theta_\chi|\)。因此\(\int_0^r|\theta_\chi|\,du/u=\int_r^\infty|\theta_\chi|\,du/u\)。\(\blacksquare\)

## 例子

取模\(4\)的奇特征\(\chi_{-4}\)，于是\(j=1\)，\(\theta(u)=u^{1/2}\sum_n\chi_{-4}(n)\,nu\,e^{-\pi n^2u^2}\)。它的 Gauss 和是\(\tau=e(1/4)-e(3/4)=2i\)，所以\(q\check\chi=2i\,\chi\)；引理 5 中\(i^j=i\)，于是变换公式不取绝对值也成立：\(\theta(1/(4t))=\theta(t)\)。在\(t=1\)处一项就够了，\(\theta(1)=e^{-\pi}-3e^{-9\pi}+\dots=0.0432139\)。在\(t=\tfrac14\)处级数收敛得慢，
\[
\theta(\tfrac14)=\tfrac18\bigl(e^{-\pi/16}-3e^{-9\pi/16}+5e^{-25\pi/16}-7e^{-49\pi/16}+\dots\bigr)=0.1027156-0.0640574+0.0046136-0.0000580+\dots,
\]
四项之和是\(0.0432138\)，与上面的值相同。\(u\mapsto1/(4u)\)的不动点是\(u=q^{-1/2}=\tfrac12\)，那里\(\theta(\tfrac12)=0.1602954\)。

在\(s=1\)处，第 1 条是\(\int_0^\infty\theta(u)\,u^{1/2}\,du/u=\Gamma_1(1)L(1,\chi_{-4})\)。这里\(\Gamma_1(1)=\tfrac12\pi^{-1}\Gamma(1)=1/(2\pi)\)，\(L(1,\chi_{-4})=1-\tfrac13+\tfrac15-\dots=\pi/4\)，所以值为\(\tfrac18\)。逐项积分得到\(\sum_n\chi_{-4}(n)\,n\int_0^\infty ue^{-\pi n^2u^2}du=\frac1{2\pi}\sum_n\chi_{-4}(n)/n\)，是同一个数，但这个级数只是条件收敛；交换次序的合理性由第 1 条保证。在\(u<\tfrac12\)处用\(\theta(u)=\theta(1/(4u))\)做数值积分，得到\(0.12500000\)。

## 在本问题中的作用

三条都用在[[choice-of-d]]证明的第 1、2 步：那里说明扭的零点迫使一个 theta 积分很大，随后对坏素数的计数给出[[one-sided-criterion]]所用的素数\(d\)。对导子\(q\le T^2\)的本原扭\(\chi\)，第 1 条在直线\(\operatorname{Re}s=\tfrac12\)上与第 3 条一起，把\(|\Gamma_j(s)L(s,\chi)|\)界为\(|\theta_\chi(u)|\,du/u\)在\(u>1/T\)上的积分的两倍，于是只有\(u\ge1/T\)处的 theta 级数，即有效长度\(n\lesssim T\)的部分进入估计；引理 3 取\(c=\chi\mu\)，用\(\chi\mu\)的 theta 级数表示\(\Gamma_j/L\)，它在\(u>1/T\)处的截断就是软化子（[[mollifier-method]]）；引理 2 给出直线\(\operatorname{Re}s=2\)上的界。这里只需要取绝对值的函数方程，代码证明的也正是这个形式；带根数的完整函数方程只在过渡到临界线时用到（[[endgame-reduction]]）。

## 出处

- Lean，在 commit `72fead10` 处对照，文件 `Lib/Analytic/DirichletTheta.lean`：`New.gaussianMonomial`、`New.gaussianTheta`、`New.thetaSeries`、`New.gaussianMellin`（\(w\)、和式、\(\theta_c\)、\(\Gamma_j\)的定义）；`New.norm_gaussianMonomial_le`、`New.summable_and_norm_gaussianTheta_le`、`New.norm_thetaSeries_le`（引理 2）；`New.gaussianMellin_eq`、`New.mellin_gaussianTheta`、`New.mellin_thetaSeries`、`New.mellin_thetaSeries_moebius`（引理 3）；`New.poisson_summation_gaussianMonomial`（引理 4，由 Mathlib 中偶、奇 theta 核的函数方程证明）；`New.gaussianTheta_poisson_summation`（引理 5）；`New.norm_gaussianTheta_char_le`（推论 6）；`New.mellin_gaussianTheta_char`、`New.hasMellin_thetaSeries_char`（第 1 条）；`New.norm_thetaSeries_inv`（第 2 条）；`New.integral_norm_thetaSeries_div`（第 3 条）。代码把\(\Gamma_j(s)\)写成 Mathlib 的\(\Gamma_{\mathbb R}(s+j)=\pi^{-(s+j)/2}\Gamma(\frac{s+j}2)\)的一半。
- 用到它的地方：`Lib/Analytic/QuadraticTwist.lean`（`New.norm_mul_mollifier_sub_le`、`New.norm_gaussianMellin_mul_LFunction_le`、`New.three_lines_bound_of_LFunction_eq_zero`、`New.exists_pos_le_norm_gaussianMellin`）。
- Liu，*The Rhythm of Primes*，附录 B，§B.5 与引理 B.10（第 461 页）；上文的证明依循此书。
- Davenport 2000，第 9 章（本原特征的 theta 级数及其变换公式）；Montgomery–Vaughan 2007，第 10 章。
