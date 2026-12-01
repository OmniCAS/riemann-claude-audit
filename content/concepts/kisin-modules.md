## 内容

这一页讲晶体表示中的整格：怎样用线性代数的数据描述 \(G_K\) 稳定的 \(\mathbb Z_p\) 格。经典的描述有三种：不分歧底域上的 Wach 模，任意有限扩张上的 Breuil–Kisin 模与棱镜 \(F\) 晶体，以及 \(p\) 可除群的 Dieudonné 理论。有理的理论（周期环、晶体表示、弱容许模）见 [[de-rham-crystalline-semistable]]；这一页的 Hodge–Tate 权用同样的约定，分圆特征的权是 \(-1\)。

### Wach 模

取 \(K=\mathbb Q_p\)（对 \(\mathbb Q_p\) 的不分歧扩张同样成立）。令 \(\Gamma=\operatorname{Gal}(\mathbb Q_p(\mu_{p^\infty})/\mathbb Q_p)\)，分圆特征给出 \(\chi\colon\Gamma\cong\mathbb Z_p^\times\)。在 \(A^+=\mathbb Z_p\llbracket \pi\rrbracket \) 上令
\[
\varphi(\pi)=(1+\pi)^p-1,\qquad\gamma(\pi)=(1+\pi)^{\chi(\gamma)}-1\quad(\gamma\in\Gamma),\qquad q=\varphi(\pi)/\pi ,
\]
\(\pi\) 对应于 \([\varepsilon]-1\)，\(q\) 是 \(\zeta_p-1\) 的 Eisenstein 多项式。高不超过 \(h\) 的 **Wach 模**是有限自由的 \(A^+\) 模 \(N\)，带半线性的 \(\varphi\) 与 \(\Gamma\) 的交换半线性作用，满足：\(\Gamma\) 在 \(N/\pi N\) 上平凡作用；\(\varphi(N)\subset N\)，并且 \(N/A^+\varphi(N)\) 被 \(q^h\) 零化。

定理（Wach，Berger）。\(T\mapsto N(T)\) 是 \(G_{\mathbb Q_p}\) 的晶体表示中 Hodge–Tate 权在 \([0,h]\) 内的 \(\mathbb Z_p\) 格范畴，到高不超过 \(h\) 的 Wach 模范畴的等价。\(N(T)\otimes\mathbb Q_p\) 模去 \(\pi\) 就是 \(D_{\mathrm{cris}}(T\otimes\mathbb Q_p)\)，其上的滤过由 \(\{x:\varphi(x)\in q^jN\}\) 诱导。

例子是 Tate 扭。\(\mathbb Z_p(k)\) 的 Hodge–Tate 权是 \(-k\)；取基 \(e_k\)，它的 Wach 模是
\[
N\bigl(\mathbb Z_p(k)\bigr)=A^+\cdot\pi^{-k}e_k,\qquad\varphi(\pi^{-k}e_k)=q^{-k}\,\pi^{-k}e_k,\qquad\gamma(\pi^{-k}e_k)=\Bigl(\frac{\chi(\gamma)\pi}{\gamma(\pi)}\Bigr)^{k}\pi^{-k}e_k .
\]
因为 \(\gamma(\pi)=\chi(\gamma)\pi+O(\pi^2)\)，\(\Gamma\) 在 \(N/\pi N\) 上平凡；\(k\le0\) 时 \(\varphi(N)\subset N\)，余核被 \(q^{-k}\) 零化，高为 \(-k\)。Hodge 跳跃变成了 \(q\) 的整除条件，这正是 Wach 模在整性计算里有用的原因。同一个计算给出：\(\gamma\) 在 \(\pi^jN/\pi^{j+1}N\) 上作用为乘以 \(\chi(\gamma)^j\)，所以 \(\gamma-1\) 在那里作用为 \(\chi(\gamma)^j-1\)。

Hodge–Tate 权在 \([0,p-2]\) 内时，还有更早的 Fontaine–Laffaille 理论，用强可除格描述同样的对象。两种理论都要求底域在 \(p\) 处不分歧。

### Breuil–Kisin 模与棱镜 \(F\) 晶体

