前两页讲的是一次比较：CM 曲线的可除性量出 \(G-G_\chi\)，提升链与斜率不等式把它变成上界。要由此得到黎曼猜想与 Dirichlet L 函数的广义黎曼猜想，这条路线还需要几样配套：把零点问题变成单侧上界的判据，让各个零点的贡献只相加、不相消的正组合，分离出所需特征的宿主域与辅助素数，以及控制提升中分母的 Galois 上同调界。下面按归约的顺序讲。

## 归约的五层

从最终陈述往下读，论证是五层归约（[[argument-architecture]]）：

| 层 | 由什么推出什么 | 状态 |
|---|---|---|
| 一 | 由每个 Dirichlet 特征在 \(\operatorname{Re}s>\tfrac12\) 上无零点，推出黎曼猜想与 Dirichlet L 函数的广义黎曼猜想 | {{status:certified}} |
| 二 | 由加权和 \(G_\Lambda\) 在任意远的窗口上不超过 \(x^{1/2+C\varepsilon}\)，推出无零点 | {{status:paper}} |
| 三 | 由满足七个不等式的格数据与辅助素数处扭特征的平方根界，推出窗口上的上界 | {{status:paper}} |
| 四 | 由算术输入推出格数据的存在：约 \(\sqrt x\) 次的 theta 提升链 | {{status:unverified}} |
| 五 | 算术输入本身：Tate–Shafarevich 群的窗口界、Galois 表示与文献定理 | {{status:unverified}} |

