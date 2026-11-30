## 陈述

记号同[[sizes-of-data]]：参数\(q_0,d\)，\(K=\mathbb Q(\sqrt{-d})\)，\(\chi_d=(\,\cdot\,/d)\)，\(h_K\)为\(K\)的类数，\(C_0\)为只依赖参数的常数；对\(s\ge1\)，\(l_0=3^{\lfloor\log_3s\rfloor+4}\)，\(T=3l_02^s\)，\(q_1=q_0T\)，\(q_2=(q_0d)^{s+6}\)，\(E=K(\zeta_{q_1})\)，其无穷位的集合\(\Phi\)与\((\mathbb Z/q_1)^\times\)等同。

**定理（数据的存在）。** 设\(0<\eta<1/100\)。对每个充分大的整数\(x\)，存在可容许数据（[[sizes-of-data]]，定义 2），其中素数和的长度为\(x\)，并且
\[
x_1=\bigl\lfloor\exp(x^{\eta/6})\bigr\rfloor,
\]
\(b\)是\(q_1x_1\)的大于\(\exp(x^\eta)\)的最小倍数，\(m\)是满足\(m\ge\sqrt x\)的最小的\(2\)的幂，\(r\)是满足\(r\ge x^5\)的最小的\(3\)的幂。这些数据满足
\[
x^{\eta/6}-1\le\log x_1,\qquad x^\eta\le\log b\le x^\eta+1 .
\]

**推论。** 设\(0<\eta<1/100\)。对每个充分大的整数\(x\)，存在长度为\(x\)的可容许数据，满足
\[
m\ge\sqrt x,\qquad\log b\le2x^{\eta},\qquad\log x_1\ge x^{\eta/12}.
\]

推论正是[[one-sided-bound]]所用的形式。证明分三部分：用 Behrend 型的集合构造稀疏的\(b\)-位（引理 1，命题 2）；用对数窗口中的素数得到\(p_0,p_1,N\)（定理 3，引理 4，引理 5）；最后选取尺度并逐条验证定义 2。

## 稀疏的\(b\)-位

