## 定义

设 \(f\) 在 \((0,\infty)\) 上局部可积。它的 **Mellin 变换**（Mellin transform）定义为
\[
\mathcal M f(s)=\int_0^\infty f(y)y^{s-1}\,dy
\]
其中 \(s\) 取遍积分绝对收敛的点。这里的幂用正实数 \(y\) 的实对数定义。若 \(f(y)\) 在零附近为 \(O(y^{-a})\)，在无穷远处为 \(O(y^{-b})\)，且 \(a<b\)，则变换在 \(a<\operatorname{Re}s<b\) 内绝对收敛并全纯。收敛带内的紧子集与两条边界都有正距离，所以即使在被积函数中乘上任意固定非负整数次幂的 \(\log y\)，两端仍有可积的控制函数。这也允许在积分号下求导。

对 \(d>0\)，代换 \(v=dy\) 得到 \(\mathcal M[f(d\,\cdot)](s)=d^{-s}\mathcal M f(s)\)。因此，对一族伸缩后的函数求和会产生形如 \(\sum_n a_n n^{-s}\) 的 [[dirichlet-series|Dirichlet 级数]]，只要绝对收敛允许交换求和与积分。例如，把 \(\sum_{n\ge1}e^{-ny}=1/(e^y-1)\) 逐项积分，在 \(\operatorname{Re}s>1\) 内便得到 \(\mathcal M[(e^y-1)^{-1}](s)=\Gamma(s)\zeta(s)\)。

相同的代换也解释了为什么乘法卷积适合用这个变换来处理。设 \(f,g\) 的变换都在 \(\operatorname{Re}s=\sigma\) 上绝对收敛，用乘法群上不随伸缩改变的测度 \(dt/t\) 定义卷积
\[
(f\star g)(y)=\int_0^\infty f(y/t)g(t)\,\frac{dt}{t}.
\]
在变换的二重积分里代换 \(y=tv\)，其绝对值积分化成两个绝对收敛积分的乘积。因此卷积几乎处处有定义，可以交换积分次序，得到 \(\mathcal M(f\star g)(s)=\mathcal M f(s)\mathcal M g(s)\)。换到对数坐标以后，变量的乘法和测度 \(dt/t\) 分别变为加法和普通的长度测度。

处理定义在 \([1,\infty)\) 上的函数 \(H\) 时，常用的形式是
\[
A(s)=\int_1^\infty H(x)x^{-s-1}\,dx.
\]
代换 \(y=1/x\) 后，这正是把 \(H(1/y)\) 在 \(y>1\) 处补为零所得函数的 Mellin 变换。若 \(|H(x)|=O(x^\alpha)\)，则这个积分在 \(\operatorname{Re}s>\alpha\) 内绝对收敛。取其中一条竖线 \(\operatorname{Re}s=c\)，再作代换 \(x=e^u\)，便得到 \(u\mapsto H(e^u)e^{-cu}\) 在正半轴补零后的 Fourier 变换。若 \(t\mapsto A(c+it)\) 可积，Fourier 反演在 \(H\) 的每个连续点 \(x>1\) 给出
\[
H(x)=\frac{1}{2\pi i}\int_{c-i\infty}^{c+i\infty}A(s)x^s\,ds.
\]

这种记号的一个好处是，增长阶与收敛条件可以直接对照。取 \(H(x)=x^\alpha\)，积分在 \(\operatorname{Re}s>\alpha\) 内等于 \(1/(s-\alpha)\)。若再乘上 \(\log x\)，对 \(s\) 求导并变号，就得到 \(1/(s-\alpha)^2\)。后者说明在变换中遇到二阶极点时，为何要从原函数里减去带对数的幂函数。

## 例子

记 \(v_+=\max(v,0)\)。对整数 \(n\ge1\)，斜坡权重 \((x/n-1)_+\) 从 \(x=n\) 开始增长。它的变换为
\[
\int_1^\infty (x/n-1)_+x^{-s-1}\,dx
=\frac1n\frac{n^{1-s}}{s-1}-\frac{n^{-s}}s
=\frac{n^{-s}}{s(s-1)}
\qquad(\operatorname{Re}s>1).
\]
例如，取 \(n=2\) 和 \(s=2\)，积分为 \(\tfrac12\int_2^\infty x^{-2}\,dx-\int_2^\infty x^{-3}\,dx=\tfrac14-\tfrac18=\tfrac18\)。

