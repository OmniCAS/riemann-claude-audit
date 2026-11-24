## 内容

### 数学内容

沿链的 seesaw 恒等式由双步恒等式归纳得到：在每一个双步 \(j\to j+2\)，有限位上两个经 Weil 表示平移的真空向量之积对一个列读数的积分，等于第 \(j+2\) 步的 Bessel 周期乘以常数
\[
c_V(j)=\kappa(j,\sigma)\,\mathrm{sc}_j\,\mathrm{sc}_{j+1}\,c_Q(j)\,c_G(j)\,c_T(j),\qquad c_Q(j)=\prod_{q\in Q}\bigl(\operatorname{idx}_q(j+1)\operatorname{idx}_q(j+2)\bigr)^{-1}
\]
（各因子的含义见 [[seesaw-along-chain]]）。这个包是这些常数背后有限位处的局部调和分析：

1. 分裂位处的局部双步恒等式，在 \(\mathrm{GL}_a\times\mathrm{GL}_b\) 的 Weil 表示的线性模型（Schrödinger 模型）中；
2. 水平位与不分歧位处的律；
3. 这些律所依赖的类数据；
4. 若干小的生成器：单位、Weil 数据、底部与锚点。

机制已知：线性模型、根的交换、混合模型，以及对各个位处的 Fubini。

### 读到了哪里

包之上的部分都有书面重构：双步的值及其六个精确恒等式，常数 \(c_V(j)\) 的公式，水平位处的标量 \(a\) 与 \(a^{-1}\) 的相消，由扭位律归结到一个分裂位，按型的根交换，以及比值 \(c(\mathbf t)/c(\mathbf t_0)\) 是单位根。局部的证明体没有读，分五组：分裂位的扭层（最早未读的声明在其中）、离开水平与在水平的律、一组隐藏的小生成器、类数据的下一层、单位与锚点一类。本书读了最早未读声明的陈述：对标准的加法特征与一个分裂位上的双步，它断言 Schwartz–Bruhat 函数空间之间存在一个表示与一个满足若干性质的线性映射，这就是线性模型中的局部双步恒等式；证明没有读。若根交换与已发表的结果一致，有一个叶子可以停在已发表的陈述上。

## 证据与范围

重构把它的规模评为中等、风险为低：第一组列出的声明约 3,000 行，所在命名空间至多 391 个文件、53,166 行。最早未读的声明所在文件有 145 行（本书数得）。

## 在本问题中的作用

双步常数 \(c_V(j)\) 进入沿链的 seesaw 恒等式（[[seesaw-along-chain]]），由此进入两个周期之间的关系搬运与 [[bessel-identity]]，再进入可除性链接条件与框架定理（[[divisibility-link-condition]]、[[frame-theorem]]）。路线上沿链的 seesaw 恒等式没有已知的文献（[[ten-no-reference-statements]] 第 3 条），这个包是它在有限位处的未读部分。其余各包见 [[internal-packages-overview]]。

## 出处

- paper-adriazola-route §1.3（第四个包），§4.7（双步的值 \(c_V(j)\)、六个精确恒等式、水平位处的相消、根交换、\(c(\mathbf t)\) 的单位性），§11 表格（“seesaw 恒等式”一行）。
- 重构仓库：`RECONSTRUCTION_STATUS.md` §3 PC-4；`audit/Post_Closure_Internal_Residuals.md` PC-4（已读的部分、R-1 至 R-5 五组、规模、下游）。
- 归档（alpoge-lean-archive）：`Development/AbelianVarietyTheory/Proofs/DecoratedLatticeProofs/SplitPlaceDoubleStepTrilinearFormProperties.lean` 第 88 行 `GlobalTheory.TriStep.tri`。
