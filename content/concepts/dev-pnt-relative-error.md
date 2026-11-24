## 陈述

记 \(\pi(X;M,b)\) 为不超过 \(X\)、模 \(M\) 余 \(b\) 的素数个数，\(\operatorname{li}(X)=\int_2^Xdt/\log t\)。设 \(8\mid M\)。模 \(M\) 的一个**例外对**是指 \((\chi_1,\beta_1)\)：\(\chi_1\) 是模 \(M\) 的实非主特征，\(\beta_1\) 是实数，\(L(\beta_1,\chi_1)=0\)，且 \(1-\frac1{8\log M}<\beta_1<1\)。

定理 1（大模数的算术级数素数定理，相对误差形式）。存在常数 \(c,A_0,C_0>0\)，使对每个 \(8\mid M\)，可以取定模 \(M\) 的一个例外对 \((\chi_1,\beta_1)\)（若不存在例外对则不取），使得对一切满足 \(C_0\log M\log(\log M+2)\le\log X\) 的 \(X\ge2\) 与一切与 \(M\) 互素的 \(b\)，
\[
\bigl|\pi(X;M,b)-\mathfrak m(X;M,b)\bigr|\le A_0\Bigl(e^{-c\log X/\log M}+e^{-\sqrt{c\log X}}\Bigr)\mathfrak m(X;M,b),
\]
其中 \(\mathfrak m(X;M,b)=\bigl(\operatorname{li}(X)-\chi_1(b)\operatorname{li}(X^{\beta_1})\bigr)/\varphi(M)\)，没有例外对时 \(\mathfrak m=\operatorname{li}(X)/\varphi(M)\)。

推论 2（候选素数的个数）。设 \(\varepsilon>0\)。对充分大的 \(Y\) 与一切满足
\[
8\mid m_0,\quad(a_0,m_0)=1,\quad\tfrac14(\log Y)^2\log m_0\le\log U,\quad Y^{\varepsilon/6}\le\log U\le Y^{\varepsilon/5}(\log Y)^2
\]
的 \((m_0,a_0,U)\)，区间 \((\sqrt U,U]\) 中模 \(m_0\) 余 \(a_0\) 的素数至少有 \(U^{9/10}\) 个。

误差必须相对于含例外零点的主项来度量。若 \(\chi_1(b)=1\) 而 \(\beta_1\) 极接近 \(1\)，主项约为 \(\frac X{\varphi(M)\log X}\min(1,(1-\beta_1)\log X)\)，当 \((1-\beta_1)\log X\le1\) 时约为 \((1-\beta_1)X/\varphi(M)\)，远小于通常的 \(\frac X{\varphi(M)\log X}\)，加性的误差会把它整个吞掉；在 \(\chi_1(b)=-1\) 的类中主项则差不多翻倍（数值例子见[[gallagher-pnt-progressions]]）。

## 证明

这条路线的 Lean 代码自己证明了定理 1，所用的是平滑的显式公式、带 \((\log MT)^B\) 损失的零密度估计与带对数损失的 Deuring–Heilbronn 估计（[[log-free-zero-density]]、[[deuring-heilbronn]]），定理 1 的范围中多出的因子 \(\log(\log M+2)\) 正是用来吸收这些对数损失的。

下面给出由一个已发表的陈述推出定理 1 的推导，每一步都可以核对。所用的陈述是关于 \(\theta\) 的相对素数定理：存在 \(c_3>0\)，对互素的 \(m\ge2\)、\(b\) 与 \(t\ge m^{12}\)，
\[
\theta(t;m,b):=\sum_{\substack{p\le t\\p\equiv b\ (m)}}\log p=\Lambda_b(t)\bigl(1+O(\kappa(t))\bigr),\qquad\Lambda_b(t)=\frac1{\varphi(m)}\Bigl(t-\chi_1(b)\frac{t^{\beta_1}}{\beta_1}\Bigr),
\]
\(\kappa(t)=e^{-c_3\log t/\log m}+e^{-c_3(\log t)^{3/5}(\log\log t)^{-1/5}}\)，含 \(\chi_1\) 的项只在模 \(m\) 有 Landau–Page 意义下的例外零点时出现（[[exceptional-zero-landau-page]]）。

