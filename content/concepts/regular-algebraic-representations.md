## 定义

设 \(F\) 是数域，\(\pi\) 是 \(\mathrm{GL}_n(\mathbb A_F)\) 的自守表示（[[automorphic-forms-adelic]]）。

### 有限性、尖谱与重数一

Harish-Chandra 有限性：固定开紧子群 \(K_f\subset\mathrm{GL}_n(\mathbb A_{F,f})\)、\(K_\infty\) 的有限维表示与 \(Z(\mathfrak g)\) 的一个余维有限的理想，满足这些条件的自守形式构成有限维空间。尖形式速降，尖谱 \(L^2_{\mathrm{cusp}}\) 离散地分解为不可约表示之和，每个重数有限（Gelfand–Piatetski-Shapiro）。**重数一**（Shalika，Piatetski-Shapiro）：每个尖表示的重数为 \(1\)。**强重数一**（Jacquet–Shalika，Piatetski-Shapiro）：两个尖表示若在几乎所有位处的局部分量同构，则相同。

### 同构和与离散谱

对 \(\mathrm{GL}_{n_i}\) 的尖表示 \(\pi_i\)，**同构和** \(\pi_1\boxplus\dots\boxplus\pi_r\) 是 \(\mathrm{GL}_n\)（\(n=\sum n_i\)）的一个自守表示，几乎所有局部分量是 \(\pi_{1,v}\times\dots\times\pi_{r,v}\) 的非分歧子商（Langlands）。Jacquet–Shalika：同构和由几乎所有位处的 Satake 参数决定，即两族尖表示的 Satake 参数多重集之和若在几乎所有位处相等，则两族差一个置换相同。\(\mathrm{GL}_n\) 的离散谱由 Speh 表示 \(\operatorname{Sp}(\pi,t)\)（\(\pi\) 是 \(\mathrm{GL}_{n/t}\) 的尖表示）组成，\(t>1\) 时它们是 Eisenstein 级数的留数（Mœglin–Waldspurger；局部情形见 [[zelevinsky-segments]]）。

### 自守 \(L\) 函数

