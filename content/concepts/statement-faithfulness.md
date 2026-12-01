## 内容

一个形式定理 `theorem t : T := p` 有两部分：**陈述** `T`（一个类型，即命题）与**证明** `p`（一个项）。[[lean-kernel|Lean 内核]]检查的是：在 Lean 的类型论与所用公理（[[standard-axioms]]）下，`p` 的类型确实是 `T`。它不回答另一个问题：`T`，连同它引用的全部常量，是否就是我们想要的那个数学命题。后一个问题称为**陈述的忠实性**（faithfulness）。它不能由机器单独解决，因为“想要的命题”只存在于人的理解里；机器最多能把问题搬到一个更小、更容易读的文件上，这正是陈述比对工具做的事（[[what-a-build-establishes]]）。

审查一个最终陈述时，逐条问下面六个问题。

1. **用的是谁的定义？** 列出 `T` 中出现的每个常量，并追到底：它来自 Mathlib（经维护者审阅、为公众所读的定义），还是来自形式化自己？形式化自己的定义必须连同它依赖的定义全部读过。
2. **名字有没有被偷换？** 同一段文字可以因上下文而指向不同的常量：打开的命名空间里同名的定义、`export`、`notation`、`macro`、`syntax`、改写运算的实例。要确认 `T` 中每个名字解析到预期的常量。
3. **附加条件改变了含义吗？** 假设（包括 `[NeZero N]` 这样的实例参数）是否可满足、是否恰好是经典陈述的条件？矛盾的或过强的假设使陈述空洞，过弱的使它为假。量词的范围（对哪些 \(N\)、哪些特征、哪些 \(s\)）是否与经典陈述一致？
4. **约定值是否被触及？** Lean 的函数是全函数：\(\zeta(1)\) 有值，`LSeries` 在级数不收敛处取 \(0\)，\(x/0=0\)，\(\Gamma\) 在极点取 \(0\)，自然数里 \(1/2=0\)（[[mathlib-junk-values]]）。陈述若在这些点上取值，含义就取决于约定。
5. **与经典陈述等价吗？** 写法不同不要紧，但要能用经典事实证明两者等价，并且清楚等价用到了什么。
6. **证明只用标准公理吗？** `#print axioms` 只应列出 `propext`、`Classical.choice`、`Quot.sound`。这一条不属于陈述本身，却是“证明了所写陈述”的前提（[[print-axioms]]）。

中间定义名不副实，不影响最终定理的正确性。内核检查证明项时不看名字；证明中途出现的一个定义，哪怕名字叫“附在本征形式上的 Galois 表示”，内容比名字弱也无妨，只要最终定理的类型忠实，最终定理就是对的。名不副实影响的是理解：读者若照名字去理解中间步骤，就会误解论证的结构，也会高估或低估某一步的数学难度。所以忠实性审查只对最终陈述是必需的；对中间定义，它是读懂论证的工作（[[library-conventions]]）。

## 例子

下面几种写法都“看起来像”黎曼猜想，其中 \(\zeta\) 指 Mathlib 的 `riemannZeta`。

漏掉平凡零点，必然为假：“对一切 \(s\)，\(\zeta(s)=0\Rightarrow\operatorname{Re}s=\tfrac12\)。”取 \(s=-2\)：Mathlib 的 `riemannZeta_neg_two_mul_nat_add_one 0` 给出 \(\zeta(-2)=0\)，而 \(\operatorname{Re}(-2)\neq\tfrac12\)。

用了 `LSeries`，必然为假：“对一切 \(s\)，若 \(0<\operatorname{Re}s<1\) 且级数 \(\sum n^{-s}\)（Mathlib 的 `LSeries`）等于 \(0\)，则 \(\operatorname{Re}s=\tfrac12\)。”`LSeries` 在 \(\operatorname{Re}s\le1\) 上按约定取 \(0\)，于是 \(s=0.7\) 满足前提，结论为假。

条件过强，空洞为真：“对一切 \(s\)，若 \(\zeta(s)=0\) 且 \(\operatorname{Re}s>1\)，则 \(\operatorname{Re}s=\tfrac12\)。”由 [[euler-product|Euler 乘积]]，\(\zeta\) 在 \(\operatorname{Re}s>1\) 上没有零点，前提永不成立，陈述平凡为真，却什么也没说。

类型错了，换了一句话：若把 \(\tfrac12\) 写成自然数的除法再转成实数，`((1 / 2 : ℕ) : ℝ)` 等于 \(0\)，陈述就成了“零点都在 \(\operatorname{Re}s=0\) 上”。Mathlib 的写法 `s.re = 1 / 2` 中 `s.re : ℝ`，所以 `1 / 2` 是实数 \(0.5\)。

名字被替换：若某个打开的命名空间里定义了一个同名的“\(\zeta\)”，例如恒等于 \(1\) 的函数，同样的文字说的就是“这个函数的零点都在线上”；因为它没有零点，陈述平凡为真。

按这六问读所讲的五条最终陈述：它们只用 Mathlib 的 `riemannZeta`、`RiemannHypothesis`、`DirichletCharacter`、`DirichletCharacter.LFunction`、`DirichletCharacter.IsPrimitive`；四个自定义命题所在的文件只导入 Mathlib，`Main.lean` 没有 `open` 与命名空间（[[main-file]]）；条件 \(s\neq1\) 与“\(\chi\) 非主或 \(s\neq1\)”只排除极点，平凡零点按 Mathlib 的写法排除（[[statement-conventions]]）；它们与经典的黎曼猜想和 Dirichlet \(L\) 函数的广义黎曼猜想等价（[[final-statement-rh]]、[[final-statement-critical-line-all]]）。

## 在本问题中的作用

所讲的形式化有 803 个文件、约 30 万行代码，读者不必逐行读完。忠实性审查把需要人读的部分缩到三处：Mathlib 中被引用的几个定义（[[final-statement-rh]]、[[mathlib-dirichlet-l-function]]）、`Statements.lean` 的四个定义与 `Main.lean` 的五行（[[main-file]]）。`grh/GUIDE.md` 的第 1 节也是这样说的。其余部分交给内核与他人的检查（[[community-checks]]）。

## 出处

- Lean 社区文档《Did you prove it?》，<https://leanprover-community.github.io/did_you_prove_it.html>：陈述与证明的区别、可以把任意陈述命名为黎曼猜想、语法可被改写，以及 Mathlib 中著名陈述经维护者审阅。
- 方法论文章 blog-xena-checked-in-lean（2026-11-12）：四问中的第一问。
- Mathlib，所钉的提交 `56a005855ea17e0b0958f73ec801ae140b0a1679`：`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`（`RiemannHypothesis`、`riemannZeta_neg_two_mul_nat_add_one`）；`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`（`LFunction` 与 `LSeries` 的区别）；`Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean`（`riemannZeta_one_ne_zero`）。
- Lean，在提交 `72fead10` 处：`Main.lean`、`Statements.lean`；`grh/GUIDE.md` §1（要读的文件）与 §1 末段（背景库的弱形式）。
