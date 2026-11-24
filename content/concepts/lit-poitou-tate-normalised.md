## 陈述

这一束是有限 Galois 模的上同调的十二条，恰好组成 Galois 上同调束 B3（[[poitou-tate-duality]]、[[selmer-groups]]）。设 \(F\) 为数域，\(S\) 为包含 \(\ell\) 之上全部素位的有限素位集，\(G_{F,S}\) 为 \(S\) 外不分歧的最大扩张的 Galois 群；\(M\) 是被 \(\ell^r\) 零化的有限离散模，连续作用，\(M^\vee(1)=\operatorname{Hom}(M,\mu_{\ell^r})\)。\(K\) 表示 \(\mathbb Q_\ell\) 的有限扩张，\(F_v\) 表示 \(F\) 在 \(v\) 处的完备化。

| 条目 | 代码中的陈述 | 进入路线 | 判定 | 状态 |
|---|---|---|---|---|
| L44 局部 Bloch–Kato | 对与 Fontaine 周期环相联系的周期数据：\(\dim H^1_f(K,V)=\dim H^0(K,V)+\dim D_{\mathrm{dR}}(V)/\operatorname{Fil}^0\)；\(H^1_f(V)\) 与 \(H^1_f(V^\vee(1))\) 在局部 Tate 配对下互为零化子；以及整的形式 | B3、B6 | 忠实；概念未展开 | {{status:classical}} |
| L45 归一化的 Poitou–Tate | 设 \(\ell\) 奇或 \(F\) 全复。存在双射且按 \(\zeta_{\ell^r}\) 归一化的局部不变量 \(H^2(F_v,\mu_{\ell^r})\to\mathbb Z/\ell^r\)，使九项 Poitou–Tate 序列正合，\(\text{Ш}^1(M)\cong\text{Ш}^2(M^\vee(1))^\vee\)，且 \(n\ge3\) 时 \(H^n(G_{F,S},M)=0\) | B3；经 L51 | 特殊情形 | {{status:classical}} |
| L46 整体 Euler 示性数 | \(\#H^0\,\#H^2\,(\#M)^{[F:\mathbb Q]}=\#H^1\prod_{v\mid\infty}\#H^0(F_v,M)\)，上同调取 \(G_{F,S}\) 的 | B3；经 L51 | 特殊情形（被 \(\ell^r\) 零化的模） | {{status:classical}} |
| L47 整体有限性 | \(H^0,H^1,H^2(G_{F,S},M)\) 有限；\(\ell\neq2\) 时 \(n\ge3\) 的 \(H^n\) 为零 | B3 | 特殊情形（被 \(\ell^r\) 零化的模） | {{status:classical}} |
| L48 局部 Euler 示性数 | \(v\mid\ell\) 时 \(\#H^1(F_v,M)=\#H^0\,\#H^2\,(\#M)^{[F_v:\mathbb Q_\ell]}\)；\(v\nmid\ell\) 时 \(\#H^1=\#H^0\,\#H^2\) | B3、B7；经 L51 | 特殊情形（被 \(\ell^r\) 零化的模） | {{status:classical}} |
| L49 局部有限性 | \(H^0,H^1,H^2(F_v,M)\) 有限，\(n\ge3\) 时 \(H^n=0\) | B3、B7；经 L51 | 特殊情形（被 \(\ell^r\) 零化的模） | {{status:classical}} |
| L50 局部 Tate 对偶 | \(H^2(F_v,\mu_{\ell^r})\cong\mathbb Z/\ell^r\)，杯积 \(H^0\times H^2\) 与 \(H^1\times H^1\) 到 \(H^2(\mu_{\ell^r})\) 是完全配对 | B3、B7；经 L51 | 特殊情形（被 \(\ell^r\) 零化的模） | {{status:classical}} |
| L51 Greenberg–Wiles 公式 | \(\ell\) 奇，局部条件 \(L=(L_v)_{v\in S}\)，\(L^\perp\) 为对偶条件：\(\dfrac{\#H^1_L(M)}{\#H^1_{L^\perp}(M^\vee(1))}=\dfrac{\#H^0(M)}{\#H^0(M^\vee(1))}\prod_{v\in S}\dfrac{\#L_v}{\#H^0(F_v,M)}\prod_{v\mid\infty}\dfrac1{\#H^0(F_v,M)}\) | B3 | 特殊情形（被 \(\ell^r\) 零化的模） | {{status:classical}} |
| L52 不分歧正交性 | \(v\nmid\ell\)，\(M\) 在 \(v\) 处不分歧：不分歧类 \(H^1_{\mathrm{ur}}(M)\) 与 \(H^1_{\mathrm{ur}}(M^\vee(1))\) 在局部 Tate 配对下互为零化子 | B3 | 特殊情形（被 \(\ell^r\) 零化的模） | {{status:classical}} |
| L53 \(K\) 上的局部 Euler 示性数 | \(\#H^1(K,M)=\#H^0\,\#H^2\,(\#M)^{[K:\mathbb Q_\ell]}\) | B3、B6 | 特殊情形（被 \(\ell^r\) 零化的模） | {{status:classical}} |
| L54 \(K\) 上的局部有限性 | 同 L49，对 \(G_K\) | B3、B6 | 特殊情形（被 \(\ell^r\) 零化的模） | {{status:classical}} |
| L55 \(K\) 上的局部 Tate 对偶 | 同 L50，对 \(G_K\)，并包括配对的转置也是完全的 | B3、B6 | 特殊情形（被 \(\ell^r\) 零化的模） | {{status:classical}} |

### 与原陈述的差别

L45–L55 都只对被 \(\ell^r\) 零化的模陈述。一般的有限模是其准素部分之积，有限性、Euler 示性数与对偶都对直和相乘，与剩余特征互素的部分在局部公式里贡献 \(1\)，所以一般情形可以由这一类经例行的论证得到；按本部的规则，它们仍判为特殊情形（[[bespoke-notions-caveat]]）。L48–L50、L52 对数域在 \(v\) 处的完备化陈述，L53–L55 是对任意 \(\mathbb Q_\ell\) 有限扩张的同一结论。L50 与 L55 只断言存在同构 \(H^2(\mu_{\ell^r})\cong\mathbb Z/\ell^r\)，不指定是哪一个；对偶陈述与归一化无关。

L45 还排除了 \(\ell=2\) 且 \(F\) 有实位的情形，那时 Poitou–Tate 序列需要修正实位的 Tate 上同调；它同时给出按 \(\zeta_{\ell^r}\) 归一化的局部不变量，这是 Poitou–Tate 序列中的映射的选取。L44 写在代码自己构造的周期环上，与 [[lit-de-rham-pst]] 中的 L38 一样，以周期数据与 Fontaine 环相联系为前提；周期环的定义没有在本页展开，判定栏标“概念未展开”。

## 例子

L48 在 \(F_v=\mathbb Q_p\)（\(p\) 奇）、\(\ell=p\)、\(M=\mu_p\) 时：\(H^0(\mathbb Q_p,\mu_p)=0\)，因为 \(\mathbb Q_p\) 不含 \(p\) 次本原单位根；\(H^2(\mathbb Q_p,\mu_p)=\operatorname{Br}(\mathbb Q_p)[p]\cong\mathbb Z/p\)。公式给出 \(\#H^1=1\cdot p\cdot p^{1}=p^2\)。直接验证：由 Kummer 理论 \(H^1(\mathbb Q_p,\mu_p)=\mathbb Q_p^\times/(\mathbb Q_p^\times)^p\)，而 \(\mathbb Q_p^\times=p^{\mathbb Z}\times\mu_{p-1}\times(1+p\mathbb Z_p)\)，模 \(p\) 次幂后是 \(\mathbb Z/p\times\mathbb Z/p\)，阶为 \(p^2\)。

同一个公式在 \(v\nmid\ell\) 时：取 \(F_v=\mathbb Q_p\)，\(M=\mu_\ell\)，\(\ell\neq p\) 且 \(\ell\nmid p-1\)。这时 \(H^0=0\)，\(H^2=\operatorname{Br}(\mathbb Q_p)[\ell]\cong\mathbb Z/\ell\)；\(H^1=\mathbb Q_p^\times/(\mathbb Q_p^\times)^\ell\cong\mathbb Z/\ell\)，因为单位部分 \(\mu_{p-1}\times(1+p\mathbb Z_p)\) 是 \(\ell\) 可除的，只剩下 \(p^{\mathbb Z}\)。等式 \(\#H^1=\#H^0\,\#H^2\) 读作 \(\ell=1\cdot\ell\)。

## 在本问题中的作用

这十二条是路线 Galois 侧的 Selmer 群计算的工具：\(\text{Ш}\) 窗口界的证明把 Tate–Shafarevich 群放进 \(H^2(G_{F,S},\mathbb Z_\ell(e+1))\)，并用 Greenberg–Wiles 公式比较 Selmer 群与其对偶（[[poitou-tate-duality]]、[[selmer-groups]]、[[sha-window-bound-v]]）。它们组成 Galois 上同调束 B3，经非内窥束 B4 进入酉群假设束 B7；L48–L50 还直接是 B7 的字段，L44 与 L53–L55 也在局部束 B6 中。在 (V) 一侧，同一个束又由开像条件的定理构造一次（[[literature-module]]）。十二条都在代码中无条件地证明，不用 \(O\)（[[literature-module]]）{{status:code-review}}。

## 出处

- Tate 1962（整体与局部的 Euler 示性数与对偶）；Poitou 1967；Neukirch–Schmidt–Wingberg 2000（Poitou–Tate 序列）；Milne 2006（不分歧类的正交性）；Wiles 1995（Greenberg–Wiles 公式）；Bloch–Kato 1990（局部的 \(H^1_f\) 与对偶）。
- alpoge-lean-archive，文献模块（`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`）；B3 的结构 `GlobalTheory.Mem.LiteralAutomorphy.LitCoh`（`src/Development/AbelianVarietyTheory/Definitions/AutomorphicMembership/Brauer.lean`）：
  - L44 `bloch_kato_local_of_literature`；`BlochKatoLocal`（`src/Development/AbelianVarietyTheory/PublishedTheorems/GaloisCohomology₂/RationalDualityOfAllCoefficients.lean`）。
  - L45 `poitou_tate_normalised_of_literature`；`GlobalTheory.Published.PoitouTateNormalised`（`…/GaloisCohomology₂/PoitouTateNormalised.lean`）。
  - L46–L52 `global_euler_char_of_literature`、`global_finiteness_of_literature`、`localEulerChar_alt_alt`、`local_finiteness_of_literature`、`local_tate_duality_of_literature`、`greenberg_wiles_of_literature`（由 L45、L46、L48–L50 推出）、`unramified_orthogonality_of_literature`；陈述 `ReciprocityTheory.Gal.GlobalEulerChar`、`GlobalFiniteness`、`LocalEulerChar`、`LocalFiniteness`、`LocalTateDuality`、`GreenbergWiles`、`UnramifiedOrthogonality` 及其 `…At` 形式（`src/ReciprocityTheory/Hypotheses/GalCoh.lean`）。
  - L53–L55 `local_euler_char_k_of_literature`、`local_finiteness_k_of_literature`、`local_tate_duality_k_of_literature`；`Formalism.GaloisCohomology.LocalEulerCharK`、`LocalFinitenessK`、`LocalTateDualityK`（`src/Formalism/GaloisCohomology/LocalTateDualityK.lean`）。
- paper-jaswal-zenodo §6 表 2（Poitou–Tate、局部 Tate 对偶与局部 Euler 示性数：Special）；paper-rubinstein-zeta §III.9（B3 中的对偶定理：已发表）。
