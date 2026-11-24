## 陈述

记号同 [[smooth-representations]]，\(\nu=|\det|\)。

片段。对 \(\mathrm{GL}_m(F)\) 的尖表示 \(\rho\) 与实数 \(a\le b\)，\(b-a\in\mathbb Z\)，**片段**是 \(\Delta=[\rho\nu^a,\rho\nu^b]=\{\rho\nu^a,\rho\nu^{a+1},\dots,\rho\nu^b\}\)，长度 \(b-a+1\)。两个片段**相连**，如果它们的并仍是片段而互不包含；\(\Delta\) **先于** \(\Delta'\)，如果二者相连且 \(\Delta'\) 的起点在 \(\Delta\) 的起点右边。**多重片段**是片段的有限多重集。

定理 1（Bernstein–Zelevinsky，Zelevinsky）。\(\rho\nu^a\times\dots\times\rho\nu^b\) 有唯一不可约子表示 \(Z(\Delta)\) 与唯一不可约商 \(L(\Delta)\)。\(L(\Delta)\) 本质平方可积，并且每个本质平方可积的不可约表示是唯一一个 \(L(\Delta)\)；当 \(\rho\) 酉且 \(a=-b\) 时 \(L(\Delta)\) 平方可积。\(L(\Delta_1)\times\dots\times L(\Delta_r)\) 不可约当且仅当诸 \(\Delta_i\) 两两不相连；对 \(Z\) 同样成立。

定理 2（Zelevinsky 分类与多项式环）。把多重片段 \(\mathfrak m=\{\Delta_1,\dots,\Delta_r\}\) 排成 \(i<j\) 时 \(\Delta_i\) 不先于 \(\Delta_j\)，则 \(Z(\Delta_1)\times\dots\times Z(\Delta_r)\) 有唯一不可约子表示 \(Z(\mathfrak m)\)，\(\mathfrak m\mapsto Z(\mathfrak m)\) 是多重片段到不可约表示的双射。以 \(\times\) 为乘法的 Grothendieck 环 \(\bigoplus_n K_0(\mathrm{GL}_n(F))\) 是以诸 \(Z(\Delta)\) 为变元的多项式环。

定理 3（Langlands 分类）。按同样的次序，**标准模** \(L(\Delta_1)\times\dots\times L(\Delta_r)\) 有唯一不可约商（余底）\(L(\mathfrak m)\)，每个不可约表示是唯一一个 \(L(\mathfrak m)\)。缓增表示恰是平方可积表示之积 \(\delta_1\times\dots\times\delta_r\)（这样的积不可约）。

一般表示。设 \(\psi_U\) 是上三角幺幂群的非退化特征。**Whittaker 泛函**是满足 \(\lambda(\pi(u)v)=\psi_U(u)\lambda(v)\) 的线性泛函；有非零 Whittaker 泛函的不可约 \(\pi\) 称为**一般的**，这时泛函在差一个常数下唯一（Gelfand–Kazhdan，Shalika）。定理（Zelevinsky）：\(\pi\) 一般当且仅当 \(\pi\cong L(\Delta_1)\times\dots\times L(\Delta_r)\)，诸 \(\Delta_i\) 两两不相连，即标准模不可约。\(\mathrm{GL}_n\) 的尖自守表示的局部分量都是一般的。

Speh 表示。对酉的本质平方可积 \(\delta=L(\Delta)\) 与 \(t\ge1\)，\(\operatorname{Sp}(\delta,t)=L(\mathfrak m)\)，\(\mathfrak m=\{\Delta\nu^{(t-1)/2},\Delta\nu^{(t-3)/2},\dots,\Delta\nu^{-(t-1)/2}\}\)，即 \(\delta\nu^{(t-1)/2}\times\dots\times\delta\nu^{-(t-1)/2}\) 的唯一不可约商。它是酉的（Tadić）。

