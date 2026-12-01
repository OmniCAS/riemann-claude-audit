## 内容

在曲线的平方根界中，分子的倒根已经可以从点数恢复。要把这套做法推广到高维簇，先要找出承载这些数的线性空间。有限域上的代数簇没有可直接使用的复流形拓扑。**étale 上同调**（étale cohomology）用一类代数映射来定义覆盖与局部截面。在这里，étale 映射是局部有限呈现、平坦且无分歧的，局部像无分歧的覆盖。给定 \(X\)，以这样的 \(U\to X\) 为对象，以像共同盖住 \(U\) 的族为覆盖，就得到小 étale 站点。其上可以定义层，并对取全局截面这一左正合函子取右导出函子。

在特征 \(p\) 下选素数 \(\ell\ne p\)。先取常值层 \(\mathbb Z/\ell^n\mathbb Z\) 的上同调，对 \(n\) 取逆极限，再张量 \(\mathbb Q_\ell\)，得到有限维的 \(\ell\) 进上同调。对非固有簇，点数公式使用带紧支撑的版本，记作 \(H_c^i\)。例如将簇嵌入一个固有簇，可以把系数层沿开嵌入作零延拓，再取上同调。固有情形下紧支撑与通常上同调一致。

若 \(X\) 定义在 \(\mathbb F_q\) 上，则在几何纤维 \(\bar X=X\times_{\mathbb F_q}\overline{\mathbb F}_q\) 的上同调上有 Galois 作用。把有限域 Galois 群中 \(u\mapsto u^q\) 的逆元称为几何弗罗贝尼乌斯，记为 \(F\)。它在各个 \(H_c^i\) 上是线性算子。在曲线情形，先前由点数导出的倒根就出现在第一上同调上，[[grothendieck-lefschetz-trace|迹公式]]说明这个对应。这里选 \(\ell\ne p\) 是为了保留像取幂这样的无分歧覆盖。例如取 \(\ell^n\) 次幂的映射在乘法群上是有限 étale 覆盖，而取 \(p\) 次幂的映射在特征 \(p\) 下微分为零。

## 例子

在 \(\overline{\mathbb F}_5\) 上取 \(\mathbb P^1\) 并令 \(\ell=2\)。它连通，所以 \(H^0\) 维数为 \(1\)，几何弗罗贝尼乌斯的迹为 \(1\)。要算 \(H^1\)，用取 \(2^n\) 次幂的乘法群正合列。代数闭域上常数都有 \(2^n\) 次方根，而 \(\operatorname{Pic}(\mathbb P^1)\cong\mathbb Z\) 没有 \(2^n\) 阶扭元，长正合列因此给出 \(H^1=0\)。对偶性给出 \(H^2=\mathbb Q_2(-1)\)。在对偶空间 \(\mathbb Q_2(1)\) 上，几何弗罗贝尼乌斯作用为 \(5^{-1}\)，所以这里 \(H^2\) 的迹是 \(5\)。三个交替迹是 \(1,0,5\)，相加得 \(6\)。

若去掉 \(\mathbb P^1\) 的 \(0\) 点和无穷远点，得到乘法群 \(\mathbb G_m\)。紧支撑长正合列在零阶给出从 \(\mathbb Q_2\) 到 \(\mathbb Q_2^2\) 的对角映射。这是把常值函数限制到两个边界点。余核是一维，构成 \(H_c^1(\mathbb G_m)\)，且弗罗贝尼乌斯在其上为恒等。因为边界点没有正次数的上同调，顶阶 \(H_c^2\) 仍是 \(\mathbb Q_2(-1)\)，零阶紧支撑上同调则为零。交替迹变成 \(0-1+5=4\)，恰好等于剩下的非零域元素个数。这个例子中，减去两个点在上同调上表现为既去掉零阶的一维，又产生奇数阶的一维。

若只移除无穷远点，得到仿射直线。零阶限制映射变成恒等映射，余核随之消失。只剩顶阶带紧支撑上同调，迹就是底域的大小。

## 在本问题中的作用

上同调提供了一个产生有限维谱的几何机制，为曲线乃至高维簇的零点解释了整数重数与权（[[weil-conjectures]]）。

主线用一种自己构造的 \(\ell\) 进上同调给 Hecke 特征值系统配上 Galois 表示。它建立在背景库中（[[cohomology-in-lib]]）。对环 \(R\) 上的概形 \(X\) 与 \(R\) 代数 \(\Omega\)，它是 \(\mathbb Q_\ell\otimes H^n(X\times_R\Omega,\mathbb Z_\ell)\)，\(\Omega\) 在 \(R\) 上的一个自同构群作用在上面。这里 \(H^n\) 是一个检验环范畴上的函子之间的 Ext 群，系数 \(\mathbb Z_\ell\) 由局部常值的 \(\mathbb F_\ell\) 值函数的 Witt 向量给出。背景库没有把这种上同调一般地等同于平展上同调。对它，背景库证明了在 \(\ell\) 可逆的赋值环上系数为 \(\mathbb F_\ell\) 的固有基变换与光滑基变换，以及 Eichler–Shimura 同余关系；对与它并列构造的 Hodge 上同调，背景库证明了 Woods Hole 不动点公式的一半（[[woods-hole-fixed-point]]）。把这些结果用于符号差为 \((1,n-1)\) 的酉相似群的 Kuga–Sato 型整模型（[[kuga-sato-varieties]]），就得到定理 C 的[同余部分](#/book/part-congruences)所用的 Galois 表示。

## 出处

- Artin–Grothendieck–Verdier 1972–1973（《Théorie des topos et cohomologie étale des schémas》）。Milne 1980（《Étale Cohomology》）。
- Lean，commit `72fead10`：这种上同调是 `Lib/Cohomology/Etale/EllAdicCohomology.lean` 中的 `New.Variety.ellAdicCohom`，定义为检验环上的 Ext；`Lib/Cohomology/WoodsHole.lean` 的文件头说明没有陈述与平展上同调或凝聚上同调的比较。固有基变换：`New.Variety.IsProperOver.proper_base_change`（`Lib/Cohomology/ProperBaseChange/Theorem.lean`）；光滑基变换：`New.Variety.isTestCohomEquiv_baseChangeTransition`（`Lib/Cohomology/SmoothBaseChange.lean`）；同余关系：`New.Variety.ellAdicCohom.congruence_relation`（`Lib/Shimura/CongruenceRelation/EichlerShimura.lean`）；Woods Hole：`New.Variety.ellAdicCohom.woods_hole`（`Lib/Cohomology/WoodsHole.lean`）。`Lib/Shimura/Eigenspace.lean` 直接或经由其他文件引入这四者，其中的 `New.Variety.Model.exists_galois_rep` 给出一个 Hecke 特征值系统的 Galois 表示；`Lib/GaloisRep/Main/SeedRepresentation.lean` 用到它，而同余部分（`New/Congruences/`）引入这个库。
