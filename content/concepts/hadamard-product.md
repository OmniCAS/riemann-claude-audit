## 陈述

**Hadamard 分解（一阶的情形）。** 设 \(f\) 是整函数，\(f(0)\neq0\)，且对每个 \(\varepsilon>0\) 有 \(|f(z)|\le\exp(|z|^{1+\varepsilon})\)（\(|z|\) 充分大），即 \(f\) 的阶不超过 1。设 \(a_1,a_2,\dots\) 是 \(f\) 的零点（按重数）。则对每个 \(\varepsilon>0\)，\(\sum_n|a_n|^{-1-\varepsilon}<\infty\)，并且存在常数 \(A,B\) 使
\[
f(z)=e^{A+Bz}\prod_n\Bigl(1-\frac z{a_n}\Bigr)e^{z/a_n},
\]
乘积在紧集上绝对一致收敛。零点个数的界来自 Jensen 公式；指数因子的次数不超过 1 来自增长的界。

**\(\xi\) 的乘积。** \(\xi(s)=\tfrac12s(s-1)\pi^{-s/2}\Gamma(s/2)\zeta(s)\) 是整函数（[[completed-zeta]]），由 Stirling 公式与 \(\zeta\) 的多项式增长，\(|\xi(s)|\le\exp(C|s|\log|s|)\)（\(|s|\) 大）；而在实轴上 \(\log\xi(\sigma)\sim\tfrac12\sigma\log\sigma\)，所以阶恰为 1。于是
\[
\xi(s)=e^{A+Bs}\prod_\rho\Bigl(1-\frac s\rho\Bigr)e^{s/\rho},\qquad e^A=\xi(0)=\tfrac12,\quad B=\frac{\xi'(0)}{\xi(0)}=-\frac\gamma2-1+\frac12\log4\pi\approx-0.0230957,
\]
\(\rho\) 遍历非平凡零点。由于 \(N(T)\sim\tfrac T{2\pi}\log T\)，\(\sum|\rho|^{-1}\) 发散而 \(\sum|\rho|^{-1-\varepsilon}\) 收敛，所以收敛因子 \(e^{s/\rho}\) 不能省。把 \(\rho\) 与 \(\bar\rho\) 配对求和，\(B=-\sum_\rho\operatorname{Re}\tfrac1\rho\)。

**对数导数的部分分式。** 取对数导数，并用 \(\xi(s)=(s-1)\pi^{-s/2}\Gamma(\tfrac s2+1)\zeta(s)\)：
\[
\frac{\zeta'}{\zeta}(s)=B-\frac1{s-1}+\frac12\log\pi-\frac12\frac{\Gamma'}{\Gamma}\Bigl(\frac s2+1\Bigr)+\sum_\rho\Bigl(\frac1{s-\rho}+\frac1\rho\Bigr).
\]
对模 \(N\) 的本原特征 \(\chi\neq1\)（奇偶指标 \(\mathfrak a\)），\(\xi(s,\chi)=(N/\pi)^{(s+\mathfrak a)/2}\Gamma(\tfrac{s+\mathfrak a}2)L(s,\chi)\) 也是一阶整函数，同样有
\[
\frac{L'}{L}(s,\chi)=-\frac12\log\frac N\pi-\frac12\frac{\Gamma'}{\Gamma}\Bigl(\frac{s+\mathfrak a}2\Bigr)+B(\chi)+\sum_\rho\Bigl(\frac1{s-\rho}+\frac1\rho\Bigr),\qquad \operatorname{Re}B(\chi)=-\sum_\rho\operatorname{Re}\frac1\rho .
\]

## 直观理解

多项式由它的根决定到差一个常数；有限阶整函数由它的零点决定到差一个"多项式的指数"，一阶时就是 \(e^{A+Bz}\)。增长控制零点个数靠的是 Jensen 公式：若 \(f(0)\neq0\)，
\[
\log|f(0)|+\sum_{|a_n|<R}\log\frac R{|a_n|}=\frac1{2\pi}\int_0^{2\pi}\log\bigl|f(Re^{i\theta})\bigr|\,d\theta ,
\]
所以 \(|f|\le\exp(CR\log R)\) 推出 \(|z|<R\) 中的零点不超过 \(C'R\log R\) 个；对 \(\xi\)，这就是 \(N(T)=O(T\log T)\) 的来源（[[zero-counting-riemann-von-mangoldt]]）。对数导数把乘积变成和：\(\zeta'/\zeta\) 是零点处单极点的叠加，加上 \(\Gamma\) 因子与 \(s=1\) 极点的贡献。

这条部分分式公式是零点与素数之间的桥梁。一方面，对 \(\sum\Lambda(n)n^{-s}=-\zeta'/\zeta\) 作围道积分，每个零点贡献一项 \(x^\rho/\rho\)，这就是[[explicit-formula|显式公式]]。另一方面，对 \(\operatorname{Re}s>\operatorname{Re}\rho\)，\(\operatorname{Re}\tfrac1{s-\rho}>0\)：这种正性是 de la Vallée Poussin 零点区域与 Landau–Page 定理的核心（[[zero-free-region-zeta]]、[[exceptional-zero-landau-page]]）。在 \(s=\sigma+i\gamma_0\) 处取 \(-\operatorname{Re}\tfrac{\zeta'}\zeta\)，零点之和的每一项都是非正的，于是可以丢掉除一个零点 \(\beta_0+i\gamma_0\) 之外的全部项，只留下 \(-\tfrac1{\sigma-\beta_0}\)；再与 3–4–1 不等式结合，就得到零点不能太靠近 \(\operatorname{Re}s=1\)。

## 例子

