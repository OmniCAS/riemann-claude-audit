## 陈述

对素数\(d\)记\(\chi_d=(\cdot/d)\)；对模\(N\)的特征\(\xi\)，记\(\xi\chi_d\)为模\(Nd\)的乘积特征。

**定理 1（\(d\)的选取）。** 设\(N\ge1\)，\(\beta>\tfrac12\)，\(H\ge0\)，\(a\)是模\(N\)的可逆剩余类，其中的素数都\(\equiv7\pmod8\)且不整除\(N\)。则存在素数\(d\equiv a\pmod N\)，使得
\[
L(s,\xi\chi_d)\ne0\qquad\text{对模 }N\text{ 的每个特征 }\xi\text{ 以及每个满足 }\operatorname{Re}s\ge\beta,\ |\operatorname{Im}s|\le H\text{ 的 }s .
\]

这是[[one-sided-criterion]]的输入，它把各扭的\(L\)函数\(L(s,\xi\chi_d)\)的零点从留数中去掉。它由对坏素数（定义见定理 2）的计数推出。

**定理 2（二次扭的零点密度）。** 设\(N\)、\(a\)、\(H\)如上，\(\beta=\tfrac12+9\delta\)，\(\delta>0\)。若某个\(L(s,\xi\chi_d)\)（\(\xi\)模\(N\)）在\(\operatorname{Re}s\ge\beta\)，\(|\operatorname{Im}s|\le H\)中有零点，则称素数\(d\equiv a\pmod N\)为**坏素数**。则当\(X\to\infty\)时，坏素数\(d\le X\)的个数为\(O(X^{1-\delta/2})\)，常数依赖于\(N\)、\(\delta\)、\(H\)。

