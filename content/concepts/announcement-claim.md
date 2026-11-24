## 内容

### 公告是什么

公告是一份没有标题的 4 页 PDF，生成于 2026-11-20 12:52 UTC，与 14 个分卷的 Lean 源码同日发布。它没有证明，也没有定理的精确陈述。

第 1 页是声称。作者说，他与一个 AI 模型合作，相信找到了黎曼猜想的证明；方法可以推广到广义黎曼猜想，有更多时间的话也能推到扩展黎曼猜想；论证已经形式化，没有额外假设。他把路线描述为 Stepanov 论证的后代：Stepanov 在函数域上证明 Riemann 假设时用到带重数的除子，而重数在整数上很难找到，“像是对整数求导”；一个玩具情形中的 Fourier 分析想法引向把 theta 提升连成链，使同样的技巧以自守的方式重复出现；对长为 \(X\) 的 von Mangoldt 和，AI 模型建议的链长是 \(\sqrt X\)。他说论证目前非常长，形式化已经完成，他打算简化并正式写出。

第 2 页是说明：公布时机；只发布 Lean 的决定，理由是把一份读不了的长文发出来不合适，脚注说 AI 生成的文本已超过 25 万页（[[unpublished-long-text]]）；致谢；以及作者把另一项工作中的一个 Siegel 型论证认作“没有重数的 Stepanov 论证”，并提到一个只用符号、经由恒等式 \(q^N=M^k+R\) 的 Weil–Deligne 证明。第 3–4 页是 20 条带日期的步骤，作者说这是 AI 模型在一次彻底的检索后整理的粗略时间线（[[timeline-final-grh]]）；脚注说其中一部分是在转述 AI 的总结，可能毫无意义，应以 Lean 为准。

公告是一份发现过程的记录，不是证明文本：它包含早期的表述与启发性的想法，也包含最终论证中的步骤。它说 GRH 而没有写明范围；代码中的陈述是 Dirichlet L 函数的 GRH（[[claimed-theorem]]）{{status:code-review}}。唯一完整的证明是 Lean 归档本身。

### 二十条与代码

下表用本书的话概括每一条，并按一份逐步的代码地图的对照写出它在开发中的对应。“有”指给出了对应的声明，“部分”指对应只覆盖这一条的一部分，“按角色”指有声明起这一条的作用但不陈述它，“未找到”指在通往五个定理的链上没有找到对应。

| 条 | 内容 | 代码中 | 本书 |
|---|---|---|---|
| 1 | Stepanov 行列式 | 未找到 | [[stepanov-determinant-idea]] |
| 2 | CM 曲线上的不变导数与惰性素数处的可除性 | 有 | [[invariant-derivation-cm-idea]] |
| 3 | 路径二次型与 \(q^N=M^k+R\) | 部分 | [[path-quadric-idea]] |
| 4 | 由行列式得 \(W(1_S)\ge0\)，读作重数为一的 Stepanov | 未找到 | [[stepanov-determinant-idea]] |
| 5 | 改用 \(\Lambda\) 的平滑和 | 部分 | [[lambda-smoothing-idea]] |
| 6 | 一个 Weil 泛函的正性给出零点自由区 | 按角色 | [[weil-positivity-criterion]] |
| 7 | 含 GGP 周期的行列式，交错权 | 部分 | [[bessel-periods]] |
| 8 | 定号酉群之间的迭代 theta 提升，链长约 \(\sqrt X\) | 有 | [[iterated-lifts-multiplicity-idea]] |
| 9 | 提升的范数；Chowla–Selberg、Weyl 与 Siegel 质量 | 有 | [[cm-mean-period]] |
| 10 | \(m\) 次迭代提升的可除性下界 | 有 | [[load-bearing-b-divisibility]] |
| 11 | 类比 \(\mathbb F_{q^n}/\mathbb F_q\) 上抽屉原理的 Iwasawa 塔 | 有 | [[host]] |
| 12 | seesaw：迭代提升的周期是 Bessel 周期 | 部分 | [[seesaw-bessel-idea]] |
| 13 | Bost 斜率不等式 | 有 | [[bost-slope-idea]] |
| 14 | 每次提升的“代价”，先验停在 \(\tfrac23\) | 按角色 | [[iterated-lifts-multiplicity-idea]] |
| 15 | 跨 Hecke 特征粘合整结构 | 有 | [[descent-integral-forms]] |
| 16 | 相对迹公式与投影 Poincaré 级数 | 部分 | [[near-orthogonality-theorem-s]] |
| 17 | 无法用扭消去的上同调类，Vandiver 的弱化 | 有 | [[vandiver-weakening-idea]] |
| 18 | 协体积、theta 级数的指数、提升间的同余 | 有 | [[cusp-form-covolume-bound]] |
| 19 | 用 Behrend 构造选取 Iwasawa 塔 | 有 | [[host]] |
| 20 | GRH | 有 | [[timeline-final-grh]] |

