## 陈述

设 \(I\) 是有限集，对 \(u,v\in\mathbb C^I\) 记 \(\langle u,v\rangle=\sum_{n\in I}u(n)\overline{v(n)}\)，\(\|u\|^2=\langle u,u\rangle\)。

定理 1（对偶原理，duality principle）。设 \(A=(a_{rn})\) 是行标 \(r\le R\)、列标 \(n\in I\) 的复矩阵，\(D\ge0\)。下面两条等价：

(a) 对一切 \(b\in\mathbb C^I\)，\(\sum_r\bigl|\sum_na_{rn}b_n\bigr|^2\le D\sum_n|b_n|^2\)；

(b) 对一切 \(c\in\mathbb C^R\)，\(\sum_n\bigl|\sum_rc_ra_{rn}\bigr|^2\le D\sum_r|c_r|^2\)。

定理 2（Halász–Montgomery 不等式）。对 \(v_1,\dots,v_R\in\mathbb C^I\) 与 \(b\in\mathbb C^I\)，
\[
\sum_{r=1}^R|\langle b,v_r\rangle|^2\le\|b\|^2\,\max_{r}\sum_{r'=1}^R|\langle v_r,v_{r'}\rangle| .
\]

定理 3（乘性大筛法，large sieve）。对复数 \(a_n\)（\(M<n\le M+N\)）与 \(Q\ge1\)，
\[
\sum_{q\le Q}\frac q{\varphi(q)}\sum_{\chi\bmod q}^{*}\Bigl|\sum_{M<n\le M+N}a_n\chi(n)\Bigr|^2\le(N+Q^2)\sum_n|a_n|^2 ,
\]
其中 \(\sum^*\) 跑遍模 \(q\) 的本原特征。

