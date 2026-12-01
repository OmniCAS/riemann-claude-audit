## 陈述

设 \(-D<0\) 是基本判别式，\(K=\mathbb Q(\sqrt{-D})\)，\(h\) 是类数，\(w\) 是 \(K\) 中单位根的个数（\(D=3\) 时 \(w=6\)，\(D=4\) 时 \(w=4\)，其余 \(w=2\)），\(\chi=\chi_{-D}=\bigl(\frac{-D}\cdot\bigr)\) 是 \(K\) 的 Kronecker 特征（[[quadratic-character-field]]），它是模 \(D\) 的本原奇特征。让 \(Q=(a,b,c)\) 遍历判别式 \(b^2-4ac=-D\) 的 \(h\) 个约化本原正定型（[[dirichlet-unit-theorem]]），记
\[
\tau_Q=\frac{-b+i\sqrt D}{2a},\qquad y_Q=\operatorname{Im}\tau_Q=\frac{\sqrt D}{2a},
\]
\(\eta(\tau)=e^{\pi i\tau/12}\prod_{n\ge1}(1-e^{2\pi in\tau})\) 是 Dedekind eta 函数。

定理（Chowla–Selberg）。
\[
\prod_Qy_Q\,|\eta(\tau_Q)|^4=(4\pi\sqrt D)^{-h}\prod_{m=1}^{D-1}\Gamma\Bigl(\frac mD\Bigr)^{w\chi(m)/2}.\qquad\text{(CS)}
\]
由 \(\Delta=(2\pi)^{12}\eta^{24}\)，它等价于 \(\prod_Qy_Q^6|\Delta(\tau_Q)|=(2\pi)^{12h}(4\pi\sqrt D)^{-6h}\prod_m\Gamma(m/D)^{3w\chi(m)}\)。

