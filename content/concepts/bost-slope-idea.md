## 内容

**公告第 13 条（10-06）.** 这一条只有“Bost 斜率不等式”几个字 {{status:unverified}}。它是时间线中在代码里有明确对应的少数几条之一。

**经典的不等式.** 一个 Euclid 格 \(\bar E=(E,\|\cdot\|)\) 是秩 \(n\ge1\) 的自由 \(\mathbb Z\) 模连同 \(E\otimes\mathbb R\) 上的 Euclid 范数。记
\[
\widehat{\deg}\,\bar E=-\log\operatorname{covol}(\bar E),\qquad\hat\mu(\bar E)=\frac{\widehat{\deg}\,\bar E}{n},\qquad\hat\mu_{\max}(\bar E)=\sup_{0\neq E'\subset E}\hat\mu(\bar E'),
\]
\(\hat\mu_{\min}\) 类似地对商格取下确界（[[arakelov-slope]]）。[[bost-slope-inequality|Bost 斜率不等式]]说：若 \(\varphi\colon E\to F\) 是单射，则
\[
\hat\mu_{\max}(\bar E)\le\hat\mu_{\max}(\bar F)+\log\|\varphi\| .
\]
在数域 \(K\) 的整数环上的厄米格之间，它的形式相同，只是 \(\log\|\varphi\|\) 换成映射的高度 \(h(\varphi)=\frac1{[K:\mathbb Q]}\sum_v\log\|\varphi\|_v\)，和遍历一切位；有限位 \(v\) 处的 \(\log\|\varphi\|_v\) 就是可除性（\(\varphi\) 被 \(p^e\) 整除时它不超过 \(-e\log p\)）。带滤过的形式把 \(E\) 按 \(\varphi\) 的“消失阶”分层，逐层应用，这就是超越论证中“零点数不超过极点数”的形式。主线论文 §3.2 对 \(\mathbb Z\) 上的格完整证明了 \(\widehat{\deg}\,\bar E\le n\,\hat\mu_{\max}(\bar F)+\log\|\Lambda^n\varphi\|\le n\bigl(\hat\mu_{\max}(\bar F)+\log\|\varphi\|\bigr)\) 与滤过形式；数域上的证明它没有写出 {{status:paper}}。

**在开发中.** 本站读过归档 `src/Formalism/HarderNarasimhan/` 中的三条陈述 {{status:code-review}}：

- `SlopeIneq`：对 Euclid 格之间、算子范数不超过 \(C\) 的映射 \(\varphi\neq0\)，\(\mu_{\min}(L)-\log C\le\mu_{\min}(\varphi(L))\) 且 \(\mu_{\min}(L)\le\mu_{\max}(M)+\log C\)；若 \(\varphi\) 单射，还有 \(\mu_{\max}(L)\le\mu_{\max}(M)+\log C\)。由 `slope_inequality_general` 证明。
- `SlopeIneqMean`：在全复数域 \(K\) 上，格带有每个无穷位处的可逆“框架”矩阵，映射的高度取各无穷位平均 \(h(\varphi)=\frac1{n_{\mathrm{Pl}}}\sum_v\log\|\varphi\|_v^2\)，归一化斜率是 \(2\mu-\log2+\log|d_K|/[K:\mathbb Q]\)；结论是同样三条不等式的各位平均形式。由 `slope_inequality_mean` 证明。
- `HtImage`（[[image-height|像高度不等式]]）：\(A\cap\ker\varphi\) 在 \(A\) 中饱和，且像的高度不超过 \(\prod_v\|\varphi\|_v^{2\operatorname{rk}\varphi(A)}\) 乘以 \(A\) 对 \(A\cap\ker\varphi\) 的商高度。由 `height_image_formula` 证明。

这些 Lean 证明由第三方的整体核验覆盖 {{status:third-party}}。代码地图导读说第 13 条对应的就是 `slope_inequality_general`，即 Bost 的经典不等式；余体积界中另用一条单独的陈述 {{status:unverified}}。主线论文说，链的假设 (A3) 是斜率理论的一个“框架定理”（[[frame-theorem]]），它的外部边界是 Harder–Narasimhan 滤过与 Bost 斜率不等式；高度下界中还用到一条“Bost 型”的 Lie 代数斜率界，尚未与印刷文献对上 {{status:unverified}}。

## 直观理解

这是格的“零点数不超过极点数”：一个短向量很多（次数大）的格，单射到一个没有短向量的格里，映射的范数就不能小；若映射还在某些素数处高度可除（有限位的范数小），它的阿基米德范数就必须更大。背后是乘积公式：对非零整数 \(k\)，\(\sum_v\log|k|_v=0\)，即 \(\log|k|=\sum_pv_p(k)\log p\ge0\)。斜率不等式把这句话从一个数推广到格之间的映射，于是“可除性不超过大小”（[[divisibility-versus-size]]）可以对一族数同时使用，误差按秩平均，而不是对每个素数取整一次。

