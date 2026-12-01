## 陈述

\(p\) 进 Hodge 理论有下面几条基本定理：de Rham 表示的潜半稳定性，晶体表示的格与棱镜 \(F\) 晶体，Fontaine 周期环 \(B_{\mathrm{cris}}\) 的性质，以及 \(\mathcal O_C\) 上 \(p\) 可除群的 Dieudonné 理论与 Hodge–Tate 序列（[[de-rham-crystalline-semistable]]）。记 \(K/\mathbb Q_p\) 有限，\(C=\widehat{\bar K}\)，\(A_{\mathrm{inf}}=W(\mathcal O_{C^\flat})\)，\(\theta\colon A_{\mathrm{inf}}\to\mathcal O_C\)，\(\xi\) 生成 \(\ker\theta\)。

**定理 1**（Berger）。\(G_K\) 的每个 de Rham 表示都是潜半稳定的。

**定理 2**（Bhatt–Scholze）。\(G_K\) 的晶体表示中每个稳定的 \(\mathbb Z_p\) 格 \(T\) 都由 \((\mathcal O_K)_{\Delta}\) 上的一个棱镜 \(F\) 晶体 \(\mathcal E\) 实现：\(\mathcal E(A_{\mathrm{inf}})\otimes W(C^\flat)\cong W(C^\flat)\otimes T\)，与 \(\varphi\) 和 \(G_K\) 相容；格之间的 \(G_K\) 同态唯一地来自 \(F\) 晶体的同态。系数在 \(\mathbb Q_p\) 的有限扩张的整数环中的格也是如此。

**定理 3**（\(B_{\mathrm{cris}}\) 的性质）。张量映射、\(\varphi\) 与 \(B_{\mathrm{cris}}\to B_{\mathrm{dR}}\) 都是单射；基本正合序列 \(0\to\mathbb Q_p\to B_{\mathrm{cris}}^{\varphi=1}\to B_{\mathrm{dR}}/B_{\mathrm{dR}}^+\to0\) 正合；\(\varphi-1\) 在 \(\operatorname{Fil}^0\) 上满；\(B_{\mathrm{cris}}\) 是 \((\mathbb Q_p,G_K)\) 正则的。

**定理 4**（\(p\) 可除群的 Dieudonné 理论）。\(\mathcal O_C\) 上的 \(p\) 可除群 \(G\) 有函子性的 \(M(G)\)（秩为 \(G\) 的高的自由 \(A_{\mathrm{inf}}\) 模，带 Frobenius，\(\varphi(\xi)M\subset\varphi(M)\)）与 \(D(G)\)：\(M\to D\) 是 \(\theta\) 线性满射，核为 \(\xi M\)，并有正合列 \(0\to\omega_G\to D(G)\to\operatorname{Lie}G^\vee\to0\)。更强地，\(G\mapsto M(G)\) 是 \(p\) 可除群到 Breuil–Kisin–Fargues 模的范畴等价。

**定理 5**（Fargues）。设 \(G\) 是 \(\mathcal O_C\) 上的 \(p\) 可除群，带 Weil 配对。\(x\in T_pG\otimes\mathcal O_C\) 在 Hodge–Tate 映射 \(T_pG\otimes\mathcal O_C\to\omega_{G^\vee}\) 下为零，当且仅当 \(x\) 与 \(T_pG^\vee\otimes\mathcal O_C\to\omega_G\) 的核正交。这是 Hodge–Tate 序列在 \(C\) 上的正合性的整的形式。两者等价：两边都是自由 \(\mathcal O_C\) 模 \(T_pG\otimes\mathcal O_C\) 中的饱和子模（映到无挠模的核、任意集合的零化子都饱和），而 \(\mathcal O_C\) 是赋值环，两个饱和子模在 \(\otimes C\) 后相等就相等；\(\otimes C\) 后的等式正是 Hodge–Tate 序列中间的正合性。

### 主线所用的形式

