## 陈述

经典的 Landau 定理（[[landau-nonnegative-coefficients]]）从一个对一切大 \(x\) 成立的单侧界出发。下面的定理是它的窗口形式：单侧界只需在一列[[windows-of-exponent|窗口]]上成立。先把假设写成两个定义。

定义 1（极点数据）。三元组 \((H,A,Z)\) 称为**极点数据**（pole datum），如果

1. \(H\colon[1,\infty)\to\mathbb R\) 可测，且有常数 \(B\) 使 \(|H(x)|\le Bx^2\)；
2. \(Z\subset\{\operatorname{Re}s>0\}\) 在 \(\{\operatorname{Re}s>0\}\) 中没有聚点；
3. \(A\) 在 \(\{\operatorname{Re}s>0\}\setminus Z\) 上全纯，且对 \(\operatorname{Re}s>2\) 有 \(A(s)=\int_1^\infty H(x)x^{-s-1}\,dx\)；
4. 每个 \(\rho\in Z\) 是 \(A\) 的单极点：在 \(\rho\) 附近 \(A(s)=\frac{c_\rho}{s-\rho}+h(s)\)，\(h\) 在 \(\rho\) 全纯，\(c_\rho\neq0\)；当 \(\rho\) 是实数时 \(c_\rho>0\)。

定义 2（积分窗口假设）。设 \(0<\theta<1\)，\(\lambda>1\)。称 \(H\) 满足 \((\mathrm{IW})_{\theta,\lambda}\)，如果对每个 \(\eta>0\) 与每个 \(Y_0\)，都有 \(Y\ge Y_0\) 与可测函数 \(R\colon[Y,Y^\lambda]\to[0,\infty)\)，使得在 \([Y,Y^\lambda]\) 上 \(H\le R\)，并且
\[
\int_Y^{Y^\lambda}R(x)\,x^{-\theta-1}\,dx\le Y^\eta .
\]

定理（窗口上的单侧界）。设 \((H,A,Z)\) 是极点数据，\(0<\theta<1\)，\(\lambda>1\)，\(H\) 满足 \((\mathrm{IW})_{\theta,\lambda}\)。则每个 \(\rho\in Z\) 都满足 \(\operatorname{Re}\rho\le\theta\)。

推论（逐点形式）。若有常数 \(C\)，使得对任意大的 \(Y\)，\(H(x)\le Cx^\theta\) 对一切 \(x\in[Y,Y^\lambda]\) 成立，则 \(H\) 满足 \((\mathrm{IW})_{\theta,\lambda}\)，从而 \(Z\) 中的点都满足 \(\operatorname{Re}\rho\le\theta\)。

推论的证明：取 \(R(x)=|C|x^\theta\)，则 \(\int_Y^{Y^\lambda}R(x)x^{-\theta-1}\,dx=|C|(\lambda-1)\log Y\)，对给定的 \(\eta>0\)，当 \(Y\) 足够大时它不超过 \(Y^\eta\)。

积分形式允许窗口上的界带有对数因子，甚至 \(Y^{o(1)}\) 的因子；它也正是证明中直接用到的量。

## 证明

令 \(u=\log x\)，\(g(u)=H(e^u)\)。则 \(|g(u)|\le Be^{2u}\)（\(u\ge0\)），对 \(\operatorname{Re}s>2\) 有 \(A(s)=\int_0^\infty g(u)e^{-su}\,du\)（[[laplace-transform]]）。窗口 \([Y,Y^\lambda]\) 变成 \([U,\lambda U]\)，\(U=\log Y\)；写 \(\lambda=1+\delta\)，\(r(u)=R(e^u)\)，假设变成 \(\int_U^{\lambda U}r(u)e^{-\theta u}\,du\le e^{\eta U}\)。

### 第一步：Taylor 系数是核积分

