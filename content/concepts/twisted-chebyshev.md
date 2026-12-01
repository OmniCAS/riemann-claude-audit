## 定义

设 \(\chi\) 是模 \(N\) 的 [[dirichlet-character|Dirichlet 特征]]。**特征扭的 Chebyshev 函数**（twisted Chebyshev function）是
\[
\psi(x,\chi)=\sum_{n\le x}\Lambda(n)\chi(n)=\sum_{p^k\le x}\chi(p)^k\log p ,
\]
其中 \(\Lambda\) 是 [[von-mangoldt-function]]。模 \(1\) 的特征给出 [[chebyshev-functions|Chebyshev 函数]] \(\psi(x)\) 本身。对 \(\operatorname{Re}s>1\)，它是 \(-L'/L\) 的系数的和函数：由分部求和，
\[
-\frac{L'}{L}(s,\chi)=\sum_{n\ge1}\frac{\Lambda(n)\chi(n)}{n^s}=s\int_1^\infty\psi(x,\chi)\,x^{-s-1}\,dx
\]
（[[log-derivative-l]]、[[partial-summation]]）。

改变模数只影响 \(N\) 的素因子的幂。主特征 \(\mathbf 1_N\) 去掉 \(p\mid N\) 的素数幂，每个这样的 \(p\) 至多贡献 \(\log x\)，所以 \(0\le\psi(x)-\psi(x,\mathbf 1_N)\le\omega(N)\log x\)，\(\omega(N)\) 是 \(N\) 的不同素因子的个数。同样，若 \(\chi\) 由本原特征 \(\chi^*\) 诱导（[[induced-character]]），则 \(|\psi(x,\chi)-\psi(x,\chi^*)|\le\omega(N)\log x\)。

对 \(\gcd(a,N)=1\)，令 \(\psi(x;N,a)=\sum_{n\le x,\ n\equiv a\ (N)}\Lambda(n)\)。由[[character-orthogonality|正交关系]]，
\[
\psi(x;N,a)=\frac1{\varphi(N)}\sum_{\chi\bmod N}\bar\chi(a)\,\psi(x,\chi).
\]
主特征给出主项 \(x/\varphi(N)\)，其余的特征决定素数在各剩余类之间的偏差。

### 大小与零点

对非主特征 \(\chi\)，\(\psi(x,\chi)=o(x)\)。这是算术级数中的素数定理（[[pnt-arithmetic-progressions]]），它来自 \(L(s,\chi)\) 在 \(\operatorname{Re}s=1\) 上不为零（[[l-nonvanishing-re-one]]）；由上面的公式，它等价于对每个与 \(N\) 互素的 \(a\)，\(\psi(x;N,a)\sim x/\varphi(N)\)。

更精确的大小由 \(L(s,\chi)\) 的零点决定。与 \(\zeta\) 的[[explicit-formula|显式公式]]一样，对本原的非主特征，\(\psi(x,\chi)\) 等于 \(-\sum_\rho x^\rho/\rho\) 加上低阶项，\(\rho\) 遍历非平凡零点；一个零点贡献的大小是 \(x^{\operatorname{Re}\rho}/|\rho|\)。由此得到下面的等价：对非主特征 \(\chi\)，\(L(s,\chi)\) 在 \(\operatorname{Re}s>\tfrac12\) 上没有零点，当且仅当对每个 \(\varepsilon>0\) 有 \(\psi(x,\chi)=O_\varepsilon(x^{1/2+\varepsilon})\)。若后者成立，上面的积分在 \(\operatorname{Re}s>\tfrac12+\varepsilon\) 上绝对收敛，给出 \(-L'/L\) 在那里的全纯延拓，而 \(L(s,\chi)\) 是整函数，所以它在那里没有零点；反过来，截断的显式公式给出 \(\psi(x,\chi)=O\bigl(x^{1/2}\log^2(Nx)\bigr)\)。

### 与平滑函数的关系

对非主特征 \(\chi\)，级数 \(\sum_n\Lambda(n)\chi(n)/n\) 收敛到 \(-\tfrac{L'}{L}(1,\chi)\)。令
\[
\widehat G_\chi(x)=\sum_{n\le x}\Lambda(n)\chi(n)\Bigl(\frac xn-1\Bigr)+\frac{L'}{L}(1,\chi)\,x .
\]
因为 \(\overline{\widehat G_\chi}=\widehat G_{\bar\chi}\)，它的实部是 \(G_\chi=\tfrac12(\widehat G_\chi+\widehat G_{\bar\chi})\)。把 \(\tfrac{L'}{L}(1,\chi)\) 写成 \(-\sum_n\Lambda(n)\chi(n)/n\)，再对尾项分部求和，得到
\[
\widehat G_\chi(x)=-x\sum_{n>x}\frac{\Lambda(n)\chi(n)}n-\psi(x,\chi)=-x\int_x^\infty\frac{\psi(u,\chi)}{u^2}\,du .
\]
所以 \(\widehat G_\chi\) 是 \(\psi(u,\chi)\) 对测度 \(du/u^2\) 的尾部积分乘以 \(x\)：它比 \(\psi(x,\chi)\) 光滑，量级相同。

## 例子

模 \(4\)。\(\chi_{-4}\) 在 \(n\equiv1\pmod4\) 时取 \(1\)，\(n\equiv3\pmod4\) 时取 \(-1\)，偶数取 \(0\)。\(10\) 以内的奇素数幂是 \(3,5,7,9\)，所以
\[
\psi(10,\chi_{-4})=-\log3+\log5-\log7+\log3=\log\tfrac57\approx-0.3365 ,
\]
而 \(\psi(10,\mathbf 1_4)=\log3+\log5+\log7+\log3=\log315\)。正交关系给出
\[
\psi(10;4,1)=\tfrac12\bigl(\log315+\log\tfrac57\bigr)=\log15=\Lambda(5)+\Lambda(9),\qquad
\psi(10;4,3)=\tfrac12\bigl(\log315-\log\tfrac57\bigr)=\log21=\Lambda(3)+\Lambda(7),
\]
都与直接计数相符。

模 \(3\)。\(10\) 以内与 \(3\) 互素的素数幂是 \(2,4,5,7,8\)，\(\chi_{-3}\) 在它们上依次取 \(-1,1,-1,1,-1\)：
\[
\psi(10,\chi_{-3})=-\log2+\log2-\log5+\log7-\log2=\log\tfrac7{10}\approx-0.3567 .
\]
\(4=2^2\) 的符号为正而 \(8=2^3\) 的为负，因为 \(\chi(p^k)=\chi(p)^k\)。

大的 \(x\) 与 Chebyshev 偏差。只对素数求和的版本记作 \(\theta(x,\chi)=\sum_{p\le x}\chi(p)\log p\)。对 \(\chi_{-4}\)：

| \(x\) | \(10^4\) | \(10^5\) | \(10^6\) |
|---|---|---|---|
| \(\psi(x,\chi_{-4})\) | \(28.49\) | \(102.55\) | \(-835.82\) |
| \(\theta(x,\chi_{-4})\) | \(-59.43\) | \(-205.31\) | \(-1816.60\) |

\(\psi(x,\chi_{-4})\) 与 \(\sqrt x\) 同量级，符号不定；\(\theta(x,\chi_{-4})\) 在这三处都是负的，绝对值大得多。两者之差的主要部分是素数平方的贡献：奇素数的平方都 \(\equiv1\pmod4\)，在 \(\psi(x,\chi_{-4})\) 中贡献 \(\sum_{2<p\le\sqrt x}\log p\approx\sqrt x\)，而 \(\theta\) 不含它们；在 \(x=10^6\) 处这个和是 \(955.55\)，差是 \(980.78\)。所以 \(\psi(x,\chi_{-4})\) 若在 \(0\) 附近振荡（广义黎曼猜想下它是对零点的振荡和），\(\theta(x,\chi_{-4})\) 就围绕 \(-\sqrt x\) 振荡：模 \(4\) 余 \(3\) 的素数通常领先。在 \(10^6\) 以内，余 \(3\) 的素数有 \(39322\) 个，余 \(1\) 的有 \(39175\) 个。

## 在本问题中的作用

在黎曼猜想的理论里，\(\psi(x,\chi)\) 是广义黎曼猜想的算术形式：把模 \(N\) 的全部特征合起来，广义黎曼猜想给出 \(\psi(x;N,a)=x/\varphi(N)+O\bigl(\sqrt x\log^2(Nx)\bigr)\)，对 \(N\le x\) 一致成立。没有它时，能对模数一致的只有 \(N\) 不超过 \(\log x\) 的某个幂的范围（[[siegel-walfisz]]），瓶颈是实特征可能的实零点（[[exceptional-zero-landau-page]]）。

在主线中，素数和以本页的平滑形式出现，并除以 \(x\)。对特征 \(\chi\) 令
\[
g_\chi(x)=\sum_{n\le x}\Lambda(n)\chi(n)\Bigl(\frac1n-\frac1x\Bigr)+\frac{E_\chi'}{E_\chi}(1)-\delta_\chi(\log x-1),
\]
其中 \(\chi\) 非主时 \(E_\chi=L(s,\chi)\)、\(\delta_\chi=0\)，\(\chi\) 是主特征时 \(E_\chi=(s-1)L(s,\chi)\)、\(\delta_\chi=1\)；对非主特征，\(g_\chi=\widehat G_\chi/x\)。由正交关系，[[one-sided-criterion]]的素数余项是
\[
R_q(x)=\frac1{\varphi(q)}\sum_{\psi\bmod q}\bigl(g_\psi(x)-g_{\psi\chi_d}(x)\bigr),
\]
扭 \(\psi\chi_d\) 都不是主特征。所以 \(R_q\) 是模 \(q\) 的各特征的平滑函数的平均减去它们的扭的平均，判据的权 \(1/n-1/x\) 就是本页的权 \(x/n-1\) 除以 \(x\)。

## 常见误区

主特征不相消：\(\psi(x,\mathbf 1_N)\sim x\)。只有非主特征给出 \(o(x)\)。

取实部是为了能谈上界。复特征的 \(\widehat G_\chi\) 是复值函数，“\(\le Cx^\theta\)”对它没有意义；实部 \(G_\chi=\tfrac12(\widehat G_\chi+\widehat G_{\bar\chi})\) 同时看见 \(L(s,\chi)\) 与 \(L(s,\bar\chi)\) 的零点；相应地，[[one-sided-criterion]]的素数余项对模 \(q\) 的全部特征求和，是实值的。

单侧界的方向要看清。与广义黎曼猜想等价的是双侧界 \(|\psi(x,\chi)|\ll x^{1/2+\varepsilon}\)。单侧的上界 \(\psi(x,\chi)\le Cx^\theta\) 排除不了实零点 \(\beta>\theta\)：它的贡献 \(-x^\beta/\beta\) 是负的。平滑成 \(\widehat G_\chi\) 后，零点 \(\rho\) 的贡献是 \(x^\rho/\bigl(\rho(1-\rho)\bigr)\)，实零点的贡献 \(x^\beta/\bigl(\beta(1-\beta)\bigr)\) 是正的，上界才能排除它（[[one-sided-criterion]]）。

## 出处

- Davenport 2000：\(\psi(x,\chi)\)、正交关系、算术级数中的素数定理、截断的显式公式，广义黎曼猜想下的误差项，Siegel–Walfisz 定理。
- Montgomery–Vaughan 2007：\(\psi(x,\chi)\) 与零点。
- 数值：直接计算（筛出 \(10^6\) 以内的素数）。
- Lean，commit `72fead10`：`New/Reduction/Zeros/PrimeError.lean` 中的 `New.lambdaKResidueClass`、`New.logDerivMean` 与 `New.primeRemainder`（\(\lambda_q\)、\(G_q\) 与 \(R_q\)，其中 \(c_q=\operatorname{Re}G_q(1)\)）。上面 \(R_q\) 的表示是本页由这些定义直接算出的，代码中没有单独的声明。