设 \(K/\mathbb Q_p\) 是有限扩张，剩余域为 \(k\)，\(W=W(k)\)，取一致化元 \(\varpi\)，记 \(E(u)\in W[u]\) 为它的 Eisenstein 多项式。令 \(\mathfrak S=W\llbracket u\rrbracket\)，\(\varphi\) 在 \(W\) 上是 Frobenius，\(\varphi(u)=u^p\)。高不超过 \(h\) 的 **Breuil–Kisin 模**是有限自由的 \(\mathfrak S\) 模 \(\mathfrak M\)，带 \(\varphi\) 半线性的映射 \(\varphi_{\mathfrak M}\colon\mathfrak M\to\mathfrak M\)，使线性化 \(1\otimes\varphi_{\mathfrak M}\colon\varphi^*\mathfrak M\to\mathfrak M\) 的余核被 \(E(u)^h\) 零化。取 \(\varpi\) 的一族相容的 \(p\) 幂次根，令 \(K_\infty=K(\varpi^{1/p^\infty})\)；映射 \(u\mapsto[\varpi^\flat]\) 把 \(\mathfrak S\) 嵌入 \(A_{\inf}\)，与 \(G_{K_\infty}\) 的作用相容。

定理（Kisin）。设 \(p>2\)。从 \(G_K\) 的晶体表示中 Hodge–Tate 权落在 \([0,h]\)（与上面 Wach 模的约定相同）的稳定 \(\mathbb Z_p\) 格到高不超过 \(h\) 的 Breuil–Kisin 模，有一个全忠实函子 \(T\mapsto\mathfrak M(T)\)；经 \(\mathfrak S\to A_{\inf}\) 作基变换，由 \(\mathfrak M(T)\) 可以重新得到 \(T\) 在 \(G_{K_\infty}\) 上的限制。

Breuil–Kisin 模不要求 \(K\) 不分歧，也不要求权小于 \(p-1\)。Bhatt–Morrow–Scholze 把它放到 \(A_{\inf}\) 上：\(\mathfrak M(T)\otimes_{\mathfrak S}A_{\inf}\) 与 \(A_{\inf}\otimes T\) 在把 \(\mu=[\varepsilon]-1\) 的一个幂取逆之后相同。

更一般地，对任意有限扩张 \(K/\mathbb Q_p\)，Bhatt 与 Scholze 在 \(\mathcal O_K\) 的绝对棱镜景 \((\mathcal O_K)_\Delta\) 上考虑**棱镜 \(F\) 晶体**：向量丛 \(\mathcal E\) 连同在 Hodge–Tate 除子之外的 Frobenius 同构 \(\varphi^*\mathcal E[1/I]\cong\mathcal E[1/I]\)。

定理（Bhatt–Scholze）。étale 实现给出 \((\mathcal O_K)_\Delta\) 上的棱镜 \(F\) 晶体（向量丛）范畴到 \(G_K\) 的晶体 \(\mathbb Z_p\) 格范畴的等价。在 Breuil–Kisin 棱镜上取值，就回到 Kisin 的 Breuil–Kisin 模。

这一定理不要求 \(K\) 不分歧，也不限制 Hodge–Tate 权，所以在分歧的局部域上代替 Wach 模与 Fontaine–Laffaille 模。

### \(p\) 可除群

高为 \(h\) 的 **\(p\) 可除群**是有限平坦群概形的序列 \(G_n\)，\(G_n\) 的阶为 \(p^{nh}\)，并有正合列 \(0\to G_n\to G_{n+1}\xrightarrow{p^n}G_{n+1}\)。例子是 \(\mu_{p^\infty}\)（高 \(1\)）、\(\mathbb Q_p/\mathbb Z_p\)（高 \(1\)）与椭圆曲线的 \(E[p^\infty]\)（高 \(2\)）。在完全域 \(k\) 上，Dieudonné 理论给出 \(p\) 可除群范畴与 Dieudonné 模范畴之间的反变等价：Dieudonné 模是秩为 \(h\) 的自由 \(W(k)\) 模，带半线性 \(F\)、反半线性 \(V\)，\(FV=VF=p\)。在 \(\mathcal O_K\) 上，\(V_pG=T_pG\otimes\mathbb Q_p\) 是晶体表示，Hodge–Tate 权只有 \(0\) 与 \(-1\)，Tate 的 Hodge–Tate 分解是
\[
T_pG\otimes C_K\cong\bigl(\operatorname{Lie}G\otimes C_K(1)\bigr)\oplus\bigl(\omega_{G^\vee}\otimes C_K\bigr);
\]
\(\mathcal O_K\) 上的 \(p\) 可除群由 Breuil–Kisin 模（\(p>2\) 时是 Kisin 的定理）或棱镜 Dieudonné 模分类。连通的 \(p\) 可除群就是高为 \(h\) 的形式群。

## 例子

