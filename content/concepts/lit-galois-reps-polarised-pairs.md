## 陈述

这一束是 CM 域上正则代数尖表示的 Galois 表示：Clozel 的上同调性与纯性，极化表示的 Galois 表示，以及 \(\ell\) 处的局部–整体相容（[[galois-reps-automorphic]]、[[regular-algebraic-representations]]）。设 \(E\) 为 CM 域，\(E^+\) 为其全实子域，\(\pi\) 为 \(\mathrm{GL}_a(\mathbb A_E)\) 的尖自守表示，\(\iota\colon\bar{\mathbb Q}_\ell\cong\mathbb C\)。

| 条目 | 代码中的陈述 | 进入路线 | 判定 | 状态 |
|---|---|---|---|---|
| L60 Clozel：上同调性 | \(E\) 全复，\(\pi\) 正则代数：\(\pi\) 是上同调的 | B2、B7；经 L69 | 忠实 | {{status:classical}} |
| L61 Clozel：纯性 | \(E\) 全复，\(\pi\) 的无穷小特征在 \(\mathbb Z+\tfrac{a-1}2\) 中：存在整数 \(w_0\)，使对每个嵌入 \(\tau\)，\(\pi\) 在 \(\bar\tau\) 处的无穷小特征是 \(w_0\) 减去 \(\tau\) 处的 | B2；经 L69 | 忠实 | {{status:classical}} |
| L69 正则代数纯性 | \(E\) 为 CM 域，\(\pi\) 正则代数：L61 的纯性成立且 \(\pi\) 上同调 | B7 | 忠实 | {{status:classical}} |
| L59 极化对的 Galois 表示 | \(\pi\) 正则代数，\((\pi,\chi)\) 是极化对（\(\chi\) 为 \(E^+\) 的 Hecke 特征）：存在 \(r\colon G_E\to\mathrm{GL}_a(\bar{\mathbb Q}_\ell)\)、权 \(w\) 与 Hodge–Tate 多重集，满足 (LG) 的比较条件 | B2；经 L62 | 较弱 | {{status:classical}} |
| L62 极化表示的 Galois 表示 | 同 L59，假设换成 \(\pi\) 关于 \(\chi\) 极化 | B7 | 较弱 | {{status:classical}} |
| L67 \(\ell\) 处的局部–整体相容 | \(a\ge2\)，\(\pi\) 共轭自对偶、正则代数：存在满足 (LG) 比较条件的 \(r\)（极化特征为 \(\eta_{E/E^+}^a\)），并且在 \(\ell\) 之上的位 \(w\)，对 \(\pi_w\) 与任意满足 \((\mathrm{LLC}^{-})\) 诸律的映射 \(\mathrm{rc}\)，在 \(\mathrm{rc}(\pi_w)\) 满足一个单值性条件时，\(r|_{G_{E_w}}\) 的 Weil–Deligne 表示与 \(\mathrm{rc}(\pi_w)\) 相容 | 经 L68 | 较弱 | {{status:classical}} |
| L68 局部–整体相容（重复） | 与 L67 同一陈述，由 L67、L85 与 L143 重新推出 | B7 | 较弱 | {{status:classical}} |

### 与原陈述的差别

L60、L61、L69 是 Clozel 的引理：正则代数的尖表示是上同调的，代数尖表示的无穷型是纯的。对 \(a=1\)，L61 就是经典的事实：CM 域上代数 Hecke 特征的无穷型满足 \(n_\tau+n_{\bar\tau}=w\) 与 \(\tau\) 无关。三条都写在代码自己的“正则代数”“上同调”与无穷小特征的定义上。

