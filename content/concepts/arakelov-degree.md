## 定义

设 \(\overline E\) 是数域 \(K\) 上秩为 \(r\) 的 Hermite 向量丛（[[hermitian-lattices]]）。取 \(s_1,\dots,s_r\in E\)，使它们是 \(E_K=E\otimes K\) 的 \(K\) 基。\(\overline E\) 的 **Arakelov 次数**（Arakelov degree）是
\[
\widehat{\deg}\,\overline E=\log\#\bigl(E/(\mathcal O_Ks_1+\dots+\mathcal O_Ks_r)\bigr)-\sum_{\sigma\colon K\to\mathbb C}\log\|s_1\wedge\dots\wedge s_r\|_\sigma ,
\]
其中 \(\Lambda^rE_\sigma\) 上的范数由 \(\|\cdot\|_\sigma\) 诱导，即 \(\|s_1\wedge\dots\wedge s_r\|_\sigma^2\) 是 \(s_i\) 在 \(\|\cdot\|_\sigma\) 下的 Gram 行列式。求和取遍全部 \(n_K\) 个嵌入，复位因此计两次。**规范化次数**是 \(\widehat{\deg}\,\overline E/n_K\)，它在基变换下不变；斜率见[[bost-slope-inequality]]。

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

主线不用 Arakelov 次数这个名字，而用两个界，叫法如 [[gram-determinant-squeeze]]。协体积的界 \(c\) 是一族向量在每个共轭处的 Gram 行列式的对数的上界，即协体积平方的对数的上界。指标的界 \(\delta\) 是 \(\sum_\ell\delta_\ell\log\ell\) 的上界，其中 \(\delta_\ell\ge0\)，并且在 \(\ell\) 之上的每个素理想处有一个把这一族变成整向量的矩阵，它的行列式的绝对值至少为 \(\ell^{-\delta_\ell}\)。两者都只是上界，不等于所界的量。它们与次数的关系如下。设 \(F\) 是数域，复共轭与 \(F\) 的每个嵌入交换，\(G\) 是正定的整对称矩阵，\(v_1,\dots,v_n\in F^N\) 线性无关，\(\overline S\) 是 \(S=\bigoplus_i\mathcal O_Fv_i\) 配以 \(\|x\|_\sigma^2={}^t\overline{\sigma x}\,G\,\sigma x\)。由定义，\(\widehat{\deg}\,\overline S=-\tfrac12\sum_\sigma\log\operatorname{Gram}(\sigma v)\)。那里定理 1 (b) 的证明给出 \(\sum_\sigma\log\operatorname{Gram}(\sigma v)\ge-2[F:\mathbb Q]\,\delta\)，即
\[
\frac{\widehat{\deg}\,\overline S}{[F:\mathbb Q]}\le\delta ,
\]
规范化次数不超过 \(\delta\)；再用 \(\operatorname{Gram}(\sigma v)\le e^c\) 就是 \(c+2\delta\ge0\)。\(\delta=0\) 时，这就是整 Hermite 格的子模的次数不为正（[[hermitian-lattices]] 的命题 (b)）。主线不把它写成次数，因为在每个素数 \(\ell\) 处它换一个扭来读整性，扭过的映射与未扭的映射给出的不是同一个模上的度量（[[twist-for-each-prime]]）。

## 出处

- Bost 1996；Gaudron 2008；Bost 2020（Arakelov 次数、可加性、对偶与限制标量）；Neukirch 1999（度量化的模与它们的次数）。
- 主线的代码中没有 Arakelov 次数；上面所比较的是 `New.TwistedLattice.CovolumeLe`、`New.TwistedLattice.IndexLe`（其中的 `e l` 即上文的 \(\delta_\ell\)）与 `New.TwistedLattice.covolume_add_index_nonneg`（在 `New/Reduction/Lattices/TwistedLattice.lean`，提交 `72fead10`）。
- Liu，*The Rhythm of Primes*，§7.3，定义 7.8 与推论 7.13，第 26–27 页；定理 7.14（`New.TwistedLattice.covolume_add_index_nonneg`），第 28 页。
