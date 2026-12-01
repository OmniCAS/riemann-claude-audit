## 内容

在 Lean 的[[dependent-type-theory|依赖类型论]]中，命题是类型 `Prop` 的项，而命题 `P` 的一个**证明**就是类型为 `P` 的一个项。逻辑联结词都是类型构造：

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

`theorem 名字 : 陈述 := 证明` 向环境加入一个常量，类型是“陈述”，值是“证明”这个项。[[lean-kernel|内核]]要检查的只有一件事：这个项确实具有这个类型。用 `by` 写的策略脚本是构造证明项的程序；内核只看最后得到的项，不看脚本。

检查证明因此变成了检查类型，这是一件机械的事，不需要理解证明为什么成立。反过来，类型检查也只能告诉我们“这个项的类型是这个命题”；命题的意思是什么，要人去读（[[statement-faithfulness]]）。一个定理的假设就是它的参数：带假设 `h` 的定理是一个函数，给它一个 `h` 的证明，它返回结论的证明；它本身并不证明 `h`。`sorry` 也能填任何类型，但它是公理 `sorryAx` 的实例，会出现在 `#print axioms` 的输出里（[[print-axioms]]）。

## 例子

`New/Main.lean` 中的引理 `New.zeros_on_line` 带一个假设 `h`，类型是 (S2) 的命题 `DirichletLNonvanishingRightOfHalf`：

```lean
∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N) (s : ℂ),
  1 / 2 < s.re → (χ ≠ 1 ∨ s ≠ 1) → DirichletCharacter.LFunction χ s ≠ 0
```

所以 `h` 是一个函数。证明中有这样一行：

```lean
have h_le : s.re ≤ 1 / 2 := le_of_not_gt fun hlt ↦ h N χ s hlt (.inr hs1) h_zero
```

逐项读：依次喂给 `h` 模数 `N`、特征 `χ`、复数 `s`、不等式 \(\tfrac12<\operatorname{Re}s\) 的证明 `hlt`，以及析取 `χ ≠ 1 ∨ s ≠ 1` 的证明 `.inr hs1`（由 \(s\neq1\) 的证明 `hs1` 放进右边），得到 `LFunction χ s ≠ 0` 的证明，即一个从 `LFunction χ s = 0` 到 `False` 的函数；再喂给它 \(L(s,\chi)=0\) 的证明 `h_zero`，得到 `False`。于是 `fun hlt ↦ …` 是 \(\neg(\tfrac12<\operatorname{Re}s)\) 的证明，`le_of_not_gt` 把它变成 \(\operatorname{Re}s\le\tfrac12\)。这正是“若 \(\operatorname{Re}s>\tfrac12\)，(S2) 就与 \(L(s,\chi)=0\) 矛盾”这句话。

引理作为整体的类型是 `DirichletLNonvanishingRightOfHalf → DirichletLZerosOnLine`：它是从 (S2) 的证明到 (S3) 的证明的函数。`Main.lean` 把 (S2) 的证明 `New.grh` 喂给它，得到第四个最终定理 `New.zeros_on_line New.grh`。

定义等同也是证明。第二个最终定理是 `theorem riemannZeta_eq_zero_re : RiemannZetaZerosOnLine := riemannHypothesis`：证明就是第一个定理的项本身，内核把两个常量展开，看到它们是同一个类型，于是接受（[[final-statement-rh]]）。

## 在本问题中的作用

“内核接受了定理 \(X\)”的确切含义是：环境中存在一个类型为 \(X\) 的项，仅此而已。`New/Main.lean` 的两个引理与 `Lib/Analytic/ZeroSymmetry.lean` 中零点对称的引理都是以假设为参数的函数，它们说的是“若 (S2) 则 …”，不提供 (S2) 的证明；(S2) 的证明是 `New/Reduction/OneSidedBound.lean` 的 `New.grh`。由证明无关性，同一命题的任何两个证明在类型论里相等；一个冗长、重复、难以阅读的证明项与一个简短的证明项同样有效，这也是机器检查不能代替阅读的原因（[[what-a-build-establishes]]）。

## 出处

- Howard 1980（W. A. Howard, The formulae-as-types notion of construction, in *To H. B. Curry*）：命题即类型的对应。
- Avigad–de Moura–Kong–Ullrich（*Theorem Proving in Lean 4*）：命题与证明、定理声明与策略。
- Lean，在提交 `72fead10` 处：`New/Main.lean`（`New.zeros_on_line`，上面引的一行）、`Main.lean`（`riemannZeta_eq_zero_re`）、`Statements.lean`。
- Mathlib，所钉的提交 `56a005855ea17e0b0958f73ec801ae140b0a1679`：`le_of_not_gt`。
- 讨论：zt-carneiro-irrelevance（证明无关性与写得差的证明）。
