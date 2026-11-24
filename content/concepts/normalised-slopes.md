## 定义

这一节固定这条路线所用的斜率、高度与 Harder–Narasimhan 理论的规范化。结论是：路线的斜率与映射的高度恰好是 Bost 规范化的两倍，因为它们用平方范数来量大小。

### Euclid 空间中的不变量

设 \(E\) 是有限维实内积空间，\(\Lambda\subset E\) 是加法子群。若 \(\Lambda\) 离散，取它的一组 \(\mathbb Z\) 基 \(e_1,\dots,e_k\)，令协体积 \(\operatorname{covol}(\Lambda)=\det(\langle e_i,e_j\rangle)^{1/2}\)（[[covolume-gram-determinant]]），\(\operatorname{rk}\Lambda=k\)，次数与斜率为
\[
\deg\Lambda=-\log\operatorname{covol}(\Lambda),\qquad\operatorname{slope}(\Lambda)=\frac{\deg\Lambda}{\operatorname{rk}\Lambda} .
\]
\(\mu_{\max}(\Lambda)\) 是非零子群的斜率的上确界；子群 \(\Lambda'\subset\Lambda\) 称为饱和的，如果 \(\Lambda\cap\operatorname{span}_{\mathbb R}\Lambda'=\Lambda'\)（[[covolume-gram-determinant]]），此时商 \(\Lambda/\Lambda'\) 实现为 \(\Lambda\) 在 \((\operatorname{span}\Lambda')^\perp\) 上的正交投影；\(\mu_{\min}(\Lambda)\) 是这些商（\(\Lambda'\neq\Lambda\)）的斜率的下确界。零子群的协体积约定为 1。

### 数域上的规范化

设 \(K\) 是全复数域，\(n_K=[K:\mathbb Q]\)，\(P\) 是无穷位的集合，\(V\) 带基与框架 \(X\)，\(\rho_X\) 是实现（[[hermitian-frames-realisation]]）。对有限生成的 \(\mathcal O_K\) 子模 \(N\)，\(\operatorname{slope}_\rho(N)\) 是 \(\rho_X(N)\) 的斜率；\(\mu_{\max}\)、\(\mu_{\min}\) 中的子模与商都取 \(\mathcal O_K\) 子模。

定义 1。\(N\) 的**规范化斜率**（normalised slope）是
\[
\mu(N)=2\operatorname{slope}_\rho(N)-\log2+\frac{\log|d_K|}{n_K},
\]
\(\mu_{\max}(N)\)、\(\mu_{\min}(N)\) 用同样的仿射变换定义。对带框架的空间之间的 \(K\) 线性映射 \(\varphi\colon V\to W\)，其**高度**是
\[
h(\varphi)=\frac1{|P|}\sum_{v\in P}\log\|\varphi\|_v^2 ,
\]
\(\|\varphi\|_v\) 是 \(v\) 处两个范数之间的算子范数。

命题 1。设 \(r\) 是 \(N\) 的 \(K\) 秩，\(\bar N\) 是以 \(\|\cdot\|_v\)（在 \(\sigma_v\) 与 \(\bar\sigma_v\) 处）为度量的 Hermite \(\mathcal O_K\) 模，\(\widehat\mu(\bar N)=\widehat\deg\,\bar N/(n_Kr)\) 是它的 Bost 规范化斜率（[[arakelov-slope]]），\(h_\infty(\varphi)=\frac1{n_K}\sum_{\sigma}\log\|\varphi\|_\sigma\) 是 Bost 高度的阿基米德部分（[[height-of-linear-map]]）。则
\[
\mu(N)=2\,\widehat\mu(\bar N),\qquad \mu_{\max}(N)=2\,\widehat\mu_{\max}(\bar N),\qquad h(\varphi)=2\,h_\infty(\varphi).
\]

证明。把 \(N\) 看作 \(E=N\otimes_{\mathbb Z}\mathbb R\) 中的格，内积取 \(\sum_\sigma\langle\cdot,\cdot\rangle_\sigma\)，对全部 \(n_K\) 个嵌入求和。Arakelov 次数与这个协体积的关系是 \(\widehat\deg\,\bar N=-\log\operatorname{covol}+\tfrac r2\log|d_K|\)（对 \(N=\mathcal O_K\)，Minkowski 的计算给出协体积 \(\sqrt{|d_K|}\)，两边都是 0；一般情形由行列式化为秩 1）。实现只对每个复位算一次，\(\|\rho(x)\|^2=\tfrac12\sum_\sigma\|x\|_\sigma^2\)，所以 \(\rho(N)\) 的协体积是上面的 \(2^{-n_Kr/2}\) 倍，
\[
\operatorname{slope}_\rho(N)=\frac{\widehat\deg\,\bar N}{n_Kr}-\frac{\log|d_K|}{2n_K}+\frac{\log2}2 .
\]
乘以 2，加上 \(-\log2+\log|d_K|/n_K\)，得 \(\mu=2\widehat\mu\)。子模取遍同一族，故 \(\mu_{\max}\)、\(\mu_{\min}\) 同理。高度：\(\sum_\sigma\log\|\varphi\|_\sigma=2\sum_{v\in P}\log\|\varphi\|_v\)，\(n_K=2|P|\)。

特别地，标准框架下 \(\mu(\mathcal O_K)=0\)；对整理想 \(\mathfrak a\)，\(\mu(\mathfrak a)=-2\log N\mathfrak a/n_K\)。把所有框架换成 \(c_vX_v\)，\(\mu\)、\(\mu_{\max}\)、\(\mu_{\min}\) 都加上 \(\frac2{|P|}\sum_v\log c_v\)。

### 这个规范化下的 Harder–Narasimhan 理论

\(\mu\) 是 \(\operatorname{slope}_\rho\) 的仿射函数，所以经典理论（[[harder-narasimhan-filtration]]）原样成立。路线用到的是下面几条。

命题 2。设 \(L\) 是有限生成的 \(\mathcal O_K\) 模，\(A,B\subset L\) 是子模，\(\deg\)、\(\operatorname{rk}\) 与 (a)–(d) 中的斜率都指 \(\rho(\cdot)\) 的次数、\(\mathbb Z\) 秩与斜率；换成规范化斜率只需作同一个仿射变换。

(a) 超模性：\(\operatorname{rk}(A+B)+\operatorname{rk}(A\cap B)=\operatorname{rk}A+\operatorname{rk}B\)，\(\deg A+\deg B\le\deg(A+B)+\deg(A\cap B)\)。

(b) 刻画：\(\mu_{\max}(L)\le\theta\) 当且仅当对一切 \(N\subset L\) 有 \(\deg N\le\theta\operatorname{rk}N\)；\(\theta\le\mu_{\min}(L)\) 当且仅当对一切 \(N\subset L\) 有 \(\theta(\operatorname{rk}L-\operatorname{rk}N)\le\deg L-\deg N\)；\(\mu_{\max}\) 被某个饱和子模达到；\(\mu_{\min}\le\mu\le\mu_{\max}\)。

(c) 台阶：令 \(L_\theta\) 为所有满足 \(\mu_{\min}(N)\ge\theta\) 的非零子模 \(N\) 之和。则 \(L_\theta\) 饱和，\(\mu_{\min}(L_\theta)\ge\theta\)，包含每个这样的 \(N\)；\(\theta\) 变化时，\(L_\theta\) 跑遍 Harder–Narasimhan 滤链的各项。

(d) 斜率序列：把每个 Harder–Narasimhan 商的斜率按它的 \(\mathbb Z\) 秩重复，得到递减序列 \(\mu_1\ge\cdots\ge\mu_t\)，\(t=\operatorname{rk}\rho(L)=n_K\operatorname{rk}_KL\)，\(\mu_1=\mu_{\max}\)，\(\mu_t=\mu_{\min}\)，\(\sum_j\mu_j=\deg L\)，并且每个子模满足 \(\deg N\le\mu_1+\cdots+\mu_{\operatorname{rk}N}\)（多边形不等式）。这是实现上的约定；[[harder-narasimhan-filtration]] 按 \(\mathcal O_K\) 秩重复，序列有 \(\operatorname{rk}_KL\) 项，和是 \(\widehat\deg\,\bar L/n_K\)。两种约定不要混用。

(e) 对偶与直和（用规范化斜率）：对偶模 \(L^\vee=\operatorname{Hom}_{\mathcal O_K}(L,\mathcal O_K)\) 带对偶度量时满足 \(\mu_{\max}(L^\vee)=-\mu_{\min}(L)\)；正交直和满足 \(\mu_{\max}(A\oplus B)=\max\)、\(\mu_{\min}(A\oplus B)=\min\)。

证明。(a) 秩的等式是线性代数。令 \(U=\operatorname{span}_{\mathbb R}\rho(B)\)，\(\pi\) 为到 \(U^\perp\) 的正交投影。次数沿饱和子模与商可加（Gram–Schmidt），商取到子模张成空间的正交补的投影。\((A+B)\cap U\) 在 \(A+B\) 中饱和，张成 \(U\)，所以 \(\deg(A+B)=\deg\bigl((A+B)\cap U\bigr)+\deg\pi(A+B)\)，而 \(\pi(A+B)=\pi(A)\)。对 \(A\)，商要投影到 \(W^\perp\)，\(W=\operatorname{span}(A\cap U)\subset U\)；记 \(\pi_W\) 为到 \(W^\perp\) 的正交投影，则 \(\deg A=\deg(A\cap U)+\deg\pi_W(A)\)。因为 \(U^\perp\subset W^\perp\)，\(\pi=\pi\circ\pi_W\)；\(A\) 中被 \(\pi\) 消去的恰是 \(A\cap U\)，它已被 \(\pi_W\) 消去，所以 \(\pi\) 在 \(\pi_W(A)\) 上是单射。投影不增加长度，故 \(\operatorname{covol}\pi(A)\le\operatorname{covol}\pi_W(A)\)，即 \(\deg\pi(A)\ge\deg\pi_W(A)\)。（在 \(L=\mathbb Z^2\)，\(B=\mathbb Ze_1\)，\(A=\mathbb Z(1,1)\) 时这里是严格不等式：\(\deg A=-\log\sqrt2\)，\(\deg\pi(A)=0\)。）于是
\[
\deg(A+B)-\deg A\ge\deg\bigl((A+B)\cap U\bigr)-\deg(A\cap U).
\]
\(\rho(L)\) 离散而 \(\rho(B)\) 在 \(U\) 中满秩，所以 \(L\cap U\) 的每个元素都有倍数落在 \(B\) 中；因此 \(A\cap U\) 与 \(A\cap B\) 同秩，\((A+B)\cap U\) 与 \(B\) 同秩，同秩的格之间次数相差指数的对数。包含映射诱导单射 \((A\cap U)/(A\cap B)\to((A+B)\cap U)/B\)，所以 \(\deg(A\cap U)-\deg(A\cap B)\le\deg((A+B)\cap U)-\deg B\)。两式相加即得。(b)–(d) 由 (a) 按经典的方式推出：(a) 说明两个满足 \(\mu_{\min}\ge\theta\) 的子模之和仍满足它，这给出 (c)，(d) 是 (c) 的计数形式。(e) 的对偶部分不来自 (a)：对饱和子模 \(N\subset L\)，\((L/N)^\vee\) 是 \(L^\vee\) 的饱和子模，\(L^\vee\) 的饱和子模都这样得到，并且在对偶度量下 \(\widehat\deg\,\overline{E^\vee}=-\widehat\deg\,\bar E\)；所以 \(L^\vee\) 的子模的斜率恰是 \(L\) 的商的斜率变号。这一步要用 Bost 的规范化：\(\operatorname{slope}_\rho\) 的常数项在对偶下不变号。直和部分：\(\ge\) 是显然的；对 \(N\subset A\oplus B\)，同上，到 \(B\) 的正交投影不增加长度，\(\deg N\le\deg(N\cap A)+\deg\pi_B(N)\)，右边至多是两部分的秩分别乘以 \(\mu_{\max}(A)\)、\(\mu_{\max}(B)\)；\(\mu_{\min}\) 由对偶得到。

## 例子

\(K=\mathbb Q(\sqrt{-5})\)，\(n_K=2\)，\(|d_K|=20\)。由[[hermitian-frames-realisation]]的例子，\(\operatorname{covol}\rho(\mathcal O_K)=\sqrt5\)，所以 \(\operatorname{slope}_\rho=-\tfrac12\log\sqrt5\)，\(\mu(\mathcal O_K)=-\log\sqrt5-\log2+\tfrac12\log20=0\)。对 \(\mathfrak p=(2,1+\sqrt{-5})\)，协体积 \(2\sqrt5\)，\(\mu(\mathfrak p)=-\log(2\sqrt5)-\log2+\tfrac12\log20=-\log2\)，正是 Bost 斜率 \(-\tfrac12\log N\mathfrak p\) 的两倍。

Harder–Narasimhan 滤链的一个例子：\(\mathbb R^2\) 中的格 \(L=\mathbb Ze_0+\mathbb Z\cdot2e_1\)。子格 \(\mathbb Ze_0\) 的斜率是 0，\(L\) 的斜率是 \(-\tfrac12\log2\)，商 \(L/\mathbb Ze_0\) 是 \(\mathbb Z\cdot2e_1\)，斜率 \(-\log2\)。所以滤链是 \(0\subset\mathbb Ze_0\subset L\)，斜率序列 \((0,-\log2)\)，和为次数 \(\deg L=-\log2\)；\(\mu_{\max}=0\)，\(\mu_{\min}=-\log2\)。台阶 \(L_\theta\) 在 \(-\log2<\theta\le0\) 时是 \(\mathbb Ze_0\)，在 \(\theta\le-\log2\) 时是 \(L\)。

小格的斜率与斜率不等式的数值核对见[计算一栏](#/computations?at=bost-slopes)。

## 在本问题中的作用

[链的记账](#/book/part-chain)的不等式 (A1)–(A7) 与 [[frame-theorem]] 都用这里的单位陈述（[[seven-inequalities]]）。用平方范数的原因在大小一侧：Taylor 系数的大小由 Gauss 范数的平方 \(\|z^a\|^2=a!\) 量出（[[bost-slope-idea]]），比较的是 \(2e\log p\) 与 \(\log\|T\|^2\)。同一个因子 2 出现在局部项里：有限位 \(w\) 处的指数 \(y\) 对斜率的贡献是 \(2\ell_we_wy\)，\(\ell_w=\log N(w)/n_K\)（[[slope-modification-finite-places]]）。框架定理的证明对源格的 Harder–Narasimhan 斜率做 Markov 不等式，再把每一段送进目标格的相应台阶，用到的正是命题 2 的 (c)(d) 与 [[bost-type-slope-inequality]]。

## 常见误区

与文献比较时要除以 2：这里的 \(\mu\) 与 \(h\) 是 Bost 的 \(\widehat\mu\) 与阿基米德高度的两倍，但 \(\operatorname{slope}_\rho\) 与两者都不同，它还差一个依赖于 \(d_K\) 的常数。\(\mu_{\max}\) 取的是 \(\mathcal O_K\) 子模的上确界；把 \(\rho(N)\) 只看作 \(\mathbb Z\) 格时，子格更多，上确界可能更大。

## 出处

- bost-1996；Bost 2001（规范化的次数、斜率与高度）；Stuhler 1976；Grayson 1984（格的 Harder–Narasimhan 理论）。
- paper-jaswal-zenodo §4.1（代码用平方范数计算斜率，\(\mu=2\widehat\mu\)）；paper-rubinstein-zeta §I.7（(I.32) 在平方范数下加倍）。
- alpoge-lean-archive：`src/Formalism/LatticeSlopes/Statement.lean`（`covol`、`deg`、`slope`、`muMax`、`IsSaturated`、`quot`）；`src/Formalism/HarderNarasimhan/Statement.lean`（`muMin`、`hnStep`、`slopeList`、`DegSupermod`、`MuChar`、`HNStep`、`HNSlopes`、`HNExtreme`、`HNSum`、`Example`；`Duality` 是 \(\mathbb Z\) 格的对偶）；`src/Formalism/HarderNarasimhan/StatementPl.lean`（`muDef`、`muMaxDef`、`muMinDef`、`htMap`、`ht`、`size`、`SizeMu`、`Twist`）；`src/Formalism/LocalRingCardinality/DataArith.lean`（`HLat`、`lw`，以及 \(\mathcal O_K\) 层面的对偶陈述 `bridge_dual_mu`）。
