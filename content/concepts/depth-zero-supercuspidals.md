## 陈述

记号同 [[smooth-representations]]，\(k=\mathcal O_F/\varpi\) 是 \(q\) 元域，\(K=\mathrm{GL}_n(\mathcal O_F)\)，\(K(1)=1+\varpi M_n(\mathcal O_F)\)，\(K/K(1)\cong\mathrm{GL}_n(k)\)。

### 有限群的特征

有限群 \(\Gamma\) 的复表示由特征决定，不可约特征构成类函数空间的标准正交基。Brauer 诱导定理：每个虚特征是从初等子群的一维特征诱导出的特征的整系数组合；路线所用的零次形式是：对每个表示 \(\rho\)，\(\chi_\rho-\dim\rho=\sum_ic_i\bigl(\operatorname{Ind}_{H_i}^\Gamma\chi_i-\operatorname{Ind}_{H_i}^\Gamma1\bigr)\)，\(c_i\in\mathbb Z\)，\(\chi_i\) 是子群 \(H_i\) 的一维特征。

### Green 的尖特征与 Deligne–Lusztig 理论

\(\mathrm{GL}_n(k)\) 的不可约特征称为尖的，如果它在每个真抛物子群的幺幂根上的平均为零。\(\mathbb F_{q^n}^\times\) 的特征 \(\theta\) 称为**正则的**，如果 \(\theta^{q^i}\ne\theta\)（\(0<i<n\)）。

定理（Green）。\(\mathrm{GL}_n(k)\) 的尖不可约特征与正则特征的 Frobenius 轨道一一对应；对应于 \(\theta\) 的特征 \(\chi_\theta\) 的次数是 \(\prod_{i=1}^{n-1}(q^i-1)\)，在特征值为 \(z,z^q,\dots,z^{q^{n-1}}\)（\(z\) 生成 \(\mathbb F_{q^n}\)）的椭圆正则元上取值 \((-1)^{n-1}\sum_{i=0}^{n-1}\theta(z^{q^i})\)。

Deligne–Lusztig 用 Deligne–Lusztig 簇的 \(\ell\) 进上同调构造虚特征 \(R_T^\theta\)（\(T\) 是 Frobenius 稳定的极大环面，\(\theta\) 是 \(T^F\) 的特征），一切不可约特征都出现在它们之中；当 \(T\) 是 Coxeter 环面（\(T^F\cong\mathbb F_{q^n}^\times\)）而 \(\theta\) 正则时，\((-1)^{n-1}R_T^\theta=\chi_\theta\)。

### 深度零

Moy–Prasad 滤链给每个不可约表示一个**深度**；对 \(\mathrm{GL}_n\)，\(\pi\) 的深度为零当且仅当 \(\pi^{K(1)}\ne0\)。深度零的尖表示都形如 \(\operatorname{c-Ind}_{F^\times K}^{G}\Lambda\)，\(\Lambda|_K\) 由 \(\mathrm{GL}_n(k)\) 的尖表示膨胀而来；反过来这样的紧诱导不可约且是尖的（Moy–Prasad，Morris）。路线所用的两条深度零陈述：(i) 若 \(\pi\) 的尖支集中每个表示的深度为零，则 \(\pi\) 的深度为零；(ii) 对标准抛物子群 \(P=MU\)，被 \(K(1)(U\cap K)\) 固定的向量双射地映到 Jacquet 模中被 \(M\) 的相应子群固定的向量（Moy–Prasad 的 Jacquet 模同构）。深度零尖表示的 Langlands 参数是不分歧扩张上驯特征的诱导，在惯性上为 \(\bigoplus_i\theta^{q^i}\)（[[local-langlands-gln]]）。

### 代数群的模表示

设 \(k\) 的特征为 \(p\)，\(\lambda\) 是 \(\mathrm{GL}_N\) 的支配权，满足 \(\lambda_i-\lambda_j+j-i\le p\)（\(i<j\)，即 \(\lambda\) 在最低 \(p\) alcove 的闭包中）。则诱导模 \(\nabla(\lambda)=H^0(\lambda)\) 是单模，并与 Weyl 模 \(\Delta(\lambda)\) 同构（Jantzen，连接原理）。推论：在大于 \(\lambda\) 的跨度的素数处，多项式表示中 Weyl 模与对偶 Weyl 模的整格局部一致。

