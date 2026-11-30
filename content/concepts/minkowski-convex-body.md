## 陈述

定理（Minkowski 凸体定理）。设 \(\Lambda\subset\mathbb R^n\) 是满秩格，\(\operatorname{covol}(\Lambda)\) 是它关于 Lebesgue 测度的协体积（[[covolume-gram-determinant]]）。设 \(C\subset\mathbb R^n\) 是可测的凸集，且关于原点对称（\(-C=C\)）。若
\[
\operatorname{vol}(C)>2^n\operatorname{covol}(\Lambda),
\]
则 \(C\) 含有 \(\Lambda\) 的非零点。若 \(C\) 还是紧的，条件 \(\operatorname{vol}(C)\ge2^n\operatorname{covol}(\Lambda)\) 就够了。

推论 1（短向量）。秩为 \(n\) 的 Euclid 格 \(\overline E\) 的最短非零向量长度 \(\lambda_1(\overline E)\) 满足
\[
\lambda_1(\overline E)\le2\Bigl(\frac{\operatorname{covol}(\overline E)}{\operatorname{vol}(B_n)}\Bigr)^{1/n},\qquad\operatorname{vol}(B_n)=\frac{\pi^{n/2}}{\Gamma(n/2+1)},
\]
其中 \(B_n\) 是单位球。

推论 2（最大斜率与最短向量）。对秩为 \(n\) 的 Euclid 格，
\[
-\log\lambda_1(\overline E)\;\le\;\widehat\mu_{\max}(\overline E)\;\le\;-\log\lambda_1(\overline E)+\tfrac12\log n ,
\]
其中 \(\widehat\mu_{\max}\) 是非零子格斜率的上确界（[[bost-slope-inequality]]）。

推论 3（数域）。设 \(K\) 是次数 \(n\) 的数域。每个理想类中都有整理想 \(\mathfrak a\) 满足
\[
N(\mathfrak a)\le\Bigl(\frac4\pi\Bigr)^{r_2}\frac{n!}{n^n}\sqrt{|d_K|}.
\]
因此类数有限（[[adeles-ideles]]）；又因左边至少为 \(1\)，\(\sqrt{|d_K|}\ge(\pi/4)^{r_2}n^n/n!\)，而 \(n\ge2\) 时右边大于 \(1\)，所以 \(K\neq\mathbb Q\) 时 \(|d_K|>1\)，即 \(\mathbb Q\) 的每个非平凡扩张都有分歧素数（[[discriminant-different]]）。

## 证明

