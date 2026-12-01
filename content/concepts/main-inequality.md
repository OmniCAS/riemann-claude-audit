## 陈述

素数余项的单侧界（[[one-sided-criterion]]，定理 2）由大整数\(x\)所附带的一些量之间的一个不等式推出。本页陈述本书其余部分所证明的三个定理，并由它们导出这个不等式。

### 数据

固定\(18480\)的倍数\(q_0\)以及素数\(d\equiv q_0/2-1\pmod{q_0}\)；令\(K=\mathbb Q(\sqrt{-d})\)，\(\Lambda_K(n)=\Lambda(n)(1-\chi_d(n))\)。对大整数\(x\)，构造给出*可容许数据*（[[sizes-of-data]]）。这里需要的是以下几项。

- 整数\(x<x_1<b\)，满足\(x^{10^6}\le x_1\)，\(x_1^{10^6}\le b\)以及\((\log b)^{100}\le x\)；求导的阶\(a=xb\)；提升的个数\(m\)，满足\(\sqrt x\le m\le2\sqrt x\)；秩\(k\ge x^5/2\)。
- CM 域\(E=K(\zeta)\)，其中\(\zeta\)是\(q_1=q_0T\)次单位根。\(T\)只含素因子 2 与 3，所以整除\(q_1\)的素数都整除\(q_0\)，从而在\(K\)中分裂。它的\(f=T\varphi(q_0)\)个无穷位以\(\Phi=(\mathbb Z/q_1)^\times\)为指标。*\(a\)-位*\(\Phi_a\)是\(\equiv1\pmod{q_0}\)的那\(T\)个位；*\(b\)-位*\(\Phi_b\)是\(\equiv-1\pmod{q_0}\)的位中的一个稀疏集合，满足\(\#\Phi_a\le\#\Phi_b\log b\)。
- 权\(\kappa\colon\Phi\to\mathbb Z\)：对\(\tau\in\Phi_b\)取\(\kappa(\tau)=b=a/x\)，其余取\(\kappa(\tau)=a/x_1\)。记\(\log\bar\kappa\)为\(\log\kappa\)在\(\Phi\)上的平均值。
- 正数\(M\)与\(\Omega\)，满足\(20\log b\le\log(M/\Omega)\le23\log b\)。

### 比较的量

对实数\(y\)与\(\tau\in\Phi\)，**素数和**为
\[
s_{\mathrm{fin}}(y,\tau)=\sum_{1\le\nu\le a}\Lambda_K(\nu)\Bigl(\frac y\nu-\kappa(-\nu\tau)\Bigr)_+ ,
\]
而记在\(j\)阶导数上的**大小**为\(s_\infty(j)=\log j!+j\log(M/\Omega)\)。素数和是一种整除性：它是 theta 函数在位\(\tau\)处的\(y\)阶导数所能被整除的指数，对素数以权\(\log p\)求和（[[derivative-count]]）。大小则在阿基米德位处界定同一个导数。令
\[
h_{\mathrm{dir}}=\sum_{\tau\in\Phi}\bigl(s_\infty(\kappa(\tau))-s_{\mathrm{fin}}(\kappa(\tau),\tau)\bigr),\qquad h=mk\,h_{\mathrm{dir}},
\]
\[
s_{\mathrm{main}}=a\bigl(\log(a/\bar\kappa)+c_1\bigr),\qquad \mathrm{rem}=\sum_{\tau\in\Phi_a}\bigl(s_{\mathrm{fin}}(a,\tau)-s_{\mathrm{main}}\bigr).
\]
这里\(c_1\)是素数余项\(R_1\)中的常数。**主量**\(h\)是整除性未能偿还的那部分导数的代价；它满足\(h\ge x^4fa\)。**余项**\(\mathrm{rem}\)是各\(a\)-位处素数和之和减去其期望值；由[[one-sided-bound]]，除去截断\(x_1\)处的项之外，它等于\(a\,\#\Phi_b\,R_{q_0}(x)\)。

### 指标与协体积

*素位*是一对\(\iota=(\ell,j)\)，由素数\(\ell\)与域同构\(j\colon\mathbb C\to\overline{\mathbb Q}_\ell\)组成。**目标空间**\(\mathcal T\)是不定酉群\(\mathrm U(Y_0)\)上的好形式构成的有限维空间，维数为\(D\ge1\)；它没有明显的整结构，整性经由下面的提升在定酉群\(\mathrm U(Y_m)\)上读出。对每个\(m\)重*扭*\(\xi\)（\(\mathrm U(1)(\mathbb A_E)\)的权为\(0\)的特征，其驯顺部分\(\psi_w\)在一个有限位集\(Q(\xi)\)的每个位\(w\)处满足\(\psi_w^{\,j}\ne1\)，\(1\le j\le m\)；[[sizes-of-data]]，定义 3；平凡的扭记为\(1\)），它带有一个映入内积空间的线性映射\(\Theta_\xi\)，即\(m\)个 theta 提升构成的链，其中第\(j\)个提升用\(\xi^j\)扭转；对每个素位\(\iota\mid\ell\)，它带有一个由*整*形式构成的模，即在所有满足\(\ell\nmid\mathrm{Nm}\,Q(\xi)\)的\(\Theta_\xi\)下，像在\(\iota\)处都是整的那些形式（[[target-lattice]]，[[twist-for-each-prime]]）。\(\mathcal T\)中的有限族\(y=(y_i)\)

- **指标至多为\(\delta\)**，是指存在\(\delta_\ell\ge0\)，使得\(\sum_\ell\delta_\ell\log\ell\le\delta\)，且对每个\(\iota\mid\ell\)有一个元素在\(\iota\)处为整、满足\(|\det u|_\iota\ge\ell^{-\delta_\ell}\)的矩阵\(u\)，使每个\(\sum_ku_{ik}y_k\)在\(\iota\)处为整；
- **协体积至多为\(c\)**，是指对\(\mathbb C\)的每个自同构\(\sigma\)都有\(\bigl|\det\bigl(\langle\sigma\Theta_1y_i,\sigma\Theta_1y_k\rangle\bigr)_{i,k}\bigr|\le e^{c}\)，其中\(\sigma\)作用在使内积具有有理矩阵的坐标上。

指标度量这个族离整有多远，协体积则是其提升的 Gram 行列式在每个共轭处的对数。由 Hadamard 不等式，若对所有\(i\)与\(\sigma\)有\(\|\Theta_1y_i\|_\sigma^2\le e^{B}\)，则\(y\)的协体积至多为\(nB\)，其中\(n\)是向量的个数。

### 三个定理

**源空间**\(\mathcal S\)是定酉群上代数模形式构成的空间，其中的整形式为\(\mathcal S^{\mathrm{int}}\)；\(\bar G\)是作用在目标一侧形式上的有限群；对\(g\in\bar G\)，\(\mathfrak p_g\colon\mathcal S\to\mathcal T\)是一个正规化 Poincaré 映射经\(g\)平移所得（[[source-forms]]，[[target-forms]]）。

**定理 A（短形式）。** (a) \(\mathcal S\)由满足下式的形式\(\varphi\in\mathcal S^{\mathrm{int}}\)张成：
\[
\|\Theta_1\mathfrak p_g\varphi\|_\sigma^2\le\exp\bigl(h-m\,\mathrm{rem}+fa\log^4b\bigr)\qquad\text{对所有 }g\in\bar G\text{ 以及所有 }\sigma .
\]
(b) 对每个有限集\(\Sigma\subset\bar G\)，由每个都落在某个\(\mathfrak p_g(\mathcal S^{\mathrm{int}})\)（\(g\in\Sigma\)）中的形式构成的每个有限族，其指标至多为\(\#\Sigma\cdot\dim\mathcal S\cdot2fa\log^3b\)。

**定理 B（足够多的形式）。** 存在\(\Sigma\subset\bar G\)，使得
\[
\#\Sigma\cdot\dim\mathcal S\le5D\log(1+2b^2)\qquad\text{且}\qquad\dim\sum_{g\in\Sigma}\mathfrak p_g(\mathcal S)\ge\Bigl(1-\frac4{b^2}\Bigr)D .
\]

**定理 C（整形式是长的）。** 设\(y_1,\dots,y_n\in\mathcal T\)线性无关，且\(n\ge(1-4/b^2)D\)。若该族的指标至多为\(\delta\)、协体积至多为\(c\)，则
\[
c+2\delta\ge D\bigl(h-3fa\log^4b\bigr).
\]

定理 A 是一个上界，主量在其中带着减去的余项出现；定理 C 是一个下界，主量在其中单独出现。

**定理（主不等式）。** \(m\,\mathrm{rem}\le fa\log^5b\)。

## 证明

记\(E_0=fa\log^4b\)，\(B=h-m\,\mathrm{rem}+E_0\)。取定理 B 中的\(\Sigma\)。由定理 A (a)，对所有\(g\)、\(\sigma\)满足\(\|\Theta_1\mathfrak p_g\varphi\|_\sigma^2\le e^{B}\)的形式\(\varphi\in\mathcal S^{\mathrm{int}}\)张成\(\mathcal S\)；所以它们在\(\mathfrak p_g\)（\(g\in\Sigma\)）下的像张成\(\sum_{g\in\Sigma}\mathfrak p_g(\mathcal S)\)。在这些像中选取该张成空间的一组基\(y_1,\dots,y_n\)。则
\[
\Bigl(1-\frac4{b^2}\Bigr)D\le n\le D .
\]

*协体积。* 每个\(y_i\)满足\(\|\Theta_1y_i\|_\sigma^2\le e^{B}\)，所以由 Hadamard 不等式，该族的协体积至多为\(nB\)。

*指标。* 由定理 A (b) 以及\(\#\Sigma\)的界，该族的指标至多为\(\#\Sigma\dim\mathcal S\cdot2fa\log^3b\le D\,I_0\)，其中\(I_0=10\log(1+2b^2)\,fa\log^3b\)。

*比较。* 定理 C 适用，给出
\[
D\,(h-3E_0)\le n\,(h-m\,\mathrm{rem}+E_0)+2D\,I_0 .
\]
由于\(h+E_0\ge0\)且\(n\le D\)，有\(n(h+E_0)\le D(h+E_0)\)。两式相减，主量\(h\)消失：
\[
n\,m\,\mathrm{rem}\le D\,(4E_0+2I_0).
\]
最后，因为\(4/b^2\le\tfrac12\)，有\(D\le2n\)。除以\(n\)，
\[
m\,\mathrm{rem}\le2(4E_0+2I_0)=8fa\log^4b+40\log(1+2b^2)\,fa\log^3b\le fa\log^5b ,
\]
最后一步是因为\(\log b\)很大。\(\blacksquare\)

## 什么相消，代价是什么

主量至少为\(x^4fa\)，而且从不被计算出来：它通过定理 A 进入上界，通过定理 C 进入下界，一边的系数是\(n\)，另一边是\(D\)，而由定理 B，\(n\)与\(D\)只差一个因子\(1-4/b^2\)。剩下的是误差，它们比\(h\)至少小一个因子\(x^4/\log^5b\)。

| 误差（按目标空间每一维计） | 来源 | 量 |
|---|---|---|
| 提升的大小 | 定理 A (a) | \(fa\log^4b\) |
| 指标，计两次 | 定理 A (b) 与 B | \(20\log(1+2b^2)\,fa\log^3b\) |
| 协体积 | 定理 C | \(3fa\log^4b\) |

所以三个定理中的每一个都必须精确到大约\(\log^4b/x^4\)的相对误差：定理 A 必须几乎精确地捕捉提升的整除性，定理 B 只能损失维数的\(4/b^2\)这一比例，定理 C 则不能损失主量的任何部分。

指数\(\tfrac12\)出现在除以\(m\)的时候。除去可忽略的项，余项等于\(a\,\#\Phi_b\,R_{q_0}(x)\)，所以主不等式给出：除去这些项，\(R_{q_0}(x)\le\varphi(q_0)\log^6b/m\)，而\(m\ge\sqrt x\)（[[one-sided-bound]]）。

## 在本问题中的作用

三组章节分别证明三个定理：定理 A 在[上界](#/book/part-upper)中证明，其中的整除性由[theta 函数的导数](#/book/part-derivatives)提供；定理 B 在[张成定理](#/book/part-spanning)中证明；定理 C 在[行列式与单个提升](#/book/part-determinant)以及[同余](#/book/part-congruences)中证明。定理 C 背后的乘积公式是[[twist-for-each-prime]]。

## 出处

- Lean：`New.Data.span_short_integralRamified_eq_top`与`New.Data.indexLe_normalizedPoincare`（定理 A），`New.Data.enough_forms`（定理 B），`New.Data.integral_forms_long`（定理 C），`New.TwistedLattice.covolumeLe_of_normSqAt_le`（Hadamard），`New.Data.mainAmount_nonneg`，`New.star_inequality`（主不等式）。扭是\(m\)重扭 `New.Data.MFoldTwist`（`New/Reduction/Data/LevelAndTwists.lean`），即 `New.Data.targetLattice` 的扭。上述陈述（包括常数）已在 commit `72fead10` 处与这些声明以及证明该不等式的文件开头的误差表对照过。
- Liu，*The Rhythm of Primes*，§9.1–9.3（定理 A、B、C 与定理 9.4）；上文的证明依循此书。Rubinstein，*An outline of the shortened proof*，第 9 步。
- 相关的“大小对整除性”论证：Bombieri 1973（Stepanov 方法）；Pritsker 2005（Gelfond–Schnirelman 方法）；Bost 2001 与 Laurent 1994（斜率与插值行列式）。
