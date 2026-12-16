## 定义

**2026 年 12 月补记。** 第 384 组也回到同一个 Mathlib 命题。注意区分两份代码的命名空间。 [阅读数域专题](#/openai/lean)

在本书固定的 Mathlib 版本（与归档所用的版本相同，见出处）中，文件 `Mathlib/NumberTheory/LSeries/RiemannZeta.lean` 逐字给出：

```lean
def RiemannHypothesis : Prop :=
  ∀ (s : ℂ) (_ : riemannZeta s = 0) (_ : ¬∃ n : ℕ, s = -2 * (n + 1)) (_ : s ≠ 1), s.re = 1 / 2
```

（上方的文档注释说，构造这个类型的一个项值一百万美元。）写成数学：

\[
\forall s\in\mathbb C:\qquad \zeta(s)=0,\quad s\notin\{-2,-4,-6,\dots\},\quad s\neq1\ \Longrightarrow\ \operatorname{Re}s=\tfrac12 ,
\]

其中 \(\zeta\) 是 Mathlib 的 `riemannZeta`（[[mathlib-riemann-zeta]]）。`(_ : P)` 形式的匿名约束就是蕴含：它与 `P → …` 是同一个类型。

**逐项读法。**

| Lean | 数学含义 | 说明 |
|---|---|---|
| `∀ (s : ℂ)` | 对一切复数 \(s\) | 不限于临界带；带外的零点由后两个条件处理 |
| `riemannZeta s = 0` | \(\zeta(s)=0\) | `riemannZeta` 是 \(\mathbb C\to\mathbb C\) 的全函数：\(\operatorname{Re}s>1\) 上等于 \(\sum n^{-s}\)，别处是延拓，在 \(s=1\) 取约定值 |
| `¬∃ n : ℕ, s = -2 * (n + 1)` | \(s\) 不是 \(-2,-4,-6,\dots\) | \(n\) 是自然数，被强制转换到 \(\mathbb C\)；\(n=0\) 给出 \(-2\)，所以 \(s=0\) 没有被排除，但它本来就不是零点（\(\zeta(0)=-\tfrac12\)） |
| `s ≠ 1` | \(s\neq1\) | 排除极点；由于约定值不为零，这一条实际上多余 |
| `s.re = 1 / 2` | \(\operatorname{Re}s=\tfrac12\) | `s.re : ℝ`，所以 `1 / 2` 是实数除法，等于 \(0.5\)；在 \(\mathbb N\) 里 `1 / 2` 才是 0 |

**与经典陈述对照。** 经典的[[riemann-hypothesis|黎曼猜想]]说：\(\zeta\) 的非平凡零点都在 \(\operatorname{Re}s=\tfrac12\) 上。由函数方程，\(\operatorname{Re}s<0\) 中的零点只有平凡零点 \(-2,-4,\dots\)（[[trivial-zeros]]），而 \(\operatorname{Re}s\ge1\) 与 \(\operatorname{Re}s=0\) 上没有零点；所以“排除平凡零点后的一切零点”就是临界带内的零点，Mathlib 的定义与经典陈述等价。这是经典的等价性，不依赖于这份开发。

## 直观理解

形式化一个猜想，难点不在数学而在边界情形：函数在哪里有定义、哪些点要排除、常数是什么类型。Mathlib 的函数是全函数，`riemannZeta 1` 也有值；因此陈述必须写明 \(s\neq1\)，否则一旦约定值恰好是 0，命题就会因为 \(\operatorname{Re}1=1\neq\tfrac12\) 而为假。现在的约定值 \(\zeta(1)=(\gamma-\log4\pi)/2\approx-0.9769\) 不为零（`riemannZeta_one`、`riemannZeta_one_ne_zero`），条件 \(s\neq1\) 是空的，但写上它使定义不依赖于这个约定（[[mathlib-junk-values]]）。同样，平凡零点必须显式排除，否则命题因 \(\zeta(-2)=0\) 而为假。

这个定义的价值在于它是**公共的**：它写在任何人都可以读的 Mathlib 里，与这份开发无关。开发的第一个最终定理的类型就是这个常量，所以审查者不必读开发的 175,187 个文件就能知道它声称了什么（[[statement-faithfulness]]）。

## 例子

**五条最终陈述并列。** 开发的出口是 `src/Main.lean` 的五个定理，后四个的类型是 `src/Statements.lean` 中只用 Mathlib 写成的定义（[[main-file]]）。下表左列是归档中的名字，右列是本书在显式假设 \(h\)（即 (S2) 的命题本身）下核验的对应定理：

| | 归档的定理 : 类型 | 用到的 Mathlib 名字 | 本书认证的定理（假设 \(h\)） |
|---|---|---|---|
| (S1) | `riemannHypothesis : RiemannHypothesis` | `RiemannHypothesis`、`riemannZeta` | `RHAudit.endgame_riemannHypothesis` |
| (S1′) | `riemannZeta_eq_zero_re : RiemannZetaZerosOnLine` | `riemannZeta` | `RHAudit.endgame_zeta_zeros_on_line` |
| (S2) | `LFunction_ne_zero_of_half_lt_re : DirichletLNonvanishingRightOfHalf` | `DirichletCharacter`、`DirichletCharacter.LFunction`、`NeZero` | （就是假设 \(h\)） |
| (S3) | `LFunction_eq_zero_re : DirichletLZerosOnLine` | 同上 | `RHAudit.endgame_zeros_on_line_all` |
| (S4) | `LFunction_eq_zero_re_of_isPrimitive : PrimitiveDirichletLZerosOnLine` | 另加 `DirichletCharacter.IsPrimitive` | `RHAudit.endgame_zeros_on_line_primitive` |

(S1′) 的定义是

```lean
def RiemannZetaZerosOnLine : Prop :=
  ∀ s : ℂ, riemannZeta s = 0 → (¬∃ n : ℕ, s = -2 * ((n : ℂ) + 1)) → s ≠ 1 → s.re = 1 / 2
```

它与 `RiemannHypothesis` 只差写法：箭头代替匿名约束，类型转换 `(n : ℂ)` 写了出来。本书的解答直接用 `endgame_riemannHypothesis h` 作为 `endgame_zeta_zeros_on_line` 的证明，内核接受，可见两者在定义上相等 {{status:certified}}。开发自己也有一个副本 `Claim.Zeta`，并以 `Iff.rfl` 证明 `Claim.zeta_iff : Zeta ↔ RiemannHypothesis` {{status:code-review}}。所以五个定理只有四个不同的命题。

**名字解析。** `Main.lean` 没有 `open` 与命名空间，其中的 `RiemannHypothesis` 解析为 Mathlib 的 `_root_.RiemannHypothesis`；全库没有声明、`export`、`notation`、`macro` 或 `syntax` 引入同名标识符 {{status:code-review}}（[[statement-resolution-check]]）。

## 在本问题中的作用

**(S1) 的类型就是这个定义。** “开发声称的 RH”的确切含义是：归档中有一个类型为 Mathlib 的 `RiemannHypothesis` 的定理 `riemannHypothesis`，其证明项是 `rhOfAll` {{status:code-review}}（[[final-statement-rh]]、[[claimed-theorem]]）。

**本书认证了什么。** 本书在只导入 Mathlib 的挑战文件中写出四个陈述，每个都以半平面非零为显式假设 \(h\)：

```lean
∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N) (s : ℂ),
  1 / 2 < s.re → (χ ≠ 1 ∨ s ≠ 1) → DirichletCharacter.LFunction χ s ≠ 0
```

comparator 确认解答的陈述与挑战逐字相同、Lean 内核接受证明、公理只有 `propext`、`Classical.choice`、`Quot.sound` {{status:certified}}（[[endgame-reduction]]）。另一个 Lean 文件确认这四个定理恰好给出归档的五条最终陈述 {{status:certified}}（[[endgame-reduction]]）。这只认证了从深部陈述到最终陈述的归约；无论深部陈述真假，这项检查都同样成立。

**只有第三方核验的部分。** 深部陈述本身，即归档中的 `LFunction_ne_zero_of_half_lt_re`（[[zf-statement]]），以及由它得到的五个最终定理整体：全部模块的构建、逐模块内核重放、若干独立检查器与 `#print axioms` 由他人报告通过 {{status:third-party}}（[[third-party-build]]、[[independent-checker-results]]、[[print-axioms]]）。官方内核对完整导出的检查在本书引用的记录中仍在运行 {{status:unverified}}（[[official-kernel-pending]]）。本书为整个开发准备的 comparator 配置写好了，没有运行 {{status:unverified}}。

**所以 (S1) 的状态是“第三方核验”。** 一条结论的标签取它所依赖的各步中最弱的一个：末端推导是认证的，深部陈述只有第三方核验，合起来只能标第三方核验。RH 仍是一个公开问题，开发给出的是一个声称的证明。

## 常见误区

- **把“第三方核验”读成“认证”。** 他人报告的检查即使包括内核重放，本书也只标第三方核验；认证只用于本书自己的 comparator 运行。
- **以为 \(s\neq1\) 是实质性的。** 在这个 Mathlib 版本里 \(\zeta(1)\neq0\)，这一条不排除任何零点；它只是对约定值的保险。
- **以为 `-2 * (n + 1)` 漏掉了某个平凡零点。** \(n\) 从 0 开始，所以排除的是 \(-2,-4,\dots\)，恰好是全部平凡零点；\(s=0\) 不是零点。
- **以为陈述只关心临界带。** 定义对一切复数 \(s\) 量化；带外没有其他零点是 \(\zeta\) 的性质，不是定义的假设。
- **以为 Mathlib 中的 RH 包含 GRH。** `RiemannHypothesis` 只关于 \(\zeta\)；Dirichlet L 函数的陈述 (S2)–(S4) 是开发在 `Statements.lean` 中用 Mathlib 的 `DirichletCharacter.LFunction` 另写的（[[grh-dirichlet]]）。
- **以为陈述的忠实性由内核保证。** 内核只保证证明项的类型就是这个常量；这个常量是否就是黎曼猜想，要靠人读定义。这一页做的正是这件事。

## 出处

- Mathlib：提交 `0df444a360eaa60ab8c11dca51a86af692955474`（tag v4.33.1，与归档的固定版本相同）。`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`（`RiemannHypothesis`、`riemannZeta`、`riemannZeta_neg_two_mul_nat_add_one`、`riemannZeta_zero`）；`Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean`（`riemannZeta_one`、`riemannZeta_one_ne_zero`）。
- Titchmarsh 1986（E. C. Titchmarsh, *The Theory of the Riemann Zeta-Function*, 2nd ed., Oxford）：函数方程与平凡零点。
- 归档：`src/Main.lean`（五个定理）、`src/Statements.lean`（四个定义）、`src/Supplements/Kernels/MainTheorems.lean`（`rhOfAll`、`allChi`、`critAll`、`claimAll`）、`src/Development/AutomorphicArithmetic/CharacterBoxes/HalfPlane.lean`（`Claim.Zeta`）、`src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean`（`Claim.zeta_iff`）。
- 本仓库：`lean/Challenge/Endgame.lean`、`lean/Solution/Endgame.lean`、`lean/comparator/endgame.json`、`lean/comparator/endgame-axioms.txt`、`lean/Challenge/Final.lean`、`lean/comparator/full-development.json`；覆盖确认文件 `projects/11-22-riemann-claude-audit/playground/EndgameCoversFinal.lean`；本书的运行日期 2026-11-22。
- MIT 的核验记录（Andrew Sutherland，verify-mit-sutherland，<https://math.mit.edu/~drew/grh/>），本书引用 2026-11-22 04:35 UTC 的状态：构建、`leanchecker`、nanoda、lean4lean、con-leche 与 con-ron 的 `--compare`、官方内核仍在运行。
- Mathlib 中 `RiemannHypothesis` 文档注释的修改讨论：repo-mathlib-rh-doc。
