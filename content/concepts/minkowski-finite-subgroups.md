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

Minkowski 定理在这条路线中用在数据族的设计选择里（[[closed-conditions]]），有两个用处。每个词 \(u\) 带一个整数 \(D_\Gamma(u)\)，它是该词的格类的稳定子群阶的公倍数；设计选择要求 \(D_\Gamma(u)\) 整除 \(M(2fN)\)，其中 \(2fN=[E:\mathbb Q]\cdot N\) 是秩为 \(N\) 的 \(\mathcal O_E\) 格的 \(\mathbb Z\) 秩。这些稳定子群是 \(\mathrm{GL}_{2fN}(\mathbb Q)\) 的有限子群，所以由定理可以这样选，并且 \(\log D_\Gamma(u)\le\log M(2fN)=O(fN\log(fN))\)，是 \(x\) 的幂的量级。第二个用处是：\(M(n)\) 的素因子都不超过 \(n+1\)（由定义，\(\ell>n+1\) 时 \(a_\ell(n)=0\)）。形式化要求各个词的水平素数、\(g_0,g_1\)、\(q\) 与 \(d\) 都大于 \(2fN+1\)，于是 \(D_\Gamma(u)\) 与这些素数互素。在形式化中，Minkowski 定理作为设计选择的假设 (MD) 出现（[[kits-and-family-assembly]]）。它不出现在超出量与特征平均的论证中。

## 出处

- Minkowski 1887（有限子群的阶）；Schur 1905；Serre 2007，“Bounds for the orders of the finite subgroups of \(G(k)\)”（\(\ell=2\) 的精确界与精确性）。
- alpoge-lean-archive：`Formalism/SharpRestriction/Divisibility/ZetaProductPairs.lean`（`minkM`：\(\prod_{p\le n+1}p^{\sum_k\lfloor n/(p^k(p-1))\rfloor}\)）；`Formalism/SharpRestriction/GlobalSchurBounds/MainIn.lean`（`MinkMult`、`MinkLit`、`DGamChoice_at`）；`Development/AbelianVarietyTheory/Definitions/GlobalTwisting/AuxiliaryPrimeMemAvoidedPrimes.lean`（`MinkDiv`、`DGamDvdF`：\(D_\Gamma(u)\mid\) `minkM (2 * f * N m)`）；`Development/AbelianVarietyTheory/Proofs/DecoratedLatticeProofs/PtFieldMain.lean`（稳定子群的阶整除 \(D_\Gamma\)）；`Formalism/SharpRestriction/CuspSpanNormBounds/AuxiliaryNormPrimes.lean`（`MinkowskiFiniteSubgroupOrder`）；`Development/AbelianVarietyTheory/Proofs/IwasawaDecomposition/PrimeLeSuccOfDvdMinkM.lean`（`prime_le_succ_of_dvd_minkM`）；`Development/AbelianVarietyTheory/Proofs/DivisorProofs/PrimesLargeOfSizesUsed.lean`（`PrimesLarge`、`primeToLevel_of_dvd`）；`Development/AbelianVarietyTheory/BlockTheory/DivisorBase/LatticeAutomorphismLcm.lean`（`minkRank`，即 \(2fN\)）。
