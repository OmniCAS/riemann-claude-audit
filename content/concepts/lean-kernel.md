## 内容

**它是什么。** 内核是 Lean 中唯一决定“一个声明能否进入环境”的组件。它的输入是阐释器产出的一个声明：名字、宇宙参数、类型，以及（对定义与定理）值；输出是接受或拒绝。接受的声明被加入环境，此后不可更改。它是一个相对很小的程序，规则固定，因此可以被审查，也可以被独立地重新实现。

**它检查什么。**

1. **良类型。** 对定义与定理，推断值的类型，并检查它与声称的类型在定义上相等；类型本身必须是某个宇宙中的类型。这是[[propositions-as-types|命题即类型]]意义下的“检查证明”。
2. **定义等同的规则。** 判断两个项是否相等时，内核只用固定的几条规则：\(\beta\) 规约（函数作用于参数）、\(\delta\) 规约（展开定义）、\(\zeta\) 规约（展开局部 `let`）、\(\eta\) 规则、递归子作用于构造子时的计算（\(\iota\) 规约）、证明无关性（同一命题的两个证明相等）、结构体的 \(\eta\)、商类型的计算规则，以及用大整数运算加速的自然数字面量。
3. **归纳类型的声明。** 检查构造子满足严格正性、宇宙层级合规，并由内核自己生成递归子；阐释器不能自己“发明”一个归纳原理。
4. **名字与引用。** 不能重复声明同一个名字；值与类型中引用的每个常量都必须已经在环境里。
5. **公理。** `axiom` 声明没有值，内核照样接受，但它作为公理留在环境中，`#print axioms` 能沿依赖关系找到它（[[standard-axioms]]、[[print-axioms]]）。`sorry` 也是这样一条公理。
6. **不安全的声明被隔离。** 标为 `unsafe` 的声明不能被安全的定义与定理引用；`partial def` 在内核看来是一个不能展开的常量，因此无法在证明中借它的递归方程推出矛盾；`@[implemented_by]` 与 `@[extern]` 只替换编译后运行的代码，内核看到的仍是原来的定义。

**它不检查什么。**

1. **陈述的含义。** 内核不读名字与文档注释。`RiemannHypothesis` 这个常量是不是黎曼猜想，要人去读它的定义（[[statement-faithfulness]]、[[mathlib-riemann-hypothesis]]）。
2. **中间声明是否名副其实。** 一个叫 `HasseWeilBound` 的定义可以就是 `True`；内核只保证每个声明的项具有它的类型（[[what-a-build-establishes]]）。
3. **它自己的正确性。** 内核是 C++ 程序，可能有漏洞；2026 年夏曾发现能证明 `False` 的漏洞，修复已在 v4.33.1 中（[[kernel-soundness-bugs]]）。降低这一风险的办法是用独立实现的检查器重放同一份环境（[[independent-checkers]]）。
4. **阐释层面的一切。** 阐释器、策略、元程序与只影响阐释的选项（`allowUnsafeReducibility`、`hygiene false` 等）都不在内核里；它们只能产出项，项仍要过内核（[[elaborator-and-tactics]]、[[elaboration-options]]）。
5. **导入的 `.olean` 是否被重新检查。** 加载一个模块时，Lean 读入的是编译好的 `.olean`，并不重新运行内核；要确认整个依赖链，需要逐模块重放或从导出文件重新检查（[[olean-environment-imports]]、[[lean4export]]）。

**一个关键的不变性。** 常量一旦被加入环境，它的定义就不能被后来的任何声明或导出文件改写。所以只要一个陈述只用 Mathlib 的常量，后来者无法偷换 `riemannZeta` 的含义；剩下的风险是在别的命名空间里定义一个同名常量，这要用名字解析检查排除（[[statement-resolution-check]]）。

## 直观理解

内核像一位只认规则的裁判：它逐步核对一个形式推导的每一步是否符合一套固定的推理规则，不问这一步为什么要走、证明是否优美、名字是否贴切。它做的事情少，所以可以很小；它很小，所以可以被反复审查与重新实现。全部的“理解”都留在内核之外：读陈述是人的事，判断中间陈述是不是经典定理也是人的事。

