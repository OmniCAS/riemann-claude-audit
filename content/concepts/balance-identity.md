## 陈述

这一页把[[inert-prime-identity|惰性素数恒等式]]从一个二次域推广到宿主域：节点随位处变化，特征换成宿主 Galois 群的全部特征。记号取自 [[host]]：\(\mathcal G=(\mathbb Z/2)^2\times H\)，\(\Phi=\{e_1=0\}\)，\(f=|\Phi|=2|H|\)，伙伴映射 \(p_t(g)=g+(1,1,0)+(0,0,t)\)，\(\chi_C(g)=(-1)^{e_1}\) 是在 \(\Phi\) 上平凡的唯一非平凡特征。设算术数据 \((q,d,I_p,\sigma_p)\) 满足宿主事实 \((\mathrm{HF})_S\)。\(\mathcal G\) 的特征共有 \(|\mathcal G|=2f\) 个。

定义 1（陪集平均与 \(G^\Psi\)）。对特征 \(\psi\) 与素数幂 \(p^i\)，令
\[
\psi(p^i)=\frac1{|I_p|}\sum_{x\in I_p}\psi(i\sigma_p+x),
\]
对不是素数幂的 \(n\) 令 \(\psi(n)=0\)。对每个非平凡特征 \(\psi\) 任取复数 \(\ell(\psi)\)，令
\[
G^\Psi(1,y)=G(y),\qquad G^\Psi(\psi,y)=\sum_{n\le y}\Lambda(n)\,\psi(n)\Bigl(\frac yn-1\Bigr)+y\,\ell(\psi)\quad(\psi\ne1),
\]
其中 \(G\) 是[[smoothed-chebyshev-functions|平滑 Chebyshev 函数]]。

定义 2（局部超出量、主项与 Fourier 侧）。对 \(a>0\)、\(t\in H\) 与 \(w\colon\Phi\to(0,\infty)\)，令
\[
\begin{aligned}
\mathrm{ASK}(a,t,w)&=2\sum_{\substack{p\notin S\cup\{d\}\\ \sigma_p\notin\Phi}}\log p\sum_{i\ \text{奇}}\Bigl(\frac a{p^i}-w\bigl(p_t(i\sigma_p)\bigr)\Bigr)_++\log d\sum_{i\ge1}\Bigl(\frac a{d^i}-w(p_tg_i)\Bigr)_+,\\
\mathrm{MAIN}(a,w)&=a\Bigl(\log a-1-\gamma+\ell(\chi_C)-\frac1f\sum_{\rho\in\Phi}\log w(\rho)\Bigr),\\
\mathrm{De}(a,t,w)&=\frac1f\sum_{g\notin\Phi}\ \sum_{\psi}\overline{\psi(g)}\;w(p_tg)\;G^\Psi\Bigl(\psi,\frac a{w(p_tg)}\Bigr),
\end{aligned}
\]
其中 \(g_i\) 是陪集 \(i\sigma_d+I_d\) 中唯一不在 \(\Phi\) 里的元素，最后的内层和遍历全部 \(2f\) 个特征。\(\mathrm{ASK}\) 称为**局部超出量**（local excess）：每个惰性素数幂 \(p^i\) 落在 \(\Phi\) 之外的类 \(i\sigma_p\) 中，在伙伴位处 \(p_t(i\sigma_p)\) 的节点下按截断信用计数（[[inert-prime-credit]]）。\(\mathrm{MAIN}\) 是**主项**，\(\mathrm{De}\) 是 **Fourier 侧**，即各特征的 \(G^\Psi\) 在各个节点处的值的组合。

定理（平衡恒等式）。在 \((\mathrm{HF})_S\) 之下，对任意的常数 \(\ell(\psi)\)、任意 \(a>0\)、\(t\in H\) 与 \(w\colon\Phi\to(0,\infty)\)，
\[
\mathrm{ASK}(a,t,w)-\mathrm{MAIN}(a,w)=\mathrm{De}(a,t,w).
\]
\(\mathrm{ASK}\) 只含 \(p^i<a/\min w\) 的项，所以把对 \(p\) 与 \(i\) 的求和截断在任何 \(N\ge a/\min w\) 处，等式不变。