先证 Blichfeldt 引理：若可测集 \(S\) 满足 \(\operatorname{vol}(S)>\operatorname{covol}(\Lambda)\)，则有 \(s\neq s'\in S\) 使 \(s-s'\in\Lambda\)。取基本区域 \(D\)，则 \(\operatorname{vol}(S)=\sum_{\lambda\in\Lambda}\operatorname{vol}\bigl(S\cap(D+\lambda)\bigr)\)。把每一块平移 \(-\lambda\) 放进 \(D\)，总体积超过 \(\operatorname{vol}(D)\)，所以有两块相交，交点给出所要的 \(s,s'\)。

对 \(S=\tfrac12C\) 用引理：\(\operatorname{vol}(S)=2^{-n}\operatorname{vol}(C)>\operatorname{covol}(\Lambda)\)，所以有 \(x\neq y\in\tfrac12C\)，\(x-y\in\Lambda\)。由对称性 \(-2y\in C\)，由凸性 \(x-y=\tfrac12(2x)+\tfrac12(-2y)\in C\)。紧的情形：对每个 \(\varepsilon>0\)，\((1+\varepsilon)C\) 含有非零格点；\(2C\) 中只有有限个格点，所以有一个格点属于所有 \((1+\varepsilon)C\)，从而属于 \(C\)。

推论 1：取半径为 \(r\) 的闭球，\(\operatorname{vol}(B_n)r^n=2^n\operatorname{covol}\)。

推论 2：下界来自最短向量 \(v\) 张成的秩 \(1\) 子格，它的斜率是 \(-\log\|v\|\)。上界：设 \(F\) 是秩为 \(k\) 的非零子格，它的非零向量长度都至少为 \(\lambda_1=\lambda_1(\overline E)\)。在 \(F_{\mathbb R}\cong\mathbb R^k\) 中，边长为 \(2\lambda_1/\sqrt k\) 的开立方体落在半径为 \(\lambda_1\) 的开球中，不含 \(F\) 的非零点；由定理，\((2\lambda_1/\sqrt k)^k\le2^k\operatorname{covol}(\overline F)\)。所以 \(\widehat\mu(\overline F)=-\tfrac1k\log\operatorname{covol}(\overline F)\le-\log\lambda_1+\tfrac12\log k\)，而 \(k\le n\)。

推论 3：\(a_n=(\pi/4)^{n/2}n^n/n!\) 满足 \(a_2=\pi/2>1\)，\(a_{n+1}/a_n=(\pi/4)^{1/2}(1+1/n)^n\ge\sqrt\pi>1\)，而 \((\pi/4)^{r_2}\ge(\pi/4)^{n/2}\)，这给出 \((\pi/4)^{r_2}n^n/n!>1\)。对分式理想 \(\mathfrak b\)，在 Minkowski 空间中取凸体 \(\{x:\sum_\sigma|x_\sigma|\le t\}\)，它的体积是 \(2^{r_1}(\pi/2)^{r_2}t^n/n!\)；\(\mathfrak b\) 的协体积是 \(2^{-r_2}N(\mathfrak b)\sqrt{|d_K|}\)。取 \(t\) 使定理适用，得非零 \(x\in\mathfrak b\)，由算术–几何平均不等式 \(|N(x)|\le(t/n)^n\)。把 \(\mathfrak b\) 取在 \(\mathfrak a^{-1}\) 的类中，\(x\mathfrak b^{-1}\) 就是所给类中范数不超过上界的整理想。∎

## 例子

六角格 \(A_2\)，\(\operatorname{covol}=\tfrac{\sqrt3}2\)。半径为 \(r\) 的圆盘在 \(\pi r^2\ge4\cdot\tfrac{\sqrt3}2=2\sqrt3\) 时必含非零格点，即 \(r\ge(2\sqrt3/\pi)^{1/2}\approx1.0501\)；实际上 \(\lambda_1=1\)。推论 2 给出 \(0\le\widehat\mu_{\max}(A_2)\le\tfrac12\log2\approx0.3466\)；实际值是 \(\widehat\mu(A_2)=\tfrac12\log\tfrac2{\sqrt3}\approx0.0719\)，因为秩 \(1\) 子格的斜率都不超过 \(-\log1=0\)。

二次域：\(n=2\)，\(r_2=1\) 时上界是 \(\tfrac2\pi\sqrt{|d_K|}\)。对 \(\mathbb Q(\sqrt{-7})\)，它约为 \(1.684<2\)，每个理想类含有范数为 \(1\) 的理想，所以类数为 \(1\)。对 \(\mathbb Q(\sqrt{-23})\)，它约为 \(3.053\)，所以类群由 \(2\) 与 \(3\) 之上的素理想生成；它们都不是主理想，类数是 \(3\)（[[quadratic-fields]]）。

## 在本问题中的作用

Minkowski 定理把“协体积小”变成“有短向量”，推论 2 则反过来用“没有短向量”控制最大斜率。这条路线在数域上证明了推论 2 的上界的一个形式：若 \(\mathcal O_K\) 格中每个非零向量在各复位上的范数的几何平均不小于 \(e^{-a}\)，则它的最大斜率（按路线的规范化）至多是 \(2a+\log\operatorname{rk}+\log|d_K|/n_K\)；系数 \(2\) 来自路线斜率是经典斜率的两倍，判别式项来自 \(\mathcal O_K\) 本身的协体积（[[normalised-slopes]]、[[discriminant-different]]）。框架定理中的分散 \(u_*\) 由源格最大斜率的这类上界控制（[[frame-theorem]]）。阿基米德侧的论证也用凸体定理寻找短向量（[[successive-minima]]）。

## 出处

- Cassels 1959；Neukirch 1999（凸体定理、Minkowski 界、判别式大于 \(1\)）。
- Mathlib：`MeasureTheory.exists_ne_zero_mem_lattice_of_measure_mul_two_pow_lt_measure`、`NumberField.abs_discr_gt_two`。
- alpoge-lean-archive：`src/Formalism/LatticeSlopes/Statement.lean`（`MuMaxLeMin`：推论 2 的上界）；`src/Formalism/MeanHeightDescent/MuMaxMinkowski.lean`（`MuMaxMinkowski`：数域上的形式）。