把信任拆开来看，一份 Lean 证明可信需要三件事：陈述与它用到的定义说的是想说的东西；内核可靠；只用标准公理。内核只承担第二件，第三件由 `#print axioms` 机械地检查，第一件只能靠人（[Lean 陈述的读法](#/lean-reading)）。这种分工的好处是：证明可以由任何不可信的程序生成，无论是人写的策略、自动化工具还是语言模型，只要最后的项过了内核，就不必信任生成它的程序。

## 例子

**展开定义。** 本站的解答中，`endgame_zeta_zeros_on_line` 的证明就是 `endgame_riemannHypothesis h`。后者的类型是 `RiemannHypothesis`，前者声称的类型是

```lean
∀ s : ℂ, riemannZeta s = 0 → (¬∃ n : ℕ, s = -2 * ((n : ℂ) + 1)) → s ≠ 1 → s.re = 1 / 2
```

内核用 \(\delta\) 规约展开 `RiemannHypothesis`，看到两边是同一个类型：Mathlib 定义中的匿名约束 `(_ : P)` 与箭头 `P →` 是同一种依赖函数类型，`-2 * (n + 1)` 在阐释时已经插入了到 \(\mathbb C\) 的转换。comparator 运行中内核接受了这个证明 {{status:certified}}。本站另在固定工具链上检查过 `example : RiemannHypothesis = (∀ s : ℂ, …) := rfl` 也被接受。

**计算。** `example : (2 : ℕ) + 2 = 4 := rfl` 被接受，因为内核能把 \(2+2\) 算成 \(4\)；把 4 换成 5 就被拒绝。`example (p : Prop) (h₁ h₂ : p) : h₁ = h₂ := rfl` 被接受，因为证明无关性是内核的一条规则。

**接受但容易读错。** `example : ∀ x : ℝ, x / 0 = 0 := fun x => div_zero x` 被接受：在 Mathlib 中除以零的结果约定为 0（[[mathlib-junk-values]]）。内核检查的是 Mathlib 意义下的命题；读者若按教科书的意思读 `x / 0`，就会误解它说了什么。

## 在本问题中的作用

- **本站的认证。** comparator（[[comparator-tool]]）在只导入 Mathlib 的挑战环境中写出四个末端陈述，确认解答的陈述与之逐字相同，再让内核检查解答的证明，并核对公理只有三条标准公理。本站运行的结果是接受（[[our-comparator-endgame]]、[我们的核验](#/our-check)）{{status:certified}}。这只认证了从深部陈述到最终陈述的归约。
- **整个开发的内核检查。** 第三方报告：`leanchecker` 对全部 175,187 个模块逐模块重放通过，nanoda 与 con-leche 等独立检查器接受完整导出（[[third-party-build]]、[[independent-checker-results]]）{{status:third-party}}。Lean 官方内核对完整导出的检查，在本站引用的记录中仍在运行（[[official-kernel-pending]]）{{status:unverified}}。
- **为整个开发准备的配置。** 本站写好了对归档 `Main` 运行 comparator 的配置，另开 nanoda 作为第二个内核；它需要约 100 GB 内存，本站没有运行 {{status:unverified}}。

## 常见误区

- **“内核接受”就是“陈述正确”。** 内核只保证项具有所写的类型；陈述是否就是想要的数学，内核不管。
- **“多个检查器都接受”消除了一切风险。** 独立检查器降低的是内核实现出错的风险；陈述的忠实性与公理的选择不受影响。
- **逐模块重放与完整导出的检查是一回事。** 前者在给定导入的前提下逐个重放每个模块的 `.olean`；后者从导出文件出发，把全部声明从头检查一遍。两者是不同的证据，记录里分开列出（[第三方核验](#/third-party)）。
- **内核会发现 `sorry`。** 内核接受 `sorry`，因为它是一条公理；必须看 `#print axioms`。

## 出处

- de Moura–Ullrich 2021（The Lean 4 Theorem Prover and Programming Language, CADE-28）；Carneiro 2019（*The Type Theory of Lean*）：内核的规则与类型论。
- Lean 语言参考手册（*The Lean Language Reference*）：声明、定义等同与公理。
- 讨论与博客：zt-carneiro-impossible（导出文件不能改写已建立常量的定义）；zt-carneiro-irrelevance（证明无关性）；blog-hales-lean-reliability（内核检查与陈述的人工审核）；blog-demoura-postmortem（2026 年夏的内核漏洞）；blog-demoura-verified-kernels（多个独立内核）。
- MIT 的核验记录（verify-mit-sutherland），本站引用 2026-11-22 04:35 UTC 的状态；社区仓库的核验笔记（repo-community-notes）。
- 本仓库：`lean/Challenge/Endgame.lean`、`lean/Solution/Endgame.lean`、`lean/comparator/endgame.json`、`lean/comparator/full-development.json`；本站的检查文件 `projects/11-22-riemann-claude-audit/playground/writing/b05-calc/Examples.lean`（2026-11-22）。
