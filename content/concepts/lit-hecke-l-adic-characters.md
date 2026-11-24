## 陈述

这一束是代数 Hecke 特征的 \(\ell\) 进实现及其局部性质：存在唯一的 \(\ell\) 进特征，它在 \(\ell\) 之上是 de Rham 的、Hodge–Tate 权由无穷型给出，在不分歧处是晶体的，每个位处的 Weil–Deligne 表示就是局部分量；另有一条路线自己的连续性陈述（[[cm-hecke-characters]]、[[l-adic-galois-representations]]）。设 \(E\) 为数域，\(\chi\) 为 \(E\) 的 Hecke 特征，在全正元上 \(\chi_\infty(k)=\prod_{\varphi\colon E\to\mathbb C}\varphi(k)^{n_\varphi}\)（代数的，无穷型 \(n\)），\(\iota\colon\bar{\mathbb Q}_\ell\cong\mathbb C\)。

| 条目 | 代码中的陈述 | 进入路线 | 判定 | 状态 |
|---|---|---|---|---|
| L63 Hecke 特征的 \(\ell\) 进特征 | 对每个 \(\ell\)、\(\iota\) 与代数的 \(\chi\)，存在唯一的连续特征 \(r_\chi\colon G_E\to\bar{\mathbb Q}_\ell^\times\)，经整体 Artin 映射与 \(\chi\) 相差由 \(n\) 决定的 \(\ell\) 进代数因子 | B7 | 忠实 | {{status:classical}} |
| L57 \(r_\chi\) 是 de Rham 的 | 对与 Fontaine 环相联系的周期数据：\(r_\chi\) 在 \(\ell\) 之上每个位 \(w\) 处 de Rham，在嵌入 \(\tau\) 处的 Hodge–Tate 跳跃是 \(-n_{\iota\tau}\) | 经 L58、L64、L65 | 忠实；概念未展开 | {{status:classical}} |
| L58 代数特征的 Weil–Deligne 相容 | 在每个有限位 \(w\)，\(r_\chi|_{G_{E_w}}\) 的 Weil–Deligne 表示等于 \(\chi_w\circ\mathrm{rec}_w\) | B2；经 L64、L66 | 忠实 | {{status:classical}} |
| L64 \(r_\chi\) 的晶体性 | 若 \(\chi\) 在 \(w\mid\ell\) 处不分歧，则 \(r_\chi|_{G_{E_w}}\) 是晶体的 | 经 L65 | 忠实；概念未展开 | {{status:classical}} |
| L65 \(\ell\) 之上的 \(r_\chi\) | 合并：在 \(w\mid\ell\) 处 de Rham、潜晶体，\(\chi\) 不分歧时晶体，Hodge–Tate 跳跃为 \(-n_{\iota\tau}\) | B2、B7 | 忠实；概念未展开 | {{status:classical}} |
| L66 经互反映射的 Hecke 参数 | 在每个有限位 \(w\)，\(r_\chi\) 的 Weil–Deligne 表示等于 \(\mathrm{rc}(\chi_w)\)，\(\mathrm{rc}\) 是任意一个满足 \((\mathrm{LLC}^{-})\) 诸律的映射 | B7 | 忠实 | {{status:classical}} |
| L56 相容数据中的连续性 | 对路线的每个数据，与之相联系的 Weil–Deligne 一侧出现的每个 \(\ell\) 进表示 \(r\colon G\to\mathrm{GL}_a(\bar{\mathbb Q}_\ell)\) 都是连续的 | B5 | 定制 | {{status:unverified}} |

### 与原陈述的差别

L63、L57、L58、L64、L65 是关于代数 Hecke 特征的经典结果：\(r_\chi\) 局部代数，因而在 \(\ell\) 处 de Rham，不分歧时晶体；Weil–Deligne 表示是局部类域论给出的特征。代码把它们写在自己的整体 Artin 映射（见 [[lit-global-artin-reciprocity]]）与自己的周期环上，并以周期数据与 Fontaine 环相联系为前提（[[lit-de-rham-pst]]）；Hodge–Tate 权的符号按代码的约定。L57、L64、L65 用到的周期环没有在本页展开，判定栏标“概念未展开”（[[bespoke-notions-caveat]]）。

