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

定理（Mazur–Wiles；Wiles 推广到全实域）。对偶特征 \(\chi\ne1\)，分圆 \(\mathbb Z_p\) 塔上相应 Iwasawa 模的特征理想由 Kubota–Leopoldt \(p\) 进 \(L\) 函数生成（[[bernoulli-numbers]]、[[zp-extensions]]）。推论：对奇数 \(i\)，\(3\le i\le p-2\)，\(\#A^{(i)}=p^{v_p(B_{1,\omega^{-i}})}\)。

Euler 系的证明（Kolyvagin，Rubin，Thaine）。Gauss 和构成减部的 Euler 系，给出 \(\#A^{(i)}\le p^{v_p(B_{1,\omega^{-i}})}\)（\(i\) 奇），配合解析类数公式即得等号与主猜想。分圆单位构成 \(\mathbb Z_p(1)\) 在实分圆域上的 Euler 系，给出加部的界：对偶特征，类群的分量不超过单位模分圆单位的相应分量（Thaine）。加部因此由分圆单位的指标控制，而不是由 Bernoulli 数控制；Vandiver 猜想等价于这些指标的 \(p\) 部分为零（[[vandiver-conjecture]]）。

Rubin（1991）用椭圆单位的 Euler 系证明了虚二次域的主猜想，推出 CM 椭圆曲线 Selmer 群的精确信息（[[cm-hecke-characters]]）。

### Kato 的 Euler 系

Kato 用模曲线 \(K_2\) 中的 Beilinson 元（Siegel 单位之积）构造模形式 \(f\)（权 \(k\ge2\)）的 Galois 表示 \(V_f\) 的各个扭的 Euler 系。定理（Kato 2004，Thm 14.2）：若 \(f\) 在某个非中心临界整点 \(r\)（扭以 Dirichlet 特征）处的 \(L\) 值不为零，则对应扭的 Bloch–Kato Selmer 群有限，其有理形式为零；Kato 还由这个 Euler 系证明了 ordinary 模形式主猜想的一个整除方向。

## 例子

\(p=37\)。\(37\mid B_{32}\)，所以 \(A^{(1-32)}=A^{(5)}\ne0\)（Ribet）；由 Kummer 同余 \(B_{1,\omega^{-5}}\equiv B_{32}/32\pmod{37}\)，主猜想只说 \(\#A^{(5)}=37^{v_{37}(B_{1,\omega^{-5}})}\) 且指数至少是 \(1\)。\(\mathbb Q(\zeta_{37})\) 的类数是 \(37\)，这确定了 \(\#A^{(5)}=37\)，其余分量都为零。\(37\) 的加部为零（Vandiver 猜想在这里成立）。加部也可以非平凡：\(\mathbb Q(\zeta_{163})^+\) 的类数是 \(4\)，它与 \(163\) 互素，所以不违反 Vandiver 猜想。

Kato 定理的输入是 \(L\) 值非零。对权 \(k\) 的新形式，非中心的临界整点要么落在绝对收敛区域及其边界上（酉规范化下 \(\operatorname{Re}s\ge1\)，那里 \(L\ne0\)，见 [[regular-algebraic-representations]]），要么是这些点在函数方程下的像，所以 \(L\) 值都不为零，定理无条件地适用；例如 \(k\) 为奇数时，整点 \(s=(k+1)/2\) 正在边界上。中心点 \(s=k/2\) 处 \(L\) 值可以为零，那里的 Selmer 群不在定理的范围内。

## 在本问题中的作用

减部界 \((\mathrm M^-)\) 的特征分量界 \((\Psi)\) 在代码中由一个 Gauss 和 Euler 系的论证证明：以 Poitou–Tate 对偶与不分歧正交性得到的互反律，加上 Kolyvagin 的导数构造与 Jacobi 和；它的结论是主猜想给出的那类 Bernoulli 数界（[[minus-part-bound-m]]）。代码中的这个论证没有读。Kato 消失陈述 (Ka) 是 Kato 定理在临界带边缘的标准强度的形式（[[one-character-congruence-oc]]）。Herbrand–Ribet 是加部计数所用同余方法的原型，只是方向相反（[[residually-reducible-automorphy]]）。经典理论中加部的界来自分圆单位的指标，没有关于扭与导子一致的多项式界；路线改用自守同余（[[plus-part-bound-p]]）。Rubin 的虚二次域主猜想不进入路线。

## 出处

- Rubin 2000（Euler Systems，Annals of Math. Studies 147）；Kolyvagin 1990；Thaine 1988；Rubin 1990（Lang 的 Cyclotomic Fields I and II 的附录）；Rubin 1991（Invent. Math. 103，虚二次域的主猜想）。
- Herbrand 1932；Ribet 1976；Mazur–Wiles 1984；Wiles 1990；Washington 1997（分圆域，非正则素数与类数表）。
- Kato 2004（Astérisque 295，Thm 14.2）。
- paper-zhang-ihes §5.4（减部的估计：由 Jacobi 和与 Stickelberger 元构造相容元素，经 Kolyvagin 导数算子与整体互反律）；paper-rubinstein-zeta §III.9.4（减部的证明经过由 Poitou–Tate 推出的互反律，相关文件以 Kolyvagin 的导数构造与 Jacobi 和命名）；paper-jaswal-zenodo §5.2（减部的界属于主猜想给出的一类）。
