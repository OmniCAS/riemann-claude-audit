## 陈述

对素数 \(\ell\) 与整数 \(n\ge1\)，令
\[
a_\ell(n)=\sum_{k\ge0}\Bigl\lfloor\frac n{\ell^k(\ell-1)}\Bigr\rfloor,\qquad M(n)=\prod_\ell\ell^{a_\ell(n)} .
\]
只有 \(\ell\le n+1\) 的项非零。\(M(n)\) 称为 **Minkowski 数**。

定理（Minkowski）。\(\mathrm{GL}_n(\mathbb Q)\) 的每个有限子群共轭于 \(\mathrm{GL}_n(\mathbb Z)\) 的子群，其阶整除 \(M(n)\)；并且对每个 \(\ell\)，存在有限子群的 \(\ell\) 部分恰为 \(\ell^{a_\ell(n)}\)，所以 \(M(n)\) 是这些阶的最小公倍数。此外 \(\log M(n)=n\log n+O(n)\)。

下面证明：共轭到 \(\mathrm{GL}_n(\mathbb Z)\)；奇素数 \(\ell\) 的部分 \(v_\ell(|G|)\le a_\ell(n)\)；\(\ell=2\) 的较弱的界 \(v_2(|G|)\le a_2(n)+\lfloor n/2\rfloor\)；以及 \(\log M(n)\) 的估计。\(\ell=2\) 的精确界需要更细的论证，见出处。

## 证明

第一步，整格。设 \(G\le\mathrm{GL}_n(\mathbb Q)\) 有限。\(L=\sum_{g\in G}g\,\mathbb Z^n\) 是有限个格之和，是秩为 \(n\) 的有限生成 \(\mathbb Z\) 模，并且在 \(G\) 下稳定（[[euclidean-lattice]]）。在 \(L\) 的一组基下 \(G\) 落在 \(\mathrm{GL}_n(\mathbb Z)\) 中。

第二步，约化是单射。设 \(p\) 是奇素数，\(g\in G\)，\(g\equiv I\pmod p\)，\(g\ne I\)。把 \(g\) 换成它的一个幂，可设 \(g\) 的阶是素数 \(r\)，并写 \(g=I+p^kA\)，\(k\ge1\)，\(A\not\equiv0\pmod p\)。则
\[
I=g^r=I+rp^kA+\binom r2p^{2k}A^2+\cdots .
\]
若 \(r\ne p\)，模 \(p^{k+1}\) 得 \(rA\equiv0\)，矛盾。若 \(r=p\)，\(\binom p2p^{2k}\) 被 \(p^{2k+1}\) 整除，其余项被 \(p^{3k}\) 整除，\(p\ge3\) 时它们都被 \(p^{k+2}\) 整除，模 \(p^{k+2}\) 得 \(p^{k+1}A\equiv0\)，矛盾。所以 \(G\to\mathrm{GL}_n(\mathbb F_p)\) 是单射，\(|G|\) 整除
\[
|\mathrm{GL}_n(\mathbb F_p)|=p^{n(n-1)/2}\prod_{i=1}^n(p^i-1).
\]

第三步，奇素数 \(\ell\)。由 Dirichlet 定理（[[dirichlet-theorem-primes-ap]]），取素数 \(p\nmid2\ell\)，使 \(p\bmod\ell^2\) 生成 \((\mathbb Z/\ell^2)^\times\)（这个类中有无穷多个素数，可以取奇的；第二步要求 \(p\) 为奇数）。则 \(p^i\equiv1\pmod\ell\) 当且仅当 \((\ell-1)\mid i\)；并且 \(v_\ell(p^{\ell-1}-1)=1\)，由升幂引理 \(v_\ell(p^{(\ell-1)j}-1)=1+v_\ell(j)\)。所以
\[
v_\ell|\mathrm{GL}_n(\mathbb F_p)|=\sum_{j\le n/(\ell-1)}\bigl(1+v_\ell(j)\bigr)=\Bigl\lfloor\frac n{\ell-1}\Bigr\rfloor+\sum_{k\ge1}\Bigl\lfloor\frac n{\ell^k(\ell-1)}\Bigr\rfloor=a_\ell(n),
\]
这里用了 \(\sum_{j\le N}v_\ell(j)=\sum_{k\ge1}\lfloor N/\ell^k\rfloor\) 与 \(\lfloor\lfloor n/(\ell-1)\rfloor/\ell^k\rfloor=\lfloor n/(\ell^k(\ell-1))\rfloor\)。\(\ell>n+1\) 时 \(i\le n<\ell-1\)，\(\ell\) 不整除任何 \(p^i-1\)。

第四步，\(\ell=2\)。取 \(p=3\)：\(i\) 为奇数时 \(v_2(3^i-1)=1\)，\(i=2j\) 时 \(v_2(9^j-1)=3+v_2(j)\)。于是
\[
v_2|\mathrm{GL}_n(\mathbb F_3)|=\Bigl\lceil\frac n2\Bigr\rceil+3\Bigl\lfloor\frac n2\Bigr\rfloor+\sum_{k\ge2}\Bigl\lfloor\frac n{2^k}\Bigr\rfloor=a_2(n)+\Bigl\lfloor\frac n2\Bigr\rfloor .
\]