令 \(\Lambda\) 为 [[von-mangoldt-function|von Mangoldt 函数]]，把上式乘以 \(\Lambda(n)\) 再求和，得到斜坡加权的素数幂和
\[
S_\zeta(x)=\sum_{n\le x}\Lambda(n)(x/n-1)
\]
的变换 \(-\zeta'(s)/(\zeta(s)s(s-1))\)。在 \(\sigma=\operatorname{Re}s>1\) 上，积分与求和的交换由 \(\sum_{n\ge1}\Lambda(n)n^{-\sigma}<\infty\) 保证。比如 \(S_\zeta(4)=\log 2+\tfrac13\log 3\)。整数 \(4\) 虽是素数幂，在这一点的斜坡权重却为零。

这个权重也可直接从阶梯函数 \(\psi(t)=\sum_{n\le t}\Lambda(n)\) 得到。把有限和代入 \(x\int_1^x\psi(t)\,dt/t^2\)，其中对应于 \(n\) 的积分从 \(n\) 开始，正好给出 \(\Lambda(n)(x/n-1)\)。所以这一积分就是 \(S_\zeta(x)\)。在素数幂处，\(\psi\) 发生跳跃，\(S_\zeta\) 却只改变斜率。这一次积分使变换多出一个线性分母，反演时也就多得一阶竖直衰减。

## 在本问题中的作用

上面例子中的斜坡和正是主线所用的权。设 \(d\) 是不整除 \(q\) 的奇素数，\(\chi_d\) 是模 \(d\) 的 Legendre 符号；当 \(n\equiv1\pmod q\) 时令 \(\lambda_q(n)=\Lambda(n)\bigl(1-\chi_d(n)\bigr)\)，其余令 \(\lambda_q(n)=0\)（[[one-sided-criterion]]）。和 \(\sum_{n\le x}\lambda_q(n)(\frac1n-\frac1x)\) 是以 \(\lambda_q\) 为系数的斜坡和除以 \(x\)，所以由例子中的计算，
\[
\int_1^\infty\sum_{n\le x}\lambda_q(n)\Bigl(\frac1n-\frac1x\Bigr)x^{-s}\,dx=\frac{D(s)}{s(s-1)},\qquad D(s)=\sum_{n\ge1}\lambda_q(n)n^{-s}\qquad(\operatorname{Re}s>1).
\]
再减去主项 \(\log x/\varphi(q)+c_q\) 的变换，就是判据的引理 5：素数余项 \(R_q\) 的变换是 \(\Phi(s)=\bigl(G_q(s)/s-c_q\bigr)/(s-1)\)。其中 \(G_q\) 由模 \(q\) 的 \(L(s,\psi)\) 与扭 \(L(s,\psi\chi_d)\) 的对数导数组成，所以 \(\Phi\) 在 \(\operatorname{Re}s>0\) 中的极点只可能位于这些 \(L\) 函数的零点处。判据随后在 \(x=e^v\) 下把它当作 Laplace 变换使用（[[laplace-transform]]）。

Mellin 变换在主线中还出现于 [[choice-of-d]]：\(\Gamma_j(s)L(s,\chi)\) 是 \(\chi\) 的 theta 级数的 Mellin 变换，软化子是 \(\chi\mu\) 的 theta 级数截断后的 Mellin 变换，二者的乘积在一个零点处被三线定理控制。

## 出处

- Titchmarsh 1948，*Introduction to the Theory of Fourier Integrals*：Mellin 反演。Davenport 2000，*Multiplicative Number Theory*：对数导数的 Dirichlet 级数。
- Liu，*The Rhythm of Primes*，引理 4.4–4.5（第 16–17 页）：\(\lambda_q\) 的 Dirichlet 级数与 \(R_q\) 的变换；§B.5 与引理 B.10（第 461 页）：theta 级数的 Mellin 变换。
- Lean，commit `72fead10`：`New.integral_primeRemainder`（`New/Reduction/Zeros/PrimeError.lean`，代码把它写成 \(v\mapsto R_q(e^v)\) 的 Laplace 变换）；`New.gaussianMellin`、`New.hasMellin_thetaSeries_char`（`Lib/Analytic/DirichletTheta.lean`）。