证明用到两个有限群上的引理。

引理 1（陪集正交性）。对 \(g\in\mathcal G\) 与素数幂 \(p^i\)，
\[
\frac1{|\mathcal G|}\sum_\psi\overline{\psi(g)}\,\psi(p^i)=\frac1{|I_p|}\,\mathbf 1\bigl[g\in i\sigma_p+I_p\bigr].
\]

引理 2（颜色和）。\(\displaystyle\sum_{g\notin\Phi}\overline{\psi(g)}\) 在 \(\psi=1\) 时等于 \(f\)，在 \(\psi=\chi_C\) 时等于 \(-f\)，对其余特征等于 \(0\)。

## 证明

引理 1。由定义，左边是 \(\frac1{|I_p|}\sum_{x\in I_p}\frac1{|\mathcal G|}\sum_\psi\psi(i\sigma_p+x-g)\)。由[[character-orthogonality|特征的正交关系]]，内层平均在 \(i\sigma_p+x=g\) 时为 \(1\)，否则为 \(0\)；对 \(x\in I_p\) 求和，至多一个 \(x\) 满足条件，而有这样的 \(x\) 当且仅当 \(g\in i\sigma_p+I_p\)。

引理 2。\(\mathcal G\setminus\Phi=g_0+\Phi\)，\(g_0=(1,0,0)\)。于是 \(\sum_{g\notin\Phi}\overline{\psi(g)}=\overline{\psi(g_0)}\sum_{\rho\in\Phi}\overline{\psi(\rho)}\)。对子群 \(\Phi\) 的正交关系，后一个和在 \(\psi|_\Phi\) 平凡时等于 \(f\)，否则为 \(0\)。在 \(\Phi\) 上平凡的特征是 \(1\) 与 \(\chi_C\)，\(\chi_C(g_0)=-1\)。

定理。对 \(g\notin\Phi\) 记 \(w_g=w(p_tg)\)，\(y_g=a/w_g\)，令
\[
c_g(n)=\frac1{|\mathcal G|}\sum_\psi\overline{\psi(g)}\,\psi(n),\qquad A_g=\sum_{n\ge1}\Lambda(n)\,c_g(n)\Bigl(\frac an-w_g\Bigr)_+ .
\]

第一步：\(\mathrm{ASK}=2\sum_{g\notin\Phi}A_g\)。由引理 1，\(c_g(p^i)=|I_p|^{-1}\) 当 \(g\in i\sigma_p+I_p\)，否则为 \(0\)。按 \(p\) 分三种情形。\(p\in S\)：由 \((\mathrm{HF})_S\)，陪集 \(i\sigma_p+I_p\) 整个落在子群 \(\Phi\) 中，与 \(g\notin\Phi\) 无交，没有贡献。\(p\notin S\cup\{d\}\)：\(I_p=0\)，陪集是一点 \(i\sigma_p\)，它在 \(\Phi\) 之外当且仅当 \(\sigma_p\notin\Phi\) 且 \(i\) 为奇数（\(\Phi\) 的指数是 \(2\)），这时贡献 \(2\cdot1\cdot\log p\,(a/p^i-w(p_t(i\sigma_p)))_+\)。\(p=d\)：\(I_d=\{0,(1,0,0)\}\)，陪集的两个元素恰有一个 \(g_i\) 不在 \(\Phi\) 中，贡献 \(2\cdot\tfrac12\log d\,(a/d^i-w(p_tg_i))_+\)。三者相加就是 \(\mathrm{ASK}\)。

