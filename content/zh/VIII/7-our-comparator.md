# 本站的 comparator 核验

## 结果

本站用 comparator 核验了末端推导，结果是接受 {{status:endgame}}：

| 项目 | 值 |
|---|---|
| comparator | tag v4.33.0 |
| lean4export | tag v4.33.0 |
| 构建所用 Lean | v4.33.1（两个工具仓库都没有 v4.33.1 的 tag） |
| Mathlib | tag v4.33.1，与归档的固定版本相同 |
| 接受的定理 | `RHAudit.endgame_riemannHypothesis`、`RHAudit.endgame_zeta_zeros_on_line`、`RHAudit.endgame_zeros_on_line_all`、`RHAudit.endgame_zeros_on_line_primitive` |
| 退出码 | 0；报告 Lean 默认内核接受解答 |
| `#print axioms` | `[propext, Classical.choice, Quot.sound]` |

各工具的提交号见 [附录 B](#ch:B)。

## 核验的是什么

四个定理都以同一个显式假设为前提：

```lean
∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N) (s : ℂ),
  1 / 2 < s.re → (χ ≠ 1 ∨ s ≠ 1) → DirichletCharacter.LFunction χ s ≠ 0
```

结论分别是 Mathlib 的 `RiemannHypothesis`、ζ 非平凡零点的展开写法、全体 Dirichlet 特征的临界线、本原特征的临界线。第五个最终陈述就是这个假设本身 {{code-review}}。`Challenge/Endgame.lean` 只导入 Mathlib，写出陈述；`Solution/Endgame.lean` 只用 Mathlib 证明，证明改写自开发中的 `RhOfRight.lean`、`CritLine.lean` 与 `ClaimStrip.lean`（后者本身只导入 Mathlib）。comparator 检查 Solution 的陈述与 Challenge 完全一致、内核接受证明、只用三条标准公理 {{status:endgame}}。

**这只认证了从唯一的深部陈述到最终陈述的归约。** 它不检查深部陈述本身；无论深部陈述真假，这项检查都同样成立。深部陈述仍然只有第三方核验，本站没有复现 {{third-party}}。数学上的推导见 [I.2](#ch:I.2)。

## 文件

都在本仓库的 `lean/` 目录：`Challenge/Endgame.lean`、`Solution/Endgame.lean`、`comparator/endgame.json` 与 `README.md`（含复现步骤）{{code-review}}。在 macOS 上没有 `landrun` 沙箱，运行脚本退回到一个不做沙箱的直通层；这里可以接受，只因为 Solution 是本仓库自己的代码 {{code-review}}。

## 整个开发的配置（未运行）

`lean/comparator/full-development.json` 针对归档的 `Main` 模块运行完整开发的检查：挑战文件逐字抄录归档的四个定义与五个定理陈述，公理相同，另开 nanoda 作为第二个独立内核。它需要约 100 GB 内存，且归档是不可信代码，应在一次性的 Linux 虚拟机或容器中、用真正的 `landrun` 运行。本站没有运行它 {{not-verified}}。
