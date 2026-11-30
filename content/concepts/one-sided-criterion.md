## 陈述

固定整数\(q\ge1\)和奇素数\(d\nmid q\)，记\(\chi_d=(\cdot/d)\)为模\(d\)的 Legendre 符号，并对\(d\mid n\)约定\(\chi_d(n)=0\)。当\(d\equiv3\pmod4\)时，\(\chi_d\)是域\(K=\mathbb Q(\sqrt{-d})\)的二次特征：它在\(K\)中分裂的素数处取\(1\)，在惰性素数处取\(-1\)，在\(d\)处取\(0\)。

**定义。** 权\(\lambda_q\)与**素数余项**\(R_q\)定义为
\[
\lambda_q(n)=\begin{cases}\Lambda(n)\bigl(1-\chi_d(n)\bigr),&n\equiv1\pmod q,\\0,&\text{其余情形，}\end{cases}
\qquad
R_q(x)=\sum_{n\le x}\lambda_q(n)\Bigl(\frac1n-\frac1x\Bigr)-\frac{\log x}{\varphi(q)}-c_q\quad(x>0),
\]
其中\(\Lambda\)是 [[von-mangoldt-function]]，\(c_q\)是下文定义的常数，它恰是使\(R_q(x)\to0\)的那个常数。

权是非负的，并且在每个满足\(\chi_d(p^k)=1\)的素数幂\(p^k\)处为零。因此当\(d\equiv3\pmod4\)时，这个和取遍\(K\)中惰性素数的奇次幂（权为\(2\log p\)）以及\(d\)的各次幂，且都限制在模\(q\)余\(1\)的类中。

**定理 1（单侧判据）。** 设\(q_0\)是\(8\)的正倍数，\(d_0\equiv7\pmod8\)是与\(q_0\)互素的整数，\(\beta>\tfrac12\)。假设对每个素数\(d\equiv d_0\pmod{q_0}\)，用\(\chi_d\)构成的余项\(R_{q_0}\)满足
\[
R_{q_0}(x)\le x^{\beta-1}\qquad\text{对所有充分大的 }x .
\]
则对模\(q_0\)的每个 Dirichlet 特征\(\psi\)以及每个满足\(\operatorname{Re}\rho>\beta\)的\(\rho\ne1\)，都有\(L(\rho,\psi)\ne0\)。

这里只假设了上界，对实零点没有任何假设。代价是要求这个界对某一剩余类中的每个素数\(d\)都成立；原因在证明之后说明。

**定理 2（单侧界）。** 设\(q_0\)是\(18480=2^4\cdot3\cdot5\cdot7\cdot11\)的正倍数，\(d\equiv q_0/2-1\pmod{q_0}\)是素数，\(\varepsilon>0\)。则对所有充分大的\(x\)有\(R_{q_0}(x)\le x^{-1/2+\varepsilon}\)。

定理 2 是证明路线其余部分的内容；它由[[main-inequality]]推出，证明见[[one-sided-bound]]。承认定理 2，由定理 1 即得整个推导的定理。

**推论 3。** 设\(\chi\)是模\(N\ge1\)的 Dirichlet 特征，\(\operatorname{Re}\rho>\tfrac12\)，且当\(\chi\)为主特征时\(\rho\ne1\)。则\(L(\rho,\chi)\ne0\)。

*由定理 1 和定理 2 证明推论 3。* 当\(\rho=1\)时这就是 Dirichlet 定理，故设\(\rho\ne1\)。令\(q_0=18480N\)，\(d_0=q_0/2-1=9240N-1\)。则\(d_0\equiv7\pmod8\)，且\(d_0\)是奇数，故与\(q_0=2(d_0+1)\)互素。取\(\beta\)使\(\tfrac12<\beta<\operatorname{Re}\rho\)。由定理 2（取\(\varepsilon=\beta-\tfrac12\)），定理 1 的假设对每个素数\(d\equiv d_0\pmod{q_0}\)成立。于是对由\(\chi\)诱导的模\(q_0\)特征\(\psi\)有\(L(\rho,\psi)\ne0\)。由于\(\rho\ne1\)，\(L(\rho,\psi)=L(\rho,\chi)\prod_{p\mid q_0}\bigl(1-\chi(p)p^{-\rho}\bigr)\)（[[l-function-imprimitive-factors]]），所以\(L(s,\chi)\)在\(\rho\)处的零点也是乘积的零点；因此\(L(\rho,\chi)\ne0\)。这里不需要 Euler 因子不为零。\(\blacksquare\)