第一步，部分求和。令 \(\pi^*(U)=\pi(U;m,b)-\pi(\sqrt U;m,b)\)。则
\[
\pi^*(U)=\frac{\theta(U)}{\log U}-\frac{\theta(\sqrt U)}{\log\sqrt U}+\int_{\sqrt U}^U\frac{\theta(t)\,dt}{t\log^2t}.
\]
把 \(\theta\) 换成 \(\Lambda_b\)，右边恰好变成 \(M_b=\frac1{\varphi(m)}\int_{\sqrt U}^U(1-\chi_1(b)t^{\beta_1-1})\frac{dt}{\log t}\)，因为 \(\Lambda_b'(t)=(1-\chi_1(b)t^{\beta_1-1})/\varphi(m)\)。\(\Lambda_b\) 为正且递增，所以 \(|\pi^*(U)-M_b|\le C\kappa\,\Lambda_b(U)\bigl(\frac1{\log U}+\frac2{\log U}+\frac2{\log U}\bigr)\)，其中 \(\kappa\) 是 \(\kappa(t)\) 在 \([\sqrt U,U]\) 上的上确界。

第二步，\(\Lambda_b(U)\le4\log U\cdot M_b\)。若 \(\chi_1(b)=1\)，\(\Lambda_b'\) 递增，所以 \(\int_{U/2}^U\Lambda_b'\ge\frac12\Lambda_b(U)\)；否则 \(\Lambda_b'\) 介于 \(1/\varphi(m)\) 与 \(2/\varphi(m)\) 之间，\(\int_{U/2}^U\Lambda_b'\ge\frac14\Lambda_b(U)\)。两种情形都有 \(M_b\ge\frac1{\log U}\int_{U/2}^U\Lambda_b'\ge\Lambda_b(U)/(4\log U)\)。于是 \(|\pi^*(U)-M_b|\le20C\kappa M_b\)：相对误差保持下来。

第三步，参数。取 \(m=M\)、\(U=X\)。范围 \(C_0\log M\log(\log M+2)\le\log X\) 保证 \(\sqrt X\ge M^{12}\)；在 \([\sqrt X,X]\) 上 \(\kappa\le e^{-c_3\log X/(2\log M)}+e^{-\frac{c_3}2\sqrt{\log X}}\)，这就是定理 1 的两项。不超过 \(\sqrt X\) 的素数与主项在 \([2,\sqrt X]\) 上的部分都至多 \(\sqrt X\)，而由有效的界 \(1-\beta_1\ge c/M\)（[[siegel-theorem]]中初等的弱形式）得 \(\mathfrak m(X;M,b)\ge cX/(M^2\log X)\)；范围给出 \(\log M\le\log X/(C_0\log(\log M+2))\le\log X/(1.4C_0)\)（这里 \(M\ge8\)），这个比值很小但不趋于零，于是 \(\mathfrak m(X;M,b)\ge cX^{1-1.5/C_0}/\log X\)，它们贡献的相对误差至多 \(X^{-1/2+1.5/C_0}\log X/c\)，\(C_0\) 大时不超过 \(X^{-1/3}\)。最后，两种约定下的例外零点阈值不同（\(1-\frac1{8\log M}\) 与 Landau–Page 的 \(1-\frac c{\log M}\)）；只落在其中一个范围内的实零点满足 \(X^{\beta_1-1}\le e^{-c'\log X/\log M}\)，它在主项中造成的差别被第一项吸收，代价是减小 \(c\)。

这个推导的起点是上面所引的陈述；它与 Gallagher 原文的对应只经过后来的综述，没有与原论文逐行对照。从这个陈述出发，上面的部分求和与参数的检查是完整的。

推论 2。对 \(m=m_0\)、\(b=a_0\) 用第一、二步，\(|P|\ge\frac12M_{a_0}\)。由有效的界 \(1-\beta_1\ge c/m_0\)，对 \(t\in[U/2,U]\) 有 \(1-t^{\beta_1-1}\ge c'/m_0\)，所以 \(M_{a_0}\ge c'U/(2m_0^2\log U)\)。条件 \(\frac14(\log Y)^2\log m_0\le\log U\) 给出 \(m_0\le U^{4/(\log Y)^2}\)，于是 \(Y\) 大时 \(M_{a_0}\ge2U^{9/10}\)。这里的下界正是需要相对误差的原因：若 \(m_0\) 本身有例外特征且 \(\chi_1(a_0)=1\)，这个类中的素数会显著变少。

## 例子

在[[window-pair]]的玩具参数下，对 \(q=19\)，\(m_0=4560\)、\(a_0=2279\)、\(\varphi(m_0)=1152\)。\((e^{10},e^{20}]\) 中这个类里的素数有 \(22{,}212\) 个，主项 \((\operatorname{li}(e^{20})-\operatorname{li}(e^{10}))/1152\approx22{,}233.6\)，比值 \(0.999\)。对 \(q=139\)（\(m_0=33360\)）是 \(2927\) 对 \(2900.0\)，比值 \(1.009\)。这些模数很小，没有例外零点，主项就是 \(\operatorname{li}\) 的差除以 \(\varphi(m_0)\)；它们只说明计数的形状，不检验定理 1 的常数。见[计算一栏](#/computations?at=aux-pairs)。

## 在本问题中的作用

定理 1 用于模数 \(m_0s\)，其中 \(m_0\) 是候选素数所在级数的模，\(s\le Y^{A}\) 是一个无平方因子数：由二次互反律，\(\sum_{q\in P}(\tfrac sq)\) 是特征 \((\tfrac\cdot s)\) 在 \(P\) 上的和，按模 \(m_0s\) 的剩余类拆开后由定理 1 计算（[[jacobi-sums-over-primes]]）。在第二阶段，\(\log m_0\le4z\)，而 \(\log d\approx z'=z(\log Y)^2\)，所以 \(\log X/\log M\ge c(\log Y)^2\)，误差 \(e^{-c\log X/\log M}\) 小于 \(Y\) 的任何负幂；这超出了单个特征的素数定理与 Landau–Page 定理能处理的范围。推论 2 保证两个阶段的候选集合足够大（[[existence-of-good-pairs]]）。在这一层用到的经典输入中，这是唯一一条在文献中没有找到确切形式的陈述。

## 出处

- Gallagher 1970（《A large sieve density estimate near \(\sigma=1\)》，Theorem 7）；Thorner–Zaman 2021（Corollary 1.4，按 paper-rubinstein-zeta §III.1 (Q2) 的引述）。
- paper-adriazola-route §8.1（(C7) 的陈述及其后的说明：文献中没有找到这一确切形式，由 Gallagher 的定理经部分求和推出，未与原文逐行对照），§10（(C7) 是所引输入中最弱的一条）。
- paper-rubinstein-zeta §III.1：(Q1)、(Q2)，式 (III.6) 及其证明，Step 1 中“\(P\) 的大小”。
- alpoge-lean-archive：`Formalism/GL3MeanSquares/PrimePairOfPrimeNumberTheoremInProgressions.lean`（`liX`、`piAP`、`IsExcPair`、`mainAP`、`PNTAPRelW`）；`Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/PNTFinal.lean`（`pnt_progressions_relative_weak_holds`）；`Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/DeuringHeilbronnM.lean`（`ExplicitS`：平滑的显式公式；`LogDensityM`：模 \(M\) 的全部特征在 \(\operatorname{Re}s\ge\sigma\)、\(|\operatorname{Im}s|\le T\) 中的零点至多 \(C(MT)^{A(1-\sigma)}(\log MT)^B\) 个）；`Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/PNTDHBSt.lean`（`DeuringHeilbronnMB`：若 \(\beta_1>1-c_1/\log(MT)\)，其余零点满足 \(1-\operatorname{Re}\rho\ge\frac{c_2}{\log MT}\log\frac{c_1}{(1-\beta_1)(\log MT)^B}\)）；`Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/MSqCount.lean`（`count_a`）；`Formalism/LandauZeroFreeBounds/SiegelWalfiszAPOfSiegelLower.lean`（`excBound`）。
