## 陈述

记 \(\zeta\) 为[[riemann-zeta-function|黎曼 zeta 函数]]，\(L(s,\chi)\) 为 Dirichlet 特征 \(\chi\) 的 [[dirichlet-l-function|\(L\) 函数]]的解析延拓。它对每个特征都有定义，本原与否均可，在 \(\operatorname{Re}s>1\) 上等于 \(\sum_{n\ge1}\chi(n)n^{-s}\)。这份开发声称证明了下面三条陈述。

(RH) 对每个复数 \(s\)：若 \(\zeta(s)=0\)、\(s\notin\{-2,-4,-6,\dots\}\) 且 \(s\neq1\)，则 \(\operatorname{Re}s=\tfrac12\)。

\((\mathrm{GRH}_{>})\) 对每个 \(N\ge1\)、每个模 \(N\) 的 Dirichlet 特征 \(\chi\) 与每个满足 \(\operatorname{Re}s>\tfrac12\) 的 \(s\)：若 \(\chi\) 不是平凡特征或 \(s\neq1\)，则 \(L(s,\chi)\neq0\)。

(GRH) 对每个 \(N\ge1\) 与每个模 \(N\) 的 Dirichlet 特征 \(\chi\)：若 \(L(s,\chi)=0\) 且 \(0<\operatorname{Re}s<1\)，则 \(\operatorname{Re}s=\tfrac12\)。限于本原特征的同一陈述另列一条。

(RH) 就是[[riemann-hypothesis|黎曼猜想]]；\((\mathrm{GRH}_{>})\) 与 (GRH) 是 [[grh-dirichlet|Dirichlet L 函数的广义黎曼猜想]]的两种写法，前者字面上就是半平面非零陈述 \((\mathrm{ZF}\ast)\)。条件“\(s\neq1\)”与“\(\chi\) 非平凡或 \(s\neq1\)”只排除平凡特征的 \(L\) 函数在 \(s=1\) 处的极点。

### 与五个最终定理的对应

归档的出口是 `src/Main.lean` 中根命名空间里的五个定理。它们的证明项是 `src/Supplements/Kernels/MainTheorems.lean` 中的 `allChi`、`rhOfAll`、`critAll` 与 `claimAll`；这四个又都来自同一个定理 `UpperTheory.FinalTheorems.everyCharacter`，它在 `src/Development/AutomorphicArithmetic/CharacterBoxes/MainConclusion.lean` 的第 10 行，类型是同目录 `EveryCharacter.lean` 中定义的命题 `UpperTheory.EveryCharacter`，字面上就是 \((\mathrm{GRH}_{>})\)。

| 记号 | Lean 定理 | 数学内容 | 逐条的读法 |
|---|---|---|---|
| (S1) | `riemannHypothesis` | (RH)，Mathlib 的 `RiemannHypothesis` | [[final-statement-rh]] |
| (S1′) | `riemannZeta_eq_zero_re` | (RH) 的展开写法 | [[final-statement-rh]] |
| (S2) | `LFunction_ne_zero_of_half_lt_re` | \((\mathrm{GRH}_{>})\) | [[final-statement-nonvanishing]] |
| (S3) | `LFunction_eq_zero_re` | (GRH)，一切特征 | [[final-statement-critical-line-all]] |
| (S4) | `LFunction_eq_zero_re_of_isPrimitive` | (GRH)，本原特征 | [[final-statement-critical-line-primitive]] |

(S1) 与 (S1′) 是同一个命题，所以五个定理只有四个不同的陈述。它们只用 Mathlib 的定义（`riemannZeta`、`RiemannHypothesis`、`DirichletCharacter.LFunction` 等），全库没有重定义或遮蔽这些名字 {{status:code-review}}。两个源文件的逐行审查见[[main-file]]，\(\zeta(1)\) 的约定值、模 1 的 \(L\) 函数等边界情形见[[statement-conventions]]，忠实性审查的一般方法见[[statement-faithfulness]]。

### 为什么一切归结为半平面

