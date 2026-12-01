## 陈述

设 \(E\) 是 CM 域，\(E^+\) 是其最大全实子域，\(c\) 是复共轭，\(\eta\) 是 \(E/E^+\) 的二次特征。设 \(\pi\) 是 \(\mathrm{GL}_n(\mathbb A_E)\) 的尖自守表示。\(\pi\) 称为**正则代数**的，如果 \(\pi_\infty\) 的无穷小特征与 \((\operatorname{Res}_{E/\mathbb Q}\mathrm{GL}_n)(\mathbb C)\) 的某个不可约代数表示的对偶相同，这个代数表示由权 \(a=(a_{\tau,1}\ge\dots\ge a_{\tau,n})_{\tau\colon E\to\mathbb C}\) 给出。\(\pi\) 称为**极化**的，如果有连续特征 \(\chi\colon\mathbb A_{E^+}^\times/(E^+)^\times\to\mathbb C^\times\)，在每个实位 \(v\) 处 \(\chi_v(-1)=(-1)^n\)，使
\[
\pi^c\cong\pi^\vee\otimes(\chi\circ N_{E/E^+}\circ\det).
\]
取素数 \(\ell\) 与同构 \(\iota\colon\bar{\mathbb Q}_\ell\cong\mathbb C\)，\(\varepsilon_\ell\) 是 \(\ell\) 进分圆特征。

定理（极化正则代数尖表示的 Galois 表示）。在上述假设下，存在连续半单表示 \(r=r_{\ell,\iota}(\pi)\colon G_E\to\mathrm{GL}_n(\bar{\mathbb Q}_\ell)\)，满足：

(a) 极化：\(r^c\cong r^\vee\otimes\varepsilon_\ell^{1-n}\,r_{\ell,\iota}(\chi)|_{G_E}\)；

(b) 在每个有限位 \(w\nmid\ell\)：\(\iota\,\mathrm{WD}(r|_{G_{E_w}})^{F\text{-ss}}\cong\operatorname{rec}_{E_w}\bigl(\pi_w\otimes|\det|^{(1-n)/2}\bigr)\)，含单值算子（[[weil-deligne-representations]]、[[local-langlands-gln]]）；

(c) 在每个位 \(w\mid\ell\)：\(r|_{G_{E_w}}\) 是潜半稳定的，对每个嵌入 \(\tau\colon E\to\bar{\mathbb Q}_\ell\)，Hodge–Tate 权是 \(\{a_{\iota\tau,j}+n-j:1\le j\le n\}\)（分圆特征的权为 \(-1\)）；\(\pi_w\) 不分歧时 \(r|_{G_{E_w}}\) 是晶体的；并且 \(D_{\mathrm{pst}}\) 给出的 Weil–Deligne 表示的 Frobenius 半单化同构于 \(\operatorname{rec}_{E_w}(\pi_w\otimes|\det|^{(1-n)/2})\)（[[de-rham-crystalline-semistable]]）；

(d) 纯性：每个有限位 \(w\) 处 \(\pi_w\) 是缓增的。

这条定理是分几步完成的：存在性先在有平方可积局部分量的情形得到，再推广到一般情形（偶数秩时一度带有一个轻微的正则性条件，后来去掉）；(b) 先在有平方可积位时得到，再在一般情形得到，包括单值算子；(c) 先在 \(\pi_w\) 有 Iwahori 不动向量时整理成这一形式，再在一般情形证明；(d) 也已证明。各步的出处见下。

### 模形式的情形

\(n=2\)、底域为 \(\mathbb Q\) 时，这就是 Eichler–Shimura 与 Deligne 的定理：权 \(k\ge2\)、水平 \(N\)、特征 \(\psi\) 的新形式 \(f=\sum a_nq^n\)（[[modular-forms]]）有二维表示 \(\rho_f\colon G_{\mathbb Q}\to\mathrm{GL}_2(\bar{\mathbb Q}_\ell)\)，在 \(N\ell\) 之外不分歧，\(\rho_f\) 在算术 Frobenius \(\operatorname{Frob}_p\) 上的特征多项式是 \(X^2-a_pX+\psi(p)p^{k-1}\)（约定同 [[l-adic-galois-representations]]：\(\chi_\ell(\operatorname{Frob}_p)=p\)）。\(k=2\) 时 \(\rho_f\) 出现在模曲线 Jacobi 簇的 Tate 模中；\(k>2\) 时出现在 Kuga–Sato 簇的上同调中（[[kuga-sato-varieties]]），Weil 猜想给出 Ramanujan 界 \(|a_p|\le2p^{(k-1)/2}\)。

### 整体互反

Fontaine–Mazur 与 Langlands 的猜想预言：数域 \(K\) 上 \(\mathrm{GL}_n(\mathbb A_K)\) 的正则代数尖表示，与 \(G_K\) 的几乎处处不分歧、在 \(\ell\) 上方 de Rham、Hodge–Tate 权互不相同的不可约 \(\ell\) 进表示一一对应。上面的定理是“自守到 Galois”这一方向在极化情形的完整形式；“Galois 到自守”的方向由自守性提升定理给出（[[r-equals-t]]）。

