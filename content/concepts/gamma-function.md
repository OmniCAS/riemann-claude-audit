## 内容

### Gamma 函数

对 \(\operatorname{Re}s>0\)，**Gamma 函数**是
\[
\Gamma(s)=\int_0^\infty e^{-t}\,t^{s-1}\,dt .
\]
分部积分给出 \(\Gamma(s+1)=s\Gamma(s)\)，于是 \(\Gamma(n+1)=n!\)。把这条递推写成 \(\Gamma(s)=\Gamma(s+k)/\bigl(s(s+1)\cdots(s+k-1)\bigr)\)，就把 \(\Gamma\) 逐条竖带地延拓为 \(\mathbb C\) 上的亚纯函数。它只在 \(s=0,-1,-2,\dots\) 有单极点，\(s=-n\) 处的留数是 \((-1)^n/n!\)。

\(\Gamma\) 满足反射公式与倍元公式
\[
\Gamma(s)\Gamma(1-s)=\frac{\pi}{\sin\pi s},\qquad \Gamma(s)\Gamma\bigl(s+\tfrac12\bigr)=2^{1-2s}\sqrt\pi\,\Gamma(2s).
\]
由反射公式，\(\Gamma\) 没有零点：若 \(\Gamma(s_0)=0\)，而右边 \(\pi/\sin\pi s\) 处处不为零，则 \(\Gamma(1-s)\) 必须在 \(s_0\) 有极点，即 \(s_0\in\{1,2,3,\dots\}\)，但那里 \(\Gamma(s_0)=(s_0-1)!\neq0\)。所以 \(1/\Gamma\) 是整函数，零点恰为 \(0,-1,-2,\dots\)。在 \((0,\infty)\) 上，\(\Gamma\) 是唯一满足 \(\Gamma(1)=1\)、\(\Gamma(x+1)=x\Gamma(x)\) 且 \(\log\Gamma\) 为凸函数的函数（Bohr–Mollerup）。

