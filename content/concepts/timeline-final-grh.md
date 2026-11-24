## 内容

### 时间线的终点

公告第 3–4 页的时间线有 20 条，日期从 2026-10-06 到 2026-11-16；最后一条（第 20 条）只有一个词“GRH”，日期是 11-16。公告第 2 页说结果是在“周日深夜”得到的，即 11-15（星期日）的深夜；新闻报道写作 11-16（星期一）。深夜跨日，两者不矛盾，本书按公告原文写。

公告说，这份时间线是 AI 模型在一次彻底的检索后整理的粗略时间线，作者在一位数学家的建议下用它代替了原先的叙述；脚注又说，AI 擅长的部分他是在转述总结，描述可能需要日后修改。所以日期与描述都是事后的整理，本书无法独立核实。

时间线停在 GRH。公告第 1 页还预计“有更多时间的话”方法也能给出[[extended-riemann-hypothesis|扩展黎曼猜想]]，开发中没有这样的陈述；作者打算日后正式写出的论证，截至 2026-11-22 也还没有出现（[[no-human-proof]]）。

### 发布

公告 PDF 的生成时间是 2026-11-20 12:52 UTC。同日发布 14 个分卷的 Lean 源码，拼接后有 175,187 个文件、17,374,215 行，没有注释、没有许可证、没有提交号，tar 内的时间戳统一为 epoch 0；本书下载的拼接包的哈希与 MIT 的核验记录一致 {{status:code-review}}。此后的核验按时间排列在[时间线与核验现状](#/timeline)与[[verification-timeline]]中。

### “GRH”在代码里指什么

一份逐步的代码地图把第 20 条对应到三个声明：深部陈述 `everyCharacter`、从本原特征过渡到全部特征的 `imprimitive`，以及由右半平面推出 RH 的 `rh_of_every`。其中 `everyCharacter` 是 `UpperTheory.FinalTheorems.everyCharacter`，在 `src/Development/AutomorphicArithmetic/CharacterBoxes/MainConclusion.lean` 第 10 行；`rh_of_every` 是 `Formalism.VW.rh_of_every`，在 `src/Formalism/GammaFactorNonvanishing/CritLine.lean` 中。范围是 Dirichlet L 函数（[[claimed-theorem]]）{{status:code-review}}。一份只讲 \(\zeta\) 的导读只处理平凡特征，对它来说这一条就是 \(\zeta\) 的情形。

## 例子

把二十条按日期排列（“起”表示公告写的是“从这一天起”）：

| 日期 | 条目 | 个数 |
|---|---|---|
| 10-06 | 1 Stepanov 行列式；4 由行列式得 \(W(1_S)\ge0\)（起）；11 Iwasawa 塔的类比；13 Bost 斜率不等式 | 4 |
| 10-08 | 6 Weil 泛函的正性给出零点自由区 | 1 |
| 10-09 | 2 CM 曲线上的不变导数与可除性 | 1 |
| 10-14 | 7 含 GGP 周期的行列式；16 相对迹公式 | 2 |
| 10-19 | 3 \(q^N=M^k+R\)（起）；19 用 Behrend 构造选塔 | 2 |
| 10-20 | 5 改用 \(\Lambda\) 的平滑和 | 1 |
| 11-15 | 8 迭代 theta 提升，链长 \(\sqrt X\)；9 提升的范数与 Chowla–Selberg 等；10 可除性下界；12 seesaw 与 Bessel 周期；14 提升的代价与 \(\tfrac23\)；15 粘合整结构；17 Vandiver 的弱化；18 协体积与同余 | 8 |
| 11-16 | 20 GRH | 1 |

合计 \(4+1+1+2+2+1+8+1=20\)。第一条与最后一条相隔 41 天；10-20 与 11-15 之间的 26 天里没有任何带日期的条目。

编号不是时间顺序，而是大致按主题排的：前七条主要是早期的模型（行列式与正性、平滑和、CM 曲线上的可除性、路径二次型），第 8–18 条是 theta 提升链及其所需的机制，第 19 条回到宿主域，第 20 条是结论。按日期重排后可以看出发现的节奏：一条线在十月上半月就已出现（Stepanov 行列式、Bost 斜率不等式、Iwasawa 塔的类比），解析的一端在 10-20 定下来（改用 \(G\)）；然后是近四周的空白；最后，theta 提升链及其全部配套机制都记在 11-15 这一天，次日得到 GRH。这与公告第 3 页的说法一致：作者说，一旦看到“天然自守”的行列式给出重数、更多的提升赢得更多的重数，他们就知道会成功。不过日期是 AI 整理的，不应过度解读。

## 在本问题中的作用

按日期重排的表也给出一个阅读顺序。十月的条目大多属于[解析框架](#/book/part-statement)与[思想来源](#/book/part-origins)：平滑和、正性与零点、Stepanov 与 Bost 的经典模型；第 11、19 条对应[辅助素数与宿主域](#/book/part-host)。11-15 的八条正是[链的记账](#/book/part-chain)、[有限位上的可除性](#/book/part-inert)、[阿基米德侧](#/book/part-archimedean)、[Tate–Shafarevich 群与 Galois 表示](#/book/part-galois)与 [Seesaw 恒等式与整结构](#/book/part-seesaw)各组的主题。第一次读时，可以按这个顺序从经典的模型读到新的机制。

这一页给时间线一个确定的终点与范围：所谓“得到 GRH”，在开发中就是深部陈述 \((\mathrm{ZF}\ast)\) 及其推论，见[[zf-statement]]与[末端推导](#/book/s-endgame)。各条在本书中的位置见[[announcement-claim]]。

## 常见误区

- 把时间线当作可核实的记录。它是 AI 事后整理的，作者自己说描述可能需要修改。
- 以为编号就是时间顺序。编号按主题排，日期才是时间。
- 以为“GRH”包括一切 \(L\) 函数。开发中的陈述只到 Dirichlet L 函数。
- 混淆发现的日期与公布的日期。结果在 11-15 深夜得到，公告与代码在 11-20 发布，社区的联合声明在 11-21 发表。

## 出处

- 公告（alpoge-remark）第 1 页（扩展黎曼猜想的展望、打算正式写出）、第 2 页（周日深夜）、第 3–4 页（时间线、整理方式、脚注 4）。
- 新闻中的日期：news-quanta。
- PDF 的生成时间：PDF 元数据（CreationDate），讨论中也有人查得（zulip-main）。
- 归档（alpoge-lean-archive）：规模与 tar 元数据；MIT 的核验记录（verify-mit-sutherland）：拼接包的哈希；本书的核对见[时间线与核验现状](#/timeline)。
- 归档：`src/Development/AutomorphicArithmetic/CharacterBoxes/MainConclusion.lean` 第 10 行（`UpperTheory.FinalTheorems.everyCharacter`）、`src/Development/AutomorphicArithmetic/CharacterBoxes/Imprimitive.lean`（`UpperTheory.Top.imprimitive`）、`src/Formalism/GammaFactorNonvanishing/CritLine.lean`（`Formalism.VW.rh_of_every`）。
- 代码地图（paper-jaswal-zenodo）§7 Table 3 第 20 条。
- 联合声明的日期：blog-lean-joint-statement。