证明把 \(\zeta_K(s)=\zeta(s)L(s,\chi)\) 在 \(s=1\) 处的常数项用两种方法算出来，途中得到两个恒等式：
\[
\frac1h\sum_Q\log\bigl(4\pi y_Q|\eta(\tau_Q)|^4\bigr)=\gamma+\log\frac{2\pi}{\sqrt D}-\frac{L'}L(1,\chi),\qquad\text{(KLF)}
\]
\[
\frac{L'}L(1,\chi)=\gamma+\log2\pi-\frac w{2h}\sum_{m=1}^{D-1}\chi(m)\log\Gamma\Bigl(\frac mD\Bigr).\qquad\text{(L)}
\]
(KLF) 是 Kronecker 极限公式对理想类的平均；(L) 来自 Lerch 公式与函数方程。

推论（周期）。设 \(\mathcal C\) 是 \(\overline{\mathbb Q}\) 上以 \(\mathcal O_K\) 复乘的椭圆曲线（[[complex-multiplication]]），\(\omega\) 是定义在 \(\overline{\mathbb Q}\) 上的非零不变微分。则 \(\omega\) 的每个非零周期 \(\int_\gamma\omega\) 都是
\[
\Omega_K^{\mathrm{CS}}=\sqrt\pi\,\prod_{m=1}^{D-1}\Gamma\Bigl(\frac mD\Bigr)^{w\chi(m)/4h}
\]
的代数数倍。

## 证明

第一步，类平均 (KLF)。约化型满足 \(ax^2-bxy+cy^2=a|x+y\tau_Q|^2\)，且 \(ay_Q=\frac{\sqrt D}2\)；约化型与理想类一一对应，一个类的型的非零值把逆类中的每个整理想数了 \(w\) 次。于是
\[
\zeta_K(s)=\frac1w\sum_Q\ \sum_{(x,y)\ne(0,0)}\bigl(ax^2-bxy+cy^2\bigr)^{-s}=\frac1w\Bigl(\frac2{\sqrt D}\Bigr)^{s}\sum_QE(\tau_Q,s),\qquad E(\tau,s)=\sum_{(m,n)\ne(0,0)}\frac{(\operatorname{Im}\tau)^s}{|m\tau+n|^{2s}} .
\]
Kronecker 第一极限公式给出 \(E(\tau,s)=\frac\pi{s-1}+2\pi\bigl(\gamma-\log2-\log(\sqrt{\operatorname{Im}\tau}\,|\eta(\tau)|^2)\bigr)+O(s-1)\)，而 \(\zeta(s)L(s,\chi)=\frac{L(1,\chi)}{s-1}+\gamma L(1,\chi)+L'(1,\chi)+O(s-1)\)。比较留数得类数公式 \(L(1,\chi)=\frac{2\pi h}{w\sqrt D}\)。再比较常数项。由 \(\bigl(\frac2{\sqrt D}\bigr)^s=\frac2{\sqrt D}\bigl(1+(s-1)\log\frac2{\sqrt D}+\cdots\bigr)\)，左边的常数项是 \(\frac1w\frac2{\sqrt D}\bigl(h\pi\log\frac2{\sqrt D}+2\pi\sum_Q(\gamma-\log2-\log(\sqrt{y_Q}|\eta(\tau_Q)|^2))\bigr)\)；除以 \(L(1,\chi)=\frac1w\frac2{\sqrt D}h\pi\)，\(w\) 消失，得到
\[
\log\frac2{\sqrt D}+2\gamma-2\log2-\frac1h\sum_Q\log\bigl(y_Q|\eta(\tau_Q)|^4\bigr)=\gamma+\frac{L'}L(1,\chi).
\]
两边加上 \(\log4\pi\) 再移项，就是 (KLF)。

第二步，Lerch 公式与 (L)。对 \(a>0\)，记 \(\zeta(s,a)=\sum_{n\ge0}(n+a)^{-s}\) 为 Hurwitz zeta 函数（[[hurwitz-zeta]]）。

引理（Lerch）。\(\partial_s\zeta(s,a)\big|_{s=0}=\log\Gamma(a)-\tfrac12\log2\pi\)。

证明。\(\operatorname{Re}s>1\) 时逐项求导得 \(\partial_a\zeta(s,a)=-s\,\zeta(s+1,a)\)；两边在 \(s\neq0,1\) 处解析，所以这个恒等式在那里成立。再对 \(s\) 求导：\(\partial_a\partial_s\zeta(s,a)=-\zeta(s+1,a)-s\,\partial_s\zeta(s+1,a)\)。在 \(s=0\) 附近，\(\zeta(s+1,a)=\frac1s-\psi(a)+O(s)\)（\(\psi=\Gamma'/\Gamma\)），于是 \(\partial_s\zeta(s+1,a)=-\frac1{s^2}+O(1)\)，右边趋于 \(-\frac1s+\psi(a)+\frac1s=\psi(a)\)。所以 \(\partial_s\zeta(0,a)-\log\Gamma(a)\) 在 \((0,\infty)\) 上对 \(a\) 的导数为零；在 \(a=1\) 处它等于 \(\zeta'(0)=-\tfrac12\log2\pi\)。∎

\(\chi\) 以 \(D\) 为周期，所以 \(L(s,\chi)=D^{-s}\sum_{m=1}^{D-1}\chi(m)\zeta(s,\frac mD)\)。由 \(\zeta(0,a)=\tfrac12-a\)、\(\sum_m\chi(m)=0\) 与引理，
\[
L(0,\chi)=-\frac1D\sum_{m=1}^{D-1}m\chi(m),\qquad L'(0,\chi)=-\log D\cdot L(0,\chi)+\sum_{m=1}^{D-1}\chi(m)\log\Gamma\Bigl(\frac mD\Bigr).
\]
完备化的函数 \(\Lambda(s)=(D/\pi)^{(s+1)/2}\Gamma(\frac{s+1}2)L(s,\chi)\) 满足 \(\Lambda(1-s)=\Lambda(s)\)，因为 \(\chi\) 是奇的、实的、本原的，根数为 \(1\)（[[functional-equation-dirichlet]]）。由 \(\Lambda(0)=\Lambda(1)\) 与第一步得 \(L(0,\chi)=\frac{\sqrt D}\pi L(1,\chi)=\frac{2h}w\)，这就是经典的 \(h=-\frac w{2D}\sum_mm\chi(m)\)。\(\Lambda\) 的对数导数关于 \(s=\tfrac12\) 是奇的；在 \(s=1\) 处取值，并用 \(\psi(1)=-\gamma\)、\(\psi(\tfrac12)=-\gamma-2\log2\)，得到
\[
\frac{L'}L(1,\chi)=\gamma+\log\frac{2\pi}D-\frac{L'}L(0,\chi).
\]
代入 \(\frac{L'}L(0,\chi)=-\log D+\frac w{2h}\sum_m\chi(m)\log\Gamma(\frac mD)\) 即得 (L)。

第三步。(KLF) 减去 (L)：\(\frac1h\sum_Q\log(4\pi y_Q|\eta(\tau_Q)|^4)=-\tfrac12\log D+\frac w{2h}\sum_m\chi(m)\log\Gamma(\frac mD)\)。乘以 \(h\) 再取指数，就是 (CS)。∎

推论还需要一个输入：对 \(\overline{\mathbb Q}\) 上的 CM 曲线，\(\omega\) 的周期格 \(L\) 的 Weierstrass 判别式 \(\Delta(L)\) 是非零代数数，不同类的 \(y_Q^6\Delta(\tau_Q)\) 之间只差代数因子，因为 \(h\) 条曲线 \(\mathbb C/\mathfrak a\) 在 \(\overline{\mathbb Q}\) 上彼此同源；等价地，理想格的判别式之比 \(\Delta(\mathfrak a)/\Delta(\mathfrak b)\) 是代数数（[[complex-multiplication]]）。所以 \(|\int_\gamma\omega|^{12}\) 是 \(|\Delta(\tau_Q)|\,y_Q^6\) 在理想类上几何平均的代数数倍，而 (CS) 算出了这个平均。细节见出处。

## 例子

\(D=4\)：\(h=1\)，\(w=4\)，\(\tau=i\)，\(\chi(1)=1\)，\(\chi(3)=-1\)。(CS) 是 \(|\eta(i)|^4=(8\pi)^{-1}\Gamma(\frac14)^2\Gamma(\frac34)^{-2}\)，由 \(\Gamma(\frac14)\Gamma(\frac34)=\pi\sqrt2\) 得 \(|\eta(i)|^4=\Gamma(\frac14)^4/(16\pi^3)\)，于是 \(4\pi|\eta(i)|^4=\Gamma(\frac14)^4/(4\pi^2)\)。曲线 \(y^2=x^3-x\) 以 \(\mathbb Z[i]\) 复乘，它的实周期 \(2\int_1^\infty dx/\sqrt{x^3-x}=5.2441151\) 恰好等于 \(\Gamma(\frac14)^2/\sqrt{2\pi}=\sqrt\pi\,\Gamma(\frac14)\Gamma(\frac34)^{-1}=\Omega_{\mathbb Q(i)}^{\mathrm{CS}}\)；推论只断言二者差一个代数因子。

\(D=3\)：\(h=1\)，\(w=6\)，\(\tau=\frac{-1+i\sqrt3}2\)，(CS) 给出 \(|\eta(\tau)|^4=\sqrt3\,\Gamma(\frac13)^6/(16\pi^4)\)。

\(D=15\) 是 \(h>1\) 且 \(D\) 不是素数的最小情形：约化型是 \((1,1,4)\) 与 \((2,1,2)\)，\(\chi_{-15}(m)\) 在 \(m=1,2,4,8\) 处为 \(1\)，在 \(m=7,11,13,14\) 处为 \(-1\)。(CS) 两边都等于 \(0.0895307\)（只列出这几位）；这里 \(w=2\)，\(\Gamma\) 因子是 \(\prod_m\Gamma(\frac m{15})^{\chi(m)}\)。

这几例连同另外十二例，其中有 \(D=8,20,24,56,84\) 与 \(420\)（\(h=8\)），都以 40 位有效数字计算过：每一例中 (CS) 的两边、(KLF) 与 (L) 的两边，以及两个类数公式，相差都不超过 \(10^{-37}\)（[计算一栏](#/computations?at=chowla-selberg)）。

## 在本问题中的作用

这个公式用 \(\Gamma\) 在有理点处的值表出 CM 椭圆曲线周期的超越部分。主线只用它的对数形式 (KLF)，不用 \(\Gamma\) 值的表示 (L)，并且只对 \(D=d\) 证明，\(d\equiv7\pmod8\) 是素数（于是 \(w=2\)，\(2\) 在 \(K\) 中分裂）；其中的 Kronecker 极限公式也只在实的 \(s\to1^+\) 上证明。读法是关于 CM 格面积的：设 CM 格 \(\mathcal E_0\) 的格是 \(\Omega_0\mathcal O_K\)，则有一个在每个 \(p\) 进位处都是单位的数 \(u\)，使得对 \(K\) 上的每个自同构 \(\sigma\)，
\[
\operatorname{area}(\mathcal E_0^\sigma)\,|\sigma(u)|^2=\pi e^{c_K}\,\frac{2\pi}{\sqrt d},\qquad c_K=\gamma-\operatorname{Re}\frac{L'}L(1,\chi).
\]
共轭格跑遍理想类（[[main-theorem-cm]]），由同源的整性得到 \(u\)，它的各个共轭把各个共轭格同时放缩到 (KLF) 给出的平均面积。由此，theta 函数 Taylor 级数的尺度的模平方是 \(\Omega^{-1}\)，\(\Omega=e^{c_K}\cdot2\pi/\operatorname{rd}_E\)（[[cm-mean-period]]、[[tight-frames]]），每个 \(j\) 阶导数被记的大小是 \(\log j!+j\log(M/\Omega)\)。\(\Omega\) 中的 \(\frac{L'}L(1,\chi)\) 也出现在素数余项 \(R_1\) 的常数 \(c_1\) 中：\(\log(M/\Omega)=1+c_1+\log(M\operatorname{rd}_E/2\pi)\)，所以它在主量中消去（[[total-remainder]]）。

## 出处

- Chowla–Selberg 1967，§12（类和及其用 \(\Gamma\) 值的表示）；Whittaker–Watson 1927（Hurwitz zeta 函数与它在 \(0\) 处导数的 Lerch 公式）；Siegel 1961、Lang 1987（Kronecker 极限公式）；Weil 1976（用 Eisenstein 级数的语言）；Gross 1978、Schappacher 1988（CM 阿贝尔簇的周期，即推论）；Davenport 2000（函数方程与二次 Gauss 和的符号）。
- Lean（提交 `72fead10`）：`Lib/CM/KroneckerLimit.lean`（`New.kronecker_limit`：实的 \(s\to1^+\)）；`Lib/CM/ChowlaSelberg.lean`（`New.CMLattice.sum_kronecker_terms`：对理想类求和的 Kronecker 极限公式；`New.CMLattice.chowla_selberg`）；`Lib/General/NumberTheory/ImaginaryQuadraticField.lean`（`New.chowlaSelbergConst`：\(c_K\)）；`New/Derivatives/Vacuum/Scale.lean`（`New.Parameters.norm_jetScale_sq`）。
- Liu，*The Rhythm of Primes*，附录 B.9，定理 B.21，第 466 页；§13.2，命题 13.1，第 60 页。
- 数值：用 mpmath 算到 40 位，方法见[计算一栏](#/computations?at=chowla-selberg)。
