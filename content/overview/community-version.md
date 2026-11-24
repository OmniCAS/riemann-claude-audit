社区仓库的第一个提交与公布的归档逐字一致；后来的提交删除证明用不到的文件并缩短证明。到本书记录的社区版最新提交（2026-11-22），`src` 下有 10,930 个文件改动：10,905 个作为无用文件删除，24 个修改，1 个新增（`Challenge.lean`）；共删除 812,249 行、新增 366 行。文件数从 175,187 降到 164,283，行数从 17,374,215 降到 16,562,332。`Main.lean` 与 `Statements.lean` 只改了导入：`Main` 改为导入 `MainTheorems` 而非 `MainTheoremsAll`，去掉用不到的小类数文件；`Statements` 改为导入 `Mathlib.NumberTheory.LSeries.DirichletContinuation` 而非整个 Mathlib。五个陈述的文字完全相同 {{status:code-review}}。

| | 原始代码 | 社区版 |
|---|---|---|
| `.lean` 文件 | 175,187 | 164,283 |
| 行数 | 17,374,215 | 16,562,332 |

## 两个版本的对照

**提交。** 社区仓库的第一个提交 `40e56bab` 就是归档的 `lean` 目录原样；本书记录的最新提交是 `7cce738b`（2026-11-22）。其间合并的拉取请求做了三类事：删除证明用不到的文件，缩短证明，以及升级到 Lean v4.36 与模块系统（[[lean-module-system]]）。社区版的构建与核验见[第三方核验](#/third-party)；本书的说法都针对原始代码 {{status:code-review}}。

**删除的文件，按顶层目录。** 下表把归档 `src` 下的文件与社区版最新提交的文件清单逐个比较得到：

| 目录 | 原始文件数 | 删除 | 比例 |
|---|---|---|---|
| `Development` | 141,928 | 10,865 | 7.7% |
| `Formalism` | 18,254 | 6 | 0.03% |
| `GroundTheory` | 8,507 | 8 | 0.1% |
| `ReciprocityTheory` | 3,845 | 1 | 0.03% |
| `CompanionTheory` | 2,027 | 0 | 0 |
| `PositivityTheory` | 449 | 23 | 5.1% |
| `Lemmata`、`BuildAid`、根目录 | 174 | 0 | 0 |
| `Supplements` | 3 | 2 | — |

删除集中在 `Development/AbelianVarietyTheory`（9,905 个）、`Development/AutomorphicSpectrum`（609 个）与 `Development/AutomorphicArithmetic`（351 个）。`Supplements` 删去的两个文件是 `MainTheoremsAll` 与 `MainTheoremsCritical`：最终定理所在的 `MainTheorems` 不导入它们。

**修改与新增。** 24 个文件被修改，内容是缩短证明与调整导入；本书没有逐一比较这些证明。新增的 `Challenge.lean` 是社区版为 comparator 写的挑战文件。

**导入的改动。** `Main.lean` 改为导入 `MainTheorems` 而非 `MainTheoremsAll`，`Statements.lean` 改为只导入 `Mathlib.NumberTheory.LSeries.DirichletContinuation`；两处都不改变陈述的文字（[[main-file]]）。

**对本书结论的影响。** 五条最终陈述逐字不变，所以对陈述忠实性的判断同时适用于两个版本。删除的文件不在最终定理的证明中，这一点由社区版能构建出同样的定理保证，而不是由本书检查 {{status:third-party}}。本书引用的声明都按原始代码核对过；其中少数所在的文件被社区版删去（例如 `MainTheoremsAll`），这些引用对原始代码成立。

## 出处

- 社区仓库：<https://github.com/leanprover-community/riemann-hypothesis>，第一个提交 `40e56bab026552e089d7afcfeff08d2defb9c005`，本书记录的最新提交 `7cce738ba719a32964ca3822d0994f4c6952c7ae`（2026-11-22 克隆）。
- 归档：`src/Main.lean`、`src/Statements.lean`。
