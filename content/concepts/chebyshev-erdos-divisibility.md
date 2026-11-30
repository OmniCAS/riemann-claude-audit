## 陈述

记 \(\psi(x)=\sum_{n\le x}\Lambda(n)\)，\(\theta(x)=\sum_{p\le x}\log p\)（[[chebyshev-functions]]），\(d_N=\operatorname{lcm}(1,\dots,N)\)，于是 \(\log d_N=\psi(N)\)。**Hilbert 矩阵** \(H_n=\bigl(\tfrac1{i+j+1}\bigr)_{0\le i,j<n}\) 是 \(1,x,\dots,x^{n-1}\) 关于内积 \(\langle f,g\rangle=\int_0^1f(x)g(x)\,dx\) 的 Gram 矩阵。

**定理 1**（Chebyshev 估计的整除证明）。

(a) 对每个整数 \(n\ge1\)，\((n,2n]\) 中全部素数之积整除 \(\binom{2n}n\)，并且 \(\binom{2n}n<4^n\)。因此 \(\theta(2n)-\theta(n)<n\log4\)。此外，对每个实数 \(x\ge1\)，\(\theta(x)<x\log4\)。

(b) 对每个整数 \(n\ge1\)，\(d_{2n-1}^{\,n}\det H_n\) 是正整数，并且 \(\det H_n\le4^{-(n-1)^2}\)。因此
\[
\psi(2n-1)\ge\frac{(n-1)^2}n\log4 ,
\]
并且对每个实数 \(x\ge1\)，\(\psi(x)\ge(x-5)\log2\)。

两部分都是拿可除性去比大小。(a) 中一个整数被许多素数整除而又不大，这从上方界定了一个素数和。(b) 中一个整数行列式因为是非零整数而至少为 \(1\)，它的大小又可以从另一边算出，这就从下方界定了分母 \(d_{2n-1}\)，也就界定了一个素数和。所得的常数按单位长度是 \(\log4\approx1.386\) 与 \(\log2\approx0.693\)，而素数定理给出的是 \(1\)（[[prime-number-theorem]]）。

## 证明

(a) 素数 \(p\in(n,2n]\) 整除 \((2n)!\) 而不整除 \((n!)^2\)，所以整除 \(\binom{2n}n\)。\(\binom{2n}n\) 是 \(\sum_k\binom{2n}k=4^n\) 中的一个正项，所以 \(\binom{2n}n<4^n\)，取对数即得 \(\theta(2n)-\theta(n)<n\log4\)。

关于 \(\theta\) 的界，对整数 \(N\ge1\) 归纳证明 \(\theta(N)<N\log4\)；对实数 \(x\ge1\) 就有 \(\theta(x)=\theta(\lfloor x\rfloor)<\lfloor x\rfloor\log4\le x\log4\)。\(N=1,2\) 时显然。偶数 \(N\ge4\) 时 \(\theta(N)=\theta(N-1)\)。奇数 \(N=2m+1\ge3\) 时，每个素数 \(p\in(m+1,2m+1]\) 整除 \(\binom{2m+1}m=\frac{(2m+1)!}{m!\,(m+1)!}\)；而 \(\binom{2m+1}m=\binom{2m+1}{m+1}\) 是 \(\sum_k\binom{2m+1}k=2^{2m+1}\) 中的两项，所以 \(\binom{2m+1}m\le4^m\)。于是
\[
\theta(2m+1)\le\theta(m+1)+\log\binom{2m+1}m<(m+1)\log4+m\log4=(2m+1)\log4 .
\]

(b) *整性。* 令 \(d=d_{2n-1}\)。\(dH_n\) 的元素 \(d/(i+j+1)\) 都是整数，因为 \(1\le i+j+1\le2n-1\)。所以 \(\det(dH_n)=d^n\det H_n\) 是整数。它是正数，因为 \(H_n\) 是线性无关函数的 Gram 矩阵。因此 \(d^n\det H_n\ge1\)。

