## 内容

这一页讲晶体表示中的整格：怎样用线性代数的数据描述 \(G_K\) 稳定的 \(\mathbb Z_p\) 格。路线用到三种描述：不分歧底域上的 Wach 模，任意有限扩张上的棱镜 \(F\) 晶体，以及 \(p\) 可除群的 Dieudonné 理论。有理的理论（周期环、晶体表示、弱容许模）见 [[de-rham-crystalline-semistable]]；这一页的 Hodge–Tate 权用同样的约定，分圆特征的权是 \(-1\)。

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

### 棱镜 \(F\) 晶体

对任意有限扩张 \(K/\mathbb Q_p\)，Bhatt 与 Scholze 在 \(\mathcal O_K\) 的绝对棱镜景 \((\mathcal O_K)_\Delta\) 上考虑**棱镜 \(F\) 晶体**：向量丛 \(\mathcal E\) 连同在 Hodge–Tate 除子之外的 Frobenius 同构 \(\varphi^*\mathcal E[1/I]\cong\mathcal E[1/I]\)。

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

沿 \(\gamma\) 下降的代价。若 \(N\subset N'\) 是两个 Wach 模，\(\pi^HN'\subset N\)，把 \(\pi\) 的幂一次去掉一个，第 \(k\) 次的代价是 \(\chi(\gamma)^k-1\)。对 \(\ell=11\) 与 \(\chi(\gamma)=2\)（\(2\) 生成 \((\mathbb Z/121)^\times\)），\(k\le1100\) 的 \(v_{11}(2^k-1)\) 之和是 \(120=110+v_{11}(110!)\)，而上界 \(H\ell/(\ell-1)^2\) 是 \(121\)。这个数的一般公式与证明在 [[loss-at-twisted-places]]；核对的范围见[计算一栏](#/computations?at=cyclotomic-descent)。

## 在本问题中的作用

扭位处的损失界是这一页的主要用户：路线把一个泛上闭链提升到整的晶体格上，这些格由 Wach 模描述，下降的主项正是上面的 \(\chi(\gamma)^k-1\)，两条带交错 Hodge 跳跃的局部提升定理也在 Wach 模上做（[[loss-at-twisted-places]]）。这一层计算是尚未读完的内部包 PC-3（[[package-pc3-wach-modules]]）。素数 \(2\) 与 \(3\) 单独处理；宿主域在 \(2\) 上方的完备化分歧指数无界，Wach 模与 Fontaine–Laffaille 模都不适用，而这一半证明的文献输入中正有任意有限扩张上晶体格的 Bhatt–Scholze 定理（[[lit-bhatt-scholze-integral]]）；只读陈述还看不出它在那里是否必需。闭性陈述 (Cl) 的经典对应，即权有界的晶体表示在极限下仍是晶体的，Berger 的证明正是用 Wach 模（[[limit-statement-lim]]）。\(p\) 可除群出现在两处：复乘椭圆曲线在惰性素数处的高为 \(2\) 的形式群（[有限位上的可除性](#/book/part-inert)），以及阿基米德侧的协体积界中的 Dieudonné 格与 Grothendieck–Messing 形变（[[covolume-bound-shimura]]、[[abelian-varieties]]、[[package-pc1-local-hodge-tate]]、[[lit-prismatic-dieudonne]]）。

## 出处

- Wach 模：Wach 1996；Berger 2004（Compositio，晶体表示的极限；Wach 模与 \(D_{\mathrm{cris}}\) 的关系）；Berger 2002。Fontaine–Laffaille：Fontaine–Laffaille 1982。
- 棱镜 \(F\) 晶体：Bhatt–Scholze 2023（Camb. J. Math.）；Breuil–Kisin 模：Kisin 2006。
- \(p\) 可除群与 Hodge–Tate 分解：Tate 1967；Dieudonné 理论：Demazure 1972；棱镜 Dieudonné 理论：Anschütz–Le Bras 2023。
- paper-adriazola-route §4.6（泛上闭链、Wach 实现与沿 \(\gamma\) 下降的代价），§1.3（内部包 PC-3）；paper-rubinstein-zeta §III.9（Bhatt–Scholze 陈述属于证明 (LN) 的一半；在 \(2\) 上方完备化的次数无界）。
- alpoge-lean-archive：`src/Development/AbelianVarietyTheory/PublishedTheorems/GaloisCohomology₂/BhattScholzeIntegral.lean`（`BhattScholzeIntegral`）；`src/Formalism/SharpRestriction/LevelLetterCocycles/LiftingTheory.lean`（`coreWA`）。
