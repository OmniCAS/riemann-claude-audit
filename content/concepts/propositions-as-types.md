## 内容

**对应关系。** 在 Lean 的[[dependent-type-theory|依赖类型论]]中，命题是类型 `Prop` 的项，而命题 `P` 的一个**证明**就是类型为 `P` 的一个项。逻辑联结词都是类型构造：

| 逻辑 | Lean 中的类型 | 证明是什么 |
|---|---|---|
| \(A\Rightarrow B\) | `A → B` | 把 `A` 的证明变成 `B` 的证明的函数 |
| \(\forall x\in X,\ P(x)\) | `∀ x : X, P x` | 依赖函数：对每个 `x` 给出 `P x` 的证明 |
| \(A\wedge B\) | `A ∧ B`（结构体 `And`） | 一对证明 `⟨a, b⟩` |
| \(A\vee B\) | `A ∨ B`（归纳类型 `Or`） | `Or.inl a` 或 `Or.inr b` |
| \(\exists x,\ P(x)\) | `∃ x, P x`（归纳类型 `Exists`） | 一个见证与它的证明 `⟨w, h⟩` |
| 假 | `False`（没有构造子） | 没有 |
| \(\neg A\) | `A → False` | 从 `A` 推出矛盾的函数 |
| \(a=b\) | `a = b`（归纳类型 `Eq`） | `rfl`，或由引理改写得到 |

**定理声明。** `theorem 名字 : 陈述 := 证明` 向环境加入一个常量，类型是“陈述”，值是“证明”这个项。[[lean-kernel|内核]]要检查的只有一件事：这个项确实具有这个类型。用 `by` 写的策略脚本（[[elaborator-and-tactics]]）是构造证明项的程序；内核只看最后得到的项，不看脚本。

## 直观理解

检查证明变成了检查类型，这是一件机械的事，不需要理解证明为什么成立。反过来，类型检查也只能告诉我们“这个项的类型是这个命题”；命题的意思是什么，要人去读（[[statement-faithfulness]]）。一个定理的假设就是它的参数：带假设 `h` 的定理是一个函数，给它一个 `h` 的证明，它返回结论的证明；它本身并不证明 `h`。

## 例子

**本站末端证明中的一个定理。** `lean/Solution/Endgame.lean` 中逐字是

```lean
theorem endgame_riemannHypothesis
    (h : ∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N) (s : ℂ),
      1 / 2 < s.re → (χ ≠ 1 ∨ s ≠ 1) → DirichletCharacter.LFunction χ s ≠ 0) :
    RiemannHypothesis :=
  rh_of_right fun s hs hs1 => by
    have := h 1 (1 : DirichletCharacter ℂ 1) s hs (Or.inr hs1)
    rwa [DirichletCharacter.LFunction_modOne_eq] at this
```

逐项读：

- `h` 是一个函数。依次喂给它 \(N=1\)、模 1 的平凡特征 `1`、复数 `s`、不等式 \(\tfrac12<\operatorname{Re}s\) 的证明 `hs`，以及析取 `χ ≠ 1 ∨ s ≠ 1` 的证明 `Or.inr hs1`（由 \(s\neq1\) 的证明 `hs1` 放进右边），得到 `LFunction 1 s ≠ 0` 的证明。
- `rwa […] at this` 用 Mathlib 的等式 `LFunction χ = riemannZeta`（模 1）改写，得到 \(\zeta(s)\neq0\)。
- `fun s hs hs1 => …` 于是是命题“对一切 \(s\)，若 \(\tfrac12<\operatorname{Re}s\) 且 \(s\neq1\)，则 \(\zeta(s)\neq0\)”的证明，正是本站的引理 `rh_of_right` 所要的假设；把它传给 `rh_of_right`，就得到类型为 `RiemannHypothesis` 的项。

**定义等同也是证明。** 同一文件中

```lean
theorem endgame_zeta_zeros_on_line
    (h : …) :
    ∀ s : ℂ, riemannZeta s = 0 → (¬∃ n : ℕ, s = -2 * ((n : ℂ) + 1)) → s ≠ 1 → s.re = 1 / 2 :=
  endgame_riemannHypothesis h
```

（`h` 的类型同上，此处略写。）证明就是上一个定理的项本身：内核把 `RiemannHypothesis` 展开成它的定义，看到两个类型相同，于是接受。

**几个小例子**（本站在固定工具链上检查过）：`example : ∃ n : ℕ, n * n = 9 := ⟨3, rfl⟩`，见证是 3，`rfl` 让内核算出 \(3\cdot3=9\)；`example (A : Prop) (a : A) : ¬¬A := fun h => h a`，\(\neg\neg A\) 是 `(A → False) → False`，证明就是“把 `a` 喂给 `h`”。

## 在本问题中的作用

- **“内核接受了定理 \(X\)”的含义。** 环境中存在一个类型为 \(X\) 的项，仅此而已。开发声称的 (S1) 就是环境中的常量 `riemannHypothesis : RiemannHypothesis`；这一点在内核下成立只有第三方报告（[[final-statement-rh]]）{{status:third-party}}。
- **本站认证的定理是函数。** 四个末端定理都以半平面非零 `h` 为参数，所以它们是从 `h` 的证明到最终陈述的证明的函数。comparator 确认了它们的类型与挑战文件一致、内核接受、只用三条标准公理（[[our-comparator-endgame]]）{{status:certified}}；它们不提供 `h` 的证明，`h` 就是深部陈述（[[deep-statement-every-character]]）{{status:third-party}}。
- **证明的质量无关紧要。** 由证明无关性，同一命题的任何两个证明在类型论里相等；一个冗长、重复、难以阅读的证明项与一个简短的证明项同样有效。这正是 1700 万行的开发也能被机器检查的原因，也是机器检查不能代替阅读的原因（[[what-a-build-establishes]]）。

## 常见误区

- **把带假设的定理读成无条件的。** 冒号前的参数都是假设；末端定理“若 `h` 则 RH”，不是 RH。
- **以为 `sorry` 也是证明。** `sorry` 是公理 `sorryAx` 的一个实例，可以填任何类型；它会出现在 `#print axioms` 的输出里（[[standard-axioms]]、[[print-axioms]]）。
- **以为名字承载内容。** `def HasseWeilBound : Prop := True` 可以被平凡地证明；类型检查对名字一无所知。

## 出处

- Howard 1980（W. A. Howard, The formulae-as-types notion of construction, in *To H. B. Curry*）：命题即类型的对应。
- Avigad–de Moura–Kong–Ullrich（*Theorem Proving in Lean 4*）：命题与证明、定理声明与策略。
- 本仓库：`lean/Solution/Endgame.lean`（`RHAudit.endgame_riemannHypothesis`、`RHAudit.endgame_zeta_zeros_on_line`、`RHAudit.rh_of_right`）、`lean/Challenge/Endgame.lean`、`lean/comparator/endgame.json`；本站的检查文件 `projects/11-22-riemann-claude-audit/playground/writing/b05-calc/Examples.lean`（2026-11-22）。
- Mathlib（本站固定版本 tag v4.33.1）：`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`（`DirichletCharacter.LFunction_modOne_eq`）。
- 讨论：zt-carneiro-irrelevance（证明无关性与写得差的证明）。
