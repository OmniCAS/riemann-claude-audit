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

\(d=23\)。\(23\equiv7\pmod8\)，由第二补充律 \((2/23)=1\)；\((3/23)=(-23/3)=(1/3)=1\)，因为 \(-23\equiv1\pmod3\)。所以 \(2\) 与 \(3\) 都在 \(\mathbb Q(\sqrt{-23})\) 中分裂，与 [[quadratic-fields]] 中直接的计算一致。模 \(23\) 的非零平方是 \(1,2,3,4,6,8,9,12,13,16,18\)，所以 \(5,7,11,17,19\) 都在 \(\mathbb Q(\sqrt{-23})\) 中惯性。用互反律核对其中一个：\(7\) 与 \(23\) 都 \(\equiv3\pmod4\)，\((7/23)=-(23/7)=-(2/7)=-1\)。

证明路线的最小参数。取 \(q_0=18480=2^4\cdot3\cdot5\cdot7\cdot11\)。满足 \(d\equiv q_0/2-1=9239\pmod{q_0}\) 的最小素数是 \(d=9239\)，\(d+1=9240=2^3\cdot3\cdot5\cdot7\cdot11\)。对奇素数 \(p\mid q_0\)，由推论 \((p/d)=(-d/p)=(1/p)=1\)，因为 \(-d\equiv1\pmod p\)；又 \(d\equiv7\pmod8\)，所以 \((2/d)=1\)。于是 \(2,3,5,7,11\) 都在 \(\mathbb Q(\sqrt{-9239})\) 中分裂。再往上：\(9239=13\cdot710+9\)，\(-9239\equiv4\pmod{13}\) 是平方，\(13\) 分裂；\(9239\equiv8\pmod{17}\)，\(-8\equiv9=3^2\pmod{17}\)，\(17\) 也分裂；\(9239\equiv5\pmod{19}\)，而 \(-5\equiv14\) 不是模 \(19\) 的平方（模 \(19\) 的非零平方是 \(1,4,5,6,7,9,11,16,17\)），所以 \(19\) 惯性，是最小的不分裂的素数。用互反律核对：\(19\) 与 \(9239\) 都 \(\equiv3\pmod4\)，\((19/9239)=-(9239/19)=-(5/19)=-(19/5)=-(4/5)=-1\)。

## 在本问题中的作用

主线在三处用到互反律。其一，\(K=\mathbb Q(\sqrt{-d})\) 的二次特征就是 \((\cdot/d)\)：由推论，奇素数 \(p\neq d\) 在 \(K\) 中分裂当且仅当 \((p/d)=1\)；由第二补充律，\(d\equiv7\pmod8\) 时 \((2/d)=1\)，所以不分裂的素数都是奇数。证明中的形式是 Frobenius 在 \(\sqrt{-d}\) 上的作用：在特征 \(p\) 的环中，\((\sqrt{-d})^p=(-d)^{(p-1)/2}\sqrt{-d}=(p/d)\sqrt{-d}\)（Euler 判别法与推论），素数在 \(K\) 与 \(E=K(\zeta)\) 中的分解都由此读出（[[quadratic-fields]]、[[prime-decomposition-e]]）。其二，整除 \(q_1\) 的素数都在 \(K\) 中分裂：它们都整除 \(q_0\)，而 \(d+1\) 是 \(q_0/2\) 的奇数倍，所以对每个奇素数 \(p\mid q_0\) 有 \(-d\equiv1\pmod p\)，正如上面的例子；于是不分裂的素数（即惰性的素数与 \(d\)）都不小于 \(13\)（[[sizes-of-data]]）。其三，选取 \(d\) 时要对二次扭 \(\psi\cdot(\cdot/d)\) 求平均；互反律把系数 \((n/d)\) 写成 \((-d/n^\circ)\)，\(n^\circ\) 是 \(n\) 的奇部分，即一个以 \(d\) 为变量的 Jacobi 符号，于是对 \(d\) 求和变成特征和（[[choice-of-d]]）。

## 出处

- Ireland–Rosen 1990（二次互反律与补充律，Gauss 和的证明）；Serre 1973（同一证明的另一写法）。
- Mathlib：`legendreSym.quadratic_reciprocity`、`legendreSym.at_neg_one`、`legendreSym.at_two`、`jacobiSym.quadratic_reciprocity'`、`jacobiSym.mod_right'`。
- Lean，在提交 `72fead10` 处对照：`New.QuadField.chiK_two`（第二补充律）与 `New.QuadField.chiK_eq_pow_of_sq_eq_neg`（Euler 判别法与互反律：\((p/d)\) 等于 \(-d\) 的平方根的 \(p-1\) 次幂），它们给出 `New.QuadField.eq_map_betaK_pow_iff` 与 `New.QuadField.q_eq_iff_chiK_ne_neg_one`，在 `Lib/General/NumberTheory/ImaginaryQuadraticField.lean`；`New.Parameters.forall_map_galOfPlaceInt_eq_pow_iff`（在 `New/Derivatives/Field/PrimeDecomposition.lean`）；`New.Parameters.chiK_eq_one_of_dvd`（在 `New/Reduction/Data/FieldsAndPlaces.lean`；代码由 \(d\equiv-1\pmod{4p}\) 与 Jacobi 符号的分母只需模 \(4p\) 来看（`jacobiSym.mod_right'`，互反律的推论）得到 \((p/d)=(p/(4p-1))=1\)）；`New.legendreSym_eq_jacobiSym_ordCompl`（在 `Lib/Analytic/QuadraticTwist.lean`）。
- Liu，*The Rhythm of Primes*，§8.1，引理 8.2 的证明，第 29 页；§10.2，引理 10.4 的证明，第 41 页；附录 B，引理 B.13，第 462 页。
