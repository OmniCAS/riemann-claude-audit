## 陈述

**黎曼猜想（RH）。** [[riemann-zeta-function|黎曼 \(\zeta\) 函数]]的每个非平凡零点，即每个满足 \(0<\operatorname{Re}\rho<1\) 的零点 \(\rho\)，都在临界线 \(\operatorname{Re}\rho=\tfrac12\) 上。

在经典文献中这是一个公开问题 {{status:unverified}}。本站讨论的开发声称在 Lean 中证明了它；这一声称的核验现状见下面"在本问题中的作用"，最终定理的状态是第三方核验 {{status:third-party}}。

**等价形式。** 下面每一条都与 RH 等价，等价性都是经典的，不依赖这份开发。

1. **右半平面形式。** 对一切 \(\operatorname{Re}s>\tfrac12\)、\(s\neq1\)，\(\zeta(s)\neq0\)。由函数方程，零点关于 \(\operatorname{Re}s=\tfrac12\) 对称，所以右半带没有零点就够了（[[critical-strip-line]]、[[rh-from-right-half-plane]]）。
2. **Mathlib 的形式。** 对一切 \(s\in\mathbb C\)：若 \(\zeta(s)=0\)、\(s\notin\{-2,-4,\dots\}\)、\(s\neq1\)，则 \(\operatorname{Re}s=\tfrac12\)。它与经典形式等价，因为带外的零点只有[[trivial-zeros|平凡零点]]（[[mathlib-riemann-hypothesis]]）。
\(3. **\xi\) 的形式。** \(\Xi(t)=\xi(\tfrac12+it)\) 是实变量 \(t\) 的偶整函数，在实轴上取实值；RH 等价于 \(\Xi\) 的零点全是实数（[[completed-zeta]]）。
4. **素数的误差项。** 对每个 \(\varepsilon>0\)，\(\psi(x)=\sum_{n\le x}\Lambda(n)=x+O_\varepsilon(x^{1/2+\varepsilon})\)。更精确地，RH 推出 \(\psi(x)=x+O(\sqrt x\log^2x)\) 与 \(\pi(x)=\operatorname{li}(x)+O(\sqrt x\log x)\)（[[rh-and-prime-error]]）。
5. **平滑的误差项。** 对每个 \(\varepsilon>0\)，\(G(x)=O_\varepsilon(x^{1/2+\varepsilon})\)，\(G\) 是第一部的[[smoothed-chebyshev-functions|平滑 Chebyshev 函数]]。
6. **Möbius 函数。** 对每个 \(\varepsilon>0\)，\(\sum_{n\le x}\mu(n)=O_\varepsilon(x^{1/2+\varepsilon})\)。

