## 陈述

**声称的定理.** 记 \(\zeta\) 为 [[riemann-zeta-function|黎曼 \(\zeta\) 函数]]，\(L(s,\chi)\) 为 [[dirichlet-l-function|Dirichlet L 函数]]的解析延拓（对一切特征定义，本原与否均可，在 \(\operatorname{Re}s>1\) 上等于级数 \(\sum\chi(n)n^{-s}\)）。开发声称证明了下面三条：

- **(RH)** 对每个复数 \(s\)：若 \(\zeta(s)=0\)，\(s\notin\{-2,-4,-6,\dots\}\)，且 \(s\neq1\)，则 \(\operatorname{Re}s=\tfrac12\)。
\(- **(\mathrm{GRH}>)\)** 对每个 \(N\ge1\)、每个模 \(N\) 的 Dirichlet 特征 \(\chi\) 与每个满足 \(\operatorname{Re}s>\tfrac12\) 的 \(s\)：若 \(\chi\neq1\) 或 \(s\neq1\)，则 \(L(s,\chi)\neq0\)。
- **(GRH)** 对每个 \(N\ge1\) 与每个模 \(N\) 的 Dirichlet 特征 \(\chi\)：若 \(L(s,\chi)=0\) 且 \(0<\operatorname{Re}s<1\)，则 \(\operatorname{Re}s=\tfrac12\)。限于本原特征的同一陈述单列为一条。

(RH) 就是[[riemann-hypothesis|黎曼猜想]]；(GRH>) 与 (GRH) 是 [[grh-dirichlet|Dirichlet L 函数的广义黎曼猜想]]的两种写法。条件 \(s\neq1\) 只排除 \(\zeta\) 的极点；在 Mathlib 中 \(\zeta\) 在 \(s=1\) 取一个非零的约定值，所以这一条件不排除任何零点。

**与五条 Lean 定理的对应.** 归档的出口是 `src/Main.lean` 中的五个定理 {{status:code-review}}：

| 记号 | 定理 | 类型 | 数学内容 |
|---|---|---|---|
| (S1) | `riemannHypothesis` | Mathlib 的 `RiemannHypothesis` | (RH) |
| (S1′) | `riemannZeta_eq_zero_re` | `RiemannZetaZerosOnLine` | (RH) 的展开写法 |
| (S2) | `LFunction_ne_zero_of_half_lt_re` | `DirichletLNonvanishingRightOfHalf` | (GRH>) |
| (S3) | `LFunction_eq_zero_re` | `DirichletLZerosOnLine` | (GRH)，一切特征 |
| (S4) | `LFunction_eq_zero_re_of_isPrimitive` | `PrimitiveDirichletLZerosOnLine` | (GRH)，本原特征 |

后四个类型在 `src/Statements.lean` 中定义，这个文件只导入 Mathlib；其中的 \(\zeta\) 与 \(L\) 就是 Mathlib 的 `riemannZeta` 与 `DirichletCharacter.LFunction`，全库没有重定义或遮蔽这些名字 {{status:code-review}}。(S1) 与 (S1′) 是同一个命题，所以五个定理只有四个不同的陈述（[[final-statement-rh]]、[[final-statement-rh-expanded]]、[[final-statement-nonvanishing]]、[[final-statement-critical-line-all]]、[[final-statement-critical-line-primitive]]）。

**三条之间的逻辑关系.** (GRH>) 推出其余各条，推导只用经典事实：

