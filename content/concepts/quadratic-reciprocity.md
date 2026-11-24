## 陈述

定理（二次互反律）。设 \(p\neq q\) 是奇素数，\((\cdot/p)\) 是 [[legendre-jacobi-symbol|Legendre 符号]]。则
\[
\Bigl(\frac pq\Bigr)\Bigl(\frac qp\Bigr)=(-1)^{\frac{p-1}2\cdot\frac{q-1}2},
\]
并且有两个补充律
\[
\Bigl(\frac{-1}p\Bigr)=(-1)^{\frac{p-1}2},\qquad\Bigl(\frac 2p\Bigr)=(-1)^{\frac{p^2-1}8}.
\]
记 \(p^*=(-1)^{(p-1)/2}p\)，第一个等式等价于 \((q/p)=(p^*/q)\)。

推论。设 \(d\equiv3\pmod4\) 是素数，\(\ell\neq d\) 是奇素数，则 \((\ell/d)=(-d/\ell)\)。因此奇素数 \(\ell\neq d\) 在虚二次域 \(\mathbb Q(\sqrt{-d})\) 中惯性当且仅当 \(\ell\) 是模 \(d\) 的非平方；\(d\equiv7\pmod8\) 时素数 \(2\) 在其中分裂。

推论的证明：由第一补充律与互反律（\(d\equiv3\pmod4\)），\((-d/\ell)=(-1)^{(\ell-1)/2}(d/\ell)=(-1)^{(\ell-1)/2}\cdot(-1)^{(\ell-1)/2}(\ell/d)=(\ell/d)\)。素数在二次域中分裂、惯性或分歧由 Kronecker 符号 \(\chi_{-d}\) 的值 \(1,-1,0\) 决定（[[quadratic-character-field]]），而 \(\chi_{-d}(\ell)=(-d/\ell)\)，\(\chi_{-d}(2)=1\) 当且仅当 \(-d\equiv1\pmod8\)。

## 证明

令 \(\zeta=e^{2\pi i/p}\)，\(g=\sum_{a\bmod p}(a/p)\zeta^a\) 是二次 [[gauss-sum|Gauss 和]]，已知 \(g^2=p^*\)。在环 \(R=\mathbb Z[\zeta]/q\mathbb Z[\zeta]\) 中，\(x\mapsto x^q\) 是环同态，所以
\[
g^q\equiv\sum_a\Bigl(\frac ap\Bigr)\zeta^{aq}=\Bigl(\frac qp\Bigr)\sum_a\Bigl(\frac{aq}p\Bigr)\zeta^{aq}=\Bigl(\frac qp\Bigr)g\pmod q .
\]
两边乘以 \(g\)：左边 \(g^{q+1}=p^*\,(p^*)^{(q-1)/2}\equiv p^*\,(p^*/q)\pmod q\)（Euler 判别法），右边是 \((q/p)\,p^*\)。\(p^*\) 模 \(q\) 可逆；\(\mathbb Z[\zeta]\) 是以 \(1,\zeta,\dots,\zeta^{p-2}\) 为基的自由 \(\mathbb Z\) 模，所以 \(\mathbb Z\cap q\mathbb Z[\zeta]=q\mathbb Z\)，而 \(\pm1\) 模奇数 \(q\) 不同余。于是 \((q/p)=(p^*/q)\)。最后 \((p^*/q)=(-1/q)^{(p-1)/2}(p/q)\)，第一补充律就是 Euler 判别法在 \(a=-1\) 的情形。

第二补充律用同样的办法，换成 \(\tau=\zeta_8+\zeta_8^{-1}\)，\(\tau^2=2\)：在 \(\mathbb Z[\zeta_8]/p\) 中 \(\tau^p\equiv\zeta_8^p+\zeta_8^{-p}\)，它在 \(p\equiv\pm1\pmod8\) 时等于 \(\tau\)，在 \(p\equiv\pm3\pmod8\) 时等于 \(-\tau\)；另一方面 \(\tau^p=\tau\cdot2^{(p-1)/2}\equiv(2/p)\,\tau\)。乘以 \(\tau\) 比较即得。∎

## 例子

