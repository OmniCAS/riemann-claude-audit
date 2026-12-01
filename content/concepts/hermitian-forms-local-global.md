## 陈述

设 \(F\) 是数域，二次型都是 \(F\) 上非退化的。

定理 1（Hasse–Minkowski）。二次型在 \(F\) 上迷向（有非零的零点），当且仅当它在每个完备化 \(F_v\) 上迷向（[[places-completions]]）；两个二次型在 \(F\) 上等距，当且仅当它们在每个 \(F_v\) 上等距。非阿基米德局部域上至少五元的二次型都迷向，所以至少五元的二次型在 \(F\) 上迷向当且仅当它在每个实位上不定。

定理 2（Hasse 范数定理）。设 \(L/F\) 是循环扩张。\(x\in F^\times\) 是 \(L\) 的范数，当且仅当它在每个位上是局部范数。对 \(L=F(\sqrt\delta)\)：若 \(x=a_v^2-\delta b_v^2\) 在每个 \(F_v\) 中有解，则 \(x=a^2-\delta b^2\) 在 \(F\) 中有解。

设 \(E/F\) 是二次扩张，共轭记作 \(z\mapsto\bar z\)。\(E\) 上的 Hermite 空间 \((V,h)\)（[[hermitian-spaces]]）的**判别式**是 Gram 矩阵的行列式在 \(F^\times/N(E^\times)\) 中的类。

定理 3（Landherr；局部情形 Jacobowitz）。(a) 在 \(F\) 的有限位 \(v\) 处，\(E_v/F_v\) 上的非退化 Hermite 空间由维数与判别式在 \(F_v^\times/N(E_v^\times)\) 中的类决定（\(v\) 在 \(E\) 中分裂时只由维数决定）；在 \(E\) 中变复的实位处由符号差 \((p_v,q_v)\) 决定。(b) 两个 Hermite 空间在 \(E\) 上等距，当且仅当维数相同、判别式在 \(F^\times/N(E^\times)\) 中相同、在每个变复的实位上符号差相同。(c) 一族局部数据来自一个整体空间，当且仅当几乎所有局部判别式平凡，并且 \(\prod_{v\ \text{有限}}\eta_v(d_v)\prod_{v\ \text{实}}(-1)^{q_v}=1\)，\(\eta_v\) 是 \(E/F\) 的局部二次特征（[[global-class-field-theory]]）。

命题。设 \(E/F\) 是 CM 扩张（[[cm-fields]]），\(a,b,n\in F\) 全正。则有 \(s,t\in E\) 使 \(a\,s\bar s+b\,t\bar t=n\)。

## 证明

定理 1–3 的证明见出处所列的文献；定理 1 的证明最后归结到二次扩张的定理 2。下面证明命题。写 \(E=F(\sqrt\delta)\)，\(\delta\) 全负。对 \(s=x_1+x_2\sqrt\delta\) 有 \(s\bar s=x_1^2-\delta x_2^2\)。考虑 \(F\) 上的五元二次型
\[
Q=a\,x_1^2-a\delta\,x_2^2+b\,x_3^2-b\delta\,x_4^2-n\,x_5^2 .
\]
在每个实位上前四个系数为正，最后一个为负，所以 \(Q\) 处处不定；由定理 1，\(Q\) 在 \(F\) 上有非零的零点 \(x\)。\(x_5=0\) 不可能：\(a,b\) 全正，\(a\,s\bar s+b\,t\bar t\) 在每个嵌入下正定，只在 \(s=t=0\) 时为零，而 \(x_1,\dots,x_4\) 由 \(s,t\) 决定。所以 \(x_5\neq0\)，除以 \(x_5\) 就得到 \(s,t\)。∎

## 例子

Hasse–Minkowski 中局部条件不可省：\(x^2+y^2-3z^2\) 在 \(\mathbb R\) 上不定，但在 \(\mathbb Q_3\) 上不迷向。若有不全被 \(3\) 整除的解，则 \(x^2+y^2\equiv0\pmod3\) 迫使 \(3\mid x,y\)，于是 \(9\mid3z^2\)，\(3\mid z\)，矛盾。

