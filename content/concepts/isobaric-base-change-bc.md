## 陈述

这一页讲定号酉群与 \(\mathrm{GL}_n\) 之间的两个方向的转移：同构基变换陈述 (BC)，从定号酉群到 \(\mathrm{GL}_n\)；下降陈述 (Desc)，从 \(\mathrm{GL}_n\) 回到定号酉群。经典的形式是弱基变换与它的反方向（[[base-change-unitary-gl]]）。记号同 [[lg-construction-architecture]]：\(E\) 是 CM 域，\(U_n\) 是定号酉群，\(\eta\) 是 \(E/E^+\) 的二次特征。

### 同构基变换数据

设 \(\pi\) 是 \(U_n\) 的自守表示。\(\pi\) 的**同构基变换数据**由下列对象组成：(i) 分拆 \(n=N_1+\dots+N_c\)，\(N_i>0\)；(ii) \(\mathrm{GL}_{N_i}(\mathbb A_E)\) 的离散谱中的自守表示 \(V_i\)；(iii) 每个 \(V_i\) 是某个酉的、归一化的、共轭自对偶尖表示的 Speh 上升（[[zelevinsky-segments]]、[[regular-algebraic-representations]]）；(iv) \(V_i\) 的局部分量 \(\sigma_{i,w}\) 与无穷小特征 \(m_i\)；(v) 对每个有限位 \(w\)，\(\mathrm{GL}_n(E_w)\) 的一个不可约表示 \(P_w\)，它是 \(\sigma_{1,w}\times\dots\times\sigma_{c,w}\) 的子商。要求：(vi) \(\pi\) 在 \(w\) 处不分歧时 \(P_w\) 是球表示；(vii) 在惰性位 \(w\) 处，若 \(\pi\) 有 Satake 参数 \(\alpha\)，则 \(P_w\) 的 Satake 参数是 \(\alpha\) 的不分歧基变换；(viii) 在分裂位 \(w\) 处，\(P_w\) 是 \(\pi\) 经 \(U_n(E^+_v)\cong\mathrm{GL}_n(E_w)\) 的局部分量；(ix) 在每个嵌入 \(\tau\) 处，\(\sum_im_i(\tau)\) 等于 \(\pi\) 的权的无穷小特征。由 (iv) 中局部分量的定义（非零的交织映射），每个 \(V_i\) 非零。

**(BC)**：设 \(E/E^+\) 在一切有限位不分歧。则对每个 \(n\ge1\) 与 \(U_n\) 的每个自守表示 \(\pi\)，存在 \(\pi\) 的同构基变换数据。

### 下降

**(Desc)**：对每个 CM 域 \(E\)、素数 \(\ell\)、\(a\ge1\)、作用域 csd 中的尖表示 \(\pi\in A_0(E,a)\)（正则代数，以 \(\eta^a\) 极化，并满足“好”的条件，见 [[lg-construction-architecture]]），以及每个有限位集 \(Z\)，存在与 \(Z\) 不交的不分裂位有限集 \(T\) 与 \(U_a\) 的自守表示 \(U\)，使 \(U\) 在 \(T\) 之外与 \(\pi\) 匹配：在 \(T\) 之外的不分裂位处 \(U\) 不分歧；在分裂位处 \(\pi\) 的局部分量出现在 \(U\) 中；无穷小特征与权相合。代码证明的是 \(T=\varnothing\) 的更强形式。

两条陈述都是代码中的定理；我们只读了陈述与 (BC) 证明的最外层 {{status:code-review}}。

## 证明

(BC) 证明的最外层。代码把 (BC) 归结为三条陈述。**分裂运行**：对每个 \(\pi\) 与至多含一个位的集合 \(S\)，有一个“弱”数据 \(D\)（权相合，并且只在有限个分裂位处可能不匹配），在 \(S\) 中的分裂位处匹配，并在 \(\pi\) 不分歧的每个不分裂位处有 Satake 参数。**惰性运行**：对每个 \(\pi\) 不分歧的惰性位 \(w\)，有一个弱数据，其在 \(w\) 处的 Satake 参数之和是 \(\pi\) 的参数的基变换。**刚性**：同一个 \(\pi\) 的任意两个弱数据，在每个位处诱导表示的子商相同，Satake 参数之和相同。由这三条得到 (BC)：取 \(S=\varnothing\) 的弱数据 \(D_0\)。对分裂位 \(w\)，取 \(S=\{w\}\) 的弱数据 \(D_w\)，\(\pi_w\) 是 \(D_w\) 处诱导表示的子商，由刚性也是 \(D_0\) 处的子商。对 \(\pi\) 不分歧的惰性位 \(w\)，取惰性运行的数据，由刚性 \(D_0\) 在 \(w\) 处的 Satake 参数之和与它相同。于是 \(D_0\) 在每个分裂位与每个不分歧惰性位处都满足要求；在 \(\pi\) 分歧的惰性位处取任意子商。∎

