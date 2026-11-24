## 陈述

这一束是 \(p\) 进 Hodge 理论的六条：Fontaine 周期环 \(B_{\mathrm{cris}}\) 的基本性质、de Rham 表示的潜半稳定性、晶体表示的格与棱镜 \(F\) 晶体，以及 \(\mathcal O_C\) 上 \(p\) 可除群的 Dieudonné 理论与 Hodge–Tate 序列（[[de-rham-crystalline-semistable]]）。记 \(K/\mathbb Q_p\) 有限，\(C=\widehat{\bar K}\)，\(A_{\mathrm{inf}}=W(\mathcal O_{C^\flat})\)，\(\theta\colon A_{\mathrm{inf}}\to\mathcal O_C\)，\(\xi\) 生成 \(\ker\theta\)。

| 条目 | 代码中的陈述 | 进入路线 | 判定 | 状态 |
|---|---|---|---|---|
| L38 de Rham 推出潜半稳定 | 对与 Fontaine 的 \(B_{\mathrm{cris}}\)、\(B_{\mathrm{dR}}\) 相联系的周期环：\(G_K\) 的每个 de Rham 表示都是潜半稳定的 | B2、B7；经 L58、L64、L65 | 忠实；概念未展开 | {{status:classical}} |
| L39 Bhatt–Scholze（整形式） | \(G_K\) 的晶体表示中每个稳定的 \(\mathbb Z_p\) 格 \(T\) 都由 \((\mathcal O_K)_{\Delta}\) 上的一个棱镜 \(F\) 晶体 \(\mathcal E\) 实现：\(\mathcal E(A_{\mathrm{inf}})\otimes W(C^\flat)\cong W(C^\flat)\otimes T\)，与 \(\varphi\) 和 \(G_K\) 相容；格之间的 \(G_K\) 同态唯一地来自 \(F\) 晶体的同态 | B6；经 L40 | 忠实 | {{status:classical}} |
| L40 Bhatt–Scholze（格变体） | L39 对系数在有限扩张 \(L/\mathbb Q_p\) 的整数环中的格 | B7 | 忠实 | {{status:classical}} |
| L41 \(B_{\mathrm{cris}}\) 的性质 | 张量映射、\(\varphi\) 与 \(B_{\mathrm{cris}}\to B_{\mathrm{dR}}\) 都是单射；基本正合序列 \(0\to\mathbb Q_p\to B_{\mathrm{cris}}^{\varphi=1}\to B_{\mathrm{dR}}/B_{\mathrm{dR}}^+\to0\)；\(\varphi-1\) 在 \(\operatorname{Fil}^0\) 上满；\(B_{\mathrm{cris}}\) 是 \((\mathbb Q_p,G_K)\) 正则的 | B6 | 忠实；概念未展开 | {{status:classical}} |
| L42 棱镜 Dieudonné 理论 | 存在 \(\mathcal O_C\) 上 \(p\) 可除群 \(G\) 的函子 \(M(G)\)（自由 \(A_{\mathrm{inf}}\) 模，秩为高）与 \(D(G)\)：\(\varphi(\xi)M\subset\varphi(M)\)，\(M\to D\) 是 \(\theta\) 线性满射、核为 \(\xi M\)，并有正合列 \(0\to\omega_G\to D(G)\to\operatorname{Lie}G^\vee\to0\) | B9 | 较弱 | {{status:classical}} |
| L43 Fargues 正合性 | 对 \(\mathcal O_C\) 上的 \(p\) 可除群 \(G\) 与 Weil 配对 \(B\)：\(x\in T_pG\otimes\mathcal O_C\) 在 Hodge–Tate 映射 \(T_pG\otimes\mathcal O_C\to\omega_{G^\vee}\) 下为零，当且仅当 \(x\) 与 \(T_pG^\vee\otimes\mathcal O_C\to\omega_G\) 的核正交 | 协体积界 | 忠实 | {{status:classical}} |

### 与原陈述的差别

L38、L41 写在代码自己构造的周期环上。L38 对一族抽象的周期数据陈述，假设它们经环同构与代码中具体的 \(B_{\mathrm{cris}}\)、\(B_{\mathrm{dR}}\) 相联系；在这一联系下它就是 Berger 的 \(p\) 进单值定理。这类陈述是否忠实取决于周期环的定义，本页没有把它们展开，判定栏标“概念未展开”（[[bespoke-notions-caveat]]）。

L39 是 Bhatt–Scholze 定理的两半：晶体格到棱镜 \(F\) 晶体的本质满射与完全忠实，写成在 \(A_{\mathrm{inf}}\) 上取值、再与 \(W(C^\flat)\) 作张量的形式。

L42 只断言存在满足这些性质的一对函子；\(p\) 可除群的分类定理更强，给出 \(p\) 可除群与 Breuil–Kisin–Fargues 模的范畴等价。所以是较弱的形式。

L43 是整的形式，经典的形式是 Hodge–Tate 序列在 \(C\) 上的正合性。二者等价：两边都是自由 \(\mathcal O_C\) 模 \(T_pG\otimes\mathcal O_C\) 中的饱和子模（映到无挠模的核、任意集合的零化子都饱和），而 \(\mathcal O_C\) 是赋值环，两个饱和子模在 \(\otimes C\) 后相等就相等；\(\otimes C\) 后的等式正是 Hodge–Tate 序列中间的正合性。