L59、L62、L67、L68 不是文献中的定理本身，而是路线的弱局部–整体陈述 (LG) 的推论：代码从开放文献陈述 \(O\) 的 (LG) 分量（以及 \((\mathrm{LLC}^{-})\)、局部逆定理等）推出它们 {{status:unverified}}。文献中的对应是极化正则代数尖表示的 Galois 表示，以及它们在 \(\ell\) 处的局部–整体相容，那里断言的是完整的局部–整体相容；代码的形式只要求 (LG) 的比较条件，在 Steinberg 型与大多数分歧的位处只断言维数（[[weak-local-global-lg]]、[[lg-vs-literature]]）。所以判为较弱：在归一化字典成立的前提下，文献中的定理推出它们，反之不然。L68 与 L67 是同一陈述，模块中证明了两次。

## 例子

取 \(E=\mathbb Q(i)\)，\(a=1\)，\(\pi=\psi\) 为椭圆曲线 \(y^2=x^3-x\) 的 Hecke 特征：对 \(\alpha\equiv1\pmod{(2+2i)}\)，\(\psi((\alpha))=\alpha\)。在两个复嵌入 \(\tau,\bar\tau\) 处它的无穷型是 \((1,0)\)，所以 \(n_\tau+n_{\bar\tau}=1\)，L61 的 \(w_0=1\)。它的 \(\ell\) 进实现 \(\psi_\ell\colon G_E\to\bar{\mathbb Q}_\ell^\times\)（[[lit-hecke-l-adic-characters]]）诱导到 \(G_{\mathbb Q}\) 上就是 Tate 模 \(V_\ell E\)：例如 \(p=5=(2+i)(2-i)\)，取 \(\pi_5=-1+2i\equiv1\pmod{(2+2i)}\)，\(\operatorname{tr}\operatorname{Frob}_5=\pi_5+\bar\pi_5=-2\)，而 \(\#E(\mathbb F_5)=5+1-(-2)=8\)，与直接数点一致（\(x=0,1,4\) 给出 \(y=0\)，\(x=2,3\) 各给出两个 \(y\)，加上无穷远点）。

## 在本问题中的作用

这是路线 Galois 侧最重的一束：(LG) 正是关于这些 Galois 表示的陈述，它的证明是路线自己的深部工作（[[weak-local-global-lg]]、[[load-bearing-e-galois-bc]]）。L59 与 L60、L61 是自守性与 Galois 束 B2 的字段；L60、L62、L68、L69 是酉群假设束 B7 的字段。L60、L61、L69 在代码中无条件地证明；L59、L62、L67、L68 依赖 \(O\)，在最终路线上由 (LG) 的证明填入（[[open-literature-statements]]）{{status:code-review}}。

## 出处

- Clozel 1990（上同调性与纯性引理）；Weil 1956；Chenevier–Harris 2013、Harris–Taylor 2001、Shin 2011（极化表示的 Galois 表示）；Caraiani 2012、2014（局部–整体相容）。
- alpoge-lean-archive，文献模块（`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`）：
  - L60 `clozel_cohomological_of_literature`；`GlobalTheory.Published.ClozelCohomological`（`src/Development/AbelianVarietyTheory/PublishedTheorems/GaloisGeometry₂/ClozelCohomologicalModel.lean`）。
  - L61 `clozel_purity_of_literature`；`GlobalTheory.Published.ClozelPurity`（`…/GaloisGeometry₂/ClozelPurity.lean`）。
  - L69 `regular_algebraic_purity_of_literature`，由 L61、L60 推出；`GlobalTheory.Published.RegularAlgebraicPurity`（`…/GaloisGeometry₂/RegularAlgebraicPurity.lean`）。
  - L59 `pair_u_of_literature`，用 `O.galoisRepOfPolarizedPairLit`、L75、L74；L62 `cusp_u_of_literature`，由 L148 与 L59 推出；L67 `carU_local_global_of_literature`，用 `O.caraianiLocalGlobalDual`、L147、L160；L68 `carU_above_l_of_literature`，由 L143、L85、L67 推出。陈述 `UpperTheory.GalS.PairUAlt`、`CuspUAlt`、`CarUAlt` 与比较条件 `IsGalUAlt`（`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/WeightsConj.lean`）。
- paper-jaswal-zenodo §5.3、§6 表 2（CM 域上的 Galois 表示：Weak）。
