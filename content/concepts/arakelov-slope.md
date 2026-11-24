## 定义

设 \(\overline E\neq0\) 是数域 \(K\) 上秩为 \(r\) 的 Hermite 向量丛（[[hermitian-vector-bundles]]）。它的**斜率**（slope）是规范化次数除以秩：
\[
\widehat\mu(\overline E)=\frac{\widehat{\deg}\,\overline E}{n_K\,r}
\]
（[[arakelov-degree]]）；\(K=\mathbb Q\) 时就是 Euclid 格的 \(\widehat{\deg}/\operatorname{rk}\)（[[covolume-gram-determinant]]）。**最大斜率**与**最小斜率**是
\[
\widehat\mu_{\max}(\overline E)=\sup_{0\neq F\subset E}\widehat\mu(\overline F),\qquad\widehat\mu_{\min}(\overline E)=\inf_{F\subsetneq E\ \text{饱和}}\widehat\mu(\overline{E/F}),
\]
前者对一切非零子模取上确界（配以限制的度量），后者对一切真饱和子模的商丛取下确界（配以商度量）。\(\overline E\) 称为**半稳定的**（semistable），如果 \(\widehat\mu_{\max}(\overline E)=\widehat\mu(\overline E)\)。

命题。(a) \(\widehat\mu_{\max}(\overline E)\) 有限，并且被某个饱和子模取到。

(b) \(\widehat\mu_{\min}(\overline E)\le\widehat\mu(\overline E)\le\widehat\mu_{\max}(\overline E)\)。

(c) \(\widehat\mu_{\max}(\overline{E^\vee})=-\widehat\mu_{\min}(\overline E)\)，\(\widehat\mu_{\min}(\overline{E^\vee})=-\widehat\mu_{\max}(\overline E)\)。

(d) \(\widehat\mu_{\max}(\overline E)\le\theta\) 当且仅当每个非零子模 \(F\) 满足 \(\widehat{\deg}\,\overline F\le\theta\,n_K\operatorname{rk}F\)。正交直和的最大（最小）斜率是各项最大（最小）斜率的最大（最小）者。把一切 \(\|\cdot\|_\sigma\) 换成 \(e^{-t}\|\cdot\|_\sigma\)，三种斜率都增加 \(t\)。

## 证明

(a)：先设 \(K=\mathbb Q\)。子格换成它的饱和化，秩不变，次数不减（指数公式），所以只需看饱和子格。秩为 \(k\) 的子格 \(F\) 以 \(v_1,\dots,v_k\) 为基时，\(\widehat{\deg}\,\overline F=-\log\|v_1\wedge\dots\wedge v_k\|\)，而 \(v_1\wedge\dots\wedge v_k\) 是格 \(\Lambda^kE\) 的非零向量。格的非零向量的长度构成离散集，最小值 \(m_k>0\)，所以 \(\widehat\mu(\overline F)\le-\tfrac1k\log m_k\)，并且大于任一给定值的次数只有有限个。对 \(k=1,\dots,n\) 取最大即得。一般的 \(K\)：由 [[arakelov-degree]] (e)，\(\widehat{\deg}\,\overline F=\widehat{\deg}\,\pi_*\overline F+\tfrac{\operatorname{rk}F}2\log|d_K|\)，\(\mathcal O_K\) 子模也是 \(\pi_*E\) 的子格，归结为上面的情形。

(b)：取 \(F=E\) 得右边；取 \(F=0\) 得左边。

(c)：与 [[dual-lattice]] 的 (c) 相同：\(F\mapsto F^\perp=E^\vee\cap F_K^\perp\) 是饱和子模之间的一一对应，\(\overline{F^\perp}\cong(\overline{E/F})^\vee\)，再用 \(\widehat{\deg}\,\overline{G^\vee}=-\widehat{\deg}\,\overline G\)。

(d)：第一句是定义的改写。缩放：次数增加 \(n_Krt\)（[[arakelov-degree]] (e)），斜率增加 \(t\)，子丛与商丛同样。直和的论断用 Harder–Narasimhan 滤链最方便（[[harder-narasimhan-filtration]]）。∎

## 例子

