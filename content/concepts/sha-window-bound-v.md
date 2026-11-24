## 陈述

记号。\(\psi\) 是导子为 \(M\)、阶为 \(o\) 的本原 Dirichlet 特征。对整数 \(e\ge0\) 与素数 \(q\equiv3\pmod8\)、\(d\equiv7\pmod{16}\)，令 \(E_{\psi,e,q,d}\) 为分圆域 \(\mathbb Q(\zeta_N)\)（\(2^{e+2},M,q,d\) 都整除 \(N\)）中被
\[
\{\sigma_a:\ a\equiv\pm1\ (\mathrm{mod}\ 2^{e+2}),\ \psi(a)=1,\ (a/q)=(a/d)=1\}
\]
固定的子域，称为 **\(\chi\) 域**。它与 \(N\) 的取法无关。定义本身不要求 \(q,d\nmid M\)；窗口对中的 \(q,d\) 对大的 \(X\) 远大于 \(M\)，所以这自动成立，下面总设如此。这时 \(E\) 就是[[host-field-existence]]中的宿主域：\((-1/q)=-1\)，所以复共轭不在这个子群中，\(E\) 是 CM 域；\([E:\mathbb Q]=4c\,2^e\)，其中 \(c\mid o\) 是那里命题 1 中的常数；导子整除 \(\operatorname{lcm}(2^{e+2},M)\,qd\)。**指数条件**是对函数 \(e\colon[1,\infty)\to\mathbb N\) 的要求
\[
x^{2+8\varepsilon}\le2^{e(x)}\le2x^{2+8\varepsilon}\qquad(x\ge1),
\]
它使 \(\chi\) 域的次数与[窗口上的秩](#/book/h-hosts)同量级。\(h_\ell(E,i)\) 是 Tate 扭 \(\mathbb Q_\ell/\mathbb Z_\ell(-i)\) 的 \(\text{Ш}^1\) 的长度（[[sha-of-tate-twist]]）。

断言 \((\mathrm V)_\psi\)（**\(\text{Ш}\) 窗口界**）。对每个 \(0<\varepsilon<\tfrac1{52}\) 与每个满足指数条件的 \(e\)，存在 \(J\ge1\) 与 \(X_0\)，使对每个 \(X\ge X_0\) 与尺度 \(X^{1/J}\) 上的每个[[window-pair|窗口对]] \((q,d)\)，存在 \(Y\) 满足 \(X^{1/J}\le Y\)、\(Y^2\le X\)，并且对每个 \(x\in[Y,Y^2]\)，记
\[
t=\lfloor x^{401}\rfloor,\qquad b=\exp(x^\varepsilon),\qquad E=E_{\psi,e(x),q,d},
\]
对一切素数 \(\ell\) 与 \(1\le i<t\)，\(h_\ell(E,i)\) 有限，并且
\[
\sum_\ell\log\ell\sum_{1\le i<t}h_\ell(E,i)\ \le\ \sqrt b=\exp\bigl(\tfrac12x^\varepsilon\bigr).
\]
断言 (V) 是：\((\mathrm V)_\psi\) 对一切本原特征 \(\psi\) 成立。

各个符号。\(\ell\) 取遍全部素数，包括 \(\ell=2\) 与整除 \([E:\mathbb Q]\) 的素数；对 \(\ell\) 的和理解为对每个有限的素数集合求和都不超过 \(\sqrt b\)，由于每个非零项至少是 \(\log2\)，只有有限个 \(\ell\) 有贡献。\(E\) 是尺度 \(x\) 上的宿主域，素数对 \((q,d)\) 在整个窗口 \([Y,Y^2]\) 上固定，随 \(x\) 变化的只有 \(e(x)\)。\(b\) 是记账中权的尺度 \(b=\exp(L)\)，\(L=x^\varepsilon\)。\(x\) 是 (V) 的窗口中的点；在宿主的供给中它记作 \(x'\)，宿主用在缩放后的尺度 \(\kappa x'\) 上（下文）。扭的约定是 \(\sigma\) 作用为乘以 \(\chi_{\mathrm{cyc}}(\sigma)^{-i}\)，与 \(i\) 的符号相反的写法 \(\mathbb Q_\ell/\mathbb Z_\ell(i)\) 不是代码中的群。\(J\) 依赖于 \(\psi,\varepsilon\) 与指数函数 \(e\)，不依赖于 \(X,q,d\)。

界的量级。对有限交换群 \(T\)，\(\log\#T=\sum_\ell\operatorname{len}(T_\ell)\log\ell\)。所以左边是 \(\log\prod_{\ell,i}\#\text{Ш}^1_\ell(E,i)\)，(V) 说的是这些阶的乘积不超过 \(\exp(\exp(\tfrac12x^\varepsilon))\)。界是 \(\exp(\tfrac12x^\varepsilon)\)，不是 \(\tfrac12x^\varepsilon\)；把它读成“总的对数大小至多 \(\tfrac12x^\varepsilon\)”差了一个指数，而且这样的界不可能成立，见下面的例子。

### 它从哪里进入论证

第一处是窗口的来源。宿主供给定理以 \((\mathrm V)_\psi\) 为唯一的假设（[[supply-theorem]]）。宿主的群阶是 \(c\,2^{e}\)（\(c\) 同上），而秩的关系要求它在 \([x^{2+8\varepsilon},2x^{2+8\varepsilon}]\) 中；令 \(\kappa=c^{1/(2+8\varepsilon)}\)，在 \(x'\in[W,W^2]\)（(V) 的窗口，\(W\) 即上面的 \(Y\)）处取 \(e(x')\)，宿主就用在 \(x=\kappa x'\) 上。\(W\ge\kappa^3\) 时 \([\kappa W,(\kappa W)^{3/2}]\subset\kappa[W,W^2]\)，于是 (V) 的窗口 \([W,W^2]\) 变成指数为 \(\tfrac32\) 的窗口 \([Z,Z^{3/2}]\)，\(Z=\kappa W\)。界也随之移动：\(\kappa^{400}\le x'\) 给出 \(\lfloor x^{400}\rfloor\le\lfloor x'^{401}\rfloor\)，\(x'\le x\) 给出 \(\exp(\tfrac12x'^\varepsilon)\le\exp(\tfrac12x^\varepsilon)\)；而链的秩 \(t\) 由秩的关系决定，\(\varepsilon<\tfrac1{52}\) 时对大的 \(x\) 有 \(t\le x^{400}\)。所以宿主域满足参数为 \((t,\sqrt b)\) 的 \(\text{Ш}\) 预算（[[sha-budget]]）。指数 \(401=400+1\) 与条件 \(\varepsilon<\tfrac1{52}\) 都由此而来；整个论证的窗口就是 (V) 的窗口。

第二处是扭位处的损失。由这些宿主构造的数据族中，每个宿主域都满足上述预算。损失条件 (LN) 对每次提升 \(j\) 给出
\[
\sum_{w\ \text{扭位}}\lambda_wr_w\eta_j(w)\ \le\ D_0\Bigl(C\bigl(fmb\,x^{2\varepsilon}+(\log x)^2N_c\bigr)+\sum_\ell\log\ell\sum_{1\le i<t}h_\ell(E,i)\Bigr)
\]
（[[loss-at-twisted-places]]）。这里 \(w\) 取遍系数域 \(\mathbb L\) 中形式的局部类型被扭过的有限位，\(\lambda_w=\log N(w)/[\mathbb L:\mathbb Q]\)，\(r_w\) 是 \(w\) 的分歧指数（在 [[divisibility-link-condition]] 中记作 \(\ell_w\)、\(e_w\)，与这里的素数 \(\ell\)、扭 \(i\) 无关），\(\eta_j(w)\) 是第 \(j\) 次提升在 \(w\) 处的整性损失；\(f\) 与 \(m\) 是链的秩参数（\(f=2n\)，\(m\) 是提升的次数），\(D_0\) 是一个维数，\(N_c\ge0\) 是记账中的一个预算量（[[seven-inequalities]]）。右边最后一项就是 (V) 左边的那种和，上限取链的秩 \(t\)。由 \(\sqrt b\le b\le B_0=fmb\,x^\varepsilon\) 与 \((\log x)^2\le x^\varepsilon\)，得到缺陷界 (DB)：左边至多 \(D_0(|C|+1)x^\varepsilon(B_0+N_c)\)（[[loss-at-twisted-places]]）。(DB) 是[[divisibility-link-condition]]在扭位处的前提，经它进入大小不等式 (A4)。这一步只用到 \(\text{Ш}\) 项不超过 \(b\)；\(\sqrt b\) 中的平方根在别处没有用到。两处用的是同一个界：它随宿主进入数据族，(DB) 由它推出。\(\eta_j(w)\) 与扭位处格的指标的等同没有在最终定理的依赖中找到陈述（[[loss-at-twisted-places]]）。

### 与 Vandiver 猜想的比较

两者在哪个方向上都没有已知的推出关系。理由如下。

Vandiver 猜想说的是什么。由 [[tate-shafarevich-groups]] 的命题，对奇素数 \(\ell\) 与 \((\ell-1)\nmid i\)，\(\text{Ш}^1_\ell(\mathbb Q,i)\ne0\) 当且仅当 \(\mathbb Q(\zeta_\ell)\) 类群的 \(\omega^{-i}\) 分量非零；Vandiver 猜想等价于偶数 \(i\) 的这些群全为零（[[vandiver-conjecture]]）。它是关于平凡特征、即关于 \(\mathbb Q\) 上的群的消失陈述。

由 (V) 得不到关于 Vandiver 猜想的信息（就目前所知）。设 \(\ell\nmid[E:\mathbb Q]\)。\(\text{Ш}^1_\ell(\mathbb Q,i)\) 的类经膨胀是 \(H^1(G_{\mathbb Q},W_i)\) 中的类，\(W_i=\mathbb Q_\ell/\mathbb Z_\ell(-i)\)；限制到 \(G_E\) 是单射，因为 \(\operatorname{cor}\circ\operatorname{res}=[E:\mathbb Q]\) 在 \(\ell\) 准素的群上可逆（[[continuous-group-cohomology]] 的 (b)）。限制后的类在 \(\ell\) 之外不分歧，在 \(\ell\) 上方各位处局部平凡，所以来自 \(H^1(G_{E,S_\ell},W_i)\)，并且落在 \(\text{Ш}^1_\ell(E,i)\) 中（\(G_{E,S_\ell}\) 不是 \(G_{\mathbb Q,S_\ell}\) 的子群，所以要经过 \(G_{\mathbb Q}\) 与 \(G_E\)）。于是 \(h_\ell(\mathbb Q,i)\le h_\ell(E,i)\)，(V) 给出 \(\sum_\ell\log\ell\sum_{i<t}h_\ell(\mathbb Q,i)\le\exp(\tfrac12x^\varepsilon)\)（\(\ell\) 取不整除 \([E:\mathbb Q]\) 的奇素数）。这是非负项之和的上界，界随 \(x\) 趋于无穷；它不能迫使任何一项为零。若 Vandiver 猜想在某个 \(p\) 处不成立，变为正的只是 \(i\) 落在模 \(p-1\) 的某些剩余类中的项；对固定的 \(p\)，这些长度由 Iwasawa 理论控制，只在有限个中心附近变大（[[zp-extensions]]），总贡献是 \(t\) 的多项式量级，远小于 \(\exp(\tfrac12x^\varepsilon)\)。

由 Vandiver 猜想也得不到 (V)（就目前所知）。对 \(\ell\nmid[E:\mathbb Q]\)，\(\text{Ш}^1_\ell(E,i)\otimes\mathcal O\) 分解为 \(\operatorname{Gal}(E/\mathbb Q)\) 的 \([E:\mathbb Q]\) 个特征 \(\eta\) 的分量（[[sign-decomposition]]）。Vandiver 猜想只控制 \(\eta=1\) 的分量中偶数 \(i\) 的部分。它不涉及其余约 \(4x^{2+8\varepsilon}\) 个特征的分量，不涉及 \(\ell=2\) 与整除 \([E:\mathbb Q]\) 的 \(\ell\)，也不涉及减部；减部一般不为零（\(\ell=37\)、\(i=31\)），由 Bernoulli 数控制。对非平凡的偶特征，没有类似的消失定理或猜想可用；实交换域的类群的 \(\ell\) 部分可以非零。即使承认 Vandiver 猜想与减部的定理，剩下的非平凡特征的加部正是路线要用自守形式的同余去界的部分（[[plus-part-bound-p]]）。

所以“Vandiver 猜想的弱化”的含义是：(V) 对加部的要求比消失弱得多（一个加权总和的极大的上界），但一致性的要求强得多（次数约 \(4x^{2+8\varepsilon}\) 的一族域、直到 \(x^{401}\) 的扭、全部 \(\ell\)、加部与减部一起）。

### 代码中的证明结构

在代码中 (V) 是一个定理：它由弱局部–整体陈述 (LG)（[[weak-local-global-lg]]）与同构基变换（[[isobaric-base-change-bc]]）推出，两者在代码中也有证明 {{status:code-review}}。依赖计算显示这一推导只依赖 Lean 的三条标准公理 {{status:third-party}}。推导的结构是：

1. 符号分解：对奇素数 \(\ell\)，长度分成加部与减部之和（[[sign-decomposition]]）；
2. 窗口定理 \((\mathrm{Win})\)：在由 \((\mathrm{Iw})\)、例外扭与有效有限性 (K) 选出的窗口上，\(\ell=2\) 部分与有限个小素数的部分至多 \(\exp(x^{4\varepsilon/5})\)（[[window-theorem-w]]、[[window-lemma]]、[[effective-finiteness-k]]）；
3. 减部界 \((\mathrm M^-)\)：奇素数的减部至多是 \([E:\mathbb Q]\)、\(t\) 与导子的多项式（[[minus-part-bound-m]]）；
4. 加部界 (P)：在同一窗口上，奇素数的加部至多 \((N_Et)^C+C\exp(x^{4\varepsilon/5})\)，用自守形式之间的同余（[[plus-part-bound-p]]）；
5. 组装：三部分之和对大的 \(x\) 不超过 \(\exp(\tfrac12x^\varepsilon)\)（[[joint-window-statement]]）。

### 追踪到哪里

有可读的完整书面证明的：符号分解；例外扭引理与窗口引理；由 \((\mathrm{Win})\)、\((\mathrm M^-)\)、(P) 组装出 (V)；由本征空间界与 Stickelberger 界推出 \((\mathrm M^-)\)；\(\text{Ш}\) 的长度不超过 \(H^2\) 的长度 {{status:paper}}。由 \((\mathrm{Iw})\) 的两个子句、(K) 与窗口引理推出 \((\mathrm{Win})\) 的证明是相对的：它还用到 \(h_2(E,i)\le1+h_2(L_1,i)\) 这一引理与层的判别式的界 \(\log(2|d_{L_2}|)\le c_0x^{\varepsilon/4}\)，两者的证明都没有读过。只有形式陈述、证明没有读过的：本征空间界 \((\Psi)\)（代码中经 Poitou–Tate 对偶与不分歧正交性得到一个互反律，再用 Gauss 和的 Euler 系论证，约七千行）；减部在 \(\ell\mid[E:\mathbb Q]\) 时的 Stickelberger 界；有效有限性 (K) 与 Borel 型秩界 (BO)（同调稳定性等，数百个文件）；由塔条件推出 \((\mathrm{Iw})\)；由有界秩推出塔条件；Ferrero–Washington 定理的形式证明；\(\ell=2\) 处中心个数对 \((q,d)\) 的一致性；加部界 (P) 的全部计数，包括秩三与秩四的自守性提升与 Kato 定理的形式。

## 例子

左边有多大。取 \(\psi=1\)，于是 \([E:\mathbb Q]=4\cdot2^e\)，每个奇素数都与它互素。对奇数 \(i\)，\(h_\ell(\mathbb Q,i)\) 等于 \(B_{i+1}/(i+1)\) 的分子的 \(\ell\) 进赋值（Mazur–Wiles 定理与 Poitou–Tate 对偶），而由上面的单射，\(h_\ell(E,i)\ge h_\ell(\mathbb Q,i)\)。所以 (V) 的左边至少是 \(M(t)=\sum_{i<t,\ i\ \text{奇}}\log\bigl|\text{分子}(B_{i+1}/(i+1))\bigr|\)。这个和的增长可以直接算出：分子的绝对值至少是 \(|B_{2k}/(2k)|\)，而 \(|B_{2k}|=2(2k)!\,\zeta(2k)/(2\pi)^{2k}\)，所以由 Stirling 公式 \(\log|\text{分子}(B_{2k}/2k)|\ge2k\log(2k)-2k(1+\log2\pi)-\log(2k)\)；对 \(2k=i+1\le t\) 求和得 \(M(t)\ge(\tfrac14+o(1))t^2\log t\)。计算一栏给出具体的值：\(t=100\) 时 \(M(t)=3699.9\)，\(t=300\) 时 \(55241.5\)，与 \(\tfrac14t^2\log t\) 之比从 \(0.32\) 增到 \(0.43\)（[计算一栏](#/computations?at=sha-bernoulli)）。取 \(t=\lfloor x^{401}\rfloor\)，左边的对数约为 \(802\log x\)，左边至少是 \(x^{802}\) 的量级。因此任何形如 \(\tfrac12x^\varepsilon\) 的界都不可能成立，而 \(\exp(\tfrac12x^\varepsilon)\) 只在 \(x\) 极大时才超过 \(x^{802}\)。

在多大的 \(x\) 上。对 \(\varepsilon=\tfrac1{53}\)，减部的多项式界 \(3[E:\mathbb Q]t^2\log(tN_E)\)（取 \([E:\mathbb Q]=8x^{2+8\varepsilon}\)、\(t=x^{401}\)、\(\log(tN_E)=2x^{\varepsilon/4}\)）从 \(\log x\approx741.6\)（\(x\approx10^{322}\)）起才不超过 \(\exp(\tfrac12x^\varepsilon)\)，那里 \(x^\varepsilon\approx1.19\times10^6\)；\(\ell=2\) 的项 \(\log2\cdot\exp(x^{4\varepsilon/5})\) 从 \(\log x\approx176.9\) 起不超过它。\(\varepsilon=\tfrac1{100}\) 时两个阈值是 \(\log x\approx1467\) 与 \(334\)。按上一段，\(\varepsilon=\tfrac1{53}\) 时 (V) 的结论要求 \(\tfrac12x^\varepsilon\ge802\log x\) 左右，在 \(\log x\) 约 \(741\) 以下不可能成立；例如 \(\log x=700\) 时 \(\tfrac12x^\varepsilon\approx2.7\times10^5\)，而 \(802\log x\approx5.6\times10^5\)。(V) 只断言对充分大的 \(X\) 成立，这与此不矛盾，但说明这些都是渐近的存在性论证。

## 在本问题中的作用

(V) 是这条路线在 Galois 一侧的输入，与可除性、阿基米德侧一起构成几何核心（[证明路线](#/book/part-statement)）。它经宿主供给决定了整个论证的窗口（[[supply-theorem]]、[[windows-of-exponent]]），又经 \(\text{Ш}\) 预算与缺陷界控制扭位处的整性损失（[[sha-budget]]、[[divisibility-link-condition]]）。它的加部是承重点 (D)（[[load-bearing-d-sha-plus]]），想法的来历见 [[vandiver-weakening-idea]]。

## 出处

- paper-rubinstein-zeta §III.9.1（Theorem G 的陈述，从 \(x^{401}\) 到 \(x^{400}\) 的缩放，\(t\le x^{400}\)），§III.9.2（Proposition G2：由界到分母，\(\sqrt b\le b\) 已足够），§III.9.3（为何是 Vandiver 型），§III.9.4（证明结构与输入表；该节作者所在测试组的依赖计算：推导只依赖三条标准公理；(LG) 被传入两次，所在结构体的字段有一处从未被读取），§III.9.5（\(\mathbb Q\) 与 \(\mathbb Q(\sqrt{-1})\) 上的情形、尺度 \(\log x\approx742\)），§III.9.6。
- paper-jaswal-zenodo §5.1（Theorem 5.1），§5.2（证明结构，Huber–Kings 公式需要调节子的下界），Table 1。
- paper-adriazola-route §4.6（(V) 的通用部分的重构），§6（R4），§9（R5 以 R4 为唯一的几何输入，(V) 进入两次）。
- paper-zhang-ihes §5.3–§5.6（Proposition 5.3、Lemma 5.5、组装）；paper-naskrecki-guide §6；paper-kramer-unpacking Ch. 9。
- alpoge-remark，时间线第 17 条与脚注 6。
- Mazur–Wiles 1984（主猜想；奇数次扭的长度）；Bernoulli 数的公式 \(|B_{2k}|=2(2k)!\zeta(2k)/(2\pi)^{2k}\)：Washington 1997。
- alpoge-lean-archive：`src/Development/AutomorphicArithmetic/CharacterBoxes/ExistsPageN.lean`（`VVle`、`IsChiField`、`WinPair`、`PageN`、`VAt`、`VWinAt`、`VWin`）；`src/Development/AutomorphicArithmetic/CharacterBoxes/SupplyChi.lean`（`UpperTheory.Top.supplyChi`）；`src/Development/AutomorphicArithmetic/CharacterBoxes/WinPairs.lean`（`UpperTheory.Top.winPairs`）；`src/Development/AutomorphicArithmetic/CharacterBoxes/EventuallyRankLeRpowOfLtOneDivFiftytwo.lean`；`src/Development/AutomorphicArithmetic/CharacterBoxes/DivinNOfHypV.lean`（`HypV`、`divinN_of_hypV`）；`src/Formalism/SharpRestriction/GlobalTheoremInputs.lean`（`LinkN_at`、`vvTerm`、`etaSum`、`DIVinN_at`）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/ModularityArgument/ThresholdArguments/DenseThresholdCases/VwinOfRow.lean`（`UpperTheory.One.vwin_of_row`）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/HeightAndVanishing/JointWinOfCounts.lean`（`UpperTheory.V.HV.vwin_of_counts`）；`src/Development/AutomorphicArithmetic/CharacterBoxes/MainConclusion.lean`。