对 \(\operatorname{Re}s>2\) 与整数 \(k\ge0\)，在积分号下求导（\(|g(u)u^ke^{-su}|\le Bu^ke^{-(\operatorname{Re}s-2)u}\) 可积，且在 \(s\) 的邻域中一致）得
\[
T_k(s):=\frac{(-1)^k}{k!}A^{(k)}(s)=\int_0^\infty g(u)\,\frac{u^k}{k!}\,e^{-su}\,du .
\]
关于核 \(u^ke^{-au}/k!\)（\(a>0\)）要用两个事实：\(\int_0^\infty\frac{u^k}{k!}e^{-au}\,du=a^{-k-1}\)；以及由 \((au)^k/k!\le e^{au}\)，\(\frac{u^k}{k!}e^{-au}\le a^{-k}\) 对一切 \(u\ge0\) 成立。

### 第二步：单侧界控制系数

设 \(\sigma>2\) 是实数，\(t\) 是实数。因为 \(|e^{-(\sigma+it)u}|=e^{-\sigma u}\)，而 \(T_k(\sigma)\) 是实数，
\[
|T_k(\sigma+it)|+T_k(\sigma)\le\int_0^\infty\bigl(|g(u)|+g(u)\bigr)\frac{u^k}{k!}e^{-\sigma u}\,du=2\int_0^\infty g_+(u)\frac{u^k}{k!}e^{-\sigma u}\,du,
\]
其中 \(g_+=\max(g,0)\)。这里只用到 \(g\) 的上界：\(|g|+g\) 只看 \(g\) 的正部。在窗口 \([U,\lambda U]\) 上 \(0\le g_+\le r\)，写 \(e^{-\sigma u}=e^{-\theta u}e^{-(\sigma-\theta)u}\) 并用核的最大值，
\[
\int_U^{\lambda U}g_+\frac{u^k}{k!}e^{-\sigma u}\,du\le(\sigma-\theta)^{-k}\int_U^{\lambda U}r(u)e^{-\theta u}\,du\le(\sigma-\theta)^{-k}e^{\eta U}.
\]
在窗口外只用 \(g_+\le Be^{2u}\)，得到 \(B\int_{(0,\infty)\setminus[U,\lambda U]}\frac{u^k}{k!}e^{-(\sigma-2)u}\,du\)。

### 第三步：参数的选取与窗口外的尾部

引理 1。令 \(l=2+6/\delta\)，\(M=l(1+\delta)\)，\(\sigma=M(l+2)\)。对每个 \(U\ge1\)，整数 \(k=\lceil(1+\tfrac\delta2)\sigma U\rceil\) 满足 \(k\ge U\)，且
\[
\int_{(0,\infty)\setminus[U,\lambda U]}\frac{u^k}{k!}e^{-(\sigma-2)u}\,du\le C_1\sigma^{-k},\qquad C_1=\frac e{\sigma-2-l}+\frac1{\sigma-2+l}.
\]

证明。记 \(a_\mp=\sigma-2\mp l>0\)。在 \(u>\lambda U\) 上 \(e^{-(\sigma-2)u}\le e^{-l\lambda U}e^{-a_-u}\)，在 \(0<u<U\) 上 \(e^{-(\sigma-2)u}\le e^{lU}e^{-a_+u}\)，所以积分至多 \(e^{-l\lambda U}a_-^{-k-1}+e^{lU}a_+^{-k-1}\)。对 \(a>0\)，由 \(\sigma/a\le e^{(\sigma-a)/a}\) 得
\[
e^{x}a^{-k-1}\le\frac{e^{\,x+k(\sigma-a)/a}}{a\,\sigma^k}.
\]
由 \(l\delta=6+2\delta\) 可验证两个恒等式 \((1+\tfrac\delta2)(l+2)=M-1\) 与 \((1+\tfrac\delta2)(l-2)=l+1\)，于是 \((1+\tfrac\delta2)\sigma=M(M-1)\)。对第一项，\(x=-l\lambda U=-MU\)，\((\sigma-a_-)/a_-=\frac{l+2}{(M-1)(l+2)}=\frac1{M-1}\)，而 \(k\le M(M-1)U+1\)，所以指数至多 \(\frac1{M-1}\le1\)。对第二项，\(x=lU\)，\((\sigma-a_+)/a_+=-\frac{l-2}{a_+}\)，而 \(k(l-2)\ge(l+1)\sigma U\ge l\,a_+U\)（后一个不等式等价于 \(\sigma\ge l^2-2l\)，由 \(\sigma=M(l+2)>l(l+2)\) 成立），所以指数至多 \(0\)。\(k\ge U\) 是因为 \(\sigma>1\)。

