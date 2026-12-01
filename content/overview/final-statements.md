形式化的出口是五个定理。本章把它们的代码读成数学，确认它们只用 Mathlib 的标准定义，说明几条约定与陈述的范围；它们彼此之间怎样推出，在[[endgame-reduction]]中有完整证明。这些定理在 Lean 内核下是否成立是另一个问题，他人的检查集中在[这份形式化与社区的核验](#/book/g-claim)一章。

## 代码

所钉提交上的 `Main.lean` 只有一行导入 `import New.Main`，然后是五个定理：

```lean
theorem riemannHypothesis : RiemannHypothesis := New.zeta_zeros_on_line New.grh
theorem riemannZeta_eq_zero_re : RiemannZetaZerosOnLine := riemannHypothesis
theorem LFunction_ne_zero_of_half_lt_re : DirichletLNonvanishingRightOfHalf := New.grh
theorem LFunction_eq_zero_re : DirichletLZerosOnLine := New.zeros_on_line New.grh
theorem LFunction_eq_zero_re_of_isPrimitive : PrimitiveDirichletLZerosOnLine :=
  fun N _ χ _ ↦ LFunction_eq_zero_re N χ
```

`Statements.lean` 只导入 Mathlib，定义后四个名字所指的命题；第一个名字 `RiemannHypothesis` 是 Mathlib 的常量。两个文件的逐行读法见[[main-file]]。

## 数学含义

| 定理 | 陈述 | 页面 |
|---|---|---|
| `riemannHypothesis`、`riemannZeta_eq_zero_re` | (S1) 若 \(\zeta(s)=0\)，\(s\notin\{-2,-4,\dots\}\)，\(s\neq1\)，则 \(\operatorname{Re}s=\tfrac12\) | [[final-statement-rh]] |
| `LFunction_ne_zero_of_half_lt_re` | (S2) 对每个 \(N\ge1\) 与模 \(N\) 的每个特征 \(\chi\)：\(\operatorname{Re}s>\tfrac12\) 且（\(\chi\) 非主或 \(s\neq1\)）\(\Rightarrow\) \(L(s,\chi)\neq0\) | [[final-statement-nonvanishing]] |
| `LFunction_eq_zero_re` | (S3) 对每个特征：\(0<\operatorname{Re}s<1\) 且 \(L(s,\chi)=0\) \(\Rightarrow\) \(\operatorname{Re}s=\tfrac12\) | [[final-statement-critical-line-all]] |
| `LFunction_eq_zero_re_of_isPrimitive` | (S4) 同 (S3)，限于本原特征 | [[final-statement-critical-line-all]] |

前两个定理的陈述按定义相同，所以五个定理只有四个不同的陈述。它们之间的关系很简单：(S4) 是 (S3) 的特例；(S1) 与 (S3) 都由 (S2) 经函数方程推出（[[endgame-reduction]]）；(S2) 是路线声称证明的那一条，即[[one-sided-criterion]]的推论 3。

## 名字没有被偷换

`Main.lean` 没有 `open`，也没有命名空间，所以 `RiemannHypothesis` 解析为根命名空间中 Mathlib 的常量，五个定理名也在根命名空间。`Statements.lean` 只导入 Mathlib，四个定义中的 `riemannZeta`、`DirichletCharacter`、`DirichletCharacter.LFunction`、`DirichletCharacter.IsPrimitive` 只能解析到 Mathlib 的常量；后来的代码不能改写已经加入环境的常量（[[lean-kernel]]）。全部需要人读的文字就是这两个文件与它们引用的 Mathlib 定义（[[statement-faithfulness]]）。

## 约定

Mathlib 的函数是全函数，四条陈述只在 \(s=1\) 的两处触及约定值（[[statement-conventions]]）：

- \(\zeta\) 在 \(s=1\) 的值：Mathlib 给它一个非零的约定值 \((\gamma-\log4\pi)/2\)，所以 (S1) 中的条件 \(s\neq1\) 无害，实际上多余。
- 主特征的 \(L\) 函数在 \(s=1\) 的值：(S2) 用“\(\chi\) 非主或 \(s\neq1\)”把它排除。
- 模 \(1\)：唯一特征的 \(L\) 函数就是 \(\zeta\)；`NeZero N` 排除模 \(0\)。
- 非本原特征：多出的 Euler 因子只在 \(\operatorname{Re}s=0\) 上为零，所以 (S3) 只看开带，并且与 (S4) 等价。

## 范围

陈述覆盖黎曼猜想与 Dirichlet \(L\) 函数的广义黎曼猜想，不包括一般数域的 Dedekind \(\zeta\) 函数、Hecke \(L\) 函数或一般的自守 \(L\) 函数（[[claimed-theorem]]）。

## 机器层面的陈述比对

“陈述是这几句话”在机器层面由陈述比对工具检查：`grh/` 根目录的 `Challenge.lean` 只导入 `Statements.lean`，把五个定理重写一遍、证明换成 `sorry`；`comparator.json` 列出五个定理名与允许的三条公理，并打开第二个内核。比对工具确认 `Main` 证明的定理与挑战文件中的陈述逐个相同（[[what-a-build-establishes]]）。谁运行过这项检查、结果如何，见[[community-checks]]；它只说明证明的是这几句话，这几句话是不是想要的数学，要靠上面的阅读。

## 出处

- Lean：lsernau/grh-lean，提交 `72fead102f663d5c7a407964a13dc0cf9d977207`，`grh/src/Main.lean`、`grh/src/Statements.lean`、`grh/src/New/Main.lean`、`grh/src/New/Reduction/OneSidedBound.lean`、`grh/Challenge.lean`、`grh/comparator.json`。
- Mathlib，所钉的提交 `56a005855ea17e0b0958f73ec801ae140b0a1679`：`RiemannHypothesis`（`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`）；`riemannZeta_one` 与 `riemannZeta_one_ne_zero`（`Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean`）。
- V. Liu，*The Rhythm of Primes*，§1.1（第 3 页）。