Stirling 公式描述 \(\Gamma\) 的大小。在实轴上 \(\Gamma(x)\sim\sqrt{2\pi/x}\,(x/e)^x\)；在竖直带 \(a\le\sigma\le b\) 中，当 \(|t|\to\infty\) 时
\[
|\Gamma(\sigma+it)|\sim\sqrt{2\pi}\,|t|^{\sigma-1/2}e^{-\pi|t|/2}.
\]
在临界线上可以精确计算：由反射公式与 \(\overline{\Gamma(s)}=\Gamma(\bar s)\)，\(|\Gamma(\tfrac12+it)|^2=\Gamma(\tfrac12+it)\Gamma(\tfrac12-it)=\pi/\cosh\pi t\)。对数导数 \(\psi=\Gamma'/\Gamma\) 满足
\[
\psi(s)=-\gamma-\frac1s+\sum_{n\ge1}\Bigl(\frac1n-\frac1{s+n}\Bigr),
\]
它出现在 \(\zeta'/\zeta\) 的部分分式中（[[hadamard-product]]）。

### 阿基米德因子

记
\[
\Gamma_{\mathbb R}(s)=\pi^{-s/2}\,\Gamma(s/2),\qquad \Gamma_{\mathbb C}(s)=2(2\pi)^{-s}\,\Gamma(s).
\]
\(\Gamma_{\mathbb R}\) 只在 \(s=0,-2,-4,\dots\) 有单极点，处处不为零，\(\Gamma_{\mathbb R}(1)=1\)，在 \(s=0\) 处的留数是 2；在 \(\operatorname{Re}s>0\) 上 \(\Gamma\) 与 \(\Gamma_{\mathbb R}\) 都全纯且不为零。由倍元公式，
\[
\Gamma_{\mathbb R}(s)\,\Gamma_{\mathbb R}(s+1)=\pi^{-s-1/2}\,\Gamma\bigl(\tfrac s2\bigr)\Gamma\bigl(\tfrac{s+1}2\bigr)=\pi^{-s-1/2}\cdot2^{1-s}\sqrt\pi\,\Gamma(s)=\Gamma_{\mathbb C}(s).
\]
\(\zeta\) 的阿基米德因子是 \(\Gamma_{\mathbb R}(s)\)；Dirichlet 特征按 [[character-parity|奇偶性]] 取 \(\Gamma_{\mathbb R}(s)\) 或 \(\Gamma_{\mathbb R}(s+1)\)（[[completed-dirichlet-l-function]]）。有的书把 \(\Gamma_{\mathbb C}\) 中的因子 2 省去，引用公式时要核对归一化。

## 直观理解

\(\Gamma_{\mathbb R}\) 是“无穷素位”处的 Euler 因子。在 \(\mathbb R^\times\) 上取乘法 Haar 测度 \(d^\times x=dx/|x|\)，对 \(\operatorname{Re}s>0\) 有
\[
\int_{\mathbb R^\times}e^{-\pi x^2}|x|^s\,d^\times x=2\int_0^\infty e^{-\pi x^2}x^{s-1}\,dx=\pi^{-s/2}\Gamma(s/2)=\Gamma_{\mathbb R}(s).
\]
在 \(p\) 进数域上作同样的积分：取 \(\mathbb Q_p^\times\) 上使 \(\mathbb Z_p^\times\) 的测度为 1 的乘法 Haar 测度 \(d^\times x\)，把 \(\mathbb Z_p\setminus\{0\}\) 分解为 \(p^k\mathbb Z_p^\times\)（\(k\ge0\)），对 \(\operatorname{Re}s>0\) 得
\[
\int_{\mathbb Z_p\setminus\{0\}}|x|_p^s\,d^\times x=\sum_{k\ge0}p^{-ks}=\bigl(1-p^{-s}\bigr)^{-1}.
\]
所以 Euler 乘积的局部因子与 \(\Gamma_{\mathbb R}\) 是同一种积分在不同位上的值（[[hecke-characters]]）。把 \(\Gamma_{\mathbb R}\) 补到 Euler 乘积上，函数方程就成为对称的 \(\Lambda(1-s)=\Lambda(s)\)（[[completed-zeta]]）。

\(\Gamma\) 沿竖直方向指数衰减：\(|\Gamma_{\mathbb R}(\sigma+it)|\) 约为 \(|t|^{(\sigma-1)/2}e^{-\pi|t|/4}\)。\(\zeta\) 在竖直带中至多多项式增长，所以完全 zeta 函数在竖直方向迅速衰减，这是移动积分线的分析基础。非对称函数方程中的比值 \(\Gamma_{\mathbb R}(s)/\Gamma_{\mathbb R}(1-s)\) 里两个指数衰减相互抵消，模约为 \((|t|/2\pi)^{\sigma-1/2}\)，这决定了 \(\zeta\) 在左半平面的增长（[[functional-equation-zeta]]）。

## 例子

令 \(t=u^2\)，\(\Gamma(\tfrac12)=\int_0^\infty e^{-t}t^{-1/2}dt=2\int_0^\infty e^{-u^2}du=\sqrt\pi\)。于是 \(\Gamma_{\mathbb R}(1)=\pi^{-1/2}\Gamma(\tfrac12)=1\)，\(\Gamma_{\mathbb R}(2)=\pi^{-1}\)。反射公式在 \(s=\tfrac12\) 给出 \(\Gamma(\tfrac12)^2=\pi\)，与此一致；倍元公式在 \(s=\tfrac12\) 两边都是 \(\sqrt\pi\)。

在 \(s=-1\) 附近 \(\Gamma(s)=\Gamma(s+2)/\bigl(s(s+1)\bigr)\)，所以 \((s+1)\Gamma(s)\to\Gamma(1)/(-1)=-1=(-1)^1/1!\)。在 \(s=0\) 附近 \(s\Gamma_{\mathbb R}(s)=2\pi^{-s/2}\cdot\tfrac s2\Gamma(\tfrac s2)\to2\)。

Stirling 公式在 \(x=5\) 给出 \(\sqrt{2\pi/5}\,(5/e)^5\approx1.1210\times21.056\approx23.604\)，而 \(\Gamma(5)=4!=24\)。比值 \(24/23.604\approx1.0168\) 与下一阶修正因子 \(1+\tfrac1{12x}\approx1.0167\) 相符。

在临界线上，\(|\Gamma(\tfrac12+i)|^2=\pi/\cosh\pi\approx3.1416/11.592\approx0.2710\)。\(t\) 每增加 1，\(\cosh\pi t\) 大约乘以 \(e^\pi\approx23\)，这就是竖直方向的指数衰减。

对 \(\Gamma\) 的积分在 \(s=1\) 处求导，得 \(\Gamma'(1)=\int_0^\infty e^{-t}\log t\,dt=-\gamma\)，\(\gamma\) 是 [[euler-mascheroni-constant]] 中的 Euler 常数。

## 在本问题中的作用

\(\Gamma_{\mathbb R}\) 把 \(\zeta\) 补成完全 zeta 函数 \(\Lambda(s)=\Gamma_{\mathbb R}(s)\zeta(s)\)，使函数方程成为对称的形式。它的极点 \(-2,-4,\dots\) 造成 \(\zeta\) 的 [[trivial-zeros]]；它没有零点，并且在 \(\operatorname{Re}s>0\) 上全纯，所以在临界带中 \(\zeta\) 与 \(\Lambda\) 的零点相同，重数也相同。

主线在两处用到 \(\Gamma\)。[[endgame-reduction]] 的引理 2 说 \(\Gamma_{\mathbb R}\) 没有零点、极点恰是 \(0,-2,-4,\dots\)，所以 \(1/\Gamma_{\mathbb R}\) 是整函数，并且 \(\operatorname{Re}s>0\) 时 \(\Gamma_{\mathbb R}(s+\mathfrak a)\) 有限且不为零（\(\mathfrak a\in\{0,1\}\)）；由此，函数方程把 \(L(s,\chi)\) 在临界带中的零点原样反射成 \(L(1-s,\bar\chi)\) 的零点。[[choice-of-d]] 用 \(\Gamma_j(s)=\tfrac12\pi^{-(s+j)/2}\Gamma(\frac{s+j}2)\)：它是权 \(z^je^{-\pi z^2}\) 的 Mellin 变换，在矩形 \(\tfrac12\le\operatorname{Re}s\le1\)、\(|\operatorname{Im}s|\le H\) 上有正的下界；在一个零点处，三线定理把 \(|\Gamma_j(s)|^2\) 压到这个下界以下，矛盾，从而迫使 theta 积分变大。

## 出处

- Whittaker–Watson 1927（E. T. Whittaker, G. N. Watson, *A Course of Modern Analysis*）：\(\Gamma\) 函数、反射与倍元公式、Stirling 公式。
- Artin 1964（E. Artin, *The Gamma Function*）：Bohr–Mollerup 刻画。
- tate-1967：阿基米德位与 \(p\) 进位上的局部积分。
- Davenport 2000：\(\Gamma\) 函数在函数方程中的作用。
- Liu，*The Rhythm of Primes*，引理 B.16 与命题 B.17（第 463 页），§B.5（第 461 页），命题 B.12（第 462 页）。
- Lean，commit `72fead10`：`New.gammaFactor_eq_zero_or_LFunction_one_sub_eq_zero`（`Lib/Analytic/ZeroSymmetry.lean`）；`New.gaussianMellin`、`New.exists_pos_le_norm_gaussianMellin`（`Lib/Analytic/DirichletTheta.lean`）；Mathlib 的 `Complex.Gammaℝ_eq_zero_iff`、`Complex.Gammaℝ_ne_zero_of_re_pos`。
