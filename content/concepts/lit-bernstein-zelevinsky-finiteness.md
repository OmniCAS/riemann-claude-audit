## 陈述

这一束是 \(p\) 进 \(\mathrm{GL}_n\) 的光滑表示的基本理论：不可约表示是容许的，Jacquet 函子与抛物诱导保持有限长度，几何引理，以及 Iwahori 不动向量的 Borel–Casselman 定理（[[smooth-representations]]）。记 \(k\) 为非阿基米德局部域，\(G=\mathrm{GL}_n(k)\)，\(P=MN\) 为标准抛物子群，\(r_{N}\) 为 Jacquet 函子，\(i_P\) 为（规范化的）抛物诱导，\(I\) 为 Iwahori 子群，\(B=TN_0\) 为上三角 Borel 子群。

| 条目 | 代码中的陈述 | 进入路线 | 判定 | 状态 |
|---|---|---|---|---|
| L71 Bernstein–Zelevinsky 有限性 | 不可约光滑表示是容许的；\(r_N\) 与 \(i_P\) 保持有限长度；\(i_P\) 与取逆步表示交换 | B1、B7、B8；经 L81、L88；L85（被丢弃） | 忠实 | {{status:classical}} |
| L72 Borel–Casselman | 对容许表示 \(V\)，自然投影 \(V^{I}\to(V_{N_0})^{T(\mathcal O)}\) 是双射 | B8 | 忠实 | {{status:classical}} |
| L77 几何引理 | \(r_N\circ i_P(\sigma)\) 有一个以 \(W_M\backslash W/W_{M'}\) 的双陪集为指标的滤过，各分次块是 \(i\circ w\circ r(\sigma)\) 形的；由此得半单化的公式 | B1；经 L81、L88；L85（被丢弃） | 忠实 | {{status:classical}} |
| L86 不可约推出容许 | \(\mathrm{GL}_n(k)\) 的光滑不可约表示是容许的 | 经 L88 | 忠实 | {{status:classical}} |
| L87 有限长度 | 对 \(n=\sum d_a\)，\(r_N\) 把有限长度的光滑表示变为有限长度的，\(i_P\) 也如此 | 经 L88 | 忠实 | {{status:classical}} |
| L92 几何引理（滤链部分） | L77 中滤过的存在与分次块的描述 | B7 | 忠实 | {{status:classical}} |

### 与原陈述的差别

六条都是 \(p\) 进 \(\mathrm{GL}_n\) 表示论的标准结果，写在代码自己定义的光滑表示、Jacquet 函子与规范化诱导上；L86、L87 是 L71 中前两部分的单独陈述，L92 是 L77 的前一半。L72 是 Borel 与 Casselman 的定理在 \(\mathrm{GL}_n\) 上的形式，没有限制。

## 例子

\(G=\mathrm{GL}_2(\mathbb Q_p)\)，\(\nu=\lvert\cdot\rvert\)。主序列 \(\nu^{1/2}\times\nu^{-1/2}=i_B(\nu^{1/2}\otimes\nu^{-1/2})\) 的长度为 \(2\)，合成因子是 Steinberg 表示 \(\mathrm{St}\) 与平凡表示 \(\mathbf 1\)（[[zelevinsky-segments]]）。

几何引理（L77）：\(W=S_2\) 有两个元素，所以 \(r_{N_0}(\chi_1\times\chi_2)\) 的半单化是 \(\chi_1\otimes\chi_2\oplus\chi_2\otimes\chi_1\)，二维。这里是 \(\nu^{1/2}\otimes\nu^{-1/2}\oplus\nu^{-1/2}\otimes\nu^{1/2}\)，两个分量分别来自 \(\mathrm{St}\) 与 \(\mathbf 1\)，各一维：在规范化的 Jacquet 模中 \(r_{N_0}(\mathbf 1)=\nu^{-1/2}\otimes\nu^{1/2}\)，所以 \(\nu^{1/2}\otimes\nu^{-1/2}\) 来自 \(\mathrm{St}\)。

Borel–Casselman（L72）：\(\dim V^I=\dim(V_{N_0})^{T(\mathbb Z_p)}\)。对主序列两边都是 \(2=\lvert W\rvert\)；对 \(\mathbf 1\) 两边都是 \(1\)；对 \(\mathrm{St}\) 两边也都是 \(1\)（Steinberg 表示的 Iwahori 不动向量是一维的）。\(1+1=2\) 与长度为 \(2\) 一致。

## 在本问题中的作用

这是 \(p\) 进表示论的地基：Zelevinsky 分类、缓增表示与深度零表示的各条都由它们推出（[[lit-zelevinsky-polynomial-ring]]、[[lit-unitary-products-irreducible]]、[[lit-depth-zero-induction]]），在路线中它们给出 \((\mathrm{LLC}^{-})\) 与 (LG) 所需的局部分量的结构（[[partial-llc]]）。L71 在局部表示论束 B1、酉群假设束 B7 与 theta 局部输入束 B8 中都出现，L77 在 B1 中，L92 在 B7 中，L72 在 B8 中；L86、L87 只用来证明缓增表示一条 L88。六条都在代码中无条件地证明，不用 \(O\)（[[literature-module]]）{{status:code-review}}。

## 出处

- Bernstein–Zelevinsky 1976、1977（有限性、几何引理）；Jacquet 1975、Bernstein 1974（不可约推出容许）；Borel 1976、Casselman 1980（Iwahori 不动向量）；Bushnell–Henniart 2006（\(\mathrm{GL}_2\) 的例子）。
- alpoge-lean-archive，文献模块（`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`）：
  - L71 `bernstein_zelevinsky_finiteness_of_literature`；`Published.BernsteinZelevinskyFiniteness`（`src/Development/AbelianVarietyTheory/PublishedTheorems/TwistedTraceFormula/HasFiniteLengthOfIsIrreducible.lean`）。
  - L72 `borel_casselman_of_literature`；`GlobalTheory.Published.BorelCasselman`（`…/TwistedTraceFormula/BorelCasselman.lean`）。
  - L77 `geometric_restriction_of_literature`；`Published.GeometricLemma`（`…/TwistedTraceFormula/ExistsCellOfIsSubquotient.lean`）。
  - L86 `irreducible_admissible_gl_of_literature`；`GlobalTheory.Published.IrreducibleAdmissibleGL`（`…/PublishedTheorems/Divisors₂/IrreducibleAdmissibleGL.lean`）。
  - L87 `standard_functors_finite_length_of_literature`；`GlobalTheory.Published.StandardFunctorsFiniteLength`（`…/Divisors₂/StandardFunctorsFiniteLength.lean`）。
  - L92 `geometric_restriction_filtration_of_literature`；`GlobalTheory.Published.GeometricLemmaFiltration`（`…/TwistedTraceFormula/GeometricLemmaFiltration.lean`）。
