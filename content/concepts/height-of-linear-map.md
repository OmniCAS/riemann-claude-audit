## 定义

设 \(\overline E\)、\(\overline F\) 是数域 \(K\) 上的 Hermite 向量丛（[[hermitian-vector-bundles]]），\(\varphi\colon E_K\to F_K\) 是非零的 \(K\) 线性映射。在每个有限位 \(\mathfrak p\) 处，格 \(E\) 给出 \(E\otimes K_{\mathfrak p}\) 上的范数
\[
\|x\|_{E,\mathfrak p}=\inf\{|a|_{\mathfrak p}:\ a\in K_{\mathfrak p}^\times,\ x\in a\,(E\otimes\mathcal O_{\mathfrak p})\},
\]
其中 \(|a|_{\mathfrak p}=N(\mathfrak p)^{-v_{\mathfrak p}(a)}\)（[[ring-of-integers]]）；它的单位球就是 \(E\otimes\mathcal O_{\mathfrak p}\)。\(\|\varphi\|_{\mathfrak p}\) 是相应的算子范数，于是 \(\|\varphi\|_{\mathfrak p}\le1\) 当且仅当 \(\varphi\) 把 \(E\otimes\mathcal O_{\mathfrak p}\) 映进 \(F\otimes\mathcal O_{\mathfrak p}\)，并且除有限个 \(\mathfrak p\) 外 \(\|\varphi\|_{\mathfrak p}=1\)。在每个嵌入 \(\sigma\) 处，\(\|\varphi\|_\sigma\) 是 \(\varphi_\sigma\colon E_\sigma\to F_\sigma\) 关于 Hermite 范数的算子范数。\(\varphi\) 的**高度**（height）是
\[
h(\varphi)=\frac1{n_K}\Bigl(\sum_{\mathfrak p}\log\|\varphi\|_{\mathfrak p}+\sum_{\sigma\colon K\to\mathbb C}\log\|\varphi\|_\sigma\Bigr),
\]
它的阿基米德部分是 \(h_\infty(\varphi)=\frac1{n_K}\sum_\sigma\log\|\varphi\|_\sigma\)。

命题。(a) 对 \(a\in K^\times\)，\(h(a\varphi)=h(\varphi)\)。

(b) \(h(\psi\circ\varphi)\le h(\psi)+h(\varphi)\)。

(c) 若 \(\varphi(E)\subset\mathfrak aF\)，\(\mathfrak a\) 是整理想，则 \(h(\varphi)\le h_\infty(\varphi)-\log N(\mathfrak a)/n_K\)。特别地，\(\varphi(E)\subset F\) 时 \(h(\varphi)\le h_\infty(\varphi)\)；\(\varphi(E)\subset p^eF\) 时 \(h(\varphi)\le h_\infty(\varphi)-e\log p\)。

(d) \(h(\varphi)\) 在基变换下不变。

与 [[bost-slope-inequality|Bost 斜率不等式]] \(\widehat\mu_{\max}(\overline E)\le\widehat\mu_{\max}(\overline F)+h(\varphi)\)（\(\varphi\) 单射）合起来，(c) 给出可除性与大小的比较：若 \(\varphi\) 单射且 \(\varphi(E)\subset p^eF\)，则
\[
e\log p\le h_\infty(\varphi)+\widehat\mu_{\max}(\overline F)-\widehat\mu_{\max}(\overline E).
\]

## 证明

(a)：在每个位处 \(\|a\varphi\|_v=|a|_v\|\varphi\|_v\)，所以只需乘积公式 \(\sum_{\mathfrak p}\log|a|_{\mathfrak p}+\sum_\sigma\log|\sigma(a)|=0\)。对 \(a\in\mathcal O_K\)，第一个和是 \(-\sum_{\mathfrak p}v_{\mathfrak p}(a)\log N(\mathfrak p)=-\log N(a\mathcal O_K)=-\log|N_{K/\mathbb Q}(a)|\)，第二个和是 \(\log\prod_\sigma|\sigma(a)|=\log|N_{K/\mathbb Q}(a)|\)；一般的 \(a\) 是两个整数之商。

