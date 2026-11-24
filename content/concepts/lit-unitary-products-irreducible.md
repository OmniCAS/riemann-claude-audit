## 陈述

这一束是 \(p\) 进 \(\mathrm{GL}_n\) 的酉表示与缓增表示的三条：酉表示之积不可约，缓增表示是平方可积表示之积，以及一般酉表示的分类（[[zelevinsky-segments]]、[[smooth-representations]]）。记号同 [[lit-zelevinsky-polynomial-ring]]。

| 条目 | 代码中的陈述 | 进入路线 | 判定 | 状态 |
|---|---|---|---|---|
| L70 酉乘积不可约 | \(\pi_1,\pi_2\) 光滑、不可约、可酉化：\(\pi_1\times\pi_2\) 不可约 | B1、B7、B8 | 忠实 | {{status:classical}} |
| L88 缓增表示 | \(\pi\) 不可约：\(\pi\) 缓增当且仅当 \(\pi\cong\delta_1\times\cdots\times\delta_h\)，诸 \(\delta_i\) 平方可积 | B1 | 特殊情形（特征零） | {{status:classical}} |
| L91 一般酉对偶 | \(\pi\) 不可约、可酉化且一般：\(\pi\) 是平方可积表示与补序列 \(\delta\nu^{\alpha}\times\delta\nu^{-\alpha}\)（\(0<\alpha<\tfrac12\)）之积 | B7 | 较弱（一个方向，特征零） | {{status:classical}} |

### 与原陈述的差别

L70 是 Bernstein 的定理，没有限制。L88 是缓增表示的分类在特征零的情形；它在代码中由几何引理、有限性与 Zelevinsky 分类推出。L91 只有一般酉对偶的分类的一个方向，即每个一般的酉表示都是这种形状；反方向（这样的积是酉的、一般的）没有陈述。

## 例子

\(\mathrm{GL}_2(\mathbb Q_p)\)。补序列 \(\nu^{\alpha}\times\nu^{-\alpha}\) 在 \(0<\alpha<\tfrac12\) 时不可约、一般且可酉化，这是 L91 的形状（\(\delta=\mathbf 1_{\mathrm{GL}_1}\)）。\(\alpha\to\tfrac12\) 时它变得可约，合成因子是 \(\mathrm{St}\) 与 \(\mathbf 1\)（[[lit-bernstein-zelevinsky-finiteness]] 的例子）：\(\mathbf 1\) 是酉的但不一般，\(\mathrm{St}\) 平方可积。两个酉特征之积 \(\chi_1\times\chi_2\)（\(\lvert\chi_i\rvert=1\)）由 L70 不可约，由 L88 缓增。

## 在本问题中的作用

自守表示的局部分量是酉的，尖表示的局部分量是一般的；路线用这三条确定 (LG) 与 \((\mathrm{LLC}^{-})\) 所涉及的局部分量的形状，特别是缓增性（[[weak-local-global-lg]]、[[partial-llc]]）。L70 在局部表示论束 B1、酉群假设束 B7 与 theta 局部输入束 B8 中都出现，L88 在 B1 中，L91 在 B7 中。三条都在代码中无条件地证明，不用 \(O\)（[[literature-module]]）{{status:code-review}}。

## 出处

- Bernstein 1984（酉乘积的不可约）；Jacquet 1977、Zelevinsky 1980（缓增表示）；Tadić 1986（\(\mathrm{GL}_n\) 的酉对偶）。
- alpoge-lean-archive，文献模块（`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`）；陈述在 `src/Development/AbelianVarietyTheory/PublishedTheorems/` 下：
  - L70 `bernstein_unitary_product_irreducible_of_literature`；`GlobalTheory.Published.BernsteinUnitaryProductIrreducible`（`TwistedTraceFormula/BernsteinUnitaryProductIrreducible.lean`）。
  - L88 `tempered_product_of_square_integrable_of_literature`，由 L77、L71、L86、L87、L73 等推出；`GlobalTheory.Published.TemperedProductOfSquareIntegrable`（`GaloisGeometry₂/TemperedProductOfSquareIntegrable.lean`）。
  - L91 `generic_unitary_dual_gl_of_literature`；`GlobalTheory.Published.GenericUnitaryDualGL`（`GaloisCohomology₂/IsComplementaryProductOfIsCuspidal.lean`）。