\(- *(\mathrm{GRH}>) \Rightarrow\) (RH).* 取 \(N=1\)，得 \(\zeta\) 在 \(\operatorname{Re}s>\tfrac12\)、\(s\neq1\) 上无零点。设 \(\zeta(s)=0\)、\(\operatorname{Re}s<\tfrac12\)，\(s\) 不是平凡零点；因 \(\zeta(0)=-\tfrac12\)，\(s\neq0\)。令 \(t=1-s\)，则 \(\operatorname{Re}t>\tfrac12\)，函数方程给出 \(0=\zeta(1-t)=2(2\pi)^{-t}\Gamma(t)\cos(\pi t/2)\zeta(t)\)。右边前两个因子不为零，\(\zeta(t)\neq0\)；余弦因子只在 \(t\) 为奇整数时为零，那时 \(s=1-t\) 是 \(0\)、平凡零点或实部 \(\ge2\) 的点，都已排除。矛盾。
\(- *(\mathrm{GRH}>) \Rightarrow\) (GRH)，本原特征.* 若 \(\chi\) 本原、\(L(s,\chi)=0\)、\(0<\operatorname{Re}s<\tfrac12\)，则 \(\Gamma\) 因子在 \(\operatorname{Re}s>0\) 上全纯，完全 \(L\) 函数在 \(s\) 处为零；对 \(\bar\chi\)（也本原）用函数方程，又因 \(\Gamma\) 没有零点，得 \(L(1-s,\bar\chi)=0\)，而 \(\operatorname{Re}(1-s)>\tfrac12\)，与 (GRH>) 对 \(\bar\chi\) 矛盾。
- *一切特征.* 由下面“直观理解”中的 Euler 因子关系，非本原特征在带内的零点就是诱导它的本原特征的零点。

这一段[[endgame-reduction|末端推导]]本站用 comparator 认证过 {{status:certified}}。所以声称的定理的全部内容就是 (GRH>)，即[[deep-statement-every-character|唯一的深部陈述]]；在归档中它由 `UpperTheory.FinalTheorems.everyCharacter` 给出 {{status:code-review}}。

**三层状态.** “这份开发证明了 RH 与 Dirichlet GRH”这句话要拆成三层来读：

1. **声称.** 公告声称作者与一个 AI 模型合作找到了证明，并把论证完整地形式化、没有额外假设；只发布了 Lean 代码，没有发布证明文本 {{status:unverified}}。本站因此一律写“声称的定理”。
2. **第三方核验.** 他人报告：整个归档能编译，五个定理的 `#print axioms` 只有 `propext`、`Classical.choice`、`Quot.sound`，逐模块内核重放全部通过，多个独立检查器接受完整导出，两种独立实现的陈述比对都确认五个定理由解答证成 {{status:third-party}}。截至 2026-11-22 16:20 UTC，Lean 官方内核对完整导出的检查与 `lake comparator` 全流程仍在运行 {{status:unverified}}。本站没有复现这些检查。
3. **未经人类审阅.** 深部陈述背后的数学没有经人审阅的完整证明；主线论文证明了解析框架，几何核心只从 Lean 文本重构，七个内部包没有读完（[[no-human-proof]]）{{status:unverified}}。

在这三层之外，本站自己做了两件事：静态审查确认五条陈述忠实于标准的 RH 与 Dirichlet GRH {{status:code-review}}；用 comparator 认证了末端推导 {{status:certified}}。各层的总表见[[three-state-summary]]。

## 直观理解

**为什么核心是半平面.** 零点关于临界线成对出现：对本原特征，完全 \(L\) 函数的函数方程把 \(L(\cdot,\chi)\) 的零点 \(\rho\) 送到 \(L(\cdot,\bar\chi)\) 的零点 \(1-\rho\)，再取共轭得到 \(L(\cdot,\chi)\) 的零点 \(1-\bar\rho\)，它与 \(\rho\) 关于直线 \(\operatorname{Re}s=\tfrac12\) 对称。所以“对一切特征在 \(\operatorname{Re}s>\tfrac12\) 上无零点”已经迫使带内的零点都在线上。论证要做的只是右半平面，左半平面由对称性免费得到。这也是论证的形状：[[windowed-landau-criterion|带窗口的 Landau 判据]]把单侧上界变成“在 \(\operatorname{Re}s>\theta\) 上无零点”，天然产出的就是 (GRH>) 这种形式。

