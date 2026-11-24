## 陈述

记号同 [[sha-window-bound-v]] 与 [[plus-part-to-characters]]：\(\psi\) 本原，导子 \(M\)，阶 \(o\)；\(E=E_{\psi,e,q,d}\) 是 \(\chi\) 域；\(h^+_\ell(E,i)\) 是 \(\text{Ш}^1_\ell(E,i)\) 加部的长度（[[sign-decomposition]]）；\(p_K,h^\ast,p_1\) 与 \(B_\psi\) 见 [[case-split]]。

加部界 (P)。对每个本原特征 \(\psi\)，存在常数 \(C\) 与素数 \(r_1,r_2\)，使得：对每个 \(0<\varepsilon<\tfrac1{52}\) 与 \(A_1\)，存在 \(X_0\)，对一切满足 \(e(x)\ge2\)、\(2^{e(x)}\le x^{A_1}\)、\(2\le t(x)\le x^{401}\)（\(x\ge2\)）的函数 \(e,t\)，一切 \(X\ge X_0\)，一切素数 \(q\equiv3\pmod8\)、\(d\equiv7\pmod{16}\)（与 \(M\) 互素），只要
\[
2X^{401}+1<q,d,\qquad M,\,o,\,p_K,\,h^\ast,\,p_1,\,r_1,\,r_2<q,d,\qquad\log(qd)\le X^{\varepsilon/(4J)},
\]
那么对窗口定理 \((\mathrm{Win})\) 给出的每个窗口 \([Y,Y^2]\)（[[window-theorem-w]]）与每个 \(x\in[Y,Y^2]\)，\(\chi\) 域 \(E=E_{\psi,e(x),q,d}\) 的加部对奇素数 \(\ell\) 与 \(0<i<t(x)\) 有限，并且
\[
\sum_{\ell\ \text{奇}}\log\ell\sum_{0<i<t(x)}h^+_\ell(E,i)\ \le\ \bigl(\operatorname{cond}(E)\,t(x)\bigr)^C+C\exp\bigl(x^{4\varepsilon/5}\bigr).
\]
这里 \(J\) 是 \((\mathrm{Win})\) 的指数。第二项来自 \(B_\psi\) 中的有限个小素数；没有它，界关于导子与扭的个数是多项式。

定理（由计数推出 (V)）。Poitou–Tate 对偶、局部有限性与局部对偶、有效有限性 (K)、窗口定理 \((\mathrm{Win})\)（取 \(401\)）、减部界 \((\mathrm M^-)\) 以及计数陈述 (CI)、(CII)、(CIII)、(CV)、(CZ) 合起来推出 \(\text{Ш}\) 窗口界 (V)。

推导分两段，都在代码中：计数推出 (P)，见下面的证明；\((\mathrm{Win})\)、\((\mathrm M^-)\)、(P) 推出 (V)，见 [[joint-window-statement]]。

## 证明

(P) 由五步得到，每一步都有单独的页面。

