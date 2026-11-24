## 内容

Chebyshev 型的估计都出自同一个论证：找一个正整数（或正有理数乘上一个已知的分母），它被许多素数整除，大小又可以算出。一个正整数至少是整除它的不同素数之积；一个非零整数的绝对值至少是 1。下一节 [[divisibility-versus-size]] 把这个原则写成一般的形式；这一节给出它最经典的四个实例。记 \(d_N=\operatorname{lcm}(1,\dots,N)\)，于是 \(\log d_N=\psi(N)\)（[[chebyshev-functions]]）。

定理 1。对每个整数 \(n\ge1\)：

(a)（Chebyshev，Erdős）\(\theta(2n)-\theta(n)\le\log\binom{2n}n\le n\log4\)；并且对 \(x\ge1\)，\(\theta(x)\le x\log4\)。

(b)（Chebyshev）\(\psi(2n)\ge\log\binom{2n}n\ge n\log4-\log(2n+1)\)。

(c)（Gelfond–Schnirelmann，Nair）\(d_{2n+1}\) 被 \((2n+1)\binom{2n}n\) 整除，并且 \(\psi(2n+1)\ge n\log4\)。

(d)（Hilbert 矩阵）设 \(H_n=\bigl(\tfrac1{i+j+1}\bigr)_{0\le i,j<n}\)。则 \(1/\det H_n\) 是整数，
\[
\frac1{\det H_n}=\prod_{k=0}^{n-1}(2k+1)\binom{2k}k^2,\qquad n\,\psi(2n-1)\ge\log\frac1{\det H_n}\ge(n-1)(2n-1)\log2 ,
\]
因而对奇数 \(N\)，\(\psi(N)\ge(N-2)\log2\)。更精确地，\(\log(1/\det H_n)=2n^2\log2-n\log2\pi+\tfrac14\log n+O(1)\)，于是 \(\psi(2n-1)\ge2n\log2-\log2\pi+O(\tfrac{\log n}n)\)。

上界的常数是 \(\log4\approx1.386\)，下界的常数是 \(\log2\approx0.693\)，素数定理说真值是 1（[[prime-number-theorem]]）。这种方法停在常数精度，原因在下一节说明。

## 证明

(a) \((n,2n]\) 中的素数整除 \((2n)!\) 而不整除 \((n!)^2\)，所以整除 \(\binom{2n}n\)；\(\binom{2n}n\) 是 \(\sum_k\binom{2n}k=4^n\) 中的一项。对 \(\theta(x)\) 的归纳用 \(\binom{2m+1}m\le4^m\)，见 [[chebyshev-functions]] 的命题 2。

(b) 由 Legendre 公式，\(p\) 在 \(\binom{2n}n\) 中的指数是 \(\sum_{i\ge1}\bigl(\lfloor2n/p^i\rfloor-2\lfloor n/p^i\rfloor\bigr)\)，每一项是 0 或 1，\(p^i>2n\) 时为 0；所以这个指数不超过 \(p\) 在 \(d_{2n}\) 中的指数，\(\binom{2n}n\) 整除 \(d_{2n}\)。又 \(\binom{2n}n\) 是 \(2n+1\) 个和为 \(4^n\) 的数中最大的一个。

(c) 令 \(I_n=\int_0^1x^n(1-x)^n\,dx\)。由 Beta 积分，\(I_n=\frac{(n!)^2}{(2n+1)!}=\frac1{(2n+1)\binom{2n}n}\)。另一方面，\(x^n(1-x)^n=\sum_kc_kx^k\) 的系数是整数，\(k\le2n\)，所以 \(I_n=\sum_kc_k/(k+1)\) 乘以 \(d_{2n+1}\) 是整数；它是正数，故 \(d_{2n+1}I_n\) 是正整数，这就是整除性。由 \(x(1-x)\le\tfrac14\) 得 \(I_n\le4^{-n}\)，于是 \(d_{2n+1}\ge1/I_n\ge4^n\)。

