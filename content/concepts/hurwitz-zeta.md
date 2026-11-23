## 定义

对 \(0<a\le1\) 与 \(\operatorname{Re}s>1\)，**Hurwitz zeta 函数**是
\[
\zeta(s,a)=\sum_{n\ge0}(n+a)^{-s}.
\]
\(a=1\) 时它就是 \(\zeta(s)\)。它延拓为 \(\mathbb C\) 上的亚纯函数，唯一的极点是 \(s=1\) 处的单极点，留数为 1；在非正整数处的值由 Bernoulli 多项式 \(B_k(x)\) 给出：
\[
\zeta(-k,a)=-\frac{B_{k+1}(a)}{k+1}\quad(k\ge0),\qquad\text{特别地}\quad\zeta(0,a)=\tfrac12-a .
\]

### 延拓的证明

对 \(\operatorname{Re}s>1\)，把 \(\Gamma(s)(n+a)^{-s}=\int_0^\infty t^{s-1}e^{-(n+a)t}\,dt\) 对 \(n\) 求和，得
\[
\Gamma(s)\,\zeta(s,a)=\int_0^\infty t^{s-1}\,\frac{e^{(1-a)t}}{e^t-1}\,dt .
\]
\((1,\infty)\) 上的积分对一切 \(s\) 收敛，是整函数。在 \((0,1)\) 上用 Bernoulli 多项式的母函数 \(\dfrac{te^{xt}}{e^t-1}=\sum_{n\ge0}B_n(x)\dfrac{t^n}{n!}\)（取 \(x=1-a\)，级数在 \(|t|<2\pi\) 中收敛）逐项积分，得
\[
\int_0^1t^{s-1}\frac{e^{(1-a)t}}{e^t-1}\,dt=\sum_{n\ge0}\frac{B_n(1-a)}{n!\,(s+n-1)} .
\]
所以 \(\Gamma(s)\zeta(s,a)\) 在 \(\mathbb C\) 上亚纯，在 \(s=1-n\)（\(n\ge0\)）处至多有单极点，留数为 \(B_n(1-a)/n!\)；当 \(B_n(1-a)=0\) 时那里没有极点。再乘以整函数 \(1/\Gamma(s)\)。\(n=0\) 给出 \(s=1\) 处留数为 \(B_0/\Gamma(1)=1\) 的单极点。对 \(n\ge1\)，\(1/\Gamma\) 在 \(1-n\) 处有单零点，抵消至多单极点，所以 \(\zeta(s,a)\) 在 \(1-n\) 处全纯，其值等于两个留数之比：\(\Gamma\) 在 \(1-n\) 处的留数是 \((-1)^{n-1}/(n-1)!\)，于是
\[
\zeta(1-n,a)=\frac{B_n(1-a)/n!}{(-1)^{n-1}/(n-1)!}=(-1)^{n-1}\frac{B_n(1-a)}n=-\frac{B_n(a)}n ,
\]
最后一步用 \(B_n(1-x)=(-1)^nB_n(x)\)。留数为零时这个公式给出值 0，同样成立。

### Dirichlet \(L\) 函数的分解