**引理 1（Behrend 型集合）。** 设整数\(n,H,B\ge1\)，\(o\)是满足\((BH)^n\le o\)的整数。则存在\([0,o)\)中至少\(H^n/(nH^2)\)个整数构成的集合\(S\)，使得：若\(e_1,e_2,e_3\in S\)，整数\(\alpha,\alpha'>0\)，\(\alpha+\alpha'\le B\)，且
\[
(\alpha+\alpha')\,e_2\equiv\alpha e_1+\alpha'e_3\pmod o,
\]
则\(e_1=e_2=e_3\)。

*证明。* \(\{0,\dots,H-1\}^n\)中向量的长度平方取\([0,n(H-1)^2]\)中的整数值，至多\(nH^2\)个，所以某个球面\(\sum_lv_l^2=\lambda\)上至少有\(H^n/(nH^2)\)个这样的向量。令\(S\)为以这些向量为\(BH\)进制数字的整数\(e=\sum_lv_l(BH)^l\)的集合；它们小于\((BH)^n\le o\)。在题设的同余式中，两边\((\alpha+\alpha')e_2\)与\(\alpha e_1+\alpha'e_3\)的数字向量分别是\((\alpha+\alpha')v\)与\(\alpha u+\alpha'w\)，各分量都小于\(BH\)，所以两边都在\([0,o)\)中，同余就是相等，而\(BH\)进制的表示唯一，故\((\alpha+\alpha')v=\alpha u+\alpha'w\)。设三者的长度平方都是\(\lambda\)，则
\[
\alpha\alpha'|u-w|^2=(\alpha+\alpha')\bigl(\alpha|u|^2+\alpha'|w|^2\bigr)-|\alpha u+\alpha'w|^2=(\alpha+\alpha')^2\lambda-(\alpha+\alpha')^2\lambda=0,
\]
所以\(u=w\)，从而\(v=u\)。\(\blacksquare\)

取\(B=2\)、\(\alpha=\alpha'=1\)，这就是[[behrend-construction]]中不含三项等差数列的集合；这里同时避开所有权和不超过\(B\)的加权平均。

**命题 2（稀疏集合）。** 设\(n\ge1\)，实数\(W\ge1\)满足\(W\le2^s\le W^n\)、\((2l_0)^n\le W\)与\(3l_0n2^n\le W^3\)，并设\(2l_0(P+1)<2^s\)。则存在一个由模\(q_0\)余\(-1\)的位组成、对不超过\(P\)的素数稀疏的集合\(S\subseteq\Phi\)，满足\(T\le\#S\cdot W^6\)。

证明用到两个初等事实。(i) 若\(v\ge2\)，\(w\)为奇数，则\(1+2^vw\)模\(2^{s+v}\)的阶恰为\(2^s\)；同样\(4=1+3\)模\(3^c\)的阶恰为\(3^{c-1}\)。这是因为\((1+2^vw)^2=1+2^{v+1}(w+2^{v-1}w^2)\)，括号内仍为奇数，归纳得\((1+2^vw)^{2^j}=1+2^{v+j}w_j\)，\(w_j\)为奇数，而模\(2^{s+v}\)的单位群是\(2\)-群；对\(1+3\)，\((1+3w)^3=1+9(w+3w^2+3w^3)\)，括号内与\(w\)模\(3\)同余，而\(4\)在由\(\equiv1\pmod3\)的类组成的子群中，那是一个\(3\)-群。(ii) 若\(\ell\)为奇素数，\(o\ge1\)，\(\ell^o\equiv1\pmod{2^{s+1}}\)，则\(2^s\le(\ell+1)o\)。若\(o\)为奇数，则\((\ell^o-1)/(\ell-1)\)是\(o\)个奇数之和，为奇数，所以\(2^{s+1}\mid\ell-1\)，\(2^{s+1}\le\ell-1\)；若\(o=2^wo'\)，\(w\ge1\)，\(o'\)为奇数，则\(\ell^o-1\)的\(2\)-进赋值是\(v_2(\ell-1)+v_2(\ell+1)+w-1\)，而\(v_2(\ell\pm1)\)中有一个等于\(1\)，另一个至多是\(\log_2(\ell+1)\)，所以\(2^{s+1}\le(\ell+1)2^w\le(\ell+1)o\)。

*证明。* 取\(k\)使\(H=2^k\)满足\(H^n\le2^s/W<(2H)^n\)。则\(H^n\le W^{n-1}\)，故\(H\le W\)，且\((2l_0H)^n\le W\cdot2^s/W=2^s\)。写\(q_0=2^vu\)，\(u\)为奇数，\(v\ge4\)。整数\(g=1+3l_0q_0=1+2^v(3l_0u)\)模\(2^{s+v}\)的阶恰为\(2^s\)（事实 (i)），而\(2^{s+v}\mid q_1\)。对引理 1 取\(B=2l_0\)、\(o=2^s\)，得集合\(S_0\subseteq[0,2^s)\)，令\(S\)为位\(-g^e\)（\(e\in S_0\)）的集合。它们模\(2^{s+v}\)两两不同；由于\(g\equiv1\pmod{3l_0q_0}\)，它们模\(3l_0q_0\)都余\(-1\)，从而模\(q_0\)也是如此。计数：
\[
\#S\ge\frac{H^n}{nH^2}>\frac{2^s}{W\,2^n\,nH^2}\ge\frac{T}{3l_0\,n\,2^n\,W^3}\ge\frac{T}{W^6}.
\]

稀疏性。设\(\sigma=-g^{e_1}\)，\(\tau=-g^{e_2}\)，\(\rho=-g^{e_3}\)，素数\(\ell\le P\)与\(0<i<j<l_0\)违反了稀疏性。若\(\ell=2\)：\(3l_0=3^c\)（\(c=\lfloor\log_3s\rfloor+5\)）整除\(q_1^{(2)}\)，而\(S\)中的位模\(3^c\)都余\(-1\)，所以\(\tau/\sigma\equiv1\)；把\(\tau/\sigma\equiv\pm2^i\)平方，得\(4^i\equiv1\pmod{3^c}\)，与\(4\)的阶为\(3^{c-1}=l_0>i\)矛盾。若\(\ell\)为奇数：\(2^{s+v}\mid q_1^{(\ell)}\)，把两个同余式平方，得模\(2^{s+v}\)
\[
(g^{e_2-e_1})^{2j}\equiv\ell^{2ij}\equiv(g^{e_3-e_1})^{2i},
\]
所以模\(g\)的阶\(2^s\)有\(2je_2\equiv2(j-i)e_1+2ie_3\)。取\(\alpha=2(j-i)>0\)，\(\alpha'=2i>0\)，\(\alpha+\alpha'=2j\le2l_0\)，由引理 1，\(e_1=e_2=e_3\)。于是\(\tau=\sigma\)，\(\ell^{2i}\equiv1\pmod{2^{s+1}}\)，由事实 (ii)，\(2^s\le(\ell+1)\,2i\le(P+1)\,2l_0\)，与假设矛盾。\(\blacksquare\)

## 对数窗口中的素数

**定理 3（对数窗口中的素数）。** 设\(M_0\)是\(4\)的正倍数，\(A\ge1\)。对所有充分大的\(W\)：对每个满足\(M_0^k\le W^A\)的整数\(k>1\)以及每个\(U\in[W,W^A]\)，存在素数\(p\equiv1\pmod{M_0^k}\)，使\(\log p\in[U,U+W]\)。

*证明。* 令\(q=M_0^k\)，\(Y=e^U\)，\(X=e^{U+W}\)。则\(q\le W^A\le U^A\le(\log Y)^A\le(\log X)^A\)。由 Siegel–Walfisz 定理（[[siegel-walfisz]]），存在只依赖\(A\)的\(C\)与\(c>0\)，使
\[
\psi(z;q,1)=\frac z{\varphi(q)}+O\bigl(z\,e^{-c\sqrt{\log z}}\bigr)\qquad(z=X,Y),
\]
其中\(O\)中的常数至多为\(C\)。因为\(X\ge eY\)，相减得
\[
\psi(X;q,1)-\psi(Y;q,1)\ge\frac{X}{2\varphi(q)}-2CX e^{-c\sqrt U}\ge X\Bigl(\frac1{2U^A}-2Ce^{-c\sqrt U}\Bigr),
\]
当\(U\ge W\)充分大时它大于\(X^{1/2}\log^2X\)，而\((Y,X]\)中的素数的高次幂对\(\psi\)的贡献至多是\(X^{1/2}\log^2X\)。所以\((Y,X]\)中有素数\(p\equiv1\pmod q\)。\(\blacksquare\)

Siegel–Walfisz 定理中的常数不可有效计算，所以“充分大”不能写成具体的数；这对存在性没有影响。

**引理 4（素数\(p_0,p_1\)）。** 设\(W>0\)，\(L\)满足\((2h_K+2)W\le L\)，并设对每个\(U\in[10L,11L]\)，窗口\([U,U+W]\)都含有某个素数\(p\equiv1\pmod{q_2^2}\)的对数。则存在两个不同的这样的素数\(p_0,p_1\in[e^{10L},e^{11L}]\)以及\(\bar\pi_M\in\mathcal O_K\)，使\(\pi_M\bar\pi_M=p_0p_1\)。

*证明。* 从\(h_K+1\)个互不相交的窗口\([10L+2iW,\,10L+2iW+W]\)（\(0\le i\le h_K\)，它们都在\([10L,11L]\)中）各取一个素数\(p_i\)。由于\(d\mid q_2\)，\(p_i\equiv1\pmod d\)，所以\(\chi_d(p_i)=1\)，\(p_i\)在\(K\)中分裂：\(p_i\mathcal O_K=I_i\bar I_i\)（[[quadratic-fields]]）。\(h_K+1\)个理想类\([I_i]\)中有两个相同，\([I_i]=[I_j]\)，\(i\ne j\)；因为\([\bar I_j]=[I_j]^{-1}\)，理想\(I_i\bar I_j\)是主理想，它的生成元的范数是\(p_ip_j\)。\(\blacksquare\)

**引理 5（层\(N\)）。** 设\(b=e^L\)，\(L\ge7\)，\(W^2\le L\)；设\(m\ge2\)，各位的权\(\kappa(\tau)\in[1,b]\)，\(M\in[b^{20},b^{22}]\)，\(q_1d\le b\)；并设对每个\(U\in[mL,24mL]\)，窗口\([U,U+W]\)都含有某个素数\(\equiv1\pmod{q_2^2}\)的对数。则存在这样的素数\(N\)，满足\(\log N_-\le\log N\le\log N_-+\sqrt L\)（\(N_-\)如[[sizes-of-data]]定义 2），以及\(\pi_N\in\mathcal O_E\)，使\(\pi_N\bar\pi_N=N\)。

*证明。* \(E\subseteq\mathbb Q(\zeta_{q_1d})\)，根判别式在扩张中不减，而\(\mathbb Q(\zeta_{q_1d})\)的根判别式至多是\(q_1d\)；所以\(1\le\mathrm{rd}_E\le q_1d\le b\)，\(19L\le\log(M\mathrm{rd}_E/2\pi)\le23L\)，与[[sizes-of-data]]中定理 4 的证明一样得到\(\log N_-\in[mL,24mL]\)。在\(U=\log N_-\)处的窗口给出素数\(N\)，\(\log N\in[\log N_-,\log N_-+W]\)，而\(W\le\sqrt L\)。由于\(4\mid q_0\mid q_2^2\)，\(N\equiv1\pmod4\)，由 Fermat 定理\(N=u^2+v^2\)；\(E\)含\(i=\zeta^{q_1/4}\)，取\(\pi_N=u+vi\)。\(\blacksquare\)

## 定理的证明

令\(y=\log x\)，\(W=x^{\eta/6}\)，于是\(\log W=\eta y/6\)。取整数\(n\ge1\)使\(99q_0d<n\eta/6\)；于是\(99q_0d\,y\le n\log W\)。当\(x\)充分大时，下列各条成立，因为每一条都说\(y\)的某个固定的幂（或一个常数）小于\(W=e^{\eta y/6}\)，第一条则用到\(\eta<1/100\)：
\[
100(6\log W+1)\le y,\quad10^{12}C_0\le\log W,\quad2\cdot10^6y\le W,\quad2h_K+2\le W,
\]
\[
n+1\le W,\quad(5184\,y)^n\le W,\quad7776\,y\,n\,2^n\le W .
\]
此外由定理 3（取\(M_0=q_0d\)，它是\(4\)的倍数，\(A=n+7\)），当\(x\)充分大时，对每个满足\((q_0d)^k\le W^{n+7}\)的\(k>1\)与每个\(U\in[W,W^{n+7}]\)，窗口\([U,U+W]\)含有某个素数\(\equiv1\pmod{(q_0d)^k}\)的对数。

*秩。* 令\(m=2^{e+1}\)与\(r\)分别是满足\(m\ge\sqrt x\)与\(r\ge x^5\)的最小的\(2\)的幂与\(3\)的幂；则\(m\le2\sqrt x\)，\(r\le3x^5\)，\(e\ge0\)。由\(2^e<\sqrt x\)，\(s=22(e+1)\le22\bigl(y/(2\log2)+1\bigr)\le32y\)。于是\(2(s+6)\log(q_0d)\le(64y+12)q_0d\le99q_0dy\le n\log W\)，即\(q_2^2\le W^n\)；而\(2^s\mid q_1\mid q_1d\mid q_2^2\)。又\(\log W\le y/2\)，所以
\[
W\le\sqrt x\le m\le2^s\le W^n .
\]

*位。* \(l_0\le81s\le2592y\)，所以\((2l_0)^n\le(5184y)^n\le W\)，\(3l_0n2^n\le7776yn2^n\le W\le W^3\)。又\(kt+1\le5r^2+1\le46x^{10}\)，\(2l_0(kt+1)\le5184\cdot46\,y\,x^{10}<10^6y\,x^{10}\le x^{11}\le2^s\)。命题 2（取\(P=kt\)）给出\(b\)-位的集合\(\Phi_b\)：模\(q_0\)余\(-1\)，对不超过\(kt\)的素数稀疏，\(T\le\#\Phi_b\cdot W^6\)。

*尺度。* 令\(x_1=\lfloor e^W\rfloor\)，则\(\log x_1\in[W-1,W]\)。由\(q_1\le W^n\)与\(n+1\le W\)，\(q_1x_1\le W^ne^W\le e^{(n+1)W}\le e^{W^6}\)，所以\(q_1x_1\)的大于\(e^{W^6}=\exp(x^\eta)\)的最小倍数\(b\)满足\(b\le2e^{W^6}\)，从而\(\log b\in[W^6,W^6+1]\)，\(\log\log b\in[6\log W,6\log W+1]\)。于是\(T\le\#\Phi_bW^6\le\#\Phi_b\log b\)。验证 (D1)：\(10^{12}C_0\le\log W\le\log\log b\)；\(100\log\log b\le100(6\log W+1)\le y\)；\(\log x_1\ge W-1\ge10^6y\)；\(10^6\log x_1\le10^6W\le W^6\le\log b\)；\(6\log\log x_1\le6\log W\le\log\log b\)。\(q_1x_1\mid b\)由\(b\)的选取成立。

*素数。* 令\(L=\log b\)，则\(L\ge W^6\ge W^2\ge7\)。对\(U\in[L,24mL]\)，有\(U\ge W\)且\(U\le24m(W^6+1)\le W^n\cdot W^7\)；模\(q_2^2=(q_0d)^{2(s+6)}\le W^n\le W^{n+7}\)，指数\(2(s+6)>1\)。所以这样的窗口都含有某个素数\(\equiv1\pmod{q_2^2}\)的对数。由于\((2h_K+2)W\le W^2\le L\)，引理 4 给出\(p_0,p_1\in[b^{10},b^{11}]\)与\(\bar\pi_M\)。权\(\kappa\)取\(b\)或\(xb/x_1\)，都在\([1,b]\)中；\(M=p_0p_1\in[b^{20},b^{22}]\)；\(q_1d\le W^n\le b\)；所以引理 5 给出\(N\)与\(\pi_N\)。

于是 (D1)–(D4) 全部成立，并且\(\log x_1\ge W-1=x^{\eta/6}-1\)，\(\log b\in[x^\eta,x^\eta+1]\)。\(\blacksquare\)

*推论的证明。* 取定理中的数据。\(\log b\le x^\eta+1\le2x^\eta\)；\(m\ge\sqrt x\)；当\(u=x^{\eta/12}\ge2\)时，\(\log x_1\ge u^2-1\ge u\)。\(\blacksquare\)

## 出处

- Lean，commit `72fead10`，`New/Reduction/Data/Existence.lean` 与 `Lib/Analytic/Primes.lean`：引理 1 是 `New.exists_three_term_free` 与 `New.eq_of_add_mul_eq_of_sum_sq_eq`；命题 2 是 `New.Parameters.exists_isSparse`，其证明用 `New.Parameters.exists_orderOf_placeClass_eq`、`New.Parameters.exists_large_isSparse`、`New.Parameters.placeClass_sq_eq`、`New.modEq_orderOf_of_div_pow_eq`、`New.two_pow_le_of_pow_eq_one`，数据中的形式是 `New.Parameters.exists_isSparse_of_ranks`；定理 3 是 `New.exists_prime_modEq_one_log_mem`；引理 4 是 `New.Parameters.exists_prime_pair_norm` 与 `New.exists_ne_isPrincipal_mul`；引理 5 是 `New.Parameters.logLevelMin_mem_Icc`、`New.Parameters.exists_prime_log_mem_Icc_mul_star_eq` 与 `New.Parameters.exists_mul_star_eq_prime`；定理是 `New.eventually_exists_data`，经由 `New.Parameters.exists_eventually_isLargeScale`（尺度\(W\)的那些条件，`New.Parameters.IsLargeScale`）、`New.Parameters.IsLargeScale.exists_isAdmissibleData`（`New.Parameters.IsAdmissibleData`）、`New.Parameters.IsAdmissibleData.exists_hasFields` 与 `New.eventually_exists_data_of_isAdmissibleData`；推论是 `New.eventually_exists_data_scales`（`New/Reduction/OneSidedBound.lean`）。陈述与常数已与这些声明对照。
- 小参数记作\(\eta\)，与[[one-sided-bound]]一致；代码称之为 `ε`。
- 与代码的两处不同。定理 3 在代码中不经 Siegel–Walfisz 定理，而是直接用 Newman 的围道方法证明：模\(M_0^k\)的二次特征都来自固定的模\(M_0^2\)，所以无零点区域在\(s=1\)附近给出一个一致的圆盘。引理 5 中\(\mathrm{rd}_E\le q_1d\)在代码中由\(q_1d\)属于\(E\)的差分推出（`New.rootDiscr_mem_Icc`）。
- Liu，*The Rhythm of Primes*，§8：引理 8.5、命题 8.6（第 30 页），定理 8.11、引理 8.12、引理 8.13、定理 8.14（第 33 页）；本页的证明依循此书。
- Behrend 型构造对多个方程同时成立的形式：Shapira，*Behrend-type constructions for sets of linear equations*，Acta Arith. 2006；比较 Alon–Shapira 2006，引理 4.1。原始构造：Behrend 1946。
- Siegel–Walfisz 定理：Montgomery–Vaughan 2007，推论 11.19；Davenport 2000。二次域中素数的分解与类数的有限性：见[[quadratic-fields]]所列的教材。
