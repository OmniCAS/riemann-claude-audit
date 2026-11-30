## 内容

设\(\chi\)是 Dirichlet 特征。**软化子**（mollifier）是\(1/L(s,\chi)=\sum\mu(n)\chi(n)n^{-s}\)的截断
\[
M_Y(s,\chi)=\sum_{d\le Y}\mu(d)\chi(d)d^{-s}.
\]
把它乘上\(L(s,\chi)\)的截断，乘积的 Dirichlet 级数在\(n=1\)处为\(1\)，在\(1<n\le Y\)处为零，剩下的系数只出现在\(n>Y\)。

**命题 1（软化子恒等式）。** 设\(1\le Y\le N\)。则
\[
\Bigl(\sum_{n\le N}\chi(n)n^{-s}\Bigr)M_Y(s,\chi)=1+\sum_{Y<n\le YN}a(n)\chi(n)n^{-s},\qquad a(n)=\sum_{\substack{d\mid n,\ d\le Y\\ n/d\le N}}\mu(d),
\]
并且\(|a(n)|\le\tau(n)\)，\(\tau(n)\)是\(n\)的除数个数。

**命题 2（除数界）。** 对每个\(\delta>0\)存在\(C_\delta\)，使\(\tau(n)\le C_\delta n^\delta\)对一切\(n\ge1\)成立。可以取
\[
C_\delta=\prod_{p<2^{1/\delta}}\ \max_{a\ge0}\frac{a+1}{p^{a\delta}} .
\]

**命题 3（零点检测）。** 设\(\chi\)是模\(f\ge2\)的非主特征，\(L(\rho,\chi)=0\)，\(\operatorname{Re}\rho=\beta>\tfrac12\)。则
\[
\Bigl|\sum_{Y<n\le YN}a(n)\chi(n)n^{-\rho}\Bigr|\ge1-f\Bigl(1+\frac{|\rho|}\beta\Bigr)N^{-\beta}\sum_{d\le Y}d^{-\beta} .
\]
当\(N\)相对于\(f\)、\(1+|\rho|\)与\(Y\)足够大时，右边至少\(\tfrac12\)；由于\(\beta>\tfrac12\)，取\(N\ge(4f(1+|\rho|)Y)^2\)即可。把\((Y,YN]\)分成\(J\)个二进区间\((U,2U]\)，至少有一个区间上的和的绝对值不小于\(1/(2J)\)。

于是“\(L(s,\chi)\)在\(\rho\)处有零点”变成了“某一段长度适中的 Dirichlet 多项式在\(\rho\)处不小”，后者可以对许多特征同时计数。这是借助 Dirichlet 多项式大值的零密度方法的起点（[[zero-density-estimates]]）。

## 证明

*命题 1 的证明。* 乘积中\(n^{-s}\)的系数是\(\chi(n)\)乘以满足\(d\mid n\)、\(d\le Y\)、\(n/d\le N\)的\(\mu(d)\)之和，因为\(\chi\)完全积性。\(n\le Y\)时\(n\)的每个除数\(d\)都满足\(d\le Y\)，且\(n/d\le n\le Y\le N\)，所以\(a(n)=\sum_{d\mid n}\mu(d)\)，它在\(n=1\)时为\(1\)，\(n>1\)时为\(0\)。乘积中\(n\le YN\)。最后\(|a(n)|\)不超过\(n\)的除数个数。

*命题 2 的证明。* \(\tau(n)n^{-\delta}=\prod_{p^a\Vert n}(a+1)p^{-a\delta}\)。若\(p\ge2^{1/\delta}\)，则\(p^{a\delta}\ge2^a\ge a+1\)，这个因子不超过\(1\)；其余有限个素数的因子各自不超过对\(a\)取的最大值，而\((a+1)p^{-a\delta}\to0\)，最大值有限。

*命题 3 的证明。* 由于\(\chi\)非主，级数\(\sum\chi(n)n^{-s}\)在\(\operatorname{Re}s>0\)收敛到\(L(s,\chi)\)，所以\(\sum_{n\le N}\chi(n)n^{-\rho}=-\sum_{n>N}\chi(n)n^{-\rho}\)。部分和\(A(t)=\sum_{n\le t}\chi(n)\)满足\(|A(t)|\le f\)（\(\chi\)在一个完整周期上的和为零），分部求和给出
\[
\Bigl|\sum_{n>N}\chi(n)n^{-\rho}\Bigr|=\Bigl|-A(N)N^{-\rho}+\rho\int_N^\infty A(t)t^{-\rho-1}\,dt\Bigr|\le fN^{-\beta}\Bigl(1+\frac{|\rho|}\beta\Bigr).
\]
在命题 1 中取\(s=\rho\)，左边的第一个因子就是这个尾项的相反数，而\(|M_Y(\rho,\chi)|\le\sum_{d\le Y}d^{-\beta}\)，移项即得。

