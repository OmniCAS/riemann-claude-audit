## 陈述

### 设定

固定 \(K=\mathbb Q(\sqrt{-d})\) 与以 \(\mathcal O_K\) 为复乘环的曲线 \(\mathcal C\)，它的周期格为 \(\Lambda_{\mathrm{CM}}\)，规范化的 theta 函数是 \(\vartheta(z)=\sigma(z)e^{-s_2z^2/2}\)（[[elliptic-curves]]、[[complex-multiplication]]）。设 \(p\ge5\) 在 \(K\) 中惰性，\(W\) 是 \(\mathbb Q_p\) 的完备极大不分歧扩张的整数环，\(\mathcal C\) 在 \(W\) 上有好模型（[[main-theorem-cm]]）。记 \(t\) 为形式群 \(\widehat{\mathcal C}\) 的参数，\(z(t)\) 为复坐标作为 \(t\) 的幂级数，它是形式群对数的单位倍数，\(z'(0)\) 是单位（[[formal-groups-height]]），令
\[
\phi(t)=-\log\frac{\vartheta(z(t))}{z'(0)\,t},\qquad\beta(t,t')=\phi(t+_{\mathcal C}t')-\phi(t)-\phi(t').
\]
\(\beta\) 是 \(\phi\) 对群律的上边缘。当 \(\exp(f-g)\) 的系数都在 \(W\) 中时，记 \(f\simeq g\)。

一次提升的核 \(\Theta_{L,L'}\) 是格对 \((L,L')\) 的一个 theta 函数在原点的 Taylor 展开（[[column-chain]] 定义 1）：变量是 CM 型 \(\Phi\) 的每个嵌入处的一个矩阵 \(X\in\operatorname{Hom}(L,L')\otimes\mathbb C\)；周期格由 \(\Lambda_{\mathrm{CM}}\otimes\operatorname{Hom}(L,L')\) 生成；函数由 \(\vartheta\) 的张量幂对格的一个有限商取平均、乘以特征因子（[[cm-hecke-characters]]）、再作有限 Fourier 变换得到。在 \(p\) 处，\(\Phi\) 的嵌入按“Frobenius 再接复共轭”分成轨道，一个轨道的位置记作 \(s\in\mathbb Z/2\nu\)（[[host]] 中的伙伴映射）。

### 定理

命题 1（上边缘的关系）。在 \(\simeq\) 的意义下，\(\beta\) 对每个变量可加；对范数与 \(p\) 互素的 \(a\in\mathcal O_K\)，\(\phi([a]t)\simeq a\bar a\,\phi(t)\)，\(\beta([a]t,t')\simeq\beta(t,[\bar a]t')\)。因为 \(p\) 惰性，\(\mathcal O_K\) 在 \(\mathbb Z_{p^2}\) 中稠密，复共轭延拓成 \(\mathbb Z_{p^2}\) 的 Frobenius，所以最后一个关系按连续性对 \(\alpha\in\mathbb Z_{p^2}\) 成立（\([\alpha]\) 由 \([a]\) 取极限定义）。在对数为 \(\ell(X)=\sum_jX^{p^{2j}}/p^j\) 的 Lubin–Tate 参数中，Teichmüller 元 \(\zeta\) 的作用就是 \([\zeta]t=\zeta t\)（[[formal-groups-height]]），关系读作 \(\beta(\zeta t,t')\simeq\beta(t,\zeta^pt')\)：这就是**半线性**。在原来的参数 \(t\) 中，\([\zeta]\) 不是乘以 \(\zeta\)。

定理（修正 theta 核的整性）。设 \(p\ge5\) 如上。

(a) 正交坐标中的形式：设 \(F\) 是核在阶与 \(p\) 互素的挠点处的平移（各带它的指数因子）的 \(p\) 整线性组合；取 \(\operatorname{Hom}(L,L')\) 在 \(p\) 处的一组正交基，在每个坐标上代入 \(z=z(t_i)\)，再乘以 \(\exp\bigl(\sum_i\phi(t_i)\bigr)\)，得到的幂级数系数都在 \(W\) 中。

(b) 双曲框架中的形式：在一个 Frobenius 轨道上，用双曲框架的坐标（偶位置的变量 \(x_e\) 与奇位置的变量 \(y_e\) 张成对偶的两个迷向子空间），从第 \(j\) 层到第 \(j+1\) 层的核是
\[
\Theta=\exp(-\Upsilon)\,U,\qquad U\ \text{的系数在}\ W\ \text{中},\qquad\Upsilon\simeq\sum_e\beta(x_e,y_e).
\]

(c) 范式：在对数为 \(\ell(X)=\sum_jX^{p^{2j}}/p^j\) 的参数中，每个对两个变量可加且半线性的配对都 \(\simeq c\,A(x,y)-\sigma(c)\,A(y,x)\)，其中 \(|c|\le1\)，\(\sigma^2(c)=c\)，
\[
A(x,y)=\sum_{0\le i\le j}\frac{x^{p^{2i}}y^{p^{2j+1}}}{p^{i+j+1}} .
\]
每个单项式中两个指数的 \(p\) 进次数一奇一偶：只出现奇数次移位。

这条路线声称定理对 \(K\) 中惰性的一切素数 \(p\ge5\)、对 CM 域 \(E\) 的任意次数与链的每一层成立。代码中有它的证明；下面只重构了证明的结构，没有一份写出的完整证明。

### 代码中的陈述

代码中 (a) 是一条关于一切容许的格对 \(L\subset E^N\)、\(L'\subset E^{N'}\)、一切满足 \(\bigl(\tfrac{-d}p\bigr)=-1\) 的 \(p\ge5\)、一切嵌入 \(\bar{\mathbb Q}\to\mathbb C_p\) 与一切特征因子的陈述，结论是上面的整性；它由好模型的存在推出，而好模型由整体 Artin 互反律推出。(b) 是在一个位处对核的平移的陈述，(c) 是对满足半线性与可加性的二元幂级数的分类 {{status:code-review}}。

## 证明

下面是代码中证明的结构。

一个变量。按定义 \(\vartheta(z(t))=z'(0)\,t\,e^{-\phi(t)}\)，所以 \(e^{\phi}\vartheta\) 就是参数 \(t\) 乘以常数，整性是平凡的。内容在于平移：对阶 \(N\) 与 \(p\) 互素的挠点 \(z_0\)，\(\vartheta(z+z_0)\) 是 \(e^{-\phi}\) 乘以整幂级数。证明用 \(\sigma\) 函数的加法公式 \(\frac{\sigma(z+w)\sigma(z-w)}{\sigma(z)^2\sigma(w)^2}=\wp(w)-\wp(z)\)，在形式群参数中把平移的 \(N\) 次幂写成单位级数之积，再开 \(N\) 次方；\(p\nmid N\) 保证开方是整的。

由秩 \(1\) 到一般情形。一般的格对先化为在 \(p\) 处标准的格对，再化到秩 \(2\)、秩 \(1\)。秩 \(1\) 时，theta 函数的四次张量幂在适当的酉坐标下是 \(\vartheta\) 在与 \(p\) 互素的挠点处的平移之积；另一条陈述从四次幂的整性回到函数本身的整性，它依赖于 \(\sum_i\phi(t_i)\) 在酉坐标变换下 \(\simeq\) 不变。命题 1 的三条关系使 \(\phi\) 在 \(\simeq\) 的意义下像一个 Hermite 型，\(\beta\) 是相伴的配对；从正交坐标换到双曲框架，\(\sum_i\phi(t_i)\) 变成 \(\sum_e\beta(x_e,y_e)\)，这就是 (b)。

为什么是奇数次移位。设 \(\beta\) 含单项式 \(x^my^n\)，系数非零且不被 \(\simeq\) 吸收。半线性给出 \(\zeta^m=\zeta^{pn}\) 对一切 \(\zeta^{p^2-1}=1\) 成立，即 \(m\equiv pn\pmod{p^2-1}\)。对 \(m=p^a\)、\(n=p^b\)，因为 \(p^2\equiv1\)，这等价于 \(a\equiv b+1\pmod2\)：\(x\) 与 \(y\) 的指数在 Frobenius 的作用下相差奇数步。(c) 的范式满足这一条；代码把每个这样的配对化为这一范式。

代码为这一步引用的已发表输入是整体 Artin 互反、复乘主定理、复乘曲线在 \(\ell\ge5\)、\(\ell\nmid d\) 处的好约化、形式群理论与 \(\sigma\) 函数的加法公式；\(p\ge5\) 在证明中作为 \(p\nmid6\) 进入。复乘曲线的形式群与模型对数的形式群在 \(W\) 上同构（[[formal-groups-height]] 定理 1），这一条代码自己证明了 {{status:classical}}。

### 追踪到哪里

陈述与上面的证明结构已从代码重构出来；增益一侧没有未读的内部包。\(\exp(-\Upsilon)U\) 的形式与奇数次移位的计数没有文献，这条陈述在多个变量、次数增长的 CM 域上的形式也没有已知的先例。在另一种处理中，对应的性质（五款 \(B_0\) 到 \(B_4\)，\(B_4\) 是整性）被当作假设，不加证明，只在 \(\ell\equiv3\pmod4\) 的扭曲线 \(Y^2=X^3-cX\) 上用显式的 \(\beta\) 检验 \(B_4\)。从最终定理的选择假设到这些款的过渡没有读。这条路线中提升的核没有被等同于 Weil 表示的 theta 核，所以凡把这里的核读作经典 theta 提升的核之处，都以 [[column-chain]] 的假设 (W) 为前提。

## 例子

一个变量的情形看得最清楚。取 \(y^2=x^3-x\)，\(\Lambda_{\mathrm{CM}}\) 是 \(\mathbb Z[i]\) 的倍数，\(s_2=0\)，\(\vartheta=\sigma\)。修正后的函数 \(e^{\phi}\sigma=t\) 是形式群的指数，它的导数 \(T_a\) 满足信用引理：\(v_3(T_{101})=37\)，信用是 \(37.9\)。未修正的 \(\sigma\) 的导数在 \(3\) 处的指数在 \(a=101\) 时只有 \(13\)，在 \(a=241\) 时只有 \(28\)，而信用是 \(90.4\)。超奇异素数处 theta 函数本身不是 \(p\) 整的，收敛半径小于 \(1\)；整的是修正之后的对象（[计算一栏](#/computations?at=formal-group-valuation)）。

范式的低次项。\(p=5\)：
\[
A(x,y)=\frac{xy^5}5+\frac{xy^{125}}{25}+\frac{x^{25}y^{125}}{125}+\cdots .
\]
对 \(xy^5\)，\(m=1\)、\(pn=25\equiv1\pmod{24}\)，半线性成立；对不允许的 \(xy\)，\(m=1\)、\(pn=5\not\equiv1\)。

对 \(\ell=3,7,11\) 与 \(c=-i,-1-i,-i\)，在曲线 \(Y^2=X^3-cX\) 上构造的显式 \(\beta\)，\(B_4\) 的整性分别检验到总次数 \(84\)、\(72\)、\(144\)；\(\ell=2\) 没有检验。这些曲线的复乘域是 \(\mathbb Q(i)\)，不满足 \(d\equiv3\pmod4\)，\(\ell=3\) 也在 \(p\ge5\) 之外：它们检验的是同一机制，不是定理的特例。

## 在本问题中的作用

这是惰性素数处增益的算术输入。定理给出的形式是[[valuation-estimate-inert]]的前提：在这个形式下，核在权为 \(\alpha\) 的顶处被 \(p\) 整除到以信用 \(\alpha p/(p^2-1)\) 为主项的指数。沿链复合之后，周期配对把除过的格 \(N_u\) 整地映入 \(R^\vee\)（[[divisibility-link-condition]]），这是框架定理给出 (A3) 的前提，与 (A4) 写在同一个条件里（[[seven-inequalities]]）。增益的链接条件在最终路径上是在全部核映射取零的情形下证明的，所以 (A1)、(A2) 不用这条定理（[[link-condition-lg]]）。它是承重点 (B) 的核心（[[load-bearing-b-divisibility]]）。一个变量、一条曲线时有经典的先例，即 Katz 的同余：若 \(\mathcal C\) 有判别式与 \(p\) 互素的整 Weierstrass 模型，\(b\in\mathcal O_K\) 与 \(p\) 互素，则 \(\wp(z)-z^{-2}\) 在 \(0\) 处的 \(n\) 阶导数乘以 \((1-b^{n+2})(1-p^n)\) 被 \(p^{\lfloor np/(p^2-1)\rfloor}\) 整除；多个变量、次数增长的 CM 域与沿 \(m\) 次提升的形式没有已知的文献。

## 出处

- Katz 1981（Lubin–Tate 群上的可除性与 \(\wp\) 的导数的同余）；Bannai–Kobayashi 2010（超奇异素数处 theta 函数不是 \(p\) 整的，收敛半径小于 \(1\)）；Lubin–Tate 1965。
- paper-adriazola-route §4.5（\(\phi\)、\(\beta\) 与三条关系；核的形式 \(\exp(-\Upsilon)U\)；秩 \(1\) 的约化；范式；“增益一侧没有内部包”）。
- paper-jaswal-zenodo §4.4（整性陈述、好模型、Katz 定理的引用），Table 1 第 4 条（没有文献）。
- paper-rubinstein-zeta §III.5（假设 (B) 的五款，§6(i)；显式 \(\beta\) 的检验与次数），Part II §6.5（\(\sigma\) 的导数）。
- alpoge-lean-archive：`Formalism/LocalToGlobal/InertKernelTheory/StatementInt.lean`（`IntFirst`、`IntInert`）；`Formalism/LocalToGlobal/InertKernelTheory/KernelsIntegralInert.lean`（`kernels_integral_inert`）；`Development/AbelianVarietyTheory/Proofs/SatakeParameters/IntInertOfComplexMultiplicationCondition.lean`（`intInert_of_complexMultiplication_condition`）；`Formalism/LocalToGlobal/InertKernelTheory/InertCoprimeLemmas/FirstKernelSmallOfFrameTwist.lean`（`first_kernel_law_global_small`）；`Formalism/LocalToGlobal/InertKernelTheory/TranslatesOfInertKernelAtPlace.lean`（`TranslatesOfInertKernelAtPlace`）；`Formalism/LocalToGlobal/TorsionIntegrality/UniformGaussModels/OrthogonalGaussModels/ThetaKappaShapeOfTransferIntegrality.lean`（`lubin_tate_transfer_integral`）；`Formalism/ThetaLogCoordinates/UniformThetaSubstitution/IsLawOfLog.lean`（`BetaHyp`、`BetaIsG`）；`Formalism/ThetaLogCoordinates/UniformThetaSubstitution/OddLogRelation.lean`（`Aser`、`Gser`）；`Formalism/SharpRestriction/GlobalSchurBounds/GeneralLinearActions/IsDiscriminantTwelfthRootOfIdealLattice.lean`（`IsComb`、`IsChi`）。
