## 内容

### 数学内容

CM 点上的 theta 核是格陪集上的经典 theta 级数，路线需要它们的系数在一个与水平无关的分母之外是整的（[[cm-point-theta-kernels]]）。这个包是这一整性结论还没有读成数学的部分：

1. 两条关于带水平结构的 theta 级数的标记定理：自对偶 Hermite 格的对偶标记，以及标记点沿模空间水平覆叠的提升；
2. 整性指数的七个生成器；
3. 它们背后 Galois 一侧的几个叶子。

机制已知：初等的格代数，加上 PEL 模空间上水平结构的存在。

重构的正文把这一项称为“小叶子”，并把各处不含新机制的小叶子并在一起；它的状态文件把小叶子另分为 SL-1 至 SL-5（[[internal-packages-overview]]），第七个包只含上面三项。本页按状态文件。路线各页引用 §1.3 的“内部包 PC-7”来指秩四自守性论证或拼接引理中的小叶子时，指的是正文的第七项，在状态文件中它们是 SL-2 与 SL-4。

### 读到了哪里

积分形式的下降、CM 点处核的识别、第一条标记定理，以及整性指数界的组装都有书面重构；组装给出的常数 \(c=v_K+c_f+c_a+c_3\) 与水平无关。两条标记定理、七个生成器与 Galois 一侧的叶子没有读。本书读了最早未读声明（对偶标记）的陈述：对一个自对偶格 \(L\)、它的一个标记与水平阶的本原单位根 \(\zeta\)，它断言存在满足对偶条件的映射 \(\delta\)，并且每个这样的 \(\delta\) 的像与 \(L\) 的水平倍数一起包含 \(L\)；证明没有读。

## 证据与范围

重构把它的规模评为小到中、风险为低到中等。最早未读的声明所在文件有 364 行（本书数得）。

## 在本问题中的作用

整性指数界给出扭位处所用的整晶体格，由此进入链接条件 (LN)，即扭位处的损失（[[loss-at-twisted-places]]）；CM 点上的 theta 核本身见 [[cm-point-theta-kernels]]。它在七个包中规模最小；重构评定的风险为低到中等。其余各包见 [[internal-packages-overview]]。

## 出处

- paper-adriazola-route §1.3（第七项“小叶子”），§4.7（CM 点上的 theta 核、积分形式的下降、标记），§11 表格（“theta 级数的整性”一行）。
- 重构仓库：`RECONSTRUCTION_STATUS.md` §3 PC-7 与 SL-1…SL-5；`audit/Post_Closure_Internal_Residuals.md` PC-7（已读的部分、两条标记定理、七个生成器、下游）。
- 归档（alpoge-lean-archive）：`Development/AbelianVarietyTheory/Proofs/SiegelThetaTransformation/DualHalfLevelMarkingExistsAndMatch.lean` 第 317 行 `dual_marking`。
