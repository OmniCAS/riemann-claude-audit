## 陈述

宿主条件 (E5)、(E6)（[[host-conditions]]）要求：在窗口的每个尺度 \(x\) 上，对扭特征 \(\chi=\xi(\tfrac\cdot q)^i(\tfrac\cdot d)^j\)（\(\xi\) 跑遍模 \(M\) 的特征，\((i,j)\ne(0,0)\)），
\[
|\widehat G_\chi(x)|\le x^{1/2+\varepsilon},\qquad\Bigl|\frac{L'}L(1,\chi)\Bigr|\le4\log x .
\]
对单个特征，这样的界与 GRH 同样强。这是证明路线把一个无条件的平均陈述变成一个选定素数对上的逐点陈述的地方，称为**承重点 (A)**。

命题。这两个界来自好素数对的存在 (GP)（[[existence-of-good-pairs]]），而 (GP) 的证明只用到下面六条经典输入；它们在 Lean 代码中都有证明，不是假设。

(I1) Chebyshev 与 Mertens 估计：\(\psi(u)\le c_0u\)，\(\sum_{n\le u}\Lambda(n)/n=\log u+O(1)\)。用于均方中系数的估计（[[quadratic-twist-families]]）与 \(L'/L(1)\) 的粗界。

(I2) 固定模数的零点区域与 Landau–Page 定理：存在 \(c>0\)，若模 \(q\) 的特征 \(\chi\) 满足 \(L(s,\chi)=0\) 且 \(\operatorname{Re}s\ge1-c/\log(q(|\operatorname{Im}s|+2))\)，则 \(\chi\) 是实非主特征，\(s\) 是实的单零点，并且这样的 \((\chi,s)\) 在模 \(q\) 中唯一（[[exceptional-zero-landau-page]]）。用于“至多一个坏的 \(s\)”（[[jacobi-sums-over-primes]]）与细尺度（[[real-box-thin-scale]]）。

(I3) 实零点的有效下界 \(1-\beta\ge c/q\)。代码证明了完整的 Siegel 定理 \(1-\beta\ge c(\varepsilon')q^{-\varepsilon'}\)，但只在 \(\varepsilon'=1\) 处使用，那里的界是初等的、可有效的（[[siegel-theorem]]）。用于候选集合的大小 \(|P|\ge U^{9/10}\)。

(I4) 大模数的算术级数素数定理，相对误差形式（[[dev-pnt-relative-error]]）。用于两个阶段中候选者上的 Legendre 符号和；在第二阶段，由 \(\log d>\tfrac12z'\) 与 \(\log m_0\le4z\) 得 \(\log d/\log m_0>\tfrac18(\log Y)^2\)（实际上 \(\log m_0\approx\log q+z\)，比值约为 \((\log Y)^2\) 的 \(\tfrac14\) 到 \(\tfrac23\) 倍），这样的比例只有它能处理。

(I5) 方盒的零密度：导子不超过 \(Q\) 且在 \(\operatorname{Re}s>1-\tfrac1{400}\)、\(|\operatorname{Im}s|\le Q\) 中有零点的本原特征至多 \(CQ^{1/4}\) 个（[[zero-density-box]]）。用于排除没有方盒的少数候选者。

(I6) 单个特征的素数定理（无例外零点时误差 \(\exp(-c\log u/(\lambda+\sqrt{\log u}))\)），Perron 公式与零点区域中 \(L'/L\) 的 Landau 引理。用于 \(Z=Y^{400K}\) 之后的尾项（[[tail-and-log-derivative]]）与细尺度。

与本书沿用的经典输入编号 (C1)–(C8) 对照：(I1) 是 (C1) 及由它推出的 Mertens 估计；(I2) 是 (C3)，连同 (C2) 中的经典零点区域；(I3) 对应 (C8)，即实零点与 \(1\) 的距离，(C8) 的界更强；(I4) 是 (C7)；(I5) 是 (C5)；(I6) 是 (C2) 与 (C4)。(C6) 是模 \(8\) 余 \(3\) 的素数的个数，书面论证用它给出候选集合的大小，代码中这一步由 (I3) 与 (I4) 完成。

## 证明

界从哪里来。取 \(Z=Y^{400K}\)，写 \(\widehat G_\chi(y)=-S_Z(y)-y\,t_\chi(Z)\)。前一项是长度 \(Z\) 的和；当 \(q\) 跑遍一个对数为 \(Y\) 的幂的素数集合时，符号 \((\tfrac nq)\)（\(n\le Z\)）像独立的随机符号，均方等于对角和 \(O(y\log y)\)，所以除极少数 \(q\) 外 \(|S_Z(y)|\le\tfrac12y^{1/2+\varepsilon/2}\)，并且对 \([Y,Y^K]\) 中一切 \(y\) 同时成立（[[mean-square-prime-family]]）。非对角项的抵消经二次互反律化为模 \(m_0s\ll q\) 的算术级数中的素数，由 (I2)–(I4) 处理。后一项由高度与导子相当的零点自由方盒控制，\(Y^K|t_\chi(Z)|\le Y^\varepsilon\)，方盒对除 \(CU^{3/8}\) 个以外的候选者成立，由 (I5)。第二个素数 \(d\) 用同样的论证选取（[[engine-theorem]]）。常数 \(4\) 来自方盒中的 Landau 引理，这里用到 \(\varepsilon<\tfrac1{52}\)（只需 \(\varepsilon<\tfrac1{50}\)）。

窗口用在哪里。(GP) 只对有限范围 \(Y\le y\le Y^K\) 给出界，而这已经够用：宿主在窗口的尺度 \(x\) 上建立，所取的对满足 \(x^{1/J}\le Y\le x\)，即 \(x\in[Y,Y^J]\)，取 \(K=J\) 即可。一个素数对服务整个窗口：(GP) 在 \(Y'=X^{1/J}\) 处给出对 \((q,d)\)，(V) 给出依赖于这个对的窗口 \([Y,Y^2]\subseteq[Y',X^{1/2}]\)，窗口中每个 \(x\le X\) 都落在 \([Y',Y'^J]\) 内（[[window-pair]]）。中间的范围 \((x,\tfrac13e^{x^{\varepsilon/3}})\) 中没有任何宿主条件要求平方根抵消：(E5) 只在单点 \(x\) 处，细尺度条件在 \(y\ge\tfrac13e^{x^{\varepsilon/3}}\) 上只要求 \(e^{-cx^{\varepsilon/8}}y\) 的界。

没有循环。(GP) 的证明不用 (ZF)、(ZF*)、RH、GRH，不用 \(\text{Ш}\) 窗口界 (V)，不用宿主条件，也不用几何部分的任何文献输入；\(\psi\) 只通过它的导子 \(M\) 进入。在 Lean 中，好素数对的存在是一个不带任何假设的定理，宿主的供给把它与 (V) 合在一起使用 {{status:code-review}}。关于零点，证明只用到 (I2) 的经典区域与 (I5) 的计数：方盒是对大多数候选者证明出来的，没有对任何一个特征假设；\(\operatorname{Re}s=\tfrac12\) 附近的零点从未出现。(V) 对一切窗口对陈述，所以选对的过程与 (V) 互不依赖。这也不是 GRH：对固定的 \(\chi\)，陈述只覆盖 \(y\le Y^K\)，而导子的对数是 \(Y\) 的幂，\(y\to\infty\) 时它什么也不说。

需要审查之处。(I2)–(I6) 在 Lean 中各有证明，书面的证明与 Lean 证明之间没有逐行对照；(I4) 是其中最弱的一条，文献中没有找到这一确切形式（[[dev-pnt-relative-error]]）。代码与书面论证在构造上有差别：书面论证的第一阶段用 (I2) 与单个特征的素数定理，代码的两个阶段都经同一个引擎用 (I4)；书面论证的 (P2) 中常数是 \(401c_0K\log Y\)，代码改进到 \(4\log y\) {{status:code-review}}。

## 例子

参数的量级。取 \(\varepsilon=\tfrac1{53}\)、\(Y=e^{10^5}\)：\(z=Y^{\varepsilon/5}=e^{10^5/265}\approx10^{164}\)，所以 \(q\) 约有 \(10^{164}\) 位数字；\(\log d\approx z(\log Y)^2\approx10^{174}\)。导子 \(f\) 满足 \(\log\log f\approx400\)，而需要界的 \(y\) 满足 \(\log y\le10^5K\)，即 \(y\le(\log f)^{250K}\)。在 GRH 下 \(|\widehat G_\chi(y)|\ll y^{1/2}\log f\approx y^{1/2}e^{400}\)，而 \(y\ge Y\) 时 \(y^{\varepsilon/2}\ge e^{943}\)，所以 (P2) 是 GRH 的推论；没有 GRH，对这样的单个特征现有方法得不到它。

小参数下的计算只能看机制：均方与对角和之比接近 \(1\)，大值极少（[[mean-square-prime-family]]），截断后的和在 \(\sqrt{y\log y}\) 的量级（[[existence-of-good-pairs]]）。见[计算一栏](#/computations?at=aux-pairs)。

## 在本问题中的作用

承重点 (A) 把关于 \(G_\Lambda\) 的[[core-inequality|核心不等式]]中非保留特征的贡献压到 \(x^{1/2+O(\varepsilon)}\)：表格平均之后，除 \(\psi\) 的各次幂外剩下的正是这些扭特征（[[host-conditions]]）。它与几何一侧的 \(\text{Ш}\) 窗口界（[[sha-window-bound-v]]）是宿主供给（[[supply-theorem]]）的两个输入；前者是经典解析数论的平均论证，后者是这条路线自己的深部陈述。路线声称两者合起来推出 (ZF)；这一页只说明前者不依赖于后者，也不依赖于要证的结论。

## 出处

- paper-adriazola-route §8.1（经典输入 (C1)–(C8) 的陈述），§8 末段（第二阶段中 \(\log d\) 与 \(\log m_0\) 之比给出 \(\exp(-c\log^2Y)\) 的节省，论证在这里离开 (C2)、(C3) 的范围而用到 (C7)），§10（(C7) 是最弱的输入）。
- paper-rubinstein-zeta §I.6（Estimate B 之后“是否循环”），§III.1 Theorem III.1.1 之后的注记 (1)（没有循环：平方根是对 \(q\) 的均方大小）。
- paper-jaswal-zenodo §3.8（PairEx 的证明结构与所用的解析输入）。
- alpoge-lean-archive：`Development/AutomorphicArithmetic/MeanSquareBounds/pairEx.lean`（`QH.pairEx`，不带假设）；`Development/AutomorphicArithmetic/CharacterBoxes/PairGood.lean`（`PairEx`）；`Development/AutomorphicArithmetic/CharacterBoxes/WinPairs.lean`（`winPairs`）；`Development/AutomorphicArithmetic/ShortNorms/supplyOfAdmOf.lean`（以 `QH.pairEx` 与 (V) 调用 `winPairs`）；`Formalism/LandauZeroFreeBounds/NoZeroComplex.lean`（`zFRDirichlet`）；`Formalism/LandauZeroFreeBounds/FinalSiegel.lean`（`siegelLower`）；`Formalism/LandauZeroFreeBounds/SiegelWalfiszAPOfSiegelLower.lean`（`excBound`）；`Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/PNTFinal.lean`（`pnt_progressions_relative_weak_holds`）；`Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/CountZAll.lean`（`zero_density_box`）。