*大小。* 记 \(e_k\) 为 \(x^k\) 与次数小于 \(k\) 的多项式正交的分量。Gram–Schmidt 正交化经一个对角元为 \(1\) 的三角矩阵把 \(1,x,\dots,x^{n-1}\) 换成 \(e_0,\dots,e_{n-1}\)，不改变 Gram 行列式；所以
\[
\det H_n=\prod_{k=0}^{n-1}\|e_k\|^2 ,\qquad \|e_k\|^2=\min\Bigl\{\int_0^1P^2:\ P\ \text{为 }k\text{ 次首一多项式}\Bigr\}.
\]
Chebyshev 多项式 \(T_k\) 满足 \(T_k(\cos t)=\cos kt\)，所以在 \([-1,1]\) 上 \(|T_k|\le1\)；递推 \(T_{k+1}=2yT_k-T_{k-1}\)，\(T_0=1\)，\(T_1=y\) 表明 \(k\ge1\) 时 \(T_k\) 的首项系数是 \(2^{k-1}\)。因此 \(P_k(x)=2^{1-2k}T_k(2x-1)\) 是 \(k\) 次首一多项式，在 \([0,1]\) 上 \(|P_k|\le2^{1-2k}\)，从而 \(k\ge1\) 时 \(\|e_k\|^2\le4^{1-2k}\)，而 \(\|e_0\|^2=1\)。于是
\[
\det H_n\le\prod_{k=1}^{n-1}4^{1-2k}=4^{(n-1)-n(n-1)}=4^{-(n-1)^2}.
\]

*比较。* 对 \(d^n\det H_n\ge1\) 取对数，得 \(n\,\psi(2n-1)\ge-\log\det H_n\ge(n-1)^2\log4\)。对实数 \(x\ge1\)，令 \(2n-1\) 为不超过 \(x\) 的最大奇数；则 \(2n-1\ge x-2\)，又因为 \((n-1)^2/n\ge n-2\)，
\[
\psi(x)\ge\psi(2n-1)\ge(n-2)\log4=(2n-1-3)\log2\ge(x-5)\log2 .\qquad\blacksquare
\]

*行列式的精确值。* Cauchy 行列式公式 \(\det\bigl(\frac1{a_i+b_j}\bigr)=\prod_{i<j}(a_j-a_i)(b_j-b_i)\big/\prod_{i,j}(a_i+b_j)\) 给出 Hilbert 的计算
\[
\frac1{\det H_n}=\prod_{k=0}^{n-1}(2k+1)\binom{2k}k^2 ,
\]
再由 Stirling 公式得 \(\log(1/\det H_n)=2n^2\log2-n\log2\pi+\tfrac14\log n+O(1)\)。所以 (b) 可以加强为 \(\psi(2n-1)\ge2n\log2-\log2\pi+O\bigl(\tfrac{\log n}n\bigr)\)。这两个公式本页都不证明；(b) 的界只用到 Chebyshev 多项式。

## 取整的损失

**命题 2**。对每个整数 \(n\ge1\)，
\[
\log n!=\sum_{r\le n}\Lambda(r)\Bigl\lfloor\frac nr\Bigr\rfloor,\qquad \log\binom{2n}n=\sum_{r\le2n}\Lambda(r)\,u\Bigl(\frac nr\Bigr),\quad u(t)=\lfloor2t\rfloor-2\lfloor t\rfloor\in\{0,1\}.
\]
第一个恒等式中取整造成的损失 \(L(n)=\sum_{r\le n}\Lambda(r)\{n/r\}\) 满足 \(0\le L(n)\le\psi(n)\)；由素数定理，\(L(n)=(1-\gamma+o(1))\,n\)。

*证明。* Legendre 公式 \(v_p(n!)=\sum_{i\ge1}\lfloor n/p^i\rfloor\) 就是第一个恒等式，因为 \(\Lambda(p^i)=\log p\)；第二个由相减得到，而 \(t\) 的小数部分不小于 \(\tfrac12\) 时 \(u(t)=1\)，否则 \(u(t)=0\)。由 \(0\le\{n/r\}<1\) 得 \(L(n)\) 的两个界。最后 \(L(n)=n\sum_{r\le n}\Lambda(r)/r-\log n!\)；素数定理的形式 \(\sum_{r\le n}\Lambda(r)/r=\log n-\gamma+o(1)\) 与 Stirling 公式 \(\log n!=n\log n-n+O(\log n)\) 给出 \(L(n)=(1-\gamma)n+o(n)\)。\(\blacksquare\)

