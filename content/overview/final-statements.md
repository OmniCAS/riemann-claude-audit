开发的出口是五个定理。本章读它们的代码与数学含义，确认它们只用 Mathlib 的标准定义，并说明几条约定与陈述的范围。陈述本身是否忠实由本书的代码审查确认 {{status:code-review}}；这些定理在 Lean 内核下是否成立是另一个问题，见[第三方核验](#/third-party)。

## 代码

开发的出口是 `src/Main.lean` 中的五行 {{status:code-review}}：

```lean
theorem riemannHypothesis : RiemannHypothesis := rhOfAll
theorem riemannZeta_eq_zero_re : RiemannZetaZerosOnLine := rhOfAll
theorem LFunction_ne_zero_of_half_lt_re : DirichletLNonvanishingRightOfHalf := allChi
theorem LFunction_eq_zero_re : DirichletLZerosOnLine := claimAll.2.1
theorem LFunction_eq_zero_re_of_isPrimitive : PrimitiveDirichletLZerosOnLine := critAll
```

`Main.lean` 只导入 `Statements` 与 `Supplements.Kernels.MainTheoremsAll`，没有 `open`，也没有命名空间。`Statements.lean` 只导入 Mathlib，定义后四个名字所指的命题 {{status:code-review}}。

## 数学含义

| 定理 | 陈述 |
|---|---|
| `riemannHypothesis` | Mathlib 的 `RiemannHypothesis` |
| `riemannZeta_eq_zero_re` | 同一命题的展开写法 |
| `LFunction_ne_zero_of_half_lt_re` | 对每个 \(N\ge1\)、每个模 \(N\) 的 Dirichlet 特征 \(\chi\)（不要求本原）：\(\operatorname{Re}s>\tfrac12\) 且（\(\chi\neq1\) 或 \(s\neq1\)）\(\Rightarrow\) \(L(s,\chi)\neq0\) |
| `LFunction_eq_zero_re` | 对每个 Dirichlet 特征：\(0<\operatorname{Re}s<1\) 且 \(L(s,\chi)=0\) \(\Rightarrow\) \(\operatorname{Re}s=\tfrac12\) |
| `LFunction_eq_zero_re_of_isPrimitive` | 同上，限于本原特征 |

前两条是同一个命题，所以五个定理只有四个不同的陈述，下文记作 (S1)–(S4) {{status:code-review}}。[[mathlib-riemann-hypothesis|Mathlib 的 RiemannHypothesis]] 是

\[\forall s\in\mathbb C:\quad \zeta(s)=0,\ \ s\notin\{-2,-4,-6,\dots\},\ \ s\neq1\ \Longrightarrow\ \operatorname{Re}s=\tfrac12 .\]

## 名字没有被偷换

`Main.lean` 中的 `RiemannHypothesis` 解析为 Mathlib 的 `_root_.RiemannHypothesis`。全库没有任何声明、`export`、`notation`、`macro` 或 `syntax` 引入同名标识符：`syntax` 0 处，顶层 `notation` 与 `infix` 0 处，`export` 共 32 处，都不涉及这些名字；若有模块重复声明同名常量，导入时会直接报错 {{status:code-review}}。`riemannZeta`、`DirichletCharacter`、`DirichletCharacter.LFunction` 同样没有被重定义或取别名 {{status:code-review}}。

## 约定

- **\(\zeta\) 在 \(s=1\) 的值。** Mathlib 在极点 \(s=1\) 给 \(\zeta\) 一个非零的约定值（Mathlib 的引理 `riemannZeta_one` 给出它等于 \((\gamma-\log4\pi)/2\)），所以 (S1) 中的条件 \(s\neq1\) 无害，实际上是多余的 {{status:code-review}}。
- **\(N=1\)。** 模 1 的唯一特征的 \(L\) 函数就是 \(\zeta\) {{status:code-review}}。
- **非本原特征。** 对模 \(N\) 的 \(\chi\)，设 \(\chi^*\) 是诱导它的本原特征，则 \(L(s,\chi)=L(s,\chi^*)\prod_{p\mid N}\bigl(1-\chi^*(p)p^{-s}\bigr)\)。多出的 Euler 因子只在 \(\operatorname{Re}s=0\) 上为零，所以对全体特征的临界线陈述既没有变弱也没有变强 {{status:code-review}}。
- **平凡特征。** 对 \(N>1\)，平凡特征的 \(L\) 函数是 \(\zeta(s)\prod_{p\mid N}(1-p^{-s})\)；条件“\(\chi\neq1\) 或 \(s\neq1\)”只排除极点 {{status:code-review}}。

## 范围

陈述覆盖 RH 与 Dirichlet L 函数的 GRH，不包括 Dedekind \(\zeta\)、Hecke L 函数或一般自守 \(L\) 函数 {{status:code-review}}。

## 机器层面的陈述比对

“陈述等同”在机器层面要靠 comparator：在只含 Mathlib 的环境里写出标准陈述，再与开发中的常量逐一比对。MIT 的核验记录称两个独立检查器（con-leche 与 con-ron）的 `--compare` 都接受，`lake comparator` 的陈述比对与公理检查也在一次运行中通过，内核阶段仍在运行 {{status:third-party}}。本书为整个开发写好了可以直接运行的配置（`lean/comparator/full-development.json`，陈述逐字抄自归档的 `Statements.lean` 与 `Main.lean`），但没有运行：它需要约 170 GB 以上 内存与完整构建 {{status:unverified}}。

## 出处

- 归档：`src/Main.lean`、`src/Statements.lean`（Lean 4 源码 `lean.tar.gz`，见[来源、版本与哈希](#/provenance)）。
- Mathlib：`riemannZeta_one` 与 `riemannZeta_one_ne_zero`（`Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean`）；`RiemannHypothesis`（`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`）。
- 社区仓库的核验笔记 `verification/NOTES.md`（陈述的人工阅读），<https://github.com/leanprover-community/riemann-hypothesis/blob/main/verification/NOTES.md>。
- MIT 的核验记录（Andrew Sutherland，<https://math.mit.edu/~drew/grh/>），2026-11-22 04:35 UTC 的状态：con-leche 与 con-ron 的 `--compare`、`lake comparator` 的陈述比对。
- 本书的配置：`lean/comparator/full-development.json` 与 `lean/Challenge/Final.lean`（本仓库）。