**形式 4 的证明梗概。** 方向"RH \(\Rightarrow\) 误差界"：显式公式 \(\psi(x)=x-\sum_\rho x^\rho/\rho+O(\log x)\)（截断到 \(|\operatorname{Im}\rho|\le T\) 并控制余项），每项 \(|x^\rho|=\sqrt x\)，零点个数按 \(T\log T\) 增长，取 \(T\approx x\) 得 \(O(\sqrt x\log^2x)\)（[[explicit-formula]]）。方向"误差界 \(\Rightarrow\) RH"：对 \(\operatorname{Re}s>1\)，
\[
\int_1^\infty\bigl(\psi(x)-x\bigr)x^{-s-1}\,dx=-\frac{\zeta'(s)}{s\,\zeta(s)}-\frac1{s-1},
\]
若 \(\psi(x)-x=O(x^{1/2+\varepsilon})\)，左边的积分对 \(\operatorname{Re}s>\tfrac12+\varepsilon\) 收敛并全纯，右边因而在那里没有极点，\(\zeta\) 没有零点。这一方向只用到误差的**大小**；第一部的出发点是：只要单侧的上界，而且只要在一列窗口上成立（[[windowed-landau-criterion]]）。

**形式 3 与形式 6 的理由。** 由 \(\xi(\bar s)=\overline{\xi(s)}\) 与 \(\xi(1-s)=\xi(s)\)，\(\Xi(t)=\xi(\tfrac12+it)\) 满足 \(\Xi(-t)=\Xi(t)\) 与 \(\overline{\Xi(t)}=\Xi(\bar t)\)；零点 \(\rho=\tfrac12+i\gamma\) 对应 \(\Xi(\gamma)=0\)，\(\operatorname{Re}\rho=\tfrac12\) 正是 \(\gamma\) 为实数。形式 6：\(\sum_n\mu(n)n^{-s}=1/\zeta(s)\)（\(\operatorname{Re}s>1\)），若 \(M(x)=\sum_{n\le x}\mu(n)=O(x^{1/2+\varepsilon})\)，分部求和使这个级数在 \(\operatorname{Re}s>\tfrac12+\varepsilon\) 上收敛，\(1/\zeta\) 在那里全纯，\(\zeta\) 没有零点；反方向要用 RH 下 \(1/\zeta\) 在竖直方向的增长界。

**RH 推出什么。** 除了上面的误差项，RH 还推出：Lindelöf 猜想 \(\zeta(\tfrac12+it)\ll|t|^\varepsilon\)；相邻素数之差 \(p_{n+1}-p_n=O(\sqrt{p_n}\log p_n)\)；零点个数公式中误差项 \(S(T)\) 的界改进到 \(O(\log T/\log\log T)\)。Dirichlet L 函数的 GRH 推出的更多：例如最小的二次非剩余是 \(O(\log^2q)\)，Miller–Rabin 素性检验可以确定化。大量文献以"假设 RH"或"假设 GRH"为前提，所以一个被接受的证明会同时把这些结果变成无条件的。

**历史位置。** 猜想出自 1859 年的论文，同一篇论文给出了延拓、函数方程与显式公式的雏形。它在 1900 年被列为二十三个问题中的第八个（与 Goldbach 猜想、孪生素数问题并列），2000 年被列为七个千禧年问题之一。

**已知的部分结果。** 临界线上有无穷多个零点，并且占全部非平凡零点的正比例（已知超过五分之二）；虚部不超过 \(3\cdot10^{12}\) 的全部非平凡零点都在临界线上（数值验证）；无零点区域只有 \(\sigma>1-c/\log(|t|+2)\) 一类的形式，宽度趋于零（[[zero-free-region-zeta]]）；零点在 \(\operatorname{Re}s>\sigma\) 中所占的比例由零密度估计控制（[[zero-density-estimates]]）。这些都远不足以推出 RH。

## 直观理解

**零点就是素数分布的振荡。** 显式公式把 \(\psi(x)-x\) 写成 \(-\sum_\rho x^\rho/\rho\)：每对共轭零点 \(\beta\pm i\gamma\) 贡献一个振幅约为 \(x^\beta\)、频率为 \(\gamma\)（对 \(\log x\) 而言）的振荡。RH 说所有振幅都恰好是 \(\sqrt x\)：素数的分布偏离 \(x\) 的程度，与 \(x\) 次独立的抛硬币偏离均值的程度一样。零点关于临界线对称，所以"全在线上"是对称性允许的最小振幅：线外的零点总是成对出现，其中一个的实部大于 \(\tfrac12\)。

**函数域的类比已经成立。** 对有限域 \(\mathbb F_q\) 上的曲线，\(\zeta\) 函数的零点都在"临界线"上，这是一个定理（[[weil-conjectures]]、[[hasse-weil-bound]]）。它的一个初等证明是 [[stepanov-method|Stepanov 方法]]：构造一个在所有有理点上消失到 \(M\) 阶的辅助函数，两种误差在 \(M\approx\sqrt q\) 处平衡，指数 \(\tfrac12\) 由此而来。这份开发声称把这一机制搬到整数上：用 \(m\) 次 theta 提升组成的链代替重数，链长 \(m\approx\sqrt x\)（[[iterated-lifts-multiplicity-idea]]）{{status:unverified}}。

**随机模型。** 把 \(\mu(n)\) 想成独立的 \(\pm1\)（在无平方因子的 \(n\) 上），部分和 \(M(x)\) 就像 \(x\) 步随机游走，典型大小是 \(\sqrt x\)。形式 6 说 Möbius 函数的抵消至少和随机情形一样好（差一个 \(x^\varepsilon\)）。这一模型不是证明，但解释了为什么指数恰好是 \(\tfrac12\)：任何系统性的偏差都会对应一个实部大于 \(\tfrac12\) 的零点。

**为什么难。** 在 \(\operatorname{Re}s>1\) 上，Euler 乘积直接给出无零点；在 \(\operatorname{Re}s=1\) 上，需要一个巧妙的正性论证；越往临界线靠近，乘积越不收敛，已知方法给出的无零点区域宽度都趋于零。素数和的上界（Chebyshev 型的"可除性不超过大小"）一直只能达到常数精度（[[divisibility-versus-size]]）。另一种设想是把零点的纵坐标看作某个自伴算子的本征值，这样它们自动是实数；零点间距的统计在数值上与随机厄米矩阵的本征值高度一致。这些图景都还没有变成证明。

## 例子

**素数计数的误差。** 用 \(n\le100\) 的素数幂直接相加，\(\psi(100)\approx94.045\)，误差 \(\psi(100)-100\approx-5.95\)。在 RH 下有显式的界：当 \(x\ge73.2\) 时 \(|\psi(x)-x|<\tfrac1{8\pi}\sqrt x\log^2x\)（[[schoenfeld-bounds]]）；在 \(x=100\) 处右边是 \(\tfrac1{8\pi}\cdot10\cdot(4.605)^2\approx8.44\)。在 \(x=10^4\) 处，\(\psi(10^4)\approx10013.40\)，误差 \(13.40\)，界是 \(337.5\)。数据与 RH 相容；这是验算，不是证明。

**Möbius 和。** 本站计算：\(M(10)=-1\)，\(M(100)=1\)，\(M(1000)=2\)，\(M(10^4)=-23\)，\(M(10^5)=-48\)，\(M(10^6)=212\)；对应的 \(\sqrt x\) 是 3.2、10、31.6、100、316、1000。部分和一直停在 \(\sqrt x\) 以内，符号无规律，与随机模型相符（形式 6）。

**函数域上的同一个陈述。** 有限域 \(\mathbb F_5\) 上的椭圆曲线 \(E:\ y^2=x^3+x+1\)。逐个代入 \(x=0,1,2,3,4\)，右边模 5 是 \(1,3,1,1,4\)；模 5 的平方剩余是 \(\{1,4\}\)，所以每个 \(1\) 或 \(4\) 给出两个 \(y\)，\(3\) 给出零个。仿射点 8 个，加上无穷远点，\(N=9\)。令 \(a=q+1-N=-3\)，\(E\) 的 \(\zeta\) 函数的分子是 \(1-aT+qT^2=1+3T+5T^2\)，根为 \(T=\tfrac{-3\pm i\sqrt{11}}{10}\)，\(|T|=\sqrt{20}/10=5^{-1/2}\)。写成 \(T=5^{-s}\)，就是 \(\operatorname{Re}s=\tfrac12\)：这条曲线的"黎曼猜想"成立，等价于 \(|N-q-1|=3\le2\sqrt5\approx4.47\)（[[hasse-weil-bound]]）。

**平滑函数 \(G\)。** 本站用 \(2\cdot10^6\) 以内的素数计算：
\[
G(10^4)\approx1.749,\quad G(10^5)\approx3.671,\quad G(10^6)\approx11.040,\quad G(2\cdot10^6)\approx-12.268 .
\]
在 RH 下 \(|G(x)-\log2\pi|\le0.0462\sqrt x+O(x^{-2})\)，\(\log2\pi\approx1.838\)，四个点的界分别约为 4.6、14.6、46.2、65.3；实际偏差 0.09、1.83、9.20、14.11 都远在界内（[[hadamard-product]] 中有常数 0.0462 的来历）。

**一个线外零点会怎样。** 设有零点 \(\rho=0.6+100i\)。它与共轭零点在 \(G\) 中贡献 \(2\operatorname{Re}\bigl(x^\rho/(\rho(1-\rho))\bigr)\)，振幅约为 \(2x^{0.6}/|\rho|^2\approx2x^{0.6}/10^4\)，而线上零点的振幅之和不超过 \(0.0462\sqrt x\)。两者之比约为 \(4.3\cdot10^{-3}\,x^{0.1}\)，在 \(x\approx10^{24}\) 时超过 1，此后线外零点的振荡占主导。所以线外零点在小范围的数值里可能看不出来，但在足够大的 \(x\) 上一定会让 \(G\) 突破 \(x^{1/2+\varepsilon}\)；带窗口的判据说，只要在每个足够远的窗口 \([Y,Y^{3/2}]\) 中都看得见这一突破，就足以把它排除。

![Hardy 函数的图像](figures/hardy-z.svg)

*图：Hardy 函数 \(Z(t)=e^{i\vartheta(t)}\zeta(\tfrac12+it)\) 是实值函数，它的每次变号是临界线上的一个零点；橙点是前十个零点。高度 1000 以下的全部 649 个零点都这样数出，并与另一种方法数出的带内零点个数相符，见[计算一栏](#/computations?at=zeta-zeros-1000)。*

## 在本问题中的作用

**最终陈述 (S1) 就是 RH。** 开发的第一个最终定理 `riemannHypothesis` 的类型是 Mathlib 的 `RiemannHypothesis`，即上面的形式 2；名字没有被遮蔽 {{status:code-review}}（[[final-statement-rh]]、[[mathlib-riemann-hypothesis]]）。所以"开发声称的 RH"与经典的 RH 是同一个数学命题，等价性是经典的。

**推导链。** 开发只证明一条深部陈述：对每个本原特征 \(\psi\) 与 \(\operatorname{Re}s>\tfrac12\)，\(L(s,\psi)\neq0\)（[[zf-statement]]），再推到一切特征（[[zf-implies-zf-star]]、[[deep-statement-every-character]]）。取模 1 的特征得到 \(\zeta\) 的右半平面形式（形式 1），再用函数方程反射得到 RH。这最后一段（[[endgame-reduction]]）本站用 comparator 核验过 {{status:certified}}；它把深部陈述当作假设，不检查深部陈述本身。

**深部陈述怎样被归约。** 第一部用带窗口的 Landau 判据把深部陈述归为一个窗口不等式：对每个小 \(\varepsilon\)，加权平滑函数 \(G_\Lambda\) 在一列窗口 \([Y,Y^{3/2}]\) 上满足 \(G_\Lambda(x)\le x^{1/2+C\varepsilon}\)（[[window-inequality]]、[[main-theorem-analytic]]）。这一归约由主线论文在文中证明 {{status:paper}}。第三至第九部的任务是对实际构造的数据证明窗口不等式；其中几何核心的大部分只有从 Lean 文本的重构，若干内部包尚未读完 {{status:unverified}}。

**\(\zeta\) 不是单独处理的。** 在开发的论证中，每个[[level|层级]]都含平凡特征，加权函数 \(G_\Lambda\) 的第一项就是 \(\zeta\) 的 \(G\)（[[weighted-g-lambda]]）{{status:code-review}}。所以对任何一个本原特征 \(\psi\) 证明窗口不等式，都同时控制了 \(\zeta\)；RH 与 Dirichlet L 函数的 GRH 由同一个论证给出，RH 只是模 1 的情形。

**各环节的状态一览。**

| 环节 | 内容 | 状态 |
|---|---|---|
| (S1) 的陈述 | Mathlib 的 `RiemannHypothesis` 与经典 RH 等价，名字未被遮蔽 | {{status:code-review}} |
| 末端推导 | (ZF*) 推出 (S1)–(S4) | {{status:certified}} |
| 解析框架 | 窗口不等式推出 (ZF)，(ZF) 推出 (ZF*) | {{status:paper}} |
| 窗口不等式 | 链的记账、有限位与阿基米德侧、\(\text{Ш}\) 窗口界、宿主域 | {{status:unverified}} |
| 整个 Lean 证明 | 全部模块的构建与内核重放 | {{status:third-party}} |

表中"纸面"一行指主线论文在文中给出的证明；"未核验"一行指几何核心只有从 Lean 文本的重构、若干内部包尚未读完。

**状态。** 一条结论的标签取它依赖的各步中最弱的一个。深部陈述在归档中有 Lean 证明，全部模块的构建与内核重放由第三方报告通过 {{status:third-party}}；本站引用的 MIT 核验记录中，官方内核对完整导出的检查与 comparator 全流程仍在运行（[[official-kernel-pending]]）{{status:unverified}}。所以 (S1) 的状态是第三方核验（[[claimed-theorem]]）。没有经人审阅的完整书面证明；主线论文是 AI 起草、未经审阅的重构。本书的目的不是宣布结论，而是把这条声称的证明讲清楚：每一步说什么、为什么成立、核验到哪里。

**与 GRH 的关系。** 开发的后三条最终陈述是 Dirichlet L 函数的广义黎曼猜想（[[grh-dirichlet]]）；模 1 的情形就是 RH。Dedekind \(\zeta\) 函数与一般自守 \(L\) 函数的猜想不在陈述范围内（[[extended-riemann-hypothesis]]）。

## 常见误区

- **把"声称"读成定论。** 这份开发给出的是一个声称的证明：Lean 中的定理由第三方报告通过检查，但本站只认证了末端推导，深部的数学还没有人完整读懂。在这种状态下，RH 不能被当作已有公认证明的定理引用。
- **把数值验证当证明。** \(3\cdot10^{12}\) 以下的零点都在线上，但如上面的例子所示，线外零点的影响可能要到极大的 \(x\) 才显现。
- **RH 包含零点是单的。** 不包含。零点都是单零点是另一个猜想；RH 只关心位置。
- **以为 Mathlib 的 RH 比经典的弱。** 两者等价：多出的条件只排除平凡零点与 \(s=1\)，而 \(\zeta(1)\) 的约定值不为零。
- **误差项写成 \(O(\sqrt x)\)。** RH 给出的是 \(O(\sqrt x\log^2x)\)，等价形式需要 \(x^{1/2+\varepsilon}\) 或对数因子；\(\psi(x)-x\) 无穷多次超过 \(c\sqrt x\log\log\log x\)，所以 \(O(\sqrt x)\) 是错的。
- **RH 与 GRH、扩展黎曼猜想混为一谈。** 它们是逐级更强的陈述；开发声称的是 RH 与 Dirichlet L 函数的 GRH。
- **以为形式陈述必然忠实。** 一个漏掉平凡零点的"RH"是假命题，一个把 \(\operatorname{Re}s=\tfrac12\) 写成自然数除法的"RH"会变成别的命题。Lean 内核只保证证明项的类型是给定的常量；这个常量是不是 RH，要靠人读（[[statement-faithfulness]]、[[mathlib-riemann-hypothesis]]）。

## 出处

\(- B\). Riemann, Ueber die Anzahl der Primzahlen unter einer gegebenen Grösse, Monatsber. Berlin. Akad. 1859（原始的猜想）。
- Titchmarsh 1986（*The Theory of the Riemann Zeta-Function*）、Davenport 2000、H. M. Edwards, *Riemann's Zeta Function*（Edwards 1974）：等价形式、显式公式、已知结果。
\(- H\). von Koch, Acta Math. 24 (1901)：RH 下 \(\pi(x)=\operatorname{li}(x)+O(\sqrt x\log x)\)。
\(- L\). Schoenfeld, Math. Comp. 30 (1976)：RH 下 \(|\psi(x)-x|<\tfrac1{8\pi}\sqrt x\log^2x\)（\(x\ge73.2\)）。
\(- G\). H. Hardy 1914（临界线上有无穷多个零点）；A. Selberg 1942（正比例）；J. B. Conrey, J. reine angew. Math. 399 (1989)（超过五分之二）；D. Platt, T. Trudgian, Bull. London Math. Soc. 53 (2021)（高度 \(3\cdot10^{12}\) 以下的验证）；J. E. Littlewood 1912（Möbius 和的等价形式）与 1914（\(\psi(x)-x=\Omega_\pm(\sqrt x\log\log\log x)\)）；H. Cramér 1920（RH 下素数间隔）；N. C. Ankeny 1952 与 G. L. Miller 1976（GRH 下的二次非剩余与素性检验）；H. L. Montgomery 1973（零点间距的统计）。
- 有限域上椭圆曲线的点数与 Möbius 和：本站计算（计算，不是证明）。
\(- E\). Bombieri, Problems of the Millennium: the Riemann Hypothesis, Clay Mathematics Institute, 2000（问题的官方陈述）。
- Mathlib（提交 `0df444a360eaa60ab8c11dca51a86af692955474`）：`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`（`RiemannHypothesis`）。
- 主线论文（paper-adriazola-route）§1.1（Result 1）、§1.3（现状）、§2.6（数值图）、§11（内部包）。
- MIT 的核验记录（verify-mit-sutherland）；社区仓库 NOTES（repo-community-notes）。
- \(\psi\) 与 \(G\) 的数值：本站计算（计算，不是证明）。
- 本仓库：`lean/Solution/Endgame.lean`、`lean/comparator/endgame.json`。
