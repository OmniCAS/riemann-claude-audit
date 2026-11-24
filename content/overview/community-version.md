社区仓库的第一个提交与公布的归档逐字一致；后来的提交删除证明用不到的文件并缩短证明。到本书记录的社区版最新提交（2026-11-22），`src` 下有 10,930 个文件改动：10,905 个作为无用文件删除，24 个修改，1 个新增（`Challenge.lean`）；共删除 812,249 行、新增 366 行。文件数从 175,187 降到 164,283，行数从 17,374,215 降到 16,562,332。`Main.lean` 与 `Statements.lean` 只改了导入：`Main` 改为导入 `MainTheorems` 而非 `MainTheoremsAll`，去掉用不到的小类数文件；`Statements` 改为导入 `Mathlib.NumberTheory.LSeries.DirichletContinuation` 而非整个 Mathlib。五个陈述的文字完全相同 {{status:code-review}}。

| | 原始代码 | 社区版 |
|---|---|---|
| `.lean` 文件 | 175,187 | 164,283 |
| 行数 | 17,374,215 | 16,562,332 |

## 两个版本的对照

上表是两个版本的规模。下面这些小节尚未写成，这里只列出要写的内容：


- 两个版本与它们的提交
- 删除的 10,905 个文件，按目录（依赖图中的删除比例）
- 修改的 24 个文件与缩短的证明
- 新增的 `Challenge.lean`
- `Main.lean` 与 `Statements.lean` 的导入改动
- 对本书结论的影响

## 出处

- 社区仓库：<https://github.com/leanprover-community/riemann-hypothesis>，第一个提交 `40e56bab026552e089d7afcfeff08d2defb9c005`，本书记录的最新提交 `7cce738ba719a32964ca3822d0994f4c6952c7ae`（2026-11-22 克隆）。
- 归档：`src/Main.lean`、`src/Statements.lean`。
