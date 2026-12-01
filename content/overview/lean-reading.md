写给不读 Lean 的读者：五个最终陈述逐条读成数学，它们用到的三个 Mathlib 定义，由半平面陈述推出其余各条的两个引理，以及哪些文件需要人来读和信任。一份 Lean 证明说明的只是它的陈述；陈述读错了，证明再可靠也没有意义。本章各页给出读这些陈述所需的最少知识。

## 需要人来读的文件

所钉提交上的 `grh/` 中只有两个文件需要人来读，另有一个文件与之逐字对应：

- `src/Statements.lean`：只导入 Mathlib，定义四个命题。
- `src/Main.lean`：五个最终定理的陈述，也就是冒号与 `:=` 之间的部分。
- `Challenge.lean`：只导入 `Statements.lean`，把五个陈述重写一遍，证明换成 `sorry`；它是陈述比对工具的输入。

其余八百个文件只在证明内部出现，代码自带的阅读指南也是这样说的（[[main-file]]）。

## Mathlib 的三个定义

三个定义各有概念页：[[mathlib-riemann-zeta|\(\zeta\) 函数]]、[[dirichlet-character|Dirichlet 特征]]、[[mathlib-dirichlet-l-function|Dirichlet \(L\) 函数]]。

- `riemannZeta : ℂ → ℂ`：定义为 `hurwitzZetaEven 0`。它在 \(\operatorname{Re}s>1\) 上等于 \(\sum_{n\ge1}n^{-s}\)，在别处是亚纯延拓；在极点 \(s=1\) 上 Lean 的函数也必须有一个值，Mathlib 给它一个非零的约定值，所以陈述里的条件 \(s\neq1\) 无害。
- `DirichletCharacter ℂ N`：`MulChar (ZMod N) ℂ` 的别名，即 \(\mathbb Z/N\mathbb Z\) 上的乘法特征，在非单位上取 \(0\)。`χ.IsPrimitive` 定义为导子等于 \(N\)；主特征写作 `1`。
- `DirichletCharacter.LFunction χ s`：在 \(\sum_n\chi(n)n^{-s}\) 收敛处与它相等的亚纯函数，由 Hurwitz \(\zeta\) 函数的线性组合构造，要求 `[NeZero N]`，即 \(N\ge1\)。它与 Mathlib 的 `LSeries χ` 不同：后者在 \(\operatorname{Re}s\le1\) 上取 \(0\)。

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
| `riemannZeta_eq_zero_re : RiemannZetaZerosOnLine` | 同一命题的展开写法 |
| `LFunction_ne_zero_of_half_lt_re : DirichletLNonvanishingRightOfHalf` | 对每个 \(N\ge1\)、每个模 \(N\) 的特征 \(\chi\)（不要求本原）与 \(\operatorname{Re}s>\tfrac12\)：若 \(\chi\neq1\) 或 \(s\neq1\)，则 \(L(s,\chi)\neq0\) |
| `LFunction_eq_zero_re : DirichletLZerosOnLine` | 对每个特征：\(0<\operatorname{Re}s<1\) 且 \(L(s,\chi)=0\) \(\Rightarrow\) \(\operatorname{Re}s=\tfrac12\) |
| `LFunction_eq_zero_re_of_isPrimitive : PrimitiveDirichletLZerosOnLine` | 同上，限于本原特征 |

例如第三条的定义是

```lean
def DirichletLNonvanishingRightOfHalf : Prop :=
  ∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N) (s : ℂ),
    1 / 2 < s.re → (χ ≠ 1 ∨ s ≠ 1) → DirichletCharacter.LFunction χ s ≠ 0
```

`∀ (N : ℕ) [NeZero N]` 是“对每个 \(N\ge1\)”；`s.re` 是实部；箭头 `→` 是“蕴含”；`χ ≠ 1 ∨ s ≠ 1` 只排除主特征在极点处的情形。逐条的读法在[五条最终陈述](#/book/s-statements)一章。

## 从 (S2) 到其余各条

`New/Main.lean` 有两个引理，各带一个假设 `h : DirichletLNonvanishingRightOfHalf`：`New.zeros_on_line` 的结论是 `DirichletLZerosOnLine`，`New.zeta_zeros_on_line` 的结论是 `RiemannZetaZerosOnLine`。读的时候要注意：带假设的引理是一个函数，给它 (S2) 的一个证明，它返回结论的证明；它本身并不证明 (S2)（[[propositions-as-types]]）。`Main.lean` 把 (S2) 的证明 `New.grh` 喂给它们，得到另外三个最终定理；第五个定理丢掉本原性的假设，直接用第四个。这两个引理的数学就是[[endgame-reduction]]的定理 1。

## 通用的读法

- `∀ x, P x`：对所有 \(x\)；`∃ x, P x`：存在 \(x\)；`¬`：非；`∧`、`∨`：且、或。
- `(_ : A)` 写在 `∀` 里，等于“若 \(A\)”。
- 数字的类型由上下文决定：`1 / 2 < s.re` 里的 `1 / 2` 是实数 \(\tfrac12\)；在自然数里 `1 / 2` 是 \(0\)。
- `theorem 名字 : 陈述 := 证明`：只读冒号与 `:=` 之间的部分。
- `#print axioms 名字` 列出证明用到的公理；只应有 `propext`、`Classical.choice`、`Quot.sound`（[[print-axioms]]）。

## 需要人来读和信任的部分

一份 Lean 证明可信，要求三件事：陈述与定义说的是想说的东西，这要人来读；内核可靠，这要信任 Lean，并可以用独立的检查器降低风险；只用标准公理，这由 `#print axioms` 机械地检查。本章讲的是第一件（[[statement-faithfulness]]）；后两件，他人做过的检查集中在[[community-checks]]。

## 出处

- Lean：lsernau/grh-lean，提交 `72fead102f663d5c7a407964a13dc0cf9d977207`，`grh/src/Statements.lean`、`grh/src/Main.lean`、`grh/src/New/Main.lean`、`grh/Challenge.lean`、`grh/GUIDE.md` §1。
- Mathlib，所钉的提交 `56a005855ea17e0b0958f73ec801ae140b0a1679`：`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`（`riemannZeta`、`RiemannHypothesis`）、`Mathlib/NumberTheory/DirichletCharacter/Basic.lean`（`DirichletCharacter`、`IsPrimitive`）、`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`（`DirichletCharacter.LFunction`）。