**为什么这就是教科书上的 GRH.** 设 \(\chi\) 是模 \(q\) 的本原特征，\(\mathfrak a\in\{0,1\}\) 按 \(\chi(-1)=\pm1\) 取值。完全 \(L\) 函数 \((q/\pi)^{(s+\mathfrak a)/2}\Gamma\bigl(\tfrac{s+\mathfrak a}2\bigr)L(s,\chi)\) 是整函数（\(\chi\neq1\) 时），所以 \(\Gamma\) 因子的极点必须被 \(L\) 的零点抵消：偶特征在 \(s=0,-2,-4,\dots\)（\(\chi\neq1\)）、奇特征在 \(s=-1,-3,\dots\) 处有平凡零点。由 Euler 乘积，\(L\) 在 \(\operatorname{Re}s>1\) 上无零点；由经典的零点自由区，在 \(\operatorname{Re}s=1\) 上也无零点；再由函数方程，\(\operatorname{Re}s\le0\) 上只有平凡零点。所以非平凡零点都在开带 \(0<\operatorname{Re}s<1\) 里，“带内的零点都在线上”就是教科书上“非平凡零点都在临界线上”的写法，(S4) 正是 Dirichlet L 函数的 GRH 的标准形式。

**Lean 中的量化.** `DirichletLNonvanishingRightOfHalf` 对一切 `N : ℕ` 量化，但带有实例参数 `[NeZero N]`，所以实际上是 \(N\ge1\)；`DirichletCharacter ℂ N` 是 \((\mathbb Z/N\mathbb Z)^\times\) 的复值特征，在不互素的剩余类上取 0；`χ ≠ 1 ∨ s ≠ 1` 中的 `1` 是平凡特征 {{status:code-review}}。

**为什么包含非本原特征.** Mathlib 的 `LFunction` 对每个特征都有定义，陈述因此对一切特征量化。非本原特征 \(\chi\) 由本原特征 \(\chi^*\) 诱导时，\(L(s,\chi)=L(s,\chi^*)\prod_{p\mid N}\bigl(1-\chi^*(p)p^{-s}\bigr)\)，多出的 Euler 因子只在 \(\operatorname{Re}s=0\) 上为零。所以对一切特征的 (GRH) 与对本原特征的 (GRH) 等价，既没有变强也没有变弱。

**这些陈述意味着什么（经典的条件结果）.** 数论里有大量“假设 GRH”的定理，若 (GRH>) 成立它们都变成无条件的。例如：对实特征，(GRH>) 排除了 \((\tfrac12,1)\) 中的实零点，特别是排除了所谓例外零点（[[exceptional-zero-landau-page]]）；在 GRH 下，模素数 \(p\) 的最小二次非剩余小于 \(2(\log p)^2\)，于是素性检验可以确定性地在多项式时间内完成；算术级数 \(a\bmod q\) 中的素数计数有误差 \(O(x^{1/2}\log^2 x)\)，对 \(q\le x\) 一致。这些推论本身是经典的，开发没有陈述它们。

**范围.** 陈述只涉及 \(\zeta\) 与 Dirichlet L 函数，不涉及一般数域的 Dedekind \(\zeta\)、Hecke L 函数或一般自守 \(L\) 函数；公告对[[extended-riemann-hypothesis|扩展黎曼猜想]]只是展望 {{status:code-review}}。不过有一类数域的 Dedekind \(\zeta\) 已经被覆盖：若 \(K/\mathbb Q\) 是交换扩张，类域论给出分解 \(\zeta_K(s)=\prod_{\chi}L(s,\chi)\)，乘积遍历 \(K\) 对应的 Dirichlet 特征群中的本原特征。所以 (GRH) 推出一切交换数域（二次域、分圆域）的 Dedekind \(\zeta\) 的 Riemann 假设；对非交换的数域，例如 \(\mathbb Q(\sqrt[3]2)\)，\(\zeta_K/\zeta\) 是一个二维 Artin L 函数，不在陈述之内。这是经典的推论，开发本身没有陈述它。

## 例子

**模 1.** 模 1 的唯一特征给出 \(\zeta\)（Mathlib 的 `LFunction_modOne_eq`）。此时 (S2) 说 \(\zeta\) 在 \(\operatorname{Re}s>\tfrac12\) 上无零点；(RH) 断言的第一个非平凡零点约为 \(\tfrac12+14.1347\,i\)。