代码一列是那份代码地图的读法。本书自己核对过的只有第 5 条的公式、第 8 条的链长条件与第 13 条的斜率不等式 {{status:code-review}}，其余对应没有核对。

按这一对照，二十条分成三类。第一类在代码中有明确的对应：平滑和 \(G\)、链长、斜率不等式、\(\text{Ш}\) 窗口界、宿主域，它们构成论证的骨架。第二类只有部分对应或按角色对应：正性与零点自由区（最终证明里换成了[[windowed-landau-criterion|带窗口的 Landau 判据]]）、GGP 周期、seesaw、相对迹公式。第三类在代码中找不到：Stepanov 行列式本身、\(W(1_S)\ge0\)、六重覆盖上的自守性、\(\tfrac23\) 的记账与向函数域的转移。第三类大多是发现过程中的早期表述，作者自己也预计论证会被大大简化。

## 例子

数一数代码一列：“有”是第 2、8、9、10、11、13、15、17、18、19、20 条，共 11 条；“部分”是第 3、5、7、12、16 条，共 5 条；“按角色”是第 6、14 条；“未找到”是第 1、4 条。合计 \(11+5+2+2=20\)。一份只讲 \(\zeta\) 的导读逐条对照的结果与此大体一致，并补充两点：第 4、6 条与第 3 条的大部分在 Lean 中找不到，只能按公告的描述对上；第 2 条给出的可除指数在最简单的例子上核不出来。

有一条可以直接核对。第 5 条写出的函数
\[
G(X)=\sum_{n\le X}\Lambda(n)\Bigl(\frac Xn-1\Bigr)_+-X\log X+(1+\gamma)X
\]
逐项就是开发中的平滑和。在 \(X=10\) 处，\(\sum_{n\le10}\Lambda(n)(10/n-1)\approx9.1145\)，于是 \(G(10)\approx9.1145-23.0259+15.7722\approx1.861\)，与显式公式的常数项 \(\log2\pi\approx1.838\) 只差 \(0.023\)（[[lambda-smoothing-idea]]）。

## 在本问题中的作用

[证明的想法](#/book/g-idea)一章与[思想来源](#/book/part-origins)一组以公告的这些条目为线索，但讲的是开发里实际有的数学：每个想法页先复述对应的条目，再说明它在代码中有没有对应、对应到什么程度，最后讲想法本身的数学，多半是经典的。附录的[各文本对照](#/book/ap-comparison)逐条比较各份重构的说法（[[announcement-comparison]]）。

## 常见误区

- 把公告当作证明的摘要。它是发现的记录，其中有些步骤最终没有用上。
- 以为时间线的每一条都在代码里。有两条完全没有找到，五条只有部分对应。
- 把“AI 模型建议链长 \(\sqrt X\)”当作开发的内容。这是公告对发现过程的描述；开发中有的是链长条件本身（[[rank-scale-relation]]）。

## 出处

- 公告（alpoge-remark）第 1–4 页，脚注 1–7；PDF 的生成时间取自它的元数据。
- 代码地图（paper-jaswal-zenodo）§7 Table 3：二十条与链的逐条对照，“In part”“By role”“Not found”的含义。
- 只讲 \(\zeta\) 的导读（paper-rubinstein-zeta）§I.9：与公告的对照，第 2 条的指数。
- 端到端的重构（paper-adriazola-route）§1：公告的内容与想法的归属。
- 归档（alpoge-lean-archive），本书读过：`src/Formalism/StatementOC.lean`（`Formalism.Gz`）、`src/Development/AbelianVarietyTheory/Definitions/GlobalTwisting/PairRowIffQdRows.lean`（`RankVal`）、`src/Formalism/HarderNarasimhan/Statement.lean`（`SlopeIneq`）。
