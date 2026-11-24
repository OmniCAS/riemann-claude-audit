## 陈述

(K)（有效有限性，代码中的陈述）。存在绝对常数 \(C_K\)，使对每个素数 \(\ell\)、每个含 \(\mu_\ell\)（\(\ell=2\) 时含 \(\mu_4\)）的全复数域 \(L\) 与每个 \(i\ge1\)，\(H^2(G_{L,S_\ell},\mathbb Z_\ell(i+1))\) 有限，并且
\[
\log\#H^2\bigl(G_{L,S_\ell},\mathbb Z_\ell(i+1)\bigr)\ \le\ \exp\bigl((2i[L:\mathbb Q])^{C_K}\log(2|d_L|)\bigr)=(2|d_L|)^{(2i[L:\mathbb Q])^{C_K}} .
\]
由 \(\text{Ш}\) 的长度不超过 \(H^2\) 的长度（[[sha-of-tate-twist]]），同样的界也界住 \(\log\ell\cdot h_\ell(L,i)\)。

Borel 秩定理。设 \(F\) 是数域，有 \(r_1\) 个实位、\(r_2\) 个复位。\(K\) 群 \(K_n(\mathcal O_F)\) 有限生成（Quillen），其秩为
\[
\operatorname{rk}K_n(\mathcal O_F)=\begin{cases}r_1+r_2-1,&n=1,\\ r_1+r_2,&n\equiv1\pmod4,\ n\ge5,\\ r_2,&n\equiv3\pmod4,\\ 0,&n\ge2\ \text{为偶数}.\end{cases}
\]
证明经由 Borel 对 \(H_\ast(\mathrm{SL}_N(\mathcal O_F),\mathbb Q)\) 在稳定范围内的计算：稳定有理同调是一个 Hopf 代数，其本原元在 \(2m-1\) 次的维数就是上面的秩（[[algebraic-k-theory]]）。全复数域上 \(r_1=0\)，奇数次 \(K_{2m-1}(\mathcal O_F)\)（\(m\ge2\)）的秩都是 \(r_2\)。

(BO)（Borel 型秩界，代码中的陈述）。对全复数域 \(L\)、满足 \(k+1<r_2(L)\) 的偶数 \(k\)、整数 \(\ell\ge1\) 与 \(n\ge2(k+1)+4\)：对 \(x\in H_{k+1}(\mathrm{GL}_n(\mathcal O_L),\mathbb Z)\) 依次作用算子
\[
z\mapsto\Delta_\ast z-\ell^{j}\,\sigma_\ast z\qquad(j=2,3,\dots,k+1),
\]
所得元素张成的 \(\mathbb Z\) 子模的秩不超过 \(r_2(L)\)；这里 \(\Delta\colon\mathrm{GL}_m\to\mathrm{GL}_{\ell m}\) 是 \(A\mapsto A^{\oplus\ell}\)，\(\sigma\colon\mathrm{GL}_m\to\mathrm{GL}_{\ell m}\) 是标准的稳定化 \(A\mapsto A\oplus1\)。按陈述的形状，这一串算子去掉稳定同调中由两个以上本原元相乘得到的部分（\(\Delta_\ast\) 在 \(j\) 个本原元的乘积上作用约为乘以 \(\ell^j\)），所以 (BO) 是“本原部分的秩不超过 \(r_2\)”的一个整的形式，与 Borel 定理对 \(K_{k+1}(\mathcal O_L)\) 的秩的陈述相当。

## 证明

\(\text{Ш}\) 的部分已在 [[sha-of-tate-twist]] 证明。(K) 与 (BO) 都没有可读的书面证明。代码由 (BO)、Poitou–Tate 对偶、局部有限性与局部对偶推出 (K)，中间经过 \(\mathrm{GL}_n(\mathcal O_L)\) 的群同调、模辅助素数约化与有限域上的上链构造；(BO) 的证明在一个关于同调稳定性、有限生成性与挠的界的包中，约三百个文件、三万四千行。这些都没有读过。