刚性是强重数一型的陈述：两个同构和在几乎所有位处一致，就处处一致，这是强重数一定理（[[regular-algebraic-representations]]）。真正的内容在两条“运行”陈述，即候选数据的存在。代码通过一条关于候选的有限性陈述来证明它们：在给定的惰性位上候选的 Jacquet 特征值只有有限种，在固定的有限集上局部型只有有限种，不动向量的维数有界；这些候选建立在代码称为“标架”的对象上。从 \(\pi\) 产生 \(\mathrm{GL}_N\) 的自守表示的分析机制没有被识别：在所读的陈述中我们没有找到稳定化的扭迹公式；模块层面的导入闭包中有一个关于扭共轭类的简单扭迹公式的模块，它在这里的作用没有确定。

## 例子

一个满足条件的域。\(E=\mathbb Q(\zeta_{12})\)，\(E^+=\mathbb Q(\sqrt3)\)：\(E/E^+\) 在一切有限位不分歧（[[lg-construction-architecture]] 的例子），所以 (BC) 对它适用。

\(n=2\) 的两种数据。若 \(\pi\) 的基变换是尖的，数据是 \(c=1\)、\(N_1=2\)、\(V_1\) 是 \(\mathrm{GL}_2(\mathbb A_E)\) 的共轭自对偶尖表示。若 \(\pi\) 是内窥的，例如来自 \(U_1\times U_1\) 的一对 Hecke 特征，数据是 \(c=2\)、\(N_1=N_2=1\)、\(V_i\) 是 \(E\) 的两个共轭自对偶 Hecke 特征，\(P_w\) 是主序列 \(V_{1,w}\times V_{2,w}\) 的子商。Speh 上升 \(d>1\) 的情形对应非缓增的 \(\pi\)，例如 \(U_2\) 上的一维表示，其基变换是一个 \(\mathrm{GL}_1\) 特征的 \(d=2\) 的 Speh 表示。

## 在本问题中的作用

两个方向的用处不同。(Desc) 是构造弱局部–整体陈述 (LG) 的一个阶段：它把 \(\mathrm{GL}_a\) 上的尖表示放回定号酉群，那里有 (Lim) 给出的 Galois 表示（[[lg-construction-architecture]]）。(BC) 填入酉群假设束 \(P\) 中关于定号酉群基变换的分量，用于主假设清单的构造（[[unitary-group-hypotheses]]）。

### 与文献的差别

文献中，定号酉群的弱基变换由稳定化的扭迹公式得到；内形式与拟分裂情形还有端点分类（出处见下）。(BC) 比它们弱在三处。第一，在 \(\pi\) 分歧的惰性位处，\(P_w\) 只是某个诱导表示的任意子商，需要那里信息的使用者无法从 (BC) 得到。第二，它给出若干个离散自守表示 \(V_i\) 与一族局部表示 \(P_w\)，不断言它们拼成一个整体的同构和、其局部分量处处是 \(P_w\)。第三，它只对 \(E/E^+\) 在一切有限位不分歧的 CM 域陈述。

## 出处

- 基变换：Labesse 2011（Changement de base CM et séries discrètes）；Mok 2015；Kaletha–Minguez–Shin–White 2014；Clozel–Harris–Labesse 2011（下降与定号酉群的存在）。强重数一：Jacquet–Shalika 1981。Speh 表示：Mœglin–Waldspurger 1989。
- paper-jaswal-zenodo §5.3（相关的输入：强循环基变换、定号群的弱基变换、Jacquet–Shalika 刚性等）；paper-rubinstein-zeta §III.9（定号群基变换的一个字段由 (BC) 填入）。
- alpoge-lean-archive：`src/Development/WeilBound/RepresentationTheoryGL/ArchimedeanBaseChange/ArchimedeanBaseChangeProof/BaseChangeIsobaricNOf.lean`（`IsBaseChangeN`、`BaseChangeIsobaricN`、`RunSplit`、`RunInert`、`Rigid`、`core_of`）；`src/Development/AutomorphicArithmetic/Foundations/BaseChangeIdentities/DefiniteNHolds.lean`（`UpperTheory.BaseChangeIdentities.baseChangeN`）；`src/Development/WeilBound/RepresentationTheoryGL/ArchimedeanBaseChange/ArchimedeanBaseChangeProof/SatakeExponents/UniformizerValuations/StrictJoinCandidates/CandSt.lean`（`CandFin`）；`src/Development/AbelianVarietyTheory/PublishedTheorems/GaloisCohomology₂/BaseChangeDefiniteUnitary.lean`（`IsLocCompGL`：局部分量要求非零的交织映射）；`src/Development/AbelianVarietyTheory/Definitions/GaloisGeometry/MatchOfMatchOffTEmpty.lean`（`DescOffT`、`MatchOffT`、`descOffT_of_desc`）；`src/Development/AbelianVarietyTheory/Statements/EllipticCurveLevels/ClosedAtLConclusionOfMem.lean`（`Desc`、`Match`）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/BaseChangeDescent/BcBackOffT.lean`（`desc`、`descOffT`）；`src/Development/AbelianVarietyTheory/Definitions/Divisors/SimpleTwistedTraceFormulaStable.lean`。
