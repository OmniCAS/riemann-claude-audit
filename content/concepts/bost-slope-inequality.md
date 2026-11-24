## 陈述

**斜率不等式**（slope inequality）说：一个格若单射到另一个格中，而映射的范数不大，那么前者的次数受后者的斜率控制。Stepanov 证明中“零点个数不超过极点个数”的一步（[[bombieri-stepanov]]）在数域上就是这个不等式。先在 \(\mathbb Z\) 上叙述，那里证明只有几行。

Euclid 格 \(\bar E=(E,\|\cdot\|)\) 是秩 \(n\ge1\) 的自由 \(\mathbb Z\) 模连同 \(E\otimes\mathbb R\) 上的 Euclid 范数（[[euclidean-lattice]]）；\(\widehat\deg\,\bar E=-\log\operatorname{covol}(\bar E)\)，\(\widehat\mu=\widehat\deg/n\)；子格取限制的范数，自由的商取商范数，由 Gram–Schmidt 正交化，次数在 \(0\to E'\to E\to E/E'\to0\) 上可加。\(\widehat\mu_{\max}(\bar E)\) 是非零子格斜率的上确界（[[arakelov-slope]]）。

引理 1。\(\widehat\mu_{\max}(\bar E)\) 有限。

定理 1（\(\mathbb Z\) 上的斜率不等式）。设 \(\varphi\colon E\to F\) 是 Euclid 格之间的单射，\(n=\operatorname{rk}E\)，\(\|\varphi\|\) 是 \(\varphi\otimes\mathbb R\) 的算子范数，\(\|\Lambda^n\varphi\|=\operatorname{covol}(\varphi(E))/\operatorname{covol}(\bar E)\)，\(\varphi(E)\) 取 \(\bar F\) 的范数。

(i) \(\widehat\deg\,\bar E\le n\,\widehat\mu_{\max}(\bar F)+\log\|\Lambda^n\varphi\|\)；

(ii) \(\widehat\deg\,\bar E\le n\bigl(\widehat\mu_{\max}(\bar F)+\log\|\varphi\|\bigr)\)；

(iii) 设 \(F=F_0\supset F_1\supset\cdots\supset F_J\) 是子格，各 \(F_i/F_{i+1}\) 自由，\(\varphi^{-1}(F_J)=0\)。令 \(E_i=\varphi^{-1}(F_i)\)，\(\varphi_i\colon E_i/E_{i+1}\to F_i/F_{i+1}\) 是诱导映射，商取商范数。则
\[
\widehat\deg\,\bar E\le\sum_{i:\,E_i\neq E_{i+1}}\operatorname{rk}(E_i/E_{i+1})\Bigl(\widehat\mu_{\max}\bigl(\overline{F_i/F_{i+1}}\bigr)+\log\|\varphi_i\|\Bigr).
\]

推论 2（可除性对大小）。设 \(T\colon L\to M\) 是同秩 Euclid 格之间的单射，\(T(L)\subset D\cdot M\)，\(D\) 为正整数。则 \(\log D\le\log\|T\|+\widehat\mu_{\max}(M)-\widehat\mu(L)\)。若对一组素数 \(T(L)\subset p^{e_p}M\)，则 \(\sum_pe_p\log p\le\log\|T\|+\widehat\mu_{\max}(M)-\widehat\mu(L)\)。

