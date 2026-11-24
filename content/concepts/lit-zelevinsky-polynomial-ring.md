## 陈述

这一束是 Zelevinsky 对 \(p\) 进 \(\mathrm{GL}_n\) 不可约表示的分类：片段表示、本质平方可积表示与片段、Grothendieck 环是片段上的多项式环、Langlands 分类的穷尽与唯一性、标准模的余基座、一般表示，以及乘积的不可约判据，外加一条关于洗牌代数的代数定理（[[zelevinsky-segments]]）。记号同 [[zelevinsky-segments]]：\(\nu=\lvert\det\rvert\)，片段 \(\Delta=[\rho,\rho\nu^{l-1}]\)，\(Z(\Delta)\)、\(L(\Delta)\)，多重片段 \(\mathfrak m\)，\(\times\) 为抛物诱导的乘积。

| 条目 | 代码中的陈述 | 进入路线 | 判定 | 状态 |
|---|---|---|---|---|
| L79 片段表示 | \(\rho\) 尖，\(l\ge1\)：\(\rho\times\rho\nu\times\cdots\times\rho\nu^{l-1}\) 有唯一不可约子表示，它的（相应块的）Jacquet 模是 \(\rho\otimes\rho\nu\otimes\cdots\otimes\rho\nu^{l-1}\) | 经 L80 | 忠实 | {{status:classical}} |
| L73 本质平方可积等于片段 | \(\delta\) 不可约：某个扭平方可积当且仅当 \(\delta=L(\Delta)\) | B1；经 L88、L95 | 特殊情形（特征零） | {{status:classical}} |
| L95 平方可积推出片段 | \(\delta\) 平方可积 \(\Rightarrow\) \(\delta=L(\Delta)\) | B1 | 特殊情形（特征零） | {{status:classical}} |
| L78 任意片段类的 Grothendieck 环 | 对任意一组满足片段类条件的 \(Z(\Delta)\)：\(\bigoplus_nK_0(\mathrm{GL}_n)\cong\mathbb Z[X_\Delta]\)，\(\times\) 对应乘法，\(Z(\Delta)\mapsto X_\Delta\) | 经 L80 | 忠实 | {{status:classical}} |
| L80 Zelevinsky 多项式环 | 存在这样的片段类与环同构 | B1、B7、B8；经 L81；L85（被丢弃） | 忠实 | {{status:classical}} |
| L82 Langlands 穷尽 | 每个不可约表示是某个 \(L(\mathfrak m)\) | B1；经 L88；L85（被丢弃） | 特殊情形（特征零） | {{status:classical}} |
| L83 Langlands 多重片段 | \(\mathfrak m\) 由表示唯一决定；若 \(x_0=L(\mathfrak m)\)、\(x_1=L(\mathfrak n)\)、\(y=L(\mathfrak m+\mathfrak n)\)，则 \(y\) 是 \(x_0\times x_1\) 的子商 | B1；经 L88；L85（被丢弃） | 特殊情形（特征零） | {{status:classical}} |
| L84 标准模的余基座 | 按标准次序排列的 \(L(\Delta_1)\times\cdots\times L(\Delta_r)\) 的余基座是不可约的 | B1、B7；经 L88；L85（被丢弃） | 特殊情形（特征零） | {{status:classical}} |
| L76 一般表示是不连接片段之积 | \(\pi\) 一般 \(\Rightarrow\) \(\pi\cong L(\Delta_1)\times\cdots\times L(\Delta_h)\)，诸 \(\Delta_i\) 两两不相连 | B1 | 较弱（一个方向，特征零） | {{status:classical}} |
| L96 完全不交的乘积 | 若 \(\pi_1,\pi_2\) 的尖支集中没有 \(\sigma\cong\sigma'\nu^{j}\)（\(\lvert j\rvert\le1\)），则 \(\pi_1\times\pi_2\) 不可约 | B1；经 L97 | 忠实 | {{status:classical}} |
| L97 不连接的乘积 | 若尖支集中没有 \(\sigma\cong\sigma'\otimes\chi\)（\(\chi\) 不分歧），则 \(\pi_1\times\pi_2\) 不可约 | B7 | 忠实 | {{status:classical}} |
| L94 Radford 定理 | \(K\) 特征零，\(A\) 全序：\(A\) 上的洗牌代数是以 Lyndon 词为变元的多项式代数 | B8 | 忠实 | {{status:classical}} |

### 与原陈述的差别

标“特征零”的六条只对特征零的局部域（\(\mathbb Q_p\) 的有限扩张）陈述；这些分类对一切非阿基米德局部域成立。路线只用 \(p\) 进域，所以这一限制不影响使用，但形式上是特殊情形。L76 只有 Zelevinsky 定理的一个方向：一般表示是不连接片段之积；反方向（这样的积是一般的）没有陈述。L96 与 L97 的假设比经典判据强（L96 连 \(j=0\) 也排除），结论是经典判据的推论。L94 不是表示论：Radford 的定理在这里用来证明乘积公式中的组合恒等式。

## 例子

\(\mathrm{GL}_2(\mathbb Q_p)\)，\(\rho=\mathbf 1_{\mathrm{GL}_1}\)，\(\Delta=[\nu^{-1/2},\nu^{1/2}]\)。尖支集为 \(\{\nu^{1/2},\nu^{-1/2}\}\) 的多重片段有两个：\(\{\Delta\}\)，\(L=\mathrm{St}\)；\(\{[\nu^{1/2}],[\nu^{-1/2}]\}\)，\(L=\mathbf 1\)。这是 L82、L83 的分类。在 Grothendieck 环中（L80），\(Z(\Delta)=\mathbf 1\)，所以
\[
X_{[\nu^{1/2}]}\,X_{[\nu^{-1/2}]}=[\nu^{1/2}\times\nu^{-1/2}]=[\mathbf 1]+[\mathrm{St}]=X_\Delta+[\mathrm{St}],
\]
即 \([\mathrm{St}]=X_{[\nu^{1/2}]}X_{[\nu^{-1/2}]}-X_\Delta\)。两个片段 \([\nu^{1/2}]\)、\([\nu^{-1/2}]\) 相连，所以 \(\nu^{1/2}\times\nu^{-1/2}\) 可约，这时 L96 的假设不成立。而 \(\nu\times\nu^{-1}\) 中两个特征相差 \(\nu^{2}\)，满足 L96 的假设，乘积不可约：片段 \([\nu]\) 与 \([\nu^{-1}]\) 不相连，因为它们的并缺少 \(\nu^{0}\)。

L94：在字母表 \(a<b\) 上，\(a\mathbin{\text{ш}}b=ab+ba\)，所以 \(ba=a\mathbin{\text{ш}}b-ab\)；Lyndon 词 \(a,b,ab,aab,abb,\dots\) 生成整个洗牌代数且代数无关。

## 在本问题中的作用

Zelevinsky 分类是局部 Langlands 对应在 \(\mathrm{GL}_n\) 上的组合骨架：路线的部分局部 Langlands 陈述 \((\mathrm{LLC}^{-})\) 的律就是对片段与 Langlands 分类写的（[[partial-llc]]、[[local-langlands-gln]]）。这一束有八条进入局部表示论束 B1，L80、L84、L97 进入酉群假设束 B7，L80 与 L94 进入 theta 局部输入束 B8。十二条都在代码中无条件地证明，不用 \(O\)（[[literature-module]]）{{status:code-review}}；其中 L80、L82、L83、L84 也是产生 L85 的引理中被丢弃的假设（[[trivial-literature-slots]]）。

## 出处

- Zelevinsky 1980（片段、多项式环、分类、一般表示）；Bernstein–Zelevinsky 1977（乘积的不可约）；Silberger 1978（Langlands 商）；Radford 1979（洗牌代数）；Kudla 1994 的讲义（分类的综述）。
- alpoge-lean-archive，文献模块（`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`）；陈述在 `src/Development/AbelianVarietyTheory/PublishedTheorems/` 下：
  - L79 `segment_representation_of_literature`；`GlobalTheory.Published.SegmentRepresentation`（`TwistedTraceFormula/SegmentRepresentation.lean`）。
  - L73 `ess_square_integrable_segments_of_literature`；`GlobalTheory.Published.EssSquareIntegrableSegments`（`GaloisGeometry₂/EssSquareIntegrableSegments.lean`）。L95 `square_integrable_segment_of_literature`，由 L73 推出；`GlobalTheory.Published.SquareIntegrableSegment`（`GaloisCohomology₂/SquareIntegrableSegment.lean`）。
  - L78 `grothendieck_ring_polynomial_of_literature`；`GlobalTheory.Published.GrothendieckRingPolynomial`（`TwistedTraceFormula/GrothendieckRingPolynomial.lean`）。L80 `zelevinsky_polynomial_ring_of_literature`，由 L71、L79、L78 推出；`Published.ZelevinskyPolynomialRing`（`TwistedTraceFormula/ExistsCellOfIsSubquotient.lean`）。
  - L82、L83、L84 `langlands_exhaustion_gl_of_literature`、`langlands_multisegments_of_literature`、`standard_cosocle_gl_of_literature`；`GlobalTheory.Published.LanglandsExhaustionGL`、`LanglandsMultisegments`、`StandardCosocleGL`（`GaloisCohomology₂/` 下同名文件）。
  - L76 `generic_unlinked_gl_of_literature`；`GlobalTheory.Published.GenericUnlinkedGL`（`GaloisCohomology₂/GenericUnlinkedGL.lean`）。
  - L96 `totally_disjoint_product_irreducible_of_literature`；L97 `unlinked_product_irreducible_of_literature`，由 L96 推出；`GlobalTheory.Published.TotallyDisjointProductIrreducible`、`UnlinkedProductIrreducible`（`GaloisGeometry₂/` 下同名文件）。
  - L94 `radford_shuffle_polynomial_of_literature`；`Published.RadfordShufflePolynomial`（`TwistedTraceFormula/RadfordShufflePolynomialHolds.lean`）。
