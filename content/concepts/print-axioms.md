## 内容

命令 `#print axioms c` 从常量 \(c\) 出发，沿它的类型与值中出现的常量递归下去，列出途经的每一条公理。一个证明若只用 Lean 的三条标准公理 `propext`、`Classical.choice`、`Quot.sound`（[[standard-axioms]]），输出就只有这三条或其中一部分；若用了别的东西，它会出现在输出里。这是判断一个证明是否完整、有没有额外假设的标准检查。

它能看见的东西有：`sorry` 与 `admit`，它们被阐释为公理 `sorryAx`；用户声明的 `axiom`；`native_decide`，它经由公理 `Lean.ofReduceBool` 把一次编译执行的结果当作证明。它看不见的也要清楚：

1. 陈述的含义：一个错误的陈述照样可以只依赖三条标准公理；输出不说明陈述就是想要的数学（[[statement-faithfulness]]）。
2. 没有经过内核的声明：`#print axioms` 读的是构建好的环境。若某个声明是在关闭内核检查的情况下加入的（例如用 `debug.skipKernelTC` 选项，或经由能直接改写环境的元程序），环境里照样记着它的类型与值，输出不会有任何提示。这类构造要靠静态扫描发现，或者由独立检查器对导出从头检查来排除（[[metaprogramming-lean]]、[[independent-checkers]]）。
3. 只替换编译代码的属性：`@[implemented_by]`、`@[extern]`、`@[csimp]` 改变的是编译后运行的代码，内核看到的仍是原来的定义；它们只在借编译执行来证明时才有影响，而那条路要经过 `Lean.ofReduceBool`，会出现在输出里。
4. 不透明与不安全的声明：标为 `unsafe` 的声明不能被安全的定义与定理引用，所以不会进入证明。`partial def` 与 `opaque` 在内核看来是不能展开的常量；它们可以出现在定理的陈述与证明中，但它们不是公理，所以不出现在输出里。内核不能展开它们，证明也就不能借它们的递归方程或编译后的实现推出任何东西。

所以审查分三步：对最终定理运行 `#print axioms`，看公理；对全部源码做静态扫描，排除第 2 条中的那类构造；再用独立检查器重放，排除扫描漏掉的情形。这份归档的扫描结果见[风险构造扫描](#/risk-scan)：`sorry`、`axiom`、`native_decide`、`debug.` 选项等都是 \(0\) 处。

## 例子

在只导入 Mathlib 的文件中：

```lean
theorem t₁ : 2 + 2 = 4 := rfl
theorem t₂ (p : Prop) : p ∨ ¬p := Classical.em p
theorem t₃ : False := sorry
#print axioms t₁   -- 不依赖任何公理
#print axioms t₂   -- propext, Classical.choice, Quot.sound
#print axioms t₃   -- sorryAx
```

排中律由选择公理推出（Diaconescu 的论证），中间用到命题外延与由商类型得到的函数外延，所以三条都出现。

对这份归档，第三方报告五个最终定理的输出都是 `[propext, Classical.choice, Quot.sound]`，整个环境中的 15 条公理都来自 Lean 的核心库 {{status:third-party}}；环境里有一条公理，不等于有定理用到它；例如核心库中定义的 `sorryAx` 在每个环境里都有。本书用 comparator 核验的四个末端定理，公理同样只有这三条 {{status:certified}}。

## 在本问题中的作用

方法论四问的第三问是代码是否证明了所陈述的定理，其中“有没有额外的假设”这一部分由它回答：最终定理没有前提，所用的公理只有标准的三条。它与陈述比对、内核检查一起，构成对最终定理的机器层面的核验（[[independent-checker-results]]、[[endgame-reduction]]）。它不回答深部陈述的数学是否被读懂；那是路线各页的事。

## 出处

- Lean 语言参考手册（*The Lean Language Reference*）：公理、`#print axioms`、`sorry`、`native_decide` 与 `Lean.ofReduceBool`、`implemented_by`、`unsafe` 与 `partial`、`opaque`。
- 第三方的输出：verify-mit-sutherland（五个定理的 `#print axioms`；环境中的 15 条公理都在核心库中），2026-11-22 04:35 UTC 的状态。
- 本书的末端核验：本仓库 `lean/comparator/endgame-axioms.txt`。
- 风险构造的扫描：本书 2026-11-22 的正则扫描；repo-community-notes 的“Static scan”一节；repo-community-issue2。
- 排中律的推导：Diaconescu 1975。