\((\mathrm{GRH}_{>})\) 推出 (RH) 与 (GRH)，推导只用经典事实，所以声称的定理的全部内容就是这一条半平面陈述。原因是零点关于临界线对称。设 \(\chi\) 是本原特征，\(\Lambda(s,\chi)\) 是它的完全 \(L\) 函数。函数方程把 \(\Lambda(s,\chi)\) 与 \(\Lambda(1-s,\bar\chi)\) 以一个非零常数联系起来，而 \(\Gamma\) 因子在 \(\operatorname{Re}s>0\) 上有限且不为零。所以 \(L(\cdot,\chi)\) 在开带 \(0<\operatorname{Re}s<1\) 中的零点 \(\rho\) 给出 \(L(\cdot,\bar\chi)\) 的零点 \(1-\rho\)，取共轭又给出 \(L(\cdot,\chi)\) 的零点 \(1-\bar\rho\)，它是 \(\rho\) 关于直线 \(\operatorname{Re}s=\tfrac12\) 的镜像。若 \(\rho\) 不在线上，\(\rho\) 与 \(1-\bar\rho\) 之一落在 \(\operatorname{Re}s>\tfrac12\) 中，与 \((\mathrm{GRH}_{>})\) 矛盾。非本原特征 \(\chi\) 由本原特征 \(\chi^*\) 诱导时，
\[
L(s,\chi)=L(s,\chi^*)\prod_{p\mid N}\bigl(1-\chi^*(p)p^{-s}\bigr),
\]
多出的因子只在 \(\operatorname{Re}s=0\) 上为零，带内的零点与 \(\chi^*\) 的相同。对 \(\zeta\)，同样的反射用函数方程 \(\zeta(1-s)=2(2\pi)^{-s}\Gamma(s)\cos(\pi s/2)\zeta(s)\)；余弦因子在 \(s=3,5,7,\dots\) 处为零，对应 \(1-s=-2,-4,-6,\dots\)，这就是 (RH) 必须把平凡零点写成例外的原因。

上面的推导就是[[endgame-reduction|末端推导]]，书中给出完整证明；它的 Lean 版本由本书用 comparator 认证 {{status:certified}}。这条路线的全部深度因此都在 \((\mathrm{GRH}_{>})\) 里，也就是[[zf-statement|唯一的深部陈述]]。

### 范围

陈述只涉及 \(\zeta\) 与 Dirichlet L 函数，不涉及一般数域的 Dedekind zeta 函数、Hecke L 函数或一般自守 \(L\) 函数；公告对[[extended-riemann-hypothesis|扩展黎曼猜想]]只是展望。交换数域是例外：类域论把它的 Dedekind zeta 函数分解为 Dirichlet L 函数之积，所以 (GRH) 推出一切交换数域的 Dedekind zeta 函数的 Riemann 假设；这一经典推论开发本身没有陈述。

## 例子

设 \(\chi_{-4}\) 是模 4 的非平凡特征：\(\chi_{-4}(n)=1,0,-1,0\) 对 \(n\equiv1,2,3,0\pmod4\)。它本原且为奇特征，\(L(s,\chi_{-4})=1-3^{-s}+5^{-s}-7^{-s}+\cdots\)。(S4) 断言它在带内的零点都在线上；它的第一个零点约为 \(\tfrac12+6.0209\,i\)，作为比较，\(\zeta\) 的第一个非平凡零点约为 \(\tfrac12+14.1347\,i\)。这两个数值是本书用 mpmath 算的，与任何核验无关。

设 \(\chi_{-3}\) 是模 3 的非平凡特征，\(K=\mathbb Q(\sqrt{-3})\)。比较素数 \(p\) 处的 Euler 因子可得 \(\zeta_K(s)=\zeta(s)L(s,\chi_{-3})\)：\(p\equiv1\pmod3\) 时 \(p\) 分裂，两边都是 \((1-p^{-s})^{-2}\)；\(p\equiv2\pmod3\) 时 \(p\) 惰性，两边都是 \((1-p^{-2s})^{-1}=(1-p^{-s})^{-1}(1+p^{-s})^{-1}\)；\(p=3\) 分歧，两边都是 \((1-3^{-s})^{-1}\)。所以 (S1) 与 (S4) 合起来断言 \(\zeta_K\) 在带内的零点都在临界线上。这就是上面“范围”一段所说的交换域推论的最小例子。

## 证据与范围

### 三层

“这份开发证明了 RH 与 Dirichlet GRH”这句话要分三层来读。

第一层是声称。公告说作者与一个 AI 模型合作找到了证明，并把论证完整地形式化，没有额外假设；发布的只有 Lean 代码，没有证明文本。所以本书一律写“声称的定理”。

第二层是机器检查，全部由他人完成，本书没有复现。据 MIT 的核验记录与社区的报告，全部 175,187 个模块能编译，五个定理的 `#print axioms` 只给出 `propext`、`Classical.choice`、`Quot.sound`（[[print-axioms]]），逐模块的内核重放 \(175{,}187/175{,}187\) 通过，多个独立检查器接受完整导出（[[third-party-build]]、[[independent-checker-results]]）。两种独立实现的陈述比对确认五个定理由解答证成；另有一份机器证明说明 (S4) 与一份一年前独立写成的 GRH 陈述等价。截至 2026-11-22 16:20 UTC，官方内核对完整导出的检查与 `lake comparator` 全流程仍在运行（[[official-kernel-pending]]）。本书自己只认证了末端推导。

第三层是人的理解。没有任何经人审阅的完整书面证明：解析框架有在文中给出证明的文字重构，几何核心只从 Lean 文本重构，七个内部包还没有读完（[[no-human-proof]]、[[internal-packages-overview]]）。

### 两条轴上的状态

