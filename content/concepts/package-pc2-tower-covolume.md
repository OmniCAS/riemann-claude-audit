## 内容

### 数学内容

协体积界（[[cusp-form-covolume-bound]]）在深水平的酉 Shimura 簇上论证，需要一族与水平相容的整模型。这个包提供它们，并把与此相连的协体积陈述组装起来。它有三部分：

1. 整模型的截断塔的存在，以及塔满足的定性公理（联系、比例、极限、各级的 nef 性与体积等式等）；
2. 格点从塔向深覆盖的各个分支的转移；
3. 平均斜率界旁边的几条协体积陈述：最低水平处 theta 级数的张成，一个非零的水平行列式，以及界 \(\log\beta\le4000z^3\) 背后的 Bergman 常数。

后一部分有一个尚未核对的常数：一个上确界常数要满足 \(\log\mathrm{supConst}\le250f^2r^2L\)。重构核对过由它推出 \(4000\) 的算术：\(250\cdot\tfrac{25}2=3125\le4000\)。这些常数最后都被截断参数趋于无穷的极限消去，所以风险在于存在性，不在于常数的大小。

### 读到了哪里

包的顶层，即扭的自同构与 Hodge 比较的两条陈述，已有书面重构；两条斜率陈述读到只差两个小的代数子引理。塔的各个生成器与协体积的各个叶子（其中仅一个协体积陈述就有二十四个生成器）没有读。本书读了最早一条未读声明的陈述：它以四条有名字的输入为假设，对一个整体模型断言存在一座根塔与其上的一个好原点，并带有塔的各项性质；证明没有读。机制已知，重构停在已发表的 Hodge 丛定理、环面紧化与 Bost 型斜率界上。

## 证据与范围

重构把它的规模评为中等，风险为低到中等。最早未读的声明所在文件有 146 行（本书数得）；重构列出的叶子中，上确界常数的那一条有 361 行。

## 在本问题中的作用

塔的公理被平均斜率界使用；协体积界中除高度以外的各项由这里给出，它们界住 (A4) 中目标格的斜率项（[[cusp-form-covolume-bound]]、[[divisibility-link-condition]]）。公告中“协体积的计算、theta 级数的指数”一条，按名字读，前两件中有一部分落在这个包里（[[announcement-comparison]]）。与 PC-1 一起，它是协体积界未读的全部内容（[[package-pc1-local-hodge-tate]]、[[internal-packages-overview]]）。

## 出处

- paper-adriazola-route §1.3（第二个包），§4.6（塔与协体积的组装），§11 表格（“塔与协体积的组装”一行：(A4) 中 \(R^\vee\) 的斜率）。
- 重构仓库：`RECONSTRUCTION_STATUS.md` §3 PC-2；`audit/Post_Closure_Internal_Residuals.md` PC-2（已读的顶层、塔的生成器、协体积叶子、开放的常数 `SupModel.comp_bound`）。
- 归档（alpoge-lean-archive）：`Development/AutomorphicSpectrum/Proofs/GeometryProofs/ExistsGoodRootTower.lean` 第 77 行 `exists_good_tower`。