## 例子

\(\mathrm{GL}_2(\mathbb F_3)\)。\(\mathbb F_9^\times\) 的 \(8\) 个特征中，\(\theta^3=\theta\) 当且仅当 \(\theta^2=1\)，所以正则特征有 \(6\) 个，构成 \(3\) 个轨道，给出 \(3\) 个次数 \(q-1=2\) 的尖特征。核对：\(\mathrm{GL}_2(\mathbb F_3)\) 有 \(8\) 个共轭类，不可约特征是 \(2\) 个一维特征、\(2\) 个 Steinberg 扭、\((q-1)(q-2)/2=1\) 个主序列与 \(q(q-1)/2=3\) 个尖特征。若 \(\theta\) 的阶为 \(8\)、\(z\) 生成 \(\mathbb F_9^\times\)，则 \(\chi_\theta(z)=-(\zeta_8+\zeta_8^3)=-i\sqrt2\)。紧诱导给出 \(\mathrm{GL}_2(\mathbb Q_3)\) 的一个深度零尖表示，参数在惯性上为 \(\theta\oplus\theta^3\)。

最低 alcove。\(\mathrm{GL}_2\)、\(\lambda=(a,0)\)：条件是 \(a+1\le p\)。\(a\le p-1\) 时 \(\operatorname{Sym}^a\) 是单模；\(a=p\) 时 \(x^p,y^p\) 张成一个真子模，条件恰好失效。

## 在本问题中的作用

Green 的参数化是最终组装的三个顶层假设之一 (G)，用于不可约性的联系条件（[[statement-g-green]]）；它也是部分局部 Langlands 陈述 \((\mathrm{LLC}^{-})\) 中深度零的类型律的来源：\(\mathbb Q_p\) 上扭过的深度零尖表示属于“好”的表示，它们的参数在惯性上由 Green 的正则特征给出（[[partial-llc]]）。深度零的诱导、Moy–Prasad 的 Jacquet 模同构、Brauer 诱导定理的零次形式与 Green 的正则特征都是秩 \(n\) 文献假设局部组中的项（[[lg-to-counting-chain]]、[[lit-depth-zero-induction]]、[[lit-moy-prasad-jacquet-isomorphism]]、[[lit-brauer-induction-degree-zero]]、[[lit-green-regular-characters]]）；同组还有一条不属于表示论的项，Chevalley 关于单位同余子群的定理（[[lit-chevalley-unit-theorem]]）。最低 alcove 的单性用于比较多项式表示中的整格，在整结构的论证中使用（[[lit-lowest-alcove-modules]]）。Deligne–Lusztig 理论本身不进入路线，它说明 Green 的特征在一般约化群中的位置。

## 出处

- Serre 1977（有限群的线性表示，Brauer 定理）；Green 1955；Deligne–Lusztig 1976；Digne–Michel 1991；Moy–Prasad 1994, 1996；Morris 1999；Bushnell–Henniart 2005（深度零的驯对应）；Jantzen 2003（代数群的表示，连接原理与最低 alcove）。
- alpoge-lean-archive，以下路径都在 `src/Development/AbelianVarietyTheory/PublishedTheorems/` 之下：`GaloisCohomology₂/BrauerDegreeZero.lean`（`BrauerDegreeZero`）；`GaloisCohomology₂/GreenRegularCharacters.lean`（`GreenRegularCharacters`）；`GaloisCohomology₂/DepthZeroInduction.lean`（`DepthZeroInduction`）；`GaloisGeometry₂/MoyPrasadJacquetIsoTrivial.lean`（`MoyPrasadJacquetIso`）；`GaloisCohomology₂/ChevalleyUnits.lean`（`ChevalleyUnits`）；`GlobalTheta/WeylDualWeylLatticesAgreeOfLowestAlcove.lean`（`InducedSimpleLowestAlcove`、`weylDualWeylLatticesAgree_of_lowest_alcove`）。