## 例子

取 \(V=\mathbb Q_p(1)\)，\(e\) 为基，\(ge=\chi(g)e\)，\(\chi\) 是分圆特征。\(t=\log[\varepsilon]\in B_{\mathrm{cris}}^+\) 满足 \(g(t)=\chi(g)t\)、\(\varphi(t)=pt\)，且 \(t\in\operatorname{Fil}^1B_{\mathrm{dR}}\setminus\operatorname{Fil}^2\)。于是 \(t^{-1}\otimes e\) 是 \(G_K\) 不变的，
\[
D_{\mathrm{cris}}(V)=K_0\cdot t^{-1}\otimes e,\qquad \varphi(t^{-1}\otimes e)=p^{-1}\,t^{-1}\otimes e ,
\]
滤过在 \(-1\) 处跳跃。\(\dim D_{\mathrm{cris}}=1=\dim V\)，所以 \(V\) 是晶体的，因而 de Rham 且（不必扩域）半稳定，L38 在这里是平凡的。弱容许性：Newton 斜率 \(v_p(p^{-1})=-1\) 等于 Hodge 跳跃 \(-1\)。

L43 的一个极端情形：\(G=\mu_{p^\infty}\)，\(G^\vee=\mathbb Q_p/\mathbb Z_p\) 是平展的，\(\omega_{G^\vee}=0\)，所以 Hodge–Tate 映射为零，左边是全体；右边，\(T_pG^\vee\otimes C\to\omega_G\otimes C\) 是同构，核为零，零化子也是全体。

## 在本问题中的作用

路线在扭位处把上闭链提升到整的晶体格上，并用 Galois 表示在 \(\ell\) 处的 de Rham 与晶体性质；这一层计算属于 Galois 侧，见 [[loss-at-twisted-places]] 与 [[wach-modules]]。L38 是自守性与 Galois 束 B2 与酉群假设束 B7 的字段，又用于 Hecke 特征 \(\ell\) 进实现的三条（[[lit-hecke-l-adic-characters]]）；L39、L41 在局部束 B6 中，L40 在 B7 中；L42 在算术几何束 B9 中；L43 是协体积界的十五个输入之一（[[open-literature-statements]]）。六条都在代码中无条件地证明，不用 \(O\)（[[literature-module]]）{{status:code-review}}。

## 出处

- Fontaine 1994（\(B_{\mathrm{cris}}\)、\(B_{\mathrm{dR}}\)、基本正合序列）；Berger 2002（\(p\) 进单值定理）；Bhatt–Scholze 2023（棱镜 \(F\) 晶体与晶体 Galois 表示）；Scholze–Weinstein 2013（\(\mathcal O_C\) 上 \(p\) 可除群的分类）；Anschütz–Le Bras 2023（棱镜 Dieudonné 理论）；Fargues 2008（Hodge–Tate 序列）。
- alpoge-lean-archive，文献模块（`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`）：
  - L38 `de_rham_pot_semistable_of_literature`；`GlobalTheory.Published.DeRhamPotSemistable`（`src/Development/AbelianVarietyTheory/PublishedTheorems/AutomorphicForms₂/DeRhamPotSemistable.lean`），周期数据 `LocPrime`、`LocAinf`（`src/Formalism/SharpRestriction/LevelLetterCocycles/DataNLoc.lean`）与联系 `LocTied`（`src/Formalism/LocalRingCardinality/AdicCompletionLocal/LocTied.lean`）。
  - L39 `bhatt_scholze_integral_of_literature`；`GlobalTheory.Published.BhattScholzeIntegral`（`…/PublishedTheorems/GaloisCohomology₂/BhattScholzeIntegral.lean`）。
  - L40 `bhatt_scholze_crystalline_lattices_of_literature`，由 L39 经 `GlobalTheory.bhattScholze_coeff` 推出；`GlobalTheory.Published.BhattScholzeCrystallineLattices`（`…/GaloisCohomology₂/BhattScholzeCrystallineLattices.lean`）。
  - L41 `fontaine_bcris_of_literature`；`GlobalTheory.Published.FontaineBcris`（`…/GaloisCohomology₂/OneSubPhiOntoOfFilZero.lean`）。
  - L42 `prismatic_dieudonne_hodge_of_literature`；`Published.PrismaticDieudonneHodge` 与 `PrismaticDieudonneHodgeAt`（`…/PublishedTheorems/Divisors₂/InjectiveOfSmulMemRange.lean`）。
  - L43 `fargues_exact_of_literature`；`GlobalTheory.CompanionTheory.Ar.HT.FarguesExact`（`src/Development/AutomorphicSpectrum/PublishedTheorems/Algebra₂/FarguesExact.lean`），`hodgeTateLinear`、`dlogLinear`（`…/Definitions/Divisors/ToSpanSingletonConstGenInjective.lean`）。
- paper-rubinstein-zeta §III.9（Bhatt–Scholze 的整形式：Thms. 1.2、5.6）；paper-adriazola-route `EXTERNAL_THEOREMS.md` V12（Fargues 正合性是协体积分支的叶子之一）。
