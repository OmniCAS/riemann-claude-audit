## 陈述

取定可容许数据（[[sizes-of-data]]，定义 2）：尺度\(x\le x_1\le b\)，\(a=xb\)；域\(E\)的\(f\)个无穷位构成的群\(\Phi\cong(\mathbb Z/q_1)^\times\)，其中\(a\)-位\(\Phi_a\)（模\(q_0\)余\(1\)）与\(b\)-位\(\Phi_b\)（余\(-1\)）；权\(\kappa\)，在\(\Phi_b\)上为\(b\)，其余为\(a/x_1\)；秩\(m,k\)；主层\(M\)与周期\(\Omega\)。

令\(\Lambda_K(n)=\Lambda(n)\bigl(1-\chi_d(n)\bigr)\)。它在素数幂\(p^j\)处的值是：若\(p\)是惰性的且\(j\)为奇数，为\(2\log p\)；若\(p=d\)，为\(\log d\)；其余情形（\(p\)分裂，或\(p\)惰性而\(j\)为偶数）为\(0\)。所以\(\Lambda_K\)只计入不分裂的素数，即惰性的素数与\(d\)。对与\(q_1\)互素的\(\nu\)，\(-\nu\tau\)是\(-\nu\)的类与\(\tau\)在\(\Phi\)中的积；对其余的\(\nu\)约定\(-\nu\tau=\tau\)，这不影响下面的和，因为这时\(\Lambda_K(\nu)=0\)（[[sizes-of-data]]，引理 5）。

**定义。** 对实数\(y\)、\(\tau\in\Phi\)与整数\(j\ge0\)，令
\[
s_{\mathrm{fin}}(y,\tau)=\sum_{1\le\nu\le a}\Lambda_K(\nu)\Bigl(\frac y\nu-\kappa(-\nu\tau)\Bigr)_+,\qquad s_\infty(j)=\log j!+j\log\frac M\Omega .
\]
\(s_{\mathrm{fin}}\)称为**素数和**，\(s_\infty(j)\)是记在一个\(j\)阶导数上的**大小**。令
\[
h_{\mathrm{dir}}=\sum_{\tau\in\Phi}\Bigl(s_\infty\bigl(\kappa(\tau)\bigr)-s_{\mathrm{fin}}\bigl(\kappa(\tau),\tau\bigr)\Bigr),\qquad h=mk\,h_{\mathrm{dir}},
\]
\[
s_{\mathrm{main}}=a\Bigl(\log\frac a{\bar\kappa}+c_1\Bigr),\qquad\mathrm{rem}=\sum_{\tau\in\Phi_a}\bigl(s_{\mathrm{fin}}(a,\tau)-s_{\mathrm{main}}\bigr),
\]
其中\(\log\bar\kappa\)是\(\log\kappa\)在全部\(f\)个位上的平均，\(c_1\)是素数余项\(R_1\)中的常数（[[one-sided-criterion]]）。\(h_{\mathrm{dir}}\)是**一个方向的代价**，\(h\)是**主量**，\(s_{\mathrm{main}}\)是\(a\)-位上素数和的**期望值**，\(\mathrm{rem}\)是**余项**。

素数和是一种整除性：theta 函数在位\(\tau\)处的\(y\)阶导数保证被每个不分裂的素数\(p\)整除的指数，乘以\(\log p\)后求和（[[derivative-count]]）。大小\(s_\infty\)则在阿基米德位处界定同一个导数。所以\(s_\infty-s_{\mathrm{fin}}\)是一个导数中未被整除性偿还的代价。

**定理（素数和的大小）。** 设\(0\le y\le a\)，\(\tau\in\Phi\)。

