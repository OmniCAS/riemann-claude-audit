## 陈述

这条路线的论证可以从最终陈述往回读成五层归约。每一层把上一层需要的陈述换成一个更具体的陈述，最后落到几条算术输入上。

第一层是末端推导。记 (ZF) 为陈述：对每个本原 Dirichlet 特征 \(\psi\) 与每个 \(\operatorname{Re}s>\tfrac12\)，\(L(s,\psi)\neq0\)（\(\psi\) 是模 \(1\) 的平凡特征、即 \(L(s,\psi)=\zeta(s)\) 时除去 \(s=1\)）；(ZF*) 是同一陈述对一切 Dirichlet 特征的形式。由 Euler 因子，(ZF) 与 (ZF*) 等价；由函数方程，(ZF*) 推出黎曼猜想与 Dirichlet L 函数零点的临界线陈述，也就是全部最终陈述 (S1)–(S4)。这一层是经典数学，有完整的短证明；其中从 (ZF*) 到 (S1)、(S3)、(S4) 的推导，Lean 版本经过了 comparator 核验 {{status:certified}}，从 (ZF) 到 (ZF*) 的一步不在这项核验之内。

第二层是带窗口的 Landau 判据。设 \(\psi\) 是阶为 \(o\) 的本原特征，\(K_\psi\) 是诱导 \(\psi\) 的各次幂 \(\psi^j\)（\(0\le j<o\)）的本原特征的集合，令
\[
G_{\mathrm{cyc}\,\psi}(x)=G(x)+\frac1{3o+1}\sum_{1\neq\xi\in K_\psi}G_\xi(x),
\]
其中 \(G\) 与 \(G_\xi\) 是平滑 Chebyshev 函数。判据断言：若对每个充分小的 \(\varepsilon>0\)，有任意大的 \(Y\) 使 \(G_{\mathrm{cyc}\,\psi}(x)\le x^{1/2+9\varepsilon}\) 对一切 \(x\in[Y,Y^{3/2}]\) 成立，则 \(K_\psi\) 中每个特征的 \(L\) 函数在 \(\operatorname{Re}s>\tfrac12\) 上没有零点，特别地 \(L(s,\psi)\) 没有。要证明不为零的那些 \(L\) 函数，它们的零点只在这一层出现。此后的论证是关于素数和、格与自守形式的不等式；其中选取辅助素数一步另外用到零点密度估计与已知的无零点区域，那里涉及的是辅助特征的 \(L\) 函数。

第三层是记账与特征平均。在窗口的每个尺度 \(x\) 上，路线取一个 CM 宿主域、一族自守形式的格 \(N_u\)（\(u\) 遍历一个很大的“词”的集合）以及它们到一个公共格的周期配对。若这些格的斜率、高度与局部项满足七个实数不等式 (A1)–(A7)，则惰性素数上的一个加权和不超过它的主项，误差按每单位权重计是 \(x^{1/2+O(\varepsilon)}\)。对宿主域的 Galois 群作特征平均，这个和变成 \(G_{\mathrm{cyc}\,\psi}(x)\) 加上几个辅助特征的扭；两个辅助素数选得好，使这些扭的大小只有约 \(\sqrt x\)。这一层的证明是实数之间的不等式与解析数论的经典估计。

第四层是几何核心：证明满足 (A1)–(A7) 的数据在窗口的每个尺度上存在。数据由一条约 \(\sqrt x\) 次的 theta 提升链造出。要证明的是惰性素数处的可除性、提升的阿基米德大小与一个平均的斜率不等式，以及把链的两端联系起来的 seesaw 恒等式。

第五层是算术输入：Tate 扭的 Tate–Shafarevich 群在窗口上的一致界 (V)，CM 域上自守表示的 Galois 表示及其局部与整体的相容 (LG)，一条部分的局部 Langlands 陈述，以及一批以文献定理为名的陈述。第四、五层目前只有从 Lean 代码读出的重构 {{status:unverified}}。

## 直观理解

整条论证是一个比较：可除性不超过大小（[[divisibility-versus-size]]）。一个非零的代数对象若在许多素数处高度可除，它的阿基米德大小就不能小；把可除的程度按素数加起来，得到一个素数和的上界。第二层说，这个上界只要在稀疏的窗口上达到平方根的精度，就足以排除零点。第三层把比较写成格之间的斜率不等式，并让素数的权恰好是 \(G\) 的核 \((x/n-1)_+\)。第四层造出真正具有这种可除性与大小的对象。

有限域上的原型是 [[stepanov-method]]。辅助函数在每个有理点上消失到 \(M\) 阶，零点数不超过极点数，两项误差在 \(M\approx\sqrt q\) 处平衡。第二层对应“点数的单侧上界已经推出 Riemann 假设”，第三层对应“零点数不超过极点数”，第四层对应辅助函数和它的重数，链长 \(m\approx\sqrt x\) 对应重数 \(M\approx\sqrt q\)。

## 例子