**正弦的乘积。** \(\dfrac{\sin\pi z}{\pi z}=\prod_{n\ge1}\Bigl(1-\dfrac{z^2}{n^2}\Bigr)\) 是一阶整函数的 Hadamard 乘积：零点 \(\pm n\) 配对后指数因子抵消，\(B=0\)。取对数导数，
\[
\pi\cot\pi z=\frac1z+\sum_{n\ge1}\frac{2z}{z^2-n^2}.
\]
在 \(z=\tfrac12\)：左边 \(\pi\cot\tfrac\pi2=0\)；右边 \(2+\sum_{n\ge1}\dfrac1{\tfrac14-n^2}=2-2\sum_{n\ge1}\Bigl(\dfrac1{2n-1}-\dfrac1{2n+1}\Bigr)=2-2=0\)，裂项求和。

**零点上的一个和。** 由于 \(1-\rho\) 也是零点，
\[
\sum_\rho\frac1{\rho(1-\rho)}=\sum_\rho\Bigl(\frac1\rho+\frac1{1-\rho}\Bigr)=2\sum_\rho\frac1\rho=-2B=2+\gamma-\log4\pi\approx0.0461914 .
\]
第一对零点 \(\tfrac12\pm14.1347i\) 贡献 \(2/(\tfrac14+14.1347^2)\approx2/200.04\approx0.0100\)，约占总和的 22%；其余零点的贡献收敛得很慢。若 \(\operatorname{Re}\rho=\tfrac12\)，则 \(\rho(1-\rho)=|\rho|^2\)，于是平滑 Chebyshev 函数的显式公式给出 \(|G(x)-\log2\pi|\le0.0462\sqrt x+O(x^{-2})\)。数值上（本站用 \(2\cdot10^6\) 以内的素数计算）\(G(10^6)\approx11.040\)、\(G(2\cdot10^6)\approx-12.268\)，\((G(x)-\log2\pi)/\sqrt x\) 分别约为 \(0.0092\) 与 \(-0.0100\)，都在 \(\pm0.0462\) 之内（[[smoothed-chebyshev-functions]]）。

## 在本问题中的作用

- **显式公式与数值图。** 主线论文 §2.6 的数值图与第一部关于 \(G\) 的说明（\(G(x)=\log2\pi+\sum_\rho x^\rho/(\rho(1-\rho))+O(x^{-2})\)、常数 0.0462）都建立在这条乘积之上，属于经典结果（[[explicit-formula]]）。论证本身不用它：第一部只用 Mellin 恒等式与[[windowed-landau-criterion|带窗口的 Landau 判据]] {{status:paper}}；按 PDF 总稿的说法，开发中也没有证明显式公式，本站没有核实 {{status:unverified}}。
- **第八部的经典输入。** 辅助素数的选取用到的算术级数中的素数定理、Landau–Page 定理、零点计数与零密度估计（主线论文 §8.1 的 (C2)–(C5)），其标准证明都从 \(L'/L\) 的部分分式出发（[[zero-free-region-dirichlet]]、[[zero-density-estimates]]、[[zero-counting-riemann-von-mangoldt]]）。主线论文把它们作为经典陈述引用 {{status:classical}}；归档如何得到这些陈述，本站没有追踪 {{status:unverified}}。
- **\(L'/L(1,\chi)\)。** 这个数出现在 \(G_\chi\) 的线性项与惰性素数恒等式里；上面的公式在 \(s=1\) 附近给出用零点表示的 \(L'/L\)，这是界定它的经典途径。

## 常见误区

- **名字相同的别的定理。** Mathlib 的 `Mathlib/Analysis/Complex/Hadamard.lean` 是 Hadamard 三线定理，不是乘积分解；归档中多处 "Hadamard" 指的是 Gram 行列式的 Hadamard 不等式。在本站固定的 Mathlib 版本中没有整函数的 Hadamard 分解，只有它的工具之一 Jensen 公式。
- **乘积必须带收敛因子。** \(\prod_\rho(1-s/\rho)\) 本身不绝对收敛（\(\sum1/|\rho|=\infty\)）；去掉 \(e^{s/\rho}\) 时只能把 \(\rho\) 与 \(\bar\rho\) 配对，作条件收敛的乘积。
- **常数 \(B\) 是实数。** 对 \(\zeta\)，\(B\approx-0.0231\)；对复特征，\(B(\chi)\) 一般是复数，只有它的实部由零点决定。
- **阶为 1 不等于"指数型"。** \(\xi\) 的增长是 \(\exp(C|s|\log|s|)\)，比任何 \(\exp(C|s|)\) 都快；正因如此零点的个数是 \(T\log T\) 而不是 \(T\)。

## 出处

- Davenport 2000（*Multiplicative Number Theory*）：整函数的 Hadamard 分解，\(\xi(s)\) 与 \(\xi(s,\chi)\) 的乘积、常数 \(B\) 与 \(B(\chi)\)、\(\zeta'/\zeta\) 与 \(L'/L\) 的部分分式。
- Titchmarsh 1986：\(\xi\) 的阶与乘积。
- Ahlfors 1979：Hadamard 分解定理与 Jensen 公式。
- Mathlib（提交 `0df444a360eaa60ab8c11dca51a86af692955474`）：`Mathlib/Analysis/Complex/JensenFormula.lean`（`MeromorphicOn.circleAverage_log_norm`）；`Mathlib/Analysis/Complex/Hadamard.lean`（三线定理）。
- 主线论文（paper-adriazola-route）§2.6（数值图）、§8.1（经典陈述 (C1)–(C8)）。
- 本仓库 `paper/parts/01-analytic/05-chebyshev.tex`（\(G\) 的显式公式与常数 \(2+\gamma-\log4\pi\)）。\(G\) 的数值：本站计算（计算，不是证明）。
