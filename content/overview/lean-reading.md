写给不读 Lean 的读者：五个最终陈述逐条读成数学，它们用到的三个 Mathlib 定义，本书核验的四个末端陈述，以及哪些文件需要人来读和信任。一份 Lean 证明说明的只是它的陈述；陈述读错了，证明再可靠也没有意义。

## 需要人来读的文件

本仓库 `lean/` 里只有两个陈述文件需要人来读，它们都只导入 Mathlib {{status:code-review}}：

- `Challenge/Final.lean`：归档的五个最终陈述与它们用到的四个定义，逐字抄自归档的 `Statements.lean` 与 `Main.lean`，证明换成 `sorry`。它是为整个开发准备的 comparator 配置的挑战文件，那项检查没有运行 {{status:unverified}}。
- `Challenge/Endgame.lean`：本书核验的四个末端陈述，每个都以半平面非零为显式假设 \(h\)。

证明文件 `Solution/Endgame.lean` 不需要逐行读：comparator 检查它的陈述与挑战文件相同、Lean 内核接受证明、只用三条标准公理 {{status:certified}}。

## Mathlib 的三个定义

三个定义各有概念页：[[riemann-zeta-function|\(\zeta\) 函数]]、[[dirichlet-character|Dirichlet 特征]]、[[dirichlet-l-function|Dirichlet L 函数]]。

- `riemannZeta : ℂ → ℂ`：定义为 `hurwitzZetaEven 0`。它在 \(\operatorname{Re}s>1\) 上等于 \(\sum_{n\ge1}n^{-s}\)，在别处是亚纯延拓；在极点 \(s=1\) 上 Lean 的函数也必须有一个值，Mathlib 给它一个非零的约定值，所以陈述里的条件 \(s\neq1\) 无害 {{status:code-review}}。
- `DirichletCharacter ℂ N`：`MulChar (ZMod N) ℂ` 的别名，即 \(\mathbb Z/N\mathbb Z\) 上的乘法特征，在非单位上取 \(0\)。`χ.IsPrimitive` 定义为导子等于 \(N\)；平凡特征写作 `1`。
- `DirichletCharacter.LFunction χ s`：在 \(\sum_n\chi(n)n^{-s}\) 收敛处与它相等的唯一亚纯函数（由 Hurwitz \(\zeta\) 函数的线性组合构造），要求 `[NeZero N]`，即 \(N\ge1\)。它与 Mathlib 的 `LSeries χ` 不同：后者在 \(\operatorname{Re}s\le1\) 上取 \(0\)。

Mathlib 把黎曼猜想写成命题 `RiemannHypothesis`：

```lean
def RiemannHypothesis : Prop :=
  ∀ (s : ℂ) (_ : riemannZeta s = 0) (_ : ¬∃ n : ℕ, s = -2 * (n + 1)) (_ : s ≠ 1), s.re = 1 / 2
```

读成数学：对每个复数 \(s\)，若 \(\zeta(s)=0\)，\(s\) 不是 \(-2,-4,-6,\dots\)，且 \(s\neq1\)，则 \(\operatorname{Re}s=\tfrac12\)。

## 五个最终陈述

| Lean | 读成数学 |
|---|---|
| `riemannHypothesis : RiemannHypothesis` | 上面的黎曼猜想 |
| `riemannZeta_eq_zero_re : RiemannZetaZerosOnLine` | 同一命题的展开写法（定义 `RiemannZetaZerosOnLine` 就是把上式写开） |
| `LFunction_ne_zero_of_half_lt_re : DirichletLNonvanishingRightOfHalf` | 对每个 \(N\ge1\)、每个模 \(N\) 的特征 \(\chi\)（不要求本原）与 \(\operatorname{Re}s>\tfrac12\)：若 \(\chi\neq1\) 或 \(s\neq1\)，则 \(L(s,\chi)\neq0\) |
| `LFunction_eq_zero_re : DirichletLZerosOnLine` | 对每个特征：\(0<\operatorname{Re}s<1\) 且 \(L(s,\chi)=0\) \(\Rightarrow\) \(\operatorname{Re}s=\tfrac12\) |
| `LFunction_eq_zero_re_of_isPrimitive : PrimitiveDirichletLZerosOnLine` | 同上，限于本原特征 |

四个定义在 `Challenge/Final.lean` 里逐字可见；读者要确认它们说的就是名字所说的意思 {{status:code-review}}。例如：

```lean
def DirichletLNonvanishingRightOfHalf : Prop :=
  ∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N) (s : ℂ),
    1 / 2 < s.re → (χ ≠ 1 ∨ s ≠ 1) → DirichletCharacter.LFunction χ s ≠ 0
```

`∀ (N : ℕ) [NeZero N]` 是“对每个 \(N\ge1\)”；`s.re` 是实部；箭头 `→` 是“蕴含”；`χ ≠ 1 ∨ s ≠ 1` 只排除平凡特征在极点处的情形。

## 本书核验的四个陈述

`Challenge/Endgame.lean` 在命名空间 `RHAudit` 中写出四个定理：`endgame_riemannHypothesis`、`endgame_zeta_zeros_on_line`、`endgame_zeros_on_line_all`、`endgame_zeros_on_line_primitive`。每个都带同一个显式假设 \(h\)，即上面 `DirichletLNonvanishingRightOfHalf` 的内容；结论分别是黎曼猜想、它的展开写法、全体特征的临界线、本原特征的临界线。comparator 接受了它们 {{status:certified}}。

读的时候要注意：这四个定理是“若 \(h\) 则结论”，它们并不证明 \(h\)。\(h\) 正是第三个最终陈述，也就是开发唯一的深部陈述；它在 Lean 内核下成立只有第三方报告 {{status:third-party}}。

## 通用的读法

- `∀ x, P x`：对所有 \(x\)；`∃ x, P x`：存在 \(x\)；`¬`：非；`∧`、`∨`：且、或。
- `(_ : A)` 写在 `∀` 里，等于“若 \(A\)”。
- 数字的类型由上下文决定：`1 / 2 < s.re` 里的 `1 / 2` 是实数 \(\tfrac12\)。
- `theorem 名字 : 陈述 := 证明`：只读冒号与 `:=` 之间的部分。
- `#print axioms 名字` 列出证明用到的公理；本书与第三方报告的结果都只有 `propext`、`Classical.choice`、`Quot.sound`。

## 需要人来读和信任的部分

一份 Lean 证明可信，要求三件事：陈述与定义说的是想说的东西（人来读）；内核可靠（信任 Lean）；只用标准公理（机器检查）。对这份开发：陈述与四个定义本书读过，忠实 {{status:code-review}}；末端推导本书检查过 {{status:certified}}；整个开发的内核检查只有第三方报告，官方内核的结果当时仍在运行 {{status:third-party}}。

## 出处

- Mathlib：`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`（`riemannZeta`、`RiemannHypothesis`）、`Mathlib/NumberTheory/DirichletCharacter/Basic.lean`（`DirichletCharacter`、`IsPrimitive`）、`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`（`DirichletCharacter.LFunction`），提交 `0df444a360eaa60ab8c11dca51a86af692955474`（tag v4.33.1）。
- 本仓库：`lean/Challenge/Final.lean`、`lean/Challenge/Endgame.lean`、`lean/comparator/endgame.json`。
- 归档：`src/Statements.lean`、`src/Main.lean`。
