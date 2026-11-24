## 陈述

记账的大小一侧带着一个常数 \(\log\Omega\)：在[[seven-inequalities|七个不等式]]的 (A4) 中，它乘在各个顶的权重上。这一页把 \(\Omega\) 认作 CM 椭圆曲线的平均周期，给出它的三种等价写法，并记下代码怎样陈述它。记号同 [[main-term-cancellation]]：\(d\) 是素数，\(d\equiv7\pmod{16}\)（于是 \(d\equiv3\pmod4\)，\(d>3\)），\(K_0=\mathbb Q(\sqrt{-d})\) 的类数为 \(h\)，\(\chi=\chi_{-d}=(\tfrac\cdot d)\)，\(E\supseteq K_0\) 是宿主域（[[host]]），根判别式 \(\operatorname{rd}_E=|\operatorname{disc}E|^{1/[E:\mathbb Q]}\)。对判别式 \(-d\) 的约化型 \(Q=(a,b,c)\)，记 \(\tau_Q=\frac{-b+i\sqrt d}{2a}\)，\(y_Q=\operatorname{Im}\tau_Q=\frac{\sqrt d}{2a}\)。

定义。这条路线的 **CM 周期**是满足
\[
\log\Omega=\gamma+\log\frac\pi v-\frac{L'}L(1,\chi),\qquad v=\tfrac12\operatorname{rd}_E
\]
的正数 \(\Omega\)。\(\chi\) 是实特征，所以 \(\frac{L'}L(1,\chi)\) 是实数。

命题（CM 周期的三种写法）。在上述记号下，
\[
\begin{aligned}
\text{(i)}\quad \log\Omega&=\frac1h\sum_Q\log\bigl(4\pi y_Q\,|\eta(\tau_Q)|^4\bigr)-\log\frac{\operatorname{rd}_E}{\sqrt d},\\
\text{(ii)}\quad \log\Omega&=\frac1h\sum_{m=1}^{d-1}\chi(m)\log\Gamma\Bigl(\frac md\Bigr)-\log\operatorname{rd}_E,\\
\text{(iii)}\quad \log\Omega&=\frac{L'}L(0,\chi)-\log\frac{\operatorname{rd}_E}d .
\end{aligned}
\]
特别地 \(\Omega=\operatorname{rd}_E^{-1}\prod_{m=1}^{d-1}\Gamma(m/d)^{\chi(m)/h}\)。\(E=K_0\) 时 \(\operatorname{rd}_E=\sqrt d\)，\(\Omega\) 就是 \(4\pi y_Q|\eta(\tau_Q)|^4\) 在理想类上的几何平均，即 \(K_0\) 的**平均 CM 周期**；宿主域更大时，再除以 \(\operatorname{rd}_E/\sqrt d\)，这是相对差积 \(\mathfrak D_{E/K_0}\) 的贡献。

## 证明

三种写法来自同一个计算，这个计算在本书中只证明一次。(i) 就是 [[main-term-cancellation]] 的命题 2：它的第一式是类平均 \(\frac1h\sum_Q\log(4\pi y_Q|\eta(\tau_Q)|^4)=\gamma+\log\frac{2\pi}{\sqrt d}-\frac{L'}L(1,\chi)\)，即 Kronecker 极限公式对理想类的平均；再由 \(\frac\pi v=\frac{2\pi}{\operatorname{rd}_E}\) 得 \(\log\frac\pi v=\log\frac{2\pi}{\sqrt d}-\log\frac{\operatorname{rd}_E}{\sqrt d}\)。

(ii) [[chowla-selberg-formula|Chowla–Selberg 公式]]取对数，单位根个数 \(w=2\)，说的是类平均等于 \(-\tfrac12\log d+\frac1h\sum_m\chi(m)\log\Gamma(m/d)\)。代入 (i)，并用 \(-\tfrac12\log d-\log\frac{\operatorname{rd}_E}{\sqrt d}=-\log\operatorname{rd}_E\)。

(iii) Chowla–Selberg 公式证明的第二步由 \(L(s,\chi)\) 的函数方程得到 \(\frac{L'}L(1,\chi)=\gamma+\log\frac{2\pi}d-\frac{L'}L(0,\chi)\)。代入定义，\(\log\Omega=\log\frac{2\pi}{\operatorname{rd}_E}-\log\frac{2\pi}d+\frac{L'}L(0,\chi)\)，即 (iii)。∎

相对差积经由判别式的传递公式进入：\(\log\frac{\operatorname{rd}_E}{\sqrt d}=\frac1{[E:\mathbb Q]}\log N_{E/\mathbb Q}(\mathfrak D_{E/K_0})\)，证明与 [[main-term-cancellation]] 的命题 2 一起给出。

### 代码中的陈述

代码按定义中的式子定义 \(\log\Omega\)，并证明它等于 \(\gamma+\log\frac{2\pi}{\operatorname{rd}_E}-\frac{L'}L(1,\chi)\)，即把 \(\pi/v\) 写成 \(2\pi/\operatorname{rd}_E\)；其中的特征是模 \(d\) 的 Legendre 符号，因为 \(d\equiv3\pmod4\)，它就是 \(\chi_{-d}\)。这个数是一个周期，则是另一条陈述。设 \(\mathfrak c\) 是 \(\mathcal O_{K_0}\) 中与 \(2d\) 互素的理想，把它放缩成格 \(\Lambda=\delta\mathfrak c\subset\mathbb C\)，\(\delta^{12}=\Delta(\mathfrak c)\)，使 \(\Lambda\) 的 Weierstrass 判别式为 \(1\)。设数域 \(M\subset\mathbb C\) 含有 \(g_2(\Lambda)\)、\(g_3(\Lambda)\) 与宿主数据的坐标；对嵌入 \(\rho\colon M\to\mathbb C\)，记 \(\Lambda^\rho\) 为不变量是 \(\rho(g_2(\Lambda))\)、\(\rho(g_3(\Lambda))\) 的格。宿主数据的每个无穷位附有一个秩一的 \(\mathcal O_M\) 格 \(\ell\subset M\)，对 \(0\neq s\in\ell\)，陈述是
\[
\frac1{[M:\mathbb Q]}\Bigl(2\log\,[\ell:\mathcal O_Ms]-\sum_{\rho\colon M\to\mathbb C}\log\frac{\pi|\rho(s)|^2}{\operatorname{area}(\Lambda^\rho)}\Bigr)=\log\Omega .
\]
左边是 \(\ell\) 在 \(\rho\) 处取度量 \(\pi|\rho(s)|^2/\operatorname{area}(\Lambda^\rho)\) 时规范化 Arakelov 次数的两倍，也就是共轭曲线 \(\mathbb C/\Lambda^\rho\) 的规范化周期取对数后对全部嵌入的平均，这正是标题里的“平均周期”。陈述对所有这样的 \(\mathfrak c\) 与 \(M\) 成立，在代码中是定理 {{status:code-review}}。从数学上说，从 \(M\) 的嵌入上的平均过渡到 (i) 中的类平均，靠的是复乘的主定理（[[main-theorem-cm]]）：共轭作用置换理想类。代码的证明怎样完成这一步，这里没有读。

## 例子

\(d=7\)：\(h=1\)，唯一的约化型是 \((1,1,2)\)，\(\tau=\frac{-1+i\sqrt7}2\)；\(\chi(m)\) 在 \(m=1,2,4\) 处为 \(1\)，在 \(m=3,5,6\) 处为 \(-1\)。类平均是 \(1.4265019668\)，所以 \(\mathbb Q(\sqrt{-7})\) 的平均 CM 周期是
\[
\Omega_{K_0}=\frac1{\sqrt7}\,\frac{\Gamma(\frac17)\Gamma(\frac27)\Gamma(\frac47)}{\Gamma(\frac37)\Gamma(\frac57)\Gamma(\frac67)}=e^{1.4265019668}=4.1641075 .
\]
写法 (iii) 可以核对：\(\frac{L'}L(0,\chi_{-7})=0.4535468923\)，而 \(0.4535468923+\tfrac12\log7=1.4265019668\)。

宿主域的影响：\(E=\mathbb Q(\sqrt{-7},\sqrt2)\) 是含 \(K_0\) 的四次 Galois CM 域，\(|\operatorname{disc}E|=7\cdot8\cdot56=3136\)（三个二次子域判别式之积），所以 \(\operatorname{rd}_E=3136^{1/4}=2\sqrt{14}=7.4833\)。传递公式给出 \(N(\mathfrak D_{E/K_0})=3136/49=2^6\)：素数 \(2\) 在 \(K_0\) 中分裂，它上面的两个素理想在 \(E\) 中都分歧。于是 \(\log\frac{\operatorname{rd}_E}{\sqrt7}=\log2\sqrt2=1.0397208\)，\(\log\Omega=1.4265020-1.0397208=0.3867812\)。

类平均恒等式已对 \(7\le d\le83\) 的十二个素数核对到 30 位（[计算一栏](#/computations?at=cm-period)），Chowla–Selberg 的乘积形式对十五个基本判别式核对过，其中包括 \(d=7,23,47,71,163\)（[计算一栏](#/computations?at=chowla-selberg)）。

## 在本问题中的作用

这个常数在大小一侧出现两次。在 (A4) 中，各个顶经由周期映射的高度贡献 \(-m\,a_\tau\log\Omega\)（[[period-map-height]]）；在协体积界中，平坦截面在每个嵌入处贡献 \(\tfrac{p-q}2\log\Omega\)（[[cusp-form-covolume-bound]]）。可除性一侧，同一个数 \(\frac{L'}L(1,\chi)\) 出现在[[inert-prime-identity|惰性素数恒等式]]的主项中，两处相消（[[main-term-cancellation]]）：这次相消是方法能够成立的原因。数 \(v=\tfrac12\operatorname{rd}_E\) 经 \(\log\Omega\) 进入 (A4)，又以相反的符号进入水平的计数 (A6)，因而在结论中消去；但两侧必须是同一个 \(v\)，所以出现的是宿主域的周期，而不只是 \(K_0\) 的周期。阿基米德侧 Gram 估计中的常数 \(\Gamma_P\) 与 \(\Omega\) 无关（[[near-orthogonality-theorem-s]]）。

## 出处

- Chowla–Selberg 1967（类群上周期之积；类和及其用 \(\Gamma\) 值的表示，§12）；Siegel 1961、Lang 1987（Kronecker 第一极限公式）；Neukirch 1999（判别式的传递公式）。
- paper-adriazola-route §4.6（\(\log\Omega=\gamma+\log\frac\pi v-\operatorname{Re}\frac{L'}L(1,\chi_d)\) 是周期，归档的平均周期陈述就是 Chowla–Selberg 公式，并与 Proposition 5.1 相消；进入协体积界的周期是 \(\mathbb Q(\sqrt{-d})\) 的周期）。
- paper-jaswal-zenodo §4.1（带 \(\operatorname{rd}_E\) 的 \(\log\Omega\)；类平均恒等式的形式 \(\frac1h\sum_{\mathfrak c}\log(N(\mathfrak a\mathfrak c)^6|\Delta(L_{\mathfrak c})|)=12\log2\pi-6\log d+6\gamma-6\frac{L'}L(1,\chi_{-d})\)；写法 \(\log\Omega=\frac{L'}L(0,\chi_{-d})-\log(\operatorname{rd}_E/d)\)），Table 3 第 9 步（用 \(\Gamma\) 值的表示在归档中没有证明）。
- paper-rubinstein-zeta §I.7，式 (I.33)–(I.34)（\(\Omega\) 与 \(\Omega_E\)；\(\mathbb Q(i)\) 的 \(\Omega=\Gamma(\frac14)^4/(4\pi^2)\)），Part II §6.6，式 (6.3)（\(v=\operatorname{rd}_E/2\)）。
- alpoge-lean-archive：`Development/AbelianVarietyTheory/BlockTheory/GlobalSignature/MeanPeriodLogarithms.lean`（`MeanPeriodAt`、`MeanPeriod`、`logOmVal_eq`）；`Formalism/SharpRestriction/GlobalSchurBounds/GeneralLinearActions/IsDiscriminantTwelfthRootOfIdealLattice.lean`（`logOmVal`、`area`、`lamOf`、`IsCurveIdeal`、`IsDiscriminantTwelfthRootOfIdealLattice`、`lamConj`、`DataIn`、`mmM`、`ellT`、`logMet`、`meanLogOm`）；`Formalism/LocalToGlobal/KernelLattices/ColumnData.lean`（`chK`、`logDerivativeAtOne`）；`Development/AbelianVarietyTheory/Proofs/DivisorProofs/MeanLogPeriodChowlaSelbergStatement.lean`（`meanLogPeriod_chowlaSelberg`）；`Development/AbelianVarietyTheory/Proofs/DivisorProofs/ClassMeanLogNormDiscChowlaSelbergStatement.lean`（`classMean_log_norm_disc_chowlaSelberg`）。
- 数值：\(\Gamma\)、\(\eta\) 与 \(L'/L\) 的值用 mpmath 算到 30 位。
