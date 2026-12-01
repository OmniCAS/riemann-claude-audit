## 陈述

类域论在数域上有下面几种经典形式（[[global-class-field-theory]]）。记 \(F\) 为数域，\(\mathcal O_F\) 为整数环，\(G_F=\operatorname{Gal}(\bar F/F)\)，\(\mathbb A_F^\times\) 为理想元群。

**定理 1**（整体 Artin 互反律）。存在连续的开满同态 \(\mathrm{art}\colon\mathbb A_F^\times\to G_F^{\mathrm{ab}}\)，核是 \(F^\times\cdot(F\otimes\mathbb R)^\times_0\) 的闭包（\((F\otimes\mathbb R)^\times_0\) 是单位元所在的连通分支）；在每个有限位 \(v\)，局部单位 \(\mathcal O_v^\times\) 映满惯性群的像，一致化元映到 Frobenius 元的像，\(F_v^\times\) 的像在分解群的像中稠密。

**定理 2**（Chevalley 的单位定理）。对整数 \(m,b\ge1\)，存在与 \(b\) 互素的正整数 \(a\)，使每个满足 \(u\equiv1\pmod{a\mathcal O_F}\) 的单位 \(u\) 是某个单位的 \(m\) 次幂。

**定理 3**（Hasse 范数定理）。设 \(L/F\) 是循环扩张。在每个位处都是局部范数的 \(x\in F^\times\) 是 \(L\) 中元素的范数。对二次扩张 \(F(\sqrt\delta)/F\)：若 \(x=a^2-\delta b^2\) 在每个实嵌入 \(\sigma\) 下（以 \(\sigma x,\sigma\delta\) 代替）有实解，在每个有限位 \(v\) 处在 \(F_v\) 中有解，则它在 \(F\) 中有解。

**定理 4**（二次扩张的类域论）。设 \(L/K\) 是数域的二次扩张，按 \(x\in K_v^\times\) 是否为局部范数令 \(\eta_v(x)=1\) 或 \(-1\)。则 \(\eta_v\) 是特征；\(t\in K^\times\) 是整体范数当且仅当它处处是局部范数；一个几乎处处是局部范数的理想元 \(x\) 属于 \(K^\times\) 与局部范数之积，当且仅当 \(\prod_v\eta_v(x_v)=1\)，并且确有乘积为 \(-1\) 的理想元；对 \(t\in K^\times\)，\(\prod_v\eta_v(t)=1\)。此外 \(\eta\) 与基变换相容：\(L=KE\) 时 \(\eta_{L/K}(x)=\eta_{E/F}(Nx)\)。

**定理 5**（射线类特征与射线类域）。设 \(\mathfrak m\neq0\) 是整理想，\(f\) 是与 \(\mathfrak m\) 互素的分式理想群到交换群 \(A\) 的同态，在由 \(x\equiv1\pmod{\mathfrak m}\) 生成的主理想上平凡。则有唯一的连续同态 \(\varphi\colon G_F\to A\)，在 \(\mathfrak m\) 外不分歧，\(\varphi(\operatorname{Frob}_v)=f(v)\)；在 \(v^n\Vert\mathfrak m\) 处，惯性的像由满足 \(x\equiv1\pmod{\mathfrak mv^{-n}}\)、\(v\nmid x\) 的 \(f((x))\) 给出。对窄射线类群 \(\mathrm{Cl}_{\mathfrak m}^{+}(F)\)（模含全部实位），存在有限交换扩张 \(L/F\) 与同构 \(\mathrm{Cl}_{\mathfrak m}^{+}(F)\cong\operatorname{Gal}(L/F)\)，\(\mathfrak m\) 外的素理想在 \(L\) 中不分歧，它们的 Frobenius 是其类的像。

### 主线所用的形式

主线只在有限理想元上做类域论，不用 Weil 群；实位由全正性处理。它证明并使用以下形式。(a) 互反律：若特征 \(\xi\colon G_F\to\mathbb Q/\mathbb Z\) 与 \(x\in F^\times\) 的循环代数符号在一个包含全部复共轭的开子群上消失，则 \(\xi\) 在 \(x\) 的 Artin 符号上取值为 \(0\)；\(\xi\) 在复共轭上平凡，或 \(x\) 全正时，都是这种情形。(b) 有限理想元的 Artin 映射是局部符号之积，连续、满，并与范数相容。(c) 存在定理只对全复的 \(F\)：从有限理想元到 \(T_1\) 群、在 \(F^\times\) 上平凡的连续同态经 Artin 映射连续地分解；定理 5 中射线类域的存在包含在其中。(d) Hasse 范数定理只对循环扩张中全正的元素（全正比在实位处是局部范数更强），由 Albert–Brauer–Hasse–Noether 定理推出：\(H^2(G_F,\bar F^\times)\) 中的类若在每个有限位消失，并且在某个使实位仍为实的有限扩张上消失，就为零。(e) 对特征 \(0\) 的 henselian 局部域 \(k\)（不必完备），不变量映射 \(\mathbb Q/\mathbb Z\to H^2(G_k,\bar k^\times)\) 是双射。(f) 对 CM 域 \(E/E^+\)，定理 4 的二次特征 \(\eta\) 以分裂特征在 \(E^+\) 的理想元上的限制出现。证明的路径也与教科书不同：互反律从素导子的分圆特征出发，第二不等式由一次素位的 Dirichlet 密度比较得到（[[lit-hecke-tate-functional-equation]]），Chebotarev 定理由此推出（[[lit-chebotarev-degree-one]]）。主线不单独陈述定理 2 与定理 4 的一般形式。