1. 化为特征（[[plus-part-to-characters]]）：对 \(\ell\notin B_\psi\)，\(h^+_\ell(E,i)=\sum_{\eta\in X_i}V(i,\eta)\)，其中 \(V(i,\eta)\) 是 \(\mathbb Q\) 上扭系数 \(\eta^{-1}\chi_{\mathrm{cyc}}^{-i}\) 的 Selmer 长度；对 \(\ell\in B_\psi\) 多一个显式损失。前者有完整证明，后者的损失估计只从代码中读到。
2. 分情形（[[case-split]]）：每个 \((\ell,i,\eta)\) 落入情形 \(\mathrm{I}\)、\(\mathrm{Z}\)、\(\mathrm{II}\)、\(\mathrm{III}\)、\(\mathrm{IV}\)、\(\mathrm{V}\) 之一。完整证明。
3. 各情形的计数：(CZ) 有完整证明（[[case-z-trivial]]）；(CIV) 由层界、\((\mathrm C'\mathrm V)\) 由 (K) 与 Poitou–Tate 得到，推导完整（[[pointwise-plus-bound]]）；(CI) 由单特征同余界 (OC) 与形式计数 (NU) 推出，推导完整（[[one-character-congruence-oc]]）；\((\mathrm{CII})\wedge(\mathrm{CIII})\) 由 \(\mathrm{GSp}_4\) 自守性 (Sp4) 推出（[[gsp4-automorphy-sp4]]）；(CV) 由秩三的 \(R=\mathbb T\) 陈述 (RT3) 推出（[[r-equals-t-rt3]]）。
4. 外和、内和与逐点加部界 (Ppt)，以及在 \((\mathrm{Win})\) 的窗口上由 (Ppt) 推出 (P)（[[pointwise-plus-bound]]）。外和与最后一步有完整证明；内和与 (Ppt) 的推导写出了，但用到第 1 步中只从代码读到的损失估计。
5. 深的输入 (OC)、(NU)、(Ka)、(Sp4)、(RT3) 与 (K) 都由扩展假设表 \(H'\) 推出，而 \(H'\) 来自弱局部–整体陈述 (LG)、同构基变换 (BC)、下降 (Desc) 与代码中证明的文献定理（[[lg-to-counting-chain]]）。

所以从计数陈述到 (P) 的推导已经写出，只有内和所用的损失估计是从代码中读到的 {{status:paper}}；(CI)、(CII)、(CIII)、(CV) 本身只作为代码中的陈述读过，它们的证明没有读。

### 机制

加部是 Vandiver 部分：减部的长度由广义 Bernoulli 数控制（[[minus-part-bound-m]]），加部没有这样的公式（[[vandiver-conjecture]]）。路线用自守形式来界它。一个 Selmer 类给出一个剩余可约的 Galois 表示；在主情形，长度被自守点上 \(\operatorname{tr}\rho(\sigma)-\Psi(\sigma)-1-\Psi(\sigma)^{-1}\) 的赋值界住；这些赋值对一切 \(\ell\) 的和是一个非零整数的对数，而这个整数的大小由自守形式的个数控制。这要求形变环的每个点都是自守的，即剩余可约表示的 \(R=\mathbb T\) 型陈述。Ribet、Mazur–Wiles、Bellaïche–Chenevier 用同余构造 Selmer 类（[[residually-reducible-automorphy]]）；这里同余用来界住它们。

### 追踪到哪里

有完整可读证明的：符号分解（[[sign-decomposition]]），\(\ell\nmid[E:\mathbb Q]\) 时化为特征，分情形，情形 \(\mathrm{Z}\)，(CIV) 与 \((\mathrm C'\mathrm V)\) 的推导，外和，由 (OC) 与 (NU) 推出 (CI)，以及 (V) 的组装。相对于一个只从代码读到的损失估计写出的：内和与 (Ppt)。只读了陈述的：(OC)、(NU)、(Ka)、(Sp4)、(RT3) 及其姊妹陈述，(K)，以及 \(H'\) 的各项。代码中这些都是定理。秩四自守性论证与拼接引理的小叶子没有读完；各情形的计数、它们的和、由一个非零整数给出的界以及秩四的陈述，都没有找到已发表的对应。整体评估见 [[load-bearing-d-sha-plus]]。

## 例子

\(\psi=1\)。\(B_\psi=\{3,7\}\)，情形 \(\mathrm{III}\) 是空的。在小宿主 \(N_h=4048\)、\(t=4\) 上，\(B_\psi\) 之外只有 \((\ell,i)=(5,2)\) 不在情形 \(\mathrm{I}\)（[[pointwise-plus-bound]] 的例子）。在窗口上，\(e(x)\approx(2+8\varepsilon)\log_2x\)，每个 \((\ell,i)\) 有约 \(2x^{2+8\varepsilon}\) 个特征 Selmer 群，\(i\) 一直到 \(x^{401}\)。

大小。取 \(\varepsilon=\tfrac1{53}\)、\(\log x=742\)（减部的多项式界开始小于 \(\sqrt b\) 的尺度，见 [[joint-window-statement]]）：\(x^{\varepsilon/4}=\exp(3.5)\approx33.1\)，\(x^{4\varepsilon/5}=\exp(11.2)\approx73130\)，\(\tfrac12x^\varepsilon=\tfrac12\exp(14)\approx601302\)。在窗口上 \(\log(\operatorname{cond}(E)t)\le2x^{\varepsilon/4}\)（[[joint-window-statement]]），所以第一项不超过 \(\exp(66C)\)，第二项约为 \(\exp(73130)\)，都要与 \(\sqrt b=\exp(601302)\) 比较。第二项的指数只有 \(\sqrt b\) 的指数的约八分之一；第一项是否也小于 \(\sqrt b\)，取决于代码没有给出的常数 \(C\)（需要 \(C\) 小于约 \(9000\)）。

## 在本问题中的作用

(P) 是 \(\text{Ш}\) 窗口界 (V) 的三部分之一（另两部分是由 \((\mathrm{Win})\) 界住的 \(\ell=2\) 处的项，以及奇素数处的减部 \((\mathrm M^-)\)；\(B_\psi\) 中的小素数属于 (P)，经 \((\mathrm{Win})\) 给出的层界进入），(V) 经宿主的供给与扭位处的损失进入论证（[[sha-window-bound-v]]）。(P) 是 (V) 中 Vandiver 型的部分，是承重点 (D)（[[load-bearing-d-sha-plus]]）。它的一个副产品是：把其中的计数特化到 \(\mathbb Q\)，会得到一种弱化的 Vandiver 陈述（[[one-character-congruence-oc]] 的例子，[[vandiver-weakening-idea]]）。

## 出处

- paper-jaswal-zenodo §5.2（“The plus part”：化为特征、分情形、Count I 到 Count V、组装后的界 \((\operatorname{cond}(E)t)^C+C\exp(x^{4\varepsilon/5})\)；没有找到加部的多项式界的文献），Table 1。
- paper-rubinstein-zeta §III.9.4（分解表；列表 (C)：CountI–CountV、SumIn、SumOut、PropGK、SymplecticFourImageDense 看来是新的），§III.9.3（Vandiver 型）。
- paper-adriazola-route §4.6（一般部分的机制），§1.3（内部包 PC-7）。
- paper-zhang-ihes §5.4（加部用 U(3) 与 \(\mathrm{GSp}_4\) 上的同余与自守性提升；界的形状 \((N_Eh')^C+CB_{\mathrm{exc}}\)）。
- alpoge-lean-archive，以下路径都在 `src/Development/AutomorphicArithmetic/AutomorphicVarieties/` 之下：`PrimeSetBoundDataOfPrimitiveChar.lean`（`HVAt`、`ThmHV`、`JointWin`、`admitted`、`PrimePair`）；`HeightAndVanishing/ThmHV.lean`（`thmHV`）；`HeightAndVanishing/JointWinOfCounts.lean`（`pointHV_of_counts`、`thmHV_of_counts`、`jointWin_of_counts`、`vwin_of_counts`）；`LengthEqAddEigen.lean`（`ShaPlus`、`plusLen`、`VVplusLe`）；`ModularityArgument/ThresholdArguments/DenseThresholdCases/HVCore.lean`（`Core.of_four_alt`）。