(b)：每个位处的算子范数是次乘的。

(c)：若 \(x\in E\otimes\mathcal O_{\mathfrak p}\)，则 \(\varphi(x)\in\mathfrak a(F\otimes\mathcal O_{\mathfrak p})\)，所以 \(\|\varphi(x)\|_{F,\mathfrak p}\le N(\mathfrak p)^{-v_{\mathfrak p}(\mathfrak a)}\)，即 \(\sum_{\mathfrak p}\log\|\varphi\|_{\mathfrak p}\le-\log N(\mathfrak a)\)。对 \(\mathfrak a=p^e\mathcal O_K\)，\(N(\mathfrak a)=p^{en_K}\)。

(d)：扩域后每个位分裂为若干个位，局部次数之和等于扩张次数，与 \(n_K\) 的归一化抵消。∎

## 例子

\(K=\mathbb Q\)，\(E=F=\mathbb Z^2\) 配标准范数，\(\varphi=\operatorname{diag}(2,6)\)。\(\|\varphi\|_2=\max(|2|_2,|6|_2)=\tfrac12\)，\(\|\varphi\|_3=\max(|2|_3,|6|_3)=1\)，其余有限位为 \(1\)，\(\|\varphi\|_\infty=6\)。所以 \(h(\varphi)=\log6-\log2=\log3\)。这与 \(\varphi=2\cdot\operatorname{diag}(1,3)\) 和 \(h(\operatorname{diag}(1,3))=\log3\) 一致：标量因子 \(2\) 不改变高度。\(h_\infty(\varphi)=\log6\)，而 \(\varphi(E)\subset2F\)，(c) 给出 \(h\le\log6-\log2\)，等号成立。

\(K=\mathbb Q(i)\)，\(\varphi\) 是 \(\overline{\mathcal O}_K\) 上乘以 \(2+i\)。有限位中只有 \(\mathfrak p=(2+i)\) 处 \(\|\varphi\|_{\mathfrak p}=\tfrac15\)；两个嵌入处 \(\|\varphi\|_\sigma=\sqrt5\)。于是 \(h(\varphi)=\tfrac12(-\log5+2\log\sqrt5)=0\)，\(h_\infty(\varphi)=\tfrac12\log5\)。\(\varphi(\mathcal O_K)\subset(2+i)\mathcal O_K\)，(c) 给出 \(h\le\tfrac12\log5-\tfrac12\log5=0\)，也取等号：可除性恰好抵消了阿基米德大小。

## 在本问题中的作用

路线的高度只用阿基米德位。在全复数域上，它定义为 \(\frac1{|P|}\sum_{v\in P}\log\|\varphi\|_v^2\)，\(P\) 是复位的集合；因为每个复位对应两个嵌入，而 \(n_K=2|P|\)，它恰好是 \(2h_\infty(\varphi)\)，与路线斜率是 Bost 斜率两倍的规范化相配（[[normalised-slopes]]）。路线把斜率不等式用于把格 \(A\) 映进格 \(B\) 的映射，这时有限位的贡献不超过 \(0\)，可以略去（(c)）；有限位的可除性不放进高度，而是放进源格：把 \(\Lambda_u\) 放大成 \(N_u\)，增加的是斜率（[[arakelov-degree]]、[[seven-inequalities]]）。由此得到的各位平均的不等式是 [[bost-type-slope-inequality]]，它的多映射形式是框架定理（[[frame-theorem]]）。周期映射的高度沿提升链只按加法增长，这是阿基米德侧的主要估计（[[period-map-height]]）。

## 出处

- Bost 1996；Bost 2001；Chambert-Loir 2002（线性映射的高度与斜率方法）；Gaudron 2008。
- paper-adriazola-route §3.2（整数上的斜率不等式）、§4.3（周期配对的高度）。
- alpoge-lean-archive：`src/Formalism/HarderNarasimhan/StatementPl.lean`（`opNormAt`、`htMap`、`HtImage`、`SlopeIneqMean`）。