核 \(\frac{u^k}{k!}e^{-\sigma u}\) 是 \(\sigma^{-k-1}\) 乘以一个 Gamma 分布的密度，均值 \((k+1)/\sigma\approx(1+\tfrac\delta2)U\)，恰在窗口 \([U,(1+\delta)U]\) 的中点，相对宽度约 \(k^{-1/2}\)。引理 1 说的就是：这样选 \(k\)，第 \(k\) 个 Taylor 系数基本上只看见一个窗口。

把第二、三步合起来：令 \(C_2=2+2BC_1\)。对每个 \(\eta>0\)，假设 \((\mathrm{IW})\) 给出任意大的 \(U\)，对这些 \(U\) 与 \(k=k(U)\ge U\)，以及每个实数 \(t\)，
\[
|T_k(\sigma+it)|+T_k(\sigma)\le C_2\,e^{\eta U}(\sigma-\theta)^{-k}.\qquad(\star)
\]
这里用了 \(\sigma^{-k}\le(\sigma-\theta)^{-k}\) 与 \(e^{\eta U}\ge1\)。\(\sigma\) 与 \(C_2\) 不依赖于 \(\eta\)、\(U\)，也不依赖于极点。

### 第四步：极点附近的系数

(a) \(Z\) 中的点都满足 \(\operatorname{Re}\rho\le2\)：在 \(\operatorname{Re}s>2\) 上 \(A\) 由积分给出，是全纯的，那里没有极点。(b) \(Z\) 与 \(\{\operatorname{Re}s>0\}\) 中任一闭圆盘的交是有限集（紧集中没有聚点的点集是有限的）。(c) 若 \(f\) 在开圆盘 \(B(z,r)\) 上全纯，\(0<r'<r\)，则有 \(M\) 使 \(|f^{(k)}(z)/k!|\le Mr'^{-k}\) 对一切 \(k\) 成立（[[cauchy-estimates]]）。(d) 若 \(f\) 在 \(B(z,r)\setminus\{\rho\}\) 上全纯，在 \(\rho\neq z\) 附近 \(f(s)=\frac c{s-\rho}+h(s)\)，则 \(f-\frac c{s-\rho}\) 在 \(B(z,r)\) 上全纯；又 \(\frac{(-1)^k}{k!}\frac{d^k}{ds^k}(s-\rho)^{-1}=(s-\rho)^{-k-1}\)，所以由 (c)，对 \(0<r'<r\)
\[
\Bigl|\frac{(-1)^k}{k!}f^{(k)}(z)-\frac c{(z-\rho)^{k+1}}\Bigr|\le Mr'^{-k}.
\]
(e) 增长比较：设 \(0<d<d'\le\sigma-\theta\)，\(c>0\)，\(M,C\) 是常数。取 \(\eta=\tfrac12\log(d'/d)\)。当 \(k\ge U\) 时 \(e^{\eta U}\le(d'/d)^{k/2}\)，所以
\[
Md'^{-k}+Ce^{\eta U}(\sigma-\theta)^{-k}\le(|M|+|C|)\Bigl(\frac d{d'}\Bigr)^{k/2}d^{-k},
\]
对足够大的 \(U\) 它小于 \(c\,d^{-k}\)。注意 \(\eta\) 依赖于极点的位置；积分窗口假设对每个 \(\eta>0\) 都成立，这一点在这里用上。

