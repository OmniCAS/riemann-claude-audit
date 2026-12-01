## 陈述

形式化的前两个最终定理是

```lean
theorem riemannHypothesis : RiemannHypothesis := New.zeta_zeros_on_line New.grh

theorem riemannZeta_eq_zero_re : RiemannZetaZerosOnLine := riemannHypothesis
```

第一个的类型是 Mathlib 的常量 `RiemannHypothesis`，在 Mathlib 中逐字定义为

```lean
def RiemannHypothesis : Prop :=
  ∀ (s : ℂ) (_ : riemannZeta s = 0) (_ : ¬∃ n : ℕ, s = -2 * (n + 1)) (_ : s ≠ 1), s.re = 1 / 2
```

第二个的类型是 `Statements.lean` 中的定义

```lean
def RiemannZetaZerosOnLine : Prop :=
  ∀ s : ℂ, riemannZeta s = 0 → (¬∃ n : ℕ, s = -2 * ((n : ℂ) + 1)) → s ≠ 1 → s.re = 1 / 2
```

两者读成数学是同一句话：

(S1) 对每个 \(s\in\mathbb C\)：若 \(\zeta(s)=0\)，\(s\notin\{-2,-4,-6,\dots\}\)，且 \(s\neq1\)，则 \(\operatorname{Re}s=\tfrac12\)。

这里 \(\zeta\) 是 Mathlib 的 `riemannZeta`：在 \(\operatorname{Re}s>1\) 上等于 \(\sum_{n\ge1}n^{-s}\)，在别处是它的解析延拓，在极点 \(s=1\) 取一个约定值（[[mathlib-riemann-zeta]]）。(S1) 就是[[riemann-hypothesis|黎曼猜想]]。

### 逐项读法

| Lean | 数学含义 | 说明 |
|---|---|---|
| `∀ (s : ℂ)` | 对每个复数 \(s\) | 不限于临界带 |
| `riemannZeta s = 0` | \(\zeta(s)=0\) | 全函数在 \(s\) 处的值 |
| `¬∃ n : ℕ, s = -2 * (n + 1)` | \(s\) 不是 \(-2,-4,-6,\dots\) | \(n\) 从 \(0\) 起，被转换到 \(\mathbb C\)；\(s=0\) 没有被排除，它本来就不是零点 |
| `s ≠ 1` | \(s\neq1\) | 排除极点 |
| `s.re = 1 / 2` | \(\operatorname{Re}s=\tfrac12\) | `s.re` 的类型是 \(\mathbb R\)，所以 `1 / 2` 是实数 \(0.5\) |

`(_ : P)` 形式的匿名约束就是蕴含：它与 `P → …` 阐释成同一个依赖函数类型。Mathlib 的定义里写的 `-2 * (n + 1)`，左边是复数，所以 `n + 1` 被阐释成 \((n:\mathbb C)+1\)，正是 `Statements.lean` 明写的形式。

### 两个声明，一个命题

第一个定理的证明项 `New.zeta_zeros_on_line New.grh` 的类型是 `RiemannZetaZerosOnLine`，它被当作 `RiemannHypothesis` 的证明；第二个定理反过来把 `riemannHypothesis` 当作 `RiemannZetaZerosOnLine` 的证明。内核接受这两行，靠的是把两个常量按定义展开后比较：两者展开后是同一个类型。所以五个最终定理只有四个不同的陈述。第二种写法的用处是让人不查 Mathlib 也能读到 (S1) 的全文。

### 与经典陈述对照

经典的黎曼猜想说 \(\zeta\) 的非平凡零点都在 \(\operatorname{Re}s=\tfrac12\) 上。\(\zeta\) 在 \(\operatorname{Re}s\ge1\) 上没有零点（[[zeta-nonvanishing-re-one]]）；由函数方程，它在 \(\operatorname{Re}s\le0\) 上的零点恰是平凡零点 \(-2,-4,\dots\)（[[trivial-zeros]]）。所以排除平凡零点与 \(s=1\) 之后剩下的零点都在开带 \(0<\operatorname{Re}s<1\) 内，(S1) 与经典陈述等价。这一等价是经典的，与形式化无关。

## 例子

把 (S1) 在几个点上逐项读一遍。

- \(s=-2\)：\(\zeta(-2)=0\)，但取 \(n=0\) 有 \(s=-2(0+1)\)，第二个假设不成立，陈述不要求 \(\operatorname{Re}(-2)=\tfrac12\)。去掉这个假设，陈述就是假的。
- \(s=0\)：\(\zeta(0)=-\tfrac12\neq0\)，第一个假设不成立。
- \(s=1\)：第三个假设排除它；即使不排除，Mathlib 的约定值 \(\zeta(1)=(\gamma-\log4\pi)/2\approx-0.9769\) 也不为零。
- \(s=\tfrac12+14.1347\,i\)：\(\zeta\) 的第一个非平凡零点（虚部取四位小数），三个假设都成立，结论也成立。

(S1) 断言没有哪个点满足三个假设而结论不成立。

## 在本问题中的作用

(S1) 是全书要解释的结论。在形式化中它由 (S2) 推出：先把 (S2) 用于模 \(1\) 的特征，得到 \(\zeta\) 在 \(\operatorname{Re}s>\tfrac12\)、\(s\neq1\) 上不为零，再用完全 \(\zeta\) 函数的对称 \(s\mapsto1-s\) 把左半平面的零点反射过来；这一推导的完整证明是[[endgame-reduction]]中定理 1 的 (S1) 部分，(S2) 见[[final-statement-nonvanishing]]。Mathlib 的 `RiemannHypothesis` 写在一个公开、独立于形式化的库里，它的文档注释说构造这个类型的一个项值一百万美元；第一个最终定理的类型就是这个常量，所以读者不必读形式化的其余部分就能知道它声称了什么（[[statement-faithfulness]]）。边界情形的完整讨论见[[statement-conventions]]。

## 出处

- Lean，在提交 `72fead10` 处对照：`Main.lean`（`riemannHypothesis`、`riemannZeta_eq_zero_re`）；`Statements.lean`（`RiemannZetaZerosOnLine`）；`New/Main.lean`（`New.zeta_zeros_on_line`）；`New/Reduction/OneSidedBound.lean`（`New.grh`）。
- Mathlib，所钉的提交 `56a005855ea17e0b0958f73ec801ae140b0a1679`：`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`（`RiemannHypothesis`、`riemannZeta`、`riemannZeta_neg_two_mul_nat_add_one`、`riemannZeta_zero`）；`Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean`（`riemannZeta_one`、`riemannZeta_one_ne_zero`）。
- Liu，*The Rhythm of Primes*，§1.1（第 3 页：五条陈述，(1) 是 Mathlib 的黎曼猜想，证了两遍）。
- Titchmarsh 1986（函数方程与平凡零点）；Edwards 1974（第一个零点的数值）。
- Mathlib 中 `RiemannHypothesis` 文档注释的讨论：repo-mathlib-rh-doc。
