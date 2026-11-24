## 定义

设 \(E/F\) 是 CM 扩张（\(F\) 全实），\(X\) 是 \(E\) 上的全定 Hermite 空间（[[definite-unitary-groups]]）。对开紧子群 \(\mathcal K\)，商 \(U(X)(F)\backslash U(X)(\mathbb A_F)/\mathcal K\) 是有限集，可以等同于一个亏格中格的类 \(L_1,\dots,L_c\)（[[genus-and-class]]）。于是 \(U(X)\) 上的自守形式就是这有限个类上取值于一个有限维空间 \(Y\) 的函数，群上的积分变成按 \(1/|\operatorname{Aut}(L_i)|\) 加权的有限和（[[automorphic-forms-definite-unitary]]、[[siegel-mass-formula]]）。这一章的对象都建立在这个有限性上。

定义 1（一次提升）。设 \(X\subset X'\) 是全定 Hermite 空间，\(N=\dim X\)，\(N'=\dim X'\)，两边的类分别是 \(\{L_i\}\) 与 \(\{L'\}\)。一次**提升**（lift）是线性映射
\[
(K\varphi)(L')=\sum_i\frac1{|\operatorname{Stab}(L_i)|}\,\rho(L_i,L')\,\bigl(P_{\varphi(L_i)}(\partial)\,\Theta_{L_i,L'}\bigr)(0),
\]
其中 \(\rho(L_i,L')=\rho(L_i)\rho'(L')\) 是两个模为 \(1\) 的标量之积，\(\varphi(L_i)\) 等同于矩阵变量的一个多项式，\(P_{\varphi(L_i)}(\partial)\) 是相应的常系数微分算子。核 \(\Theta_{L,L'}\) 是格对 \((L,L')\) 的一个显式的全纯 theta 函数：它定义在矩阵变量的空间 \(\operatorname{Hom}(\mathbb C^{N},\mathbb C^{N'})^{\Phi}\) 上（\(\Phi\) 是 CM 型），对由 CM 椭圆曲线的周期格与 \(\operatorname{Hom}(L,L')\) 构成的格 \(\Lambda\) 有 theta 函数的拟周期性，也就是环面 \(\operatorname{Hom}(\mathbb C^N,\mathbb C^{N'})^\Phi/\Lambda\)（CM 椭圆曲线的一个幂）上一个线丛的全纯截面在原点附近的平凡化。它由 CM 曲线的规范化 sigma 函数 \(\sigma(z)e^{-s_2z^2/2}\) 对矩阵元取张量幂、对格的陪集求平均、再用一个有限 Heisenberg 群的作用扭过而得到。所以提升的矩阵元是格对的 theta 函数在原点的导数。这条路线中的提升在微分之前与之后各乘一个固定的、处处非零的函数的整数次幂，两个指数由 Harish-Chandra 参数决定（[[words-and-codes]]）；这两个规范化因子不影响下面的论证。

定义 2（提升链）。设 \(X_0\subset X_1\subset\dots\subset X_m\) 是全定 Hermite 空间，\(\dim X_j=N_j=k+j(t+1)\)。**提升链**（chain of lifts）是一列提升 \(K_j\)，从 \(U(X_{j-1})\) 上的形式到 \(U(X_j)\) 上的形式（\(1\le j\le m\)）；第 \(j\) 次提升的权是 \(\kappa_j=\tfrac12\bigl(k+(2j-1)(t+1)\bigr)\)，每步增加 \(t+1\)。形式 \(\varphi\) 的**列**（column）是
\[
\operatorname{col}(\varphi)=K_m\circ\dots\circ K_1(\varphi).
\]
参数 \(k,m,t\) 的大小见 [[rank-scale-relation]]：链长 \(m\) 约为 \(\sqrt x\)，基秩 \(k\) 约为 \(x^{9/2}\)。

下面三个命题说明为什么这样的映射是合适的对象。

命题 1（可除性的指数相加）。设 \(\mathcal O\) 是系数域的整数环，\(p\) 是素数，\(\Lambda_j\) 是第 \(j\) 层形式空间中的 \(\mathcal O\) 格（\(0\le j\le m\)）。若 \(K_j(\Lambda_{j-1})\subset p^{e_j}\Lambda_j\) 对每个 \(j\) 成立，则
\[
\operatorname{col}(\Lambda_0)\subset p^{e_1+\dots+e_m}\Lambda_m .
\]
若在第 \(j\) 步与第 \(j+1\) 步之间插入算子 \(U_j\)，它只满足 \(p^{s_j}U_j(\Lambda_j)\subset\Lambda_j\)，则指数减去 \(s_1+\dots+s_{m-1}\)。

命题 2（大小是 Gauss 型的）。给 \(\mathbb C^r\) 上的多项式以内积 \(\langle P,Q\rangle=\int_{\mathbb C^r}P\bar Q\,\pi^{-r}e^{-|z|^2}\,dA(z)\)。则单项式两两正交，\(\|z^\nu\|^2=\nu!=\nu_1!\cdots\nu_r!\)。对多项式 \(P=\sum_\nu P_\nu z^\nu\) 与在原点附近全纯的 \(\Theta=\sum_\nu c_\nu z^\nu\)，
\[
|P(\partial)\Theta(0)|^2\le\|P\|^2\sum_{\nu}\nu!\,|c_\nu|^2,
\]
右边的和只取 \(P\) 中出现的单项式。

命题 3（可除性用同一单位度量）。设 \(\mathbb K\) 是 \(n\) 次数域，\(\beta\in\mathcal O_{\mathbb K}\) 非零，且 \(\beta\in p^e\mathcal O_{\mathbb K}\)。则
\[
\frac1n\sum_{\sigma\colon\mathbb K\to\mathbb C}\log|\sigma(\beta)|^2\ge2e\log p .
\]

由命题 2，\(a\) 阶矩阵元的平方大小至多是 \(a!\) 乘以 theta 函数的一个 Gauss 范数，对数为 \(a\log a+O(a)\)；由命题 3，在惰性素数 \(p\) 处被 \(p^{e}\) 整除给对数平方大小贡献 \(2e\log p\)。\(a\) 阶的矩阵元在惰性素数处的可除指数约为 \(a/p\)，而惰性素数占素数的一半，由算术级数中的 Mertens 定理
\[
\sum_{p\le a,\ p\text{ 惰性}}2\,\frac ap\log p=a\log a+O(a).
\]
所以可除性与大小的首项相同，比较落在 \(a\) 阶的项上。

### 核与 Weil 表示

经典的定号酉群之间的 theta 提升恰好是定义 1 的有限和形状：核是 \(\operatorname{Hom}(L,L')\) 的 theta 级数，由 [[weil-representation]] 给出，格的 theta 函数的 Taylor 系数是 theta 泛函在多项式向量上的值（[[global-theta-lift]]、[[weil-representation]]）。这条路线没有写出这一认同。它写出并核对的是三条联系：其一，链的抽象映射等于显式 theta 函数的“喷射”算子，这由构造成立；其二，可除性一侧的周期等于记录一侧的列配对；其三，周期配对 \(B_u\) 在等距与一个非零常数之下等于与一个 Poincaré 级数的内积（[[bessel-identity]]），它由 theta 积分的恒等式推出 {{status:code-review}}。没有一条陈述把核 \(\Theta_{L,L'}\) 等同于 Weil 表示的 theta 核。所以下面的陈述带着假设。

假设 (W)。对每个 \(j\)，有非零常数 \(c_j\)，使得对第 \(j\) 步的每对类 \((L,L')\) 与每个多项式 \(P\)，
\[
\bigl(P(\partial)\Theta_{L,L'}\bigr)(0)=c_j\,\theta_{\phi_P}(L,L'),
\]
其中 \(\theta_\phi\) 是对偶对 \((U(X_{j-1}),U(X_j))\) 的 Weil 表示的 theta 核，\(\phi_P\) 在无穷位取 Fock 模型中与 \(P\) 对应的多项式向量，在有限位取 \(\operatorname{Hom}(\hat L,\hat L')\) 的特征函数。

命题 4（条件陈述）。在 (W) 之下，第 \(j\) 次提升等于 \(c_j\) 乘以对偶对 \((U(X_{j-1}),U(X_j))\) 的整体 theta 提升，两边再各复合一个对角算子：在源上乘以 \(\rho(L)\) 与规范化因子，在目标上乘以 \(\rho'(L')\) 与规范化因子。相应地，列等于 \(c_1\cdots c_m\) 乘以在每两步之间插入这些对角算子之后的 \(m\) 次迭代 theta 提升 \(U(X_0)\to\dots\to U(X_m)\)（[[iterated-theta-lifts]]）；除非这些对角算子是常数，它不是迭代 theta 提升本身的倍数。

这条路线本身不以 (W) 为假设：记账只用到列链上格的不变量，而链与记录、Bessel 周期之间的联系由上面三条联系给出。凡把列称为经典意义下的迭代 theta 提升、把一步读作 Arthur 参数中加入一个块（[[words-and-codes]]）、把 \(B_u\) 读作经典的 Bessel 周期（[[bessel-periods]]）的地方，前提都是 (W)。

### 作为数据的链

定义 1 是这条路线实际使用的提升。把它抽象成数据结构时，一条链由每层的有限类集、阶整除公共整数的稳定子群、取值空间、模为 \(1\) 的标量、规范化的乘法因子与类对之间的线性映射组成。这个抽象的数据结构并不要求这些线性映射是 theta 核：例如核全取零映射的数据也满足它的全部要求，这时列映射恒为零。链的内容来自后面加在数据上的联系条件，其中最先的一条就是上面的第一条联系（[[tied-chain-condition]]）。

记录一侧还用到另外几族 Hermite 空间。记 \(r=k+m-1\)：

| 空间族 | 秩 | 号差 | 用途 |
|---|---|---|---|
| \(X_j\)，\(0\le j\le m\) | \(k+j(t+1)\) | 定号 | 提升链的核 |
| \(Y_j\)，\(0\le j\le m\) | \(r+jt\) | \(\bigl(r+jt-\lfloor\tfrac{m-j}2\rfloor,\lfloor\tfrac{m-j}2\rfloor\bigr)\) | 记录的 Weil 数据，\(j<m\) 时 \(X_j\hookrightarrow Y_j\) |
| \(W_j\)，\(1\le j\le m\) | \(r\) | \((k+j-1,m-j)\) | 记录的 Weil 数据 |
| \(V_j\)，\(1\le j\le m\) | \(r+t\) | 定号 | 记录的 Weil 数据 |
| \(\widetilde X\) | \(r+mt\) | 定号 | \(\widetilde X\cong Y_m\)，\(\widetilde X\subset X_m\) 余维 \(1\) |

提升的核用定号的一族 \(X_j\)；记录一侧的 Weil 表示用对偶对 \((Y_j,Y_{j+1})\)、\((Y_{m-1},\widetilde X)\) 与 \((V_j,W_j)\)（[整结构与记录](#/book/w-records)，[[cm-point-theta-kernels]]）。

## 证明

命题 1。对 \(j\) 归纳证明 \(K_j\circ\dots\circ K_1(\Lambda_0)\subset p^{E_j}\Lambda_j\)，\(E_j=e_1+\dots+e_j\)。\(j=1\) 是假设；若对 \(j\) 成立，则由线性，\(K_{j+1}(p^{E_j}\Lambda_j)=p^{E_j}K_{j+1}(\Lambda_j)\subset p^{E_j+e_{j+1}}\Lambda_{j+1}\)。插入 \(U_j\) 时，\(U_j(p^{E}\Lambda_j)=p^{E-s_j}\,p^{s_j}U_j(\Lambda_j)\subset p^{E-s_j}\Lambda_j\)。

命题 2。用极坐标，一个变量时
\[
\langle z^\mu,z^\nu\rangle=\frac1\pi\int_0^\infty\!\!\int_0^{2\pi}r^{\mu+\nu}e^{i(\mu-\nu)\vartheta}e^{-r^2}\,r\,d\vartheta\,dr,
\]
\(\mu\ne\nu\) 时角向积分为 \(0\)；\(\mu=\nu\) 时它等于 \(\int_0^\infty2r^{2\nu+1}e^{-r^2}dr=\int_0^\infty t^\nu e^{-t}dt=\nu!\)。多个变量时被积函数分离，范数相乘。又 \(\partial^\nu z^\mu\) 在原点的值是 \(\nu!\,\delta_{\mu\nu}\)，所以 \(P(\partial)\Theta(0)=\sum_\nu P_\nu\,\nu!\,c_\nu=\sum_\nu\bigl(P_\nu\sqrt{\nu!}\bigr)\bigl(c_\nu\sqrt{\nu!}\bigr)\)，Cauchy–Schwarz 不等式给出结论，因为 \(\sum_\nu|P_\nu|^2\nu!=\|P\|^2\)。

命题 3。写 \(\beta=p^e\gamma\)，\(\gamma\in\mathcal O_{\mathbb K}\) 非零。范数 \(N_{\mathbb K/\mathbb Q}(\gamma)=\prod_\sigma\sigma(\gamma)\) 是非零整数，所以 \(|N_{\mathbb K/\mathbb Q}(\beta)|=p^{en}|N_{\mathbb K/\mathbb Q}(\gamma)|\ge p^{en}\)。取对数：\(\sum_\sigma\log|\sigma(\beta)|\ge en\log p\)，乘以 \(2/n\) 即得。单个嵌入处的不等式可以不成立（单位可以很小），受控的只是平均。

命题 4。由 [[iterated-theta-lifts]]，定号情形的整体 theta 提升是有限和 \(\theta(f,\phi)(L')=\sum_i|\operatorname{Aut}(L_i)|^{-1}f(L_i)\,\theta_\phi(L_i,L')\)（测度的归一化差一个常数）。在 (W) 之下，定义 1 中每一项的 \(\bigl(P_{\varphi(L_i)}(\partial)\Theta_{L_i,L'}\bigr)(0)\) 等于 \(c_j\theta_{\phi_P}(L_i,L')\)；而 \(\rho(L_i,L')=\rho(L_i)\rho'(L')\) 分成源上的乘法与目标上的乘法，规范化因子也是乘法算子，所以去掉这些对角算子之后，两个有限和逐项相同。复合 \(m\) 步，对角算子留在相邻两步之间，即得列的陈述。

## 例子

一步提升作为矩阵。设第 \(0\) 层有两个类 \(L_1,L_2\)，稳定子的阶为 \(2\) 与 \(6\)；第 \(1\) 层只有一个类 \(L'\)；取值空间都是 \(\mathbb C\)，核在原点的值记作 \(\kappa_i\)，标量取 \(1\)。则
\[
(K\varphi)(L')=\tfrac12\kappa_1\varphi(L_1)+\tfrac16\kappa_2\varphi(L_2),
\]
提升就是一个 \(1\times2\) 矩阵 \(\bigl(\tfrac12\kappa_1,\ \tfrac16\kappa_2\bigr)\)。若 \(\kappa_1=\kappa_2=3^4\)，而 \(\varphi\) 取 \(\mathbb Z[i]\) 中的值，则 \(K\varphi=3^4\bigl(\tfrac12\varphi(L_1)+\tfrac16\varphi(L_2)\bigr)\in3^3\cdot\tfrac12\mathbb Z[i]\)：核在 \(3\) 处的指数是 \(4\)，提升在 \(3\) 处的指数只有 \(3\)，少掉的 \(1\) 来自稳定子的阶 \(6\) 中的因子 \(3\)。所以命题 1 的假设 \(K_j(\Lambda_{j-1})\subset p^{e_j}\Lambda_j\) 要把这类分母算进去。

Gauss 型的界。取一个变量，\(\Theta(z)=e^{cz}\)，\(P=z^a\)，则 \(P(\partial)\Theta(0)=c^a\)。命题 2 中 \(\|P\|^2=a!\)，右边的和只取 \(\nu=a\) 一项，即 \(a!\,|c|^{2a}/(a!)^2\)，乘积恰为 \(|c|^{2a}\)，等号成立。若把和放大到全部单项式，\(\sum_\nu\nu!\,|c|^{2\nu}/(\nu!)^2=e^{|c|^2}\)，得到 \(|c|^{2a}\le a!\,e^{|c|^2}\)：右边的对数是 \(a\log a+O(a)\) 的形状，其中 \(a\log a\) 来自 \(a!\)，theta 函数只贡献低阶项。

可除性与大小的首项。取 \(d=7\)，惰性素数是 \((p/7)=-1\) 的素数。数值上
\[
\begin{array}{lccc}
a & \sum_{p\le a\ \text{惰性}}2\frac ap\log p & \log a! & a\log a\\
10^4 & 82034.4 & 82108.9 & 92103.4\\
10^6 & 1.28061\times10^7 & 1.28155\times10^7 & 1.38155\times10^7
\end{array}
\]
两者与 \(a\log a\) 的差都是 \(a\) 的量级（分别约为 \(-1.009a\) 与 \(-a\)），而两者之差在 \(a=10^6\) 时约为 \(-0.009a\)。比较的内容全在 \(a\) 阶的项里。

## 在本问题中的作用

提升链是这条路线中代替 Chebyshev 整数的对象（[[divisibility-versus-size]]）：可除性来自惰性素数，大小来自 Gauss 型的估计，两者在首项相同，比较落在下一阶。命题 1 是“沿链复合，可除性累加”的初等形式，它是整数上“高阶消失”的替代品，链长 \(m\) 扮演 [[stepanov-method]] 中消失阶 \(M\) 的角色。路线中复合映射的可除性是一步证明的：在惰性位 \(w\) 处取整条链的一个模型，指数是 \(s_u(w)\)，即每次提升一项、减去损失（[[divisibility-link-condition]]）。链上各格的斜率、高度与局部项进入[[seven-inequalities|七个不等式]]；可除性的来源在[有限位上的可除性](#/book/i-gain)，大小的估计在[阿基米德侧](#/book/a-heights)。命题 4 与 (W) 说明在什么意义下可以把这条链读成经典的迭代 theta 提升。

## 出处

- Gross 1999：定号群上的代数模形式是有限个类上的函数。
- paper-adriazola-route §4.2–§4.3（一次提升的设定），§4.6（每次提升在周期映射的高度中贡献一份 \(\operatorname{ph}(a_\tau)\)），§4.7（记录）。
- paper-rubinstein-zeta §I.4.1（被求导的对象：带变量的 theta 级数），§I.4.2（式 (I.16)–(I.18)：Gauss 范数、乘积公式、算术级数中的 Mertens 定理）。
- alpoge-lean-archive：`Formalism/LocalRingCardinality/DataKernels.lean`（`ColumnChain`、`ColumnChain.K`、`ColumnChain.col`、`ColumnChain.Kmap`、`PeriodMap`）；`Formalism/ThetaLiftIndependence/Statement.lean`（`kerOpM`、`chainOpM`）；`Formalism/LocalRingCardinality/Params.lean`（`Ranks.N`、`Ranks.rankY`、`Ranks.sigW`、`Ranks.nV`、`Ranks.rankX'`、`FactXm`、`FactYm`）；`Formalism/LocalToGlobal/KernelLattices/FirstKernelLawReading.lean`（`unfC`、`UnfIsAll`、`KerEntTied.UnfAll`）；`Formalism/LocalToGlobal/Divisibility/TupUsed.lean`（`DcPtG`）；`Formalism/SharpRestriction/GlobalTheoremInputs.lean`（`BesselId`）；`Formalism/LocalRingCardinality/RhoDetPrimeEqMuTildeMulChiPow.lean`（`D7.besS`）；`Formalism/LocalRingCardinality/RankBoundMonotoneInDimension.lean`（`chainEx`）；`Development/AbelianVarietyTheory/Proofs/GlobalInterpolation/LevelChainSharpColumnValuationOfStability.lean`（`chain_into`：命题 1 的形式，用在水平 \(T_u\) 之上的位处，界住列映射在那里的分母）；`Formalism/SharpRestriction/SmoothDesignExistence/SumOverPrimesHypotheses.lean`（`sum_over_primes_service`、`SysTw`）、`Formalism/SharpRestriction/GrowthBounds/JointsTw.lean`（`unit_bound_of_sum_over_primes`）与 `Formalism/SharpRestriction/GrowthBounds/WeilJacquetShalikaLaw.lean`（`CmpV`）：惰性位处复合的可除性，在整条链的一个模型上得到，再搬到列映射上。
- 数值：惰性素数上的和由不超过 \(10^6\) 的素数直接累加，\(\log a!\) 由 \(\log\Gamma(a+1)\) 计算。
