## 陈述

设 \(K\) 是数域，有 \(r_1\) 个实嵌入与 \(r_2\) 对复嵌入，\(\mathcal O_K\) 是整数环（[[ring-of-integers]]），\(\mu(K)\) 是 \(K\) 中的单位根，\(w_K=\#\mu(K)\)。

定理 1（Dirichlet 单位定理）。\(\mathcal O_K^\times\cong\mu(K)\times\mathbb Z^{r_1+r_2-1}\)。更精确地，对数映射 \(\lambda(u)=(\log|\sigma(u)|_\sigma)_\sigma\)（\(\sigma\) 取遍无穷位，复位处 \(|\cdot|_\sigma=|\cdot|^2\)）的核是 \(\mu(K)\)，像是超平面 \(\sum_\sigma x_\sigma=0\) 中的格。去掉一个坐标后这个格的协体积称为**调节子** \(R_K\)。

定理 2（类数公式）。\(\zeta_K(s)\) 在 \(s=1\) 处有单极点，留数为
\[
\operatorname*{Res}_{s=1}\zeta_K(s)=\frac{2^{r_1}(2\pi)^{r_2}h_KR_K}{w_K\sqrt{|d_K|}} .
\]

定理 3（虚二次域的类数）。设 \(D<0\) 是基本判别式，\(K=\mathbb Q(\sqrt D)\)，\(\chi_D\) 是它的二次特征（[[quadratic-character-field]]）。则 \(\mathcal O_K^\times=\mu(K)\)，\(w_K=6,4,2\)（\(D=-3\)、\(D=-4\)、其余），并且
\[
h(D)=\frac{w_K\sqrt{|D|}}{2\pi}L(1,\chi_D).
\]
由 Siegel 定理，\(\log h(D)\sim\tfrac12\log|D|\)（\(|D|\to\infty\)），所以 \(h(D)\to\infty\)；\(h(D)=1\) 恰当 \(D\in\{-3,-4,-7,-8,-11,-19,-43,-67,-163\}\)（Heegner、Baker、Stark）。

## 证明

定理 1 的要点。\(\lambda\) 的核是范数为 \(1\) 的元素中各共轭绝对值都为 \(1\) 的元素；它们满足的首一整系数多项式的系数有界，所以只有有限个，构成有限群，即单位根。像是离散子群（有界区域中只有有限个单位），所以是格，并且落在 \(\sum x_\sigma=0\) 中（单位的范数为 \(\pm1\)）。它满秩 \(r_1+r_2-1\) 由 Minkowski 定理证明：对每个指定的坐标，可以构造范数有界、在该坐标处很大而在其余坐标处很小的整数元，有限个主理想之间的比给出所需的单位。定理 2、3 的证明见出处；定理 3 是定理 2 在 \(r_1=0\)、\(r_2=1\)、\(R_K=1\) 时的特例，加上 \(\zeta_K(s)=\zeta(s)L(s,\chi_D)\)。

## 例子

\(K=\mathbb Q(\sqrt2)\)：基本单位 \(\varepsilon=1+\sqrt2\)，\(R_K=\log(1+\sqrt2)=0.88137\)，\(h_K=1\)，\(d_K=8\)；类数公式给出 \(L(1,\chi_8)=2h_KR_K/\sqrt8=\log(1+\sqrt2)/\sqrt2=0.62323\)。\(K=\mathbb Q(\sqrt{-23})\)：\(h=3\)，\(w=2\)，于是 \(L(1,\chi_{-23})=2\pi\cdot3/(2\sqrt{23})=1.96520\)。CM 域 \(E\) 与它的最大实子域 \(E^+\) 有相同的单位秩 \(r_2(E)-1=[E^+:\mathbb Q]-1\)，所以 \(\mu_E\mathcal O_{E^+}^\times\) 在 \(\mathcal O_E^\times\) 中指数有限；这个指数 \(Q_E=[\mathcal O_E^\times:\mu_E\mathcal O_{E^+}^\times]\)（Hasse 单位指数）是 \(1\) 或 \(2\)。

## 在本问题中的作用

宿主域是 CM 交换域（[[host-field-existence]]），它们的单位与实子域的单位相差有限指数，这是加部与减部分开处理的背景之一（[[cyclotomic-class-groups-plus-minus]]）。加部的计数要用一个辅助的虚二次域 \(K\)，条件包括 \(\ell\nmid d_Kh_K\)，并且一个辅助虚二次域的类数进入有限的坏素数集（[[plus-part-bound-p]]）。单位定理是 Borel 秩定理在 \(K_1(\mathcal O_K)=\mathcal O_K^\times\) 上的特例：Borel 定理给出高阶 \(K\) 群 \(K_{2m-1}(\mathcal O_K)\) 的秩，有效有限性界 (K) 的证明用到它的一种形式（[[effective-finiteness-k]]、[[algebraic-k-theory]]）。

## 出处

- Neukirch 1999（*Algebraic Number Theory*，单位定理与类数公式）；Washington 1997（类数公式与分圆域的单位）；Cohen 1993（数值）。
- Siegel 1935；Heegner 1952、Baker 1966、Stark 1967（类数为 \(1\)）。
- Mathlib：`NumberField.Units.unitLattice_rank`。
