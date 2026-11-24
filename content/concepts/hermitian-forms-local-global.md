## 陈述

设 \(F\) 是数域，二次型都是 \(F\) 上非退化的。

定理 1（Hasse–Minkowski）。二次型在 \(F\) 上迷向（有非零的零点），当且仅当它在每个完备化 \(F_v\) 上迷向（[[places-completions]]）；两个二次型在 \(F\) 上等距，当且仅当它们在每个 \(F_v\) 上等距。非阿基米德局部域上至少五元的二次型都迷向，所以至少五元的二次型在 \(F\) 上迷向当且仅当它在每个实位上不定。

定理 2（Hasse 范数定理）。设 \(L/F\) 是循环扩张。\(x\in F^\times\) 是 \(L\) 的范数，当且仅当它在每个位上是局部范数。对 \(L=F(\sqrt\delta)\)：若 \(x=a_v^2-\delta b_v^2\) 在每个 \(F_v\) 中有解，则 \(x=a^2-\delta b^2\) 在 \(F\) 中有解。

设 \(E/F\) 是二次扩张，共轭记作 \(z\mapsto\bar z\)。\(E\) 上的 Hermite 空间 \((V,h)\)（[[hermitian-spaces]]）的**判别式**是 Gram 矩阵的行列式在 \(F^\times/N(E^\times)\) 中的类。

定理 3（Landherr；局部情形 Jacobowitz）。(a) 在 \(F\) 的有限位 \(v\) 处，\(E_v/F_v\) 上的非退化 Hermite 空间由维数与判别式在 \(F_v^\times/N(E_v^\times)\) 中的类决定（\(v\) 在 \(E\) 中分裂时只由维数决定）；在 \(E\) 中变复的实位处由符号差 \((p_v,q_v)\) 决定。(b) 两个 Hermite 空间在 \(E\) 上等距，当且仅当维数相同、判别式在 \(F^\times/N(E^\times)\) 中相同、在每个变复的实位上符号差相同。(c) 一族局部数据来自一个整体空间，当且仅当几乎所有局部判别式平凡，并且 \(\prod_{v\ \text{有限}}\eta_v(d_v)\prod_{v\ \text{实}}(-1)^{q_v}=1\)，\(\eta_v\) 是 \(E/F\) 的局部二次特征（[[global-class-field-theory]]）。

命题（HR）。设 \(E/F\) 是 CM 扩张（[[cm-fields]]），\(a,b,n\in F\) 全正。则有 \(s,t\in E\) 使 \(a\,s\bar s+b\,t\bar t=n\)。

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

这条路线的数据要求一族指定维数与符号差的 Hermite 空间，每个空间都带一个幺模格（[[hermitian-lattices]]、[[iterated-theta-lifts]]）：全定的 \(X_j\) 与 \(V_j\)；符号差为 \((r+jt-\lfloor\tfrac{m-j}2\rfloor,\lfloor\tfrac{m-j}2\rfloor)\) 的 \(Y_j\)，它在 \(j\le m-2\) 时不定，在 \(j=m-1,m\) 时定号；符号差为 \((k+j-1,m-j)\) 的 \(W_j\)，它在 \(j\le m-1\) 时不定，\(W_m\) 定号（[[hermitian-spaces]]）。路线取 CM 扩张在一切有限位不分歧（[[definite-unitary-groups]]），这时有限位上的幺模格迫使局部判别式平凡；由定理 3 (b)，空间只由维数与各实位的符号差决定，而 (c) 要求 \(q_v\) 为奇数的实位个数是偶数，在每个实位上取同一个符号差时，这由 \([F:\mathbb Q]\) 为偶数保证。路线从这些定理中只用到两个推论：Landherr 定理，以及命题 (HR)；后者用在幺模定号格的质量比的证明中（[[hermitian-representation-hr]]、[[siegel-mass-formula]]）。两者都只依赖二次扩张的 Hasse 范数定理：由它得到至少五元情形的定理 1，再得到 (HR) 与 Landherr 定理（[[lit-global-artin-reciprocity]]、[[lit-hermitian-hasse-principle]]）。

## 出处

- Serre 1973（\(\mathbb Q\) 上的 Hasse–Minkowski 定理）；O'Meara 1963（数域上的二次型）；Cassels–Fröhlich 1967（Hasse 范数定理）；Landherr 1936；Jacobowitz 1962（Hermite 型的局部分类）；Scharlau 1985（Hermite 型的局部–整体原理）。
- alpoge-lean-archive：`src/Development/AbelianVarietyTheory/Proofs/AdelicLatticeProofs/HasseNormTheoremQuadraticExtension.lean`（`GlobalTheory.QNorm.hasseNormSt`）；`src/Development/AbelianVarietyTheory/Proofs/AdelicLatticeProofs/ExistsCongrIffTraceFormsIsometricCm.lean`（`isotropic_of_indefinite`、`landherr_of_hasseNormSt`）；`src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/BinaryHermitianRepresents.lean`（`GlobalTheory.Mass.binary_hermitian_represents`）；`src/Formalism/GL3MeanSquares/GenusMeanAsymptotics/UnimodularClassRepresentatives/MassLandSt.lean`（`HermRepUnram`）。