### 第五步：最近的极点

假设有 \(\rho_0\in Z\)，\(\operatorname{Re}\rho_0>\theta\)。闭圆盘 \(\bar B(\sigma,\sigma-\theta)\) 落在 \(\operatorname{Re}s\ge\theta>0\) 中，由 (b) 它与 \(Z\) 的交 \(F\) 有限。令 \(D\) 为 \(\sigma\) 到 \(F\) 的距离（\(F\) 空时 \(D=\sigma-\theta\)）。于是 \(D\le\sigma-\theta\)，开圆盘 \(B(\sigma,D)\) 中没有 \(Z\) 的点。分两种情形。

情形 1：有 \(\rho_1\in Z\) 满足 \(\sigma-\operatorname{Re}\rho_1<D\)。

情形 2：每个 \(\rho\in Z\) 都满足 \(\operatorname{Re}\rho\le\sigma-D\)。这时 \(D\le\sigma-\operatorname{Re}\rho_0<\sigma-\theta\)，所以 \(F\) 非空；\(F\) 中离 \(\sigma\) 最近的点 \(w\) 满足 \(|\sigma-w|=D\) 与 \(\operatorname{Re}w\le\sigma-D\)，只能是实数 \(\beta=\sigma-D\)，并且它是唯一距离为 \(D\) 的点；\(\beta\ge\operatorname{Re}\rho_0>\theta\)。因为 \(F\) 有限，可取 \(r\in(D,\sigma-\theta]\) 使 \(B(\sigma,r)\cap Z=\{\beta\}\)。

### 第六步：实极点

在情形 2，取 \(d'=(D+r)/2\)。由 (d)，\(T_k(\sigma)\ge c_\beta D^{-k-1}-Md'^{-k}\)；由 \((\star)\)（取 \(t=0\)，并注意 \(|T_k(\sigma)|\ge0\)），\(T_k(\sigma)\le C_2e^{\eta U}(\sigma-\theta)^{-k}\)。因为 \(c_\beta>0\)，
\[
\frac{c_\beta}D\,D^{-k}\le Md'^{-k}+C_2e^{\eta U}(\sigma-\theta)^{-k},
\]
与 (e)（取 \(d=D\)）矛盾：先由 (e) 定出 \(\eta\) 与 \(U_0\)，再由 \((\mathrm{IW})\) 取一个 \(U\ge U_0\)。这是唯一用到实极点处留数符号的地方：若 \(c_\beta<0\)，\(T_k(\sigma)\) 会是很大的负数，与上界并不矛盾。

### 第七步：复极点，竖直平移