**在超越论中的用法.** Bost 的斜率方法是这样用它的：\(E\) 是辅助多项式的格，算术 Riemann–Roch 保证它的次数大（有许多范数小的元素）；\(\varphi\) 是在所研究的点处求值，按消失阶的滤过把 \(\varphi\) 拆成各阶 Taylor 系数 \(\varphi_i\)；Schwarz 引理使高阶的 \(\|\varphi_i\|\) 变小。滤过形式的不等式就是“零点数不超过极点数”，而 \(\|\varphi_i\|\) 随 \(i\) 变小，正是数域上“重数”的形式（[[bost-method-transcendence]]）。主线论文 §3.2 把这一对应与 Stepanov 证明的五步逐条对上：格 \(E\) 对应辅助空间，求值映射对应辅助函数，滤过对应消失阶，不等式对应第 4 步 {{status:paper}}。路线的问题在于，整数上的素数和需要在每个素数处都有这样的“重数”，而超越论中的 Schwarz 引理只在阿基米德位处起作用；按路线的设想，提升的链就是要在有限位处补上这种“重数”（[[iterated-lifts-multiplicity-idea]]）。

## 例子

**秩 1.** 取 \(E=\mathbb Z\)，\(\|1\|=r\)，于是 \(\widehat{\deg}\,\bar E=-\log r\)；取 \(F=\mathbb Z\) 带标准范数，\(\hat\mu_{\max}(\bar F)=0\)；令 \(\varphi(1)=k\neq0\)，\(\|\varphi\|=|k|/r\)。不等式读作
\[
-\log r\le0+\log\frac{|k|}r\iff|k|\ge1 ,
\]
正是“非零整数的绝对值至少为 1”。若再知道 \(p^e\mid k\)，有限位的贡献 \(-e\log p\) 进入高度，得到 \(e\log p\le\log|k|\)：可除性不超过大小。

**Hilbert 矩阵，\(n=2\).** 取 \(E\) 为次数小于 2 的整系数多项式，范数取 \(L^2(0,1)\)。Gram 矩阵是 \(H_2=\begin{pmatrix}1&1/2\\1/2&1/3\end{pmatrix}\)，\(\det H_2=\tfrac1{12}\)，所以 \(\widehat{\deg}\,\bar E=\tfrac12\log12\approx1.2425\)。令 \(\varphi(P)=\bigl(6\int_0^1P,\ 6\int_0^1xP\bigr)\in\mathbb Z^2\)，矩阵是 \(6H_2\)，\(\operatorname{covol}\varphi(E)=36/12=3\)，所以 \(\log\|\Lambda^2\varphi\|=\log3+\tfrac12\log12\approx2.3411\)。不等式 \(1.2425\le2\cdot0+2.3411\) 成立；它等价于整数 \(6^2\det H_2=3\ge1\)，也就是 \(2\psi(3)=2\log6\ge\log12\)。对一般的 \(n\)，同一论证给出 Chebyshev 的下界 \(\psi(N)\ge(\log2)N-O(1)\)（主线论文 Proposition 3.4）。

## 在本问题中的作用

第二部的[格的斜率与 Bost 斜率不等式](#/book/o-slopes)一章讲经典的不等式及其在超越论中的用法（[[bost-method-transcendence]]）。在链的簿记中，斜率不等式是把“可除性”与“大小”放进同一个不等式的工具：周期配对 \(B_u\colon N_u\to R^\vee\) 的整性与高度界给出 (A3)、(A4)，乘积公式迫使有限位的增益——也就是素数和——不超过阿基米德的大小（[[seven-inequalities]]）。一个映射只控制目标的最大斜率，而所需的是平均斜率；开发因此用许多映射与近正交性，经由框架定理控制平均斜率（第五部）。有限位处修改格的效应见[[slope-modification-finite-places]]，开发中带框架的形式见[[bost-type-slope-inequality]]。

## 常见误区

- **以为斜率不等式本身给出重数.** 单独一次使用是“重数为一”的论证，只给 Chebyshev 型的界；重数来自滤过形式中的高阶 Taylor 系数，或者在这条路线里来自提升的链。
- **忽略归一化.** 归档用平方范数计算斜率，归一化斜率是 \(2\mu-\log2+\log|d_K|/[K:\mathbb Q]\)，与 Bost 的 \(\hat\mu\) 差一个因子 2 与一个常数。
- **以为开发证明了数域上 Bost 不等式的全部一般形式.** 开发证明的是带无穷位框架的各位平均形式与 Euclid 格的形式；主线论文也没有写出数域上的证明。

## 出处

- 公告（alpoge-remark）第 4 页，时间线第 13 条。
- 主线论文（paper-adriazola-route）§3.2（Lemma 3.2、Theorem 3.3：\(\mathbb Z\) 上的斜率不等式及其与 Stepanov 第 4 步的对应）、§3.3 Proposition 3.4、§4.6（余体积界中的 Bost 型斜率界）、§10（框架定理 `FrameF` 的形式）、§11（外部边界）。
- 代码地图导读（paper-jaswal-zenodo）§4.1（\(\mu=2\hat\mu\)，`slope_inequality_general` 对应 Bost 的 Prop. 4.3(1)）、§7 Table 3 第 13 条。
- 归档：`src/Formalism/HarderNarasimhan/Statement.lean`（`SlopeIneq`）、`src/Formalism/HarderNarasimhan/StatementPl.lean`（`SlopeIneqMean`、`HtImage`、`htMap`、`muDef`）、`src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/SlopeIneq.lean`（`slope_inequality_general`）、`src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/SlopeIneqMean.lean`（`slope_inequality_mean`）、`src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/HtImage.lean`（`height_image_formula`），本站读过。
- Bost 1996（斜率不等式与斜率方法）。