\(L(s,\pi)=\prod_vL(s,\pi_v)\) 在 \(\operatorname{Re}s>1\) 绝对收敛（酉规范化），可亚纯延拓并满足 \(L(s,\pi)=\varepsilon(s,\pi)L(1-s,\pi^\vee)\)；尖 \(\pi\) 的 \(L(s,\pi)\) 是整函数，除非 \(n=1\) 且 \(\pi=|\cdot|^{it}\)（Godement–Jacquet）。Rankin–Selberg \(L(s,\pi\times\pi')\) 同样延拓，在 \(s=1\) 有极点当且仅当 \(\pi'\cong\pi^\vee\)（Jacquet–Piatetski-Shapiro–Shalika，Shahidi，Mœglin–Waldspurger），并在 \(\operatorname{Re}s=1\) 上不为零（Jacquet–Shalika，Shahidi）。

### 正则代数、上同调型与共轭自对偶

设 \(F\) 是全实域或 CM 域。\(\pi\) 称为**正则代数的**，如果在每个嵌入 \(\tau\colon F\to\mathbb C\) 处，\(\pi_\infty\) 的无穷小特征平移 \(\tfrac{n-1}2\) 后是 \(n\) 个两两不同的整数（[[discrete-series]]）。Clozel 定理：(i) 正则代数的尖表示是**上同调型的**：存在不可约代数表示 \(W\) 使 \(H^\ast(\mathfrak g,K_\infty;\pi_\infty\otimes W)\ne0\)；(ii) 纯性：存在整数 \(w\)，使 \(\tau\circ c\) 处的无穷小特征是 \(w\) 减去 \(\tau\) 处的；(iii) 对 \(\sigma\in\operatorname{Aut}(\mathbb C)\)，\(\sigma\pi_f\) 仍是一个正则代数尖表示的有限部分。Borel 单射性：尖上同调单射地映入局部对称空间 \(S_{K_f}\) 的上同调，所以以 \(W\) 为系数、有 \(K_f\) 不动向量的上同调型尖表示的个数不超过 \(\dim H^\ast(S_{K_f},V_W)\)。

设 \(F\) 是 CM 域，复共轭 \(c\)，\(F^+\) 为全实子域。\(\pi\) 称为**共轭自对偶的**，如果 \(\pi^c\cong\pi^\vee\)；\((\pi,\chi)\) 称为**极化对**，如果 \(\chi\) 是 \(F^+\) 的 Hecke 特征、在实位处满足符号条件，并且 \(\pi^\vee\cong\pi^c\otimes(\chi\circ N_{F/F^+}\circ\det)\)（[[weak-local-global-lg]]）。来自酉群的表示正是这一类（[[base-change-unitary-gl]]），正则代数的极化尖表示有 Galois 表示（[[galois-reps-automorphic]]）。Gelfand–Kazhdan：尖表示满足 \(\pi^\vee\cong\pi\circ\iota\)，\(\iota(g)={}^tg^{-1}\)。

## 例子

\(n=1\)：正则代数的 Hecke 特征就是代数 Hecke 特征（\(A_0\) 型），例如 \(\mathbb Q(i)\) 上附于 \(y^2=x^3-x\) 的特征；共轭自对偶指 \(\chi^c=\chi^{-1}\)。

\(n=2\)，\(F=\mathbb Q\)：偶数权 \(k\ge2\) 的新形式 \(f\) 给出尖表示 \(\pi_f\)，\(\pi_\infty\) 的无穷小特征（酉规范化）是 \(\{\tfrac{k-1}2,-\tfrac{k-1}2\}\)，平移 \(\tfrac12\) 后为 \(\{\tfrac k2,1-\tfrac k2\}\)，两两不同的整数，所以正则代数，系数为 \(W=\operatorname{Sym}^{k-2}\)。权 \(1\) 的新形式给出 \(\{0,0\}\)，不正则。（奇数权的新形式要先扭以 \(|\cdot|^{1/2}\) 才是代数的。）Borel 单射性在这里就是 Eichler–Shimura：\(k\ge4\) 时 \(H^1(\mathrm{SL}_2(\mathbb Z),\operatorname{Sym}^{k-2}\mathbb C)\) 的维数是 \(2\dim S_k+1\)，本征形式个数 \(\dim S_k\) 不超过它。

## 在本问题中的作用

弱局部–整体陈述 (LG) 的对象是 CM 域上正则代数的极化尖表示（[[weak-local-global-lg]]）；同构基变换 (BC) 的数据由共轭自对偶尖表示的 Speh 上升组成，其证明中的刚性就是 Jacquet–Shalika 的强重数一（[[isobaric-base-change-bc]]）。秩 \(n\) 文献假设的自守组含尖形式速降、Harish-Chandra 有限性、自守形式的有限性、Jacquet–Shalika 刚性、尖谱、Gelfand–Kazhdan、Clozel 的纯性与上同调性（[[lg-to-counting-chain]]、[[lit-jacquet-shalika-rigidity]]、[[lit-clozel-purity]]、[[lit-clozel-cohomological]]）；扩展假设表 \(H'\) 又加入 CM 域上的 Clozel 共轭陈述、Borel 单射性，以及全实域上的强重数一与 Gelfand–Kazhdan。Borel 单射性给出自守形式个数的上同调界，这是加部计数中“自守形式的个数控制一个整数的大小”的来源（[[one-character-congruence-oc]]）。\(L\) 函数在 \(\operatorname{Re}s=1\) 上不为零这类事实在 Kato 消失陈述的比较中出现；一般的自守 \(L\) 函数是广义黎曼猜想的自然框架（[[extended-riemann-hypothesis]]）。

## 出处

- Borel–Jacquet 1979（Corvallis，自守形式与有限性）；Gelfand–Graev–Piatetski-Shapiro 1969；Shalika 1974；Piatetski-Shapiro 1979；Jacquet–Shalika 1981（Amer. J. Math. 103，强重数一与同构和）；Mœglin–Waldspurger 1989（剩余谱）；Godement–Jacquet 1972；Jacquet–Piatetski-Shapiro–Shalika 1983；Shahidi 1981；Clozel 1990（Ann Arbor，正则代数表示）；Borel 1983（尖上同调的单射性）；Clozel–Harris–Taylor 2008（极化表示）。
- alpoge-lean-archive：`src/Development/AbelianVarietyTheory/PublishedTheorems/GaloisCohomology₂/StrongMultiplicityOne.lean`（`JacquetShalikaRigidity`）；`src/Development/AbelianVarietyTheory/PublishedTheorems/GaloisGeometry₂/ClozelCohomologicalModel.lean`（`ClozelCohomological`）；`src/Development/AbelianVarietyTheory/BlockTheory/ThetaLiftGeometry/GaloisRepresentations.lean`（`ClozelPurity`）；`src/Development/AbelianVarietyTheory/PublishedTheorems/GaloisGeometry₂/GelfandKazhdanDual.lean`（`GelfandKazhdanDual`）；`src/Development/AbelianVarietyTheory/PublishedTheorems/AutomorphicForms₂/` 下的 `HarishChandraFinite.lean`、`ExistsSpanFormsNeBot.lean`（`AutomorphicFormsFiniteGL`）、`CuspDiscreteDecompositionGL.lean`（`CuspidalSpectrumGL`）、`ExistsNormLeHeightPow.lean`（`CuspRapidDecay`）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/PublishedTheorems/GelfandKazhdanReal.lean`（`ClozelConjC`、`BorelInjC`、`StrongMultOneReal`）。
