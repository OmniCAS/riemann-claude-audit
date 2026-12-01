## 陈述

对每个大整数\(x\)，单侧界的证明固定一族对象，称为可容许数据：三个尺度、几个秩、一个 CM 域及其无穷位上的权、三个素数。本页给出它们的定义，并证明它们的大小（定理 4）。

### 参数与域

**定义 1（参数）。** 参数是\(18480=2^4\cdot3\cdot5\cdot7\cdot11\)的正倍数\(q_0\)与素数\(d\equiv q_0/2-1\pmod{q_0}\)；这个同余式即\(q_0\mid2(d+1)\)而\(q_0\nmid d+1\)。令\(K=\mathbb Q(\sqrt{-d})\)，\(\chi_d=(\,\cdot\,/d)\)。对整数\(s\ge1\)，令\(l_0=3^{\lfloor\log_3s\rfloor+4}\)，即大于\(27s\)的最小的\(3\)的幂，并令
\[
T=3\,l_0\,2^s,\qquad q_1=q_0T,\qquad q_2=(q_0d)^{s+6}.
\]
令\(E=K(\zeta)\)，其中\(\zeta\)是\(q_1\)次本原单位根；\(\Phi\)是\(E\)的无穷位的集合，\(f=\#\Phi\)。按命题 6 把\(\Phi\)与\((\mathbb Z/q_1)^\times\)等同；**\(a\)-位**是模\(q_0\)余\(1\)的位，其集合记为\(\Phi_a\)。对与\(q_1\)互素的整数\(\nu\)与\(\tau\in\Phi\)，\(\nu\tau\)表示\(\nu\)所在的类与\(\tau\)在这个群中的积。

记\(C_0\)为以下各数之和：\(q_0\)，\(2d+6\)，\(|\gamma-\operatorname{Re}\tfrac{L'}{L}(1,\chi_d)|\)（\(\gamma\)为 Euler 常数），\(q_0\)次分圆多项式\(F_{q_0}\)在其各个复根\(w\)处的\(|\log|F_{q_0}'(w)||\)之和，以及整真空的各共轭的一个界（[[integral-vacuum]]）。它只依赖\(q_0\)与\(d\)，且\(C_0\ge\max(64,q_0,d,\varphi(q_0))\)。

集合\(S\subseteq\Phi\)称为**对不超过\(P\)的素数稀疏**，如果不存在素数\(\ell\le P\)、整数\(0<i<j<l_0\)、符号\(\epsilon,\epsilon'\in\{\pm1\}\)以及\(\sigma,\tau,\rho\in S\)（不必互异），使得
\[
\tau/\sigma\equiv\epsilon\,\ell^{i},\qquad \rho/\sigma\equiv\epsilon'\,\ell^{j}\pmod{q_1^{(\ell)}},
\]
其中\(q_1^{(\ell)}\)是\(q_1\)的与\(\ell\)互素的部分。

### 可容许数据

**定义 2（可容许数据）。** 对参数\(q_0,d\)，**可容许数据**由以下对象组成。

- (D1) 尺度：整数\(x\le x_1\le b\)，满足
\[
10^{12}C_0\le\log\log b,\qquad(\log b)^{100}\le x,\qquad x^{10^6}\le x_1,\qquad x_1^{10^6}\le b,\qquad(\log x_1)^6\le\log b .
\]
- (D2) 秩：\(2\)的幂\(m=2^{e+1}\)（\(e\ge0\)），\(\sqrt x\le m\le2\sqrt x\)；\(3\)的幂\(r=3^{e'+1}\)（\(e'\ge0\)），\(x^5\le r\le3x^5\)；指数\(s=22(e+1)\)，即\(2^s=m^{22}\)，并要求\(s\le32\log x\)。
- (D3) 位与权：由这个\(s\)确定的域\(E\)；\(q_1x_1\mid b\)；一个由模\(q_0\)余\(-1\)的位组成的集合\(\Phi_b\subseteq\Phi\)，其元素称为**\(b\)-位**，满足\(T\le\#\Phi_b\cdot\log b\)，并且对不超过\(kt\)的素数稀疏（\(k,t\)见下）。位\(\tau\)的**权**为
\[
\kappa(\tau)=\begin{cases}b,&\tau\in\Phi_b,\\ a/x_1,&\text{其余},\end{cases}\qquad a=xb .
\]
- (D4) 素数：两个不同的素数\(p_0,p_1\equiv1\pmod{q_2^2}\)，位于\([b^{10},b^{11}]\)，以及\(\bar\pi_M\in\mathcal O_K\)，使\(\pi_M\bar\pi_M=M:=p_0p_1\)（\(\pi_M\)是\(\bar\pi_M\)的共轭）；素数\(N\equiv1\pmod{q_2^2}\)，称为**层**，以及\(\pi_N\in\mathcal O_E\)，使\(\pi_N\bar\pi_N=N\)，并且
\[
\log N_-\le\log N\le\log N_-+\sqrt{\log b},\qquad N_-=\bar\kappa^{\,m}\Bigl(\frac{M\,\mathrm{rd}_E}{2\pi}\Bigr)^{m-1}b^{-15/2},
\]
其中\(\bar\kappa\)是\(\kappa\)在全部\(f\)个位上的几何平均，\(\mathrm{rd}_E=|\operatorname{disc}E|^{1/[E:\mathbb Q]}\)是\(E\)的根判别式。

由数据再定义：源的秩\(k=r+1-m\)；\(t=5r\)；\(n_j=k+j(t+1)\)；**间隙**\(\Delta=2r^8\)；第\(j\)个提升的权\(\kappa_j=\kappa+(j+\tfrac12)\Delta\)；
\[
\Omega=\exp\Bigl(\gamma-\operatorname{Re}\frac{L'}{L}(1,\chi_d)\Bigr)\frac{2\pi}{\mathrm{rd}_E};
\]
以及**误差单位**\(fa\log^3b\)。

**定义 3（扭）。** **扭**是\(\mathrm U(1)(\mathbb A_E)\)的一个权为\(0\)的自守特征\(\xi\)，连同\(E\)的一个有限位集合\(Q=Q(\xi)\)与剩余域\(k_w\)的乘法特征\(\psi_w\)（\(w\in Q\)），使得：在有限部分为整的元\(u\)上\(\xi(u)=\prod_{w\in Q}\psi_w(u\bmod w)\)；\(Q\)中各位的范数与\(MN\)互素；\(Q\)与其共轭不相交；对每个\(w\in Q\)有\(\psi_w\ne1\)。若进一步对\(w\in Q\)与\(1\le n\le m\)都有\(\psi_w^{\,n}\ne1\)，则称\(\xi\)是**\(m\)重扭**；这时\(\xi,\xi^2,\dots,\xi^m\)都是扭。记\(\mathrm{Nm}\,Q(\xi)=\prod_{w\in Q}\mathrm Nw\)。平凡的扭记为\(1\)。

### 定理

**定理 4（各量的大小）。** 对可容许数据，下表第三列的界成立。

| 量 | 定义 | 大小 | 为什么这样取 |
|---|---|---|---|
| \(C_0\) | 只依赖\(q_0,d\)的常数之和 | \(10^{12}C_0\le\log\log b\) | 只依赖参数的常数都远小于\(\log\log b\)，比较大小时可以忽略 |
| \(x\) | 素数和的长度 | \((\log b)^{100}\le x\) | 单侧界在\(x\)处证明；\(\log b\le x^{1/100}\)使最后的因子\(\log^6b\)只损失\(x\)的一个小幂 |
| \(x_1\) | 第二个截断 | \(x^{10^6}\le x_1\)，\((\log x_1)^6\le\log b\) | \(\Phi_b\)以外的位上的素数和截断于\(x_1\)；对[[existence-of-data]]中的数据，\(\log x_1\approx x^{\eta/6}\)，\(\log b\approx x^{\eta}\)，其中\(\eta>0\)很小，素数定理使\(R(x_1)\)可以忽略（[[one-sided-bound]]） |
| \(b\) | \(b\)-位上的权，\(q_1x_1\mid b\) | \(x_1^{10^6}\le b\) | 权比其余各量都大，误差以\(fa\log^3b\)计 |
| \(a\) | \(xb\) | \(\log a=\log x+\log b\) | \(a\)-位上导数的阶；\(b\)-位上的截断\(a/\kappa=x\) |
| \(m\) | 提升的个数，\(2\)的正次幂 | \(\sqrt x\le m\le2\sqrt x\)，\(m\ge10^4\) | 余项每经一次提升进入上界一次，收益是\(1/m\)；上限：随\(m^2\)增长的代价必须装进由误差单位定下的份额，例如定理 C 中要求\(3fmb\log^2b\lesssim fa\log^4b/m\)，即\(3m^2\lesssim x\log^2b\)（见下文“为什么\(m\)约为\(\sqrt x\)”） |
| \(r\) | 目标的秩，\(3\)的正次幂 | \(x^5\le r\le3x^5\) | 上方受\((4m+1)\Delta/2\le x^{42}\)与稀疏集合的存在（\(2l_0(kt+1)<2^s\)）限制 |
| \(k\) | \(r+1-m\)，源的秩 | \(100m\le k\le r\le2k\) | |
| \(t\) | \(5r\) | | 相邻两个\(n_j\)相差\(t+1\) |
| \(n_j\) | \(k+j(t+1)\) | \(x^{5.5}\le n_m\le e^{12}x^{5.5}\) | 链中各空间的秩 |
| \(s\) | \(2^s=m^{22}\) | \(s\le32\log x\)，\(2^s\ge x^{11}\) | 确定\(E\)；\(2^s\)大于\(kt\approx5x^{10}\)，稀疏集合才存在 |
| \(l_0\) | \(3^{\lfloor\log_3s\rfloor+4}\) | \(27s<l_0\le81s\) | 稀疏性中指数的范围；\(4\)模\(3l_0\)的阶恰为\(l_0\) |
| \(T\) | \(3l_02^s\) | \(x^{11}\le T\le x^{11}(\log b)^{1/5}\) | \(a\)-位的个数 |
| \(q_1\) | \(q_0T\)，\(\zeta\)的阶 | \(q_1\le x^{12}\) | |
| \(f\) | \(E\)的无穷位数，\(=T\varphi(q_0)\) | \(x^{11}\le m^{22}\le f\le q_1\) | |
| \(q_2\) | \((q_0d)^{s+6}\) | \(q_2\le x^{33q_0d}\) | 选定位的剩余域上要有\(q_2^2\)阶的特征（[[chosen-places]]） |
| \(\Phi_a\) | 模\(q_0\)余\(1\)的位 | \(\#\Phi_a=T\) | 在这些位上求\(a\)阶导数；余项是它们上的素数和减去期望值 |
| \(\Phi_b\) | 模\(q_0\)余\(-1\)的稀疏集合 | \(\#\Phi_b\ge T/\log b\) | 截断\(x\)只作用于\(n\equiv1\pmod{q_0}\)；\(\#\Phi_a/\#\Phi_b\le\log b\)在最后的界中多花一个\(\log b\)；稀疏性用于可除性界的可达（[[bound-attained]]）与局部损失（[[local-loss]]） |
| \(\kappa\) | \(\Phi_b\)上为\(b\)，其余为\(a/x_1\) | \(a/x_1\le\kappa\le b\)；\(x^{999}\le a/x_1\le b/x^{999}\)；\(q_1\mid\kappa\) | \(q_1\mid\kappa\)保证权为\(-\kappa_0\)的特征存在（[[chosen-places]]） |
| \(\Delta\) | \(2r^8\) | \(x^{40}\le\Delta\le e^{27}x^{40}\)；\((4m+1)\Delta/2\le x^{42}\) | 相邻两个提升的权相差\(\Delta\)，它要压过各秩（\(k+t+1\le\Delta/2\)），而\(j\le2m\)的\(\kappa_j\)都要落在\(\kappa\)之上\(x^{42}\)以内 |
| \(\kappa_j\) | \(\kappa+(j+\tfrac12)\Delta\) | \(j\le2m\)时\(\kappa\le\kappa_j\le\kappa+x^{42}\)，\(\log\kappa_j\le\log\kappa+1/x\) | 第\(j\)个提升的特征的权 |
| \(\mathrm{rd}_E\) | 根判别式 | \(x^{10}\le\mathrm{rd}_E\le x^{12}\) | \(E\)介于\(\mathbb Q(\zeta_{2^{s+4}})\)与\(\mathbb Q(\zeta_{q_1d})\)之间 |
| \(\Omega\) | 见上 | \(x^{-13}\le\Omega\le1\) | CM 椭圆曲线的周期（Chowla–Selberg）；\(\log(M/\Omega)\)中的常数\(c_1\)在\(s_\infty(a)-s_{\mathrm{main}}\)中相消（[[archimedean-size]]） |
| \(p_0,p_1\)，\(M\) | 素数\(\equiv1\pmod{q_2^2}\)，\(M=p_0p_1=\pi_M\bar\pi_M\) | \(b^{10}\le p_i\le b^{11}\)；\(b^{20}\le M\le b^{22}\)；\(20\log b\le\log(M/\Omega)\le23\log b\) | 每阶导数计价\(\log(M/\Omega)\ge20\log b\)，超过每阶的可除性\(\log b\)，所以每个方向的代价为正（[[total-remainder]]） |
| \(N\) | 素数\(\equiv1\pmod{q_2^2}\)，\(N=\pi_N\bar\pi_N\) | \(m\log b\le\log N\le30m\log b\)；\(N\ge b^{101}\) | 层抵消\(m\)个提升的超额：\(m(s_\infty(a)-s_{\mathrm{main}})-a\log N\le32a\log b\)（[[archimedean-size]]） |
| 扭\(\xi\) | 定义 3 | 模的范数\(\mathrm{Nm}\,Q(\xi)\) | 链\(\Theta_\xi\)的第\(j\)个提升用\(\xi^j\)；\(\xi\)在\(\ell\nmid\mathrm{Nm}\,Q(\xi)\)处被允许（[[target-lattice]]） |
| 误差单位 | \(fa\log^3b\) | | 三个定理的误差都以它计（[[main-inequality]]） |
| \(h_E\) | \(E\)的类数 | \(\log h_E\le x^{30}\) | |

此外：\(m,k\)是偶数，\(r,t\)是奇数；\(f\)是偶数；\(q_1d\)整除\(p_0-1\)、\(p_1-1\)与\(N-1\)；\(b^2<p_i<N\)。

## 参数与域\(E\)

**引理 5。** (a) \(d\equiv7\pmod8\)，\(d>64\)。(b) 整除\(q_1\)的每个素数\(p\)都整除\((d+1)/4\)，且\(\chi_d(p)=1\)，即\(p\)在\(K\)中分裂；所以每个使\(\chi_d(p)\ne1\)的素数\(p\)都至少是\(13\)。(c) \(q_1\)与\(d\)互素，且\(q_1d\mid q_2\)。

*证明。* (a) \(d+1\)是\(q_0/2\)的奇数倍，而\(8\mid q_0/2\)，故\(8\mid d+1\)；又\(2(d+1)\ge q_0\ge18480\)。(b) \(T\)的素因子只有\(2\)与\(3\)，它们整除\(q_0\)，所以整除\(q_1\)的素数恰是整除\(q_0\)的素数，它们整除\(2(d+1)\)。这样的奇素数因而整除\(d+1\)，也整除\((d+1)/4\)；对\(p=2\)，\(d+1\)的\(2\)-进赋值是\(q_0\)的减一，至少为\(3\)，故\((d+1)/4\)是偶数。\(\chi_d(2)=1\)因为\(d\equiv7\pmod8\)。对奇素数\(p\mid d+1\)，由二次互反律与\(d\equiv3\pmod4\)，\((p/d)=(-1/p)(d/p)=(-d/p)=(1/p)=1\)（[[quadratic-reciprocity]]）。小于\(13\)的素数都整除\(18480\)，从而整除\(q_1\)，所以分裂。(c) 若\(d\mid q_1\)，则\(\chi_d(d)=1\)，但\(\chi_d(d)=0\)。\(T=3^{c}2^s\)，\(c=\lfloor\log_3s\rfloor+5\le s+5\)，故\(T\mid6^{s+5}\mid(q_0d)^{s+5}\)，于是\(q_1d=q_0dT\mid(q_0d)^{s+6}\)。\(\blacksquare\)

**命题 6（域\(E\)及其无穷位）。** (a) \(q_1\)次分圆多项式在\(K\)上不可约；于是\(\operatorname{Gal}(E/K)\cong(\mathbb Z/q_1)^\times\)，\(a\mapsto(\zeta\mapsto\zeta^a)\)。\(E\)可嵌入\(\mathbb Q(\zeta_{q_1d})\)，从而是\(\mathbb Q\)上的阿贝尔域，并且是 CM 域。(b) 取定\(K\)上的嵌入\(\iota_0\colon E\to\mathbb C\)。把\(g\)映到\(\iota_0\circ g\)所定的位的映射是双射\(\operatorname{Gal}(E/K)\to\Phi\)，由此\(\Phi\)成为与\((\mathbb Z/q_1)^\times\)同构的群，嵌入\(\Phi_v=\iota_0\circ g_v\)构成一个 CM 型。(c) \(f=T\varphi(q_0)\)，其中恰有\(T\)个位模\(q_0\)余\(1\)。(d) \(E\)中的单位根都是\(\zeta\)的幂。

*证明。* (a) \(q_1\)与\(d\)互素，故\(\mathbb Q(\zeta_d,\zeta_{q_1})\)在\(\mathbb Q\)上的次数为\(\varphi(d)\varphi(q_1)\)，所以\(q_1\)次分圆多项式在\(\mathbb Q(\zeta_d)\)上不可约；由 Gauss 和\(\sqrt{-d}=\sum_{a\bmod d}\chi_d(a)\zeta_d^a\)（\(d\equiv3\pmod4\)），后者含有\(K\)，于是在\(K\)上也不可约。\(\zeta_{q_1d}^{\,d}\)与\(\zeta_{q_1d}^{\,q_1}\)分别是\(q_1\)次与\(d\)次本原单位根，给出嵌入\(E\to\mathbb Q(\zeta_{q_1d})\)。阿贝尔域的包含虚二次域\(K\)的子域是 CM 域。(b) 两个在\(K\)上的嵌入若给出同一个位，则相等或互为复共轭；后者会使\(K\)的嵌入为实的，不可能。所以\(K\)上的嵌入与位一一对应，而\(\operatorname{Gal}(E/K)\)在嵌入上单可迁地作用。(c) 位数为\([E:K]=\varphi(q_1)\)；整除\(T\)的素数都整除\(q_0\)，故\(\varphi(q_1)=T\varphi(q_0)\)。约化\((\mathbb Z/q_1)^\times\to(\mathbb Z/q_0)^\times\)是满射，核的阶为\(T\)。(d) 经由 (a) 中的嵌入，单位根\(y\in E\)满足\(y^{q_1d}=1\)。若\(y^{q_1}\ne1\)，则\(y^{q_1}\)的阶为\(d\)，\(E\)将包含\(\mathbb Q(\zeta_d,\zeta_{q_1})\)，其次数\(\varphi(d)\varphi(q_1)>2\varphi(q_1)=[E:\mathbb Q]\)，因为\(d>64\)。\(\blacksquare\)

## 定理 4 的证明

记\(L=\log b\)。由 (D1)：\(\log L\ge10^{12}C_0\ge6\cdot10^{13}\)；\(\log x\ge100\log L\)；\(10^6\log x\le\log x_1\le L^{1/6}\)；\(10^6\log x_1\le L\)。特别地\(C_0\le\log L\le\tfrac1{100}\log x\)，\(\log x\le L^{1/6}\)。下面每个不等式取对数后都是\(\log x\)、\(\log x_1\)、\(L\)、\(\log L\)与\(C_0\)之间的线性不等式，由这几条推出；我们写出关键的一步。

*指数与尺度。* \(s\le32\log x\)是 (D2) 的要求。由\(3^{\lfloor\log_3s\rfloor}\le s<3^{\lfloor\log_3s\rfloor+1}\)得\(27s<l_0\le81s\)。尺度之间的不等式就是 (D1)。

*秩。* \(x\le m^2\le4x\)由 (D2) 立得，且\(m\ge\sqrt x\ge L^{50}\ge10^4\)。因为\(r\ge x^5\ge202\sqrt x\ge101m\)，有\(k=r+1-m\ge100m\)；由\(m\ge1\)得\(k\le r\)，由\(2m\le r+2\)得\(r\le2k\)。\(n_m=k+m(t+1)\)不小于\(m\cdot5r\ge x^{5.5}\)，不大于\(3x^5+2\sqrt x(15x^5+1)\le e^{12}x^{5.5}\)。\(m=2^{e+1}\)与\(k=(r+1)-m\)是偶数，\(r\)与\(t=5r\)是奇数。

*域。* 由命题 6 (c)，\(f=T\varphi(q_0)\)，\(\#\Phi_a=T\)，\(f\)是偶数（\(s\ge1\)）。\(T\ge2^s=m^{22}\ge x^{11}\)，\(f\ge T\)，\(f=\varphi(q_1)\le q_1\)。另一方面\(3l_0\le243s\le7776\log x\le\log x_1\)，\(2^s=m^{22}\le2^{22}x^{11}\)，所以
\[
T\le2^{22}x^{11}\log x_1\le2^{22}x^{11}L^{1/6}\le x^{11}L^{1/5},
\]
而\(q_1=q_0T\le C_0x^{11}L^{1/5}\le x^{12}\)。对\(q_2\)：\(s+6\le33\log x\)且\(q_0d\le e^{q_0d}\)，故\(q_2\le x^{33q_0d}\)。

*根判别式。* 根判别式在扩张中不减：对数域\(F\subseteq F'\)，\(\log\mathrm{rd}_{F'}=\log\mathrm{rd}_F+\frac1{[F':\mathbb Q]}\log N_{F'/\mathbb Q}(\mathfrak D_{F'/F})\ge\log\mathrm{rd}_F\)，因为相对差分是整理想（[[discriminant-different]]，(d)）。由于\(2^4\mid q_0\)且\(2^s\mid T\)，\(E\)含有\(2^{s+4}\)次本原单位根，从而含有域\(\mathbb Q(\zeta_{2^{s+4}})\)。对\(u\ge2\)，域\(\mathbb Q(\zeta_{2^u})\)的次数是\(2^{u-1}\)；模\(2^u\)的特征中，导子为\(4\)的有一个，导子为\(2^j\)的有\(2^{j-2}\)个（\(3\le j\le u\)），所以由导子–判别式公式（[[cyclotomic-fields]]，定理 2），它的判别式的绝对值是\(2^{(u-1)2^{u-1}}\)，根判别式是\(2^{u-1}\)。于是\(\mathrm{rd}_E\ge2^{s+3}\ge m^{22}\ge x^{11}\ge x^{10}\)。另一方面\(E\subseteq\mathbb Q(\zeta_{q_1d})\)（命题 6 (a)），由同一公式，\(\mathbb Q(\zeta_{q_1d})\)的判别式的绝对值是\(\varphi(q_1d)\)个导子之积，每个导子都整除\(q_1d\)；所以\(\mathrm{rd}_E\le\mathrm{rd}_{\mathbb Q(\zeta_{q_1d})}\le q_1d\)。最后\(d\le C_0\)，所以\(q_1d\le C_0^2x^{11}L^{1/5}\le x^{12}\)。令\(c=\gamma-\operatorname{Re}\tfrac{L'}{L}(1,\chi_d)\)，\(|c|\le C_0\)，则\(\Omega=e^c\,2\pi/\mathrm{rd}_E\le e^{C_0+2}x^{-10}\le1\)，\(\Omega\ge e^{-C_0}x^{-12}\ge x^{-13}\)。

*类数。* 令\(n=[E:\mathbb Q]=2f\)。\(E\)的每个理想类都含有一个整理想\(\mathfrak a\)，满足\(N\mathfrak a\le(4/\pi)^{r_2}(n!/n^n)\sqrt{|\operatorname{disc}E|}\le2^n|\operatorname{disc}E|\)（Minkowski 界，[[minkowski-convex-body]]的推论 3）。整数\(j=N\mathfrak a\)属于\(\mathfrak a\)，并且\(\mathfrak a\)由\(j\)与另一个元素生成，而这个元素只在模\(j\mathcal O_E\)下起作用（Dedekind 整环的理想由它的任一非零元与另一个元素生成：这是 Dedekind 整环的标准事实，作为经典结果引用，见出处）。模\(j\mathcal O_E\)的剩余类有\(j^n\)个，所以
\[
h_E\le\sum_{j\le2^n|\operatorname{disc}E|}j^n\le\bigl(2^n|\operatorname{disc}E|\bigr)^{n+1}.
\]
由\(|\operatorname{disc}E|=\mathrm{rd}_E^{\,2f}\)与\(f\le q_1\le x^{12}\)，\(\log h_E\le(2f+1)\,2f(\log2+12\log x)\le78f^2\log x\le x^{30}\)。

*间隙与权。* \(r^8\in[x^{40},3^8x^{40}]\)，故\(\Delta\in[x^{40},2\cdot3^8x^{40}]\subseteq[x^{40},e^{27}x^{40}]\)；\((4m+1)\Delta/2=(4m+1)r^8\le(8\sqrt x+1)3^8x^{40}\le x^{42}\)；\(k+t+1\le6r+1\le r^8=\Delta/2\)。权只取\(b\)与\(a/x_1\)两个值。由\(x\le x_1\)得\(a/x_1\le a/x=b\)。\(\log(a/x_1)=\log x+L-\log x_1\)：由\(10^6\log x_1\le L\)，它至少是\((1-10^{-6})L\ge999\log x\)；由\(1000\log x\le\log x_1\)，它至多是\(L-999\log x\)。由\(q_1x_1\mid b\)，\(b\)与\(a/x_1=x\cdot(b/x_1)\)都是\(q_1\)的倍数。对\(j\le2m\)，\(\kappa_j-\kappa=(2j+1)\Delta/2\le(4m+1)\Delta/2\le x^{42}\)；又\(\kappa\ge a/x_1\ge x^{43}\)，所以\(\kappa_j\le\kappa(1+x^{-1})\)，\(\log\kappa_j\le\log\kappa+1/x\)。

*素数与层。* \(b^{20}\le M\le b^{22}\)由 (D4) 立得，\(p_i\ge b^{10}>b^2\)。由于\(\Omega\le1\)，\(M/\Omega\ge M\ge b^{20}\)；由于\(\Omega\ge x^{-13}\)，\(M/\Omega\le b^{22}x^{13}\le b^{23}\)。由引理 5 (c)，\(q_1d\mid q_2\)，所以\(q_1d\)整除\(p_i-1\)与\(N-1\)。对层，
\[
\log N_-=m\log\bar\kappa+(m-1)\log\frac{M\,\mathrm{rd}_E}{2\pi}-\frac{15}2L .
\]
所有权都在\([1,b]\)中，故\(0\le\log\bar\kappa\le L\)；由\(b^{20}\le M\le b^{22}\)、\(1\le\mathrm{rd}_E\le x^{12}\)与\(2\pi\le b\)，\(19L\le\log(M\mathrm{rd}_E/2\pi)\le23L\)。于是\(\log N_-\ge19(m-1)L-\tfrac{15}2L\ge mL\)（\(m\ge2\)），\(\log N_-\le mL+23(m-1)L\le24mL\)。由 (D4)，\(\log N\)在\(\log N_-\)与\(\log N_-+\sqrt L\)之间，而\(\sqrt L\le6mL\)，所以\(mL\le\log N\le30mL\)，\(N\ge b^m\ge b^{101}>p_i\)。\(\blacksquare\)

数据只在极大的\(x\)处存在。最小的参数是\(q_0=18480\)、\(d=9239\)：\(9239\)是素数，\(9240=q_0/2\)。这时\(C_0\ge q_0+2d+6=36964\)，所以\(\log\log b\ge3.6\cdot10^{16}\)，\(x\ge(\log b)^{100}\ge\exp(3.6\cdot10^{18})\)。整个论证是渐近的：它只用 (D1) 中的那五个不等式。

## 为什么\(m\)约为\(\sqrt x\)

指数\(\tfrac12\)来自\(m\)的下界：由[[one-sided-bound]]，除去可忽略的项，\(R_{q_0}(x)\le\varphi(q_0)\log^6b/m\)。可容许数据把\(m\)固定在\([\sqrt x,2\sqrt x]\)中，证明的各处用\(m^2\le4x\)把与\(m\)有关的代价界住，归入\(fa\log^kb\)形式的误差。这样的地方有下面几处。第 1、2 处把一个随\(m\)线性增长的每次提升的代价与一个随\(m\)线性减小的每次提升的份额相比较；第 3 处把层\(N\)处随\(m^2\)增长的损失（因为\(\log N\ge m\log b\)）与一个不依赖于\(m\)的份额相比较。乘开以后，每个条件都是说\(m^2\)不超过\(x\)乘以\(\log b\)与\(\log x_1\)的某个幂。记\(\beta=fa\log^3b/(mk)\)。

1. 一次提升的代价（定理 C，[[cost-of-one-lift]]）。按目标空间的每一维计，第\(j\)个辅助提升\(W_j\to V_j\)的行列式之比\(Z_j(1)/Z_j(\xi^j)\)允许的高度是\(k(\beta\log b-h_{\mathrm{dir}})\)；由于\(k\beta\log b=fa\log^4b/m\)，这是把链的总份额\(fa\log^4b\)平分给\(m\)个提升。比较算子在每个共轭处把范数的平方放大至多\(\exp(3fmb\log^2b)^2\)倍；这个界中的\(m\)来自构成它的粘合映射的分母，主层\(M\)在其中的指数至多是\(3fm\bigl(b+a/x_1+(m+1)\Delta\bigr)+ft^2\Delta\)。证明要求
\[
3fmb\log^2b+r\beta+10mx_1+6k\beta\le k\beta\log b .
\]
乘以\(m/(fb)\)并用\(r\le2k\)，主要的两项给出\(3m^2\log^2b\le x\log^3b\,(\log b-8)\)，大致是\(3m^2\le x\log^2b\)。
2. 分母（定理 C，[[fit-twists-exist]]）。正则的扭族要求每个素数\(\ell\)处投影的分母（按每一维、源的每单位秩计）之和不超过\(\beta\)。其中局部损失之和至多\(4\cdot10^6e^{180}f(m/k)\,b\log b\)；因子\(m/k\)与主要直和项在每个位处至多有\(rm/k\)个小跳跃相应（[[local-loss]]）。于是要求\(4\cdot10^6e^{180}f(m/k)\,b\log b\)加上可忽略的项不超过\(\beta\)，即大致\(4\cdot10^6e^{180}m^2\le x\log^2b\)。
3. 层\(N\)处的损失（定理 A，[[valuation-at-level]]，[[local-divisibility]]）。在\(N\)处，把整的源形式限制到一个余长至多是\(N^{mfb\dim\mathcal S}\)的子模上，在这个子模上复合提升在\(N\)处的赋值至少是\(-2mfb\)；允许的损失是\(\mathrm{err}_N=2mfb\)。所有素数的损失之和\(\sum_p\mathrm{err}_p\log p\)至多是\(fa\log^3b\)，证明中分给\(N\)的份额是\(4fa\log^2b\log x_1\)：
\[
2mfb\log N\le4fa\log^2b\,\log x_1 .
\]
因为层要抵消\(m\)个提升的超额，\(\log N\ge m\log b\)，左边至少是\(2m^2fb\log b\)，所以这要求\(m^2\le2x\log b\log x_1\)。
4. 主对的高度（定理 C，[[twisted-value-heights]]）中的条件\(fmb/k+3x^{34}\le\beta\)同样给出\(m^2\lesssim x\log^3b\)。但那里的\(fmb/k\)只是一个约为\(12fb\log b/k\)的量的宽松上界，并不构成限制。
5. 间隙的条件\((4m+1)\Delta/2\le x^{42}\)与\(\Delta\ge2x^{40}\)只给出\(m\lesssim x^2/4\)。

当\(m\le2\sqrt x\)时，前三处都有很大的余地，因为\(\log b\)与\(\log x_1\)极大；它们都不是等式。反过来，设\(m=x^{1/2+\theta}\)，\(\theta>0\)固定，并且\(\log b\approx x^{\eta}\)；由 (D1)，\(\log x_1\le(\log b)^{1/6}\approx x^{\eta/6}\)，对[[existence-of-data]]中的数据两边只差常数倍。则当\(\eta<\theta\)时第 1、2 处不再成立；当\(\eta<12\theta/7\)时第 3 处不再成立，因为它要求\(x^{1+2\theta}\lesssim x^{1+7\eta/6}\)。所以更大的\(m\)迫使\(\log b\)随之增大：由第 1、2 处，至少与\(m/\sqrt x\)成正比；由第 3 处，像\((m/\sqrt x)^{12/7}\)那样增长。这时最后的界\(\varphi(q_0)\log^6b/m\)至少约为\(x^{-1/2-\theta+6\eta}\ge x^{-1/2+65\theta/7}\)：因子\(\log^6b\)收回的比因子\(1/m\)带来的更多。单侧界要对每个\(\varepsilon>0\)以指数\(-\tfrac12+\varepsilon\)证明，所以\(m\)不能取成\(x\)的更高次幂。把\(m\)放大\(\log b\)的某个幂倍是可以的，但只改变对数因子。

一个启发式的读法（这不是证明中的某条陈述）：若不用\(m^2\le4x\)界住这些代价，而把它们保留下来，主不等式将成为\(m\,\mathrm{rem}\lesssim fa\log^5b+fm^2b\log^2b\)，从而\(R_{q_0}(x)\lesssim\varphi(q_0)\bigl(\log^6b/m+m\log^3b/x\bigr)\)；右边在\(m\approx\sqrt x\)（相差\(\log b\)的幂）处最小，约为\(x^{-1/2}\)乘以\(\log b\)的幂。指数\(\tfrac12\)就是\(m\)个提升的二次代价\(fm^2b\)与份额\(fa=fxb\)相等之处。

## 出处

- Lean，commit `72fead10`。参数与域：`New.Parameters`，`New.l₀`，`New.towerDeg`，`New.Parameters.q₁`，`New.Parameters.q₂`，`New.Parameters.constantBound`，`New.Data.le_constantBound`，`New.Parameters.IsSparse`；引理 5：`New.Parameters.instPrimeSevenModEight`，`New.Parameters.sixty_four_lt_d`，`New.Parameters.dvd_d_add_one_div_four_of_dvd_q₁`，`New.Parameters.chiK_eq_one_of_dvd`，`New.Parameters.thirteen_le_of_chiK_ne_one`，`New.Parameters.coprime_q₁_d`，`New.Parameters.q₁_mul_d_dvd_q₂`；命题 6：`New.Parameters.irreducible_cyclotomic`，`New.Parameters.toCycloField`，`New.Parameters.galOfPlace`，`New.Parameters.placeMulEquiv`，`New.Parameters.numInfPlaces_E`，`New.Parameters.card_placeClass_eq_one_eq_towerDeg`，`New.Parameters.exists_zeta_pow_eq`，`New.Data.card_aPlaces`，`New.Data.f_eq_card_aPlaces_mul`（以上在 `New/Reduction/Data/FieldsAndPlaces.lean` 与 `New/Reduction/PrimeSums.lean`）。定义 2：`New.Data`，`New.Parameters.logLevelMin`；定义 3：`New.Data.TameChar`，`New.Data.Twist`，`New.Data.MFoldTwist`（`New/Reduction/Data/AdmissibleData.lean`，`New/Reduction/Data/LevelAndTwists.lean`）。定理 4：`New.Data.scale_inequalities`，`New.Data.x_pow_le_x₁`，`New.Data.x₁_pow_le_b`，`New.Data.logX₁_pow_le_logB`，`New.Data.logB_pow_le_x`，`New.Data.m_sq_mem_Icc`，`New.Data.ten_thousand_le_m`，`New.Data.hundred_mul_m_le_k`，`New.Data.k_le_r`，`New.Data.r_le_two_mul_k`，`New.Data.m_pow_eq_two_pow_towerExp`，`New.Data.f_mem_Icc`，`New.Data.f_even`，`New.Data.q₁_le`，`New.Data.q₂_le`，`New.Data.log_classNumber_le`，`New.Data.rootDisc_mem_Icc`，`New.Data.hasLogBound_deltaE`，`New.Data.bigOmega_le_one`，`New.Data.log_M_div_bigOmega_mem_Icc`，`New.Data.abs_log_M_mul_rootDisc_le`，`New.Data.M_mem_Icc`，`New.Data.levelPrime_mem_Ioo`，`New.Data.levelPrime_modEq_one`，`New.Data.N_modEq_one`，`New.Data.a_div_x₁_mem_Icc`，`New.Data.weight_mem_Icc`，`New.Data.weight_add_x_pow_le_two_mul_b`，`New.Data.q₁_dvd_weight`，`New.Data.shiftedWeight_mem_Icc`，`New.Data.log_liftWeight_le`，`New.Data.k_add_t_add_one_le_halfGap`，`New.Data.logLevelTarget_mem_Icc`，`New.Data.log_N_mem_Icc`，以及 `New.Data.HasLogBound` 的各实例（\(T\)、\(f\)、\(n_m\)、\(\Delta\)、\(\Omega\)）（`New/Reduction/Data/Sizes.lean`，`New/Reduction/Data/Magnitudes.lean`，`New/Reduction/Data/LevelAndTwists.lean`，`New/Derivatives/Field/ChosenPlaces.lean`）。上述陈述与常数已与这些声明对照。代码对\(\mathrm{rd}_E\)的界的证明不同：它经由差分的生成元\(\delta_E\)，在每个无穷位处\(x^{10}\le|\delta_E|_v\le x^{12}\)（`New.Data.hasLogBound_deltaE`，`New.Parameters.abs_log_deltaE_sub_log_rootDiscr_le`），并在\(N_-\)的估计中用\(\mathrm{rd}_E\le q_1d\le b\)，这由\(q_1d\)属于差分得到（`New.rootDiscr_mem_Icc`）；上文的证明则把\(E\)与两个分圆域比较。类数的界是 `New.classNumber_le`（`Lib/General/NumberTheory/SUnitsAndClassNumber.lean`），由 Mathlib 中的 Minkowski 界与 `IsDedekindDomain.exists_sup_span_eq`（两个生成元的那一步）得到。“理想由任一非零元再加一个元生成”是 Dedekind 整环的标准事实，见 D. A. Marcus，*Number Fields*，第 3 章习题；Mathlib 中即上述声明。小参数记作\(\eta\)，与[[one-sided-bound]]一致；代码称之为 `ε`。
- 字母与 Lean 名（代码把\(\chi_d\)记为 `chiK`）：

  | 字母 | Lean |
  |---|---|
  | \(q_0,d,C_0\) | `P.q₀`，`P.d`，`P.constantBound` |
  | \(x,x_1,b\) | `D.natX`，`D.natX₁`，`D.natB`；对数 `D.logX`，`D.logX₁`，`D.logB` |
  | \(a,m,r,k,t,n_j\) | `D.a`，`D.m`，`D.r`，`D.k`，`D.t`，`D.n j` |
  | \(s,l_0,T\) | `D.towerExp`，`New.l₀ s`，`New.towerDeg s` |
  | \(q_1,q_2,f\) | `D.q₁`，`P.q₂ s`，`D.f` |
  | \(\Phi,\Phi_a,\Phi_b\) | `D.Φ`，`D.aPlaces`，`D.bPlaces` |
  | \(\kappa\)，\(a/x_1\) | `D.weight`，`D.offWeight` |
  | \(\Delta,\Delta/2,\kappa_j\) | `D.gap`，`D.halfGap`，`D.liftWeight j` |
  | \(\mathrm{rd}_E,\Omega\) | `D.rootDisc`，`P.bigOmega s` |
  | \(p_0,p_1,M,\bar\pi_M\) | `D.levelPrime 0`，`D.levelPrime 1`，`D.M`，`D.piMBar` |
  | \(N,\log N_-,\pi_N\) | `D.N`，`D.logLevelTarget`，`D.piN` |
  | 扭，\(m\)重扭 | `D.Twist`，`D.MFoldTwist` |
  | 误差单位 | `D.errorUnit` |

- 为什么\(m\)约为\(\sqrt x\)：第 1 处是 `New.Data.heightLe_liftDeterminant_ratio` 证明中的不等式 `h_bound`，比较算子的界是 `New.Data.IsComparisonOperator.norm_map_det_liftCompression_le`，分母指数见 `New.Rows.M_pow_denominatorExponent_sq_mul_le_exp`（`New/OneLift/LiftVolumeHeight.lean`，`New/OneLift/ComparisonOperator/GluingMaps.lean`），每次提升的份额见 `New.Data.exists_hasSmallRatios_heightLe_liftDeterminant_div`；第 2 处是 `New.Selmer.sum_clearingBound_add_padicValNat_le` 与 `New.Selmer.defectBound`（`New/Congruences/FitTwistsExist.lean`，`New/Congruences/LocalLoss/Basic.lean`）；第 3 处是 `New.Data.sum_allowedLoss_mul_log_le` 中\(p=N\)的情形，`New.Data.allowedLoss`，`New.Data.exists_colengthDvd_upIntegralForms_pow`（`New/UpperBound/Size/Estimates.lean`，`New/UpperBound/Divisibility/ColengthAtLevel.lean`）；第 4 处是 `New.Data.heightLe_inv_ratio` 中的 `h_budget`，宽松的上界来自 `New.Data.exists_rpow_neg_localPrimeSumTotal_le_norm_coeff` 中的 `h_exponent`；第 5 处是 `New.Data.shiftedWeight_mem_Icc`。层的作用：`New.Data.mul_jetSize_sub_mainPrimeSum_sub_le`。这些不等式是我们在 commit `72fead10` 的代码中找到的；启发式的读法是我们的解释。
- Liu，*The Rhythm of Primes*，§8：定义 8.1（第 28 页），引理 8.2 与命题 8.3（第 29 页），定义 8.4（第 30 页），定义 8.7 与注 8.8（第 31 页），命题 8.9（第 32 页），注 8.10（第 33 页）；本页的定义与证明依循此书。§2.7 对\(m\)的上限给出的理由是间隙\(\Delta\)与\(x^{42}\)，相应的条件只给出\(m\lesssim x^2\)（上文第 5 处）。
- Rubinstein，*An outline of the shortened proof*，第 10 步与关于\(\sqrt x\)的一节：列出比较算子、分母与层\(N\)处的损失三项关于\(m\)为二次的代价；上文第 1–3 处是它们在代码中的位置。
