## 内容

Lean 社区为这份形式化开了一个共同维护的仓库。它与本书所讲的代码关系密切，但不是同一份代码，而且还在变。

### 社区仓库的经过

仓库在 2026-11-20 公告当天建立。它的第一个提交与原始归档的源码逐字相同；此后加入只导入 Mathlib 的挑战文件、比对工具的配置、要导出的声明清单、核验笔记、构建缓存与志愿者的持续集成。合并的拉取请求随后改动了原始代码本身，主要是删去证明用不到的文件、缩短证明。11 月 22 日的一次合并把代码整体升级到 Lean 与 Mathlib v4.36.0 并改用模块系统，删去 15,068 个不可达的文件，挑战文件逐字节不变。原始代码另由一个冻结的镜像保存。

11 月 25 日以后，仓库的主分支换成了重写版的布局，并且一直在改。本书讲的是重写版仓库在所钉提交上的展开版，不跟随社区主分支（[[three-editions]]）。

### 名字会漂移

同一个数学对象，在不同版本的代码里名字常常不同；社区主分支继续改动，名字还会再变。所以本书引用 Lean 声明时总是连同所钉的提交一起写出，引用的名字只对那个提交成立。

## 例子

下面三组对照都取自固定的版本，说明名字漂移是常态。

| 对象 | 一个版本中的名字 | 另一个版本中的名字 |
|---|---|---|
| 半平面上不为零的证明 | 原始归档：`UpperTheory.FinalTheorems.everyCharacter` | 展开版：`New.grh` |
| 定理 A | 紧凑版：`Data.short_forms`（在 `New/Endgame/ShortAndEnough.lean`） | 展开版：`D.span_short_integralRamified_eq_top` 与 `D.indexLe_normalizedPoincare`（在 `New/Reduction/ShortAndEnough.lean`） |
| 环 \(B^+[1/\mu]\) | 紧凑版：`Bcris` | 展开版：`Bmax`，定义同为 `Away (algebraMap _ BPlus mu)` |

主不等式本身也换了写法。展开版在 `New/Reduction/MainInequality.lean` 中陈述
\[
m\cdot\mathrm{rem}\le f\,a\,(\log b)^5
\]
（`D.m * D.totalRemainder ≤ D.f * D.a * D.logB ^ 5`）；紧凑版在 `New/Main.lean` 中把右边写成 \((\log b)^2\cdot\mathcal B\)，其中 \(\mathcal B=f\,a\,(\log b)^3\) 是一个单独命名的量（`D.m * D.remainder ≤ D.logB ^ 2 * D.budget`）。两者是同一个不等式，名字与分组不同（[[main-inequality]]）。

## 在本问题中的作用

各页“出处”中的 Lean 名字与路径都指展开版在所钉提交上的文件。读者若在社区主分支或紧凑版里找不到某个名字，应回到所钉的提交；书中的数学陈述不随名字改变。

## 出处

- 社区仓库：repo-community（第一个提交 `40e56bab026552e089d7afcfeff08d2defb9c005` 与归档逐字一致）；2026-11-22 的副本中的 `README.md` 与 `verification/NOTES.md`（“Source”一节：加入的文件、此后的删减）；repo-community-pr66（升级到 v4.36.0、删去 15,068 个文件、挑战文件不变）；repo-community-issue56（把“原样核验”与“清理”分成两个仓库的提议）与 repo-mirror-original（由此而来的冻结镜像）；repo-community 条目的说明（11-25 起主分支换成重写版的布局并继续改动）。
- 名字的对照，在 repo-grh-lean 的提交 `72fead102f663d5c7a407964a13dc0cf9d977207`：`grh/src/New/Reduction/OneSidedBound.lean`（`New.grh`）、`grh/src/New/Reduction/ShortAndEnough.lean`、`grh/src/New/Reduction/MainInequality.lean`（`New.star_inequality`）、`grh/src/Lib/PadicHodge/PeriodRings/CrystallineRings.lean`（`Bmax`）；`grh-compact/src/New/Endgame/ShortAndEnough.lean`（`Data.short_forms`）、`grh-compact/src/New/Main.lean`（`star_inequality`，在根命名空间）、`grh-compact/src/Lib/PadicHodge/PeriodRings/AmaxStructure.lean`（`Bcris`）。原始归档的名字：社区仓库 2026-11-22 的副本，`src/Supplements/Kernels/MainTheorems.lean`。