*由定理 2 证明定理 1。* \(\beta\)越小，矩形越大，所以可设\(\beta<1\)，写\(\beta=\tfrac12+9\delta\)，\(\delta>0\)。假设该类中的每个素数都是坏素数。由定理 2，满足\(p\equiv a\pmod N\)的素数\(p\le X\)的个数\(A(X)\)至多\(CX^{\theta}\)，\(\theta=1-\delta/2\)。由分部求和，对\(\sigma>\theta\)，
\[
\sum_{p\le X,\ p\equiv a}p^{-\sigma}=A(X)X^{-\sigma}+\sigma\int_2^XA(t)\,t^{-\sigma-1}\,dt
\]
关于\(X\)有界；取\(\sigma=1-\delta/4\)。由于\(\log p\le C'p^{\delta/4}\)，级数\(\sum_{p\equiv a}\log p/p\)将收敛。但由 Dirichlet 定理，对每个可逆类\(a\)它都发散（[[dirichlet-theorem-primes-ap]]）。\(\blacksquare\)

## 第 1 步：theta 级数、软化子与积分\(J\)

固定\(j\in\{0,1\}\)，沿用[[dirichlet-theta-series]]的记号：\(w(z)=z^je^{-\pi z^2}\)，对\(|c(n)|\le1\)令\(\theta_c(u)=u^{1/2}\sum_{n\ge1}c(n)w(nu)\)，\(\Gamma_j(s)=\tfrac12\pi^{-(s+j)/2}\Gamma(\frac{s+j}2)\)。从那里用到：平凡界\(|\theta_c(u)|\le3e^{-u}u^{-1/2}\)（那里的引理 2）；\(\operatorname{Re}s>1\)时的 Riemann 公式\(\int_0^\infty\theta_c(u)u^{s-1/2}\,du/u=\Gamma_j(s)\sum c(n)n^{-s}\)，当\(c=\chi\mu\)时它等于\(\Gamma_j(s)/L(s,\chi)\)（那里的引理 3）；以及那里的定理 1：\(c=\chi\)时在\(\operatorname{Re}s>0\)上的 Riemann 公式，与本原\(\chi\)的对折。

**定义。** 对\(T>0\)与满足\(|c(n)|\le1\)的数列\(c\)，令
\[
J(c,T)=\int_{1/T}^\infty\bigl(|\theta_c(u)|+|\theta_{c\mu}(u)|\bigr)\frac{du}u,\qquad\mathcal M(s)=\int_{1/T}^\infty\theta_{c\mu}(u)\,u^{s-1/2}\,\frac{du}u .
\]

由平凡界，两个积分都收敛。\(\mathcal M\)是一个以\(3Te^{-u}\)为界的函数的 Mellin 变换，所以它在\(\operatorname{Re}s>0\)上全纯，在\(\tfrac12\le\operatorname{Re}s\le2\)上有界（那里\(|u^{s-1}|\le u^{-1/2}+u\)）。当\(c=\chi\)时，它是\(\chi\mu\)的 theta 级数在\(u>1/T\)处的截断，一个长度约为\(T\)的平滑软化子（[[mollifier-method]]）。

**引理 3。** 设\(\chi\)是 Dirichlet 特征，\(T>0\)，\(\Lambda_j(s)=\Gamma_j(s)L(s,\chi)\)，\(\mathcal M\)取\(c=\chi\)。

1. 在\(\operatorname{Re}z=2\)上：\(|\Lambda_j(z)\mathcal M(z)-\Gamma_j(z)^2|\le9/T\)。
2. 若\(\chi\ne1\)是导子\(q\le T^2\)、奇偶性为\(j\)的本原特征，则在\(\operatorname{Re}z=\tfrac12\)上：\(|\Lambda_j(z)|\le2J(\chi,T)\)，\(|\mathcal M(z)|\le J(\chi,T)\)。

*证明。* 第 1 条。在\(\operatorname{Re}z=2\)上，对每个\(c\)有\(|u^{z-1/2}\theta_c(u)/u|=u^{1/2}|\theta_c(u)|\le3e^{-u}\)。由\(\operatorname{Re}z>1\)时的 Riemann 公式，\(|\Lambda_j(z)|\le\int_0^\infty3e^{-u}du=3\)，而\(\Gamma_j(z)/L(z,\chi)-\mathcal M(z)\)是\(c=\chi\mu\)时同一被积函数在\(0<u<1/T\)上的积分，至多\(3/T\)。由于那里\(L(z,\chi)\ne0\)，\(\Lambda_j\mathcal M-\Gamma_j^2=\Lambda_j\,(\mathcal M-\Gamma_j/L)\)，其绝对值至多\(9/T\)。

第 2 条。在\(\operatorname{Re}z=\tfrac12\)上\(|u^{z-1/2}|=1\)。\(\operatorname{Re}s>0\)上的 Riemann 公式与对折给出\(|\Lambda_j(z)|\le\int_0^\infty|\theta_\chi|\,du/u=2\int_{q^{-1/2}}^\infty|\theta_\chi|\,du/u\le2\int_{1/T}^\infty|\theta_\chi|\,du/u\)，因为\(q^{-1/2}\ge1/T\)。而\(|\mathcal M(z)|\le\int_{1/T}^\infty|\theta_{\chi\mu}|\,du/u\)。\(\blacksquare\)

## 第 2 步：零点迫使\(J\)很大

**命题 4。** 设\(\delta>0\)，\(H\ge0\)，\(j\in\{0,1\}\)。存在\(T_0\)，使对每个\(T\ge T_0\)下述成立：若\(\chi\ne1\)是导子\(q\le T^2\)、奇偶性为\(j\)的本原特征，并且对某个满足\(\operatorname{Re}s\ge\tfrac12+9\delta\)、\(|\operatorname{Im}s|\le H\)的\(s\)有\(L(s,\chi)=0\)，则\(J(\chi,T)>T^{2\delta}\)。

*证明。* 设\(G\)是\(|\Gamma_j|\)在带\(\tfrac12\le\operatorname{Re}z\le2\)上的界（由于\(w\ge0\)，\(|\Gamma_j(z)|\le\Gamma_j(\operatorname{Re}z)\)），令\(C=9+G^2\)。由[[endgame-reduction]]的引理 2，\(\Gamma_j(z)=\tfrac12\Gamma_{\mathbb R}(z+j)\)在矩形\(\tfrac12\le\operatorname{Re}z\le1\)、\(|\operatorname{Im}z|\le H\)上连续且没有零点，所以那里\(|\Gamma_j|\ge c>0\)。取\(T_0\ge1\)使\(CT_0^{-2\delta}<c^2\)。这些常数只依赖于\(j\)、\(\delta\)、\(H\)。

设\(T\ge T_0\)，并假设\(J(\chi,T)\le T^{2\delta}\)。函数\(\Psi=\Lambda_j\mathcal M-\Gamma_j^2\)在\(\operatorname{Re}z>0\)上全纯（\(L(s,\chi)\)是整函数），并在闭带\(\tfrac12\le\operatorname{Re}z\le2\)上有界：那里\(\Lambda_j\)是\(\sum\chi(n)w(nu)\)的 Mellin 变换，而后者至多\(3eq\,e^{-u}\)（[[dirichlet-theta-series]]的推论 6）。由引理 3，在\(\operatorname{Re}z=\tfrac12\)上\(|\Psi|\le2J^2+G^2\le CT^{4\delta}\)，在\(\operatorname{Re}z=2\)上\(|\Psi|\le CT^{-1}\)。

由于\(L(s,\chi)\)在\(\operatorname{Re}s\ge1\)上不为零（[[zeta-nonvanishing-re-one]]），零点满足\(\operatorname{Re}s\le1\)，于是它落在带中，朝右边直线的权为\(\lambda=(\operatorname{Re}s-\tfrac12)/\tfrac32\ge6\delta\)。由 Hadamard 三线定理（在开带上全纯、在闭包上连续有界的函数，在权为\(\lambda\)的点处以\(M_0^{1-\lambda}M_1^\lambda\)为界，其中\(M_0,M_1\)是它在两条边界直线上的界），
\[
|\Gamma_j(s)|^2=|\Psi(s)|\le(CT^{4\delta})^{1-\lambda}(CT^{-1})^{\lambda}=C\,T^{4\delta-\lambda(1+4\delta)}\le C\,T^{-2\delta},
\]
这里\(\Psi(s)=-\Gamma_j(s)^2\)，因为\(L(s,\chi)=0\)。由于\(s\)在矩形中，\(c^2\le CT^{-2\delta}<c^2\)，矛盾。\(\blacksquare\)

## 第 3 步：\(J\)平均而言很小

对\(n\ge1\)记\(n^\circ\)为它的奇部，\((\cdot/m)\)为 Jacobi 符号（[[legendre-jacobi-symbol]]）。对满足\(|\alpha_n|\le1\)的数列\(\alpha\)与整数\(v\ge1\)，令\(c_v(n)=\alpha_n(-v/n^\circ)\)，\(\theta_v=\theta_{c_v}\)。

**定理 5（均值）。** 设\(\delta>0\)。存在\(C\)，使对所有\(T>0\)、\(u\ge1/T\)以及所有满足\(|\alpha_n|\le1\)的\(\alpha\)，
\[
\sum_{1\le v\le T^2}|\theta_v(u)|^2\le C\,T^2u^{-2\delta}.
\]

*证明。* 对\(A>0\)，由\(e^x\ge(x/A)^A\)与\(|w(x)|\le3e^{-x}\)得\(x>0\)时\(|w(x)|\le C_Ax^{-A}\)，从而\(u|w(nu)w(mu)|\le C_A^2u^{1-2A}(nm)^{-A}\)。把\(|\theta_v(u)|^2\)展开成对\((n,m)\)绝对收敛的二重级数，并用\((-v/n^\circ)(-v/m^\circ)=(-v/(nm)^\circ)\)：
\[
\sum_{v\le T^2}|\theta_v(u)|^2\le\sum_{n,m\ge1}u\,|w(nu)w(mu)|\,\Bigl|\sum_{v\le T^2}\Bigl(\frac{-v}{(nm)^\circ}\Bigr)\Bigr| .
\]
*\((nm)^\circ\)为平方的对。* 内层和用\(T^2\)估计，取\(A=\tfrac12+\delta\)：这一项至多\(C_A^2\,T^2u^{-2\delta}(nm)^{-1/2-\delta}\)。对这些对，存在\(k\in\{1,2\}\)使\(knm\)是平方。若\(knm=r^2\)，令\(g=\gcd(kn,r)\)，\(kn=bg\)，\(r=c'g\)，\(\gcd(b,c')=1\)；则\(bm=c'^2g\)，所以\(b\mid g\)，记\(g=ab\)，于是\(kn=ab^2\)，\(m=ac'^2\)，\(knm=(abc')^2\)。因此对\(\sigma=\tfrac12+\delta\)有\(\sum_{knm=\square}(knm)^{-\sigma}\le\sum_{a,b,c'}(abc')^{-2\sigma}=\zeta(2\sigma)^3\)，这些对的贡献至多\(C_A^2(1+2^\sigma)\zeta(1+2\delta)^3\,T^2u^{-2\delta}\)。

*其余的对。* 这时\(m'=(nm)^\circ\)是奇数且不是平方，所以\(v\mapsto(v/m')\)是模\(m'\)的非主特征（[[quadratic-twist-families]]的引理 2），且\((-v/m')=(-1/m')(v/m')\)。[[polya-vinogradov|Pólya–Vinogradov 不等式]]与\(x\ge1\)时的\(1+\log x\le(1+2/\delta)x^{\delta/2}\)给出\(|\sum_{v\le T^2}(-v/m')|\le2\sqrt{m'}(1+\log m')\le2(1+2/\delta)(nm)^{1/2+\delta/2}\)。取\(A=\tfrac32+\delta\)：这一项至多\(2(1+2/\delta)C_A^2\,u^{-2}u^{-2\delta}(nm)^{-1-\delta/2}\)，而\(u^{-2}\le T^2\)。由于\(\sum_{n,m}(nm)^{-1-\delta/2}=\zeta(1+\delta/2)^2\)，这些对的贡献是\(O_\delta(T^2u^{-2\delta})\)。\(\blacksquare\)

**推论 6。** 设\(\delta>0\)。存在\(C'\)，使对所有\(T>0\)与所有满足\(|\alpha_n|\le1\)的\(\alpha\)，\(\sum_{1\le v\le T^2}J(c_v,T)\le C'\,T^{2+\delta}\)。

*证明。* \(v\)至多取\(T^2\)个值，所以由 Cauchy–Schwarz 不等式与定理 5，对\(u\ge1/T\)有\(\sum_v|\theta_v(u)|\le(T^2\cdot CT^2u^{-2\delta})^{1/2}=\sqrt C\,T^2u^{-\delta}\)。对\(du/u\)在\(u>1/T\)上积分，得\(\sum_v\int_{1/T}^\infty|\theta_v|\,du/u\le\sqrt C\,T^2\cdot T^\delta/\delta\)。系数\(c_v(n)\mu(n)=\alpha_n\mu(n)(-v/n^\circ)\)有同样的形式，只是\(\alpha\)换成\(\alpha\mu\)，所以\(J\)的后一半有同样的界；取\(C'=2\sqrt C/\delta\)。\(\blacksquare\)

## 第 4 步：互反律与计数

**引理 7。** 设\(d\equiv7\pmod8\)是素数。

1. 对每个\(n\ge1\)，\((n/d)=(-d/n^\circ)\)。
2. 若\(\psi\)是模\(M\)的本原特征且\(d\nmid M\)，则\(\psi\chi_d\)是模\(Md\)的本原特征，因而非主，并且它的奇偶性与\(\psi\)相反。

*证明。* 第 1 条。写\(n=2^km\)，\(m=n^\circ\)为奇数。由于\(d\equiv7\pmod8\)，\((2/d)=1\)，所以\((n/d)=(m/d)\)。若\(d\mid m\)，两边都为零。否则由 Jacobi 符号的二次互反律，并且\(d\equiv3\pmod4\)，得\((m/d)=(-1)^{(m-1)/2}(d/m)=(-1/m)(d/m)=(-d/m)\)（[[quadratic-reciprocity]]）。

第 2 条。设\(f\)是\(\psi\chi_d\)的导子，它整除\(Md\)；特征\(\chi_d\)的导子是\(d\)。两个特征之积的导子整除它们导子的最小公倍数。由于在与\(Md\)互素的整数上\(\psi=(\psi\chi_d)\cdot\chi_d^{-1}\)，有\(M\mid fd\)，又\(\gcd(M,d)=1\)，所以\(M\mid f\)。由于那里\(\chi_d=(\psi\chi_d)\cdot\psi^{-1}\)，有\(d\mid fM\)，所以\(d\mid f\)。因此\(f=Md\)。最后，因为\(d\equiv3\pmod4\)，\(\chi_d(-1)=(-1/d)=-1\)。\(\blacksquare\)

*定理 2 的证明。* 对模\(N\)的每个特征\(\xi\)，设模\(M\mid N\)的本原特征\(\psi\)诱导它，\(j\)是与\(\psi\)相反的奇偶性。设\(d\le X\)是坏素数，\(L(s,\xi\chi_d)\)在矩形中的点\(s\)处为零。素数\(d\equiv7\pmod8\)且不整除\(N\)，所以引理 7 可用于\(\psi\chi_d\)。

模\(Nd\)的特征\(\xi\chi_d\)由非主特征\(\psi\chi_d\)诱导；由[[endgame-reduction]]的引理 4，\(L(s,\xi\chi_d)=L(s,\psi\chi_d)\prod_{p\mid Nd}(1-\psi\chi_d(p)p^{-s})\)，又因为\(\operatorname{Re}s>0\)，Euler 因子不为零（那里的引理 3）。所以\(L(s,\psi\chi_d)=0\)。由引理 7，\(\psi\chi_d\)是导子为\(Md\)、奇偶性为\(j\)的本原特征，其系数是\(\psi(n)(n/d)=\psi(n)(-d/n^\circ)=c_d(n)\)，其中\(\alpha=\psi\)。令\(T=\sqrt{NX}\)；则\(Md\le NX=T^2\)。当\(X\)大到使\(T\ge T_0\)（命题 4，对这个\(\delta\)、\(H\)与两种奇偶性）时，命题 4 给出\(J(c_d,T)>T^{2\delta}\)。

所有\(J(c_v,T)\)都非负，且\(d\le X\le T^2\)，所以由推论 6，这样的素数的个数\(B_\xi\)满足
\[
B_\xi\,T^{2\delta}\le\sum_{1\le v\le T^2}J(c_v,T)\le C'\,T^{2+\delta},\qquad B_\xi\le C'\,T^{2-\delta}=C'(NX)^{1-\delta/2}.
\]
对\(\varphi(N)\)个特征\(\xi\)求和，就把坏素数\(d\le X\)的个数界为\(O(X^{1-\delta/2})\)。\(\blacksquare\)

## 例子

*互反律。* 对\(d=23\equiv7\pmod8\)，模\(23\)的平方是\(1,2,3,4,6,8,9,12,13,16,18\)。所以\((2/23)=1=(-23/1)\)，这里用到了\((2/d)=1\)；\((3/23)=1=(-23/3)=(1/3)\)；\((5/23)=-1=(-23/5)=(2/5)\)。对\(d=7\)：\((6/7)=-1=(-7/3)=(2/3)\)。

*奇偶性。* 当\(\xi\)平凡时，\(\psi\)是模\(1\)的特征，扭就是\(\chi_d\)本身，为奇特征，\(j=1\)。当\(\xi\)由奇特征\(\chi_{-4}\)诱导时，扭\(\chi_{-4}\chi_d\)是导子为\(4d\)的偶特征，\(j=0\)。每个\(\xi\)对所有\(d\)固定同一个奇偶性，所以第 2 步只需对\(j\)的两个值进行。

*大小。* 取\(\beta=0.6\)，\(\delta=1/90\)，定理 2 把\(X\)以下的坏素数界为\(O(X^{1-1/180})\)。它只在渐近意义下小于全部素数的个数\(X/\log X\)：\(X^{1-1/180}<X/\log X\)要到\(X\)超过约\(10^{560}\)才成立。证明并不需要这个比较。定理 1 的证明只用到\(\sum p^{-\sigma}\)在坏素数上对\(\sigma=1-\delta/4=1-1/360\)收敛，而节省的因子\(X^{\delta/2}\)给出这一点；于是\(\sum\log p/p\)在坏素数上收敛，而它在整个类上发散。

## 在本问题中的作用

素数\(d\)确定了整个构造所用的虚二次域\(K=\mathbb Q(\sqrt{-d})\)。定理 1 只用到一次：在单侧判据的证明中，取\(N=q_0\)，\(H=|\operatorname{Im}\rho|\)，其中\(\rho\)是要证明不为零的那个点。条件\(d\equiv7\pmod8\)正是引理 7 所需要的，通过\((2/d)=1\)与\(d\equiv3\pmod4\)；它还使\(2\)在\(K\)中分裂。

这类估计已有更强的形式，来自实特征和的均值；这里的形式是对一个固定模的特征之扭的较弱的密度界。

## 出处

- Lean，在 commit `72fead10` 处对照，文件 `Lib/Analytic/QuadraticTwist.lean`：`New.exists_entireL_quadTwist_ne_zero`（定理 1；它的结论对 `New.entireL (New.quadTwist ξ d)` 陈述，而 `Lib/General/NumberTheory/ImaginaryQuadraticField.lean` 中的 `New.entireL` 在这里就是\(L\)，因为这些扭都不是主特征，见 `Lib/Analytic/EntireLFunction.lean` 中的 `New.quadTwist_ne_one`），`New.zero_density_quadTwist` 与 `New.IsBadPrime`（定理 2），`New.exists_card_zero_quadTwist_le`（对一个本原\(\psi\)的计数，条件\(T^2\ge Md\)）；`New.thetaTailIntegral` 与 `New.mollifier`（\(J\)与\(\mathcal M\)的定义），`New.mollifier_differentiableOn_and_bounded`；`New.norm_mul_mollifier_sub_le`、`New.norm_gaussianMellin_mul_LFunction_le`、`New.norm_mollifier_le`（引理 3）；`New.three_lines_bound_of_LFunction_eq_zero`、`New.exists_pos_le_norm_gaussianMellin`、`New.eventually_rpow_lt_thetaTailIntegral`（命题 4，常数\(C=9+G^2\)）；`New.exists_abs_gaussianMonomial_le_rpow`、`New.exists_mul_abs_gaussianMonomial_mul_le`、`New.exists_summable_ge_of_isSquare`、`New.exists_summable_ge_of_isSquare_ordCompl`、`New.norm_sum_jacobiSym_ordCompl_le`、`New.exists_summable_mul_norm_sum_jacobiSym_le`、`New.sum_sq_thetaSeries_jacobiSym_le`（定理 5）；`New.sum_integral_norm_thetaSeries_div_le`、`New.sum_thetaTailIntegral_le`（推论 6）；`New.legendreSym_eq_jacobiSym_ordCompl`、`New.isPrimitive_quadTwist`（引理 7）。Euler 因子用 `Lib/Analytic/ZeroSymmetry.lean` 的 `New.prod_euler_factor_ne_zero` 消去。Mathlib 中：三线定理 `HadamardThreeLines.norm_le_interp_of_mem_verticalClosedStrip'`，发散性 `ArithmeticFunction.vonMangoldt.not_summable_residueClass_prime_div`，以及用于分部求和的 `LSeriesSummable_of_sum_norm_bigO`。上面每一步都与这些声明对照过；\(\sum_{knm=\square}(knm)^{-\sigma}\)的可和性在那里用同样的参数化\(kn=ab^2\)、\(m=ac^2\)证明。
- Liu，*The Rhythm of Primes*，定理 5.6（第 20 页）与附录 B，§B.6，引理 B.11，命题 B.12，引理 B.13，定理 B.14，推论 B.15 以及定理 5.6 的证明（第 462–463 页）；上文的证明依循此书。
- Jutila 1975；Heath-Brown 1995（实特征和的均值及由此得到的零点密度估计）。