L66 用路线的部分局部 Langlands 陈述 \((\mathrm{LLC}^{-})\) 改写 L58：在秩一时，\((\mathrm{LLC}^{-})\) 的秩一律把任何满足诸律的映射在特征上固定为局部类域论，所以 L66 与 L58 说的是同一件事（[[partial-llc]]）。L56 没有对应的已发表定理：它断言路线自己的一类数据中出现的表示是连续的，是为路线裁出的陈述 {{status:code-review}}。

L64 与 L65 在代码中经由 L85，即 \((\mathrm{LLC}^{-})\) 的第二个副本证明，因此形式上依赖开放文献陈述 \(O\)；数学上它们是经典的（[[open-literature-statements]]）。

## 例子

取 \(E=\mathbb Q\)，\(\chi\) 为在每个素数 \(p\) 处不分歧、\(\chi(p)=p\) 的代数 Hecke 特征，无穷型 \(n=1\)。它的 \(\ell\) 进实现是分圆特征 \(\varepsilon_\ell\)：对 \(p\neq\ell\)，\(\varepsilon_\ell(\operatorname{Frob}_p)=p\)。L58 在 \(p\neq\ell\) 处说 \(\varepsilon_\ell|_{G_{\mathbb Q_p}}\) 的 Weil–Deligne 表示是不分歧特征 \(\operatorname{Frob}_p\mapsto p\)；L64 在 \(\ell\) 处说 \(\varepsilon_\ell|_{G_{\mathbb Q_\ell}}\)，即 \(\mathbb Q_\ell(1)\)，是晶体的，这正是 [[lit-de-rham-pst]] 例子中算过的 \(D_{\mathrm{cris}}(\mathbb Q_\ell(1))\)，一维，Hodge–Tate 跳跃只有一个。

## 在本问题中的作用

路线的 Galois 侧把 CM 域上的 Hecke 特征当作秩一的自守表示，用它们的 \(\ell\) 进实现给出 Galois 表示的特征分量与扭（[[cm-hecke-characters]]）。L58 与 L65 是自守性与 Galois 束 B2 的字段，L63、L65、L66 是酉群假设束 B7 的字段，L56 在解析束 B5 中；L57 与 L64 只用来证明其他各条。七条都在代码中证明；L64、L65 经 L85 依赖 \(O\)，其余不用 \(O\)（[[literature-module]]）{{status:code-review}}。

## 出处

- Weil 1956（代数 Hecke 特征）；Serre 1968（\(\ell\) 进表示与局部代数特征）；Fontaine 1994（晶体表示）；Tate 1979（Weil–Deligne 表示与局部类域论）。
- alpoge-lean-archive，文献模块（`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`）：
  - L63 `hecke_l_adic_character_of_literature`；`GlobalTheory.Published.HeckeLAdicCharacter`（`src/Development/AbelianVarietyTheory/PublishedTheorems/AutomorphicForms₂/ExistsUniqueHcharOfFiniteOrder.lean`，`IsAlgPos`、`IsLAdicOf`）。
  - L57 `hecke_l_adic_character_de_rham_of_literature`；`GlobalTheory.Published.HeckeLAdicCharacterDeRham`（`…/PublishedTheorems/GaloisCohomology₂/HeckeLAdicCharacterDeRham.lean`）。
  - L58 `algebraic_character_wd_of_literature`，由 L2、L57、L38 推出；`GlobalTheory.Published.AlgebraicCharacterWD`（`…/PublishedTheorems/GaloisGeometry₂/AlgebraicCharacterWD.lean`）。
  - L64 `hecke_l_adic_character_crystalline_of_literature`；`GlobalTheory.Published.HeckeLAdicCharacterCrystalline`（`…/GaloisCohomology₂/HeckeLAdicCharacterCrystalline.lean`）。
  - L65 `hecke_l_adic_character_above_of_literature`；`GlobalTheory.Published.HeckeLAdicCharacterAbove := GlobalTheory.TripleGal.CharAbove`（`…/Definitions/NonGaloisDescent/CharAbove.lean`）。
  - L66 `hecke_l_adic_parameter_above_of_literature`，由 L58 推出；`GlobalTheory.Published.HeckeLAdicParameterAboveAlt`（`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/HeckeLAdicParameterAbove.lean`）。
  - L56 `ht_card_of_literature`；`GlobalTheory.HeightCounting.HtCard := PhtCmp`（`…/PublishedTheorems/AutomorphicForms₂/HtCard.lean`，`PhtCmp` 在 `…/Definitions/AutomorphicMembership/NonemptyAllIff.lean`）。
