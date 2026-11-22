## 内容

Lean 的[[dependent-type-theory|类型论]]本身是构造性的。普通的数学还需要三条公理，它们在 Lean 核心库中逐字声明为（工具链 v4.33.1，`Init/Core.lean` 与 `Init/Prelude.lean`；第三条写在命名空间 `Quot` 中，全名 `Quot.sound`）：

```lean
axiom propext {a b : Prop} : (a ↔ b) → a = b
axiom Classical.choice {α : Sort u} : Nonempty α → α
axiom sound : ∀ {α : Sort u} {r : α → α → Prop} {a b : α}, r a b → Quot.mk r a = Quot.mk r b
```

1. **命题外延 `propext`。** 两个互相蕴含的命题相等，因此在任何上下文中可以互相替换。
2. **选择 `Classical.choice`。** 由“类型 `α` 非空”的证明得到 `α` 的一个元素。这是全局选择，比 ZFC 的选择公理稍强（它对一切类型同时给出选择）；由它可以推出排中律 `Classical.em`，所以几乎所有经典数学都依赖它。用它构造的数据没有算法，相应的定义必须标 `noncomputable`。
3. **商的可靠性 `Quot.sound`。** 若 \(a\) 与 \(b\) 有关系 \(r\)，则它们在商 `Quot r` 中的类相等。有了它，商类型的行为与集合论中的商集一致，函数外延 `funext` 也成为一条定理（核心库中正是用 `Quot.sound` 证明的）。

只依赖这三条的定理被视为“没有额外假设”：这三条公理在集合论中有标准的模型，是 Mathlib 的通用约定；任何别的公理，例如用户声明的 `axiom`、`sorry` 背后的 `sorryAx`、`native_decide` 生成的公理，都会出现在 `#print axioms` 的输出中，应视为额外假设（[[print-axioms]]）。

## 直观理解

这三条说的是“普通数学的逻辑”，没有一条与数论有关：外延性（相等由内容决定）、选择（存在就能取到）、商（等价类可以当对象用）。所以“只用标准公理”并不是一个强假设，而是排除了一切把待证内容偷偷写成公理的做法。若有人在开发中写下 `axiom zeta_zeros : …`，它就会出现在最终定理的公理列表里。

## 例子

本站在固定的工具链上运行 `#print axioms`，得到：

| 声明 | 依赖的公理 |
|---|---|
| `two_add_two : (2 : ℕ) + 2 = 4`（本站写的） | 无 |
| `div_zero`（Mathlib） | 无 |
| `funext`（核心库） | `[Quot.sound]` |
| `Classical.em`（核心库） | `[propext, Classical.choice, Quot.sound]` |
| `riemannZeta_one`（Mathlib） | `[propext, Classical.choice, Quot.sound]` |
| 用 `sorry` 证明的 `1 = 2` | `[sorryAx]` |
| 声明 `axiom myAx : 1 = 2` 后推出的 `False` | `[myAx, propext, Quot.sound]` |
| 用 `native_decide` 证明的 `2 + 2 = 4` | `[t1._native.native_decide.ax_1_1]` |

最后三行说明额外的假设无论来自哪里都会被列出。排中律依赖全部三条：核心库由选择、命题外延与函数外延推出它（Diaconescu 定理），函数外延又来自 `Quot.sound`。

## 在本问题中的作用

- **comparator 的允许列表。** 本站的配置 `lean/comparator/endgame.json` 中 `permitted_axioms` 恰好是这三条；四个末端定理的 `#print axioms` 都是 `[propext, Classical.choice, Quot.sound]`，comparator 也核对了这一点（[[our-comparator-endgame]]）{{status:certified}}。
- **归档的五个最终定理。** 第三方报告它们的 `#print axioms` 同样只有这三条（[[print-axioms-result]]）{{status:third-party}}；静态扫描报告全库没有 `sorry` 与 `axiom` 声明（[[import-closure]]）{{status:third-party}}。
- **公理之外的问题。** 只用标准公理不说明陈述忠实（[[statement-faithfulness]]），也不回答所需的宇宙强度：Lean 的宇宙层级本身强于 ZFC，这一证明是否真的用到它，尚无定论（[[universes-zfc-strength]]）{{status:unverified}}。

## 常见误区

- **`#print axioms` 检查的是整个库。** 它只沿着给定定理的依赖关系查找；库中别处一条没被用到的 `axiom` 不会出现，也不影响这个定理。
- **列出 `Classical.choice` 就说明证明“本质上用了选择公理”。** 不是。几乎任何用到排中律或经典推理的证明都会带上它，Mathlib 中的大多数定理都是如此。
- **宇宙是公理。** 宇宙层级是类型论的一部分，不出现在公理列表里；强度问题要另外讨论。
- **`Decidable` 实例与 `native_decide` 等价。** 用 `decide` 让内核计算不引入公理；`native_decide` 依赖编译器，会引入额外的公理。

## 出处

- Lean 核心库（工具链 v4.33.1）：`src/lean/Init/Core.lean`（`propext`、`Quot.sound`、`funext` 的证明）、`src/lean/Init/Prelude.lean`（`Classical.choice`、`sorryAx`）、`src/lean/Init/Classical.lean`（`Classical.em`）。
- Lean 语言参考手册（*The Lean Language Reference*）：公理与 `#print axioms`。
- Carneiro 2019（*The Type Theory of Lean*）：三条公理下的元理论与模型。
- 本仓库：`lean/comparator/endgame.json`、`lean/comparator/endgame-axioms.txt`；本站的检查文件 `projects/11-22-riemann-claude-audit/playground/writing/b05-calc/Examples.lean`、`Core.lean`（2026-11-22）。
- MIT 的核验记录（verify-mit-sutherland）：五个定理的 `#print axioms`；社区仓库 repo-community-issue2：没有 `sorry` 与 `axiom`。
- 讨论：zm-carneiro-universes（宇宙与所需公理强度）。
