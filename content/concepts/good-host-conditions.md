## 定义

[[host-field-existence|宿主域]]只依赖于 \(\psi\)、\(e\) 与素数对 \((q,d)\)。在窗口中的一个尺度 \(x\) 上，记账还需要与尺度相配的其余数据：顶、厚集、用于水平的素数，以及几条解析条件。带着这些数据的宿主称为好宿主。

尺度由 \(x>1\)、\(0<\varepsilon<\tfrac1{52}\) 与 \(J\ge1\) 给出，并令
\[
b=e^{x^\varepsilon},\qquad a=xb,\qquad X'=\exp\bigl(x^{\varepsilon/3}\bigr),\qquad b'=\frac a{X'},\qquad \delta_1=x^{-\varepsilon/8}.
\]
秩 \(n,m,k,r,t\) 满足[[rank-scale-relation|尺度与秩的关系]]：\(x^{2+8\varepsilon}\le n\le2x^{2+8\varepsilon}\)，\(\sqrt{x\delta_1}\le m\le2\sqrt{x\delta_1}\)，\(x^{9/2+10\varepsilon}\le k\le2x^{9/2+10\varepsilon}\)，\(r=k+m-1\)，\(t\le x^{400}\)。宿主域 \(E\) 的 Galois 群是 \(\mathcal G=(\mathbb Z/2)^2\times H\)，\(|H|=n\)，\(A_0\le H\) 是指数为 \(o\) 的循环子群，\(n_0=n/o\)，\(Q_S\) 是 \(H\) 分量的导子，\(K_0=\mathbb Q(\sqrt{-d})\)。对整数 \(g\ge2\) 与 \(N\ge1\)，令 \(B_N(g)\) 由 \(g\) 与这样的素数 \(l\) 组成：对某个 \(1\le c\le N\)，\(l^{4v}>g^c\)，其中 \(l^v\Vert g^c-1\)。

定义（好宿主）。设 \(C_8\ge1\)，\(C_5,c_6,C_b,C_{T_2}>0\)（\(C_{T_2}\) 是 (G6) 中厚集大小的常数）。宿主连同下列数据称为尺度 \(x\) 上的**好宿主**（good host），如果：

(G1) 素数对。有 \(Y\) 使 \(x^{1/J}\le Y\le x\)，\(q\equiv3\pmod8\)，\(d\equiv7\pmod{16}\)，\(\tfrac12Y^{\varepsilon/5}<\log q\le Y^{\varepsilon/5}\)，\(\tfrac12Y^{\varepsilon/5}\log^2Y<\log d\le Y^{\varepsilon/5}\log^2Y\)，\((-d/q)=1\)，对素数 \(p\le Y^{\varepsilon/5}\) 有 \((-d/p)=1\)，并且 \(\log(Q_Sqd)\le2Y^{\varepsilon/5}\log^2Y\)。

(G2) 三个二次特征在 \(x\) 处的值。对诱导 \((\tfrac{-q}\cdot)\)、\((\tfrac{-d}\cdot)\) 与它们之积的本原特征 \(\chi\)，\(|\widehat G_\chi(x)|\le x^{1/2+\varepsilon}\)，\(|\tfrac{L'}L(1,\chi)|\le C_5\log x\)；并且 \(|\operatorname{Re}\tfrac{L'}L(1,(\tfrac\cdot d))|\le x^\varepsilon\)。

(G3) 方盒。\(E\) 的每个导子被 \(q\) 或 \(d\) 整除的实特征有无零点方盒（[[good-pair-of-primes]]）。

(G4) 细尺度。对 \(\operatorname{Gal}(E/\mathbb Q)\) 的每个特征所诱导的本原特征 \(\chi\) 与每个 \(y\ge X'/3\)，\(|\widehat G_\chi(y)|\le y\exp(-c_6x^{\varepsilon/8})\)（[[real-box-thin-scale]]）。

(G5) 顶。集合 \(T\subseteq H\)，\(\tfrac12\delta_1n\le|T|\le2\delta_1n\)，在误差 \(x^{-1+\varepsilon}\) 内有[[host-conditions|期望份额]]：\(T\) 落在 \(A_0\) 中的比例是 \(\tfrac4{3o+1}\)，落在其余每个陪集中的比例是 \(\tfrac3{3o+1}\)；并且满足条件 (Bad)：对某一类 \(p<X'\)、其 Frobenius 元在 \(H\) 中阶至少为 \(x^{\varepsilon/4}\) 的素数，沿 Frobenius 轨道不满足一个局部分布条件的 \(\tau\in T\) 的个数，按权 \(\log p/p\) 平均后至多是 \(4C_bx^{-2}\delta_1n\)。

(G6) 厚集。非负整数集 \(T_2\)，\(4L_ws<n_0\)（\(s\in T_2\)，\(L_w\) 是 \(\log x\) 量级的整数），不存在互异的 \(s_1,s_2,s_3\in T_2\) 与整数 \(i\ne j\)、\(0<|i|,|j|\le L_w\) 使 \(j(s_2-s_1)=i(s_3-s_1)\)，并且 \(|T_2|\ge\frac{n_0}{L_w}\exp\bigl(-C_{T_2}\sqrt{\log n_0\log L_w}\bigr)\)，\(|T_2|\ge x^{-\varepsilon}n\)。厚位处是 \(s\,a_0+u_0\)，\(a_0\) 是 \(A_0\) 的生成元。

(G7) 水平的素数。两个素数 \(g_0\ne g_1\)，\((kb)^8\le g_i\le2(kb)^8\)，\(g_i=\pi_i\bar\pi_i\)，\(\pi_i\in\mathcal O_{K_0}\)，\(\pi_i\equiv1\pmod{Q_Sqd}\)，并且 \(B_r(g_0)\cap B_r(g_1)=\varnothing\)；两个素数 \(p_e\ne p_e'\equiv1\pmod{\operatorname{lcm}(15,Q_Sqd)}\) 与一个素数 \(q_0\equiv1\pmod{Q_Sqd}\)，\(q_0\ne p_e,p_e'\)，三者都不超过 \((Q_Sqd)^{C_8}\)。水平的素数是这五个：\(g_0,g_1,p_e,p_e',q_0\)；它们两两不同（特别地 \(p_e,p_e'\ne g_i\)），与 \(Q_S\) 互素，并且在 \(K_0\) 中分裂。

(G8) 常数。\(J\le C_8\)，\(o\le C_8\)，\(Q_S\le C_8n\)；(F4) 中的分裂界至少是 \(\lfloor x^{\varepsilon/(5J)}\rfloor\)；\(K_0\) 中的辅助理想取单位理想。

## 陈述

命题（好宿主的存在）。对 \(0<\varepsilon<\tfrac1{52}\) 与 \(C_0\ge1\)，存在常数 \(C_{T_2}\)、\(C_8\ge C_0\)、\(c_6,C_b>0\) 与 \(x_0\)，使得：若 \(x\ge x_0\)，秩满足尺度关系且是容许的，\(J,o,M\le C_0\)，\(Q_S\le C_0n\)，\(Q_S\mid\operatorname{lcm}(2^{e+2},M)\)，\(x^{1/J}\le Y\le x\)，\((q,d)\) 是 \((M,\varepsilon,Y,x)\) 的[[good-pair-of-primes|好素数对]]，域满足 [[host-field-existence]] 中以 \(\lfloor Y^{\varepsilon/5}\rfloor\) 为界的 (F1)–(F4)，那么宿主可以扩充为 \(C_5=4\) 的好宿主，其顶在误差 \(x^{-1+\varepsilon}\) 内有期望份额。

证明用三个初等引理。

引理 1（没有短关系的集合）。对整数 \(n_0\ge1\) 与 \(L\ge2\)，存在非负整数集 \(T_2\)，\(4Ls<n_0\)（\(s\in T_2\)），不存在互异 \(s_1,s_2,s_3\in T_2\) 与 \(i\ne j\)、\(0<|i|,|j|\le L\) 使 \(j(s_2-s_1)=i(s_3-s_1)\)，并且 \(|T_2|\ge\frac{n_0}L\exp\bigl(-36\sqrt{\log n_0\log L}\bigr)\)。

引理 2（由 Linnik 定理得到三个素数）。若存在 \(A\ge1\)，使每个 \(M\ge2\) 都有素数 \(p\equiv1\pmod M\)、\(p\le M^A\)，则每个 \(M\ge2\) 都有三个互异素数 \(p_i\equiv1\pmod M\)，\(p_i\le M^{A(1+A)^2}\)。

引理 3（互不相交的例外集）。设 \(Y\ge2\)，\(N\ge1\)，\(\mathcal P\) 是 \([Y,2Y]\) 中素数的有限集，\(|\mathcal P|>(3N+1)\bigl(1+2N^2(Y^{3/4}+1)\bigr)\)。则对每个 \(g_1\in\mathcal P\)，有 \(g_0\in\mathcal P\) 使 \(B_N(g_0)\cap B_N(g_1)=\varnothing\)，且 \(g_0\ne g_1\)。

## 证明

引理 1（Behrend 构造，[[behrend-construction]]）。令 \(N=n_0/(4L)\)，\(\lambda=\log(8L)\)。若 \(n_0<L\) 或 \(\log N\le8\lambda\)，右边至多为 \(1\)，取 \(T_2=\{0\}\)。否则令 \(D=\lfloor\sqrt{2\log N/\lambda}\rfloor\ge4\)，\(B=\lfloor N^{1/D}\rfloor\)，\(g=\lfloor B/(2L)\rfloor\)，于是 \(B^D\le N\)，\(g\ge N^{1/D}/(8L)\)。对 \(0\le v_\nu<g\) 的数字向量 \(v\) 令 \(s(v)=\sum_{\nu<D}v_\nu B^\nu\)，它是单射，且 \(4Ls(v)<4LB^D\le n_0\)。\(\sum_\nu v_\nu^2\) 至多取 \(Dg^2\) 个值，所以某个球面 \(\sum_\nu v_\nu^2=\varrho\) 上至少有 \(g^{D-2}/D\) 个向量，取 \(T_2\) 为它们的像。若 \(j(s_2-s_1)=i(s_3-s_1)\)，则 \(c_\nu=j(v^{(2)}_\nu-v^{(1)}_\nu)-i(v^{(3)}_\nu-v^{(1)}_\nu)\) 满足 \(|c_\nu|\le2L(g-1)<B\) 与 \(\sum_\nu c_\nu B^\nu=0\)，对 \(\nu\) 归纳得一切 \(c_\nu=0\)；于是三个向量共线，而直线与球面至多交于两点。大小：\(g^{D-2}/D\ge N\exp(-\tfrac2D\log N-D\lambda-\log D)\)，由 \(D\) 的取法，指数至少是 \(-5\sqrt{\lambda\log N}\ge-10\sqrt{\log n_0\log L}\)，再用 \(\sqrt{\log n_0\log L}\ge\log2\) 吸收因子 \(\tfrac14\)。

引理 2。取 \(p_1\equiv1\pmod M\)，\(p_1\le M^A\)；再取 \(p_2\equiv1\pmod{Mp_1}\)，\(p_2\le(Mp_1)^A\le M^{A(1+A)}\)；再取 \(p_3\equiv1\pmod{Mp_1p_2}\)，\(p_3\le M^{A(1+A)^2}\)。\(p_2>Mp_1\)，\(p_3>Mp_1p_2\)，三者互异。

引理 3。固定 \(g\) 与 \(c\)。若四个互异素数 \(l_i\) 满足 \(l_i^{4v_i}>g^c\)，则 \(\prod l_i^{v_i}>g^c\) 而整除 \(g^c-1\)，矛盾；所以每个 \(c\) 至多贡献三个素数，\(|B_N(g)|\le3N+1\)。固定素数 \(l\) 与 \(c\)，令 \(w\) 为使 \(l^w>Y^{c/4}\) 的最小整数。若 \(g\in[Y,2Y]\) 使 \(l\in B_N(g)\) 经由 \(c\)，则 \(g^c\equiv1\pmod{l^w}\)；模 \(l^w\) 的单位群是循环群（\(l=2\) 时是一个至多 \(2\) 阶群与循环群之积），所以 \(y^c\equiv1\) 至多有 \(2c\) 个解，每个剩余类在 \([Y,2Y]\) 中至多有 \(Y/l^w+1<Y^{3/4}+1\) 个整数。对 \(c\le N\) 求和，再算上 \(g=l\)，\(l\) 至多属于 \(1+2N^2(Y^{3/4}+1)\) 个 \(B_N(g)\)。所以与 \(B_N(g_1)\) 相交的 \(B_N(g)\) 至多有 \((3N+1)(1+2N^2(Y^{3/4}+1))<|\mathcal P|\) 个；\(g_0\ne g_1\) 是因为 \(g_1\in B_N(g_1)\)。

命题。逐条构造。

(G1)–(G3) 是好素数对的性质（[辅助素数对](#/book/h-primes)）；\(\log(Q_Sqd)\) 的界由 \(Q_S\le C_0n\) 与 \(\log d\le Y^{\varepsilon/5}\log^2Y\) 得到，\(q\ne3\) 由 \(\log q>\tfrac12Y^{\varepsilon/5}\) 得到。

(G4) 由经典的零点区域与 (G3) 的方盒得到：\(\exp(-c_6x^{\varepsilon/8})\) 远大于零点区域在 \(y\ge\exp(x^{\varepsilon/3})/3\) 处给出的相对误差，方盒排除了导子被 \(q\) 或 \(d\) 整除的实特征的例外零点（[[real-box-thin-scale]]）。其余的实特征无害：宿主的特征是模 \(Q_Sqd\) 的，导子不被 \(q\)、\(d\) 整除的实本原特征的导子整除 \(Q_S\)，其 \(2\) 部分是 \(1\)、\(4\) 或 \(8\)，奇数部分无平方因子且整除 \(M\)，所以导子整除 \(8M\le8C_0\)。这样的特征只有有限多个，与 \(x\) 无关，它们的 \(L\) 函数在某个只依赖于 \(C_0\) 的区间 \([1-\delta_0,1]\) 上没有零点；可能的实零点 \(\beta\le1-\delta_0\) 贡献至多 \(y^{1-\delta_0}\)，而 \(y\ge X'/3\) 时 \(\delta_0\log y\ge\delta_0(x^{\varepsilon/3}-\log3)\) 远大于 \(c_6x^{\varepsilon/8}\)，所以这一贡献小于 \(\theta y\)。

(G6) 取引理 1，\(n_0=n/o\)，\(L=L_w\)。因为 \(o\le C_0\)、\(L_w\asymp\log x\)，\(\sqrt{\log n_0\log L_w}=O(\sqrt{\log x\log\log x})\)，对大的 \(x\) 有 \(|T_2|\ge x^{-\varepsilon}n\)。\(s\mapsto s\,a_0\) 在 \(T_2\) 上是单射，因为 \(T_2\) 的元素小于 \(a_0\) 的阶 \(n_0\)。

(G7) 令 \(Y_g=(kb)^8\)。由虚二次域射线类上的素理想定理（在导子的对数至多是 \(\sqrt{\log Y_g}\) 的常数倍时一致成立，可能的例外零点留在主项中），\([Y_g,2Y_g]\) 中形如 \(\pi\bar\pi\)、\(\pi\equiv1\pmod{Q_Sqd}\) 的素数至少有 \(Y_g^{9/10}\) 个；这里 \(\log(Q_Sqd)\le2x^{\varepsilon/5}\log^2x\)，而 \(\sqrt{\log Y_g}\ge2x^{\varepsilon/2}\)。\(r\) 是 \(x\) 的幂，而 \(Y_g^{9/10-3/4}\ge\exp(x^\varepsilon)\)，所以引理 3 以 \(N=r\) 适用，给出 \(g_0,g_1\)。引理 2 以模数 \(\operatorname{lcm}(15,Q_Sqd)\le(Q_Sqd)^2\) 与 Linnik 定理（[[linnik-theorem]]）给出三个素数，两个作 \(p_e,p_e'\)，一个作 \(q_0\)。它们模 \(Q_Sqd\) 余 \(1\)，在 \(\mathbb Q(\zeta_{Q_Sqd})\supseteq E\) 中完全分裂；模 \(d\) 余 \(1\)，由二次互反律在 \(K_0\) 中分裂。其余两条自动成立：\(\log\bigl((Q_Sqd)^{C_8}\bigr)\le2C_8x^{\varepsilon/5}\log^2x<8x^\varepsilon\le\log g_i\)，所以这三个素数都小于 \(g_0,g_1\)；五个素数都模 \(Q_Sqd\) 余 \(1\)，所以与 \(Q_S\) 互素。

(G5) 有期望份额的集合容易构造：每个陪集有 \(n_0\) 个元素，按比例取 \(\lfloor\lambda_\gamma\delta_1n\rfloor\) 个即可。困难在 (Bad)：它要求 \(T\) 沿每个长 Frobenius 轨道都像密度 \(\delta_1\) 的随机集那样分布。这一条的存在在形式化中证明，归结为 \(2^e\) 阶循环群子集的一个组合陈述；还没有书面证明 {{status:unverified}}。

(G8) \(Q_S\le C_0n\le C_8n\) 是假设；分裂界由 (F4)（界为 \(\lfloor Y^{\varepsilon/5}\rfloor\)）与 \(Y\ge x^{1/J}\) 得到；辅助理想取为单位理想，它的条件自动成立。

## 例子

例外集。对 \(N=3\)：\(B_3(101)=\{2,5,17,101,10303\}\)，\(B_3(103)=\{2,13,17,103,3571\}\)，\(B_3(107)=\{3,53,107,127\}\)。所以 \(101\) 与 \(103\) 不能同时作 \(g_0,g_1\)（共有 \(2\) 与 \(17\)），\(101\) 与 \(107\) 可以。以 \(g=101\) 为例：\(c=1\) 时 \(100=2^2\cdot5^2\)，\(2^8>101\)、\(5^8>101\)；\(c=2\) 时 \(101^2-1=2^3\cdot3\cdot5^2\cdot17\)，只有 \(5\) 与 \(17\) 满足 \(l^{4v}>101^2\)；\(c=3\) 时 \(101^3-1=2^2\cdot5^2\cdot10303\)，只有 \(10303\)。每个 \(c\) 至多三个素数，与引理 3 的证明一致。

三个素数。对 \(M=7\)：\(p_1=29\)，\(p_2=2437\equiv1\pmod{203}\)，\(p_3=989423\equiv1\pmod{7\cdot29\cdot2437}\)。

范数素数。在 \(\zeta\) 的宿主中 \(Q_Sqd=16\cdot3\cdot23=1104\)，\(K_0=\mathbb Q(\sqrt{-23})\)，\(\omega=\tfrac{1+\sqrt{-23}}2\)。形如 \(\pi\bar\pi\)、\(\pi\equiv1\pmod{1104}\) 的最小素数是 \(N(1105+1104\,\omega)=9753841\)。

## 在本问题中的作用

好宿主是宿主的供给在每个尺度上交付的对象（[[supply-theorem]]）。各条条件在后文中的用途：(G1)–(G3) 控制三个二次扭与有界特征（[[kept-and-bounded-characters]]）；(G4) 是核心不等式中细节点的估计所需的细尺度条件（[[core-inequality]]、[[weight-cost-conditions]]）；(G5) 的份额给出权重 \(\tfrac1{3o+1}\)，(Bad) 用于格的一侧；(G6) 的厚集给出平移平均中的厚位处，它的大小 \(|T_2|\ge x^{-\varepsilon}n\) 进入误差括号（[[three-error-shapes]]），没有短关系这一性质在格的一侧使用；(G7) 的素数用于格的水平。

命题的证明除 (Bad) 外都是初等的或经典的：引理 1–3 在这里完整证明，(G7) 用到 Linnik 定理与射线类素理想定理，(G1)–(G4) 来自辅助素数一章。(Bad) 是形式化中证明、书面上尚未重构的一条组合陈述。

## 出处

- paper-adriazola-route §9.1（尺度）、§9.3（宿主数据的清单，第 4 项给出 (Bad) 的完整条件）、§9.4 Proposition 9.3（引理 1）、Lemma 9.4（引理 2）、Lemma 9.7（引理 3），以及对 \(g_0,g_1\) 的计数与 Landau–Page 范围的说明。
- paper-jaswal-zenodo §3.8（厚集的构造与它在宿主中的位置）。
- paper-rubinstein-zeta §III.3（形式化使用 Mathlib 的 Behrend 构造），§I.9。
- Behrend 1946；Linnik 1944；Page 1935。
- alpoge-lean-archive：`Development/AbelianVarietyTheory/Definitions/GlobalTwisting/ThinScalesIffHostBound.lean`（`HostGood`、`BadOK`、`ThinOK`、`BoxW`、`BoxH`、`dlogH`）；`Development/AbelianVarietyTheory/Definitions/GlobalTwisting/PairRowIffQdRows.lean`（`HostVal`、`HostArith`、`PairRow`、`PairWin`、`HostConst`、`RankVal`）；`Formalism/SharpRestriction/InertJacobiLevels/AsmIface.lean`（`QDq`、`Boxq`）；`Formalism/LocalRingCardinality/DataHost.lean`（`Host`、`secondSet_card_lower_bound`）；`Development/AutomorphicArithmetic/ShortNorms/hostOfFieldOf.lean`（`UpperTheory.T3.hostOfFieldOf`）；`Development/AutomorphicArithmetic/ShortNorms/ShortNorm.lean`（`ShortNorm`、`SmallOne`）；`Formalism/FrobeniusOrbits/FrobeniusOrbitsProofs/ThickExists.lean`（`hostThickExists`）；`Development/AutomorphicArithmetic/ThickFrames/topsChoiceH.lean`（顶的选取）。