第二步：展开 \(A_g\)。因为 \(|\mathcal G|=2f\)，\((a/n-w_g)_+=w_g(y_g/n-1)_+\)，并且 \(n>y_g\) 的项为零，
\[
2A_g=\frac1f\sum_\psi\overline{\psi(g)}\;w_g\sum_{n\le y_g}\Lambda(n)\psi(n)\Bigl(\frac{y_g}n-1\Bigr).
\]
对 \(\psi\ne1\)，内层和等于 \(G^\Psi(\psi,y_g)-\ell(\psi)y_g\)。对 \(\psi=1\)，每个素数幂处的陪集平均都是 \(1\)，由 \(G\) 的定义，内层和等于 \(G(y_g)+y_g\log y_g-(1+\gamma)y_g\)。用 \(w_gy_g=a\)，
\[
2A_g=\frac1f\sum_\psi\overline{\psi(g)}\,w_g\,G^\Psi(\psi,y_g)+\frac af\Bigl(\log\frac a{w_g}-1-\gamma\Bigr)-\frac af\sum_{\psi\ne1}\overline{\psi(g)}\,\ell(\psi).
\]

第三步：对 \(g\notin\Phi\) 求和。第一项之和按定义就是 \(\mathrm{De}(a,t,w)\)。第二项：\(\mathcal G\setminus\Phi\) 有 \(f\) 个元素，由伙伴双射（[[host]] 的引理 1），\(g\mapsto p_tg\) 把它一一映到 \(\Phi\) 上，所以 \(\sum_{g\notin\Phi}\log w_g=\sum_{\rho\in\Phi}\log w(\rho)\)，第二项之和是 \(a(\log a-1-\gamma)-\frac af\sum_{\rho\in\Phi}\log w(\rho)\)。第三项：交换求和，\(-\frac af\sum_{\psi\ne1}\ell(\psi)\sum_{g\notin\Phi}\overline{\psi(g)}\)，由引理 2 只剩 \(\psi=\chi_C\)，等于 \(-\frac af\ell(\chi_C)(-f)=a\,\ell(\chi_C)\)。后两项之和正是 \(\mathrm{MAIN}(a,w)\)。由第一步，\(\mathrm{ASK}=\mathrm{De}+\mathrm{MAIN}\)。

## 例子