引理 4（两个本原特征的配对和）。设 \(\chi\ne\chi'\) 是导子为 \(f,f'\) 的本原特征。则对每个 \(x\)，\(\bigl|\sum_{n\le x}\chi(n)\overline{\chi'(n)}\bigr|\le ff'\)；对 \(\operatorname{Re}w>0\) 与 \(U\ge1\)，
\[
\Bigl|\sum_{U<n\le2U}\chi(n)\overline{\chi'(n)}\,n^{-w}\Bigr|\le2ff'(1+|w|).
\]

单个本原非主特征的不完全和还有更强的 Pólya–Vinogradov 界 \(\sum_{n\le x}\chi(n)\ll\sqrt f\log f\)，以及短区间上的 Burgess 界；下面的论证只用到引理 4 这个平凡的界。

## 证明

定理 1。(a) 说 \(A\) 作为 \(\ell^2(I)\to\ell^2(\{1,\dots,R\})\) 的算子范数不超过 \(\sqrt D\)，(b) 说它的转置的范数不超过 \(\sqrt D\)。转置是伴随算子的复共轭，而一个算子与其伴随的范数相等。

定理 2。令 \(S_r=\langle b,v_r\rangle\)。由于内积对第二个变元共轭线性，
\[
\sum_r|S_r|^2=\Bigl\langle b,\sum_rS_rv_r\Bigr\rangle\le\|b\|\,\Bigl\|\sum_rS_rv_r\Bigr\| .
\]
展开范数的平方，并用 \(|S_r\overline{S_{r'}}|\le\tfrac12(|S_r|^2+|S_{r'}|^2)\) 与 \(|\langle v_r,v_{r'}\rangle|=|\langle v_{r'},v_r\rangle|\)，得到 \(\|\sum_rS_rv_r\|^2\le\Delta\sum_r|S_r|^2\)，其中 \(\Delta\) 是定理右边的最大值。两式合起来就是 \((\sum|S_r|^2)^2\le\|b\|^2\Delta\sum|S_r|^2\)。

定理 3 是经典的：由对偶原理归结为加性大筛法，再用 Gauss 和把本原特征写成加性特征的组合。

引理 4。若 \(\chi\overline{\chi'}\) 在与 \(ff'\) 互素的整数上恒为 \(1\)，则 \(\chi\) 与 \(\chi'\) 在这些整数上相同，诱导模 \(ff'\) 的同一个特征；诱导一个给定特征的本原特征是唯一的（[[induced-character]]），于是 \(\chi=\chi'\)，矛盾。所以 \(\chi\overline{\chi'}\) 是模 \(ff'\) 的非主特征，它在每个长为 \(ff'\) 的完整周期上的和为零（[[character-orthogonality]]），剩下不足一个周期的部分至多 \(ff'\) 项，每项绝对值不超过 \(1\)。第二个界由此经部分求和得到：区间 \((U,t]\) 上的部分和不超过 \(2ff'\)，而 \(\operatorname{Re}w>0\) 时 \(|t^{-w}|\le1\)，\(|w|\int_U^{2U}t^{-\operatorname{Re}w-1}\,dt\le|w|\log2\)。

## 例子

取模 \(3\) 与模 \(4\) 的本原实特征 \(\chi_{-3},\chi_{-4}\)，\(I=\{1,\dots,12\}\)，\(v_1=\chi_{-3}\)，\(v_2=\chi_{-4}\)。与 \(3\) 互素的 \(n\le12\) 有 \(8\) 个，与 \(4\) 互素的有 \(6\) 个，所以 \(\langle v_1,v_1\rangle=8\)，\(\langle v_2,v_2\rangle=6\)。在与 \(12\) 互素的 \(n=1,5,7,11\) 上，\(\chi_{-3}\) 取 \(1,-1,1,-1\)，\(\chi_{-4}\) 取 \(1,1,-1,-1\)，乘积之和为 \(0\)，所以 \(\langle v_1,v_2\rangle=0\)。定理 2 中的最大值是 \(\Delta=8\)。取 \(b=v_1\)：左边是 \(8^2+0=64\)，右边是 \(\|b\|^2\Delta=8\cdot8=64\)，等号成立。取 \(b=v_1+v_2\)：\(\|b\|^2=14\)，左边是 \(8^2+6^2=100\)，右边是 \(112\)。

## 在本问题中的作用

经典理论中，大筛法是零密度估计与 Bombieri–Vinogradov 定理的出发点（[[zero-density-estimates]]）。这条路线在辅助素数这一层用到定理 2 与引理 4 的地方有两处。一处是[[zero-density-box]]的证明：对每个在方盒里有零点 \(\rho_r\) 的本原特征取向量 \(v_r(n)=\chi_r(n)n^{\sigma_0-\rho_r}\)（\(n\) 跑遍一个二进区间），非对角的内积由引理 4 以 \(w=\rho_r+\overline{\rho_{r'}}-2\sigma_0\) 控制。另一处是[[dev-pnt-relative-error]]定理 1 在 Lean 中的证明：其中带对数损失的零密度估计用同样的软化子系数与同一个对偶不等式，对二进区间上的大值计数。大筛不等式（定理 3）本身不出现：对二次扭族的均方（[[quadratic-twist-families]]）经典上可以用二次特征的大筛法得到，这条路线改用二次互反律与算术级数中的素数（[[jacobi-sums-over-primes]]）。

## 出处

- Montgomery 1971（《Topics in Multiplicative Number Theory》，大筛法与零密度的各章）；Montgomery–Vaughan 2007；Iwaniec–Kowalski 2004；Davenport 2000。
- paper-rubinstein-zeta §III.1，Theorem III.1.1 证明之后的注记 (3)：辅助素数上的均值不经大筛不等式得到。
- alpoge-lean-archive：`Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/CountZDefs.lean`（`DualIneq`、`PairSum`、`PairTwist`、`PairTwistOf`、`BlockCountOf`）；`Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/CountZAll.lean`（`zero_density_box` 由这些陈述组装）；`Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/PNTDensBlock.lean`（`dyadic_block_count`，调用 `duality_inequality` 与 `mco`）。
