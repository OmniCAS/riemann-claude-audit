## 内容

### Euler 系

设 \(K\) 是数域，\(T\) 是 \(G_K\) 的 \(p\) 进表示中的稳定格。**Euler 系**是对一族交换扩张 \(L/K\)（含一个 \(\mathbb Z_p^d\) 塔）给出的上同调类 \(c_L\in H^1(L,T)\)，满足范数关系：对 \(L\subset L'\)，
\[
\operatorname{Cor}_{L'/L}c_{L'}=\Bigl(\prod_vP_v(\operatorname{Frob}_v^{-1})\Bigr)c_L ,
\]
\(v\) 走过在 \(L'\) 中分歧而在 \(L\) 中不分歧的素位，\(P_v(x)=\det(1-\operatorname{Frob}_v^{-1}x\mid T^\ast(1))\)。Kolyvagin 的导数构造从 Euler 系得到对偶 Selmer 群的上界：在像足够大等条件下，若 \(c_K\) 不是挠元，则 \(T^\ast(1)\otimes\mathbb Q_p/\mathbb Z_p\) 的 Selmer 群有限，其阶被 \(c_K\) 在 \(H^1\) 中的指标控制（Kolyvagin，Rubin，Kato，Perrin-Riou；[[selmer-groups]]）。Euler 系给出上界；同余方法（Ribet）给出下界（[[residually-reducible-automorphy]]）。

### 分圆域：Herbrand–Ribet 与主猜想

设 \(p\) 是奇素数，\(A\) 是 \(\mathbb Q(\zeta_p)\) 类群的 \(p\) 部分，\(\omega\) 是 Teichmüller 特征，\(A^{(i)}\) 是 \(\operatorname{Gal}(\mathbb Q(\zeta_p)/\mathbb Q)\) 经 \(\omega^i\) 作用的分量（[[cyclotomic-class-groups-plus-minus]]）。

定理（Herbrand–Ribet）。对偶数 \(2\le k\le p-3\)，\(A^{(1-k)}\ne0\) 当且仅当 \(p\mid B_k\)。Herbrand 一方向来自 Stickelberger 定理（[[cyclotomic-class-groups-plus-minus]]）；Ribet 的逆方向由一个与 Eisenstein 级数同余的尖形式的 Galois 表示构造非分歧扩张。

定理（Mazur–Wiles；Wiles 推广到全实域）。对偶特征 \(\chi\ne1\)，分圆 \(\mathbb Z_p\) 塔上相应 Iwasawa 模的特征理想由 Kubota–Leopoldt \(p\) 进 \(L\) 函数生成（[[bernoulli-numbers]]）。推论：对奇数 \(i\)，\(3\le i\le p-2\)，\(\#A^{(i)}=p^{v_p(B_{1,\omega^{-i}})}\)。

Euler 系的证明（Kolyvagin，Rubin，Thaine）。Gauss 和构成减部的 Euler 系，给出 \(\#A^{(i)}\le p^{v_p(B_{1,\omega^{-i}})}\)（\(i\) 奇），配合解析类数公式即得等号与主猜想。分圆单位构成 \(\mathbb Z_p(1)\) 在实分圆域上的 Euler 系，给出加部的界：对偶特征，类群的分量不超过单位模分圆单位的相应分量（Thaine）。加部因此由分圆单位的指标控制，而不是由 Bernoulli 数控制；Vandiver 猜想等价于这些指标的 \(p\) 部分为零（[[tate-shafarevich-groups]]）。

Rubin（1991）用椭圆单位的 Euler 系证明了虚二次域的主猜想，推出 CM 椭圆曲线 Selmer 群的精确信息（[[cm-hecke-characters]]）。

### Kato 的 Euler 系

Kato 用模曲线 \(K_2\) 中的 Beilinson 元（Siegel 单位之积）构造模形式 \(f\)（权 \(k\ge2\)）的 Galois 表示 \(V_f\) 的各个扭的 Euler 系。定理（Kato 2004，Thm 14.2）：若 \(f\) 在某个非中心临界整点 \(r\)（扭以 Dirichlet 特征）处的 \(L\) 值不为零，则对应扭的 Bloch–Kato Selmer 群有限，其有理形式为零；Kato 还由这个 Euler 系证明了 ordinary 模形式主猜想的一个整除方向。

## 例子

\(p=37\)。\(37\mid B_{32}\)，所以 \(A^{(1-32)}=A^{(5)}\ne0\)（Ribet）；由 Kummer 同余 \(B_{1,\omega^{-5}}\equiv B_{32}/32\pmod{37}\)，主猜想只说 \(\#A^{(5)}=37^{v_{37}(B_{1,\omega^{-5}})}\) 且指数至少是 \(1\)。\(\mathbb Q(\zeta_{37})\) 的类数是 \(37\)，这确定了 \(\#A^{(5)}=37\)，其余分量都为零。\(37\) 的加部为零（Vandiver 猜想在这里成立）。加部也可以非平凡：\(\mathbb Q(\zeta_{163})^+\) 的类数是 \(4\)，它与 \(163\) 互素，所以不违反 Vandiver 猜想。

Kato 定理的输入是 \(L\) 值非零。对权 \(k\) 的新形式，非中心的临界整点要么落在绝对收敛区域及其边界上（酉规范化下 \(\operatorname{Re}s\ge1\)，那里 \(L\ne0\)），要么是这些点在函数方程下的像，所以 \(L\) 值都不为零，定理无条件地适用；例如 \(k\) 为奇数时，整点 \(s=(k+1)/2\) 正在边界上。中心点 \(s=k/2\) 处 \(L\) 值可以为零，那里的 Selmer 群不在定理的范围内。

## 在本问题中的作用

主线用的是 Gauss 和的 Euler 系，以 Kolyvagin 导数构造的形式，用来界住奇类（[[tate-shafarevich-groups]]）。对 \(\mathbb Q\) 上模 \(N\) 的 Dirichlet 特征 \(\psi\) 与 \(e\ge1\)，从类似 Jacobi 和的单位取 \(\ell^n\) 次根，作用导数算子并对 \(a^e\psi(a)\) 求和，得到取值于 \(\mathcal O/\ell^n\) 的 \(\mathrm{cyc}^{e+1}\psi\) 余循环 \(\kappa_S\)，\(S\) 取遍一组辅助素数的子集；对 \(q\notin S\)，\(\kappa_S\) 在 \(q\) 上方 Frobenius 处的值等于 \(\kappa_{S\cup\{q\}}\) 在那里惯性上的值。再加上 Voronoi 同余给出的扭 Stickelberger 和的有界整除性与互反律，得到一个显式整数 \(X\)：\(\mathrm{cyc}^e\psi\) 为奇特征时，\(4X^2\) 零化相应的分量，这是 Stickelberger 定理的类比；\(\ell>N+e+3\) 时，\(v_\ell(X)+1\) 个元素就能检测这个分量中的余循环（[[odd-class-bound]]）。这是主猜想在有限层的一个显式上界，没有证明特征理想的相等。扭化定理中的 Stickelberger 系满足同样形状的范数关系：加入一个位，元素乘以相应的 Euler 因子（[[stickelberger-systems]]）。分圆单位、椭圆单位与 Kato 的 Euler 系都不进入主线；Herbrand–Ribet 一侧的同余方法在主线中以一阶的 Ribet 方法出现（[[residually-reducible-automorphy]]）。

## 出处

- Rubin 2000（Euler Systems，Annals of Math. Studies 147）；Kolyvagin 1990；Thaine 1988；Rubin 1990（Lang 的 Cyclotomic Fields I and II 的附录）；Rubin 1991（Invent. Math. 103，虚二次域的主猜想）。
- Gauss 和的 Kolyvagin 系：Rubin 1991（Kolyvagin's system of Gauss sums，Texel 文集，Progr. Math. 89）；带 Tate 扭的形式：Banaszak–Gajda 1996；有限层的显式界的方法：Greither 1992。
- Herbrand 1932；Ribet 1976；Mazur–Wiles 1984；Wiles 1990；Washington 1997（分圆域，非正则素数与类数表）。
- Kato 2004（Astérisque 295，Thm 14.2）。
- Lean（提交 `72fead10`）：`Lib/Cyclotomic/Kolyvagin/DerivativeCocycles.lean`（`New.OddPart.IsKolyvaginSystem`、`New.OddPart.exists_isKolyvaginSystem`：导数余循环）；`Lib/Cyclotomic/Voronoi.lean`（`New.OddPart.exists_isStickelbergerBound`）；`Lib/Cyclotomic/Kolyvagin/ReciprocityComponentBounds.lean`（`New.OddPart.nsmul_component_eq_zero`、`New.OddPart.exists_detecting_points_component`）；`Lib/Cyclotomic/OddSha.lean`（`New.exists_length_shaOdd_le`）；`New/Congruences/Selmer/ClassSums.lean`（`New.Data.CriticalPair.exists_isTwistMeasure`：带范数关系的整的群环元素）。
- Liu，*The Rhythm of Primes*，附录 B.25，定理 B.41，第 484 页；§44.4，第 440 页；§44.6，第 443 页。