\(H\) 平凡时回到惰性素数恒等式。这时 \(\mathcal G=(\mathbb Z/2)^2\)，\(f=2\)，四个特征 \(\psi_{\alpha\beta}(e_1,e_2)=(-1)^{\alpha e_1+\beta e_2}\)，\(\chi_C=\psi_{10}\)。若 \(w\) 是常数，\(\mathrm{De}=\tfrac w2\sum_\psi\bigl(\sum_{g\notin\Phi}\overline{\psi(g)}\bigr)G^\Psi(\psi,a/w)\)，由引理 2，\(\psi_{01}\) 与 \(\psi_{11}\) 消失，
\[
\mathrm{De}=w\Bigl(G\bigl(\tfrac aw\bigr)-G^\Psi\bigl(\chi_C,\tfrac aw\bigr)\Bigr).
\]
对宿主 \(\mathbb Q(\sqrt{-q},\sqrt{-d})\)，\(\chi_C(p^i)=(p^i/d)\)（\(p\ne d\)），陪集平均在 \(d\) 处为 \(0\)；取 \(\ell(\chi_C)=\frac{L'}L(1,(\tfrac\cdot d))\)，\(G^\Psi(\chi_C,\cdot)\) 就是 \(G_\chi\)，定理成为惰性素数恒等式（\(2\) 与 \(q\) 在 \(\mathbb Q(\sqrt{-d})\) 中分裂，两边都不出现）。

\(\zeta\) 的表。取 [[host]] 例子中的宿主：\(q=3\)，\(d=23\)，\(H=(\mathbb Z/16)^\times/\{\pm1\}\)，\(f=8\)。位处 \((0,v,[c])\) 排成两行四列的表；取 \(a=10^4\)，在位处 \((0,1,[1])\) 取节点 \(10\)，其余七个位处取 \(0.05\)，\(t=0\)。直接对素数幂求和得
\[
\mathrm{ASK}=95461.616,\qquad\mathrm{MAIN}=95444.464\quad\Bigl(\ell(\chi_C)=\tfrac{L'}L\bigl(1,(\tfrac\cdot{23})\bigr)=-0.42212\Bigr),
\]
所以 \(\mathrm{De}=17.152\)，主项接近 \(10^5\)。把节点 \(10\) 依次移到列 \([3],[5],[7]\)，\(\mathrm{De}\) 分别是 \(368.208\)、\(-129.255\)、\(-204.653\)，四个的平均是 \(12.863\)。节点 \(10\) 的位处检验尺度 \(a/10=1000\) 上的素数，节点 \(0.05\) 的位处检验尺度 \(2\times10^5\) 上的素数。

数值核对。对五个实际的宿主（\(|H|=2,4,6,8,8\)，其中两个的 \(\psi\) 非平凡），从分圆域算出惯性群与 Frobenius 元，在随机的正节点、随机的 \(t\) 与随机的复常数 \(\ell(\psi)\) 下比较两边，十五组中最大相对差是 \(2.6\times10^{-15}\)（[计算一栏](#/computations?at=balance-identity)）。

## 在本问题中的作用

平衡恒等式把链给出的上界接到特征平均上。记账（[[seven-inequalities]]）中的素数和是 \(S=\sum_{\tau\in T}\sum_j\mathrm{ASK}(a_\tau,\tau,w_{u_0,j})\)，它的主项是 \(\sum_{\tau,j}\operatorname{Re}\mathrm{MAIN}(a_\tau,w_{u_0,j})\)；所以记账的结论“\(S\) 不超过主项加误差”等价于 \(\sum_{\tau,j}\operatorname{Re}\mathrm{De}(a_\tau,\tau,w_{u_0,j})\) 不超过误差（[[main-term-cancellation]]）。核心不等式再对平移 \(u_0\in A_0\) 平均、对顶 \(\tau\) 求和，去掉不在 \(A_0\) 上平凡的特征，使保留的特征带正权重，得到 \(G_{\operatorname{cyc}\psi}(x)\) 的上界（[[core-inequality]]、[[level]]）。

恒等式对任意的常数 \(\ell(\psi)\) 成立，\(L\) 函数在 \(s=1\) 处的值并不出现。只有取 \(\ell(\psi)=\frac{L'}L(1,\chi_\psi)\)（[[compatibility-of-ell]]）时，\(G^\Psi(\psi,\cdot)\) 才是诱导本原 Dirichlet 特征 \(\chi_\psi\) 的 \(G_{\chi_\psi}\)（[[fourier-dictionary]]），恒等式才与零点发生联系；这个联系由[[windowed-landau-criterion|带窗口的 Landau 判据]]建立，不由恒等式建立。所以它是有限交换群上的正交关系，不是解析的显式公式（[[explicit-formula-naming]]）。它真正用到的算术是素数幂按 Frobenius 类分布、系数 \(\Lambda(n)\psi(n)\) 由陪集平均给出，这正是 Euler 乘积的形状。恒等式是精确的，不产生也不损失任何东西；全部的重量在 \(\mathrm{ASK}\) 的上界里（[[three-error-shapes]]）。

## 出处

- paper-adriazola-route §7.2（群 \(\mathcal G\)、\(\Phi\)、\(p_t\)、\(\mathrm{De}\) 的定义），§7.3 Proposition 7.3 及其证明（超出量恒等式），§7.4（组装中的三个陈述）。
- paper-jaswal-zenodo §3.6 Proposition 3.3 与证明梗概，Table 1（列为找不到文献的陈述）。
- paper-rubinstein-zeta §I.5（式 (I.25)–(I.27)：\(P\)、\(M\) 与 \(q=3\)、\(d=23\) 的表及其数值），§I.6 (c)–(d)（对平移的平均）。
- alpoge-lean-archive：`Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/ChBalance.lean`（`Deduction.ch_balance`）；`Formalism/SizeWindowBrackets/FirstPrimeNeSecondPrime.lean`（`ArithData`、`cosetMean`、`primVal`、`GPsi`、`IsInert`、`askP`、`askD`、`ASK`、`MAIN`、`De`、`AskMainBalance`、`OrthoUnram`、`OrthoRam`、`ColourSum`、`PartnerBij`、`DCosetSingle`、`AskExpansion`）；`Development/AutomorphicArithmetic/DedekindLFunctions/SplitInertia.lean`（`HostFactsS`）。
- Mathlib：`Mathlib/Analysis/Fourier/FiniteAbelian/PontryaginDuality.lean`（有限交换群的特征正交关系）。