在定理 1 (a) 中，每个素数幂 \(r\le2n\) 带权 \(u(n/r)\)，它只取 \(0\) 或 \(1\)：在 \((n,2n]\) 上全是 \(1\)，在 \(n\) 以下则在 \(0\) 与 \(1\) 之间跳动。所以 \(\binom{2n}n\) 的大小 \(n\log4-O(\log n)\) 从上方界定 \(\psi(2n)-\psi(n)\)、从下方界定 \(\psi(2n)\)；只凭这个大小，看来得不到更精细的界。

命题 2 指出了损失的来源。对固定的有限组合 \(\sum_kc_k\log\bigl((a_kn)!\bigr)\)（\(a_k\) 为正整数，\(c_k\) 为整数），如果只用 Stirling 公式估计它的大小，那么其中的取整项 \(L(a_kn)\) 只知道落在 \([0,\psi(a_kn)]\) 中。这个不确定性与要估计的 \(\psi\) 同阶，所以每个这样的组合给出的常数都不是 \(1\)。这是启发式的说法，不是命题 2 的推论：全体 \(\log n!\) 合起来精确地确定 \(\Lambda\)，因为 \(\log n!-\log(n-1)!=\log n=\sum_{r\mid n}\Lambda(r)\)，由 Möbius 反演即得 \(\Lambda\)。这类组合也能把常数推到任意接近 \(1\)：对每个 \(\varepsilon>0\)，有组合给出 \((1-\varepsilon)x\le\psi(x)\le(1+\varepsilon)x\)（\(x\) 充分大），但已知的证明要用素数定理。

单侧界的证明从两方面避开这个损失。它的可除性用*斜坡* \((y/\nu-\kappa)_+\) 计量，斜坡是阶 \(y\) 的分段线性函数，其中没有取整（[[total-remainder]]）。对每个素数 \(\ell\) 要求的指数只取整一次，得到整数 \(g_\ell\)；取整的总损失至多是 \(\sum\log\ell\)，其中 \(\ell\) 取遍 \(x_1\) 以下的非分裂素数与层 \(N\)，这至多是 \(b\)，而整个论证的误差以 \(fa\log^3b\) 为单位，\(a=xb\)；所以取整的代价不到这个单位的 \(1/x\)（[[gain-normalisation]]）。另一个障碍是：没有哪个整数能在很小的误差内恰好由所需的素数构成。这是 [[gram-determinant-squeeze]] 的内容。

## 例子

(a) 中取 \(n=10\)：\(\binom{20}{10}=184756=2^2\cdot11\cdot13\cdot17\cdot19\)。\((10,20]\) 中的四个素数都整除它，\(\theta(20)-\theta(10)=\log46189=10.74<10\log4=13.86\)。在命题 2 中，\((10,20]\) 里的素数幂 \(11,13,16,17,19\) 的权都是 \(1\)；\(10\) 以下只有 \(r=4\) 满足 \(\{10/r\}\ge\tfrac12\)。两个 \(2\) 的幂给出因子 \(2^2\)。

(b) 中取 \(n=3\)：
\[
H_3=\begin{pmatrix}1&\tfrac12&\tfrac13\\[2pt]\tfrac12&\tfrac13&\tfrac14\\[2pt]\tfrac13&\tfrac14&\tfrac15\end{pmatrix},\qquad \det H_3=\frac1{2160}=\frac1{1\cdot(3\cdot2^2)\cdot(5\cdot6^2)} .
\]
这里 \(d_5=60\)，矩阵 \(60H_3\) 的元素是 \(60,30,20;\ 30,20,15;\ 20,15,12\)，它的行列式是 \(60^3/2160=100\)，确为正整数。大小的界给出 \(\det H_3\le4^{-4}=\tfrac1{256}\)。\(n=5\) 时，\(1/\det H_5=266716800000\)，\(d_9=2520\)，\(d_9^5\det H_5=381024\)。

