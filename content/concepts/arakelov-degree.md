## 定义

设 \(\overline E\) 是数域 \(K\) 上秩为 \(r\) 的 Hermite 向量丛（[[hermitian-vector-bundles]]）。取 \(s_1,\dots,s_r\in E\)，使它们是 \(E_K=E\otimes K\) 的 \(K\) 基。\(\overline E\) 的 **Arakelov 次数**（Arakelov degree）是
\[
\widehat{\deg}\,\overline E=\log\#\bigl(E/(\mathcal O_Ks_1+\dots+\mathcal O_Ks_r)\bigr)-\sum_{\sigma\colon K\to\mathbb C}\log\|s_1\wedge\dots\wedge s_r\|_\sigma ,
\]
其中 \(\Lambda^rE_\sigma\) 上的范数由 \(\|\cdot\|_\sigma\) 诱导，即 \(\|s_1\wedge\dots\wedge s_r\|_\sigma^2\) 是 \(s_i\) 在 \(\|\cdot\|_\sigma\) 下的 Gram 行列式。求和取遍全部 \(n_K\) 个嵌入，复位因此计两次。**规范化次数**是 \(\widehat{\deg}\,\overline E/n_K\)，它在基变换下不变；斜率见[[arakelov-slope]]。

命题。(a) \(\widehat{\deg}\,\overline E\) 与 \(s_i\) 的选取无关，且 \(\widehat{\deg}\,\overline E=\widehat{\deg}\,\det\overline E\)。

(b) \(K=\mathbb Q\) 时 \(\widehat{\deg}\,\overline E=-\log\operatorname{covol}(\overline E)\)（[[covolume-gram-determinant]]）。

(c)（可加性）若 \(F\subset E\) 饱和，配以子丛与商丛的度量，则 \(\widehat{\deg}\,\overline E=\widehat{\deg}\,\overline F+\widehat{\deg}\,\overline{E/F}\)。