## 例子

\(\chi=1\)，\(Y=2\)，\(N=3\)：
\[
(1+2^{-s}+3^{-s})(1-2^{-s})=1+3^{-s}-4^{-s}-6^{-s}.
\]
按公式，\(a(2)=\mu(1)+\mu(2)=0\)；\(a(3)=\mu(1)=1\)（\(d=3>Y\)）；\(a(4)=\mu(2)=-1\)（\(d=1\)时\(4/1>N\)）；\(a(6)=\mu(2)=-1\)；\(a(5)=0\)。与直接展开一致，并且\(1<n\le Y\)处的系数为零。

除数界取\(\delta=\tfrac14\)：最大值在\(p=2,3,5,7,11,13\)处分别是\(6/2^{5/4}\approx2.523\)、\(4/3^{3/4}\approx1.755\)、\(3/5^{1/2}\approx1.342\)、\(2/7^{1/4}\approx1.230\)、\(2/11^{1/4}\approx1.098\)、\(2/13^{1/4}\approx1.053\)，乘积\(C_{1/4}\approx8.447\)。它在\(n=2^5\cdot3^3\cdot5^2\cdot7\cdot11\cdot13=21{,}621{,}600\)处取到：\(\tau(n)=576\)，\(n^{1/4}\approx68.19\)。

## 在本问题中的作用

这条路线只在一处用到软化子，而且是平滑的形式：[[choice-of-d]]证明的第 2 步。在那里它说明，扭\(L(s,\psi\chi_d)\)在\(\operatorname{Re}s=\tfrac12\)右侧一个方盒中的零点迫使一个 theta 积分很大；由此得到的坏素数计数给出[[one-sided-criterion]]所需的素数\(d\)。对奇偶性为\(j\)的本原特征\(\chi\)与参数\(T\ge1\)，Dirichlet 多项式\(M_Y\)换成\(\chi\mu\)的 theta 级数（[[dirichlet-theta-series]]）在\(u>1/T\)处的截断：
\[
\mathcal M(s)=\int_{1/T}^\infty\theta_{\chi\mu}(u)\,u^{s-1/2}\,\frac{du}u=\sum_{n\ge1}\mu(n)\chi(n)\,n^{-s}\int_{n/T}^\infty w(z)\,z^s\,\frac{dz}z,\qquad w(z)=z^je^{-\pi z^2}.
\]
当\(n\)远小于\(T\)时第\(n\)个系数接近\(\Gamma_j(s)\mu(n)\chi(n)\)，超过\(T\)后像\(e^{-\pi n^2/T^2}\)那样衰减，所以\(\mathcal M\)是长度约为\(T\)、截断平滑的软化子，近似于\(\Gamma_j(s)/L(s,\chi)\)。命题 1 变成恒等式\(\Gamma_jL\mathcal M-\Gamma_j^2=\Gamma_jL\,(\mathcal M-\Gamma_j/L)\)，其中\(\Gamma_j/L-\mathcal M\)是同一个积分在\(u<1/T\)上的部分，在直线\(\operatorname{Re}s=2\)上至多\(3/T\)。命题 3 换成三线定理：在\(L(s,\chi)\)的零点\(\rho\)处，函数\(\Gamma_jL\mathcal M-\Gamma_j^2\)等于\(-\Gamma_j(\rho)^2\)，并不小，而在\(\operatorname{Re}s=\tfrac12\)上它被\(|\theta_\chi|\)与\(|\theta_{\chi\mu}|\)在\(u>1/T\)上的积分控制；所以零点迫使这些积分很大。它们在扭族上的和再由一个均方来界（[[quadratic-twist-families]]），而不是靠 Dirichlet 多项式的大值。命题 2 没有用到；那个证明中唯一的除数个数估计是[[polya-vinogradov]]中的\(\tau(r)\le2\sqrt r\)。

## 出处

- Montgomery 1971（软化子与零点检测；从命题 3 出发的零密度方法）；Iwaniec–Kowalski 2004；Hardy–Wright 2008（除数函数的界）。
- 用到它的地方：`Lib/Analytic/QuadraticTwist.lean`，commit `72fead10`：`New.mollifier`（平滑软化子\(\mathcal M\)）、`New.thetaTailIntegral`、`New.mollifier_differentiableOn_and_bounded`、`New.norm_mul_mollifier_sub_le`（\(\Gamma_jL\mathcal M-\Gamma_j^2\)在\(\operatorname{Re}s=2\)上的界\(9/T\)）、`New.norm_mollifier_le`、`New.three_lines_bound_of_LFunction_eq_zero`、`New.eventually_rpow_lt_thetaTailIntegral`。
- Liu，*The Rhythm of Primes*，附录 B，§B.6，引理 B.11 与命题 B.12（第 462 页）。