机器检查与书面证明分两条轴，各自比较。机器检查一轴是认证 ＞ 第三方核验；书面证明与追踪一轴是文字重构 ＞ 代码审查 ＞ 未追踪（[状态标签与读法](#/statuses)）。一条结论在每条轴上取它所依赖的各步中最弱的一个。

末端推导在机器检查一轴上是认证的，但它以 \((\mathrm{GRH}_{>})\) 为前提，而这条深部陈述只有第三方的机器检查，所以最终定理在这一轴上是第三方核验，这也是本页页头的标签。在书面证明一轴上，末端推导书中给出完整证明，但深部陈述还没有完整的书面证明，所以最终定理是未追踪的 {{status:unverified}}。逐步的状态见[[three-state-summary]]与[[status-by-step]]。为整个开发写好的 comparator 配置需要约 170 GB 以上 内存，没有运行（[[full-development-config]]）；它跑通之后，机器检查一轴可以升为认证，书面证明一轴不受影响。

## 在本问题中的作用

这是全书要解释的终点。[五条最终陈述](#/book/s-statements)一章逐条读这五个定理，[末端推导](#/book/s-endgame)一章证明它们都由 \((\mathrm{GRH}_{>})\) 推出。此后的一切都为 \((\mathrm{GRH}_{>})\) 服务：[解析框架](#/book/part-statement)把它归为[[window-inequality|窗口不等式]]，从[链的记账](#/book/part-chain)到[组装](#/book/part-assembly)的各组讲这条路线怎样声称证明窗口不等式。各层的输入与输出见[[argument-architecture]]。

若 \((\mathrm{GRH}_{>})\) 成立，解析数论中大量“假设 GRH”的经典定理就成为无条件的：[[pnt-arithmetic-progressions|算术级数中的素数计数]]有误差 \(O(x^{1/2}\log^2x)\)，对 \(q\le x\) 一致；实特征在 \((\tfrac12,1)\) 中没有零点，特别是没有[[exceptional-zero-landau-page|例外零点]]；模素数 \(p\) 的最小二次非剩余小于 \(2(\log p)^2\)。开发没有陈述这些推论。

## 常见误区

- 把“声称”读成“已证”。机器检查说的是：在 Lean 的类型论与三条[[standard-axioms|标准公理]]下，这五个陈述有证明项。它不是数学界对证明的认可，也不说明有人读懂了证明（[[what-a-build-establishes]]）。
- 只说 RH。社区博客的联合声明只提黎曼猜想，因为 Mathlib 有 RH 的定义而没有 GRH 的定义；五个定理中有三个是 Dirichlet GRH 的形式。
- 以为五个定理是五条结论。(S1) 与 (S1′) 是同一个命题，(S3) 与 (S4) 经 Euler 因子互相推出，四条陈述又都由 (S2) 推出。独立的内容只有一条。
- 把两条轴混为一谈。第三方的机器检查覆盖了整个开发，但这不说明任何一步有书面证明；末端推导的认证也不延伸到深部陈述。

## 出处

- 公告（alpoge-remark）第 1 页：声称的内容（RH、推广到 GRH、对扩展黎曼猜想的展望、形式化没有额外假设）；第 2 页：只发布 Lean。
- 归档（alpoge-lean-archive）：`src/Main.lean`（五个定理，根命名空间）；`src/Supplements/Kernels/MainTheorems.lean`（`allChi`、`rhOfAll`、`critAll`、`claimAll`）；`src/Development/AutomorphicArithmetic/CharacterBoxes/MainConclusion.lean` 第 10 行（`UpperTheory.FinalTheorems.everyCharacter`）；`src/Development/AutomorphicArithmetic/CharacterBoxes/EveryCharacter.lean`（命题 `UpperTheory.EveryCharacter` 的定义）；`src/Statements.lean`（四个命题的定义）。
- Mathlib（tag v4.33.1）：`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`（`RiemannHypothesis`）、`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`（`DirichletCharacter.LFunction`）。
- 机器检查：MIT 的核验记录（verify-mit-sutherland），2026-11-22 16:20 UTC 的状态；社区仓库的核验笔记（repo-community-notes）；与独立 GRH 陈述的等价：repo-community-issue34、repo-formal-conjectures-grh；以独立陈述为 challenge 的比对：repo-community-pr88。
- 联合声明：社区博客（blog-lean-joint-statement）。
- 本仓库：`lean/Challenge/Endgame.lean`、`lean/Solution/Endgame.lean`、`lean/comparator/endgame.json`（末端推导的认证）；`lean/comparator/full-development.json`（未运行的完整配置）。
- 状态的两条轴：[状态标签与读法](#/statuses)。
- Davenport 2000：本原特征、诱导特征与 Dirichlet L 函数的函数方程；GRH 下算术级数中素数计数的误差。Washington 1997：交换域的 Dedekind zeta 函数分解为 Dirichlet L 函数之积。E. Bach 1990，*Explicit bounds for primality testing and related problems*，Math. Comp. 55：GRH 下最小二次非剩余的界。
- 零点的数值（\(14.1347\)、\(6.0209\)）：本书用 mpmath 的 `zetazero` 与 `dirichlet` 计算。