(d)（有限位处的修改）若 \(F\subset E\) 秩相同，配以限制的度量，则 \(\widehat{\deg}\,\overline F=\widehat{\deg}\,\overline E-\log\#(E/F)\)。对分式理想 \(\mathfrak a\)，\(\mathfrak aE\subset E_K\) 配以同样的度量，\(\widehat{\deg}\,\overline{\mathfrak aE}=\widehat{\deg}\,\overline E-r\log N(\mathfrak a)\)。特别地 \(\widehat{\deg}\,\overline{\mathfrak p^{-k}E}=\widehat{\deg}\,\overline E+rk\log N(\mathfrak p)\)。

(e)（缩放、对偶、限制标量）把 \(\|\cdot\|_\sigma\) 换成 \(e^{-t_\sigma}\|\cdot\|_\sigma\)（\(t_{\bar\sigma}=t_\sigma\)），次数增加 \(r\sum_\sigma t_\sigma\)；\(\widehat{\deg}\,\overline{E^\vee}=-\widehat{\deg}\,\overline E\)；\(\widehat{\deg}\,\pi_*\overline E=\widehat{\deg}\,\overline E-\tfrac r2\log|d_K|\)。

## 证明

(a)：设 \(s'=sA\)，\(A\in\mathrm{GL}_r(K)\)。先设 \(A\) 的元素在 \(\mathcal O_K\) 中，则 \(\bigoplus\mathcal O_Ks'_i\) 在 \(\bigoplus\mathcal O_Ks_i\) 中的指数是 \(|N_{K/\mathbb Q}(\det A)|\)，第一项增加 \(\log|N_{K/\mathbb Q}(\det A)|\)；而 \(s'_1\wedge\dots\wedge s'_r=\det A\cdot s_1\wedge\dots\wedge s_r\)，第二项增加 \(\sum_\sigma\log|\sigma(\det A)|\)，也是 \(\log|N_{K/\mathbb Q}(\det A)|\)。二者抵消。一般的 \(A\)：取非零整数 \(m\) 使 \(mA^{-1}\) 的元素在 \(\mathcal O_K\) 中，则 \(ms\) 同时含于 \(\bigoplus\mathcal O_Ks_i\) 与 \(\bigoplus\mathcal O_Ks'_i\)；把 \(s\) 与 \(s'\) 都与 \(ms\) 比较，归结为整矩阵的情形。这一抵消就是乘积公式。第二句由定义直接得出。

(b)：取 \(s_i\) 为 \(E\) 的基，第一项为 \(0\)，第二项是 \(\log\operatorname{covol}\)。

(c)：取 \(F\) 中的 \(K\) 基 \(s_1,\dots,s_k\)，再取 \(t_{k+1},\dots,t_r\in E\)，其像是 \((E/F)_K\) 的基。因为 \(F=E\cap F_K\)，指数分解为 \(F\) 与 \(E/F\) 的两个指数之积；在每个 \(\sigma\) 处，像在 [[covolume-gram-determinant]] 中那样，\(\|s\wedge t\|_\sigma=\|s\|_\sigma\|\bar t\|_\sigma\)。

(d)：在定义中取 \(s_i\in F\)，第二项不变，第一项相差 \(\log\#(E/F)\)。对整理想 \(\mathfrak a\)，\(\#(E/\mathfrak aE)=N(\mathfrak a)^r\)（局部地 \(E\) 是自由模）；分式理想写成两个整理想之商。

(e)：前两条由定义直接计算。最后一条：取 \(E\) 中的 \(K\) 基 \(s_1,\dots,s_r\)，\(S=\bigoplus\mathcal O_Ks_i\)，\(\omega_1,\dots,\omega_n\) 为 \(\mathcal O_K\) 的整基。\(\omega_js_i\) 是 \(S\) 的 \(\mathbb Z\) 基，内积 \(\langle\omega_js_i,\omega_ls_k\rangle=\sum_\sigma\sigma(\omega_j)\overline{\sigma(\omega_l)}\,h_\sigma(s_i,s_k)\)（共轭不变性使这个和是实数）。所以 Gram 矩阵是 \(C^{\mathsf T}D\bar C\)，其中 \(C=(\sigma(\omega_j))_{\sigma,j}\otimes I_r\)，\(D\) 是以 \((h_\sigma(s_i,s_k))_{i,k}\) 为块的分块对角矩阵。由 \(|\det(\sigma(\omega_j))|^2=|d_K|\)（[[discriminant-different]]），
\[
\operatorname{covol}(\pi_*\overline S)^2=|\det C|^2\det D=|d_K|^r\prod_\sigma\|s_1\wedge\dots\wedge s_r\|_\sigma^2 .
\]
又 \(\operatorname{covol}(\pi_*\overline E)=\operatorname{covol}(\pi_*\overline S)/\#(E/S)\)（指数公式），取 \(-\log\) 并与次数的定义比较即得。∎

## 例子

\(\overline{\mathcal O}_K\)：取 \(s=1\)，次数为 \(0\)。\(\mathbb Z[i]\) 中的理想 \(\mathfrak a=(2+i)\)：取 \(s=2+i\)，指数为 \(1\)，\(\sum_\sigma\log|\sigma(2+i)|=2\log\sqrt5\)，所以 \(\widehat{\deg}\,\overline{\mathfrak a}=-\log5=-\log N(\mathfrak a)\)。

不是主理想的线丛：\(\mathbb Z[\sqrt{-5}]\) 中的 \(\mathfrak p_2=(2,1+\sqrt{-5})\)（[[ring-of-integers]]）。取 \(s=2\)：\(\#(\mathfrak p_2/2\mathcal O_K)=4/2=2\)，\(\sum_\sigma\log|\sigma(2)|=2\log2\)，次数是 \(\log2-2\log2=-\log2\)。取 \(s=1+\sqrt{-5}\)：\(\#(\mathfrak p_2/(1+\sqrt{-5}))=6/2=3\)，\(\sum_\sigma\log|\sigma(s)|=\log6\)，次数是 \(\log3-\log6=-\log2\)。两种选取给出同一个值 \(-\log N(\mathfrak p_2)\)，与 (a)、(d) 一致。

限制标量：\(K=\mathbb Q(\sqrt{-7})\)，\(\pi_*\overline{\mathcal O}_K\) 的协体积是 \(\sqrt7\)，次数 \(-\tfrac12\log7=0-\tfrac12\log|d_K|\)。[[hermitian-lattices]] 中的 \(D_4\) 格是 \(\mathbb Z[i]^2\) 中指数为 \(2\) 的子格，由 (d)，次数为 \(0-\log2\)。

## 在本问题中的作用

这条路线的规范化。路线在全复数域 \(K\) 上工作，用实现 \(\rho\) 把格放进 \(\bigoplus_v\mathbb C^r\)，每个复位 \(v\) 只取一个嵌入：\(\|\rho(x)\|^2=\sum_v\|x\|_v^2=\tfrac12\sum_\sigma\|x\|_\sigma^2\)。所以 \(\rho(E)\) 是 \(\pi_*\overline E\) 缩小 \(\sqrt2\) 倍，由 (b)、(e)，
\[
\frac{\widehat{\deg}\,\rho(E)}{rn_K}=\frac{\widehat{\deg}\,\overline E}{rn_K}-\frac{\log|d_K|}{2n_K}+\frac{\log2}2 .
\]
路线的规范化斜率 \(\mu=2\cdot\widehat{\deg}\,\rho(E)/(rn_K)-\log2+\log|d_K|/n_K\) 因此恰好是 \(2\widehat{\deg}\,\overline E/(n_Kr)\)，即 Bost 规范化斜率的两倍（[[normalised-slopes]]）。路线所用的格的“高”是各复位上 Gram 行列式之积除以指数，它正是 \(e^{-\widehat{\deg}\,\overline E}\)，本身不带因子 \(2\)；路线的斜率是 \(\mu=-\log(\text{高})/(|P|\,r)\)，其中 \(|P|=n_K/2\) 是复位的个数。用复位的个数而不是嵌入的个数 \(n_K\) 去除，两倍就来自这里。

有限位的贡献。由 (d)，路线的斜率在 \(\mathfrak p^{-k}E\) 上增加 \(2k\log N(\mathfrak p)/n_K\)；在 \(p\) 之上分歧指数为 \(e_w\) 的位 \(w\) 处除以 \(p^y\)，即乘以 \(\mathfrak p_w^{-e_wy}\)，斜率增加 \(2e_wy\log N(\mathfrak p_w)/n_K\)。这就是记账中的局部项 \(\sigma(w,y)\)（[[seven-inequalities]]）。若 \(N_u=\prod_w\mathfrak p_w^{-k_w}\Lambda_u\)，\(\Lambda_u\) 是基格 \(M\) 中秩相同的子格，\(\operatorname{len}_u(w)\) 是 \(M/\Lambda_u\) 在 \(w\) 处的长度，即它在 \(w\) 处的局部化作为 \(\mathcal O_{K,w}\) 模的长度，所以 \(\#(M/\Lambda_u)=\prod_wN(\mathfrak p_w)^{\operatorname{len}_u(w)}\)（[[smith-normal-form]]），则
\[
\mu(N_u)=\mu(M)+\sum_w\frac{2\log N(\mathfrak p_w)}{n_K}\Bigl(k_w-\frac{\operatorname{len}_u(w)}{\operatorname{rk}M}\Bigr),
\]
这是不等式 (A2) 的出发点：提升的可除性被放进格 \(N_u\)，变成斜率的增加（[[slope-modification-finite-places]]、[[slope-modification-finite-places]]）。

## 出处

- Bost 1996；Gaudron 2008；Bost 2020（Arakelov 次数、可加性、对偶与限制标量）；Neukirch 1999（度量化的模与它们的次数）。
- paper-adriazola-route §4.3（局部项 \(\sigma(w,y)\)）、§4.5，(4.14)–(4.15)（在有限位处修改的格与次数公式）。
- alpoge-lean-archive：`src/Formalism/HarderNarasimhan/StatementPl.lean`（`ht`、`size`、`muDef`、`SizeMu`、`HtGram`、`RescaleCovol`）。