超奇异椭圆曲线。设 \(E/\mathbb F_p\) 的 Frobenius 迹 \(a_p=0\)，例如复乘曲线在惰性素数 \(p\ge5\) 处的约化。\(E[p^\infty]\) 的 Dieudonné 模秩为 \(2\)，\(F\) 满足 \(F^2-a_pF+p=0\)，即 \(F^2=-p\)，所以 \(F\) 的两个斜率都是 \(\tfrac12\)，\(E[p^\infty]\) 连通，形式群的高是 \(2\)（[[formal-groups-height]]）。

## 在本问题中的作用

主线在 \(\ell\) 上方的局部损失中用的是 Breuil–Kisin 模，以一个为所需而写的替代形式出现；Wach 模与 \(p\) 可除群不用。设 \(G_K\) 是 \(\operatorname{Gal}(\bar{\mathbb Q}_p/\mathbb Q_p)\) 的开子群。一张 **Kummer 图**是 \(\Lambda\) 代数映射 \(\Lambda\llbracket X\rrbracket\to A_{\inf}\)，\(\Lambda=W(\mathbb F_{p^f})\)，它把 \(X\) 送到一个非单位的 Teichmüller 提升 \(z\)，把某个 \(X^eV+p\)（\(V\) 为单位）送到 \(\ker\theta\) 的生成元 \(E\)；对每个 \(G_K\) 都有这样的图，并且 \(ef=[K:\mathbb Q_p]\)。对晶体格 \(L\)，主线用 \(B_{\mathrm{dR}}\) 值的晶体形式截出它的 Kisin 模 \(\mathcal N\)，并证明一个框架定理：设 \(L\) 的跳跃都在 \([-h,h]\) 中，\(\tau=\varphi^{-1}([\varepsilon]-1)\)，则 \(\tau^h\) 把 \(\mathcal N\) 的 \(A_{\inf}\) 张成映进 \(A_{\inf}\otimes L\)，反之亦然；\(E^h\varphi\) 保持 \(\mathcal N\)；\(\mathcal N\) 由 \(\operatorname{rk}L\) 个在 \(A_{\inf}\) 上线性无关的向量张成。有限高的包含 \(E^n\mathcal N\subseteq\mathfrak S\varphi\mathcal N\) 与范畴等价都没有陈述。用这些模，主线估计要乘上 \(p\) 的多少次幂，晶体类才与同余的对偶格的晶体类杯积为零（[[kummer-charts]]、[[cup-product-bound]]、[[few-low-jumps]]）。结论是：在 \(p\ge5\) 的不分歧域上，晶体类模去杯积为零的那些，长度对每个低权为 \(O(1+\text{大权}/p)\)，再加 \(O\bigl(\text{秩}\times(\text{权的区间宽度}+1)\bigr)\)，乘以剩余次数与 \(\mathcal O/p\) 的长度；没有小的负权时长度为零。这个界给出 Selmer 界中 \(\ell\) 上方的损失（[[local-loss]]）。上面超奇异的例子在主线里另有对应：CM 曲线在惰性素数处的形式群的高为 \(2\)（[[formal-groups-height]]）。

## 出处

- Wach 模：Wach 1996；Berger 2004（Compositio，晶体表示的极限；Wach 模与 \(D_{\mathrm{cris}}\) 的关系）；Berger 2002。Fontaine–Laffaille：Fontaine–Laffaille 1982。
- Breuil–Kisin 模：Kisin 2006（Progr. Math. 253）；\(A_{\inf}\) 上的形式：Bhatt–Morrow–Scholze 2018（Publ. IHÉS 128，4.26–4.34）；Cais–Liu 2016。棱镜 \(F\) 晶体：Bhatt–Scholze 2023（Camb. J. Math.）。
- \(p\) 可除群与 Hodge–Tate 分解：Tate 1967；Dieudonné 理论：Demazure 1972；棱镜 Dieudonné 理论：Anschütz–Le Bras 2023。
- Lean（提交 `72fead10`）：`Lib/PadicHodge/Kisin/KummerChartExistence.lean`（`New.Lift.exists_kummerChart`：Kummer 图的存在）；`Lib/PadicHodge/Kisin/Modules.lean`（`New.Lift.KummerChart.JumpLattice.kisinModule`）；`Lib/PadicHodge/Kisin/FrameTheorem.lean`（`New.Lift.KummerChart.JumpLattice.frame_theorem`、`New.Lift.KummerChart.JumpLattice.valueFieldPoints_frobKisinAinf_eq_span`：框架定理）；`New/Congruences/Lifting/CupOrthogonalityBounds.lean`（`New.Lift.KummerChart.dualDefect_eq_zero_and_dualDefect_le`：亏量的界）。
- Liu，*The Rhythm of Primes*，附录 B.25，定理 B.40，第 483 页；§42，第 398 页。