设 \(\chi\) 是模 \(N\) 的 [[dirichlet-character|Dirichlet 特征]]。把 \(n\) 按模 \(N\) 的剩余类分组，\(n=a+mN\)（\(1\le a\le N\)，\(m\ge0\)），对 \(\operatorname{Re}s>1\) 得
\[
L(s,\chi)=\sum_{a=1}^{N}\chi(a)\sum_{m\ge0}(a+mN)^{-s}=N^{-s}\sum_{a=1}^{N}\chi(a)\,\zeta\Bigl(s,\frac aN\Bigr).
\]
右边是有限个亚纯函数的线性组合，所以 \(L(s,\chi)\) 延拓到 \(\mathbb C\)。每一项在 \(s=1\) 处的留数是 \(N^{-1}\chi(a)\)，总留数是 \(N^{-1}\sum_{a=1}^N\chi(a)\)：主特征时为 \(\varphi(N)/N\)，非主特征时为 0，这时 \(L(s,\chi)\) 是整函数（[[dirichlet-l-function]]）。更精确地，\(\zeta(s,a)=\tfrac1{s-1}-\psi(a)+O(s-1)\)，\(\psi=\Gamma'/\Gamma\)（\(a=1\) 时常数项 \(-\psi(1)=\gamma\)）。所以对非主特征
\[
L(1,\chi)=-\frac1N\sum_{a=1}^{N}\chi(a)\,\psi\Bigl(\frac aN\Bigr).
\]

对实数 \(a\)，级数的系数是实数，由 [[analytic-continuation]] 的论证，\(\zeta(\bar s,a)=\overline{\zeta(s,a)}\)。代入上面的分解并用 \(\overline{\chi(a)}=\bar\chi(a)\)，得
\[
L(\bar s,\bar\chi)=\overline{L(s,\chi)} ,
\]
\(\chi\) 为主特征时 \(s\neq1\)。所以 \(\rho\) 是 \(L(s,\chi)\) 的零点当且仅当 \(\bar\rho\) 是 \(L(s,\bar\chi)\) 的零点；实特征的零点关于实轴对称。

## 直观理解

Dirichlet 特征只看 \(n\bmod N\)，所以 \(L(s,\chi)\) 是“每个剩余类的 zeta 函数”按 \(\chi\) 加权的和，而 Hurwitz zeta 就是一个剩余类的 zeta 函数：等差数列 \(a,a+N,a+2N,\dots\) 上的 \(\sum n^{-s}\)，缩放 \(N\) 之后成为 \(\sum_m(m+a/N)^{-s}\)。每个剩余类贡献一个留数相同的极点，非主特征的加权和让这些极点相互抵消。

单个 Hurwitz zeta 函数的函数方程不回到自身。Hurwitz 公式把 \(\zeta(1-s,a)\) 与周期 zeta 函数 \(F(s,a)=\sum_{n\ge1}e^{2\pi ina}n^{-s}\) 联系起来：
\[
\zeta(1-s,a)=\frac{\Gamma(s)}{(2\pi)^s}\Bigl(e^{-\pi is/2}F(s,a)+e^{\pi is/2}F(s,-a)\Bigr).
\]
从 \(\theta\) 函数看，平移格 \(a+\mathbb Z\) 的 \(\theta\) 函数经 Poisson 求和变成带相位 \(e^{2\pi ina}\) 的级数，平移变成了相位。对本原特征 \(\chi\)，把这些相位按 \(\chi\) 加权求和得到 Gauss 和乘以 \(\bar\chi\)，于是得到联系 \(L(1-s,\chi)\) 与 \(L(s,\bar\chi)\) 的标准函数方程（[[functional-equation-dirichlet]]）；这一步用到本原性。

Hurwitz zeta 函数一般没有 Euler 乘积，它的零点也不服从黎曼猜想式的规律。Davenport 与 Heilbronn 证明：当 \(a\) 是 \((0,1)\) 中不等于 \(\tfrac12\) 的有理数，或者是超越数时，\(\zeta(s,a)\) 在 \(\operatorname{Re}s>1\) 中有无穷多个零点。两个例外 \(a=1\) 与 \(a=\tfrac12\) 都化归为 \(\zeta\)：\(\zeta(s,1)=\zeta(s)\)，而 \(\zeta(s,\tfrac12)=(2^s-1)\zeta(s)\)，它的零点是 \(\zeta\) 的零点加上虚轴上的点 \(2\pi ik/\log2\)。与之对比，加权组合 \(L(s,\chi)\) 有 Euler 乘积，广义黎曼猜想断言它的非平凡零点都在临界线上。

## 例子

取 \(a=\tfrac12\)：\(\sum_{n\ge0}(n+\tfrac12)^{-s}=2^s\sum_{n\ge0}(2n+1)^{-s}=2^s(1-2^{-s})\zeta(s)\)，即 \(\zeta(s,\tfrac12)=(2^s-1)\zeta(s)\)。在 \(s=0\)：左边 \(\tfrac12-\tfrac12=0\)，右边 \((1-1)\zeta(0)=0\)。在 \(s=-1\)：右边 \((\tfrac12-1)\cdot(-\tfrac1{12})=\tfrac1{24}\)；左边是 \(-B_2(\tfrac12)/2\)，其中 \(B_2(x)=x^2-x+\tfrac16\)，\(B_2(\tfrac12)=-\tfrac1{12}\)，也得 \(\tfrac1{24}\)。

模 4 的非主特征 \(\chi_4\) 满足 \(\chi_4(1)=1\)、\(\chi_4(3)=-1\)，所以
\[
L(s,\chi_4)=4^{-s}\Bigl(\zeta\bigl(s,\tfrac14\bigr)-\zeta\bigl(s,\tfrac34\bigr)\Bigr).
\]
两个 Hurwitz zeta 函数在 \(s=1\) 处的留数都是 1，相减后极点消失。由上面的公式与反射公式 \(\psi(1-x)-\psi(x)=\pi\cot\pi x\)，
\[
L(1,\chi_4)=-\tfrac14\bigl(\psi(\tfrac14)-\psi(\tfrac34)\bigr)=\tfrac14\,\pi\cot\tfrac\pi4=\frac\pi4 ,
\]
这就是 \(1-\tfrac13+\tfrac15-\cdots=\tfrac\pi4\)。在 \(s=0\)：\(\zeta(0,\tfrac14)-\zeta(0,\tfrac34)=\tfrac14-(-\tfrac14)=\tfrac12\)，所以 \(L(0,\chi_4)=\tfrac12\)。在 \(s=2\)，右边数值上等于 Catalan 常数 \(0.9159656\ldots=1-\tfrac19+\tfrac1{25}-\cdots\)。

## 在本问题中的作用

上面的分解给出每个 Dirichlet \(L\) 函数的延拓，包括非本原特征的 \(L\) 函数，并给出 \(L(1,\chi)\) 的闭合公式。广义黎曼猜想谈论的正是这些延拓的零点。

[证明路线](#/book/part-statement)用到共轭关系 \(L(\bar s,\bar\chi)=\overline{L(s,\chi)}\)。平滑 Chebyshev 函数 \(G_\chi\) 是复函数 \(\widehat G_\chi(x)=\sum_{n\le x}\Lambda(n)\chi(n)(x/n-1)+\tfrac{L'}{L}(1,\chi)\,x\) 的实部。由共轭关系，\(\overline{\tfrac{L'}{L}(1,\chi)}=\tfrac{L'}{L}(1,\bar\chi)\)，所以 \(\overline{\widehat G_\chi}=\widehat G_{\bar\chi}\)，\(G_\chi=\tfrac12(\widehat G_\chi+\widehat G_{\bar\chi})\)；于是 \(G_\chi\) 的 Mellin 变换是两个特征的 Mellin 变换的平均，它的极点落在 \(L(s,\chi)\) 与 \(L(s,\bar\chi)\) 的零点上（[[smoothed-chebyshev-functions]]、[[chebyshev-growth-conjugation]]）。[[windowed-landau-criterion]] 排除这些极点，也就同时排除了 \(\chi\) 与 \(\bar\chi\) 的零点。

## 出处

- Apostol 1976（T. M. Apostol, *Introduction to Analytic Number Theory*）：Hurwitz zeta 函数的延拓、\(\zeta(-k,a)\) 与 Hurwitz 公式。
- Davenport 2000：Hurwitz zeta 与 \(L(s,\chi)\) 的分解，本原特征的函数方程。
- Davenport–Heilbronn 1936（H. Davenport, H. Heilbronn, J. London Math. Soc. 11）：\(a\) 为有理数（\(a\neq\tfrac12,1\)）或超越数时 \(\zeta(s,a)\) 在 \(\operatorname{Re}s>1\) 中有无穷多个零点。
- paper-adriazola-route §2.1：\(G_\chi\) 的定义 (2.2) 与 Mellin 变换 (2.3)。
- Catalan 常数与 \(L(2,\chi_4)\) 的数值：mpmath 计算。