\(E=\mathbb Ze_1\oplus\mathbb Z\,2e_2\subset\mathbb R^2\)：\(\widehat\mu(\overline E)=-\tfrac12\log2\)，\(\widehat\mu_{\max}=0\)（由 \(\mathbb Ze_1\) 取到），\(\widehat\mu_{\min}=-\log2\)（商 \(E/\mathbb Ze_1\) 由长为 \(2\) 的 \(2e_2\) 生成）。它不是半稳定的。

Gram 矩阵为 \(\begin{pmatrix}1&0.9\\0.9&1\end{pmatrix}\) 的格：\(\det=0.19\)，\(\widehat\mu=-\tfrac12\log\sqrt{0.19}\approx0.4152\)。最短向量 \(e_1-e_2\) 的长度是 \(\sqrt{0.2}\)，给出 \(\widehat\mu_{\max}=-\log\sqrt{0.2}\approx0.8047\)；对应的商的协体积是 \(\sqrt{0.19}/\sqrt{0.2}\approx0.9747\)，给出 \(\widehat\mu_{\min}\approx0.0256\)。

整系数一次多项式在 \(L^2(0,1)\) 中的格（[[euclidean-lattice]]）是半稳定的：\(\widehat\mu=\tfrac12\log(2\sqrt3)\approx0.6212\)，而秩 \(1\) 子格的斜率至多是最短向量给出的 \(-\log(1/\sqrt3)=\tfrac12\log3\approx0.5493\)。它的对偶的 Gram 矩阵是 \(H_2^{-1}=\begin{pmatrix}4&-6\\-6&12\end{pmatrix}\)，最短向量长 \(2\)，所以秩 \(1\) 子格的斜率至多 \(-\log2\approx-0.6931\)，小于对偶格的斜率 \(-0.6212\)：对偶也是半稳定的，与 (c) 一致。

## 在本问题中的作用

记账中的量大多是斜率：\(\mu^N_u\) 是词的格 \(N_u\) 的斜率，\(\mu^M_u\) 是基格的斜率，\(\mu^C\) 是目标 \(R^\vee\) 的斜率，(A2)、(A3)、(A4)、(A7) 是它们之间的不等式（[[seven-inequalities]]）。Bost 斜率不等式用最大斜率表述：单射 \(\varphi\colon E\to F\) 满足 \(\widehat\mu_{\max}(\overline E)\le\widehat\mu_{\max}(\overline F)+h(\varphi)\)；整数上的“可除性不超过大小”写成 \(e\log p\le\log\|T\|+\widehat\mu_{\max}(M)-\widehat\mu(L)\)（[[bost-slope-inequality]]、[[height-of-linear-map]]）。框架定理里，源格的最大斜率给出分散 \(u_*\)，目标格的最小斜率给出参数 \(H\) 的条件（[[frame-theorem]]）。

## 常见误区

规范化。路线的斜率 \(\mu\) 是这里的 \(\widehat\mu\) 的两倍，\(\mu_{\max}\)、\(\mu_{\min}\) 也是（[[normalised-slopes]]）。斜率不等式两边是齐次的，换规范化时只需把高度也加倍；但不齐次的常数会加倍，例如 [[minkowski-convex-body]] 推论 2 中的 \(\tfrac12\log n\) 在路线的规范化下变成 \(\log n\)。文献中也有不除以 \(n_K\) 的斜率 \(\widehat{\deg}/\operatorname{rk}\)。

最小斜率要用商丛定义，不能用子丛：子格 \(N\mathbb Zv\) 的斜率 \(-\log(N\|v\|)\) 随 \(N\) 趋于 \(-\infty\)。

## 出处

- Stuhler 1976；Grayson 1984（格的斜率与半稳定性）；Bost 1996；Gaudron 2008；Bost 2020（最大、最小斜率与对偶）。
- paper-adriazola-route §3.2（Lemma 3.2：\(\widehat\mu_{\max}\) 有限）。
- alpoge-lean-archive：`src/Formalism/LatticeSlopes/Statement.lean`（`slope`、`muMax`、`SlopeLeMuMax`、`MuMaxAttained`、`OrthSum`）；`src/Formalism/HarderNarasimhan/Statement.lean`（`muMax`、`muMin`、`MuChar`、`Duality`）；`src/Formalism/HarderNarasimhan/StatementPl.lean`（`muMaxDef`、`muMinDef`、`Twist`）。