## 余项的变换

对模\(q\)的特征\(\psi\)，记\(\psi\chi_d\)为模\(qd\)的特征\(n\mapsto\psi(n)\chi_d(n)\)，并令
\[
E_\psi(s)=\begin{cases}L(s,\psi),&\psi\text{ 非主特征},\\(s-1)L(s,\psi),&\psi\text{ 为主特征}.\end{cases}
\]
每个\(E_\psi\)都是整函数，且在\(\operatorname{Re}s\ge1\)上没有零点（[[zeta-nonvanishing-re-one]]，[[dirichlet-theorem-primes-ap]]）。没有一个\(\psi\chi_d\)是主特征：取\(n\equiv1\pmod q\)使它是模\(d\)的非剩余，则\(\psi\chi_d(n)=-1\)。定义
\[
G_q(s)=\frac1{\varphi(q)}\Bigl(\sum_{\psi\bmod q}\Bigl(\frac{E'_{\psi\chi_d}}{E_{\psi\chi_d}}(s)-\frac{E'_\psi}{E_\psi}(s)\Bigr)-1\Bigr),\qquad c_q=\operatorname{Re}G_q(1).
\]
\(G_q\)在\(\mathbb C\)上亚纯，在\(\operatorname{Re}s\ge1\)上全纯。

**引理 4。** 当\(\operatorname{Re}s>1\)时，
\[
\sum_{n\ge1}\lambda_q(n)n^{-s}=\frac{s}{\varphi(q)(s-1)}+G_q(s).
\]

