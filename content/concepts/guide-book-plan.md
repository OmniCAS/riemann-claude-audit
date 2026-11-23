## 内容

全书由这一章导读、三编正文和附录组成。第一编讲问题本身，第二编讲 2026 年公布的 Lean 形式化及其核验，第三编按那份形式化所走的证明路线逐步展开。三编的关系是单向的：第一编自成一体，不依赖后两编；第三编用到第一编的定义与定理；第二编记录的是证据，不是数学。

### 第一编 问题本身

第一编有十章，按教材的顺序排列。[黎曼 zeta 函数](#/book/p-zeta)一章从 Dirichlet 级数出发，建立 \(\zeta\) 的 Euler 乘积、解析延拓、\(\Gamma\) 函数与函数方程、完备化的 \(\xi\)、平凡零点与 Hadamard 乘积。[黎曼猜想与临界线](#/book/p-statement)一章区分平凡零点与非平凡零点，证明 \(\zeta\) 在 \(\operatorname{Re}s=1\) 上不为零，陈述猜想，并给出零点计数公式与在临界线上数零点用的 Hardy 函数。[素数定理与显式公式](#/book/p-primes)一章从 von Mangoldt 函数与 Chebyshev 函数出发，经分部求和与 Mertens 估计，推出把素数和写成零点和的显式公式及其 Guinand–Weil 形式。

接下来两章讲猜想说明了什么、已经知道什么。[等价形式与推论](#/book/p-equivalents)一章收集素数误差项、Schoenfeld 显式界、Lindelöf 猜想以及 Robin、Li、Nyman–Beurling 与 Weil 的判据。[已知的部分结果](#/book/p-known)一章讲零点无区域、零密度估计、Turán 的幂和方法、临界线上零点的比例与数值验证。

后面四章把问题放进更大的背景。[Dirichlet 特征与 \(L\) 函数](#/book/p-dirichlet)一章建立特征、Gauss 和与 Dirichlet L 函数的 Euler 乘积、函数方程以及在 \(\operatorname{Re}s=1\) 上的非零性；[广义黎曼猜想与算术级数中的素数](#/book/p-grh)一章陈述广义黎曼猜想，并讲无条件的结果：算术级数中的素数定理、可能的例外零点、Siegel、Linnik 与 Gallagher 的定理。[有限域上的类比](#/book/p-function-field)一章讲曲线的 zeta 函数、Hasse–Weil 界与 Weil 猜想，那里类似的陈述已是定理；[历史上的主要思路](#/book/p-approaches)一章概述各条进攻路线及其停下的地方。最后的[复分析与积分变换](#/book/p-tools)一章是工具箱：Mellin 与 Laplace 变换、Perron 公式、移动积分路径、Cauchy 估计与 Landau 关于非负系数的定理。

### 第二编 2026 年的 Lean 证明：事件与核验

[第二编](#/book/part-event)先讲发生了什么、声称的定理是什么，再把五条最终陈述逐条读成数学，然后给出时间线、各方的措辞与争议、全书的状态约定、第三方的机器核验、本书的 comparator 核验与代码的静态审查，最后是来源与版本、代码的规模与结构、读 Lean 陈述所需的背景，以及仍然待解的问题。

### 第三编 这条证明路线

第三编分十部，按证明的逻辑顺序可以概括为五步，每一步把上一步要证的东西归结为更具体的陈述。

第一步是末端推导。由 \(\zeta\) 与 Dirichlet L 函数的函数方程、\(\Gamma\) 因子不为零以及非本原特征多出的 Euler 因子不为零，黎曼猜想与 Dirichlet L 函数的广义黎曼猜想都归结为一条陈述：对每个本原特征 \(\chi\)，\(L(s,\chi)\) 在 \(\operatorname{Re}s>\tfrac12\) 上不为零。第二步是带窗口的 Landau 判据：用平滑的 Chebyshev 函数代替 \(\psi(x)-x\)，只要它的一个带正权的组合在一列任意远的窗口 \([Y,Y^{3/2}]\) 上满足单侧上界 \(\le x^{1/2+\varepsilon}\)，上述非零性就成立。这两步在[第一部 解析框架](#/book/part-statement)。

第三步是算术引擎：在整数上模仿有限域上的 Stepanov 方法，把“可除性不超过大小”写成格的斜率不等式，七个不等式在链长约为 \(\sqrt x\) 时平衡，从而给出窗口上的上界。它的模型在[第二部 思想来源](#/book/part-origins)，记账在[第三部](#/book/part-chain)，所需的辅助素数与宿主域在[第八部](#/book/part-host)，最后的组装在[第九部](#/book/part-assembly)。第四步是由 theta 提升得到的格族：在定号酉群之间作约 \(\sqrt x\) 次 theta 提升，得到满足七个不等式的格数据；惰性素数处的增益与损失在[第四部](#/book/part-inert)，高度、余体积与框架定理在[第五部](#/book/part-archimedean)，seesaw 恒等式与整结构在[第七部](#/book/part-seesaw)。第五步是算术输入：Tate–Shafarevich 群的窗口界、Galois 表示与局部–整体相容性在[第六部](#/book/part-galois)，形式化中自己证明的一批文献定理在[第十部](#/book/part-literature)。

这五步的核验程度不同。第一步的 Lean 推导经本书的 comparator 认证；第二、三步有完整的文字论证，出自未经审阅的重构；第四步只有从 Lean 代码读出的重构，其中有几个内部包还没有读完；第五步还没有人追踪到代码。线性的排列也是一种简化：Tate–Shafarevich 群的窗口界在论证中进入两次，第十部的文献定理同时供给第四至七部。第三编的每一部开头先讲本部需要的背景。

### 附录

附录收集核对时要用的材料：结果与 Lean 锚点、各份重构文本的逐步对照、十条找不到文献的陈述，以及尚未读完的内部包。

## 例子

一个实部大于 \(\tfrac12\) 的零点在三编中各出现一次，可以作为全书的一条线索。设 \(\zeta\) 有零点 \(\rho=0.6+100i\)。在第一编的显式公式中，平滑的 Chebyshev 函数 \(G(x)=\sum_{n\le x}\Lambda(n)(x/n-1)-x\log x+(1+\gamma)x\) 满足
\[
G(x)=\log2\pi+\sum_{\rho}\frac{x^{\rho}}{\rho(1-\rho)}-\sum_{k\ge1}\frac{x^{-2k}}{2k(2k+1)},
\]
零点和绝对收敛。\(\rho\) 与它的共轭贡献 \(2\operatorname{Re}\bigl(x^{\rho}/(\rho(1-\rho))\bigr)\)，振幅是 \(2x^{0.6}/|\rho(1-\rho)|\approx2.0\cdot10^{-4}\,x^{0.6}\)。如果其余零点都在临界线上，它们的贡献合计不超过 \(\sqrt x\sum_\rho|\rho|^{-2}=(2+\gamma-\log4\pi)\sqrt x\approx0.0462\sqrt x\)。两者之比约为 \(4.33\cdot10^{-3}\,x^{0.1}\)，在 \(x\approx4.3\cdot10^{23}\) 处超过 \(1\)。所以这样的零点在一切数值表里都看不出来，但在足够大的 \(x\) 上会让 \(G(x)\) 正负两侧都超过 \(x^{1/2+\varepsilon}\)。

在第二编中，排除这样的零点正是最终陈述之一：\(L(s,\chi)\) 在 \(\operatorname{Re}s>\tfrac12\) 上不为零，\(\chi\) 取模 \(1\) 的平凡特征时 \(L(s,\chi)=\zeta(s)\)。在第三编中，第二步说明，只要对一列任意远的窗口 \([Y,Y^{3/2}]\) 证明 \(G\) 在整个窗口上的单侧上界 \(G(x)\le x^{1/2+\varepsilon}\)（\(\varepsilon<0.1\)），这个零点就被排除了；第三至第五步的任务就是对实际构造的数据证明这个上界。

## 在本问题中的作用

全书的组织反映了问题的逻辑结构。黎曼猜想本身与它的经典理论在[第一编](#/book/part-problem)，那里的结果都是标准文献中的定理。2026 年的形式化声称从一条深部陈述推出黎曼猜想，并给出这条深部陈述的证明；[第二编](#/book/part-event)说明这一声称的陈述是否忠实、机器检查到了哪里，[第三编](#/book/part-statement)按证明路线说明它的数学是什么、哪些步骤已有文字论证。读者可以只读第一编，也可以按[[guide-how-to-read]]中的路径跳到后两编。

## 出处

- 三编的划分与第一编各章的内容：本书的目录。
- 五步的划分与各步所在的部：各份重构共同的路线，以 Adriazola 的端到端重构（paper-adriazola-route）§1.2 的概述为准；各步的核验程度见同文 §1.3 与 §10–11，以及[核验状态的约定](#/book/g-reading)。
- 例子中的公式：Davenport 2000（davenport-2000）的显式公式；常数 \(\sum_\rho|\rho|^{-2}=2+\gamma-\log4\pi\)（在黎曼猜想之下）由 Hadamard 乘积推出，见 Davenport 2000；数值用 mpmath 1.3.0 计算。
