2026 年的这条证明路线可以归结为几个核心想法。每个想法下面链接到正文中详细讲它的章节。

## 一条单侧的界就够

带窗口的 Landau 判据（[[windowed-landau-criterion]]）把零点问题变成一个关于素数和的上界：如果平滑的素数和 \(G_\Lambda(x)\) 在一列足够长的“窗口” \([Y,Y^\lambda]\) 上满足 \(G_\Lambda(x)\le x^{\theta}\)，那么相应的 L 函数在 \(\operatorname{Re}s>\theta\) 中没有零点。要证明黎曼猜想，只需对每个 \(\varepsilon>0\) 在窗口上证明指数为 \(\tfrac12+\varepsilon\) 的上界。只要上界、只要在窗口上，是因为实零点处留数的符号自动为正（[[positive-residue-real-zeros]]）。这一步只用经典复分析，判据的完整证明见[[windowed-landau-criterion]]一页。

## 可除性对大小

上界从哪里来？路线的回答类似 Chebyshev 估计 \(\operatorname{lcm}(1,\dots,n)\ge2^n\) 的证明（[[chebyshev-erdos-divisibility]]）：一个非零的量如果被很高的素数幂整除，它的绝对值就必须很大；如果另有解析的上界说它不大，两者合起来就约束了素数。路线把这个想法放在格上：构造一列整格，用可除性给出它们“度”的下界，用解析估计给出上界，素数和 \(G_\Lambda\) 出现在两者的差里（[[balance-identity]]）。

## 用一条 theta 提升链代替重数

在有限域上，Stepanov 的辅助多项式在每个有理点上有重数 \(M\approx\sqrt q\)。整数上没有 Frobenius，路线改用一条迭代的 theta 提升链（[[iterated-theta-lifts]]、[[iterated-lifts-multiplicity-idea]]）：每做一次提升，惰性素数处的可除性增加一阶，起到“再多一阶重数”的作用。链长 \(m\) 扮演 \(M\) 的角色。

## 零点对极点：Bost 斜率不等式

有限域上的论证用“辅助多项式的零点个数不超过它的次数”收尾。整数上对应的工具是 Bost 斜率不等式（[[bost-slope-inequality]]、[[bost-slope-idea]]）：一个整格之间的单射，其源的斜率不超过像的斜率加上映射的高度。可除性给出的正度扮演“零点”，解析估计给出的高度扮演“极点”，不等式说前者被后者控制。

## 平衡给出二分之一

每做一次提升都有代价；链两端的一次性代价被分摊到 \(m\) 步上。两种误差 \(x/m\) 与 \(m\cdot(\text{每步代价})\) 在 \(m\approx\sqrt x\) 处平衡，当每步代价只有 \(x^{O(\varepsilon)}\) 时，结果正是 \(x^{1/2+O(\varepsilon)}\)，即窗口不等式需要的指数（[[three-error-shapes]]）；若每步代价是 \(x^{1/3}\)，同样的平衡只给出 \(\tfrac23\)。这与有限域上 \(M\approx\sqrt q\) 的平衡完全平行；数值见[计算一栏](#/computations?at=error-shapes)。

这些是这条证明路线的核心想法。第一步的判据在文中有完整证明；其余各步的数学还没有经人审阅，它们在路线中的状态见各章页头的标签与[核验现状](#/book/ap-status)。

## 出处

- 带窗口的判据与路线的五步：主线论文 paper-adriazola-route §1–§2。
- 可除性对大小、theta 提升链与斜率不等式：paper-adriazola-route §3–§4；Bost 1996；Chebyshev 1852。
- 误差的平衡：paper-adriazola-route §4.1、§7.4。
