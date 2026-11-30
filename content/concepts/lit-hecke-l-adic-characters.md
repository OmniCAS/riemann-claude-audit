## 陈述

这一束是代数 Hecke 特征的 \(\ell\) 进实现及其局部性质：存在唯一的 \(\ell\) 进特征，它在 \(\ell\) 之上是 de Rham 的、Hodge–Tate 权由无穷型给出，在不分歧处是晶体的，每个位处的 Weil–Deligne 表示就是局部分量；另有一条写在路线数据上的 Hodge–Tate 权计数（[[cm-hecke-characters]]、[[l-adic-galois-representations]]）。设 \(E\) 为数域，\(\chi\) 为 \(E\) 的 Hecke 特征，在全正元上 \(\chi_\infty(k)=\prod_{\varphi\colon E\to\mathbb C}\varphi(k)^{n_\varphi}\)（代数的，无穷型 \(n\)），\(\iota\colon\bar{\mathbb Q}_\ell\cong\mathbb C\)。

| 条目 | 代码中的陈述 | 进入路线 | 判定 | 状态 |
|---|---|---|---|---|
| L63 Hecke 特征的 \(\ell\) 进特征 | 对每个 \(\ell\)、\(\iota\) 与代数的 \(\chi\)，存在唯一的连续特征 \(r_\chi\colon G_E\to\bar{\mathbb Q}_\ell^\times\)，经整体 Artin 映射与 \(\chi\) 相差由 \(n\) 决定的 \(\ell\) 进代数因子 | B7 | 忠实 | {{status:classical}} |
| L57 \(r_\chi\) 是 de Rham 的 | 对与 Fontaine 环相联系的周期数据：\(r_\chi\) 在 \(\ell\) 之上每个位 \(w\) 处 de Rham，在嵌入 \(\tau\) 处的 Hodge–Tate 跳跃是 \(-n_{\iota\tau}\) | 经 L58、L64、L65 | 忠实；概念未展开 | {{status:classical}} |
| L58 代数特征的 Weil–Deligne 相容 | 在每个有限位 \(w\)，\(r_\chi|_{G_{E_w}}\) 的 Weil–Deligne 表示等于 \(\chi_w\circ\mathrm{rec}_w\) | B2；经 L64、L66 | 忠实 | {{status:classical}} |
| L64 \(r_\chi\) 的晶体性 | 若 \(\chi\) 在 \(w\mid\ell\) 处不分歧，则 \(r_\chi|_{G_{E_w}}\) 是晶体的 | 经 L65 | 忠实；概念未展开 | {{status:classical}} |
| L65 \(\ell\) 之上的 \(r_\chi\) | 合并：在 \(w\mid\ell\) 处 de Rham、潜晶体，\(\chi\) 不分歧时晶体，Hodge–Tate 跳跃为 \(-n_{\iota\tau}\) | B2、B7 | 忠实；概念未展开 | {{status:classical}} |
| L66 经互反映射的 Hecke 参数 | 在每个有限位 \(w\)，\(r_\chi\) 的 Weil–Deligne 表示等于 \(\mathrm{rc}(\chi_w)\)，\(\mathrm{rc}\) 是任意一个满足 \((\mathrm{LLC}^{-})\) 诸律的映射 | B7 | 忠实 | {{status:classical}} |
| L56 Hodge–Tate 权的个数 | 对路线数据的宿主域 \(E\) 与该数据的 Weil–Deligne 一侧：若 \(r\colon G_E\to\mathrm{GL}_a(\bar{\mathbb Q}_\ell)\) 连续，\(\tau\colon E\to\bar{\mathbb Q}_\ell\) 诱导位 \(w\mid\ell\)，且 \(r\) 在 \(w\) 处 de Rham，则 \(r\) 在 \(\tau\) 处的 Hodge–Tate 跳跃计重数恰有 \(a\) 个 | B5 | 特殊情形；概念未展开 | {{status:reconstruction}} |

### 与原陈述的差别