第五步，大小。\(a_\ell(n)\le\frac n{\ell-1}\sum_{k\ge0}\ell^{-k}=\frac{n\ell}{(\ell-1)^2}\)，所以 \(\log M(n)\le n\sum_{\ell\le n+1}\frac{\ell\log\ell}{(\ell-1)^2}=n\bigl(\log n+O(1)\bigr)\)，最后一步是 Mertens 估计 \(\sum_{\ell\le y}\frac{\log\ell}\ell=\log y+O(1)\)（[[mertens-estimates]]）。下界：\(a_\ell(n)\ge\lfloor n/(\ell-1)\rfloor\)，同样由 Mertens 估计得 \(\log M(n)\ge n\log n-O(n)\)。

精确性。带号置换矩阵组成 \(2^nn!\) 阶的子群，\(v_2(2^nn!)=n+\sum_{k\ge1}\lfloor n/2^k\rfloor=a_2(n)\)，所以 \(2\) 部分的界是精确的。对奇数 \(\ell\)，取 \(m=\lfloor n/(\ell-1)\rfloor\) 个 \(\mathbb Z[\zeta_\ell]\) 的直和（秩 \(m(\ell-1)\le n\)），各分量上乘以 \(\zeta_\ell\) 与分量的置换生成圈积 \(C_\ell\wr S_m\)，其 \(\ell\) 部分是 \(\ell^{m+v_\ell(m!)}=\ell^{a_\ell(n)}\)。

## 例子

\(n=1\)：\(M(1)=2\)，有限子群是 \(\{\pm1\}\)。\(n=2\)：\(a_2(2)=2+1=3\)，\(a_3(2)=1\)，\(M(2)=24\)；\(\mathrm{GL}_2(\mathbb Z)\) 的有限子群的阶是 \(1,2,3,4,6,8,12\)，极大者是 \(8\) 阶与 \(12\) 阶的二面体群，它们的最小公倍数正是 \(24\)，而没有 \(24\) 阶的子群。\(n=3\)：\(M(3)=2^4\cdot3=48\)，由带号置换矩阵的群取到。\(n=4\)：\(a_2=4+2+1=7\)，\(a_3=2\)，\(a_5=1\)，\(M(4)=2^7\cdot3^2\cdot5=5760\)；\(F_4\) 的 Weyl 群（\(1152=2^7\cdot3^2\) 阶）与 \(\mathbb Z[\zeta_5]\) 上的 \(5\) 阶元分别取到 \(2\)、\(3\) 部分与 \(5\) 部分。第四步对 \(n=2\) 给出 \(v_2\le4\)，比精确值 \(3\) 多 \(\lfloor n/2\rfloor=1\)。

## 在本问题中的作用

主线不用 Minkowski 数 \(M(n)\)，用的是证明第二步的结论，即有限阶整矩阵的约化是单射，形式是定酉群的一个变体：设 \(E\) 是有至少两个无穷位的 CM 域，\(w_1,\dots,w_s\) 是 \(E\) 的不同的有限位，\(\prod_iNw_i>(2n)^{[E:\mathbb Q]}\)；则秩 \(n\) 的标准定 Hermite 空间的有理酉群中，整的、模每个 \(w_i\) 约化为单位矩阵的元素只有单位矩阵。证明不用二项式展开，而用大小：这样的元素 \(\gamma\) 保持一个正定 Hermite 型，所以在每个复嵌入下 \(\operatorname{tr}\gamma-n\) 的绝对值至多为 \(2n\)；它又被每个 \(w_i\) 整除，范数比较迫使 \(\operatorname{tr}\gamma=n\)，而保持正定型、迹为 \(n\) 的矩阵只有单位矩阵。由此，在选定位处取主水平时，格类的稳定子群都是平凡的，提升链上的和可以不带稳定子群的权重逐项计算；对一般的整水平，稳定子群单射地映入选定位处的有限一般线性群之积，阶整除这些群的阶之积 \(N\)（[[lift-chain]]）。这个整数 \(N\) 也进入 Stickelberger 系的整性与分母的界（[[stickelberger-systems]]、[[denominator-bound]]）。

## 出处

- Minkowski 1887（有限子群的阶）；Schur 1905；Serre 2007，“Bounds for the orders of the finite subgroups of \(G(k)\)”（\(\ell=2\) 的精确界与精确性）。
- Lean（提交 `72fead10`）：`Lib/Shimura/HeckeTower/HeckeData.lean`（`New.Variety.eq_one_of_reduceAt_eq_one`、`New.Variety.classAut_eq_bot`：定酉群上的 Minkowski 引理）；`New/UpperBound/Objects/LiftChains.lean`（`New.Data.classAut_eq_bot_of_le_levelOf_chosenPlace`、`New.Data.card_classAut_dvd_chosenGroupOrder`、`New.Data.chosenGroupOrder`）。
- Liu，*The Rhythm of Primes*，§16.1，命题 16.1 (c)、命题 16.2、引理 16.3，第 90–91 页。
