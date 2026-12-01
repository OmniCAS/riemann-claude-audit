## 内容

设 \(E\) 是交换 CM 域（[[cm-fields]]），\(J\) 是复共轭，\(p\) 是奇素数，\(A_E\) 是 \(E\) 的类群的 \(p\) 部分。\(J\) 是 \(A_E\) 上的对合，\(2\) 在 \(\mathbb Z_p\) 中可逆，所以
\[
A_E=A_E^+\oplus A_E^-,\qquad A_E^\pm=\tfrac{1\pm J}2A_E ,
\]
分别称为**加部**与**减部**。设 \(E=\mathbb Q(\zeta_p)\)，\(\Delta=\operatorname{Gal}(E/\mathbb Q)\)，\(\omega\) 为 Teichmüller 特征；\(|\Delta|=p-1\) 与 \(p\) 互素，所以 \(A=\bigoplus_{i\bmod p-1}A(\omega^i)\)，\(A(\omega^i)=\varepsilon_iA\)，\(\varepsilon_i=\frac1{p-1}\sum_{a}\omega^i(a)\sigma_a^{-1}\)。\(J=\sigma_{-1}\) 在 \(A(\omega^i)\) 上作用为 \((-1)^i\)，所以 \(A^+\) 由偶数 \(i\) 的分量组成，\(A^-\) 由奇数 \(i\) 的分量组成。

命题 1（加部是实子域的类群）。\(A_E^+\cong A_{E^+}\)，\(E^+\) 为最大实子域。

定理 2（Stickelberger）。设 \(G=\operatorname{Gal}(\mathbb Q(\zeta_N)/\mathbb Q)\)，\(\theta_N=\sum_{a\bmod N,\ (a,N)=1}\bigl\{\tfrac aN\bigr\}\sigma_a^{-1}\in\mathbb Q[G]\)。若 \(\beta\in\mathbb Z[G]\) 使 \(\beta\theta_N\in\mathbb Z[G]\)，则 \(\beta\theta_N\) 零化 \(\mathbb Q(\zeta_N)\) 的类群。

定理 3（Herbrand–Ribet）。设 \(i\) 为奇数，\(3\le i\le p-2\)。则 \(A(\omega^i)\ne0\) 当且仅当 \(p\mid B_{p-i}\)。（“仅当”是 Herbrand 的定理，“当”是 Ribet 的定理。）

