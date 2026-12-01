## 陈述

记 \(\zeta\) 为[[riemann-zeta-function|黎曼 zeta 函数]]，\(L(s,\chi)\) 为模 \(N\ge1\) 的 Dirichlet 特征 \(\chi\) 的 [[dirichlet-l-function|\(L\) 函数]]在 \(\mathbb C\) 上的延拓（本原与否均可）。所钉提交上的形式化以五个定理结束，它们声称的是下面四条陈述（[[endgame-reduction]]）：

- (S1) 对每个 \(s\in\mathbb C\)：若 \(\zeta(s)=0\)，\(s\notin\{-2,-4,\dots\}\)，\(s\neq1\)，则 \(\operatorname{Re}s=\tfrac12\)。
- (S2) 对每个 \(N\ge1\)、模 \(N\) 的每个特征 \(\chi\) 与每个 \(\operatorname{Re}s>\tfrac12\) 的 \(s\)：若 \(\chi\) 非主或 \(s\neq1\)，则 \(L(s,\chi)\neq0\)。
- (S3) 对每个 \(N\ge1\) 与模 \(N\) 的每个特征 \(\chi\)：若 \(0<\operatorname{Re}s<1\) 且 \(L(s,\chi)=0\)，则 \(\operatorname{Re}s=\tfrac12\)。
- (S4) 同 (S3)，只对本原特征。

(S1) 是[[riemann-hypothesis|黎曼猜想]]，Mathlib 的 `RiemannHypothesis`；它出现两次，是两个陈述按定义相同的定理。(S2) 与 (S3) 是 Dirichlet \(L\) 函数的[[grh-dirichlet|广义黎曼猜想]]的半平面形式与临界线形式。四条陈述的 Lean 原文与逐项读法在[五条最终陈述](#/book/s-statements)一章。

(S1)、(S3)、(S4) 都由 (S2) 经函数方程推出，这一推导是经典的，[[endgame-reduction]]给出完整证明。所以声称的定理的全部深度在 (S2)，路线其余部分声称证明的就是它：(S2) 是[[one-sided-criterion]]的推论 3，单侧判据把它归结为[[one-sided-bound]]，单侧界又由[[main-inequality]]推出。

准确的说法是：这份形式化通过了他人的机器检查；数学论证尚无经同行审阅的书面证明（[[community-checks]]、[[no-human-proof]]）。

### 声称与现状

证明只以 Lean 代码的形式给出：建立在 Mathlib 之上，只用三条公理 `propext`、`Classical.choice`、`Quot.sound`（[[standard-axioms]]）。最初公布的是一份不附书面证明的归档（2026 年 11 月 20 日）；本书所讲的代码是其后的重写（[[three-editions]]）。证明只通过了机器检查，没有数学家通读过，也没有附带论文。

### 范围

陈述只涉及 \(\zeta\) 与 Dirichlet \(L\) 函数，不涉及一般数域的 Dedekind zeta 函数、Hecke \(L\) 函数或一般的自守 \(L\) 函数；公告对[[extended-riemann-hypothesis|扩展黎曼猜想]]只是展望。交换数域是例外：类域论把它的 Dedekind zeta 函数分解为 Dirichlet \(L\) 函数之积，所以 (S1) 与 (S4) 推出一切交换数域的 Dedekind zeta 函数的黎曼猜想；这一经典推论在形式化中没有陈述。

## 例子

设 \(\chi_{-3}\) 是模 \(3\) 的非主特征，\(K=\mathbb Q(\sqrt{-3})\)。比较素数 \(p\) 处的 Euler 因子可得 \(\zeta_K(s)=\zeta(s)L(s,\chi_{-3})\)：\(p\equiv1\pmod3\) 时 \(p\) 分裂，两边都是 \((1-p^{-s})^{-2}\)；\(p\equiv2\pmod3\) 时 \(p\) 惰性，两边都是 \((1-p^{-2s})^{-1}=(1-p^{-s})^{-1}(1+p^{-s})^{-1}\)；\(p=3\) 分歧，两边都是 \((1-3^{-s})^{-1}\)。所以 (S1) 与 (S4)（取 \(N=1\) 与 \(N=3\)）合起来断言 \(\zeta_K\) 在临界带内的零点都在临界线上。这是上面“范围”一段所说的交换域推论的最小例子。

再看一个具体的零点：模 \(4\) 的非主特征 \(\chi_{-4}\) 本原且为奇特征，\(L(s,\chi_{-4})=1-3^{-s}+5^{-s}-\cdots\) 的第一个零点约为 \(\tfrac12+6.0209\,i\)，(S4) 断言它与其余带内零点都在线上；作为比较，\(\zeta\) 的第一个非平凡零点约为 \(\tfrac12+14.1347\,i\)。

## 在本问题中的作用

这是全书要解释的终点。若 (S2) 成立，解析数论中大量以广义黎曼猜想为前提的经典定理就成为无条件的：[[pnt-arithmetic-progressions|算术级数中的素数计数]]有误差 \(O(x^{1/2}\log^2x)\)，对 \(q\le x\) 一致；实特征在 \((\tfrac12,1)\) 中没有零点，特别是没有[[exceptional-zero-landau-page|例外零点]]；模素数 \(p\) 的最小二次非剩余小于 \(2(\log p)^2\)。形式化没有陈述这些推论。

## 出处

- Lean，在提交 `72fead10` 处对照：`Main.lean`（五个定理）、`Statements.lean`（四个定义）、`New/Main.lean`、`New/Reduction/OneSidedBound.lean`（`New.grh`）。
- 重写版的仓库说明：repo-grh-lean，`README.md`（“Status”一节：只通过了机器检查，没有数学家通读，没有论文）与 `grh/README.md`（只用三条公理；是原始证明的较短重写）。
- 公告：alpoge-remark 第 1 页（与一个 AI 模型合作找到证明的声称、推广到 Dirichlet \(L\) 函数的 GRH、形式化不带任何假设、对扩展黎曼猜想的展望）、脚注 1（原始归档的分卷）与第 2 页（只发布 Lean 代码）。
- Liu，*The Rhythm of Primes*，§1.1（第 3 页，定理 1.1、1.2）、§1.4（第 6 页）。
- Davenport 2000：本原特征、诱导特征与函数方程；GRH 下算术级数中素数计数的误差。Washington 1997：交换域的 Dedekind zeta 函数分解为 Dirichlet \(L\) 函数之积。E. Bach 1990（Math. Comp. 55）：GRH 下最小二次非剩余的界。
- 零点的数值：Edwards 1974（\(\zeta\)）；\(L(s,\chi_{-4})\) 的零点用双精度计算。
