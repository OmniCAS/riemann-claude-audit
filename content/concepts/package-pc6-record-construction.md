## 内容

### 数学内容

记账的数据称为记录：每个尺度上的格、高度与局部项，接口陈述 R1、R2 读的就是它们的字段（[[kits-and-family-assembly]]、[[master-hypothesis-list]]）。这个包是记录的构造中还没有读成数学的部分：

1. 目标格 \(R\) 的斜率界
\[
\mu_{\max}(R)\le x^{C_H}b-\operatorname{mean}_v\log\kappa_v ,
\]
经由 \(\zeta\) 值与环面周期的分母得到，由十六个叶子组成（这个不等式也是 [[cusp-form-covolume-bound]] 中关于目标格的那一半）；
2. 构造记录各个阶段的核心引理；
3. 两组开放性条件的各个条目；
4. 非空性路线上的小叶子。

其中有特制成分的只是第 1 项；其余是在有名字的陈述之上的组装，连接方式已知。

### 读到了哪里

宿主大小的引理、宿主的组装与非空性路线都有书面重构；对非空性路线的调用点也核对过，它经由零点自由区一条存在性链一直通到最终定理。第 1 项的十六个叶子、各阶段的核心引理与开放性条件的条目没有读。本书读了最早未读声明的陈述：它以十六个叶子为假设，推出目标格的斜率界；证明没有读。另有一处常数相容性检查未完成：族的常数要同时满足 \(C_\ell\ge1.6\cdot10^{15}(C_g+4)\)、\(\log\operatorname{rd}_E\le L/C_\ell\) 与记录的其余条件（[[internal-packages-overview]]）。

## 证据与范围

重构把它的规模评为中等，机制只在陈述层面已知，风险为中等。最早未读的声明所在文件有 403 行（本书数得）。

## 在本问题中的作用

它给出记录的存在，因而给出 R1、R2 所读的格、高度与局部项；目标格的斜率界进入可除性链接条件，也是框架定理的假设之一（[[divisibility-link-condition]]、[[frame-theorem]]）。接口一章中联系数据在窗口上的存在，用的就是这些记录（[[top-condition]]）。记录构造中的另外几步（积分形式的下降、泛函的分离）见 [[descent-integral-forms]] 与 [[separation-of-functionals]]。其余各包见 [[internal-packages-overview]]。

## 出处

- paper-adriazola-route §1.3（第六个包与常数检查），§4.7（记录的构造），§9（存在性陈述的输入），§11 表格（“记录与非空性”一行）。
- 重构仓库：`RECONSTRUCTION_STATUS.md` §3 PC-6、§4；`audit/Post_Closure_Internal_Residuals.md` PC-6（已读的部分、斜率界的十六个叶子、核心引理、非空性叶子与调用点的核对）。
- 归档（alpoge-lean-archive）：`Development/AbelianVarietyTheory/Definitions/Divisors/TwistedPlaceChoiceLiesOverPair.lean` 第 345 行 `fun0Fit_of_leaves`。