*证明。* 由特征的正交性，\(\lambda_q(n)=\varphi(q)^{-1}\sum_{\psi}\bigl(\psi(n)-\psi\chi_d(n)\bigr)\Lambda(n)\)。对特征\(\chi\)，\(\sum_n\chi(n)\Lambda(n)n^{-s}=-L'/L(s,\chi)\)；当\(\chi\)非主特征时它等于\(-E'_\chi/E_\chi(s)\)，为主特征时等于\(-E'_\chi/E_\chi(s)+1/(s-1)\)。在所有\(\psi\)与\(\psi\chi_d\)中，只有模\(q\)的主特征是主特征。求和即得\(\varphi(q)^{-1}\bigl(1/(s-1)+1\bigr)+G_q(s)\)。\(\blacksquare\)

**引理 5。** 当\(\operatorname{Re}s>2\)时，
\[
\int_1^\infty R_q(y)\,y^{-s}\,dy=\Phi(s),\qquad\Phi(s)=\frac{G_q(s)/s-c_q}{s-1}.
\]

*证明。* 记\(D(s)\)为引理 4 中的 Dirichlet 级数；对\(r\in\{0,1\}\)令\(A_r(y)=y^{-r}\sum_{n\le y}\lambda_q(n)n^{r-1}\)，于是\(R_q=A_0-A_1-\log y/\varphi(q)-c_q\)。由于\(0\le\lambda_q(n)\le2\log n\)，有\(|A_r(y)|\le2y\)。分部求和给出：当\(\operatorname{Re}s>2\)时\(D(s)=(s+r-1)\int_1^\infty A_r(y)y^{-s}dy\)。结合\(\int_1^\infty\log y\,y^{-s}dy=(s-1)^{-2}\)，得到
\[
\int_1^\infty R_q(y)y^{-s}dy=\frac{D(s)}{s-1}-\frac{D(s)}{s}-\frac1{\varphi(q)(s-1)^2}-\frac{c_q}{s-1},
\]
而由引理 4，\(D(s)/(s(s-1))=\varphi(q)^{-1}(s-1)^{-2}+G_q(s)/(s(s-1))\)。\(\blacksquare\)

**引理 6。** \(G_q(1)\)是实数，从而\(c_q=G_q(1)\)，且\(\Phi\)在\(s=1\)处全纯。

*证明。* 对实数\(x>2\)，引理 5 把\(G_q(x)/x-c_q\)写成\((x-1)\)乘以一个实函数的积分。因此\(G_q(x)/x-c_q\)的虚部（它在\([1,\infty)\)上实解析）在\((2,\infty)\)上为零，从而在\(x=1\)处也为零。\(\blacksquare\)

对整函数\(f\)，记\(\operatorname{ord}_\rho f\ge0\)为它在\(\rho\)处零点的阶。

**命题 7（极点与留数）。** 函数\(\Phi\)在\(\mathbb C\)上亚纯，在\(s=1\)处全纯。在满足\(\operatorname{Re}\rho>0\)、\(\rho\ne1\)的点\(\rho\)处，它至多有单极点，且
\[
\lim_{s\to\rho}(s-\rho)\Phi(s)=r_q(\rho),\qquad r_q(\rho)=\frac1{\varphi(q)\,\rho(1-\rho)}\sum_{\psi\bmod q}\bigl(\operatorname{ord}_\rho E_\psi-\operatorname{ord}_\rho E_{\psi\chi_d}\bigr).
\]

*证明。* 对整函数\(f\not\equiv0\)，\((s-\rho)f'(s)/f(s)\to\operatorname{ord}_\rho f\)。因此\((s-\rho)G_q(s)\to\varphi(q)^{-1}\sum_\psi(\operatorname{ord}_\rho E_{\psi\chi_d}-\operatorname{ord}_\rho E_\psi)\)，再除以\(\rho(\rho-1)\)即得\(\Phi\)的留数。点\(s=1\)的情形即引理 6。\(\blacksquare\)

\(r_q\)在实轴上的符号决定一切。对实数\(0<x<1\)，因子\(x(1-x)\)为正。\(L(s,\psi)\)的零点对\(r_q(x)\)贡献为正，扭转后的函数\(L(s,\psi\chi_d)\)的零点贡献为负。

## Landau 引理

**引理 8（Landau）。** 设\(\mu\)是\((0,\infty)\)上的正测度，\(F(s)=\int e^{-sv}\,d\mu(v)\)对实数\(s>a\)收敛。假设\(F\)（它在\(\operatorname{Re}s>a\)上全纯）可以全纯延拓到点\(a\)的一个邻域。则该积分对某个实数\(s<a\)收敛。

*证明。* 设延拓\(g\)在圆盘\(|s-a|<\eta\)上全纯，取实数\(z\)使\(a<z<a+\eta/2\)。\(g\)在\(z\)处的 Taylor 级数在每个满足\(z-\eta/2<\sigma\le z\)的实数\(\sigma\)处收敛，且\(g^{(k)}(z)=F^{(k)}(z)=\int(-v)^ke^{-zv}d\mu\)。对这样的\(\sigma\)，\(e^{-\sigma v}=\sum_k\frac{((z-\sigma)v)^k}{k!}e^{-zv}\)的各项都非负，故由单调收敛定理
\[
\int e^{-\sigma v}\,d\mu=\sum_{k\ge0}\frac{(\sigma-z)^k}{k!}g^{(k)}(z)<\infty .
\]
由于\(z-\eta/2<a\)，结论得证。\(\blacksquare\)

这是关于非负系数 Dirichlet 级数的那条引理的 Laplace 变换形式（[[landau-nonnegative-coefficients]]）。

**命题 9。** 设\(E\colon[0,\infty)\to\mathbb R\)可测，且\(|E(v)|\le Ce^{v}\)；假设\(\Phi(s)=\int_0^\infty E(v)e^{(1-s)v}dv\) \((\operatorname{Re}s>2)\)延拓为\(\operatorname{Re}s>0\)上至多只有单极点的亚纯函数，记\(r(\rho)=\lim_{s\to\rho}(s-\rho)\Phi(s)\)。设\(\beta>0\)，并假设

1. 对每个实数\(x>\beta\)，\(r(x)\ge0\)；
2. 对所有充分大的\(v\)，\(E(v)\le e^{(\beta-1)v}\)。

则\(\Phi\)在\(\operatorname{Re}s>\beta\)上全纯。

*证明。* 由条件 2，存在\(K\)使得对所有\(v>0\)有\(E(v)e^{v}\le Ke^{\beta v}\)。令\(\mu\)为\((0,\infty)\)上以\(Ke^{\beta v}-E(v)e^{v}\ge0\)为密度的测度。当\(\operatorname{Re}s>\beta+2\)时，
\[
F(s)=\int e^{-sv}\,d\mu(v)=\frac K{s-\beta}-\Phi(s).
\]
令\(a\ge\beta\)为这样的实数\(\sigma\ge\beta\)的下确界：积分对所有实数\(s>\sigma\)收敛。由恒等定理，在\(\operatorname{Re}s>a\)上\(F\)全纯，且等于\(\Psi(s)=K/(s-\beta)-\Phi(s)\)。

假设\(a>\beta\)。在点\(a\)处\(\Psi\)至多有单极点，且由条件 1，\((s-a)\Psi(s)\to-r(a)\le0\)。另一方面，对实数\(x>a\)有\(F(x)\ge0\)，故\((x-a)\Psi(x)\ge0\)，极限\(\ge0\)。因此极限为\(0\)：\(\Psi\)在\(a\)处全纯。由引理 8，积分对某个实数\(s<a\)收敛，从而对该点右侧的所有实数\(s\)收敛，这与\(a\)的取法矛盾。

所以\(a=\beta\)，\(\Phi=K/(s-\beta)-F\)在\(\operatorname{Re}s>\beta\)上全纯。\(\blacksquare\)

## 判据的证明

剩下的输入是\(d\)的选取，证明见[[choice-of-d]]。

**定理 10（\(d\)的选取）。** 设\(N\ge1\)，\(\beta>\tfrac12\)，\(H\ge0\)，\(a\)是模\(N\)的可逆类，其中的素数都\(\equiv7\pmod8\)且不整除\(N\)。则存在素数\(d\equiv a\pmod N\)，使得对模\(N\)的每个特征\(\xi\)以及每个满足\(\operatorname{Re}s\ge\beta\)、\(|\operatorname{Im}s|\le H\)的\(s\)，都有\(L(s,\xi\chi_d)\ne0\)。

*定理 1 的证明。* 固定\(\psi\)与\(\rho\)。由于\(8\mid q_0\)，每个素数\(d\equiv d_0\pmod{q_0}\)都\(\equiv7\pmod8\)且与\(q_0\)互素。对\(N=q_0\)、\(a=d_0\)、\(H=|\operatorname{Im}\rho|\)应用定理 10，得到这样一个素数\(d\)，使得没有一个\(L(s,\xi\chi_d)\)（\(\xi\)取遍模\(q_0\)的特征）在矩形\(\operatorname{Re}s\ge\beta\)，\(|\operatorname{Im}s|\le|\operatorname{Im}\rho|\)中有零点。对这个\(d\)以及矩形中的\(s\ne1\)，命题 7 给出
\[
r_{q_0}(s)=\frac{n(s)}{\varphi(q_0)\,s(1-s)},\qquad n(s)=\sum_{\xi\bmod q_0}\operatorname{ord}_sE_\xi\ \ge0 .
\]
对\(E(v)=R_{q_0}(e^{v})\)应用命题 9；由引理 5（代换\(y=e^v\)），它的变换就是\(\Phi\)；增长条件成立，因为\(|A_r(y)|\le2y\)。条件 1：对实数\(\beta<x<1\)，\(x(1-x)>0\)且\(n(x)\ge0\)；对实数\(x\ge1\)，\(\Phi\)在\(x\)处全纯。条件 2 就是假设。所以\(\Phi\)在\(\operatorname{Re}s>\beta\)上全纯；特别地\(r_{q_0}(\rho)=0\)，即\(n(\rho)=0\)。因此\(E_\psi(\rho)\ne0\)，又因\(\rho\ne1\)，得\(L(\rho,\psi)\ne0\)。\(\blacksquare\)

## 为什么不循环

这类单侧判据通常带有关于实零点的假设：单侧的界\(E(v)\le e^{(\beta-1)v}\)只有在实点处的留数符号正确时，才能排除\(\beta\)右侧的极点；符号错误的实零点会成为一个奇点，Landau 引理在那里就推不下去了。在这里，实点\(x\in(\beta,1)\)处的留数是
\[
\sum_{\psi}\operatorname{ord}_xL(s,\psi)\;-\;\sum_{\psi}\operatorname{ord}_xL(s,\psi\chi_d).
\]
的正倍数。无论零点如何，第一个和的符号总是正确的：由于和限制在单一的类\(n\equiv1\)上，模\(q_0\)的所有特征以相同的权进入，它们的零点相加而不会相消。只有扭转后的函数通过因子\(1-\chi_d(n)\)以错误的符号进入。它们由\(d\)的选取消除：对给定的\(\rho\)，只需一个\(d\)，使其扭在一个有界矩形中没有零点；定理 10 通过对该类中素数\(d\)的零点密度计数，无条件地给出它。随着\(d\)增大，靠近临界线的扭的零点越来越多，但位于临界线右侧固定距离处的零点是稀少的。

这就是定理 1 的假设要求对某一类中每个素数\(d\)都成立的原因：素数\(d\)是在\(\rho\)之后选取的，而定理 2 只用到所在的类，不用\(d\)的任何其他性质。

## 例子

取\(q=1\)、\(d=7\)，则\(K=\mathbb Q(\sqrt{-7})\)，且当\(n\equiv1,2,4\pmod7\)时\(\chi_7(n)=1\)。素数\(3,5,13,17,19\)是惰性的，\(2,11,23\)分裂。权\(\lambda_1\)对惰性素数\(p\)在\(n=p,p^3,p^5,\dots\)处取\(2\log p\)，在\(7\)的各次幂处取\(\log7\)，其余处为\(0\)：在\(30\)以内，它在\(3,5,7,13,17,19,27\)处非零。引理 4 成为
\[
\sum_n\lambda_1(n)n^{-s}=-\frac{\zeta'}{\zeta}(s)+\frac{L'}{L}(s,\chi_7),
\]
因此\(R_1\)的变换在\(\zeta\)的零点处有留数因子为正的极点，在\(L(s,\chi_7)\)的零点处有留数因子为负的极点，与命题 7 一致。

定理 2 中的常数\(18480\)来自构造，而不是来自判据；判据只需要\(8\mid q_0\)。取\(d\equiv q_0/2-1\pmod{q_0}\)时，有\(d\equiv7\pmod8\)，且模\(3,5,7,11\)有\(d\equiv-1\)，所以整除\(q_0\)的每个素数在\(K\)中都分裂。

## 在本问题中的作用

除了最后用函数方程反射到临界线那一步，L 函数的零点只在定理 1 中出现。此后的一切都是关于素数上的和的陈述：对该类中的每个素数\(d\)，定理 2 通过比较一个 Gram 行列式的大小与它在\(K\)的惰性素数处的整除性，给出\(R_{q_0}(x)\)的上界（[[main-inequality]]，[[one-sided-bound]]）。权\(1/n-1/x\)以及对\(n\equiv1\pmod{q_0}\)的限制是那个构造所迫使的；判据容纳了它们。最终的陈述由推论 3 借助函数方程推出（[[endgame-reduction]]）。

## 出处

- Lean：`New.lambdaKResidueClass`、`New.logDerivMean`、`New.primeRemainder`（\(\lambda_q\)、\(G_q\)、\(R_q\)的定义）；`New.isPolar_primeRemainder`（命题 7）；`New.IsPolar.landau`（命题 9）；`New.LFunction_ne_zero_of_primeRemainder_le`（定理 1）；`New.exists_entireL_quadTwist_ne_zero`（定理 10）；`New.eventually_primeRemainder_le_rpow`（定理 2）；`New.grh`（推论 3）。上述假设与结论已在 commit `72fead10` 处与这些声明逐一对照。
- Liu，*The Rhythm of Primes*，§§4–5（定义 4.1，引理 4.4–4.7，命题 4.9，引理 5.1–5.4，命题 5.5，定理 5.6–5.7）；上文的证明依循此书。关于循环性的讨论见 Rubinstein，*An outline of the shortened proof*，第 1–3 步。
- Landau 1905；Montgomery–Vaughan 2007，§15.1（Landau 引理与单侧判据）；Suzuki 2024（Chebyshev 猜想的变体）。