定理 4（主猜想推出的阶）。对奇数 \(i\ne1\)，\(\#A(\omega^i)=\#\mathbb Z_p/B_{1,\omega^{-i}}\mathbb Z_p\)（Mazur–Wiles）。

定理 5（反射定理，Leopoldt）。对偶数 \(i\)，\(\operatorname{rk}_pA(\omega^i)\le\operatorname{rk}_pA(\omega^{1-i})\le1+\operatorname{rk}_pA(\omega^i)\)。特别地，\(A^+\ne0\) 推出 \(A^-\ne0\)，即 \(p\) 非正则。

## 证明

命题 1。设 \(i\colon A_{E^+}\to A_E\) 为理想的扩张，\(N\colon A_E\to A_{E^+}\) 为范数。\(N\circ i=2\)，所以 \(i\) 在 \(p\) 部分上单射；\(i\circ N=1+J\)，在 \(A_E^+\) 上是乘以 \(2\)，所以 \(A_E^+\) 落在 \(i\) 的像中，而 \(i\) 的像被 \(J\) 固定。故 \(i\colon A_{E^+}\to A_E^+\) 是同构。

由定理 2 推出 Herbrand 一侧。取 \(N=p\)，\(\beta=c-\sigma_c\)（\(c\) 与 \(p\) 互素），\(\beta\theta_p\in\mathbb Z[G]\) 零化 \(A\)。在 \(A(\omega^i)\) 上 \(\sigma_a\) 作用为 \(\omega^i(a)\)，所以 \(\theta_p\) 作用为 \(\sum_a\{a/p\}\omega^{-i}(a)=B_{1,\omega^{-i}}\)，\(\beta\) 作用为 \(c-\omega^i(c)\)。\(i\ne1\) 时可取 \(c\) 使 \(c-\omega^i(c)\) 是 \(p\) 进单位，于是 \(B_{1,\omega^{-i}}\) 零化 \(A(\omega^i)\)（它是 \(p\) 整的）。由 Kummer 同余，\(B_{1,\omega^{-i}}\equiv B_{p-i}/(p-i)\pmod p\)；若 \(p\nmid B_{p-i}\)，它是单位，\(A(\omega^i)=0\)。定理 2、Ribet 一侧、定理 4、5 的证明见出处。

## 例子

\(p=37\)：\(\mathbb Q(\zeta_{37})\) 的类数是 \(37\)，实子域的类数是 \(1\)。由定理 3，非零分量只有 \(A(\omega^5)\)（\(37\mid B_{32}\)，\(37-5=32\)），它在减部；加部为零。由定理 5，若某个偶的分量 \(A(\omega^i)\)（\(2\le i\le p-3\)）非零，则 \(A(\omega^{1-i})\ne0\)，再由定理 3（\(1-i\equiv p-i\)），\(p\mid B_i\)；所以正则素数一定满足 Vandiver 猜想，并且加部的非零分量只能出现在非正则对 \((p,i)\) 的指标上。

## 在本问题中的作用

主线把同样的分解用在 Galois 余循环上：CM 域上 Tate 扭 \(O/\ell^\nu(-e)\) 中的余循环按复共轭分成偶类与奇类（[[even-odd-classes]]），奇类是这里的减部的带扭类比。奇类由一个 Stickelberger 型的零化结果控制：Gauss 和的 Stickelberger 分解（只对素域上的 Gauss 和）给出一族 Jacobi 型的单位，经 Kolyvagin 的导出类与互反律，一个显式的整数 \(4X^2\) 零化每个奇特征分量，\(X\) 由广义 Bernoulli 数构造，\(4\varphi(N)\cdot4X^2\) 零化奇类（[[odd-class-bound]]、[[bernoulli-numbers]]）。这是定理 2 的类比，并且代替了定理 4：主线只要有限层上一个显式的长度上界，不要特征理想的等式。偶类是加部的类比，主线不界住它们的阶，而用三角中的辅助位绕开它们（[[triangle-primes]]）；分母的界里只出现奇类（[[denominator-bound]]）。定理 3 与定理 5 不用。

## 出处

- Washington 1997（加减部、Stickelberger 定理、Herbrand 定理、反射定理、\(\mathbb Q(\zeta_{37})\) 的类数）；Stickelberger 1890；Herbrand 1932；Ribet 1976；Mazur–Wiles 1984；Leopoldt 1958；Greither 1992（有限层上的界）。
- Lean（提交 `72fead10`）：`Lib/Cyclotomic/Stickelberger.lean`（`New.OddPart.stickelberger`：Gauss 和在 \(p\) 上方的位处的阶；`New.OddPart.exists_isJacobiFamily`：Jacobi 型的单位族）；`Lib/Cyclotomic/Kolyvagin/ReciprocityComponentBounds.lean`（`New.OddPart.nsmul_component_eq_zero`：\(4X^2\) 零化奇分量）；`Lib/Cyclotomic/OddSha.lean`（`New.OddPart.nsmul_shaOdd_eq_zero_of_isStickelbergerBound`：\(4\varphi(N)\cdot4X^2\) 零化奇类；`New.exists_length_shaOdd_le`）；`New/Congruences/FirstOrder/EvenClasses.lean`（`New.Selmer.evenClasses`）。
- Liu，*The Rhythm of Primes*，附录 B.25，定理 B.41，第 484 页；§39.1，第 379 页。