与 Soulé 界的比较。由 Soulé 的定理，\(i\ge1\) 时 \(H^2(\mathcal O_L[1/\ell],\mathbb Z_\ell(i+1))\) 有限，并且对 \(\ell\ge\max(4i+3,[L:\mathbb Q]+2)\) 有这些群的阶之积的双重指数的界（[[algebraic-k-theory]]）。(K) 要求 \(\mu_\ell\subset L\)，于是 \((\ell-1)\mid[L:\mathbb Q]\)，\(\ell\le[L:\mathbb Q]+1\)：(K) 恰好只涉及 Soulé 的界不覆盖的小素数，包括 \(\ell=2\)。在这一范围内没有找到已发表的估计。

## 例子

Borel 定理在 \(\mathbb Q\) 上：\(r_1=1\)、\(r_2=0\)，\(K_5(\mathbb Z)\otimes\mathbb Q\cong\mathbb Q\)，\(K_3(\mathbb Z)\otimes\mathbb Q=0\)（事实上 \(K_3(\mathbb Z)\cong\mathbb Z/48\)），偶数次的 \(K_{2i}(\mathbb Z)\) 都是有限群。在 \(\mathbb Q(\sqrt{-1})\) 上 \(r_2=1\)，\(K_3(\mathbb Z[\sqrt{-1}])\) 的秩是 \(1\)。

范围的例子。\(L=\mathbb Q(\zeta_7)\)，\([L:\mathbb Q]=6\)，\(\mu_7\subset L\)。\(\ell=7\) 时 Soulé 的条件要求 \(7\ge\max(4i+3,8)\)，对任何 \(i\ge1\) 都不成立；(K) 正是用在这样的 \((\ell,L)\) 上。界的大小：窗口定理只在次数至多 \(n_0\) 的固定的层 \(L\) 与例外扭 \(i\le x^{\varepsilon/(2C_K)}\) 上用它，这时 \((2i[L:\mathbb Q])^{C_K}\le(2n_0)^{C_K}x^{\varepsilon/2}\)，界是 \(\exp\bigl((2n_0)^{C_K}x^{\varepsilon/2}\log(2|d_L|)\bigr)\)：对 \(i\) 是双重指数的，所以只能用于很小的 \(i\)。

## 在本问题中的作用

(K) 在窗口定理 \((\mathrm{Win})\) 中处理例外扭：窗口引理保证窗口上的例外扭不超过 \(x^{\varepsilon/(2C_K)}\)，而层的判别式满足 \(\log(2|d_L|)\le c_0x^{\varepsilon/4}\)，于是这些扭的长度至多 \(\exp(Cx^{3\varepsilon/4})\)（[[window-theorem-w]]、[[window-lemma]]）。它也用在加部的若干计数中（[[plus-part-bound-p]]）。由于 (K) 进入窗口的选取，\(J\) 依赖于 \(C_K\)；\(C_K\) 是绝对常数，但代码没有给出它的值。

## 出处

- Borel 1974（*Ann. Sci. ENS* 7）；Quillen 1973；Soulé 1979（有限性）、Soulé 2003（Crelle 560，小素数之外的定量界，Thm. 2、3 经审稿人与原文核对）。
- paper-jaswal-zenodo §5.2（(K) 的陈述，\(\ell\le[L:\mathbb Q]+1\)，不是 Soulé 的界），Table 1（无文献）；paper-rubinstein-zeta §III.9.4（(K) 的陈述，证明中出现的秩的陈述即 Borel 定理），列表 (B)、(C)；paper-zhang-ihes §5.5（例外扭处的用法）。
- alpoge-lean-archive：`src/Development/AutomorphicArithmetic/AutomorphicVarieties/GeneratorCountTuples/LemmaK.lean`（`LemmaK`、`kBound`、`HasMuQ`）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/ModularityArgument/ClassCounting/LemmaKOfSteps.lean`（`BOdd`）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/ModularityArgument/ClassCounting/HasVal.lean`（`psi`、`zSeq`）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/ModularityArgument/ClassCounting/LemmaKOfLitN.lean`（`lemmaK`）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/LiteratureResults/KTheoryStability/ReductionBoundsTorsion/TorsionIntegers/Bridge.lean`（`bOdd_zk`）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/LiteratureResults/KTheoryStability/`。
