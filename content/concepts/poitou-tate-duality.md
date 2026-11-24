## 陈述

记号。\(M\) 是有限的离散 Galois 模，\(M^\vee(1)=\operatorname{Hom}(M,\mu)\) 是它的 Cartier 对偶（\(\mu\) 为全体单位根），\(A^\vee=\operatorname{Hom}(A,\mathbb Q/\mathbb Z)\) 是 Pontryagin 对偶。上同调是连续上同调（[[continuous-group-cohomology]]）。

### 局部

设 \(F\) 是 \(\mathbb Q_p\) 的有限扩张，\(G_F\) 是它的绝对 Galois 群，\(I\subset G_F\) 是惯性群。

定理 1（局部 Tate 对偶）。\(H^n(F,M)\) 都有限，\(n\ge3\) 时为零；杯积与不变量 \(H^2(F,\mu)\cong\mathbb Q/\mathbb Z\) 给出完美配对
\[
H^n(F,M)\times H^{2-n}(F,M^\vee(1))\to\mathbb Q/\mathbb Z\qquad(0\le n\le2).
\]

定理 2（局部 Euler 示性数）。\(\dfrac{\#H^0(F,M)\,\#H^2(F,M)}{\#H^1(F,M)}=|\#M|_F\)，其中 \(|\cdot|_F\) 是 \(F\) 的规范化绝对值；特别地，\(p\nmid\#M\) 时这个比值是 \(1\)。

定理 3（不分歧正交性）。设 \(p\nmid\#M\)，\(I\) 在 \(M\) 上平凡。令 \(H^1_{\mathrm{ur}}(F,M)=\ker\bigl(H^1(F,M)\to H^1(I,M)\bigr)\)。则在定理 1 的配对下，\(H^1_{\mathrm{ur}}(F,M)\) 与 \(H^1_{\mathrm{ur}}(F,M^\vee(1))\) 互为零化子。

### 整体

设 \(K\) 是数域，\(S\) 是 \(K\) 的有限的位集合，包含无穷位与 \(\#M\) 的素因子上方的位，\(G_{K,S}\) 是 \(K\) 在 \(S\) 之外不分歧的极大扩张的 Galois 群，\(M\) 是 \(G_{K,S}\) 模。对 \(n=1,2\)，令
\[
\text{Ш}^n(K,S,M)=\ker\Bigl(H^n(G_{K,S},M)\to\prod_{v\in S}H^n(K_v,M)\Bigr)
\]
（实位 \(v\) 处用 Tate 修正的上同调；\(\#M\) 为奇数时实位与复位的项都是零）。

定理 4（整体有限性与 Euler 示性数）。\(H^n(G_{K,S},M)\) 有限，并且
\[
\frac{\#H^0(G_{K,S},M)\,\#H^2(G_{K,S},M)}{\#H^1(G_{K,S},M)}=\prod_{v\mid\infty}\frac{\#H^0(K_v,M)}{|\#M|_v} .
\]

定理 5（Poitou–Tate 对偶）。杯积给出完美配对 \(\text{Ш}^1(K,S,M)\times\text{Ш}^2(K,S,M^\vee(1))\to\mathbb Q/\mathbb Z\)，并且有九项正合列
\[
\begin{aligned}
0&\to H^0(G_{K,S},M)\to\textstyle\prod_{v\in S}H^0(K_v,M)\to H^2(G_{K,S},M^\vee(1))^\vee\\
&\to H^1(G_{K,S},M)\to\textstyle\prod_{v\in S}H^1(K_v,M)\to H^1(G_{K,S},M^\vee(1))^\vee\\
&\to H^2(G_{K,S},M)\to\textstyle\bigoplus_{v\in S}H^2(K_v,M)\to H^0(G_{K,S},M^\vee(1))^\vee\to0 .
\end{aligned}
\]
对 \(\mathbb Q_\ell/\mathbb Z_\ell(-i)=\varinjlim\mathbb Z/\ell^r(-i)\) 与 \(\mathbb Z_\ell(i+1)=\varprojlim\mathbb Z/\ell^r(i+1)\) 取极限，得到这一部所用的形式：若 \(\ell\) 是奇素数或 \(K\) 全虚，则 \(\text{Ш}^1(K,S,\mathbb Q_\ell/\mathbb Z_\ell(-i))\) 与 \(\text{Ш}^2(K,S,\mathbb Z_\ell(i+1))\) 互为 Pontryagin 对偶。

## 证明

定理 1、2、4、5 的证明见出处。这里由定理 1、2 推出定理 3。\(G_F/I\cong\hat{\mathbb Z}\)，由 Frobenius 生成；对有限的 \(\hat{\mathbb Z}\) 模 \(N\)，\(H^1(\hat{\mathbb Z},N)=N/(\mathrm{Frob}-1)N\) 与 \(H^0(\hat{\mathbb Z},N)=\ker(\mathrm{Frob}-1)\) 阶数相同。由膨胀–限制，\(H^1_{\mathrm{ur}}(F,M)=H^1(G_F/I,M)\)，所以 \(\#H^1_{\mathrm{ur}}(F,M)=\#H^0(F,M)\)；同理 \(\#H^1_{\mathrm{ur}}(F,M^\vee(1))=\#H^0(F,M^\vee(1))=\#H^2(F,M)\)（定理 1）。两个不分歧类的杯积是 \(H^2(G_F/I,\mu^{I})\) 中元素的膨胀，而 \(\hat{\mathbb Z}\) 的上同调维数是 \(1\)，所以杯积为零：两个子群互相正交。最后，\(\#H^1_{\mathrm{ur}}(M)\cdot\#H^1_{\mathrm{ur}}(M^\vee(1))=\#H^0(F,M)\,\#H^2(F,M)=\#H^1(F,M)\)（定理 2，\(p\nmid\#M\)），所以 \(H^1_{\mathrm{ur}}(M^\vee(1))\) 恰是 \(H^1_{\mathrm{ur}}(M)\) 的零化子。

## 例子

取 \(F=\mathbb Q_p\)，\(M=\mu_\ell\)，\(\ell\) 为奇素数。由 Kummer 理论，\(H^1=\mathbb Q_p^\times/\mathbb Q_p^{\times\ell}\)，\(H^2=\operatorname{Br}(\mathbb Q_p)[\ell]=\mathbb Z/\ell\)。若 \(p\ne\ell\)：\(\mathbb Q_p^\times=p^{\mathbb Z}\times\mathbb Z_p^\times\)，所以 \(\#H^1=\ell\cdot\#(\mathbb F_p^\times/\ell)\)，它是 \(\ell^2\)（\(\ell\mid p-1\)）或 \(\ell\)（否则）；\(\#H^0=\#\mu_\ell(\mathbb Q_p)\) 相应地是 \(\ell\) 或 \(1\)。两种情形比值都是 \(1\)，与定理 2 一致。若 \(p=\ell\)：\(\mu_\ell\not\subset\mathbb Q_\ell\)，\(H^0=1\)，\(\mathbb Q_\ell^\times/\ell\cong\mathbb Z/\ell\times(1+\ell\mathbb Z_\ell)/(1+\ell\mathbb Z_\ell)^\ell\cong(\mathbb Z/\ell)^2\)，比值是 \(\ell/\ell^2=|\ell|_\ell\)。

整体的例子：\(K=\mathbb Q\)，\(S=\{\ell,\infty\}\)，\(M=\mathbb Z/\ell\)。\(\text{Ш}^1(\mathbb Q,S,\mathbb Z/\ell)\) 由在 \(\ell\) 处局部平凡、在 \(\ell\) 之外不分歧的同态 \(G_{\mathbb Q,S}\to\mathbb Z/\ell\) 组成，它们给出处处不分歧的循环扩张，而 \(\mathbb Q\) 没有这样的非平凡扩张，所以这个群是零；由定理 5，\(\text{Ш}^2(\mathbb Q,S,\mu_\ell)=0\)。

## 在本问题中的作用

定理 5 把这一部的对象 \(\text{Ш}^1\bigl(F,\mathbb Q_\ell/\mathbb Z_\ell(-i)\bigr)\) 变成 \(H^2(G_{F,S},\mathbb Z_\ell(i+1))\) 的子群，后者正是有效有限性界 (K) 与 \(K\) 理论所处理的群；由此得到长度不等式“\(\text{Ш}\) 的长度不超过 \(H^2\) 的长度”（[[sha-of-tate-twist]]、[[effective-finiteness-k]]）。定理 3 与定理 5 一起给出减部界中 Euler 系论证所用的互反律（[[minus-part-bound-m]]）；局部对偶与 Euler 示性数还用在加部的计数（[[selmer-groups]]、[[plus-part-bound-p]]）与 Iwasawa 界 \((\mathrm{Iw})\) 的证明中（[[window-theorem-w]]）。在代码中，局部有限性、局部对偶、局部与整体的 Euler 示性数、不分歧正交性、Poitou–Tate 对偶都先以陈述的形式出现，作为输入传入，再由代码中证明的定理填入；Poitou–Tate 对偶在 \(\ell\ne2\) 或 \(K\) 没有实位时陈述 {{status:code-review}}。

## 出处

- 局部对偶、局部 Euler 示性数、不分歧正交性：Serre 1979（*Local Fields*）与 Serre 1994（*Cohomologie galoisienne*）第二章；Milne 2006（*Arithmetic Duality Theorems*）第一章；Neukirch–Schmidt–Wingberg 2008 第七章。
- 整体 Euler 示性数与 Poitou–Tate 对偶：Tate 1962（Stockholm ICM 报告）；Neukirch–Schmidt–Wingberg 2008 第八章；Milne 2006 第一章 §4–§5。对 \(\mathbb Q_\ell/\mathbb Z_\ell(-i)\) 与 \(\mathbb Z_\ell(i+1)\) 的极限形式与第一版定理的编号：paper-rubinstein-zeta §III.9.3。
- 代码中的陈述：alpoge-lean-archive：`src/ReciprocityTheory/Hypotheses/GalCoh.lean`（`LocalTateDualityAt`、`LocalEulerCharAt`、`UnramifiedOrthogonalityAt`、`GlobalEulerCharAt`、`ShaDualityAt`）；`src/Development/AbelianVarietyTheory/PublishedTheorems/GaloisCohomology₂/ExistsPrimitiveRootPow.lean`（`PoitouTateDuality`）；`src/Formalism/GaloisCohomology/Statement.lean`（`PTCase`、`PTShaAt`）；填入它们的定理：`src/Development/AutomorphicArithmetic/AutomorphicVarieties/ModularityArgument/ThresholdArguments/DenseThresholdCases/TemperedProductOfSquareIntegrable.lean`（`galois_cohomology_from_literature`）。paper-rubinstein-zeta §III.9.4（这些陈述在代码中都有证明）；paper-jaswal-zenodo §5.2。
