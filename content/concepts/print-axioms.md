## 内容

命令 `#print axioms c` 从常量 \(c\) 出发，沿它的类型与值中出现的常量递归下去，列出途经的每一条公理。一个证明若只用 Lean 的三条标准公理 `propext`、`Classical.choice`、`Quot.sound`（[[standard-axioms]]），输出就只有这三条或其中一部分；若用了别的东西，它会出现在输出里。这是判断一个证明是否完整、有没有额外假设的标准检查。

它能看见的有：`sorry` 与 `admit`，它们被阐释为公理 `sorryAx`；作者自己声明的 `axiom`；`native_decide`，它把一次编译执行的结果作为一条辅助公理接受。它看不见的也要清楚。

1. 陈述的含义：一个错误的陈述照样可以只依赖三条标准公理；输出不说明陈述就是想要的数学（[[statement-faithfulness]]）。
2. 没有经过内核的声明：`#print axioms` 读的是构建好的环境。若某个声明是在关闭内核检查的情况下加入的（例如用 `debug.skipKernelTC` 选项，或经由能直接改写环境的元程序），环境里照样记着它的类型与值，输出不会有任何提示。这类构造要靠阅读源码发现，或者由内核重放与独立检查器从头检查来排除（[[what-a-build-establishes]]）。
3. 只替换编译代码的属性：`@[implemented_by]`、`@[extern]`、`@[csimp]` 改变的是编译后运行的代码，内核看到的仍是原来的定义；它们只在借编译执行来证明时才有影响，而那条路会引入一条辅助公理，出现在输出里。
4. 不透明与不安全的声明：标为 `unsafe` 的声明不能被安全的定义与定理引用，不会进入证明。`partial def` 与 `opaque` 在内核看来是不能展开的常量；它们可以出现在定理中，但不是公理，所以不出现在输出里，证明也就不能借它们的递归方程或编译后的实现推出任何东西。

所以对一个最终定理，`#print axioms` 只回答“有没有额外假设”；它与陈述比对、内核重放一起，才构成机器层面的检查。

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

排中律由选择公理推出（Diaconescu 的论证），中间用到命题外延与由商类型得到的函数外延，所以三条都出现。环境里有一条公理，不等于有定理用到它：核心库中声明的 `sorryAx` 在每个环境里都有，只有用了 `sorry` 的定理才依赖它。

所讲的形式化自带一个很短的文件 `scripts/PrintAxioms.lean`：一行 `import Main`，再对五个最终定理各运行一次 `#print axioms`。仓库说明写道，第一个结果是 `'riemannHypothesis' depends on axioms: [propext, Classical.choice, Quot.sound]`。

## 在本问题中的作用

方法论四问的第二问中“有没有额外的假设”这一部分由它回答（[[buzzard-four-questions]]）：最终定理没有前提，所用的公理只有标准的三条。`grh/comparator.json` 把同样三条列为允许的公理，陈述比对工具也核对这一点。他人对五个定理运行它的记录见[[community-checks]]。

## 出处

- Lean 语言参考手册（*The Lean Language Reference*）：公理、`#print axioms`、`sorry`、`implemented_by`、`unsafe` 与 `partial`、`opaque`。Lean 4.35.0 的核心库：`Init/Prelude.lean`（`sorryAx`）、`Init/Tactics.lean`（`native_decide` 的文档注释）。
- Lean，在提交 `72fead10` 处：`grh/scripts/PrintAxioms.lean`、`grh/comparator.json`；repo-grh-lean 的 `grh/README.md`（“Build”一节：第一个输出）。
- 排中律的推导：Diaconescu 1975。