## 例子

椭圆曲线 \(E\colon y^2+y=x^3-x^2-10x-20\)（导子 \(11\)）对应权 \(2\) 的新形式 \(f=q\prod_{m\ge1}(1-q^m)^2(1-q^{11m})^2=q-2q^2-q^3+2q^4+q^5+\cdots\)。按算术 Frobenius 的约定，\(\rho_f\cong V_\ell E\)，\(\operatorname{Frob}_p\) 的特征多项式是 \(X^2-a_pX+p\)；它的对偶 \(H^1(E_{\bar{\mathbb Q}},\mathbb Q_\ell)\) 在几何 Frobenius 上有同一个特征多项式，定理中 \(r_{\ell,\iota}(\pi)\) 的标准归一化就是这一个（Hodge–Tate 权 \(0,1\)）。Eichler–Shimura 关系说 \(a_p=p+1-\#E(\mathbb F_p)\)。逐点计数：
\[
\#E(\mathbb F_2)=5,\ \#E(\mathbb F_3)=5,\ \#E(\mathbb F_5)=5,\ \#E(\mathbb F_7)=10,\ \#E(\mathbb F_{13})=10,
\]
给出 \(a_2=-2\)、\(a_3=-1\)、\(a_5=1\)、\(a_7=-2\)、\(a_{13}=4\)，与 \(f\) 的系数一致，也都满足 \(|a_p|\le2\sqrt p\)。在 \(p=11\) 处 \(E\) 有分裂乘法约化，\(\pi_{11}\) 是 Steinberg 表示的不分歧扭，(b) 在这里断言 \(N\ne0\)：这正是 [[weil-deligne-representations]] 中 Tate 曲线的计算。

## 在本问题中的作用

主线不引用这条定理，而是证明一个为定酉群写的较弱的类比。设 \(E\) 是带 Weil 数据的 CM 域，\(f\) 是秩 \(n\) 定酉群上权为 \(\kappa\) 的特征形式，Hecke 多项式为 \(P_w\)。则有连续表示 \(r\colon G_E\to\mathrm{GL}_n(\bar{\mathbb Q}_\ell)\)，迹形式非退化，对每个 \(\varepsilon>0\) 与大多数 Frobenius \(s\)，\(\det(X-r(s))\) 的系数与 \(\iota(P_w)\) 相差小于 \(\varepsilon\)；它的迹由 \(P\) 决定。在 \(f\) 有最大水平的位处，\(r\) 不分歧或是晶体的，Hodge–Tate 跳跃由 \(\kappa\) 给出；在分裂位处 Hecke 多项式零化几何 Frobenius；秩为一时 \(r\) 是代数 Hecke 特征的 \(\ell\) 进化身（[[galois-reps-definite-unitary]]）。与上面的定理相比，(b) 只剩“局部多项式零化”，它不必是特征多项式，也不构造 Weil–Deligne 表示；(a) 的极化在主线中单独证明为共轭自对偶的迹关系；(d) 不出现。证明不经过到 \(\mathrm{GL}_n\) 的基变换：签名 \((1,n-1)\) 的整 Kuga–Sato 模型在好的分裂位处有同余关系，经 Eichler–Shimura 的论证与晶体比较给出奇秩形式的表示；\(\ell\) 进极限与伪特征推广到一切形式；二次步与素数次基变换推广到一切带 Weil 数据的域；偶秩经过两次到秩 \(2n+1\) 的 theta 提升化到奇秩。这些表示用在第 61 章：提升的 Galois 表示、主求和项与共轭自对偶表示（[[lift-settings]]、[[main-summands]]、[[conjugate-self-dual]]）。

## 出处

- 存在性：Harris–Taylor 2001；Shin 2011；Chenevier–Harris 2013。局部–整体相容：Taylor–Yoshida 2007；Caraiani 2012（Duke Math. J.，\(\ell\ne p\) 与纯性）；Caraiani 2014（Algebra Number Theory，\(\ell=p\)）；Barnet-Lamb–Gee–Geraghty–Taylor 2014（Ann. of Math.，Thm 2.1.1 的整理与归一化）。
- 正则代数的定义：Clozel 1990。模形式：Deligne 1969（Bourbaki 报告）；Shimura 1971。整体互反的猜想：Fontaine–Mazur 1995；Clozel 1990。
- Lean（提交 `72fead10`）：`Lib/GaloisRep/Main/AttachedRepresentations.lean`（`New.GaloisRep.Attached`、`New.GaloisRep.Attached.trace_eq`）；`Lib/GaloisRep/Main/AllRanks.lean`（`New.GaloisRep.sphericalCompat_std`：每个正秩都有附随表示）；`New/Congruences/GaloisRepresentations/AttachedRepresentations.lean`（`New.Selmer.isConjSelfDual_of_attached`）。
- Liu，*The Rhythm of Primes*，附录 B.23，定理 B.36，第 480 页；§37，第 361 页。
