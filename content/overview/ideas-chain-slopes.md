在有限域上，Stepanov 构造一个在所有有理点上消失到高阶的辅助函数，再用“零点个数不超过次数”给点数一个上界；重数 \(M\approx\sqrt q\) 时两项误差平衡，误差恰好是 \(\sqrt q\) 量级（[Stepanov：用重数换精度](#/ideas-stepanov)）。整数上没有求导，一个数不能凭空在 \(p\) 处多消失几阶。这条路线声称：一条约 \(\sqrt x\) 次的 theta 提升链可以扮演重数，Bost 斜率不等式扮演“零点对极点”，同样的平衡给出指数 \(\tfrac12\) {{status:statement}}。

## 逐项对照

各份重构给出的对照基本相同：

| 有限域上的 Stepanov | 整数上的路线 |
|---|---|
| Riemann–Roch 空间中的辅助函数 | 自守形式的格与周期配对 |
| 在每个有理点消失到 \(M\) 阶 | \(m\) 次提升，每次在每个惰性素数处带来同样的可除性 |
| 零点个数不超过极点个数 | 斜率不等式，即乘积公式 |
| 对有限域的一切有限扩张取上界 | 沿 2 幂分圆塔取宿主域 |
| 只需要上界 | 单侧、带窗口的 Landau 判据 |
| 误差约 \(q/M+M\)，\(M\approx\sqrt q\) | 误差约 \(x/m+m\)，\(m\approx\sqrt x\) |

左列是经典的定理与证明 {{status:classical}}。右列中，链长条件、斜率不等式与判据在开发中都有确切的形式；第二行的数学内容——每次提升真的带来可除性——只从 Lean 文本重构 {{status:statement}}。

## 一次提升，一条链

设 \(E/F\) 是 CM 扩张，\(V\) 是在每个实位处正定的 Hermite 空间。全定号酉群 \(U(V)\) 的自守形式就是一个格的亏格中有限个类 \([L_1],\dots,[L_r]\) 上的函数（[[automorphic-forms-definite-unitary]]），两个这样的群之间的 theta 提升是一个有限和
\[
f\longmapsto\Bigl(L'\mapsto\sum_{i=1}^r\frac{f(L_i)\,\theta(L_i,L')}{|\mathrm{Aut}(L_i)|}\Bigr),
\]
权重 \(1/|\mathrm{Aut}(L_i)|\) 就是 Siegel 质量公式中的权 {{status:classical}}。在这条路线里，核 \(\theta(L_i,L')\) 取 theta 级数在原点处的导数，所以一次提升是格之间的一个矩阵，矩阵元是有算术意义的数（[[iterated-theta-lifts]]）。

把 \(m\) 次提升复合起来，矩阵相乘：若每次提升在某个子格上被 \(p^e\) 整除，复合就被 \(p^{me}\) 整除，可除的指数相加；阿基米德的大小取对数后也相加。链把增益与代价都乘以 \(m\)，而链两端格的大小只付一次。这就是“链长扮演消失阶”的含义（[[iterated-lifts-multiplicity-idea]]）{{status:reconstruction}}。

朴素的办法不行：把辅助多项式升到 \(m\) 次方，次数与消失阶同比例增长，Chebyshev 型界的常数不动。Stepanov 在有限域上的诀窍是 Frobenius，它让消失的阶由空间的维数付账，而不是由次数付账。整数上的替代品必须以低于提高次数的代价提高消失阶，链就是为此设计的 {{status:reconstruction}}。

## 零点对极点：斜率不等式

有限域上的论证以“辅助函数的零点个数不超过极点个数”收尾。格上的对应是 [[bost-slope-inequality|Bost 斜率不等式]]：若 \(\varphi\colon E\to F\) 是 Euclid 格之间的单射，则
\[
\hat\mu_{\max}(\bar E)\le\hat\mu_{\max}(\bar F)+\log\|\varphi\|
\]
（[[bost-slope-inequality]]）{{status:classical}}。秩为 1 时它就是“非零整数 \(k\) 满足 \(|k|\ge1\)”；若再知道 \(p^e\mid k\)，有限位的贡献进入映射的高度，得到 \(e\log p\le\log|k|\)，即可除性不超过大小。按消失阶的滤过逐层使用这个不等式，就是超越论中“零点数不超过极点数”的形式（[[bost-slope-idea]]）。

单个映射只控制目标格的最大斜率，而路线需要的是平均斜率；所以要用许多近乎正交的映射，经由框架定理控制平均斜率（[[frame-theorem]]、[[near-orthogonality-theorem-s]]）{{status:reconstruction}}。经典的不等式在[格的斜率与 Bost 斜率不等式](#/book/o-slopes)一章，框架定理在[近正交与框架定理](#/book/a-frame)一章。

## 平衡给出二分之一

链的记账把误差除以样本的总权重后写成四种形状（[[three-error-shapes]]）：\(x/m\) 来自链两端格的大小，它只付一次，而增益收了 \(m\) 次；\(mx^{c\varepsilon}\) 是每次提升自己的预算，随 \(m\) 累加；\(xm/k\) 来自辅助参数 \(k\)，取 \(k\ge xm\) 即有界；第四种 \(kx^{c\varepsilon}/(nN_T)\) 由 \(k\) 的上界控制在 \(x^{1/2+O(\varepsilon)}\) 以内 {{status:reconstruction}}。\(x/m+m\) 在 \(m=\sqrt x\) 处取最小值 \(2\sqrt x\)：取 \(x=10^6\)，\(m=10^3\) 时是 2000，\(m=10^2\) 或 \(m=10^4\) 时都是 10100。误差于是是 \(x^{1/2+O(\varepsilon)}\)，再经[[windowed-landau-criterion|带窗口的 Landau 判据]]得到 \(\operatorname{Re}s>\tfrac12\) 上无零点。有限域上的同一个平衡见 [Stepanov 一页](#/ideas-stepanov)：玩具计算的最优重数是 26、39、41，都接近 \(\sqrt p\)。

开发中的链长条件要求 \(\sqrt{x\delta_1}\le m\le2\sqrt{x\delta_1}\)，\(\delta_1=x^{-\varepsilon/8}\)，即 \(m\asymp x^{1/2-\varepsilon/16}\)（[[rank-scale-relation]]）{{status:statement}}。重构中的写法不尽相同：有的写成 \(x^{1/2-\varepsilon/16}\)，有的写成 \(\delta_1\) 的形式，这是同一个量；有的只要求 \(x^{1/2-\varepsilon}\le m\le x^{1/2+\varepsilon/2}\)，开发的链长落在这个区间里（[[tied-chain-condition]]）。

![误差随链长的变化](figures/error-balance.svg)

*图：\(x=10^{24}\) 时 \(\log_{10}E(m)\) 随链长 \(m\) 的变化，\(E(m)=x/m+m\,x^\beta\)。每步代价为 1 或 \(x^{0.05}\) 时最小值接近 \(x^{1/2}\)（虚线），每步代价为 \(x^{1/3}\) 时最小值是 \(x^{2/3}\) 的量级。见[计算一栏](#/computations?at=error-shapes)。*

> 说法不一。公告第 14 步说，逐次计算每次提升的代价，先验地只能停在指数 \(\tfrac23\)。这一句话有三种互不相容的解释。一种设归一化之后第二项误差是 \(m^2\) 而不是 \(m\)，\(x/m+m^2\) 在 \(m\approx x^{1/3}\) 处平衡；一种设每次提升的代价是 \(x^{1/3}\)，指数 \((1+\delta)/2\) 在 \(\delta=\tfrac13\) 时是 \(\tfrac23\)；第三种是论坛上的一份 AI 解读，说若每次提升单独付整性的代价就会停在 \(\tfrac23\)，越过它要把各列放进公共的整格并控制交叉项。前两种是假设性的算术，其中一种的作者明说在归档中没有找到对应；逐行对照代码的重构也没有在代码里找到 \(\tfrac23\)；第三种解读所举的声明有两个不在证明的依赖里。能确定的只有算术：每步代价是 \(x^{O(\varepsilon)}\) 且不随链长增长，指数才是 \(\tfrac12\)（[[iterated-lifts-multiplicity-idea]]）。

## 类比的边界

链长 \(m\approx\sqrt x\) 是一个大小条件，它本身不说明任何一次提升赢得了什么。一份长篇讲解强调，这个类比说的是约束的强度：需要一种每重复一次就变强的构造，再加上限制成功次数的全局记账，而不是把提升等同于求导。一份伴读稿也说，类比是对构造背后想法的有用说明，真正承重的是整性、范数与同余的估计。每一次提升是否真的带来所需的可除性，正是承重点 (B)（[[load-bearing-b-divisibility]]），目前只有 Lean 证明 {{status:statement}}。链本身见[theta 提升链](#/book/c-chain)，平衡见[链的记账：七个不等式与指数 1/2](#/book/c-accounting)，有限域上的原型见[有限域上的 Stepanov 方法](#/book/o-stepanov)。

## 出处

- Stepanov 1969；Bombieri 1974（有限域上的辅助函数与 \(M\approx\sqrt q\) 的平衡）；Bost 1996（斜率不等式）；Siegel 质量公式按标准文献。
- 公告（alpoge-remark）第 1 页（链长约 \(\sqrt X\)，用提升模仿重数）、第 3–4 页时间线第 8–10、13、14 条。
- 主线论文（paper-adriazola-route）§3.1–3.2（Stepanov–Bombieri 的五步与 \(\mathbb Z\) 上的斜率不等式）、§4.1（误差形状，那里读作带 \(\log\) 因子的三种；每步代价为 \(x^\delta\) 时的指数）、§4.2（取幂不改进的检验）、§6（接口陈述 R3）。
- \(\zeta\) 情形导读（paper-rubinstein-zeta）§I.7（复合提升，指数相加；从多项式根计数到曲线上零点数等于极点数）、§I.8（\(x/m\) 对 \(m\)，以及第二项为 \(m^2\) 的模型）。
- 代码地图导读（paper-jaswal-zenodo）第 6 页、Remark 3.6、§7 表 3（链长 \(x^{1/2-\varepsilon/16}\)；第 14 条的 \(\tfrac23\) 未找到）。
- 架构导读（paper-naskrecki-guide）第 1 页与 §4（Stepanov 四要素的对照表；\(\delta_1=x^{-\varepsilon/8}\)）。
- 长篇讲解（paper-kramer-unpacking）§3.1–3.3、§4.2–4.3（“约束的强度”的类比；\(X/m+m\) 只是假设模型）。
- 文献归属笔记（paper-zhang-ihes）§1.3、§4（提升次数扮演消失阶；单个映射的像与 Harder–Narasimhan 滤过）。
- 伴读稿：“Dirichlet L-functions and the Critical Line”，ulam.ai，未署名，https://ulam.ai/research/rh-short.pdf，结尾对 Stepanov 类比的定位。
- 说法不一框：第二项为 \(m^2\) 的模型见 \(\zeta\) 情形导读 §I.8；每步代价 \(x^{1/3}\) 的模型与“归档中没有找到对应”见主线论文 §4.1；AI 解读是 Jonas Whidden 在 Lean Zulip #general 主帖 2026-11-21 00:14 的帖子（zulip-main），Ishaan Dixit 在同帖 11-21 03:01 核查了它所引的声明；代码中未找到 \(\tfrac23\) 见代码地图导读表 3 第 14 条。
- 数值与图：计算一栏的 error-shapes 与 toy-finite-field（第 2 部分）。