(d) \(H_n\) 是 \(1,x,\dots,x^{n-1}\) 在 \(L^2(0,1)\) 中的 Gram 矩阵，所以正定，\(\det H_n>0\)。令 \(d=d_{2n-1}\)；\(dH_n\) 的元素 \(d/(i+j+1)\) 都是整数，所以 \(d^n\det H_n\) 是正整数，至少为 1，取对数即得 \(n\,\psi(2n-1)\ge\log(1/\det H_n)\)。行列式由 Cauchy 的公式算出：
\[
\det\Bigl(\frac1{a_i+b_j}\Bigr)=\frac{\prod_{i<j}(a_j-a_i)(b_j-b_i)}{\prod_{i,j}(a_i+b_j)} ,
\]
两边作为 \(a,b\) 的有理函数，分母相同，分子在 \(a_i=a_j\) 或 \(b_i=b_j\) 时都为零，比较次数与首项系数即可。取 \(a_i=i\)，\(b_j=j+1\)，得 \(\det H_n=c_n^4/c_{2n}\)，\(c_n=\prod_{k<n}k!\)，从而
\[
\frac{\det H_{n+1}}{\det H_n}=\frac{(n!)^4}{(2n)!\,(2n+1)!}=\frac1{(2n+1)\binom{2n}n^2},
\]
这给出乘积公式。用 \(\binom{2k}k\ge4^k/(2\sqrt k)\)（\(k\ge1\)，对 \(k\) 归纳：相邻两项之比 \(\tfrac{2(2k+1)}{k+1}\ge2\sqrt{k/(k+1)}\cdot2\)，即 \((2k+1)^2\ge4k(k+1)\)），第 \(k\) 个因子的对数至少是 \(4k\log2+\log\tfrac{2k+1}{4k}\ge(4k-1)\log2\)，对 \(1\le k<n\) 求和得 \((n-1)(2n-1)\log2\)。渐近式由 Stirling 公式 \(\log\binom{2k}k=2k\log2-\tfrac12\log(\pi k)-\tfrac1{8k}+O(k^{-2})\) 与 \(\log(2k+1)=\log2k+\tfrac1{2k}+O(k^{-2})\) 得到：第 \(k\) 个因子的对数是 \(4k\log2+\log\tfrac2\pi+\tfrac1{4k}+O(k^{-2})\)。对 \(1\le k<n\) 求和，前两项给出 \(2n^2\log2-n\log2\pi+O(1)\)，\(\tfrac1{4k}\) 给出 \(\tfrac14\log n+O(1)\)，其余项的和收敛。数值上，\(\log(1/\det H_n)-(2n^2\log2-n\log2\pi+\tfrac14\log n)\) 在 \(n=10,100,500\) 处都约为 \(0.4385\)。只用下界 \(\psi(2n-1)\ge2n\log2-\log2\pi+O(\tfrac{\log n}n)\) 时，误差 \(O(\log n)\) 已经足够。

## 例子

\(n=3\)：
\[
H_3=\begin{pmatrix}1&\tfrac12&\tfrac13\\[2pt]\tfrac12&\tfrac13&\tfrac14\\[2pt]\tfrac13&\tfrac14&\tfrac15\end{pmatrix},\qquad \det H_3=\frac1{2160}=\frac1{1\cdot(3\cdot4)\cdot(5\cdot36)} .
\]
\(d_5=60\)，\(60H_3\) 的元素是 \(60,30,20;30,20,15;20,15,12\)，它的行列式是 \(60^3/2160=100\)，确实是正整数。不等式说 \(3\psi(5)=3\log60\approx12.28\ge\log2160\approx7.68\)。

\(n=5\) 时 (c) 中 \(I_5=\tfrac1{11\cdot252}=\tfrac1{2772}\)，\(d_{11}=27720\)，\(d_{11}I_5=10\)，而 \(d_{11}=27720\ge4^5=1024\)。(d) 中 \(1/\det H_5=266716800000\)，\(d_9^5\det H_5=381024\)。

两边随 \(n\) 的变化：

| \(n\) | \(N=2n-1\) | \(\psi(N)/N\) | \(\log(1/\det H_n)/(nN)\) |
|---|---|---|---|
| \(10\) | \(19\) | \(1.014\) | \(0.638\) |
| \(100\) | \(199\) | \(1.036\) | \(0.6875\) |
| \(500\) | \(999\) | \(0.998\) | \(0.6920\) |

\(\log(1/\det H_n)/(nN)\) 趋于 \(\log2=0.6931\)，而 \(\psi(N)/N\) 趋于 1。

![Hilbert 矩阵行列式的对数随阶数的变化](figures/hilbert-det.svg)

*图：\(-\log\det H_n/n^2\) 对 \(n\le400\)，趋于 \(\log4\)：整系数多项式的格在 \(L^2(0,1)\) 范数下的协体积是 \(4^{-n^2/2}\) 的量级。计算见[计算一栏](#/computations?at=chebyshev-hilbert)。*

## 在本问题中的作用

(a) 是上界，(b)–(d) 是下界。这条路线需要的是素数和的上界，因为[[windowed-landau-criterion]]只要单侧的窗口界；Chebyshev 的上界 \(\psi(u)\le c_0u\) 本身也作为经典输入出现在[辅助素数与宿主域](#/book/part-host)的论证里。(d) 的重要性在于它的形式：一个格（整系数多项式，带 \(L^2(0,1)\) 范数），一个分母的对数是素数和的求值映射，一个给出单向不等式的整数行列式。[[bost-slope-inequality]] 把这个证明重新读成一个斜率不等式，路线中的格映射是它的推广。把多项式升幂并不能改进常数（[[function-field-analogy]]）；整条路线可以看成用更好的“整数”重做 Chebyshev 的论证（[[stepanov-determinant-idea]]）。

## 出处

- Chebyshev 1852；Erdős 1932（\(\binom{2m+1}m\le4^m\) 与 \(\theta(x)\) 的上界）；Legendre 1808。
- Gelfond 与 Schnirelmann 的方法；Nair 1982，《On Chebyshev-type inequalities for primes》，Amer. Math. Monthly 89（积分 \(\int_0^1x^n(1-x)^n\,dx\)）。
- Hilbert 1894（Hilbert 矩阵的行列式）；Cauchy 1841（Cauchy 行列式）；Montgomery 1994，《Ten Lectures on the Interface between Analytic Number Theory and Harmonic Analysis》（整数 Chebyshev 问题：这种方法达不到常数 1）。
- paper-adriazola-route §3.3（Proposition 3.4 与 Figure 3）；paper-rubinstein-zeta §I.2（(I.5)、(I.6)）。
- 表中数值由 Python 精确计算（\(1/\det H_n\) 的乘积公式在 \(n\le8\) 时与有理数消元的结果逐个核对）。