**模 4.** 设 \(\chi_{-4}\) 是模 4 的非平凡特征：\(\chi_{-4}(n)=1,0,-1,0\) 对 \(n\equiv1,2,3,0\pmod 4\)。它本原、奇，\(L(s,\chi_{-4})=1-3^{-s}+5^{-s}-7^{-s}+\cdots\)。(S4) 断言它在带内的零点都在线上；它的第一个零点约为 \(\tfrac12+6.0209\,i\)（本站的数值计算，与任何核验无关）。

**一个非本原特征.** 设 \(\chi_0\) 是模 2 的平凡特征。则
\[
L(s,\chi_0)=\sum_{n\ \text{奇}}n^{-s}=\bigl(1-2^{-s}\bigr)\zeta(s).
\]
因子 \(1-2^{-s}\) 在 \(2^{-s}=1\)，即 \(s=2\pi ik/\log2\)（\(k\in\mathbb Z\)）处为零：\(s=0,\ \pm9.0647\,i,\ \pm18.1294\,i,\dots\)，全在 \(\operatorname{Re}s=0\) 上。这些零点不在开带 \(0<\operatorname{Re}s<1\) 里，所以与 (S3) 不矛盾；这也说明 (S3) 为什么写成“带内的零点在线上”，而不是“除平凡零点外的零点在线上”。在 \(\operatorname{Re}s>\tfrac12\) 上 \(|2^{-s}|=2^{-\operatorname{Re}s}<1\)，因子不为零，所以对 \(\chi_0\) 的 (S2) 就是 \(\zeta\) 的 (S2)。

**一个二次域.** 设 \(\chi_{-3}\) 是模 3 的非平凡特征。\(K=\mathbb Q(\sqrt{-3})\) 的 Dedekind \(\zeta\) 分解为 \(\zeta_K(s)=\zeta(s)L(s,\chi_{-3})\)：比较素数 \(p\) 处的 Euler 因子，\(p\equiv1\pmod3\) 时 \(p\) 分裂，两边都是 \((1-p^{-s})^{-2}\)；\(p\equiv2\pmod3\) 时 \(p\) 惰性，两边都是 \((1-p^{-2s})^{-1}=(1-p^{-s})^{-1}(1+p^{-s})^{-1}\)；\(p=3\) 分歧，两边都是 \((1-3^{-s})^{-1}\)。所以 (S1) 与 (S4) 合起来断言 \(\zeta_K\) 的带内零点都在线上。

**被排除的点.** 平凡特征在每个模数都包含在 (S2) 中，条件“\(\chi\neq1\) 或 \(s\neq1\)”只排除 \(s=1\) 处的极点；对 \(N=1\)，Mathlib 的约定值 \(\zeta(1)=(\gamma-\log4\pi)/2\approx-0.977\) 不为零，排除与否结论相同。

**平凡零点为什么必须排除.** 取 \(s=-2\)，则 \(t=1-s=3\)，\(\cos(3\pi/2)=0\)：函数方程的右边因余弦因子为零而为零，不需要 \(\zeta(3)=0\)。所以反射论证在平凡零点处给不出矛盾，(RH) 必须把它们写成例外；Mathlib 写作 \(\neg\exists n\in\mathbb N,\ s=-2(n+1)\)，\(n=0\) 对应 \(-2\)。\(s=0\) 不必排除，它本来就不是零点。

## 在本问题中的作用