\(E=\mathbb Q(\sqrt{-3})\)，\(F=\mathbb Q\)。\(2\) 在 \(E\) 中惯性，\(v_2(2)=1\) 是奇数，由 [[local-fields]] 的命题 (c)，\(2\) 不是 \(\mathbb Q_2\) 上的局部范数，所以 \(x^2+xy+y^2=2\) 没有有理解，一维空间 \(\langle1\rangle\) 与 \(\langle2\rangle\) 不等距。但 \(2=1\cdot\bar1+1\cdot\bar1\)，二元型 \(\langle1,1\rangle\) 表示 \(2\)，与命题一致。由定理 3 (b)，\(\langle1,1\rangle\cong\langle2,2\rangle\)：判别式 \(1\) 与 \(4=N(2)\) 相差一个范数，符号差都是 \((2,0)\)。直接看：\((1,1)\) 的模长平方是 \(2\)，它的正交补由 \((1,-1)\) 张成，模长平方也是 \(2\)。

## 在本问题中的作用

主线只用 Landherr 定理的一个弱形式：在含 \(5040\) 次本原单位根的 CM 域上，两个在一切有限位都有标准正交框架的 Hermite 空间，若在每个实位上的符号相同，则在 \(E\) 上等距。这是定理 3 (b) 在局部判别式都平凡时的情形。它的证明不经过 Hasse–Minkowski：对列归纳地找有理的正交框架，用的是二次扩张的 Hasse 范数定理与阿代尔的强逼近，其中一步是全正元在一个二次代数中是两个平方之和，与上面的命题同一类型。这一形式用在以下几处：\(\mathrm U(Y_0)\) 与 \(\mathrm U(W_j)\) 的简单迹公式的比较，把由一个椭圆元构造的空间认作给定的同符号空间（[[equal-multiplicities]]）；交换恒等式，比较同符号的两个空间的 theta 积分，并把一个在有限位有标准正交框架的有理型认作标准空间（[[exchange-identity]]）；Weil 表示的 theta 泛函不依赖于把空间搬到标准空间所用的群元，因为两种选择相差一个有理点（[[weil-representation]]）；阿代尔酉群的 Iwasawa 分解；以及定酉群循环基变换中余循环的 Hasse 原理，Galois 一侧的构造要用它（[[base-change-unitary-gl]]）。主线中的空间在有限位都取标准格，\(E/E^+\) 在有限位不分歧，所以局部判别式都平凡，空间只由各实位的符号决定；(c) 的奇偶条件由 [[definite-unitary-groups]] 的命题 1 保证。

## 出处

- Serre 1973（\(\mathbb Q\) 上的 Hasse–Minkowski 定理）；O'Meara 1963（数域上的二次型）；Cassels–Fröhlich 1967（Hasse 范数定理）；Landherr 1936；Jacobowitz 1962（Hermite 型的局部分类）；Scharlau 1985（Hermite 型的局部–整体原理）。
- Lean（提交 `72fead10`）：`Lib/Adelic/Landherr.lean`（`New.Space.landherr`：符号相同的两个空间相差一个有理的基变换；`New.Core.exists_rat_frame_of_adelic`；`New.exists_sq_add_sq_quadraticAlgebra`：二次代数中的两平方和；`New.U.hasse_principle_coboundary`；`New.Space.exists_x_eq_and_ratEmbed_conj_eq`：符号相同的两个空间相差一个有理的基变换与点的移动）；`Lib/Weil/Construction/CanonicalTheta.lean`（`New.Space.exists_mapsTo_ratVectors`、`New.Space.theta_omega_eq_of_mapsTo_ratVectors`）。用在 `Lib/Adelic/TraceFormula/TraceComparison.lean`（`New.exists_classIntegral_eq`）、`New/Determinant/Exchange/RemovingPlanes.lean`、`New/Determinant/Exchange/StableSpacesStandardData.lean`、`Lib/Adelic/Witt/IwasawaDecomposition.lean` 与 `Lib/GaloisRep/BaseChange/TwistedTraceIdentity.lean`。
- Liu，*The Rhythm of Primes*，附录 B.10，第 467 页；§13.1，第 59 页。