在数域 \(K\) 的整数环上，格换成 Hermite 向量丛（[[hermitian-vector-bundles]]），次数按 \([K:\mathbb Q]\) 规范化，每个位都对映射的高度有贡献：
\[
h(\varphi)=\frac1{[K:\mathbb Q]}\sum_vn_v\log\|\varphi\|_v ,
\]
有限位 \(v\) 处 \(\|\varphi\|_v\) 是由两个格定义的 \(v\) 进范数之间的算子范数（\(|\pi_v|_v=(\#k_v)^{-1}\)，\(n_v=1\)），实位 \(n_v=1\)，复位 \(n_v=2\)（[[height-of-linear-map]]）。

定理 3（Bost）。设 \(\bar E,\bar F\) 是 \(\mathcal O_K\) 上的 Hermite 向量丛，\(\varphi\colon E_K\to F_K\) 是 \(K\) 线性单射。则
\[
\widehat\mu_{\max}(\bar E)\le\widehat\mu_{\max}(\bar F)+h(\varphi),
\]
并且 (iii) 的滤链形式在把 \(\log\|\varphi_i\|\) 换成 \(h(\varphi_i)\) 后成立。

## 证明

引理 1：秩 \(k\) 的子格 \(E'\) 有基 \(v_1,\dots,v_k\)，\(v_1\wedge\cdots\wedge v_k\) 是 Euclid 空间 \(\Lambda^k(E\otimes\mathbb R)\) 中格 \(\Lambda^kE\) 的非零元素，范数至少是这个格的最短非零向量的长度 \(m_k>0\)，而这个范数就是 \(\operatorname{covol}(E')\)。所以 \(\widehat\mu(\bar E')\le-\tfrac1k\log m_k\)，\(k\) 只取 \(1,\dots,n\)。

定理 1：\(\varphi(E)\) 是 \(F\) 的秩 \(n\) 子格，由定义 \(-\log\operatorname{covol}(\varphi(E))\le n\,\widehat\mu_{\max}(\bar F)\)，左边等于 \(\widehat\deg\,\bar E-\log\|\Lambda^n\varphi\|\)，这是 (i)。\(\|\Lambda^n\varphi\|\) 是 \(\varphi\otimes\mathbb R\) 的 \(n\) 个奇异值之积，每个不超过 \(\|\varphi\|\)，得 (ii)。对 (iii)，由 \(E_{i+1}\) 的定义，每个 \(\varphi_i\) 是单射，所以 \(E_i/E_{i+1}\) 自由，\(E_J=0\)；次数沿 \(E=E_0\supset\cdots\supset E_J=0\) 可加，再对每个 \(\varphi_i\) 用 (ii)。

推论 2：\(D^{-1}T\) 仍把 \(L\) 单射到 \(M\) 中，范数是 \(D^{-1}\|T\|\)，对它用 (ii) 再除以秩。互素的素数幂的整除性合成对乘积的整除性。

定理 3 的关键步骤。取饱和子模 \(E'\subset E\)，秩为 \(s\)，\(\widehat\mu(\bar E')=\widehat\mu_{\max}(\bar E)\)；令 \(F'=F\cap\varphi(E'_K)\)，它是 \(F\) 的饱和子模，与 \(E'\) 同秩。\(\Lambda^s\varphi\) 是 Hermite 线丛 \(\bar M=(\det\bar E')^\vee\otimes\det\bar F'\) 的一个非零的有理截面，即 \(M_K\) 中的非零元素；它一般不在 \(M\) 中，因为 \(\varphi\) 只是 \(K\) 线性的。对任一非零有理截面 \(\sigma\)，规范化的次数是 \(-\frac1{[K:\mathbb Q]}\sum_vn_v\log\|\sigma\|_v\)，和遍历全部的位，有限位上 \(\|\sigma\|_v\) 由格 \(M\) 定义；由乘积公式，右边与 \(\sigma\) 的选取无关。当 \(\sigma\in M\) 时，有限位的项合起来就是 \(\log\#(M/\mathcal O_K\sigma)\)。在每个位上 \(\|\Lambda^s\varphi\|_v\le\|\varphi\|_v^s\)（阿基米德位用奇异值，有限位用超度量的 Hadamard 不等式）。于是
\[
\widehat\deg_n\bar F'-\widehat\deg_n\bar E'=\widehat\deg_n\bar M\ge-s\,h(\varphi),
\]
除以 \(s\) 得 \(\widehat\mu(\bar F')\ge\widehat\mu_{\max}(\bar E)-h(\varphi)\)，而 \(\widehat\mu(\bar F')\le\widehat\mu_{\max}(\bar F)\)。滤链形式同 (iii)。

## 例子

Hilbert 行列式（[[chebyshev-erdos-divisibility]]）就是定理 1 的一个例子。令 \(E\) 为次数小于 \(n\) 的整系数多项式，范数取 \(L^2(0,1)\)；在基 \(1,x,\dots,x^{n-1}\) 下 Gram 矩阵是 \(H_n\)，\(\widehat\deg\,\bar E=-\tfrac12\log\det H_n\)。令 \(d=\operatorname{lcm}(1,\dots,2n-1)\)，\(\varphi(P)=\bigl(d\int_0^1x^jP(x)\,dx\bigr)_{j<n}\in\mathbb Z^n\)，矩阵是 \(dH_n\)。\(\mathbb Z^n\) 的每个子格的 Gram 行列式是正整数，所以 \(\widehat\mu_{\max}(\mathbb Z^n)=0\)。(i) 说 \(-\tfrac12\log\det H_n\le n\log d+\tfrac12\log\det H_n\)，也就是 \(d^n\det H_n\ge1\)。\(n=3\) 时 \(\widehat\deg\,\bar E=\tfrac12\log2160=3.839\)，\(\log\|\Lambda^3\varphi\|=\log100+3.839=8.444\)。(ii) 用 \(\|\varphi\|=60\sqrt{\lambda_{\max}(H_3)}=71.20\)，右边是 \(3\log71.20=12.80\)；一般地 (ii) 只给出 (i) 的常数的一半，因为 \(\|\varphi\|^n\) 远大于 \(\|\Lambda^n\varphi\|\)。

两个秩 2 的格：\(\bar E=\bigl(\mathbb Z^2,\left(\begin{smallmatrix}2&1\\1&2\end{smallmatrix}\right)\bigr)\)，最短向量长 \(\sqrt2\)，\(\widehat\mu(\bar E)=-\tfrac14\log3=-0.2747\)，大于秩 1 子格的斜率 \(-\tfrac12\log2=-0.3466\)，所以 \(\bar E\) 半稳定，\(\widehat\mu_{\max}(\bar E)=-0.2747\)。\(\bar F=(\mathbb Z^2,\operatorname{diag}(1,4))\)，\(\widehat\mu_{\max}(\bar F)=0\)，由 \(\mathbb Ze_1\) 达到。恒等映射 \(\bar E\to\bar F\) 的范数是 \(A^{-1}B\) 的最大特征值 \(\tfrac{10+\sqrt{52}}6\) 的平方根 \(1.6937\)，不等式 \(-0.2747\le0+\log1.6937=0.5269\) 的余量是 \(0.8016\)。随机小格上的系统核对见[计算一栏](#/computations?at=bost-slopes)。

## 在本问题中的作用

推论 2 是 [[divisibility-versus-size]] 在格上的形式：可除性提高源格的斜率（[[slope-modification-finite-places]]），斜率不等式把它压在目标格的斜率与映射的高度之下。与 Stepanov 的证明对照：格 \(E\) 是辅助空间，次数大意味着短向量多；\(\varphi\) 把辅助函数在关心的点处求值；(iii) 的滤链按消失阶排列，\(\varphi_i\) 记录 \(i\) 阶 Taylor 系数，(iii) 就是按重数数零点。在超越数论中 \(\|\varphi_i\|\) 随 \(i\) 由 Schwarz 引理而缩小，这是重数在数域上的形式（[[bost-method-transcendence]]）。路线在一条 theta 提升链的格上反复使用它，所用的是以规范化斜率写出的各位平均形式 [[bost-type-slope-inequality]]，再由它得到 [[frame-theorem]] 与记账中的不等式 (A3)（[[seven-inequalities]]、[[bost-slope-idea]]）。

## 出处

- bost-1996（斜率不等式与超越论中的斜率方法）；Bost 2001，《Algebraic leaves of algebraic foliations over number fields》，Publ. Math. IHÉS 93；Stuhler 1976；Grayson 1984。
- paper-adriazola-route §3.2（Lemma 3.2、Theorem 3.3）与 §3.3（Proposition 3.4）；paper-rubinstein-zeta §I.7 的 (I.32)；paper-jaswal-zenodo §4.1。
- alpoge-lean-archive：`src/Formalism/LatticeSlopes/Statement.lean`（`SlopeInequality`，\(\mathbb Z\) 上 (ii) 除以秩的形式）；`src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/SlopeIneq.lean`（`slope_inequality_general`）。
- 数值用 Python 计算（\(H_3\) 的最大特征值 \(1.40832\) 用幂迭代）。
