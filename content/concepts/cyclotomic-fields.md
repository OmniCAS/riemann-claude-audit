## 定义

设 \(N\ge3\)，\(\zeta_N\) 是本原 \(N\) 次单位根。\(\mathbb Q(\zeta_N)\) 称为**分圆域**（cyclotomic field）。\(\zeta_N\) 的极小多项式是分圆多项式 \(\Phi_N\)，次数 \(\varphi(N)\)，整数环是 \(\mathbb Z[\zeta_N]\)。\(\mathbb Q\) 的有限扩张称为**交换域**（abelian field），如果它是 Galois 扩张且 Galois 群交换。

定理 1。(a) \(a\mapsto\sigma_a\)，\(\sigma_a(\zeta_N)=\zeta_N^a\)，给出同构 \((\mathbb Z/N)^\times\cong\operatorname{Gal}(\mathbb Q(\zeta_N)/\mathbb Q)\)；复共轭是 \(\sigma_{-1}\)，它的固定域是最大实子域 \(\mathbb Q(\zeta_N)^+=\mathbb Q(\zeta_N+\zeta_N^{-1})\)，次数 \(\varphi(N)/2\)。

(b)（分解律）设 \(N=p^kN'\)，\(p\nmid N'\)。则 \(p\) 的惯性群是 \(\{\sigma_a:a\equiv1\pmod{N'}\}\cong(\mathbb Z/p^k)^\times\)，分歧指数是 \(\varphi(p^k)\)；Frobenius 模惯性群是 \(\sigma_a\)，\(a\equiv p\pmod{N'}\)，剩余次数是 \(p\) 模 \(N'\) 的阶。特别地 \(p\nmid N\) 时 \(p\) 不分歧，\(\operatorname{Frob}_p=\sigma_p\)。

定理 2（子域与特征）。\(\mathbb Q(\zeta_N)\) 的子域 \(E\) 与 \((\mathbb Z/N)^\times\) 的子群 \(U\) 一一对应，\(E\) 是 \(\{\sigma_a:a\in U\}\) 的固定域，\(\operatorname{Gal}(E/\mathbb Q)\cong(\mathbb Z/N)^\times/U\)。\(\operatorname{Gal}(E/\mathbb Q)\) 的特征就是在 \(U\) 上平凡的模 \(N\) 的 [[dirichlet-character|Dirichlet 特征]]；对每个这样的 \(\psi\)，诱导它的[[primitive-character-conductor|本原特征]] \(\chi_\psi\) 在素数 \(p\) 处的值等于 [[decomposition-inertia-groups]] 中 (d) 的惯性陪集平均，并且
\[
\zeta_E(s)=\prod_{\psi}L(s,\chi_\psi),\qquad|d_E|=\prod_\psi\mathfrak f(\chi_\psi),
\]
其中 \(\mathfrak f\) 是导子（导子–判别式公式）。\(E\) 全实当且仅当 \(-1\in U\)；否则 \(E\) 全复，从而是 [[cm-fields|CM 域]]。

定理 3（Kronecker–Weber）。\(\mathbb Q\) 的每个交换域都含于某个分圆域。

## 证明

定理 1 (a)：\(\sigma\) 由 \(\sigma(\zeta_N)=\zeta_N^a\) 决定，\(a\) 与 \(N\) 互素，所以 \(\sigma\mapsto a\) 是单的群同态；\(\Phi_N\) 在 \(\mathbb Q\) 上不可约，所以它是满射。不可约性的证明见出处所列的教材。(b) 在 \(p\nmid N\) 的情形：在 \(\mathbb Z[\zeta_N]\) 中 \(\sigma_p(x)\equiv x^p\pmod p\)，因为 \(\sigma_p\bigl(\sum c_i\zeta^i\bigr)=\sum c_i\zeta^{pi}\equiv\bigl(\sum c_i\zeta^i\bigr)^p\)；\(p\nmid N\) 时 \(\Phi_N\) 模 \(p\) 无重根，\(p\) 不分歧，所以 \(\sigma_p\) 就是 Frobenius 元。一般情形由 \(\mathbb Q(\zeta_N)=\mathbb Q(\zeta_{p^k})\mathbb Q(\zeta_{N'})\) 与 \(p\) 在 \(\mathbb Q(\zeta_{p^k})\) 中完全分歧得到。定理 2 是 Galois 对应与特征的对偶；乘积公式比较 Euler 因子即得。定理 3 的证明用到类域论或局部的论证（[[global-class-field-theory]]）。∎

## 例子

对 \(\zeta\)，宿主域在最小的参数下是 \(E=\mathbb Q(\zeta_{16})^+(\sqrt{-3},\sqrt{-23})\subset\mathbb Q(\zeta_N)\)，\(N=16\cdot3\cdot23=1104\)。它对应的子群是
\[
U=\Bigl\{a\bmod1104:\ a\equiv\pm1\pmod{16},\ \Bigl(\frac a3\Bigr)=\Bigl(\frac a{23}\Bigr)=1\Bigr\},
\]
\(|U|=2\cdot1\cdot11=22\)，\(\varphi(1104)=8\cdot2\cdot22=352\)，所以 \([E:\mathbb Q]=16\)，\(\operatorname{Gal}(E/\mathbb Q)\cong(\mathbb Z/16)^\times/\{\pm1\}\times\{\pm1\}\times\{\pm1\}\)。由定理 1，\(p\nmid2\cdot3\cdot23\) 的 Frobenius 是三元组：\(p\bmod16\) 的类（模 \(\pm1\)）、\((p/3)\)、\((p/23)\)。例如 \(\operatorname{Frob}_7=([7],+,-)\)，\(\operatorname{Frob}_{17}=([1],-,-)\)，\(\operatorname{Frob}_{61}=([3],+,-)\)（\(61\equiv-3\pmod{16}\)，\((61/23)=(15/23)=-1\)）。它的十六个特征是 \(\xi\,(\cdot/3)^a(\cdot/23)^b\)，\(\xi\) 取遍模 \(16\) 的四个偶特征，相应的本原特征是 \(\xi^*\chi_{-3}^a\chi_{-23}^b\)。\(-1\notin U\)，因为 \((-1/3)=-1\)，所以 \(E\) 是 CM 域。

## 在本问题中的作用

宿主域是分圆域 \(\mathbb Q(\zeta_N)\) 的子域，\(N=Q_Sqd\)，\(2^{e+2}\mid Q_S\)，由形如上面的子群 \(U\) 定义（[[host-field-existence]]、[[sha-window-bound-v]]）。所以它不需要 Kronecker–Weber 定理：Galois 群、Frobenius 元与惯性群都由定理 1 从 \((\mathbb Z/N)^\times\) 读出。路线用的正是这个读法：\((\mathbb Z/N)^\times\) 到 Galois 群的满同态与 \(\sigma_a\) 相容，把 \(-1\) 送到复共轭，并把模 \(Q_Sq\) 为 \(1\) 的类送进 \(d\) 处的二阶惯性群（[[host]]）。对 \(\zeta\)，惯性素数的表按 Frobenius 的两个分量排列：列是 \(p\) 模 \(N\) 的 \(2\) 幂部分的类（模 \(\pm1\)），行是 \((p/q)\)（[[balance-identity]]）。宿主域的特征经定理 2 成为本原 Dirichlet 特征，对 Galois 群平均后出现的 \(G_\chi\) 就是这些特征的平滑 Chebyshev 函数；保留的是 \(\psi\) 的幂，其余是扭 \(\xi(\cdot/q)^a(\cdot/d)^b\)，要由辅助素数的选取控制（[[good-pair-of-primes]]）。

## 出处

- Washington 1997（分圆域的 Galois 群与分解律，交换域与 Dirichlet 特征的对应，导子–判别式公式，Kronecker–Weber 定理）；Neukirch 1999。
- paper-adriazola-route §9.3（第 2 项：宿主域 \(E\) 含于导子为 \(Q_Sqd\) 的分圆域，Galois 群为 \((\mathbb Z/2)^2\times H\)，含 \(\sqrt{-q}\) 与 \(\sqrt{-d}\)；第 8 项：Galois 群的特征经分圆域的 Artin 映射给出本原 Dirichlet 特征）。
- Mathlib：`IsCyclotomicExtension`、`IsPrimitiveRoot.autToPow`、`Polynomial.cyclotomic.irreducible_rat`。
- alpoge-lean-archive：`src/Development/AutomorphicArithmetic/CharacterBoxes/ExistsPageN.lean`（`IsChiField`：由 \(a\equiv\pm1\pmod{2^{e+2}}\)、\(\psi(a)=1\)、\((a/q)=(a/d)=1\) 定义的子域）；`src/Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/ConjEMemHostFIff.lean`（`HostRaw`：`cycEmb`、`art`、`art_spec`、`art_neg_one`、`art_d`、`art_q`）。
