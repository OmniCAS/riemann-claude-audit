## 陈述

这一束是 \(p\) 进 \(\mathrm{GL}_n\) 局部 Langlands 理论的三条：局部逆定理，以及路线的部分局部 Langlands 陈述 \((\mathrm{LLC}^{-})\) 的两个副本（[[local-langlands-gln]]、[[partial-llc]]）。

| 条目 | 代码中的陈述 | 进入路线 | 判定 | 状态 |
|---|---|---|---|---|
| L74 局部逆定理 | \(k\) 特征零，\(\psi\) 非平凡，\(m\ge1\)：若 \(\mathrm{GL}_{m+1}(k)\) 的尖表示 \(\pi_1,\pi_2\) 对 \(\mathrm{GL}_m(k)\) 的每个不可约表示 \(\tau\) 有相同的成对 \(\varepsilon\) 因子 \(\varepsilon(s,\pi_i\times\tau,\psi)\)，则 \(\pi_1\cong\pi_2\) | B1；经 L59；L85（被丢弃） | 特殊情形（特征零）；概念未展开 | {{status:classical}} |
| L75 部分局部 Langlands \((\mathrm{LLC}^{-})\) | 对数域 \(E\) 的每个有限位 \(w\)，存在满足 \((\mathrm{LLC}^{-})\) 诸律的映射 \(\mathrm{rc}\colon\operatorname{Irr}(\mathrm{GL}_n(E_w))\to\{\text{Weil–Deligne 表示}\}\) | B1；经 L59、L85 | 较弱 | {{status:paper}} |
| L85 部分局部 Langlands（重复） | 与 L75 同一陈述 | 最终蕴含；经 L64、L68 | 较弱 | {{status:paper}} |

### 与原陈述的差别

L74 只对特征零的局部域陈述，所以是特殊情形。它只用 \(\mathrm{GL}_m=\mathrm{GL}_{n-1}\) 的扭，也不假设中心特征相同；局部逆定理的通常形式用 \(1\le r\le n-1\) 的全部 \(\mathrm{GL}_r\) 的扭并假设中心特征相同。二者等价：对尖表示 \(\pi\) 与 \(\mathrm{GL}_{n-1}\) 的 \(\tau\)，\(L(s,\pi\times\tau)=1\)，所以 \(\varepsilon\) 因子就是 \(\gamma\) 因子；\(\gamma\) 因子对抛物诱导有乘性，取 \(\tau=\tau_r\times\chi_1\times\cdots\times\chi_{n-1-r}\)（对一般的 \(\chi_i\) 不可约）就从 \(\mathrm{GL}_{n-1}\) 的扭得到 \(\mathrm{GL}_r\) 的扭，再由高度分歧扭的稳定性得到中心特征。除去特征零的限制，本书按这一推理认为二者一致，没有找到逐字相同的已发表陈述 {{status:classical}}。\(\varepsilon\) 因子用的是代码自己的定义，本页没有展开，判定栏标“概念未展开”。

L75 与 L85 是 \((\mathrm{LLC}^{-})\)：只要求诸律（秩一律、Langlands 分类律、对“好”表示的单射性与对偶相容、深度零的型律等），没有 \(L\) 因子与 \(\varepsilon\) 因子，也不要求双射。由局部 Langlands 对应可得满足诸律的映射，所以它较弱；这一推导，即真正的对应满足律 1–律 8，书中在 [[partial-llc]] 的命题 2 写出，所以表中这两行标文字重构而不是经典；反过来，满足诸律的映射不必是局部 Langlands 对应，代码中证明存在性时构造的映射就不是（[[partial-llc]]）。L75 就是开放文献陈述 \(O\) 的第二个分量；L85 由一个有十二个假设、只返回第一个假设的引理从 L75 得到（[[trivial-literature-slots]]）{{status:code-review}}。

## 例子

\(n=1\) 时 \((\mathrm{LLC}^{-})\) 的秩一律说 \(\mathrm{rc}(\chi)=\chi\circ a\)，\(a\) 是局部 Artin 映射：这就是局部类域论，任何满足诸律的映射在特征上都一样。\(n=2\)、\(\pi=\mathrm{St}\otimes\chi\) 时，Langlands 分类律给出 \(\mathrm{rc}(\pi)=(\chi\circ a)\otimes\mathrm{Sp}(2)\)，即带非零单值算子 \(N\) 的二维 Weil–Deligne 表示，与真正的对应一致。在不好的尖表示上（\(F\not\cong\mathbb Q_p\) 时是 \(\mathrm{GL}_2(F)\) 的全部尖表示，\(F\cong\mathbb Q_p\) 时是那些不是深度零表示之扭的），诸律只要求像是二维不可约的，与 \(\nu\) 的实数次幂的扭相容，并且 \(|\det\mathrm{rc}(x)(w)|=|\omega_x(a(w))|\)；这里不同的映射可以给出不同的值，代码的构造在这里取占位值（[[partial-llc]]）。

L74 在 \(m=1\) 时说：\(\mathrm{GL}_2\) 的两个尖表示若对每个特征 \(\chi\) 有相同的 \(\varepsilon(s,\pi_i\times\chi,\psi)\)，则同构。这是 \(\mathrm{GL}_2\) 的经典逆定理的局部形式。

## 在本问题中的作用

\((\mathrm{LLC}^{-})\) 是路线的两条深部陈述之一，和 (LG) 一起构成开放文献陈述 \(O\)（[[open-literature-statements]]）。L75 是局部表示论束 B1 的字段，L85 是最终蕴含的第六个参数；在最终路线上二者都由 \((\mathrm{LLC}^{-})\) 的无条件证明填入。L74 是 B1 的字段，又用于 L59（[[lit-galois-reps-polarised-pairs]]）。L74 在代码中无条件地证明；L75 与 L85 就是 \(O\) 的分量（[[literature-module]]）{{status:code-review}}。

## 出处

- Henniart 1993（局部逆定理）；Chen 2006、Jacquet–Liu 2018（更少扭的逆定理）；Jacquet–Piatetski-Shapiro–Shalika 1983（成对的 \(L\) 与 \(\varepsilon\) 因子）；Harris–Taylor 2001、Henniart 2000（局部 Langlands 对应）。
- alpoge-lean-archive，文献模块（`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`）：
  - L74 `local_converse_gl_of_literature`，证明 `DiscreteGroups.sglob.LConv.localConverseGL`；`GlobalTheory.Published.LocalConverseGL`（`src/Development/AbelianVarietyTheory/PublishedTheorems/GaloisCohomology₂/LocalConverseGL.lean`）。
  - L75 `local_langlands_recT_exists_of_literature`，即 `O.localLanglandsExists`；L85 `local_langlands_gl_recT_exists_of_literature`，即 `UpperTheory.One.M.New.llOf_alt` 作用于 L75 与十一条文献定理；陈述 `UpperTheory.Zero.LLC.RecTExists` 与 `IsRecT`（`src/Development/AutomorphicArithmetic/Foundations/LocalLanglands/IsRecTOfIsRec.lean`）。
- paper-jaswal-zenodo §5.3、§6 表 2（局部 Langlands：Weak；构造出的映射不是局部 Langlands 对应）。