**终点.** 这是全书要解释的结论。第一部的[五条最终陈述](#/book/s-statements)一章逐条读这五个定理，[末端推导](#/book/s-endgame)一章证明 \((\mathrm{GRH}>) \Rightarrow\) (RH)、(GRH)（另见[末端推导导读](#/endgame)）。此后的各部都在为 (GRH>) 服务：判据把它归为[[window-inequality|窗口不等式]]，第三至第九部构造证明这一不等式所需的数据。

**谁为它提供什么.** 判据（第一部）把 (GRH>) 换成窗口上的单侧不等式；经典原型（第二部）说明这种不等式可以从“可除性不超过大小”得到；链的记账（第三部）把它归为七个格不等式；第四至七部的机制造出满足这些不等式的格；宿主域与辅助素数（第八部）把一个二次域推广到全部特征；组装（第九部）回到判据。各层的输入与输出见[[argument-architecture]]。

**状态的传递.** 按“取最弱一步”的规则，(S1)–(S4) 整体的状态是第三方核验：末端推导虽然认证，但它以深部陈述为前提，而深部陈述在内核意义下成立只有第三方报告 {{status:third-party}}。本站为整个开发写好了 comparator 配置，但它需要约 100 GB 内存与完整构建，没有运行；只有运行通过之后，这一状态才会升为认证。

## 常见误区

- **把“声称”读成“已证”.** 机器检查说的是：在 Lean 的类型论与三条标准公理下，这五个陈述有证明项；它不等于数学界对证明的认可，也不等于有人读懂了证明。见[[what-a-build-establishes]]。
- **只说 RH.** 社区博客的联合声明只写黎曼猜想，因为 Mathlib 有 RH 的定义而没有 GRH 的定义；五条陈述中三条是 Dirichlet GRH 的形式。GRH 一侧另有一条机器证明：开发的本原特征陈述与一份一年前独立写成的 GRH 陈述等价 {{status:third-party}}。
- **以为“GRH”包括一切 \(L\) 函数.** 这里的 GRH 只指 Dirichlet L 函数。
- **以为五个定理是五条结论.** (S1) 与 (S1′) 是同一个命题的两种写法；(S3) 与 (S4) 由 Euler 因子关系互相推出；(S1)–(S4) 又都由 (S2) 推出。真正独立的内容只有一条，全书讲的就是这一条是怎样被声称证明的。
- **混淆第三方核验与认证.** 本站认证的只有末端推导；对整个开发的检查都是他人报告的，本站没有复现。
- **忽略基础系统.** 内核检查是相对于 Lean 的类型论与三条标准公理（[[standard-axioms]]）的；Lean 的公理系统强于 ZFC，这个证明是否真的需要更大的宇宙，讨论中尚无定论 {{status:unverified}}。
- **把陈述的忠实性当作内核的结论.** 内核只保证“证明了所写的陈述”；所写的陈述就是标准的 RH 与 Dirichlet GRH，这一点来自人工阅读与陈述比对（[[statement-faithfulness]]）。

## 出处

- 公告（alpoge-remark）第 1 页：声称的内容（RH、推广到 GRH、对扩展黎曼猜想的展望、形式化没有额外假设）；第 2 页：只发布 Lean。
- 归档：`src/Main.lean`（五个定理）、`src/Statements.lean`（四个命题的定义）、`src/Development/AutomorphicArithmetic/CharacterBoxes/EveryCharacter.lean`（`everyCharacter`）。
- Mathlib（本站固定版本，tag v4.33.1）：`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`（`RiemannHypothesis`）、`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`（`DirichletCharacter.LFunction`、`LFunction_modOne_eq`）、`Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean`（`riemannZeta_one`）。
- MIT 的核验记录（verify-mit-sutherland），2026-11-22 16:20 UTC 的状态；社区仓库的核验笔记（repo-community-notes）。
- 与独立 GRH 陈述的等价：repo-community-issue34、repo-formal-conjectures-grh；以独立陈述为 challenge 的比对：repo-community-pr88。
- 联合声明：社区博客（blog-lean-joint-statement）；措辞的对照见本站导读“核验现状”。
- 本仓库：`lean/Challenge/Endgame.lean`、`lean/Solution/Endgame.lean`、`lean/comparator/endgame.json`（末端推导的认证）。
- Davenport 2000：本原特征、诱导特征与 Dirichlet L 函数的函数方程。
- Washington 1997：交换域的 Dedekind \(\zeta\) 分解为 Dirichlet L 函数之积。
- 条件结果：Davenport 2000（GRH 下算术级数中素数计数的误差）；E. Bach 1990（*Explicit bounds for primality testing and related problems*，Math. Comp. 55，GRH 下最小二次非剩余的界）。
- 零点的数值（\(14.1347\)、\(6.0209\)）：本站用 mpmath 的 `zetazero` 与 `dirichlet` 计算。
