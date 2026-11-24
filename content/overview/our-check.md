本书只核验了一段：从唯一的深部陈述到五个最终陈述的末端推导。本章给出核验的结果、它核验的到底是什么、所用的文件，以及为整个开发写好但没有运行的配置。

## 结果

本书用 comparator 核验了末端推导，结果是接受 {{status:certified}}：

| 项目 | 值 |
|---|---|
| comparator | tag v4.33.0 |
| lean4export | tag v4.33.0 |
| 构建所用 Lean | v4.33.1（两个工具仓库都没有 v4.33.1 的 tag） |
| Mathlib | tag v4.33.1，与归档的固定版本相同 |
| 接受的定理 | `RHAudit.endgame_riemannHypothesis`、`RHAudit.endgame_zeta_zeros_on_line`、`RHAudit.endgame_zeros_on_line_all`、`RHAudit.endgame_zeros_on_line_primitive` |
| 退出码 | 0；报告 Lean 默认内核接受解答 |
| `#print axioms` | `[propext, Classical.choice, Quot.sound]` |

各工具的提交号见本页出处。

## 核验的是什么

四个定理都以同一个显式假设为前提：

```lean
∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N) (s : ℂ),
  1 / 2 < s.re → (χ ≠ 1 ∨ s ≠ 1) → DirichletCharacter.LFunction χ s ≠ 0
```

结论分别是 Mathlib 的 `RiemannHypothesis`、\(\zeta\) 非平凡零点的展开写法、全体 Dirichlet 特征的临界线、本原特征的临界线。第五个最终陈述就是这个假设本身 {{status:code-review}}。`Challenge/Endgame.lean` 只导入 Mathlib，写出陈述；`Solution/Endgame.lean` 只用 Mathlib 证明，证明改写自开发中的 `RhOfRight.lean`、`CritLine.lean` 与 `ClaimStrip.lean`（后者本身只导入 Mathlib）。comparator 检查 Solution 的陈述与 Challenge 完全一致、内核接受证明、只用三条标准公理 {{status:certified}}。

**这只认证了从唯一的深部陈述到最终陈述的归约。** 它不检查深部陈述本身；无论深部陈述真假，这项检查都同样成立。深部陈述仍然只有第三方核验，本书没有复现 {{status:third-party}}。数学上的推导见[末端推导](#/endgame)。

## 文件

都在本仓库的 `lean/` 目录：`Challenge/Endgame.lean`、`Solution/Endgame.lean`、`comparator/endgame.json` 与 `README.md`（含复现步骤）{{status:code-review}}。在 macOS 上没有 `landrun` 沙箱，运行脚本退回到一个不做沙箱的直通层；这里可以接受，只因为 Solution 是本仓库自己的代码 {{status:code-review}}。

## 整个开发的配置（未运行）

`lean/comparator/full-development.json` 针对归档的 `Main` 模块运行完整开发的检查：挑战文件逐字抄录归档的四个定义与五个定理陈述，公理相同，另开 nanoda 作为第二个独立内核。它需要约 170 GB 以上 内存，且归档是不可信代码，应在一次性的 Linux 虚拟机或容器中、用真正的 `landrun` 运行。本书没有运行它 {{status:unverified}}。

## 出处

- 本仓库：`lean/Challenge/Endgame.lean`、`lean/Solution/Endgame.lean`、`lean/comparator/endgame.json`、`lean/comparator/endgame-axioms.txt`、`lean/comparator/full-development.json`、`lean/Challenge/Final.lean`、`lean/README.md`；运行日期 2026-11-22。
- comparator：<https://github.com/leanprover/comparator>，tag v4.33.0，提交 `3927ad38`；lean4export tag v4.33.0，提交 `15f6055e`。
- Mathlib：提交 `0df444a360eaa60ab8c11dca51a86af692955474`（tag v4.33.1）。
- 归档：`src/Formalism/GammaFactorNonvanishing/RhOfRight.lean`、`src/Formalism/GammaFactorNonvanishing/CritLine.lean`、`src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean`。