宿主域要求辅助素数满足 \(q\equiv3\pmod8\)、\(d\equiv7\pmod{16}\) 与 \((-d/q)=1\)；路线实际选取的素数对还满足更强的 \(q\mid d+1\)。最小的说明性例子是 \(q=3\)，\(d=23\)：\(23\equiv7\pmod{16}\)，\(3\mid24\)。由推论，\((2/23)=1\)，因为 \(23\equiv7\pmod8\)；\((3/23)=(-23/3)=1\)，因为 \(-23\equiv1\pmod3\)。所以 \(2\) 与 \(3\) 都在 \(\mathbb Q(\sqrt{-23})\) 中分裂，与 [[quadratic-fields]] 中直接的计算一致。模 \(23\) 的非零平方是 \(1,2,3,4,6,8,9,12,13,16,18\)，所以 \(5,7,11,17,19\) 都在 \(\mathbb Q(\sqrt{-23})\) 中惯性。用互反律核对其中一个：\(7\) 与 \(23\) 都 \(\equiv3\pmod4\)，\((7/23)=-(23/7)=-(2/7)=-1\)。

一个 \(q>3\) 的例子是 \(q=11\)，\(d=263\)：\(263=16\cdot16+7\)，\(264=2^3\cdot3\cdot11\)。这时 \(-263\equiv1\) 模 \(3\) 与模 \(11\)，所以 \((3/263)=(11/263)=1\)，\((2/263)=1\)；而 \((5/263)=(-263/5)=(2/5)=-1\)，\(5\) 惯性。条件 \(q\mid d+1\) 比 \((-d/q)=1\) 强：后者只要求 \(-d\) 是模 \(q\) 的某个平方，前者要求 \(-d\equiv1\pmod q\)，这样推论中的符号无须计算就等于 \(1\)。

## 在本问题中的作用

[[inert-prime-identity|惰性素数恒等式]]在 \(\mathbb Q(\sqrt{-d})\) 上工作，\(d>3\) 是 \(\equiv3\pmod4\) 的素数。由推论，其中的二次特征就是 \((\cdot/d)\)，系数 \(1-\chi(p^i)\) 在 \(p\) 惯性且 \(i\) 为奇数时是 \(2\)。辅助素数的同余条件中有几条是为推论而设：\(d\equiv7\pmod8\) 给出 \((2/d)=1\)，\(q\mid d+1\) 给出 \((q/d)=1\)；选取 \(d\) 时还要求 \(d\equiv-1\) 模每个不超过 \(z=Y^{\varepsilon/5}\) 的奇素数（\(Y\) 是窗口的尺度，\(\varepsilon\) 是固定的小参数），于是这些小素数的符号也都是 \(1\)。所以 \(2\)、\(q\) 与这些小素数都在 \(\mathbb Q(\sqrt{-d})\) 中分裂，不出现在惯性素数的和里，而由它们组成的整数 \(s\) 的符号 \((s/d)\) 都是固定的（[[host]]、[[jacobi-sums-over-primes]]）。在辅助素数 \(q\) 的选取中，互反律的另一用法是把分母上的 \(q\) 翻到分子：\((s/q)\) 变成 \(q\) 的一个 Dirichlet 特征的值（[[legendre-jacobi-symbol]]），这里用到 \(q\equiv3\pmod8\) 给出的 \((2/q)=-1\)。其余的同余条件另有用途，例如 \(q\equiv d\equiv3\pmod4\) 使 \(\sqrt{-q}\in\mathbb Q(\zeta_q)\)、\(\sqrt{-d}\in\mathbb Q(\zeta_d)\)，宿主域由此含这两个平方根（[[definite-unitary-groups]]）。

## 出处

- Ireland–Rosen 1990（二次互反律与补充律，Gauss 和的证明）；Serre 1973（同一证明的另一写法）。
- paper-adriazola-route §8.10，Proposition 8.11 的证明（\(d\equiv7\pmod8\) 与 \(d\equiv-1\pmod p\) 给出 \((2/d)=(p/d)=1\)）。
- Mathlib：`legendreSym.quadratic_reciprocity`、`legendreSym.at_neg_one`、`legendreSym.at_two`。
- alpoge-lean-archive：`src/Development/AutomorphicArithmetic/CharacterBoxes/ExistsPageN.lean`（`WinPair`：\(q\equiv3\pmod8\)、\(d\equiv7\pmod{16}\)、\(q\mid d+1\)、小奇素数整除 \(d+1\)）；`src/Development/AbelianVarietyTheory/Proofs/IwasawaDecomposition/ExistsPrimeSevenModSixteenGood.lean`（`kronSym_eq_one_of_dvd`、`kronSym_two_eq_one`）；`src/Formalism/FrobeniusOrbits/Statement.lean`（`HostHyp`）。
