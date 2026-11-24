## 内容

Lean 的逻辑是一种**依赖类型论**，属于归纳构造演算（calculus of inductive constructions）一族。和集合论相比，它的基本对象不是集合与属于关系，而是**项**与**类型**：每个项恰好有一个类型，写作 `t : T`；类型本身也是项。构成这套语言的只有下面几样东西。

1. **宇宙。** `Prop`（命题的类型）、`Type`、`Type 1`、……，统一写成 `Sort u`：`Prop = Sort 0`，`Type u = Sort (u+1)`，并且 `Prop : Type`、`Type : Type 1`。宇宙的层级防止“所有类型的类型”这类悖论。
2. **依赖函数类型。** `(x : A) → B x`：输入 `x : A`，输出的类型 `B x` 可以依赖于 `x`。当 `B` 不依赖 `x` 时就是普通的函数类型 `A → B`；当 `B x` 是命题时，它就是全称量词 `∀ x : A, B x`。
3. **归纳类型。** 由构造子生成的类型，例如自然数 `inductive Nat | zero | succ (n : Nat)`。声明一个归纳类型，系统自动得到它的递归子（原始递归与归纳原理）；`Or`、`Exists`、`Eq`、`False` 都是归纳类型，结构体（如 `And`、`MulChar`）是只有一个构造子的归纳类型。
4. **`Prop` 的两条特殊规则。** 它是非直谓的（可以对任意宇宙中的类型量化而仍然得到一个命题）；并且是**证明无关**的：同一个命题的任意两个证明在定义上相等。
5. **定义等同。** 两个项若能通过展开定义、代入函数参数（\(\beta\) 规约）、对构造子计算递归子等规则化成同一个项，就被视为相同，类型检查时自动使用。
6. **商类型。** 内置的 `Quot r`，带构造子 `Quot.mk` 与提升 `Quot.lift`；“相关元素的类相等”由公理 `Quot.sound` 给出（[[standard-axioms]]）。

## 直观理解

依赖类型让“模 \(N\) 的特征”这种随参数变化的对象直接成为语言中的东西：类型可以依赖于数。集合论里我们说“\(\chi\) 属于模 \(N\) 的特征的集合”，类型论里写 `χ : DirichletCharacter ℂ N`，而 `DirichletCharacter ℂ N` 是一个依赖于自然数 `N` 的类型。命题也是类型（[[propositions-as-types]]），所以同一套规则既描述数学对象，也描述关于它们的证明。

## 例子

**一个依赖于数的类型。** Mathlib 中整数模 \(n\) 的定义逐字是

```lean
def ZMod : ℕ → Type
  | 0 => ℤ
  | n + 1 => Fin (n + 1)
```

它是从 \(\mathbb N\) 到宇宙 `Type` 的函数，按 \(n\) 分情况定义：`ZMod 0` 是 \(\mathbb Z\) 本身，`ZMod (n+1)` 是 \(\{0,\dots,n\}\)。Dirichlet 特征是 `abbrev DirichletCharacter (R : Type*) [CommMonoidWithZero R] (n : ℕ) := MulChar (ZMod n) R`。最终陈述中的

```lean
∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N) (s : ℂ), …
```

是一个依赖函数类型：第二个变量的类型依赖于第一个变量。方括号 `[NeZero N]` 是一个实例参数，内容是 \(N\neq0\)；它是必需的，因为 `ZMod N` 只有在 `NeZero N` 时才有 `Fintype` 实例，而 Mathlib 的 \(L\) 函数要对 `ZMod N` 的全部元素求和（[[mathlib-dirichlet-l-function]]）。

**本书在固定的工具链上检查过的几行。**

```lean
def top : (n : ℕ) → Fin (n + 1) := fun n => Fin.last n
example (p : Prop) (h₁ h₂ : p) : h₁ = h₂ := rfl
#check (Prop : Type)
#check (Type : Type 1)
```

第一行的返回类型 `Fin (n + 1)` 依赖于输入 `n`；第二行说同一命题的两个证明相等，证明只是 `rfl`（自反性），因为内核把证明无关性当作定义等同；后两行确认宇宙的层级。

## 在本问题中的作用

- **最终陈述就是这种类型。** 五个最终陈述都是类型论中的命题，即类型 `Prop` 的项；例如 Mathlib 的 `RiemannHypothesis : Prop`（[[mathlib-riemann-hypothesis]]）。“开发证明了 (S1)”的确切含义是：环境中有一个项，其类型就是这个命题（[[propositions-as-types]]）。
- **内核检查的就是这套规则。** [[lean-kernel|内核]]逐条检查每个声明的项在上述规则下具有所声称的类型。规则之外的假设只有[[standard-axioms|三条标准公理]]，任何额外公理都会被 `#print axioms` 列出。
- **强度的问题。** 带宇宙层级的这种类型论大致相当于 ZFC 加上一列不可达基数；这份开发是否真的需要宇宙、能否在 ZFC 中进行，讨论中尚无定论（[[universes-zfc-strength]]）{{status:unverified}}。

## 常见误区

- **类型不是集合。** 没有任意对象之间的“属于”；\(\mathbb N\) 不是 \(\mathbb Z\) 的子集，而是通过强制转换嵌入。最终陈述里的 `-2 * ((n : ℂ) + 1)` 把自然数 `n` 显式转换成复数，就是这个原因。
- **命题不是布尔值。** `Prop` 中的命题不必可判定；`Bool` 才是真假两个值的类型。经典逻辑来自公理 `Classical.choice`，不是类型论本身。
- **证明无关，数据不无关。** 两个证明总是相等，但两个自然数不是；从“存在”的证明中取出一个具体的元素需要选择公理，相应的定义要标为 `noncomputable`。

## 出处

- Coquand–Huet 1988（T. Coquand, G. Huet, The Calculus of Constructions, Information and Computation 76）：构造演算。
- Carneiro 2019（M. Carneiro, *The Type Theory of Lean*, CMU 硕士论文）：Lean 类型论的精确表述、元理论与强度。
- Avigad–de Moura–Kong–Ullrich（*Theorem Proving in Lean 4*，Lean 官方教程）：依赖类型、归纳类型与宇宙。
- Lean 语言参考手册（*The Lean Language Reference*）：宇宙、归纳类型、证明无关性与商类型。
- Mathlib（本书固定版本 tag v4.33.1）：`Mathlib/Data/ZMod/Defs.lean`（`ZMod`、`ZMod.fintype`）；`Mathlib/NumberTheory/DirichletCharacter/Basic.lean`（`DirichletCharacter`）。
- Lean 核心库（工具链 v4.33.1）：`src/lean/Init/Prelude.lean`（`Nat`、`Or`、`And`、`Eq`）。
- 本仓库：`lean/Challenge/Endgame.lean`；本书的检查文件 `projects/11-22-riemann-claude-audit/playground/writing/b05-calc/Examples.lean`（2026-11-22）。
- 讨论：zm-carneiro-universes（宇宙与所需公理强度）。
