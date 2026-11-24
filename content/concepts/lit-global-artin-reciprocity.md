## 陈述

这一束是类域论的六条，都是经典定理在数域上的直接形式（[[global-class-field-theory]]）。记 \(F\) 为数域，\(\mathcal O_F\) 为整数环，\(G_F=\operatorname{Gal}(\bar F/F)\)。

| 条目 | 代码中的陈述 | 进入路线 | 判定 | 状态 |
|---|---|---|---|---|
| L2 整体 Artin 互反 | 存在 \(\mathrm{art}\colon\mathbb A_F^\times\to G_F^{\mathrm{ab}}\)：开满射，核是 \(F^\times\cdot(F\otimes\mathbb R)^\times_{0}\) 的闭包，局部单位映满惯性群的像，一致化元映到几何 Frobenius，局部理想元的像在分解群的像中稠密 | B2、B6、B7；经 L11、L58；L85（被丢弃） | 忠实 | {{status:classical}} |
| L3 Chevalley 单位定理 | 对 \(m,b\ge1\)，存在与 \(b\) 互素的正整数 \(a\)，使每个满足 \(u\equiv1\pmod{a\mathcal O_F}\) 的单位 \(u\) 是某个单位的 \(m\) 次幂 | B1；L85（被丢弃） | 忠实 | {{status:classical}} |
| L5 二次 Hasse 范数定理 | 设 \(\delta,x\in F^\times\)。若在每个实嵌入 \(\sigma\) 下 \(\sigma x=a^2-\sigma(\delta)b^2\) 有实解，在每个有限位 \(v\) 上 \(x=a^2-\delta b^2\) 在 \(F_v\) 中有解，则它在 \(F\) 中有解 | B9 | 特殊情形（二次扩张） | {{status:classical}} |
| L10 二次类域论 | 对二次扩张 \(L/K\)，令 \(\eta_v(x)=\pm1\) 按 \(x\) 是否为 \(K_v\) 中的局部范数。则 \(\eta_v\) 是特征；\(t\in K^\times\) 是整体范数当且仅当处处是局部范数；几乎处处是局部范数的理想元 \(x\) 模 \(K^\times\) 与局部范数后平凡当且仅当 \(\prod_v\eta_v(x_v)=1\)，且存在乘积为 \(-1\) 的；\(\prod_v\eta_v(t)=1\)。此外 \(\eta\) 与基变换相容：\(L=KE\) 时 \(\eta_{L/K}(x)=\eta_{E/F}(N x)\) | B8 | 忠实 | {{status:classical}} |
| L11 射线类特征作为 Galois 特征 | 设 \(\mathfrak m\neq0\)，\(f\) 是与 \(\mathfrak m\) 互素的分式理想群到交换群 \(A\) 的同态，在 \(x\equiv1\pmod{\mathfrak m}\) 生成的主理想上平凡。则有唯一的连续 \(\varphi\colon G_F\to A\)，在 \(\mathfrak m\) 外不分歧、\(\varphi(\operatorname{Frob}_v)=f(v)\)，并且在 \(v^n\Vert\mathfrak m\) 处惯性的像由 \(x\equiv1\pmod{\mathfrak m v^{-n}}\)、\(v\nmid x\) 的 \(f((x))\) 给出 | B7 | 忠实 | {{status:classical}} |
| L12 射线类域的存在 | 对 \(\mathfrak m\neq0\)，存在有限交换扩张 \(L/F\) 与同构 \(\mathrm{Cl}_{\mathfrak m}^{+}(F)\cong\operatorname{Gal}(L/F)\)（窄射线类群，模含全部实位），\(\mathfrak m\) 外的素理想在 \(L\) 中不分歧，Frobenius 是其类的像 | B2、B7、B9 | 忠实 | {{status:classical}} |

### 与原陈述的差别

L2 的内容全在代码对“整体 Artin 映射”的定义里。这个定义列出的五条正是经典的刻画：满射与核给出互反律与存在定理，后三条给出与局部类域论的相容。代码取的是几何 Frobenius 的规范化，即一致化元对应 Frobenius 的逆；这只是约定。

L3 比单位同余子群定理的通常陈述多一个要求：模取为整数 \(a\)，且与给定的 \(b\) 互素。经典证明给出的正是这样的模：取有限多个与 \(b\) 互素、Frobenius 生成 \(F(\zeta_m,\mathcal O_F^{\times1/m})/F(\zeta_m)\) 的 Galois 群的素理想（由 Chebotarev 密度定理存在），令 \(a\) 为它们之下有理素数的积。

L5 是 Hasse 范数定理限制到二次扩张 \(F(\sqrt\delta)/F\) 的情形；范数定理对一切循环扩张成立，所以 L5 是特殊情形。复位上条件自动成立，\(\delta\) 是平方时陈述平凡。