取模 \(5\) 的四阶特征 \(\psi\)，\(\psi(2)=i\)，于是 \(o=4\)，权重是 \(\tfrac1{13}\)。\(\psi^2\) 是模 \(5\) 的二次特征，\(\psi^3=\bar\psi\)，它们都本原，所以 \(K_\psi=\{1,\psi,\psi^2,\bar\psi\}\)。\(G_\xi\) 只依赖 \(\operatorname{Re}\xi(n)\)，故 \(G_{\bar\psi}=G_\psi\)，第二层需要的函数是
\[
G_{\mathrm{cyc}\,\psi}=G+\tfrac1{13}\bigl(2G_\psi+G_{\psi^2}\bigr).
\]
它的素数幂系数是 \(\Lambda(n)\bigl(1+\tfrac1{13}(2\operatorname{Re}\psi(n)+\psi^2(n))\bigr)\)：\(n\equiv1\pmod5\) 时为 \(\tfrac{16}{13}\Lambda(n)\)，\(n\equiv2,3,4\pmod5\) 时为 \(\tfrac{12}{13}\Lambda(n)\)；\(n\) 是 \(5\) 的幂时各非平凡特征取值 \(0\)，系数就是 \(\Lambda(n)\)。判据要用的只是权重为正：零点 \(\rho\) 处的留数是各个 \(L\) 函数在 \(\rho\) 处重数的正组合，任何一个 \(L\) 函数的零点都不会被别的抵消。若 \(G_{\mathrm{cyc}\,\psi}\) 在窗口上不超过 \(x^{1/2+9\varepsilon}\)，结论同时覆盖 \(\zeta\)、\(L(s,\psi)\)、\(L(s,\psi^2)\) 与 \(L(s,\bar\psi)\)。

第三、四层在这样的尺度上用到的对象很大。取 \(\varepsilon=0.01\)、\(x=10^{19}\)：链长 \(m\) 在 \([x^{1/2-\varepsilon/16},2x^{1/2-\varepsilon/16}]\) 中，约为 \(3\times10^9\)；宿主域的次数是 \(4n\)，\(n\ge x^{2+8\varepsilon}\approx3\times10^{39}\)。这些对象只在存在性证明中出现，不会被计算出来。

## 在本问题中的作用

第一层是[末端推导](#/book/s-endgame)一章。第二层是[平滑 Chebyshev 函数](#/book/s-chebyshev)、[带窗口的 Landau 判据](#/book/s-landau)与[循环层级与窗口不等式](#/book/s-reduction)三章，后者把要证的东西写成[[window-inequality]]。第三层是[链的记账](#/book/part-chain)、[辅助素数与宿主域](#/book/part-host)与[组装](#/book/part-assembly)。第四层的经典原型在[思想来源](#/book/part-origins)，它本身是[有限位上的可除性](#/book/part-inert)、[阿基米德侧](#/book/part-archimedean)与 [Seesaw 恒等式与整结构](#/book/part-seesaw)。第五层是 [Tate–Shafarevich 群与 Galois 表示](#/book/part-galois)与[形式化的经典定理](#/book/part-literature)。

本章接下来的各节按论证的顺序各讲一个想法：单侧、带窗口的界（[[lambda-smoothing-idea]]），可除性对大小与它的局限（[[stepanov-determinant-idea]]），复乘给出的平滑指数与从一个二次域到所有特征（[[invariant-derivation-cm-idea]]），从数到格（[[bost-slope-idea]]），用提升链代替重数（[[iterated-lifts-multiplicity-idea]]），链两端的联系（[[seesaw-bessel-idea]]），以及分母的控制（[[vandiver-weakening-idea]]）。

就新旧而言，新的成分集中在三处：用一条 theta 提升链代替重数，链长的选取，以及 Vandiver 猜想的那个弱形式；这三样在文献中没有已知的先例。另有十条链上的陈述找不到文献（[[ten-no-reference-statements]]）。其余部分是经典的，或是经典定理的特例：函数方程、Landau 定理、零点区域与零点密度估计、类域论与复乘、Harder–Narasimhan 理论与 Bost 斜率不等式、theta 对应与 Siegel–Weil 公式、自守表示的 Galois 表示、Iwasawa 理论与 Euler 系。

## 常见误区

五层是数学上的读法，按“谁为谁提供什么”排序，不是代码的调用顺序。在代码中，深部陈述的证明在最上面就把三个算术输入组合起来，再经过一长串中间陈述到达窗口判据（[[deep-statement-route]]）。

第三层本身不含黎曼猜想的难度。它只是把一族满足七个不等式的格数据换成窗口上的不等式；难处在第四、五层：要证明这样的数据存在。

## 出处

- paper-adriazola-route §1.1（Results 1–5）、§1.2（论证概述）、§2.3 Theorem 2.4、§2.4 Corollary 2.5、§4.1 Proposition 4.1、§7、§8、§9。
- paper-rubinstein-zeta Part I，§I.0–§I.8（\(\zeta\) 的情形的整条论证）。
- paper-jaswal-zenodo §2.1–§2.3（最终定理与三个输入）、§3、Table 1（找不到文献的陈述）。
- alpoge-lean-archive：`src/Main.lean`；`src/Development/AutomorphicArithmetic/CharacterBoxes/EveryCharacter.lean`（`UpperTheory.Top.plugAll`）；`src/Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/ExplicitFormulaErrorOfHostConditions.lean`（`Level.wt`、`Level.Gm`，权重 \((3o+1)^{-1}\)）；`src/Development/AbelianVarietyTheory/Definitions/GlobalTwisting/PairRowIffQdRows.lean`（`RankVal`，链长的范围）。
- Stepanov 1969；Bombieri 1974（有限域上的原型）。