Rankin–Selberg 局部因子。对 \(\mathrm{GL}_n\times\mathrm{GL}_m\) 的一般表示 \(\pi,\pi'\)，Jacquet–Piatetski-Shapiro–Shalika 用 Whittaker 函数的 zeta 积分定义 \(L(s,\pi\times\pi')\) 与 \(\varepsilon(s,\pi\times\pi',\psi)\)。非分歧时，若 Satake 参数为 \(\alpha_i\)、\(\beta_j\)，则 \(L(s,\pi\times\pi')=\prod_{i,j}(1-\alpha_i\beta_jq^{-s})^{-1}\)。局部逆定理（Henniart）：\(\mathrm{GL}_n\) 的两个中心特征相同的尖表示 \(\pi_1,\pi_2\)，若对一切 \(1\le r\le n-1\) 与 \(\mathrm{GL}_r\) 的一切不可约 \(\tau\) 有 \(\varepsilon(s,\pi_1\times\tau,\psi)=\varepsilon(s,\pi_2\times\tau,\psi)\)，则 \(\pi_1\cong\pi_2\)。代码中的形式只用 \(\mathrm{GL}_{n-1}\) 的扭，也不假设中心特征相同；它与 Henniart 的陈述的关系在 [[lit-local-converse-theorem]] 一页判定。

## 例子

\(\mathrm{GL}_2\)，\(\rho\) 取 \(\mathrm{GL}_1\) 的平凡特征。\(\Delta=[\nu^{-1/2},\nu^{1/2}]\)：\(Z(\Delta)\) 是平凡表示，\(L(\Delta)=\mathrm{St}\)。多重片段 \(\{[\nu^{1/2}],[\nu^{-1/2}]\}\)：两个片段相连，\(L(\mathfrak m)\) 是 \(\nu^{1/2}\times\nu^{-1/2}\) 的商，即平凡表示；所以 \(\operatorname{Sp}(1,2)\) 是 \(\mathrm{GL}_2\) 的平凡表示。St 是一般的，平凡表示不是（它的标准模可约）。\(\mathrm{GL}_2\times\mathrm{GL}_1\) 的非分歧因子：\(L(s,\pi\times\chi)=(1-\alpha\chi(\varpi)q^{-s})^{-1}(1-\beta\chi(\varpi)q^{-s})^{-1}\)。

## 在本问题中的作用

这里的定理都以代码中定理的形式出现在秩 \(n\) 文献假设的局部组与酉群假设束 \(P\) 中（[[lg-to-counting-chain]]、[[unitary-group-hypotheses]]）：Zelevinsky 多项式环、完全不交的积的不可约性、片段与本质平方可积表示、缓增表示、一般表示与不相连的片段、Langlands 多重片段的唯一性与穷尽、标准模的余底、局部逆定理（[[lit-zelevinsky-polynomial-ring]]、[[lit-generic-unlinked]]、[[lit-langlands-multisegments]]、[[lit-local-converse-theorem]]）。部分局部 Langlands 陈述 \((\mathrm{LLC}^{-})\) 把片段送到 \(\operatorname{rec}(\rho)\otimes\mathrm{Sp}(k)\)，并与 Langlands 分类相容（[[partial-llc]]、[[local-langlands-gln]]）；它没有 \(L\) 因子与 \(\varepsilon\) 因子，所以 Rankin–Selberg 因子对真正的局部 Langlands 对应的刻画不进入路线。同构基变换 (BC) 的数据用尖表示的 Speh 上升（[[isobaric-base-change-bc]]）。

## 出处

- Bernstein–Zelevinsky 1977；Zelevinsky 1980（Ann. Sci. ENS 13，分类与多项式环）；Tadić 1986（酉对偶）；Jacquet–Piatetski-Shapiro–Shalika 1983（Rankin–Selberg 积分）；Henniart 1993（局部逆定理）；Kudla 1994（Motives 卷，综述与规范化）。
- alpoge-lean-archive：`src/Development/AbelianVarietyTheory/PublishedTheorems/TwistedTraceFormula/ExistsCellOfIsSubquotient.lean`（`ZelevinskyPolynomialRing`）；`src/Development/AbelianVarietyTheory/PublishedTheorems/GaloisCohomology₂/` 下的 `GenericUnlinkedGL.lean`、`LanglandsMultisegments.lean`、`LanglandsExhaustionGL.lean`、`StandardCosocleGL.lean`、`LocalConverseGL.lean`、`SquareIntegrableSegment.lean`；`src/Development/AbelianVarietyTheory/PublishedTheorems/GaloisGeometry₂/` 下的 `EssSquareIntegrableSegments.lean`、`TotallyDisjointProductIrreducible.lean`、`TemperedProductOfSquareIntegrable.lean`。