L10 把二次扩张的类域论写成局部范数剩余符号的四条性质：局部符号是特征、Hasse 范数定理、理想元类群模范数群的指数为 \(2\)、Hilbert 互反律 \(\prod_v\eta_v(t)=1\)；第二部分是范数剩余符号对基变换的函子性。

L11 的模不含无穷位，所以 \(f\) 是宽射线类群的特征；L12 用的是窄射线类群。两者都是经典的形式，只是路线在不同地方用了不同的模。

## 例子

取 \(F=\mathbb Q\)，\(L=\mathbb Q(i)\)，\(\eta=\eta_{L/\mathbb Q}\)。对奇素数 \(p\)，\(\eta_p(p)=\left(\frac{-1}{p}\right)\)：\(p\) 是 \(\mathbb Q_p\) 中 \(x^2+y^2\) 的值当且仅当 \(-1\) 是模 \(p\) 的平方。L10 的乘积公式对 \(t=p\equiv3\pmod4\) 读作
\[
\eta_\infty(p)\,\eta_2(p)\,\eta_p(p)=1\cdot\eta_2(p)\cdot(-1)=1 ,
\]
所以 \(\eta_2(p)=-1\)：\(p\equiv3\pmod4\) 不是 \(\mathbb Q_2\) 中的范数。直接验证：\(\mathbb Q_2\) 中 \(x^2+y^2\) 的单位值模 \(4\) 同余于 \(1\)，而 \(p\equiv3\pmod4\)。对 \(t=5=1^2+2^2\)，三个因子 \(\eta_\infty(5)=\eta_2(5)=\eta_5(5)=1\)，与 \(5\) 是整体范数一致，这也是 L5 在 \(\delta=-1\) 时的结论。

## 在本问题中的作用

类域论在路线中处处出现：宿主域的 Artin 映射、CM 扩张的二次特征与 Hermite 型的不变量、Hecke 特征到 Galois 特征的转换（[[global-class-field-theory]]）。这六条进入四个束：L2 与 L12 是自守性与 Galois 束 B2 与酉群假设束 B7 的字段，L2 还在局部束 B6 中；L3 只在局部表示论束 B1 中，以及在 L85 的引理里作为被丢弃的假设（[[trivial-literature-slots]]）；L5 与 L12 在算术几何束 B9 中，经协体积界进入；L10 在 theta 局部输入束 B8 中。六条都在代码中由无条件的证明给出，不用开放文献陈述 \(O\)（[[literature-module]]）{{status:code-review}}。代码中另有 Dirichlet 密度形式的 Chebotarev 密度定理的完整证明，但它不是这一束的条目（[[lit-chebotarev-degree-one]]）。

## 出处

- Artin 1927，Tate 的 Global class field theory（载于 Cassels–Fröhlich 1967），Neukirch 1999（整体互反律、存在定理、Hasse 范数定理、范数剩余符号与乘积公式）；Chevalley 1951（单位的同余子群）；Hasse 1931（范数定理）；Takagi 1920（射线类域）。
- alpoge-lean-archive，文献模块 `src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean` 中的定理与它们证明的陈述：
  - L2 `global_artin_reciprocity_of_literature`，证明 `GlobalTheory.globalArtinReciprocity_holds`；陈述 `GlobalTheory.Published.GlobalArtinReciprocity` 与 `GlobalTheory.HeckeGal.IsGlobalArtin`（`src/Development/AbelianVarietyTheory/PublishedTheorems/AutomorphicForms₂/ExistsUniqueHcharOfFiniteOrder.lean`）。
  - L3 `chevalley_units_of_literature`；`GlobalTheory.Published.ChevalleyUnits`（`…/PublishedTheorems/GaloisCohomology₂/ChevalleyUnits.lean`）。
  - L5 `hasse_norm_st_of_literature`；`GlobalTheory.Published.HasseNormSt`（`…/PublishedTheorems/Landherr₂/ExistsNormTensor.lean`）。
  - L10 `quadratic_class_field_theory_of_literature`；`GlobalTheory.Published.QuadraticClassFieldTheory` 及 `GlobalTheory.QuadSymbol.LocalCharacters`、`NormTheorem`、`ExactSequence`、`ProductFormula`、`BaseChangeAt`（`…/PublishedTheorems/TwistedTraceFormula/QuadraticClassFieldTheory.lean`）。
  - L11 `ray_character_artin_of_literature`，由 L2 经 `GlobalTheory.Published.GlobalArtinReciprocity.rayCharacterArtin` 推出；`GlobalTheory.Published.RayCharacterArtin`（`…/GaloisCohomology₂/ExistsIdealsPrimeToEqSpan.lean`）。
  - L12 `ray_class_field_st_of_literature`；`GlobalTheory.Published.RayClassFieldSt := GlobalTheory.NT.RayField`（`src/Development/AbelianVarietyTheory/BlockTheory/GlobalSignature/RayPrincipalIdeals.lean`，其中的例子说明 \(-1\) 不在射线单位中，即模含实位）。
- paper-jaswal-zenodo §6 表 2（Artin 互反：Full）。
