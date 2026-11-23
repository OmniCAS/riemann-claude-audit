## 内容

一个形式定理 `theorem t : T := p` 有两部分：**陈述** `T`（一个类型，即命题）与**证明** `p`（一个项）。[[lean-kernel|Lean 内核]]检查的是：在 Lean 的类型论与所用公理（[[standard-axioms]]）下，`p` 的类型确实是 `T`。它不回答另一个问题：`T`，连同它引用的全部常量，是否就是我们想要的那个数学命题。后一个问题称为**陈述的忠实性**（faithfulness）。它不能由机器单独解决，因为“想要的命题”只存在于人的理解里；机器最多能把问题搬到一个更小、更容易读的文件上（[[comparator-tool]]）。

审查一个最终陈述时，逐条问下面六个问题。

1. **用的是谁的定义？** 列出 `T` 中出现的每个常量，并追到底：它来自 Mathlib（经维护者审阅、为公众所读的定义），还是来自开发自己？开发自己的定义必须连同它依赖的定义全部读过。
2. **名字有没有被偷换？** 同一段文字可以因上下文而指向不同的常量：打开的命名空间里同名的定义、`export`、`notation`、`macro`、`syntax`、改写运算的实例。要确认 `T` 中每个名字解析到预期的常量（[[statement-resolution-check]]）。
3. **附加条件改变了含义吗？** 假设（包括 `[NeZero N]` 这样的实例参数）是否可满足、是否恰好是经典陈述的条件？矛盾的或过强的假设使陈述空洞，过弱的使它为假。量词的范围（对哪些 \(N\)、哪些特征、哪些 \(s\)）是否与经典陈述一致？
4. **约定值是否被触及？** Lean 的函数是全函数：\(\zeta(1)\) 有值，`LSeries` 在级数不收敛处取 0，\(x/0=0\)，\(\Gamma\) 在极点取 0，自然数里 \(1/2=0\)（[[mathlib-junk-values]]）。陈述若在这些点上取值，含义就取决于约定。
5. **与经典陈述等价吗？** 写法不同不要紧，但要能用经典事实证明两者等价，并且清楚等价用到了什么。
6. **证明只用标准公理吗？** `#print axioms` 只应列出 `propext`、`Classical.choice`、`Quot.sound`。这一条不属于陈述本身，却是“证明了所写陈述”的前提（[[print-axioms-result]]）。

**中间定义名不副实，不影响最终定理的正确性。** 内核检查证明项时不看名字。证明中途出现的一个定义，哪怕名字叫“局部 Langlands 对应”，内容是什么都无妨：只要最终定理的类型忠实，最终定理就是对的。名不副实影响的是**理解**：读者若照名字去理解中间步骤，就会误解论证的结构，也会高估或低估某一步的数学难度。所以忠实性审查只对最终陈述是必需的；对中间定义，它是读懂论证的工作，而不是核验正确性的工作。

## 直观理解

内核像一位只核对签名与条款是否对应的公证人：它保证“这份证明证明了这句话”，但不读这句话写的是什么。忠实性审查就是读这句话。危险不在于数学深处，而在于边界：Lean 要求每个函数处处有值、每个数字有类型、每个名字有唯一的解析，经典数学在这些地方往往不写明。一句看起来是黎曼猜想的 Lean 文字，可能因为一个约定值、一个漏掉的条件或一个被替换的名字，变成一句平凡为真或必然为假的话。

## 例子

下面几种写法都“看起来像”黎曼猜想，其中 \(\zeta\) 指 Mathlib 的 `riemannZeta`。

**漏掉平凡零点：必然为假。** “对一切 \(s\)，\(\zeta(s)=0\Rightarrow\operatorname{Re}s=\tfrac12\)。”取 \(s=-2\)：Mathlib 的 `riemannZeta_neg_two_mul_nat_add_one 0` 给出 \(\zeta(-2)=0\)，而 \(\operatorname{Re}(-2)=-2\neq\tfrac12\)。这个陈述没有证明；若有人声称证明了它，说明系统出了问题。

**用了 `LSeries`：必然为假。** “对一切 \(s\)，若 \(0<\operatorname{Re}s<1\) 且级数 \(\sum n^{-s}\)（Mathlib 的 `LSeries`）等于 0，则 \(\operatorname{Re}s=\tfrac12\)。”`LSeries` 在 \(\operatorname{Re}s\le1\) 上按约定取 0，于是 \(s=0.7\) 满足前提，结论 \(0.7=\tfrac12\) 为假。

**条件过强：空洞为真。** “对一切 \(s\)，若 \(\zeta(s)=0\) 且 \(\operatorname{Re}s>1\)，则 \(\operatorname{Re}s=\tfrac12\)。”由 [[euler-product|Euler 乘积]]，\(\zeta\) 在 \(\operatorname{Re}s>1\) 上没有零点，前提永不成立，陈述平凡为真，却什么也没说。

**类型错了：换了一句话。** 若把 \(\tfrac12\) 写成自然数的除法再转成实数，`((1 / 2 : ℕ) : ℝ)` 等于 0，陈述就成了“零点都在 \(\operatorname{Re}s=0\) 上”，这是假的。Mathlib 的写法 `s.re = 1 / 2` 中 `s.re : ℝ`，所以 `1 / 2` 是实数 \(0.5\)。