两边随 \(n\) 增长的情形，\(N=2n-1\)：

| \(n\) | \(N\) | \(\psi(N)/N\) | \(\log(1/\det H_n)/(nN)\) |
|---|---|---|---|
| \(10\) | \(19\) | \(1.014\) | \(0.638\) |
| \(100\) | \(199\) | \(1.036\) | \(0.6875\) |
| \(500\) | \(999\) | \(0.998\) | \(0.6920\) |

最后一列趋于 \(\log2=0.6931\)，而 \(\psi(N)/N\) 趋于 \(1\)：行列式给出了正确的量级和错误的常数。

![Hilbert 行列式的对数随规模的增长](figures/hilbert-det.svg)

*图：\(n\le400\) 时的 \(-\log\det H_n/n^2\)，趋于 \(\log4\)。见[计算一栏](#/computations?at=chebyshev-hilbert)。*

## 在本问题中的作用

(a) 的方向正是单侧判据所需要的：由强制的可除性与大小的上界，得到素数和的上界（[[one-sided-criterion]]）。单侧界的证明就是这样比较的，只是把 \(\binom{2n}n\) 换成了 theta 提升在 \(x_1\) 以下的非分裂素数处的可除性（[[main-inequality]]）。(b) 是它的下界的形状：坐标为整数、内积为整的一族向量，其 Gram 行列式是非零整数，所以至少为 \(1\)；用 [[gram-determinant-squeeze]] 的语言，这是那里的定理 1 (b)，取 \(F=\mathbb Q\)、\(\mathbb Q^n\) 的坐标向量与整矩阵 \(G=d_{2n-1}H_n\)。

## 出处

- P. L. Chebyshev，*Mémoire sur les nombres premiers*，J. Math. Pures Appl. 17（1852）；P. Erdős，*Beweis eines Satzes von Tschebyschef*，Acta Sci. Math. (Szeged) 5（1932）（界 \(\binom{2m+1}m\le4^m\) 与对 \(\theta\) 的归纳）；A.-M. Legendre，*Essai sur la théorie des nombres*，第二版（1808）（\(p\) 在 \(n!\) 中的指数）。
- H. G. Diamond 与 P. Erdős，*On sharp elementary prime number estimates*，L'Enseignement Math. 26（1980）（Chebyshev 型组合可以给出常数 \(1\pm\varepsilon\)，但证明用到素数定理）。
- D. Hilbert，*Ein Beitrag zur Theorie des Legendre'schen Polynoms*，Acta Math. 18（1894）（Hilbert 矩阵的行列式）；A.-L. Cauchy，*Mémoire sur les fonctions alternées et sur les sommes alternées*，Exercices d'analyse et de physique mathématique 2（1841）（Cauchy 行列式）；M. Nair，*On Chebyshev-type inequalities for primes*，Amer. Math. Monthly 89（1982），以及 I. E. Pritsker，*The Gelfond–Schnirelman method in prime number theory*，Canad. J. Math. 57（2005）（由 \(\int_0^1x^n(1-x)^n\,dx\) 得到同样的下界及其改进）；H. L. Montgomery，*Ten Lectures on the Interface between Analytic Number Theory and Harmonic Analysis*，CBMS Regional Conference Series in Math. 84（1994）（整数 Chebyshev 问题）。
- M. O. Rubinstein，*An outline of the shortened proof of the Riemann Hypothesis*，Hexagon 2611.01258v2，“Chebyshev's principle”一节（二项式系数、取整，以及代替取整的斜坡）。
- Lean，对应例子之前的最后一段：`New.Data.localPrimeSum`（斜坡），`New.Data.gainExponent`（\(g_\ell=\lfloor\mathrm{gain}_\ell-\mathrm{err}_\ell\rfloor\)），`New.Data.sum_log_smallNonsplitPrimes_union_le`（取整的损失至多为 \(b\)）与 `New.Data.log_invGainFactor_le`，在提交 `72fead10` 处对照。
- 例子中的数都是精确的；表与图取自[计算一栏](#/computations?at=chebyshev-hilbert)。