- (a) \(s_{\mathrm{fin}}(y,\tau)\)中\(\nu>x_1\)的项为零，且\(0\le s_{\mathrm{fin}}(y,\tau)\le4y\log x_1\le y\log b\)。
- (b) 对整数\(0\le j\le a\)，\(20j\log b\le s_\infty(j)\le25j\log b\)。
- (c) \(\kappa(\tau)\log b\le s_\infty(\kappa(\tau))-s_{\mathrm{fin}}(\kappa(\tau),\tau)\le25\,\kappa(\tau)\log b\)。
- (d) \(b\,\#\Phi_a\le h_{\mathrm{dir}}\le25fb\log b\)，且\(h\ge x^4fa\)；特别地\(h\ge0\)。

**命题（关于余项的两个恒等式）。**

- (e) 对整数\(A\)与\(0<z\le A\)，\(\displaystyle\sum_{n\le A}\lambda_q(n)\Bigl(\frac An-\frac Az\Bigr)_+=A\Bigl(R_q(z)+\frac{\log z}{\varphi(q)}+c_q\Bigr)\)，其中\(\lambda_q\)与\(R_q\)如[[one-sided-criterion]]。
- (f) \(\displaystyle\sum_{\tau\in\Phi}\log\kappa(\tau)=f(\log a-\log x_1)-\#\Phi_b(\log x-\log x_1)\)，且\(f=\#\Phi_a\,\varphi(q_0)\)。

*取自[[one-sided-bound]]（那里的命题 2，由 (e)、(f) 与一个计数引理证明）：* \(\mathrm{rem}=a\bigl(\#\Phi_b\,(R_{q_0}(x)-R_{q_0}(x_1))+\#\Phi_a\,R_1(x_1)\bigr)\)；等价地，\(a\)-位上素数和的平均是\(s_{\mathrm{main}}+\mathrm{rem}/\#\Phi_a\)。

(d) 与这个恒等式是[[main-inequality]]与[[one-sided-bound]]所用的事实：前者给出\(h\ge x^4fa\)与\(h\ge0\)，后者把余项写成素数余项。本页证明 (a)–(f)。

## 证明

**引理（Mertens 型的界）。** 对整数\(N\ge1\)，\(\sum_{n\le N}\Lambda(n)/n\le2\log N\)。

*证明。* 对\(n\le N\)，\(\lfloor N/n\rfloor\ge1\)且\(N/n<\lfloor N/n\rfloor+1\le2\lfloor N/n\rfloor\)。又\(\sum_{n\le N}\Lambda(n)\lfloor N/n\rfloor=\sum_{k\le N}\sum_{n\mid k}\Lambda(n)=\log N!\le N\log N\)。所以\(N\sum_{n\le N}\Lambda(n)/n\le2\log N!\le2N\log N\)。\(\blacksquare\)

*(a) 的证明。* 每个权都至少是\(a/x_1\ge y/x_1\)，所以当\(\nu>x_1\)时\(y/\nu-\kappa(-\nu\tau)<0\)，该项为零。每一项非负，且由\(0\le1-\chi_d\le2\)，至多是\(2\Lambda(\nu)\,y/\nu\)。由引理，
\[
0\le s_{\mathrm{fin}}(y,\tau)\le2y\sum_{\nu\le\lfloor x_1\rfloor}\frac{\Lambda(\nu)}\nu\le4y\log x_1 ,
\]
而由 (D1)，\(10^6\log x_1\le\log b\)，故\(4\log x_1\le\log b\)。

*(b) 的证明。* \(0\le\log j!\le j\log j\le j\log a\le2j\log b\)，因为\(a=xb\le b^2\)。又\(20\log b\le\log(M/\Omega)\le23\log b\)（[[sizes-of-data]]，定理 4）。

*(c) 的证明。* 取\(y=j=\kappa(\tau)\le b\le a\)。由 (b)，\(s_\infty(\kappa)\ge20\kappa\log b\)；由 (a)，\(s_{\mathrm{fin}}(\kappa,\tau)\le\kappa\log b\)；所以差至少是\(19\kappa\log b\ge\kappa\log b\)。上界由 (b) 与\(s_{\mathrm{fin}}\ge0\)得到。

*(d) 的证明。* 把 (c) 对\(\tau\)求和。下界只保留\(b\)-位：它们贡献至少\(\#\Phi_b\cdot b\log b\)，而\(\#\Phi_b\log b\ge T=\#\Phi_a\)。上界用\(\kappa\le b\)。最后，\(h=mk\,h_{\mathrm{dir}}\ge mk\,bT\)，而\(x^4fa=x^5\varphi(q_0)\,bT\)；由\(m\ge\sqrt x\)、\(k\ge r/2\ge x^5/2\)与\(\varphi(q_0)\le C_0\le\tfrac1{100}\log x\)，\(mk\ge\tfrac12x^{5.5}\ge x^5\varphi(q_0)\)。

*(e) 的证明。* 由\(R_q\)的定义，\(A\bigl(R_q(z)+\log z/\varphi(q)+c_q\bigr)=\sum_{n\le z}\lambda_q(n)(A/n-A/z)\)。当\(n\le z\)时括号非负；当\(z<n\le A\)时括号为负，其正部为零。

*(f) 的证明。* 权在\(\Phi_b\)上为\(a/x\)，其余为\(a/x_1\)，所以\(\log\kappa(\tau)=\log a-\log x_1-[\tau\in\Phi_b](\log x-\log x_1)\)，对\(\tau\)求和即得。\(f=\#\Phi_a\varphi(q_0)\)是[[sizes-of-data]]命题 6 (c)。\(\blacksquare\)

上面取来的恒等式中消去的东西值得写明：素数和的主项\(\log x\)、\(\log x_1\)与\(c_1\)被\(s_{\mathrm{main}}\)恰好消去，常数\(c_{q_0}\)在两个截断之间消去；剩下的只是素数余项本身。另一方面，\(\log(M/\Omega)=1+c_1+\log(M\mathrm{rd}_E/2\pi)\)，所以\(s_\infty(a)-s_{\mathrm{main}}\)中的\(c_1\)也消去，这在定理 A 的上界中用到（[[archimedean-size]]）。

## 例子

取最小的参数\(q_0=18480\)、\(d=9239\)。小于\(13\)的素数在\(K\)中分裂（[[sizes-of-data]]，引理 5），\(13\)与\(17\)也分裂；小于\(60\)的惰性素数是\(19,23,29,31,41,47,59\)。所以\(\Lambda_K(n)=0\)对所有\(n<19\)成立，\(\Lambda_K(19)=2\log19\)，\(\Lambda_K(19^2)=0\)。若所有的\(\kappa(-\nu\tau)\)都等于同一个\(\kappa\)，而\(y=30\kappa\)，则
\[
\sum_{\nu}\Lambda_K(\nu)\Bigl(\frac y\nu-\kappa\Bigr)_+=\kappa\Bigl(2\log19\cdot\frac{11}{19}+2\log23\cdot\frac7{23}+2\log29\cdot\frac1{29}\Bigr)\approx5.55\,\kappa ,
\]
只有\(\nu\le y/\kappa=30\)的项出现：每个素数的贡献随\(y\)线性增长，从\(y=\nu\kappa\)开始。在真实的数据中\(y/\kappa\)至多是\(x_1\)，这就是 (a) 中截断的来源。

## 出处

- Lean，commit `72fead10`：定义是 `New.Data.primeSum`（\(s_{\mathrm{fin}}\)）、`New.Data.jetSize`（\(s_\infty\)）、`New.Data.directionAmount`（\(h_{\mathrm{dir}}\)）、`New.Data.mainAmount`（\(h\)，Liu 记作\(h_{\mathrm{main}}\)）、`New.Data.mainPrimeSum`（\(s_{\mathrm{main}}\)）、`New.Data.totalRemainder`（\(\mathrm{rem}\)）、`New.Data.errorUnit`，以及 `New.lambdaKResidueClass`（\(\lambda_q\)，\(q=1\)时为\(\Lambda_K\)）（`New/Reduction/Data/AdmissibleData.lean`，`New/Reduction/PrimeSums.lean`，`New/Reduction/Zeros/PrimeError.lean`）。引理：`New.sum_vonMangoldt_div_le`；(a) `New.Data.lambdaKResidueClass_mul_posPart_le_ite`、`New.Data.primeSum_le`、`New.Data.primeSum_mem_Icc`，用到 `New.lambdaKResidueClass_le_two_mul_vonMangoldt`；(b) `New.Data.jetSize_mem_Icc`；(c) `New.Data.jetSize_sub_primeSum_mem_Icc`；(d) `New.Data.directionAmount_mem_Icc`、`New.Data.le_mainAmount`、`New.Data.mainAmount_nonneg`；(e) `New.sum_lambdaKResidueClass_mul_posPart`；(f) `New.Data.sum_log_weight`、`New.Data.f_eq_card_aPlaces_mul`、`New.Data.card_aPlaces`；取来的恒等式及其在[[one-sided-bound]]中的证明：`New.Data.sum_aPlaces_lambdaKResidueClass_mul_posPart`、`New.Data.card_filter_mem_bPlaces`、`New.Data.sum_aPlaces_primeSum`、`New.Data.card_aPlaces_mul_mainPrimeSum`、`New.Data.totalRemainder_eq`；\(c_1\)的相消：`New.Data.jetSize_sub_mainPrimeSum_le`。陈述与常数已与这些声明对照。代码中的\(\chi_K\)（`chiK`）即本书的\(\chi_d\)；代码与 Liu 的\(h_{\mathrm{main}}\)在本书记为\(h\)，与[[main-inequality]]一致。
- Liu，*The Rhythm of Primes*，§9.1（第 35 页）：定义，引理 9.1、命题 9.2、引理 9.3；本页的证明依循此书。
- 例中的惰性素数由 Legendre 符号\((p/9239)\)直接算出。
