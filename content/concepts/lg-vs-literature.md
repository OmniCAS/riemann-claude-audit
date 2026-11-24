## 陈述

这一页逐项比较路线的三个弱形式与它们的文献原型：弱局部–整体陈述 (LG)（[[weak-local-global-lg]]）与极化尖表示的 Galois 表示定理（[[galois-reps-automorphic]]，下称 (Lit)）；部分局部 Langlands 陈述 \((\mathrm{LLC}^{-})\)（[[partial-llc]]）与局部 Langlands 对应（[[local-langlands-gln]]）；同构基变换 (BC)（[[isobaric-base-change-bc]]）与文献中的基变换。

命题（弱形式由文献定理蕴含）。设归一化的字典成立：局部分量的扭 \(\sigma'=\sigma\otimes|\det|^{(1-a)/2}\)、Hodge–Tate 权的符号、极化特征的写法、与具体周期环相联系的周期环模型上的 de Rham 条件，都与 (Lit) 的写法一致。则 (Lit) 推出 \((\mathrm{LG}_0)\)，从而推出 (LG)；\(\operatorname{rec}_F\) 是一个部分互反映射。

证明。\(\operatorname{rec}_F\) 满足律 1–律 8（[[partial-llc]] 命题 2）。在 \(w\nmid\ell\) 处，(LG) 的非平凡比较只在 \(\mathrm{rc}(\sigma')\) 交换或驯且 \(N=0\) 时触发，这时 \(\sigma\) 是好的（[[partial-llc]] 命题 3），从而 \(\mathrm{rc}(\sigma')=\operatorname{rec}(\sigma')\)；(Lit)(b) 给出 \(x_w\cong\operatorname{rec}(\sigma')\)，比 (LG) 要的更多。在 \(w\mid\ell\) 处同理用 (Lit)(c)。Hodge–Tate 多重集的条件是 (Lit)(c) 的权公式，共轭对称来自 (Lit)(a)。∎

这个字典还没有逐项写出，所以命题是条件性的 {{status:unverified}}。反过来，(LG) 推不出 (Lit)：下面列出它弱在哪里。

### (LG) 与 (Lit)

| 性质 | (Lit) | (LG) |
|---|---|---|
| 连续半单的 \(r\) | 有 | 有 |
| 极化 \(r^c\cong r^\vee\otimes\varepsilon_\ell^{1-a}r(\chi)\) | 有 | 没有；只有 \(\mathrm{HT}_{\tau c}=\mathrm{wt}-\mathrm{HT}_\tau\) |
| \(w\nmid\ell\)，\(\pi_w\) 不分歧 | 整个 WD 表示相同 | 相同 |
| \(w\nmid\ell\)，参数交换且 \(N=0\) | 相同 | 相同 |
| \(w\nmid\ell\)，参数驯、无平方、\(N=0\)，\(E_w\cong\mathbb Q_p\) | 相同 | 只有 \(N=0\) 与惯性特征多项式，并要求 \(a=1\) 或 \(p>16a^2\) |
| \(w\nmid\ell\)，其余情形（含 \(N\ne0\)、\(E_w\not\cong\mathbb Q_p\) 的分歧位） | 相同，含单值算子 | 只有维数 |
| \(w\mid\ell\)，de Rham | 处处 | 只在 \(\pi_w\) 是球表示或上述交换、驯情形 |
| \(w\mid\ell\)，\(\pi_w\) 不分歧时晶体 | 有 | 有 |
| Hodge–Tate 权 | 实际跳跃 | 规定一个多重集；它是实际跳跃，只在上一行的情形断言 |
| 纯性（局部分量缓增） | 有 | 没有 |
| 比较的对象 | \(\operatorname{rec}\) | 满足律的任意 \(\mathrm{rc}\) |

最后一行不构成实质的减弱：在 (LG) 真正做比较的地方，任意部分互反映射都等于 \(\operatorname{rec}\)。实质的减弱是三处：单值算子（Steinberg 型的位处 (LG) 不说 \(N\ne0\)）；分歧的位（\(E_w\not\cong\mathbb Q_p\) 或深度为正时只有维数）；极化与纯性（完全不断言）。

### \((\mathrm{LLC}^{-})\) 与局部 Langlands 对应

| 性质 | \(\operatorname{rec}_F\) | 部分互反映射 |
|---|---|---|
| 存在与唯一 | 唯一的双射 | 存在；只在好表示上唯一 |
| \(n=1\) | 局部类域论 | 相同（律 2） |
| 成对的 \(L\) 因子与 \(\varepsilon\) 因子 | 保持 | 不出现 |
| 片段字典 | 有 | 有（律 3） |
| 尖表示与不可约参数 | 双向对应 | 只有尖到不可约（律 4） |
| 中心特征 | 等于 \(\det\) | 绝对值普遍相等，等式只对好表示（律 6、律 7） |
| 扭、对偶、单射 | 有 | 只对好表示（律 7） |
| 深度零到驯 | 有 | 只对好表示（律 7） |
| 深度零的惯性 | 有 | 型律（律 8），只在 \(F\cong\mathbb Q_p\) |
| 非好的尖表示 | 真正的参数 | 律只要求维数、不可约与行列式的绝对值；代码构造的映射在这里取占位值 |

完整的对应在代码中只作为条件陈述出现：它由 \(13\) 条文献陈述推出，其中两条，即对应本身的存在与深度零尖表示的局部 Langlands 对应，在存档中从未被证明；常说的 \(41\) 条（\(23+18\)）是两张从未被构造的清单的字段，读取它们的引理还同时证明另一条陈述 PrN。最终定理不依赖完整的对应。

### (BC) 与文献中的基变换

定号酉群到 \(\mathrm{GL}_n\) 的弱基变换在文献中由稳定化的扭迹公式得到；内形式与拟分裂情形还有端点分类（出处见下）。(BC) 比它弱在三处：在 \(\pi\) 分歧的惰性位处，它只说局部分量是某个诱导表示的子商；它给出的是若干个离散自守表示与一族局部表示，而不断言它们拼成一个整体的同构和，其局部分量处处是 \(P_w\)；它只对 \(E/E^+\) 在一切有限位不分歧的 CM 域陈述。细节见 [[isobaric-base-change-bc]]。

## 例子

\(a=3\) 时 \(16a^2=144\)。设 \(E_w\cong\mathbb Q_p\)，\(\pi_w\) 是深度零尖表示（参数是驯、不可约、无平方的）。\(p=139\) 时 (iii) 不适用，(LG) 只断言 \(r|_{G_{E_w}}\) 是三维的；\(p=149\) 时它断言 \(N=0\)，以及惯性特征多项式 \(\prod_{j=0}^2(X-\theta(z)^{149^j})\)。(Lit) 在两种情形下都断言 Weil–Deligne 表示的 Frobenius 半单化等于 \(\operatorname{rec}(\sigma')\)。

\(a=2\)，\(\pi_w\) 是 Steinberg 表示的扭：(Lit) 断言 \(N\ne0\)；(LG) 只断言维数。这正是 [[weil-deligne-representations]] 中 Tate 曲线那种退化。

## 在本问题中的作用

这些减弱不影响最终定理在 Lean 内核意义下的正确性：代码证明的是弱形式，最终定理用的也是弱形式。但它们决定了中间陈述应当怎样读。代码中以一条已发表的局部–整体相容定理、以“极化对的 Galois 表示”或以“文献”命名的槽位与假设结构，内容是路线自己证明的弱形式，不能当作经典定理来读；两个以文献命名的 Galois 槽位甚至是同一个命题 (LG)。反过来，如果接受文献定理，并补上归一化的字典，这里的三个输入就都有已发表的来源（(BC) 还要核对文献中弱基变换定理的假设是否覆盖所用的情形）。所以承重点 (E) 的分量与 (B)–(D) 不同：它缺的主要是对照与核对，而不是新的数学（[[load-bearing-e-galois-bc]]）。

## 出处

- 文献定理：Harris–Taylor 2001；Shin 2011；Chenevier–Harris 2013；Taylor–Yoshida 2007；Caraiani 2012，2014；Barnet-Lamb–Gee–Geraghty–Taylor 2014，Thm 2.1.1。局部 Langlands：Henniart 2000。基变换：Labesse 2011；Mok 2015；Kaletha–Minguez–Shin–White 2014。
- paper-jaswal-zenodo §5.3、Table 2（(LG) 与 \((\mathrm{LLC}^{-})\) 都比同名的已发表定理弱；在 \(\pi_w\) 不分歧的位处 (LG) 与文献一样强；完整的局部 Langlands 只以约 \(65\) 条文献陈述为前提给出；\(65\) 是代码中从未被构造的清单 `LitN` 的字段数，它在上面两张清单之外还含上同调与 CM 各 \(12\) 条）。
- paper-rubinstein-zeta §III.9（在要紧的位处比已发表定理弱，在不分歧的位处相等；归一化与假设需要先写明才能声称精确的字典）。
- alpoge-lean-archive：`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/TypeConditions/WeightsConjBis.lean`（`Row0b`）；`src/Development/AbelianVarietyTheory/Proofs/IwasawaDecomposition/LocalLanglandsOfLiterature.lean`（`localLanglandsGL_and_prN_of_lit`：对应只用到两张清单中的 \(13\) 条，经 `GlobalTheory.T.local_langlands_of_published`，其余读到的 \(27\) 条用于 PrN）；`src/Development/AbelianVarietyTheory/Definitions/AutomorphicMembership/Brauer.lean`（`LitLoc`、`LitAut`、`LitN`；`LocalLanglandsExists` 与 `DepthZeroCuspidalLL` 在存档中只作为字段与前提出现）。