主线的基本对象是潜晶体表示，而不是 de Rham 或半稳定表示；定理 1 与定理 4 不用。定理 3 以 Colmez 的 \(B_{\max}\) 代替 \(B_{\mathrm{cris}}\)，周期 \(t\) 不经对数构造，记 \(B=B^+[1/\mu]\)（\(\mu=[\varepsilon]-1\)），用到的是基本正合序列中的满射 \((\varphi-1,\text{包含})\colon B\to B\times B_{\mathrm{dR}}/B_{\mathrm{dR}}^+\) 与 Fontaine 正则性中的一部分（\(B\) 的分式域的不变元已在 \(B\) 中）。定理 2 只以一个代用的形式出现：对 Kummer 图（\(A_{\mathrm{inf}}\) 中把 \(X\) 送到一个 Teichmüller 提升、把某个 \(X^eV+p\) 送到 \(\ker\theta\) 的生成元的映射），晶体格有一个 Kisin 模，由周期矩阵的“标架”构造；范畴等价与 \(E^nN\subseteq S\varphi N\) 都不陈述。定理 5 不以 \(p\) 可除群的形式出现；主线用的是真射光滑簇的原始比较定理与 Hodge–Tate 映射（[[padic-comparison-in-lib]]）。另外，权有界的晶体表示的极限仍是晶体的（[[trace-limit]]）。

## 例子

取 \(V=\mathbb Q_p(1)\)，\(e\) 为基，\(ge=\chi(g)e\)，\(\chi\) 是分圆特征。\(t=\log[\varepsilon]\in B_{\mathrm{cris}}^+\) 满足 \(g(t)=\chi(g)t\)、\(\varphi(t)=pt\)，且 \(t\in\operatorname{Fil}^1B_{\mathrm{dR}}\setminus\operatorname{Fil}^2\)。于是 \(t^{-1}\otimes e\) 是 \(G_K\) 不变的，
\[
D_{\mathrm{cris}}(V)=K_0\cdot t^{-1}\otimes e,\qquad \varphi(t^{-1}\otimes e)=p^{-1}\,t^{-1}\otimes e ,
\]
滤过在 \(-1\) 处跳跃。\(\dim D_{\mathrm{cris}}=1=\dim V\)，所以 \(V\) 是晶体的，因而 de Rham 且（不必扩域）半稳定，定理 1 在这里是平凡的。弱容许性：Newton 斜率 \(v_p(p^{-1})=-1\) 等于 Hodge 跳跃 \(-1\)。

定理 5 的一个极端情形：\(G=\mu_{p^\infty}\)，\(G^\vee=\mathbb Q_p/\mathbb Z_p\) 是平展的，\(\omega_{G^\vee}=0\)，所以 Hodge–Tate 映射为零，左边是全体；右边，\(T_pG^\vee\otimes C\to\omega_G\otimes C\) 是同构，核为零，零化子也是全体。

## 在本问题中的作用

主线在定理 C 的 Galois 一侧用这些形式。Kummer 图上的 Kisin 模用来提升大权的晶体扩张类，并界住晶体类的杯积与低跳跃的个数（[[kummer-charts]]、[[safe-moves]]、[[few-low-jumps]]、[[cup-product-bound]]）；晶体余循环与周期环界住 \(\ell\) 之上的局部损失（[[local-loss]]）。定酉群特征形式的 Galois 表示经 \(\ell\) 进极限构造，晶体性靠权有界的晶体表示的极限仍是晶体的这一事实传过去（[[trace-limit]]、[[galois-reps-definite-unitary]]）。

## 出处

- Fontaine 1994（Astérisque 223，周期环与 \(p\) 进表示）；Colmez 1998（Ann. of Math. 148，\(B_{\max}\)，III.2–III.3）；Berger 2002（\(p\) 进单值定理）；Kisin 2006（晶体表示与 \(F\) 晶体）；Bhatt–Morrow–Scholze 2018（Publ. IHÉS 128）；Bhatt–Scholze 2023（棱镜 \(F\) 晶体与晶体 Galois 表示）；Scholze–Weinstein 2013（\(p\) 可除群的分类）；Fargues 2008（Hodge–Tate 序列）；Brinon–Conrad 2009（CMI 讲义）。
- Lean（提交 `72fead10`）：`Lib/PadicHodge/PeriodRings/DeRhamPeriods.lean`（`New.Period.exists_tPeriod`、`New.Period.Bmax.fundamental_sequence_surjective`）；`Lib/PadicHodge/Crystalline/Regularity.lean`（`New.Period.fontaine_regularity`）；`Lib/PadicHodge/Kisin/FrameTheorem.lean`（`New.Lift.KummerChart.JumpLattice.frame_theorem`：Kummer 图上的 Kisin 模）；`Lib/PadicHodge/Limit/TraceLimit.lean`（权有界的晶体表示的极限）。
- Liu，*The Rhythm of Primes*，附录 B.25，定理 B.40，第 483 页；§42.1，第 398 页。
