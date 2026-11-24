## 陈述

### 函子性

设 \(G,H\) 是数域 \(F\) 上的约化群，\({}^LH\to{}^LG\) 是 \(L\) 群之间的 \(L\) 同态。Langlands 的**函子性**原理预言：对 \(H\) 的每个自守表示 \(\pi\)，存在 \(G\) 的自守表示 \(\Pi\)，几乎所有位处的 Satake 参数是 \(\pi\) 的 Satake 参数经这个同态的像。路线用到的是已证明的几种情形：沿循环扩张的基变换与自守诱导、酉群到 \(\mathrm{GL}_n\) 的基变换与它的下降，以及 Jacquet–Langlands 对应（[[hilbert-modular-forms]]）。

### 扭迹公式与循环基变换

对循环扩张 \(E/F\) 与 \(\operatorname{Gal}(E/F)\) 的生成元 \(\sigma\)，**扭迹公式**比较 \(\mathrm{GL}_n(\mathbb A_E)\rtimes\langle\sigma\rangle\) 上的扭迹与 \(\mathrm{GL}_n(\mathbb A_F)\) 上的迹：几何一侧是扭轨道积分，靠基变换的基本引理与 \(\mathrm{GL}_n(F)\) 的轨道积分匹配；谱一侧于是给出两边自守表示的对应（Arthur–Clozel，[[pretrace-formula]]）。酉群的情形还要用到扭迹公式的稳定化（Labesse，Mok）。

定理（Arthur–Clozel）。设 \(E/F\) 是素数 \(\ell\) 次循环扩张。(a) 对 \(\mathrm{GL}_n(\mathbb A_F)\) 的尖表示 \(\pi\)，存在 \(\mathrm{GL}_n(\mathbb A_E)\) 的自守表示 \(\operatorname{BC}(\pi)\)，在几乎所有位处是局部基变换；非分歧时，\(F\) 中惰性的位处它的 Satake 参数是 \(\pi_v\) 的 Satake 参数的 \(\ell\) 次幂，分裂的位处与 \(\pi_v\) 相同。\(\operatorname{BC}(\pi)\) 是尖的，除非 \(\pi\cong\pi\otimes(\eta\circ\det)\) 对 \(E/F\) 的某个非平凡特征 \(\eta\) 成立，那时它是 \(\ell\) 个共轭尖表示的同构和。(b) 满足 \(\Pi^\sigma\cong\Pi\) 的尖表示 \(\Pi\) 都是某个 \(\operatorname{BC}(\pi)\)。

### 酉群与 \(\mathrm{GL}_n\)

定理（弱基变换；Labesse，Mok，Kaletha–Minguez–Shin–White）。设 \(E/F\) 是 CM 扩张，\(U\) 是 \(E/F\) 的 \(n\) 元酉群（Mok 处理拟分裂的情形，Labesse 处理无穷处为离散序列的内形式，包括定号酉群）。对 \(U\) 的自守表示 \(\pi\)（在 Labesse 的情形要求上同调型），存在 \(\mathrm{GL}_n(\mathbb A_E)\) 的自守表示 \(\Pi=\Pi_1\boxplus\dots\boxplus\Pi_r\)，诸 \(\Pi_i\) 是共轭自对偶的离散表示，并且在一切分裂位与 \(\pi\) 非分歧的惰性位处，\(\Pi_w\) 是 \(\pi_v\) 的局部基变换（[[regular-algebraic-representations]]、[[definite-unitary-groups]]）。反过来（下降；Clozel–Harris–Labesse，Labesse），满足符号条件的正则代数共轭自对偶尖表示来自定号酉群，在分裂位与非分歧惰性位处局部匹配。

## 例子

\(n=1\)：基变换是与范数复合，\(\chi\mapsto\chi\circ N_{E/F}\)。

\(n=2\)，\(E=\mathbb Q(i)\)，\(F=\mathbb Q\)。设 \(f\) 是附于 \(y^2=x^3-x\)（导子 \(32\)）的权 \(2\) 新形式，它在 \(\mathbb Q(i)\) 上有复乘，\(\pi_f\cong\pi_f\otimes\chi_4\)，所以 \(\operatorname{BC}(\pi_f)=\chi\boxplus\chi^c\)，\(\chi\) 是 \(\mathbb Q(i)\) 上相应的 Hecke 特征，不是尖的。在惰性素数 \(p\equiv3\pmod4\) 处 \(a_p=0\)，规范化的 Satake 参数是 \(\{i,-i\}\)，平方得 \(\{-1,-1\}\)；另一边 \((p)\) 的准素生成元是 \(-p\)，\(\chi\) 与 \(\chi^c\) 在 \((p)\) 处的规范化值都是 \(-1\)，两边相符。没有复乘的新形式（例如 \(\Delta\)）的基变换是尖的。

## 在本问题中的作用

代码中这些定理都有自己的形式，而且都在代码中证明。同构基变换 (BC) 是定号酉群到 \(\mathrm{GL}_n\) 的弱基变换的一个更弱的版本，下降 (Desc) 是上面下降陈述的形式（[[isobaric-base-change-bc]]）；(BC) 进入秩 \(n\) 文献假设，(Desc) 进入扩展假设表 \(H'\) 并用于构造 (LG)（[[lg-to-counting-chain]]、[[lg-construction-architecture]]）。\(H'\) 中还有：CM 域上素数次循环扩张的基变换与下降（对正则无穷小特征的尖表示，要么自扭，要么有基变换），全实域到 CM 二次扩张的 \(\mathrm{GL}_2\) 基变换，以及秩二的下降；全实域上 \(\mathrm{GL}_2\) 的 Galois 表示由后两者与 (LG) 推出。在读过的陈述中没有找到稳定化的扭迹公式；导入闭包中有一个关于简单扭迹公式的模块，作用未判定（[[isobaric-base-change-bc]]）。

## 出处

- Langlands 1970（函子性的问题）；Arthur–Clozel 1989（Annals of Math. Studies 120，循环基变换）；Labesse 2011（Changement de base CM et séries discrètes）；Mok 2015（Memoirs AMS 235）；Kaletha–Minguez–Shin–White 2014；Clozel–Harris–Labesse 2011（构造与下降）。
- \(y^2=x^3-x\) 的 Hecke 特征：Silverman 1994（Advanced Topics in the Arithmetic of Elliptic Curves）。
- alpoge-lean-archive：`src/Development/AutomorphicArithmetic/AutomorphicVarieties/ModularityArgument/BaseChangeUnits/CycCOfCyclic.lean`（`CycC`）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/GaloisLibrary/CrystallineBaseChange/QuadBC0OfQuadBaseChange.lean`（`QuadBC0`）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/ModularityArgument/BaseChangeUnits/Down2.lean`（`Desc2`）；`src/Development/AutomorphicArithmetic/Foundations/BaseChangeIdentities/DefiniteNHolds.lean`（`UpperTheory.BaseChangeIdentities.baseChangeN`）。