L63、L57、L58、L64、L65 是关于代数 Hecke 特征的经典结果：\(r_\chi\) 局部代数，因而在 \(\ell\) 处 de Rham，不分歧时晶体；Weil–Deligne 表示是局部类域论给出的特征。代码把它们写在自己的整体 Artin 映射（见 [[lit-global-artin-reciprocity]]）与自己的周期环上，并以周期数据与 Fontaine 环相联系为前提（[[lit-de-rham-pst]]）；Hodge–Tate 权的符号按代码的约定。L57、L64、L65 用到的周期环没有在本页展开，判定栏标“概念未展开”（[[bespoke-notions-caveat]]）。

L66 用路线的部分局部 Langlands 陈述 \((\mathrm{LLC}^{-})\) 改写 L58：在秩一时，\((\mathrm{LLC}^{-})\) 的秩一律把任何满足诸律的映射在特征上固定为局部类域论，所以 L66 与 L58 说的是同一件事（[[partial-llc]]）。L56 是 Hodge–Tate 权计数的特殊情形，\(r\) 的连续性是它的假设而不是结论，见下面的小节 {{status:statement}}。

L64 与 L65 在代码中经由 L85，即 \((\mathrm{LLC}^{-})\) 的第二个副本证明，因此形式上依赖开放文献陈述 \(O\)；数学上它们是经典的（[[open-literature-statements]]）。

### L56：Hodge–Tate 权的个数

