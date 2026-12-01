## 内容

Lean 的[[dependent-type-theory|类型论]]本身是构造性的。普通的数学还需要三条公理，它们在 Lean 4.35.0 的核心库中逐字声明为（前两条在 `Init/Prelude.lean`，第三条在 `Init/Core.lean`）：

```lean
axiom Quot.sound : ∀ {α : Sort u} {r : α → α → Prop} {a b : α}, r a b → Eq (Quot.mk r a) (Quot.mk r b)
axiom Classical.choice {α : Sort u} : Nonempty α → α
axiom propext {a b : Prop} : (a ↔ b) → a = b
```

1. **命题外延 `propext`。** 两个互相蕴含的命题相等，因此在任何上下文中可以互相替换。
2. **选择 `Classical.choice`。** 由“类型 `α` 非空”的证明得到 `α` 的一个元素。这是全局选择，对一切类型同时给出选择；由它可以推出排中律 `Classical.em`，所以几乎所有经典数学都依赖它。用它构造的数据没有算法，相应的定义必须标 `noncomputable`。
3. **商的可靠性 `Quot.sound`。** 若 \(a\) 与 \(b\) 有关系 \(r\)，则它们在商 `Quot r` 中的类相等。有了它，商类型的行为与集合论中的商集一致，函数外延 `funext` 也成为一条定理：核心库正是用 `Quot.sound` 证明它的。

只依赖这三条的定理被视为“没有额外假设”：这三条公理在集合论中有标准的模型，是 Mathlib 的通用约定。任何别的公理，例如作者自己声明的 `axiom`、`sorry` 背后的 `sorryAx`、`native_decide` 引入的公理，都会出现在 `#print axioms` 的输出中，应视为额外假设（[[print-axioms]]）。这三条说的是普通数学的逻辑，没有一条与数论有关：外延性、选择、商。所以“只用标准公理”不是一个强假设，而是排除了一切把待证内容写成公理的做法：若形式化中有 `axiom zeta_zeros : …`，它就会出现在最终定理的公理列表里。

列出 `Classical.choice` 不说明证明“本质上用了选择公理”：几乎任何用到排中律或经典推理的证明都会带上它。宇宙层级是类型论的一部分，不出现在公理列表里；所需的强度要另外讨论。

## 例子

从核心库的源码可以读出几个常见定理依赖哪些公理。

| 声明 | 依赖的公理 | 原因 |
|---|---|---|
| `(2 : ℕ) + 2 = 4`，证明为 `rfl` | 无 | 内核直接计算 |
| `funext`（核心库） | `Quot.sound` | 它的证明把函数放进以逐点相等为关系的商里 |
| `Classical.em`（核心库） | 三条全部 | Diaconescu 的论证：用选择取出两个命题，再用 `funext` 与 `propext` |
| 用 `sorry` 证明的任何命题 | `sorryAx` | `sorry` 被阐释为这条公理的实例 |
| 用 `native_decide` 证明的命题 | 一条辅助公理 | 编译执行的结果作为公理被接受 |

后两行说明额外的假设无论来自哪里都会被列出。`#print axioms` 只沿着给定定理的依赖关系查找；库中别处一条没被用到的 `axiom` 不会出现，也不影响这个定理。

## 在本问题中的作用

`grh/comparator.json` 的允许公理列表 `permitted_axioms` 恰好是这三条；`grh/scripts/PrintAxioms.lean` 对五个最终定理逐个运行 `#print axioms`。仓库说明称五个定理只依赖这三条公理，他人的记录见[[community-checks]]。只用标准公理不说明陈述忠实（[[statement-faithfulness]]），也不回答所需的宇宙强度：Lean 的宇宙层级强于 ZFC，一个证明是否真的用到它，讨论中尚无定论。

## 出处

- Lean 4.35.0 的核心库：`src/lean/Init/Prelude.lean`（`Quot.sound`、`Classical.choice`、`sorryAx`、`funext` 的证明）、`src/lean/Init/Core.lean`（`propext`）、`src/lean/Init/Classical.lean`（`Classical.em`）、`src/lean/Init/Tactics.lean`（`native_decide` 的文档注释）。
- Lean 语言参考手册（*The Lean Language Reference*）：公理与 `#print axioms`。
- Carneiro 2019（*The Type Theory of Lean*）：三条公理下的元理论与模型。Diaconescu 1975：由选择推出排中律。
- Lean，在提交 `72fead10` 处：`grh/comparator.json`、`grh/scripts/PrintAxioms.lean`；repo-grh-lean 的 `grh/README.md`（“Checks”一节）。
- 讨论：zm-carneiro-universes、zm-chow-zfc（宇宙与所需公理强度）。