在情形 1，令 \(\varepsilon=\tfrac12\min\bigl(D-(\sigma-\operatorname{Re}\rho_1),\ \sigma-D\bigr)>0\)。闭圆盘 \(\bar B(\sigma+i\operatorname{Im}\rho_1,D+\varepsilon)\) 落在 \(\operatorname{Re}s\ge(\sigma-D)/2>0\) 中，它与 \(Z\) 的交 \(F'\) 有限。对 \(F'\) 中两个不同的点 \(p,p'\)，使 \(|\sigma+i\gamma-p|=|\sigma+i\gamma-p'|\) 的实数 \(\gamma\) 至多一个：这个等式是 \((\sigma-\operatorname{Re}p)^2+(\gamma-\operatorname{Im}p)^2=(\sigma-\operatorname{Re}p')^2+(\gamma-\operatorname{Im}p')^2\)，当 \(\operatorname{Im}p\neq\operatorname{Im}p'\) 时是 \(\gamma\) 的一次方程；当 \(\operatorname{Im}p=\operatorname{Im}p'\) 时它说 \((\sigma-\operatorname{Re}p)^2=(\sigma-\operatorname{Re}p')^2\)，由 \(\operatorname{Re}p,\operatorname{Re}p'\le2<\sigma\) 得 \(p=p'\)。所以可以取 \(\gamma\)，\(|\gamma-\operatorname{Im}\rho_1|<\varepsilon\)，避开这有限个值。令 \(z=\sigma+i\gamma\)。则 \(|z-\rho_1|<(\sigma-\operatorname{Re}\rho_1)+\varepsilon\le D-\varepsilon\)；\(Z\) 在 \(\bar B(z,D)\) 中的点都在 \(F'\) 中，其中离 \(z\) 最近的点 \(\rho\) 唯一，距离 \(d=|z-\rho|<D\)。取 \(r\in(d,D]\) 使 \(B(z,r)\cap Z=\{\rho\}\)，再取 \(d'=(d+r)/2\)。

\(A\) 在 \(B(\sigma,D)\) 上全纯，由 (c)，\(|T_k(\sigma)|\le M'd'^{-k}\)；由 (d)，\(|T_k(z)|\ge|c_\rho|d^{-k-1}-Md'^{-k}\)；由 \((\star)\)（取 \(t=\gamma\)），\(|T_k(z)|\le C_2e^{\eta U}(\sigma-\theta)^{-k}-T_k(\sigma)\le C_2e^{\eta U}(\sigma-\theta)^{-k}+M'd'^{-k}\)。所以
\[
\frac{|c_\rho|}d\,d^{-k}\le(M+M')d'^{-k}+C_2e^{\eta U}(\sigma-\theta)^{-k},
\]
同样与 (e) 矛盾。这里不需要留数的符号：\((\star)\) 中的 \(T_k(\sigma)\) 使单侧界也能控制 \(|T_k(z)|\)，而 \(\sigma\) 到一切极点的距离都大于 \(d'\)，所以 \(T_k(\sigma)\) 很小。两种情形都矛盾，定理得证。

### 另一种证明

也可以只在实轴上的点展开。取很大的实数 \(\sigma_1\)，使离它最近的极点是一个实极点或一对共轭极点（对可数个例外之外的 \(\sigma_1\) 都如此，这要求 \(Z\) 关于共轭对称）。对共轭对，\(\sigma_1-p_1=re^{-i\varphi}\)，\(0<\varphi<\pi/2\)，第 \(k\) 个系数的主项是 \(2|c|r^{-k-1}\cos(\alpha+(k+1)\varphi)\)；角度每步前进 \(\varphi<2\pi/3\)，跳不过长度 \(2\pi/3\) 的弧 \(\{\cos\ge\tfrac12\}\)，所以在任意 \(\lceil2\pi/\varphi\rceil\) 个相邻的 \(k\) 中总有一个使余弦至少 \(\tfrac12\)。这种证明假设 \(|H(x)|\le Bx\)，用 Gamma 积分的尾部估计代替引理 1。

## 例子

核的集中。取路线所用的 \(\lambda=\tfrac32\)，即 \(\delta=\tfrac12\)：\(l=14\)，\(M=21\)，\(\sigma=336\)，\(C_1\approx0.01137\)。对 \(Y=10^6\)，\(U=\log Y\approx13.816\)，\(k=\lceil420U\rceil=5803\)；窗口是 \([13.816,\,20.723]\)，核的均值是 \(5804/336\approx17.274\)，标准差 \(\sqrt{5804}/336\approx0.227\)，相对宽度 \(1.3\%\)。核 \(u^ke^{-334u}/k!\) 落在窗口外的质量只占全部的 \(9\times10^{-44}\)；引理 1 的界 \(C_1\sigma^{-k}\) 是全部质量的 \(3\times10^{-15}\)，宽松得多，但已经足够。

窗口必须越来越长。取 \(H(x)=x^{0.8}\cos(\log x)\)，则 \(A(s)=\int_0^\infty e^{(0.8-s)u}\cos u\,du=\frac{s-0.8}{(s-0.8)^2+1}\)，极点是 \(0.8\pm i\)，留数都是 \(\tfrac12\)，没有实极点，\((H,A,\{0.8\pm i\})\) 是极点数据。上界 \(H(x)\le x^{0.6}\) 在每个 \(\cos(\log x)\le0\) 的区间 \([e^{\pi/2+2\pi j},e^{3\pi/2+2\pi j}]\) 上成立，可是极点的实部 \(0.8>0.6\)：这些区间的端点比是固定的，不是窗口（[[windows-of-exponent]]）。指数 \(\tfrac32\) 的窗口在对数尺度上是 \([U,\tfrac32U]\)，当 \(U>4\pi\)（即 \(Y>e^{4\pi}\approx2.87\times10^5\)）时长度超过 \(2\pi\)，必然含有 \(\cos(\log x)=1\) 的点，那里 \(H(x)=x^{0.8}>x^{0.6}\)。

实极点的留数必须为正。取 \(H(x)=-x^{0.8}\)，则 \(A(s)=-\frac1{s-0.8}\)，唯一的极点 \(0.8\) 是实的，留数 \(-1\)。对任何 \(\theta\)，\(H(x)\le0\le x^\theta\) 处处成立，结论却不成立。定义 1 中 \(c_\rho>0\) 这一条排除了这种情形；它在第六步被用到，也只在那里被用到。

## 在本问题中的作用

这是[证明路线](#/book/part-statement)解析部分的核心。[[level|层级]]中各 \(L\) 函数的零点只在这里进入论证；此后各部只通过零点密度估计用到辅助特征的零点（[宿主域与辅助素数](#/book/part-host)）。[[windowed-landau-criterion]] 把它用到 \(G\) 与 \(G_\chi\) 的正组合上：由 [[mellin-transform-chebyshev]]，那里的极点就是 \(L\) 函数的零点，实零点处的留数自动为正。证明只用四样东西：先验的增长界 \(|H(x)|\le Bx^2\)，它控制窗口外的积分；单侧的窗口界；变换在极点附近的局部形状；以及实极点处留数的符号。它不需要 \(H\) 的 Dirichlet 系数非负，也不需要显式公式。积分形式的假设比逐点形式弱，允许窗口上的界有 \(Y^{o(1)}\) 的损失。

## 出处

- Landau 1905：非负函数积分的奇点定理；Widder 1941：Laplace 变换在积分号下求导。
- paper-adriazola-route §2.2（Lemma 2.1–2.3）、§2.3（Theorem 2.4 及其证明，即上面的“另一种证明”）。
- paper-zhang-ihes Proposition 2.1、Lemma 2.2（尾部引理，同样取 \(k\approx(1+\delta/2)\sigma U\)）。
- paper-rubinstein-zeta Part II §1（正部不等式与粗界 \(|g(u)|\ll e^{2u}\)）。
- paper-kramer-unpacking §§2.3–2.7。
- paper-jaswal-zenodo §3.3、Theorem 3.2（形式化证明的步骤）。
- alpoge-lean-archive，目录 `Development/AutomorphicArithmetic/DedekindLFunctions/`：`LandauZeroFreeCriterion.lean`（`PoleData`、`WindowHypU`）；`CharFamily.lean`（`WindowHyp`）；`LandauTheorems/landauWindow.lean`（`landau_window`、`landau_window_key`、`landau_window_contra`）、`landauWindowIneq.lean`（`landau_window_ineq`）、`landauTails.lean`（`landau_tails`、`landau_tails_chernoff`、`landau_tails_pow`）、`LandauKernelMax.lean`、`kernelIntegral.lean`、`IteratedDerivLaplace.lean`、`LandauCoeff.lean`、`LandauPoleReLe.lean`、`LandauFinite.lean`、`LandauDichotomy.lean`（`landau_dichotomy`）、`LandauNearest.lean`（`landau_nearest`）、`LandauCauchy.lean`、`LandauPoleAsym.lean`、`LandauGrowthContra.lean`、`WindowHypOfRpow.lean`、`WindowHypUOfWindowHyp.lean`。
- 数值：Gamma 分布的尾部由 mpmath 的不完全 Gamma 函数计算。
