## 内容

内核是 Lean 中唯一决定“一个声明能否进入环境”的组件。它的输入是阐释器产出的一个声明：名字、宇宙参数、类型，以及（对定义与定理）值；输出是接受或拒绝。接受的声明被加入环境，此后不可更改。它是一个相对很小的程序，规则固定，因此可以被审查，也可以被独立地重新实现。

### 它检查什么

1. **良类型。** 对定义与定理，推断值的类型，并检查它与声称的类型在定义上相等；类型本身必须是某个宇宙中的类型。这是[[propositions-as-types|命题即类型]]意义下的“检查证明”。
2. **定义等同的规则。** 判断两个项是否相等时，内核只用固定的几条规则：\(\beta\) 规约（函数作用于参数）、\(\delta\) 规约（展开定义）、\(\zeta\) 规约（展开局部 `let`）、\(\eta\) 规则、递归子作用于构造子时的计算（\(\iota\) 规约）、证明无关性、结构体的 \(\eta\)、商类型的计算规则，以及用大整数运算加速的自然数字面量。
3. **归纳类型的声明。** 检查构造子满足严格正性、宇宙层级合规，并由内核自己生成递归子；阐释器不能自己“发明”一个归纳原理。
4. **名字与引用。** 不能重复声明同一个名字；值与类型中引用的每个常量都必须已经在环境里。
5. **公理。** `axiom` 声明没有值，内核照样接受，但它作为公理留在环境中，`#print axioms` 能沿依赖关系找到它（[[standard-axioms]]、[[print-axioms]]）。`sorry` 也是这样一条公理。
6. **不安全的声明被隔离。** 标为 `unsafe` 的声明不能被安全的定义与定理引用；`partial def` 在内核看来是一个不能展开的常量，无法借它的递归方程推出矛盾；`@[implemented_by]` 与 `@[extern]` 只替换编译后运行的代码，内核看到的仍是原来的定义。

### 它不检查什么

1. **陈述的含义。** 内核不读名字与文档注释。`RiemannHypothesis` 这个常量是不是黎曼猜想，要人去读它的定义（[[statement-faithfulness]]、[[final-statement-rh]]）。
2. **中间声明是否名副其实。** 一个叫 `HasseWeilBound` 的定义可以就是 `True`；内核只保证每个声明的项具有它的类型（[[what-a-build-establishes]]）。
3. **它自己的正确性。** 内核是一个 C++ 程序，可能有漏洞；2026 年夏曾发现能证明 `False` 的漏洞，此后已修复。降低这一风险的办法是用独立实现的检查器重新检查同一份环境。
4. **阐释层面的一切。** 阐释器、策略、元程序与只影响阐释的选项都不在内核里；它们只能产出项，项仍要过内核（[[global-settings]]）。
5. **导入的 `.olean` 是否被重新检查。** 加载一个模块时，Lean 读入编译好的 `.olean`，并不重新运行内核；要确认整个依赖链，需要逐模块重放，或从导出文件重新检查。

常量一旦被加入环境，它的定义就不能被后来的任何声明或导出文件改写。所以只要一个陈述只用 Mathlib 的常量，后来的代码无法偷换 `riemannZeta` 的含义；剩下的风险是在别的命名空间里定义一个同名常量并让陈述解析到它，这要靠读陈述文件的导入与 `open` 排除，或者由陈述比对工具排除（[[main-file]]）。

这种分工的好处是：证明可以由任何不可信的程序生成，无论是人写的策略、自动化工具还是语言模型；只要最后的项过了内核，就不必信任生成它的程序。一份 Lean 证明可信，要求三件事：陈述与它用到的定义说的是想说的东西；内核可靠；只用标准公理。内核只承担第二件，第三件由 `#print axioms` 机械地检查，第一件只能靠人。

## 例子

展开定义。第二个最终定理的证明就是第一个定理：`theorem riemannZeta_eq_zero_re : RiemannZetaZerosOnLine := riemannHypothesis`。后者的类型是 `RiemannHypothesis`，前者声称的类型是 `RiemannZetaZerosOnLine`。内核用 \(\delta\) 规约展开两个常量，得到

```lean
∀ s : ℂ, riemannZeta s = 0 → (¬∃ n : ℕ, s = -2 * ((n : ℂ) + 1)) → s ≠ 1 → s.re = 1 / 2
```

两边相同：Mathlib 定义中的匿名约束 `(_ : P)` 与箭头 `P →` 是同一种依赖函数类型，`-2 * (n + 1)` 在阐释时已经插入了到 \(\mathbb C\) 的转换。

计算。`example : (2 : ℕ) + 2 = 4 := rfl` 被接受，因为内核能把 \(2+2\) 算成 \(4\)；把 \(4\) 换成 \(5\) 就被拒绝。`example (p : Prop) (h₁ h₂ : p) : h₁ = h₂ := rfl` 被接受，因为证明无关性是内核的一条规则。

接受但容易读错。`example : ∀ x : ℝ, x / 0 = 0 := fun x => div_zero x` 被接受：在 Mathlib 中除以零的结果约定为 \(0\)（[[mathlib-junk-values]]）。内核检查的是 Mathlib 意义下的命题；读者若按教科书的意思读 `x / 0`，就会误解它说了什么。

## 在本问题中的作用

据 `grh/` 的说明与主线文本的附录 E，所讲的形式化中，五个最终定理与它们依赖的全部声明，在构建时都经过了 Lean 4.35.0 的内核；`grh/` 的说明给出的重放命令是 `lake env leanchecker <module>`。他人用内核重放与独立检查器对这份环境做过哪些检查，见[[community-checks]]。逐模块重放与对完整导出的检查是不同的证据：前者在给定导入的前提下逐个重放每个模块，后者从导出文件出发把全部声明从头检查一遍（[[what-a-build-establishes]]）。

## 出处

- de Moura–Ullrich 2021（The Lean 4 Theorem Prover and Programming Language, CADE-28）；Carneiro 2019（*The Type Theory of Lean*）：内核的规则与类型论。
- Lean 语言参考手册（*The Lean Language Reference*）：声明、定义等同与公理。
- Lean，在提交 `72fead10` 处：`Main.lean`、`Statements.lean`；`grh/README.md`（“Build”一节：`leanchecker`；“Checks”一节：全部文件在所钉的 Lean 与 Mathlib 下编译通过）。Liu，*The Rhythm of Primes*，附录 E（第 490–491 页：用 Lean 4.35.0 的重建）。
- Mathlib，所钉的提交 `56a005855ea17e0b0958f73ec801ae140b0a1679`：`RiemannHypothesis`、`div_zero`。
- 讨论与博客：zt-carneiro-impossible（导出文件不能改写已建立常量的定义）；zt-carneiro-irrelevance（证明无关性）；blog-hales-lean-reliability（内核检查与陈述的人工审核）；blog-demoura-postmortem（2026 年夏的内核漏洞）；blog-demoura-verified-kernels（多个独立内核）。