设 \(E\) 是路线某个数据的宿主域，\(\Omega\) 是取定的代数闭包；对 \(E\) 的每个有限位 \(w\) 取定 \(\Omega\) 在 \(w\) 上的一个位，分解群记作 \(D_w\subset G_E=\operatorname{Gal}(\Omega/E)\)。对每个素数 \(\ell\) 与每个同构 \(\iota\colon\bar{\mathbb Q}_\ell\cong\mathbb C\)，数据的 Weil–Deligne 一侧给每个表示 \(r\colon G_E\to\mathrm{GL}_a(\bar{\mathbb Q}_\ell)\) 指定谓词“在 \(w\) 处 de Rham”，并对每个嵌入 \(\tau\colon E\to\bar{\mathbb Q}_\ell\) 指定一个有限重集 \(J_\tau(r)\subset\mathbb Z\)（两者都可以依赖 \(\iota\)）。它与局部理论这样联系：设 \(j\colon\Omega\to\bar{\mathbb Q}_\ell\) 延拓 \(\tau\) 并诱导取定的位，\(K\) 是 \(j(E)\) 的闭包，\(j\) 给出 \(D_w\cong G_K\)；设 \(r\) 来自连续的 \(\rho\colon G_E\to\mathrm{GL}_a(L)\)，\(L/\mathbb Q_\ell\) 有限且包含 \(K\) 的 Galois 闭包；令 \(V=L^a\)，\(G_K\) 经 \(\rho\) 作用。则 \(r\) 在 \(w\) 处 de Rham 当且仅当 \(V\) 是 de Rham 的；并且当 \(V\) 是 de Rham 的时，\(i\) 在 \(J_\tau(r)\) 中的重数是
\[
m(i)=\dim_L\operatorname{Fil}^iD_{\tau'}-\dim_L\operatorname{Fil}^{i+1}D_{\tau'} .
\]
这里 \(\tau'\colon K\to L\) 是 \(\tau\) 诱导的嵌入，\(D_{\mathrm{dR}}(V)=(V\otimes_{\mathbb Q_\ell}B_{\mathrm{dR}})^{G_K}\)，
\[
D_{\tau'}=\{x\in D_{\mathrm{dR}}(V):\ c\cdot x=\tau'(c)\,x\ \ (c\in K)\},
\]
左边的 \(c\) 经 \(B_{\mathrm{dR}}\) 作用，右边的 \(\tau'(c)\) 经 \(V\) 作用；\(\operatorname{Fil}^iD_{\tau'}=D_{\tau'}\cap(V\otimes_{\mathbb Q_\ell}\operatorname{Fil}^iB_{\mathrm{dR}})\)；de Rham 指 \(\dim_LD_{\mathrm{dR}}(V)=[K:\mathbb Q_\ell]\dim_LV\)。

命题（L56）。对每个 \(\ell\) 与 \(\iota\)：若 \(r\) 连续，\(\tau\) 诱导 \(w\)（即 \(w=\{x\in\mathcal O_E:|\tau(x)|<1\}\)），且 \(r\) 在 \(w\) 处 de Rham，则 \(J_\tau(r)\) 计重数恰有 \(a\) 个元素。

证明用四条经典输入：(i) 紧群到 \(\mathrm{GL}_a(\bar{\mathbb Q}_\ell)\) 的连续同态取值于某个有限扩张 \(L/\mathbb Q_\ell\) 上的 \(\mathrm{GL}_a(L)\)，且 \(L\) 可以取得包含任一给定的有限扩张（Baire 纲定理）；(ii) Fontaine 引理：\(B_{\mathrm{dR}}\) 是域，\(B_{\mathrm{dR}}^{G_K}=K\)，对有限维 \(\mathbb Q_\ell\) 表示 \(V\)，自然映射 \(B_{\mathrm{dR}}\otimes_KD_{\mathrm{dR}}(V)\to B_{\mathrm{dR}}\otimes_{\mathbb Q_\ell}V\) 是单射；(iii) \(B_{\mathrm{dR}}\) 的滤过递减、穷尽且分离；(iv) \(G_E\) 在 \(\Omega\) 在 \(w\) 上的位上可迁地作用，诱导取定的位的嵌入 \(j\) 把 \(D_w\) 作为拓扑群等同于 \(G_{E_w}\)。

证明。第一步。\(|\tau(\ell)|=|\ell|<1\)，所以 \(\ell\in w\)，即 \(w\mid\ell\)。\(\tau\) 到 \(\Omega\) 的延拓构成 \(G_E\) 的一个轨道，由 (iv)，\(\Omega\) 在 \(w\) 上的位也构成一个轨道，所以有延拓 \(j\) 诱导取定的位；由 (iv)，\(j\) 把 \(D_w\) 作为拓扑群等同于 \(G_K\)，\(K=E_w\)。

第二步。由 (i)（\(G_E\) 紧），\(r\) 来自取值于 \(\mathrm{GL}_a(L)\) 的连续 \(\rho\)，并且 \(L\) 包含 \(K\) 的 Galois 闭包。由上面的联系，\(V\) 是 de Rham 的，\(i\) 在 \(J_\tau(r)\) 中的重数是 \(m(i)\)。

第三步：\(\dim_LD_{\tau'}=a\)。\(L\) 包含 \(K\) 的全部嵌入 \(\sigma\colon K\to L\)，故 \(K\otimes_{\mathbb Q_\ell}L\cong\prod_\sigma L\)；记 \(e_\sigma\) 为对应的幂等元，则 \(D_{\mathrm{dR}}(V)=\bigoplus_\sigma D_\sigma\)，\(D_\sigma=e_\sigma D_{\mathrm{dR}}(V)\) 是 \(K\) 按 \(\sigma\) 作用的部分。\(e_\sigma(B_{\mathrm{dR}}\otimes_{\mathbb Q_\ell}L)=B_{\mathrm{dR}}\otimes_{K,\sigma}L\) 是秩 \([L:\sigma K]\) 的自由 \(B_{\mathrm{dR}}\) 模，所以 \(e_\sigma(B_{\mathrm{dR}}\otimes_{\mathbb Q_\ell}V)\) 是秩 \([L:\sigma K]\dim_LV\) 的自由模。(ii) 的单射把秩为 \(\dim_KD_\sigma=[L:\sigma K]\dim_LD_\sigma\) 的 \(B_{\mathrm{dR}}\otimes_KD_\sigma\) 映入这个模，故 \(\dim_LD_\sigma\le a\)。嵌入共有 \([K:\mathbb Q_\ell]\) 个，而 \(V\) 是 de Rham 的，\(\sum_\sigma\dim_LD_\sigma=[K:\mathbb Q_\ell]\,a\)，所以每个 \(D_\sigma\) 的维数都是 \(a\)，特别地 \(\dim_LD_{\tau'}=a\)。

第四步：求和。\(V\otimes_{\mathbb Q_\ell}B_{\mathrm{dR}}\) 的元素是有限和 \(\sum_kv_k\otimes b_k\)，由 (iii) 每个 \(b_k\) 落在某个 \(\operatorname{Fil}^i\) 中；对 \(D_{\tau'}\) 的一组基取最小的指标，得到 \(i_0\)，使 \(i\le i_0\) 时 \(\operatorname{Fil}^iD_{\tau'}=D_{\tau'}\)。取 \(V\) 的 \(\mathbb Q_\ell\) 基 \(u_1,\dots,u_t\)，则 \(V\otimes\operatorname{Fil}^i=\bigoplus_ku_k\otimes\operatorname{Fil}^i\)，由 (iii) 这些子空间的交为 \(0\)；有限维空间 \(D_{\tau'}\) 中的递减链 \(\operatorname{Fil}^iD_{\tau'}\) 最终稳定在这个交的一个子空间上，故有 \(i_1>i_0\)，使 \(i\ge i_1\) 时 \(\operatorname{Fil}^iD_{\tau'}=0\)。于是 \(m(i)\ge0\)，在 \([i_0,i_1)\) 之外 \(m(i)=0\)，
\[
|J_\tau(r)|=\sum_im(i)=\dim_L\operatorname{Fil}^{i_0}D_{\tau'}-\dim_L\operatorname{Fil}^{i_1}D_{\tau'}=a .\qquad\blacksquare
\]

书中给出完整证明，输入是 (i)–(iv) 以及 Weil–Deligne 一侧同局部理论的联系。经典的陈述是：对系数在 \(L\) 中的 \(G_K\) 的 de Rham 表示 \(V\)，\(D_{\mathrm{dR}}(V)\) 是秩 \(\dim_LV\) 的自由 \(K\otimes_{\mathbb Q_\ell}L\) 模，每个嵌入处计重数恰有 \(\dim_LV\) 个 Hodge–Tate 权。L56 把域限制为路线数据的宿主域，经 Weil–Deligne 一侧读取 de Rham 与权，连续性是它的假设之一，所以是特殊情形，不是定制陈述；周期环是路线自己的，判定栏标“概念未展开”。

## 例子

取 \(E=\mathbb Q\)，\(\chi\) 为在每个素数 \(p\) 处不分歧、\(\chi(p)=p\) 的代数 Hecke 特征，无穷型 \(n=1\)。它的 \(\ell\) 进实现是分圆特征 \(\varepsilon_\ell\)：对 \(p\neq\ell\)，\(\varepsilon_\ell(\operatorname{Frob}_p)=p\)。L58 在 \(p\neq\ell\) 处说 \(\varepsilon_\ell|_{G_{\mathbb Q_p}}\) 的 Weil–Deligne 表示是不分歧特征 \(\operatorname{Frob}_p\mapsto p\)；L64 在 \(\ell\) 处说 \(\varepsilon_\ell|_{G_{\mathbb Q_\ell}}\)，即 \(\mathbb Q_\ell(1)\)，是晶体的，这正是 [[lit-de-rham-pst]] 例子中算过的 \(D_{\mathrm{cris}}(\mathbb Q_\ell(1))\)，一维，Hodge–Tate 跳跃只有一个。

## 在本问题中的作用

路线的 Galois 侧把 CM 域上的 Hecke 特征当作秩一的自守表示，用它们的 \(\ell\) 进实现给出 Galois 表示的特征分量与扭（[[cm-hecke-characters]]）。L58 与 L65 是自守性与 Galois 束 B2 的字段，L63、L65、L66 是酉群假设束 B7 的字段，L56 在解析束 B5 中；L57 与 L64 只用来证明其他各条。七条都在代码中证明；L64、L65 经 L85 依赖 \(O\)，其余不用 \(O\)（[[literature-module]]）{{status:statement}}。

## 出处

- Weil 1956（代数 Hecke 特征）；Serre 1968（\(\ell\) 进表示与局部代数特征）；Fontaine 1994（晶体表示；de Rham 表示的 \(D_{\mathrm{dR}}\) 自由，Hodge–Tate 权的个数）；Brinon–Conrad 2009（带系数的 \(B\) 容许表示）；Tate 1979（Weil–Deligne 表示与局部类域论）。
- alpoge-lean-archive，文献模块（`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`）：
  - L63 `hecke_l_adic_character_of_literature`；`GlobalTheory.Published.HeckeLAdicCharacter`（`src/Development/AbelianVarietyTheory/PublishedTheorems/AutomorphicForms₂/ExistsUniqueHcharOfFiniteOrder.lean`，`IsAlgPos`、`IsLAdicOf`）。
  - L57 `hecke_l_adic_character_de_rham_of_literature`；`GlobalTheory.Published.HeckeLAdicCharacterDeRham`（`…/PublishedTheorems/GaloisCohomology₂/HeckeLAdicCharacterDeRham.lean`）。
  - L58 `algebraic_character_wd_of_literature`，由 L2、L57、L38 推出；`GlobalTheory.Published.AlgebraicCharacterWD`（`…/PublishedTheorems/GaloisGeometry₂/AlgebraicCharacterWD.lean`）。
  - L64 `hecke_l_adic_character_crystalline_of_literature`；`GlobalTheory.Published.HeckeLAdicCharacterCrystalline`（`…/GaloisCohomology₂/HeckeLAdicCharacterCrystalline.lean`）。
  - L65 `hecke_l_adic_character_above_of_literature`；`GlobalTheory.Published.HeckeLAdicCharacterAbove := GlobalTheory.TripleGal.CharAbove`（`…/Definitions/NonGaloisDescent/CharAbove.lean`）。
  - L66 `hecke_l_adic_parameter_above_of_literature`，由 L58 推出；`GlobalTheory.Published.HeckeLAdicParameterAboveAlt`（`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/HeckeLAdicParameterAbove.lean`）。
  - L56 `ht_card_of_literature`；`GlobalTheory.HeightCounting.HtCard := PhtCmp`（`…/PublishedTheorems/AutomorphicForms₂/HtCard.lean`）。`PhtCmp` 与 `PhtOn` 在 `…/Definitions/AutomorphicMembership/NonemptyAllIff.lean`，传给 `PhtOn` 的谓词是 \(r\) 的连续性，结论是 `Multiset.card (Wd.jumpsW l ι r τ) = a`；Weil–Deligne 一侧 `WDSide`（字段 `IsdRW`、`jumpsW` 与同局部理论的联系 `loc`）在 `…/Definitions/AutomorphicMembership/WdOfMono0L.lean`。
  - L56 在代码中的推导：`GlobalTheory.HtCardProof.htCard := GlobalTheory.PhtCompare.phtCmp`（`src/Development/AutomorphicArithmetic/BlochKatoExtensions/PhtCmp.lean`），它调用 `UpperTheory.Prune.card_jumps`（`…/BlochKatoExtensions/CardJumps.lean`）。第一步是 `cj_embedding`（可迁性用 `GlobalTheory.ValConjClosure.exists_conj_of_isGalois`）与局部桥 `cj_bridge`（同胚由字段 `e_cont`、`e_symm_cont` 给出），即输入 (iv)；第二步是 `cj_model`，用 `GlobalTheory.CompactRepField.exists_finExt_entries_mem`（输入 (i)）与字段 `loc`；第三步是 `GlobalTheory.Per.Components.components_finrank`（`…/Proofs/InertiaEigenvalues/DeRhamComponentsCrystallineLettersFinrank.lean`，先作分裂 \(K\) 的基变换，每个分量的上界是 `finrank_DdRE_le`，用到 \(B_{\mathrm{dR}}\) 是域）；第四步是 `cj_count`，用 `rk_fildR_lo`、`rk_fildR_hi`、`rk_sum_multV`。`DdRE`、`FildR`、`multV` 在 `src/Formalism/WeaklyAdmissibleFiltrations/Statement.lean`，`IsDR` 在 `src/Formalism/SharpRestriction/LevelLetterCocycles/LocCoh.lean`；滤过的穷尽与分离是 `PeriodData` 的字段 `Fil_exh`、`Fil_sep`，周期数据经 `LocTied` 与代码自己的 \(B_{\mathrm{dR}}\) 相联系。