第一层只用函数方程与 Euler 因子，见[末端推导](#/book/s-endgame)；第二层见[带窗口的 Landau 判据](#/book/s-landau)；第三层的特征平均与辅助素数见[宿主域与辅助素数](#/book/part-host)，格数据的记账见[链的记账](#/book/c-accounting)；第四层见[用 theta 提升链代替重数](#/ideas-chain-slopes)；第五层见[Tate–Shafarevich 群的窗口界](#/book/gal-sha)。

## 单侧、带窗口的判据

对阶为 \(o\) 的本原特征 \(\psi\)，取 \(\psi\) 各次幂诱导的本原特征 \(\xi\)，令
\[
G_\Lambda(x)=G(x)+\frac1{3o+1}\sum_{\xi\ne1}\operatorname{Re}G_\xi(x)
\]
（[[level]]）。若对每个 \(\varepsilon>0\)，不等式 \(G_\Lambda(x)\le x^{1/2+C\varepsilon}\) 在任意远的窗口 \([Y,Y^{3/2}]\) 上成立，则这些特征的 \(L\) 函数在 \(\operatorname{Re}s>\tfrac12\) 上都没有零点（[[windowed-landau-criterion]]）{{status:paper}}。

为什么上界就够：按显式公式，实部为 \(\beta\) 的零点贡献约 \(x^\beta\) 的项。实零点的贡献是正的，把 \(G_\Lambda\) 往上推；一对复零点的贡献在对数尺度上振荡，而窗口 \([Y,Y^{3/2}]\) 在对数尺度上的长度 \(\tfrac12\log Y\) 趋于无穷，振荡在每个足够远的窗口里都会到达正的峰值。两种情形中，零点都使上界在某个窗口里失败。Landau 的经典定理要求界对一切大 \(x\) 成立（[[landau-nonnegative-coefficients]]）；窗口版用 Mellin 变换在一个实点处的高阶导数，把论证定位到单个窗口。证明不用系数的非负性，只用实零点处留数为正（[[windowed-landau-criterion]]、[[windowed-landau-criterion]]）。要窗口版，是因为下游的辅助素数只在依赖于它们的有限区间上提供所需的界。

![玩具函数的归一化 G 函数](figures/landau-toy.svg)

*图：玩具函数 \(f(s)=1-2^{3/4-s}\) 有实零点 \(\tfrac34\)，它的 Dirichlet 系数全为负，归一化的 \(G_f(x)/x^{3/4}\) 却以 \(\log_2x\) 为周期在 5.31 与 5.37 之间摆动，平均值是实零点处的留数 \(\tfrac{16}3\)；所以对任何 \(\theta<\tfrac34\)，上界 \(G_f(x)\le Cx^\theta\) 在足够远的每个窗口上都失败。见[计算一栏](#/computations?at=landau-toy)。*

## 正组合：零点只相加

\(G_\Lambda\) 的 Mellin 变换在 \(\operatorname{Re}s>0\) 中的极点恰在诸 \(L(s,\xi)\) 的零点 \(\rho\) 处，留数是 \(-c_\rho/(\rho(\rho-1))\)，其中 \(c_\rho\ge0\) 是各 \(L\) 函数在 \(\rho\) 处零点阶数的正权组合 {{status:paper}}。所以一个特征的零点不会被另一个特征的零点抵消；实零点，包括可能存在的例外零点（[[exceptional-zero-landau-page]]），处的留数自动为正。惰性素数恒等式自然给出的却是 \(G-G_\chi\)，其中 \(G_\chi\) 带负号，负权会让留数的符号失去控制。这就是要把 \(\zeta\) 与 \(\psi\) 的所有次幂放在一起、并在宿主域上平均的原因。

## 辅助素数与宿主域

在 \(\zeta\) 的情形，对两个辅助素数 \(q,d\) 取域 \(\mathbb Q(\zeta_N+\zeta_N^{-1},\sqrt{-q},\sqrt{-d})\)：素位排成两行 \(n\) 列，平均之后剩下 \(G\) 加三个二次扭的和；要分离出 \(G\)，需要这三个扭的和小 {{status:paper}}。对一般的 \(\psi\)，宿主域 \(E\) 是只在 2、\(\psi\) 的导子、\(q\)、\(d\) 处分歧的交换 CM 域，次数是 \(4n\)，\(x^{2+8\varepsilon}\le n\le2x^{2+8\varepsilon}\)；在它的 2 幂分圆部分上平凡的特征恰有 \(4o\) 个，即 \(\xi\,(\tfrac\cdot q)^i(\tfrac\cdot d)^j\)（[[host-field-existence]]）。条件 \(q\equiv3\pmod8\)、\(d\equiv7\pmod{16}\)、\(q\mid d+1\) 保证 2 与 \(q\) 在 \(\mathbb Q(\sqrt{-d})\) 中分裂。对 Galois 群的一个子群平均之后，陪集的比例 \(4/(3o+1)\) 与 \(3/(3o+1)\) 给出 \(G_\Lambda\) 中的权 1 与 \(1/(3o+1)\)（[[balance-identity]]、[[core-inequality]]）{{status:paper}}。

剩下的 \(3o\) 个扭特征需要 \(|G_\chi(y)|\le y^{1/2+\varepsilon/2}\) 这样的平方根界。对给定的一个特征，这与要证的定理一样难；但 \(q\)、\(d\) 可以自由选取，界也只需在有限区间 \([Y,X]\) 上成立，于是用均方估计、Markov 不等式与零密度估计就能证明大多数候选对都满足（[[good-pair-of-primes]]、[[mean-square-prime-family]]）。这一层不用任何关于零点位置的假设，没有循环（[[load-bearing-a-twisted-bounds]]）{{status:paper}}。一份重构指出，它引用的输入中最弱的一环是大模数算术级数中的素数（[[load-bearing-a-twisted-bounds]]）。详见[辅助素数对](#/book/h-primes)与[宿主域与窗口各尺度上的数据](#/book/h-hosts)。

## 分母与 Tate–Shafarevich 群

可除性在每次提升中都有损失。提升未必把整值的形式送到整值的形式，必须找到合适的格；用 Hecke 特征扭能消去一部分分母，消不掉的部分由 Galois 上同调群度量（[[loss-at-twisted-places]]）。所需的不是这些群为零，而是加权总长度的界：在开发的形式中，对 \(1\le e<x^{401}\) 的 Tate 扭，
\[
\sum_{\ell}\log\ell\sum_{e}\operatorname{len}_{\mathbb Z_\ell}\text{Ш}^1_\ell(E,e)\le\sqrt{\exp(x^{\varepsilon})}
\]
（[[sha-window-bound-v]]）{{status:code-review}}。公告称之为 Vandiver 猜想的显著弱化（[[vandiver-weakening-idea]]）：只要上界、不要消失，而且只在适当的窗口里要；预算与链上其余各项相比极其宽松，但要对整族域一致成立。重构中写到的证明分两半：负部用 Stickelberger 型的界，正部用形变理论与 Kato 的 Euler 系，并在分圆塔上用 Ferrero–Washington 定理与一个窗口引理避开有限个例外扭（[[cyclotomic-class-groups-plus-minus]]、[[euler-systems]]、[[ferrero-washington]]、[[window-lemma]]）。这一部分只有文字描述，没有人核对 {{status:unverified}}；详见[Tate–Shafarevich 群的窗口界](#/book/gal-sha)与[扭位处的损失与 Wach 模](#/book/gal-wach)。

> 说法不一。分母从哪里来，有两种讲法。一种说，投影到 Hecke 本征空间时整数环上的格未必分裂，投影引入分母、抵消一部分可除性，所以要用 Galois 表示研究 Hecke 同余；另一种说，分母是每次提升在扭位处的整性损失，由 \(\text{Ш}\) 长度的加权和界定。有一份导读两种都提，但没有哪一份把两种讲法对上。

## 出处

- Landau 1905（Landau 关于单号系数的定理）；Davenport 2000（显式公式与例外零点）；Washington 1997（Stickelberger 定理、Ferrero–Washington 定理、分圆塔）；Kato 的 Euler 系按标准文献。
- 公告（alpoge-remark）第 3–4 页，时间线第 4–6 条（正性与 \(G\)）、第 11、15、17、19 条与脚注 6（Iwasawa 塔、跨 Hecke 特征的整结构、Vandiver 的弱化、Behrend）。
- 主线论文（paper-adriazola-route）§1.2（五层结构）、§2 Theorem 2.4 与 Corollary 2.5（窗口判据）、Result 1、Result 5 与 §8（两阶段选取 \(q\)、\(d\)；不假设任何特征的无零点半平面）、§10（最弱的引用输入）。
- \(\zeta\) 情形导读（paper-rubinstein-zeta）§I.1（“One side is enough.”）、§I.4.4、§I.6、§I.10（宿主域与三个二次扭；不循环）、§I.7 第 3 条与 §I.11(b)（合适的格与 Galois 上同调）。
- 代码地图导读（paper-jaswal-zenodo）第 5–6 页与 §3.4（宿主域与 \((q,d)\) 的条件；Galois 群上的正交性）、§5.1（扭位处的损失与 \(\text{Ш}\) 窗口界）。
- 架构导读（paper-naskrecki-guide）§3（正权使留数相加；窗口）、§5（\(4o\) 个特征与权 \(1/(3o+1)\)；Behrend 构造）、§6（总长度的界与窗口引理）。
- 长篇讲解（paper-kramer-unpacking）§7.1、§9.2、§10.3（宿主域的要求；非零的群只要总长度小就可以容忍）。
- 文献归属笔记（paper-zhang-ihes）§1.2–1.3、§2（Hecke 投影的分母；Landau、Guinand、Turán、Weil 的传统）。
- 说法不一框：Hecke 投影的读法见文献归属笔记 §1.3；扭位整性损失的读法见代码地图导读 §5.1、架构导读 §6、主线论文 §1.2；两种都提的是 \(\zeta\) 情形导读 §I.7 与 §I.11(b)。
- 图：计算一栏的 landau-toy。