## 例子

取 \(F=\mathbb Q\)，\(L=\mathbb Q(i)\)，\(\eta=\eta_{L/\mathbb Q}\)。对奇素数 \(p\)，\(\eta_p(p)=\left(\frac{-1}{p}\right)\)：\(p\) 是 \(\mathbb Q_p\) 中 \(x^2+y^2\) 的值当且仅当 \(-1\) 是模 \(p\) 的平方。定理 4 的乘积公式对 \(t=p\equiv3\pmod4\) 读作
\[
\eta_\infty(p)\,\eta_2(p)\,\eta_p(p)=1\cdot\eta_2(p)\cdot(-1)=1 ,
\]
所以 \(\eta_2(p)=-1\)：\(p\equiv3\pmod4\) 不是 \(\mathbb Q_2(i)\) 的范数。直接验证：\(\mathbb Q_2\) 中 \(x^2+y^2\) 的单位值模 \(4\) 同余于 \(1\)，而 \(p\equiv3\pmod4\)。对 \(t=5=1^2+2^2\)，三个因子 \(\eta_\infty(5)=\eta_2(5)=\eta_5(5)=1\)，与 \(5\) 是整体范数一致，这也是定理 3 在 \(\delta=-1\) 时的结论。

## 在本问题中的作用

主线在定理 C 的 Galois 一侧用到类域论，形式如上一小节。存在定理 (c) 与 Chebotarev 定理给出辅助素位上来自理想元类特征的反分圆特征，它们是 Selmer 数据中的辅助位（[[selmer-data-tied]]）；互反律 (a) 给出奇类的界中 Kolyvagin 导出类之间的互反关系（[[odd-class-bound]]），以及在平凡化余循环的计数中代替对偶 Selmer 群的、分裂位上的幂剩余互反关系（[[greenberg-wiles-counts]]、[[selmer-count]]）。代数 Hecke 特征的 \(\ell\) 进实现经 Artin 映射定义，进入定酉群特征形式的 Galois 表示（[[lit-hecke-l-adic-characters]]、[[galois-reps-definite-unitary]]）。Hasse 范数定理 (d) 用于 Hermite 型的局部–整体原理与定酉群的循环基变换（[[lit-hermitian-hasse-principle]]、[[base-change-unitary-gl]]）。

## 出处

- Artin 1927，Tate 的 Global class field theory（载于 Cassels–Fröhlich 1967），Neukirch 1999（整体互反律、存在定理、Hasse 范数定理、范数剩余符号与乘积公式）；Chevalley 1951（单位的同余子群）；Hasse 1931（范数定理）；Takagi 1920（射线类域）；Milne，*Class Field Theory*（v4.03，2020），VI 4.9、VII 4–9、VIII 4。
- Lean（提交 `72fead10`）：`Lib/ClassField/Global/ArtinReciprocity.lean`（`New.artin_reciprocity`：互反律 (a)）；`Lib/ClassField/Global/ArtinMap.lean`（`New.abelianLift_artinMap_eq_finprod`、`New.continuous_artinMap`、`New.artinMap_map_adeleNorm`：(b)）；`Lib/ClassField/Global/NormTheorems.lean`（`New.artinMap_surjective`；`New.hasse_norm`：循环扩张中全正元素的 Hasse 范数定理）；`Lib/ClassField/Global/ExistenceTheorem.lean`（`New.exists_comp_artinMap`：全复域的存在定理）；`Lib/ClassField/Global/AlbertBrauerHasseNoether.lean`（`New.second_inequality`、`New.albert_brauer_hasse_noether`）；`Lib/ClassField/Local/InvariantMap.lean`（`New.IsLocalGalois.classOfInvariant_bijective`：(e)）；`Lib/ClassField/Global/CMSplittingCharacters.lean`（`New.Cohomology.upsilon_eq_quadraticIdeleChar`：(f)）。
- Liu，*The Rhythm of Primes*，附录 B.22，定理 B.35，第 479 页。