**名字被替换。** 若某个打开的命名空间里定义了一个同名的“\(\zeta\)”，例如恒等于 1 的函数，那么同样的文字说的是“这个函数的零点都在线上”，因为它没有零点，陈述平凡为真。

**这份开发的最终陈述通过了这些检查。** 五个最终定理只用 Mathlib 的 `riemannZeta`、`RiemannHypothesis`、`DirichletCharacter`、`DirichletCharacter.LFunction`、`DirichletCharacter.IsPrimitive`；四个自定义命题只导入 Mathlib，逐条读过，与经典的 RH 和 Dirichlet GRH 等价；`Main.lean` 没有 `open` 与命名空间，全库没有引入同名标识符的声明、`notation` 或 `syntax`；条件 \(s\neq1\) 与“\(\chi\neq1\) 或 \(s\neq1\)”只排除极点，平凡零点按 Mathlib 的写法排除 {{status:code-review}}。他人还用两种独立实现做了机器陈述比对，并机器证明了本原特征的陈述与一份独立写成的 GRH 陈述等价 {{status:third-party}}。

## 在本问题中的作用

**为什么它是审查的第一步。** 这份开发有 175,187 个文件，没有人能逐行读完。忠实性审查把需要人读的部分缩到三处：Mathlib 中被引用的几个定义（[[mathlib-riemann-hypothesis]]、[[mathlib-dirichlet-l-function]]）、`Statements.lean` 的四个定义（[[statements-file]]）与 `Main.lean` 的五行（[[main-file]]）。其余部分交给内核与独立检查器。逐条的读法见[怎么读 Lean 陈述](#/lean-reading)与[五条最终陈述](#/final-statements)。

**边界情形。** 问题 4 在本问题中对应[[statement-conventions|陈述中的约定与边界情形]]：\(\zeta(1)\) 的约定值、模 1 的 \(L\) 函数、平凡特征、开发内部的 (ZF) 不排除 \(s=1\)。它们都不改变陈述的数学含义 {{status:code-review}}。

**本站的检查分两层。** 忠实性由本站的人工阅读给出 {{status:code-review}}；本站用 comparator 认证的末端推导（[[our-comparator-endgame]]）把陈述放在只导入 Mathlib 的挑战文件中，机器确认解答证明的正是这些陈述 {{status:certified}}。为整个开发准备的挑战文件 `lean/Challenge/Final.lean` 逐字抄录归档的定义与陈述，供读者核对；那项检查没有运行 {{status:unverified}}。

**中间定义。** 深部论证里有许多名字暗示经典对象的定义，例如部分局部 Langlands 陈述中的参数映射，满足那些规则的映射不必是局部 Langlands 对应（见[唯一的深部陈述](#/deep-statement)）。这不影响最终定理在 Lean 中的正确性，但决定了论证在数学上说的是什么；本书对每个这样的定义单独判断它是否忠实于名字 {{status:code-review}}。

## 常见误区

- **以为内核保证了陈述的含义。** 内核只保证证明项有这个类型；类型说的是什么要人来读。
- **以为 comparator 解决了忠实性。** comparator 只保证解答证明的陈述与挑战文件一致；挑战文件本身仍要人来读。它把问题从一个大开发搬到一个只导入 Mathlib 的小文件上。
- **以为 Mathlib 的定义天然正确。** Mathlib 的 `RiemannHypothesis` 经维护者审阅，也是公开可读的，但它仍是人写的；忠实性审查包括读它，并确认所用的 Mathlib 版本没有被改动。
- **以为中间定义名不副实说明证明有错。** 它说明的是论证的叙述与名字不符；最终定理的正确性只取决于最终陈述与证明项。
- **以为“写法不同”就是“不忠实”。** (S1) 与 (S1′) 写法不同而命题相同；非本原特征的陈述多出 Euler 因子而在带内等价。要问的是能否用经典事实证明等价。

## 出处

- Lean 社区文档《Did you prove it?》，<https://leanprover-community.github.io/did_you_prove_it.html>：陈述与证明的区别、可以把任意陈述命名为黎曼猜想、语法可被改写，以及 Mathlib 中著名陈述经维护者审阅。
- 社区博客 blog-xena-checked-in-lean（2026-11-12）：检验一项形式证明公告的四问，第一问是 Lean 陈述是否与非形式陈述相符。
- Mathlib（提交 `0df444a360eaa60ab8c11dca51a86af692955474`，tag v4.33.1）：`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`（`RiemannHypothesis`、`riemannZeta_neg_two_mul_nat_add_one`）；`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`（`LFunction` 与 `LSeries` 的区别）；`Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean`（`riemannZeta_one_ne_zero`）。
- 归档：`src/Main.lean`、`src/Statements.lean`。
- 社区仓库的核验笔记（repo-community-notes）：陈述的人工阅读；repo-community-issue34：本原特征陈述与独立 GRH 陈述等价的机器证明；MIT 的核验记录（verify-mit-sutherland）：con-leche 与 con-ron 的 `--compare`。
- 本仓库：`lean/Challenge/Final.lean`、`lean/Challenge/Endgame.lean`、`lean/comparator/endgame.json`。
