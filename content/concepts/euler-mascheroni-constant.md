## 内容

**定义。** Euler 常数（Euler–Mascheroni 常数）是
\[
\gamma=\lim_{n\to\infty}\Bigl(1+\frac12+\cdots+\frac1n-\log n\Bigr)=0.5772156649\ldots
\]
记 \(H_N=\sum_{k\le N}1/k\)。因为 \(\lfloor x\rfloor\) 在 \([k,k+1)\) 上等于 \(k\)，
\[
\int_1^N\frac{\lfloor x\rfloor}{x^2}\,dx=\sum_{k=1}^{N-1}k\Bigl(\frac1k-\frac1{k+1}\Bigr)=H_N-1,\qquad\text{所以}\qquad \int_1^N\frac{\{x\}}{x^2}\,dx=\log N-H_N+1 ,
\]
令 \(N\to\infty\) 得到积分表示 \(\gamma=1-\int_1^\infty\{x\}x^{-2}\,dx\)，\(\{x\}\) 是小数部分。

**\(\zeta\) 在 \(s=1\) 处的展开。** 对 \(\operatorname{Re}s>0\)，\(\zeta(s)=\dfrac{s}{s-1}-s\displaystyle\int_1^\infty\{x\}x^{-s-1}\,dx\)（[[riemann-zeta-function]]）。积分在 \(s=1\) 处全纯，于是
\[
\zeta(s)=\frac1{s-1}+\gamma+O(s-1),\qquad\text{等价地}\qquad (s-1)\zeta(s)=1+\gamma(s-1)+O\bigl((s-1)^2\bigr).
\]
所以 \((s-1)\zeta(s)\) 在 \(s=1\) 处可去，值为 1，导数为 \(\gamma\)。取对数导数：
\[
-\frac{\zeta'(s)}{\zeta(s)}=\frac1{s-1}-\gamma+O(s-1).
\]
另外 \(\Gamma'(1)=-\gamma\)（[[gamma-function]]）。

**它在素数和里的样子。** 对数导数展开中的 \(-\gamma\) 对应一个素数和的常数项：由素数定理，
\[
\sum_{n\le x}\frac{\Lambda(n)}n=\log x-\gamma+o(1),
\]
而 Mertens 的初等估计只给出 \(\log x+O(1)\)（[[mertens-estimates]]）。同一个常数也出现在 Mertens 乘积 \(\prod_{p\le x}(1-1/p)\sim e^{-\gamma}/\log x\) 中。

## 直观理解

\(\gamma\) 衡量离散和 \(\sum_{n\le N}1/n\) 比积分 \(\int_1^N dx/x\) 多出的部分：每个区间 \([k,k+1]\) 上，\(1/k\) 比 \(1/x\) 大一块小三角形，这些面积之和收敛到 \(\gamma\)。在 \(\zeta\) 的展开里，极点 \(1/(s-1)\) 对应积分，常数项 \(\gamma\) 对应这一离散修正。它在 \(\Gamma\) 函数里也出现：对 \(\Gamma(s)=\int_0^\infty e^{-t}t^{s-1}dt\) 在 \(s=1\) 处求导，得 \(\int_0^\infty e^{-t}\log t\,dt=-\gamma\)，即 \(\log t\) 关于指数分布的平均值是 \(-\gamma\)。

素数和里也是同一回事。按 Perron 公式，\(\sum_{n\le x}\Lambda(n)(x/n-1)\) 的主项由 \(-\tfrac{\zeta'}{\zeta}(s)\cdot\tfrac1{s(s-1)}\) 在 \(s=1\) 处的二阶极点给出；把上面的展开与 \(\tfrac1{s(s-1)}=\tfrac1{s-1}-1+O(s-1)\) 相乘，
\[
-\frac{\zeta'}{\zeta}(s)\cdot\frac1{s(s-1)}=\frac1{(s-1)^2}-\frac{1+\gamma}{s-1}+O(1),
\]
而 \(1/(s-1)^2\) 与 \(1/(s-1)\) 分别是 \(x\log x\) 与 \(x\) 的 Mellin 变换。所以主项是 \(x\log x-(1+\gamma)x\)，平滑 Chebyshev 函数 \(G\) 中的 \(+(1+\gamma)x\) 就是由此而来。

从导数看更直接。在非整数点，\(G'(x)=\sum_{n\le x}\Lambda(n)/n-\log x+\gamma\)；由上面的素数和，这个导数趋于 0。所以 \(+\gamma\) 不是任意的归一化：它恰好使 \(G\) 的斜率在平均意义下为零，\(G\) 只剩下零点造成的振荡。Mertens 估计保证这个导数有界，于是 \(|G(x)|\le Bx\) 且 \(G\) 是 Lipschitz 的（主线论文 (2.6)–(2.7)）；前者正是窗口判据对被积函数的增长假设 {{status:paper}}（[[chebyshev-growth-conjugation]]）。

## 例子

**小三角形之和。** \(\gamma=\sum_{k\ge1}\bigl(\tfrac1k-\log(1+\tfrac1k)\bigr)\)，第 \(k\) 项是 \([k,k+1]\) 上 \(1/k\) 与 \(1/x\) 之间的面积，约为 \(\tfrac1{2k^2}\)。前三项是 \(1-\log2\approx0.3069\)、\(\tfrac12-\log\tfrac32\approx0.0945\)、\(\tfrac13-\log\tfrac43\approx0.0457\)，和为 \(0.4470\)；余下各项之和是 \(\gamma-0.4470\approx0.1302\)（用 \(\sum_{k\ge4}\tfrac1{2k^2}\approx0.142\) 估计略有高估，因为每项实际是 \(\tfrac1{2k^2}-\tfrac1{3k^3}+\cdots\)）。

**收敛的速度。** \(H_{10}-\log10=2.928968-2.302585=0.626383\)，比 \(\gamma\) 大约 \(0.049\)，与 \(H_n-\log n-\gamma\approx\tfrac1{2n}=0.05\) 一致。

**素数和的常数。** 本站用 \(10^6\) 以内的素数幂计算：\(\sum_{n\le10^6}\Lambda(n)/n-\log10^6\approx-0.57762\)，与 \(-\gamma\approx-0.57722\) 只差 \(4\times10^{-4}\)。Mertens 乘积：\(\prod_{p\le10}(1-\tfrac1p)=\tfrac12\cdot\tfrac23\cdot\tfrac45\cdot\tfrac67=\tfrac{48}{210}\approx0.2286\)，\(e^{-\gamma}/\log10\approx0.2438\)；到 \(p\le100\) 时两者是 \(0.12032\) 与 \(0.12192\)。

**\(G(10)\) 的手算。** \(n\le10\) 的素数幂是 \(2,3,4,5,7,8,9\)：
\[
\sum_{n\le10}\Lambda(n)\Bigl(\frac{10}n-1\Bigr)=4\log2+\tfrac73\log3+\tfrac32\log2+\log5+\tfrac37\log7+\tfrac14\log2+\tfrac19\log3\approx9.1145 .
\]
主项是 \(10\log10-(1+\gamma)\cdot10\approx23.0259-15.7722=7.2537\)，所以 \(G(10)\approx1.8608\)。显式公式的常数项是 \(\log2\pi\approx1.8379\)，两者只差 \(0.023\)。若漏掉 \(\gamma x\) 这一项，\(G(10)\) 会偏离 \(10\gamma\approx5.77\)；常数 \(\gamma\) 正是让 \(G\) 停在 \(\log2\pi\) 附近的那一项（[[smoothed-chebyshev-functions]]）。

**Mathlib 在 \(s=1\) 处给 \(\zeta\) 的值。** `riemannZeta 1` 不是 \(\gamma\)，而是 \((\gamma-\log4\pi)/2\approx-0.9769\)；它是 \(\zeta(s)-\tfrac1{(s-1)\Gamma_{\mathbb R}(s)}\) 在 \(s\to1\) 时的极限，而 \(\tfrac1{\Gamma_{\mathbb R}(s)}=1+\tfrac12(\gamma+\log4\pi)(s-1)+\cdots\)（[[mathlib-junk-values]]）{{status:mathlib}}。

## 在本问题中的作用

- **平滑 Chebyshev 函数的归一化。** 第一部的 \(G(x)=\sum_{n\le x}\Lambda(n)(x/n-1)-x\log x+(1+\gamma)x\) 减去的正是上面算出的主项。归档中它是 `Formalism.Gz`，\(\gamma\) 直接用 Mathlib 的 `Real.eulerMascheroniConstant` 写出 {{status:code-review}}。
- **Mellin 变换在 \(s=1\) 处解析。** \(G\) 的 Mellin 变换是 \(F(s)=-\tfrac{\zeta'}{\zeta}(s)\tfrac1{s(s-1)}-\tfrac1{(s-1)^2}+\tfrac{1+\gamma}{s-1}\)。由上面的展开，最后两项正好抵消第一项在 \(s=1\) 处的主部，\(F\) 在 1 处解析；这一步由主线论文 §2.1 在文中给出 {{status:paper}}（[[mellin-transform-chebyshev]]）。
- **为什么需要解析。** [[windowed-landau-criterion|带窗口的 Landau 判据]]要求 Mellin 变换在 \(\operatorname{Re}s>\theta\) 中的极点实部小于 1；若 \(s=1\) 处留下极点，判据就无法使用 {{status:paper}}。
- **链的两端同一个线性项。** [[inert-prime-identity|惰性素数恒等式]]（主线论文 Result 3）的主项是 \(a\bigl(\log\tfrac aw-1-\gamma+\tfrac{L'}{L}(1,\chi)\bigr)\)，其中的 \(-1-\gamma\) 正是 \(G\) 的归一化 {{status:paper}}；阿基米德一侧的 CM 周期由 Kronecker 极限公式与 Chowla–Selberg 公式给出，\(\log\Omega=\gamma+\log\tfrac{2\pi}{\sqrt d}-\tfrac{L'}{L}(1,\chi)\)，同样含 \(\gamma\)（[[chowla-selberg-formula]]、[[cm-mean-period]]）。可除性一侧与大小一侧产生同一个线性项并相互抵消（[[main-term-cancellation]]）{{status:paper}}。

## 常见误区

- **\(\gamma\) 是否为无理数至今未知。** 数值计算已到极多位，但无理性没有证明。
- **Mathlib 的定义用 \(\log(n+1)\)。** `Real.eulerMascheroniConstant` 定义为单调递增数列 \(H_n-\log(n+1)\) 的极限；`Real.tendsto_harmonic_sub_log` 说 \(H_n-\log n\) 也收敛到它。Mathlib 中关于它大小的结论只有 \(\tfrac12<\gamma<\tfrac23\) 这一类粗略的界；更精确的数值没有形式化，也不需要。
- **不要把 \(\gamma\) 与 \(\zeta(1)\) 的约定值混淆。** 前者是 \(\zeta(s)-\tfrac1{s-1}\) 的极限（`tendsto_riemannZeta_sub_one_div`），后者是 Mathlib 为全函数选定的值。
- **对数导数的常数项是 \(-\gamma\)。** \(\zeta\) 的展开常数是 \(+\gamma\)，\(-\zeta'/\zeta\) 的是 \(-\gamma\)，符号容易弄错。
- **素数和的常数要用素数定理。** \(\sum_{n\le x}\Lambda(n)/n=\log x-\gamma+o(1)\) 中的 \(o(1)\) 等价于素数定理；初等方法只能给出有界的误差。\(G\) 的定义只用到"有界"，这正是它只需要 Mertens 估计的原因。

## 出处

- Titchmarsh 1986：\(\zeta(s)=\tfrac1{s-1}+\gamma+O(s-1)\)。
- Davenport 2000：Euler 常数与 \(\zeta\) 在 1 附近的行为。
- Mathlib（提交 `0df444a360eaa60ab8c11dca51a86af692955474`）：`Mathlib/NumberTheory/Harmonic/EulerMascheroni.lean`（`Real.eulerMascheroniSeq`、`Real.eulerMascheroniConstant`、`Real.tendsto_harmonic_sub_log`、`Real.one_half_lt_eulerMascheroniConstant`、`Real.eulerMascheroniConstant_lt_two_thirds`）；`Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean`（`tendsto_riemannZeta_sub_one_div`、`riemannZeta_one`）；`Mathlib/NumberTheory/Harmonic/GammaDeriv.lean`（`Complex.hasDerivAt_Gamma_one`）。
- 主线论文（paper-adriazola-route）§2.1（\(G\) 的定义 (2.1)、Mellin 变换 (2.3)–(2.4) 与 \(s=1\) 处的展开、界 (2.6)–(2.7)）、§1.1 Result 3 与 §5（惰性素数恒等式）、§1.2（CM 周期与主项的抵消）。
- 本仓库 `paper/parts/00-guide/02-idea.tex`（\(\log\Omega\) 的公式与两侧线性项的抵消）。
- \(\sum\Lambda(n)/n\) 与 Mertens 乘积的数值：本站计算（计算，不是证明）。
- 归档：`src/Formalism/StatementOC.lean`（`Formalism.Gz`）。
