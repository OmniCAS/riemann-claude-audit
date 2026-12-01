单侧界的证明是一次可除性与大小的比较。最早的这类比较是 Chebyshev 的：一个二项式系数被许多素数整除，又不太大，于是界住了一个素数和。本页说明这个原则，说明为什么一个整数只能给出常数，以及证明怎样把一个整数换成许多向量的 Gram 行列式：用向量的大小从上方界定它，用向量的整性从下方界定它。

## 一个整数的两种信息

非零整数 \(v\) 若被整数 \(Q\ge1\) 整除，则 \(\log Q\le\log|v|\)。这一句话同时用到 \(v\) 的两种信息：它在每个素数处的可除性，以及它在实数中的大小。

**定理（Chebyshev）。** (a) \((n,2n]\) 中全部素数之积整除 \(\binom{2n}n\)，而 \(\binom{2n}n<4^n\)，所以 \(\theta(2n)-\theta(n)<n\log4\)。(b) 对 Hilbert 矩阵 \(H_n=\bigl(\tfrac1{i+j+1}\bigr)_{0\le i,j<n}\)，\(d_{2n-1}^{\,n}\det H_n\) 是正整数，而 \(\det H_n\le4^{-(n-1)^2}\)；所以 \(\psi(x)\ge(x-5)\log2\)（[[chebyshev-erdos-divisibility]]）{{status:classical}}。

(a) 的方向正是单侧判据所需要的：被迫的可除性加上大小的上界，给出素数和的上界。(b) 是下界的形状：坐标为整数、内积为整的一族向量，其 Gram 行列式是非零整数，所以至少为 \(1\)。

## 数值

\(n=10\) 时，\(\binom{20}{10}=184756=2^2\cdot11\cdot13\cdot17\cdot19\)，\((10,20]\) 中的四个素数都整除它，\(\theta(20)-\theta(10)=\log46189=10.74<10\log4=13.86\)。对 Hilbert 行列式，取 \(N=2n-1\)：

| \(n\) | \(N\) | \(\psi(N)/N\) | \(\log(1/\det H_n)/(nN)\) |
|---|---|---|---|
| \(10\) | \(19\) | \(1.014\) | \(0.638\) |
| \(100\) | \(199\) | \(1.036\) | \(0.6875\) |
| \(500\) | \(999\) | \(0.998\) | \(0.6920\) |

最后一列趋于 \(\log2=0.6931\)，而 \(\psi(N)/N\) 趋于 \(1\)：行列式给出了正确的量级和错误的常数。见[计算一栏](#/computations?at=chebyshev-hilbert)。

## 卡在哪里

损失来自取整。Legendre 公式给出 \(\log\binom{2n}n=\sum_{r\le2n}\Lambda(r)\,u(n/r)\)，其中 \(u(t)=\lfloor2t\rfloor-2\lfloor t\rfloor\) 只取 \(0\) 或 \(1\)：在 \((n,2n]\) 上全是 \(1\)，在 \(n\) 以下跳动。取整在每个素数幂处各发生一次，造成的不确定性与要估计的 \(\psi\) 同阶，所以这样的组合给出的常数都不是 \(1\) {{status:classical}}。

单侧界的证明从两方面避开这个损失。第一，它的可除性用*斜坡*计量：在一个位 \(\tau\) 处，\(y\) 阶导数的可除性以 \(\log p\) 为权对素数求和，是素数和
\[
s_{\mathrm{fin}}(y,\tau)=\sum_{\nu\le a}\Lambda(\nu)\bigl(1-\chi_d(\nu)\bigr)\Bigl(\frac y\nu-\kappa(-\nu\tau)\Bigr)_+ ,
\]
其中没有取整（[[total-remainder]]）。对每个素数 \(\ell\) 要求的指数只取整一次，取整的总损失至多是 \(x_1\) 以下的不分裂的素数（即惰性的素数与 \(d\)）与层 \(N\) 的 \(\sum\log\ell\)，不超过 \(b\)，而整个论证的误差以 \(fa\log^3b\)（\(a=xb\)）为单位（[[chebyshev-erdos-divisibility]]，“取整的损失”）{{status:classical}}。第二，它不用一个整数，而用许多向量。

## 一族向量的可除性对大小

设 \(F\) 是数域，复共轭与它的每个嵌入交换，\(v_1,\dots,v_n\in F^N\) 线性无关。称这一族的**协体积至多为 \(c\)**，若每个共轭的 Gram 行列式至多为 \(e^c\)；称它的**指标至多为 \(\delta\)**，若在每个素数 \(\ell\) 之上，一个行列式的 \(\ell\) 进赋值至多为 \(\delta_\ell\) 的整矩阵把这一族变成整的，且 \(\sum_\ell\delta_\ell\log\ell\le\delta\)。

**定理（Gram 行列式的两边）。** (a) 若每个 \(v_i\) 在每个共轭处的长度平方至多为 \(e^\beta\)，则协体积至多为 \(n\beta\)（Hadamard）。(b) 若协体积至多为 \(c\)、指标至多为 \(\delta\)，则 \(c+2\delta\ge0\)（乘积公式）（[[gram-determinant-squeeze]]）{{status:proof}}。

合起来：若 \(v_i/Q\) 的指标至多为 \(\delta\)，则 \(\log Q\le\beta/2+\delta/n\)。这是一族向量的 Chebyshev 原则：短向量的公因子不可能大。取 \(n=1\)、\(F=\mathbb Q\)，它就是开头那句话。

单个向量不够。双纽线正弦的导数 \(A_n=\operatorname{sl}^{(n)}(0)\) 是整数，被每个素数 \(p\equiv3\pmod4\) 的 \(\lfloor np/(p^2-1)\rfloor\) 次幂整除（[[gram-determinant-squeeze]] 的定理 7，只陈述）{{status:statement}}；承认这一点，把开头那句话用于它，只能得到 \(\sum_{p\le a,\,p\equiv3\,(4)}\log p/p\le\log a+O(1)\)，而真值是 \(\tfrac12\log a+O(1)\)：\(\log|A_a|\) 约为 \(a\log a\)，其中只有一半来自这些素数，其余的余因子对不等式毫无贡献。证明因此用一个 \(D\) 维空间的整个一族向量，并把 (b) 中的 \(0\) 换成主量 \(D\,h\)：这就是定理 C，见[三条定理：相消与二分之一](#/ideas-cancellation)。

## 出处

- P. L. Chebyshev 1852；P. Erdős 1932；A.-M. Legendre 1808；D. Hilbert 1894（Hilbert 矩阵的行列式）；详细出处与证明见 [[chebyshev-erdos-divisibility]]。
- 斜坡、只取整一次与取整的总损失：Lean `New.Data.localPrimeSum`、`New.Data.gainExponent`、`New.Data.sum_log_smallNonsplitPrimes_union_le`（提交 `72fead10`），见 [[chebyshev-erdos-divisibility]] 一页的“取整的损失”。
- Gram 行列式的两边：Lean `New.TwistedLattice.covolumeLe_of_normSqAt_le`、`New.TwistedLattice.covolume_add_index_nonneg`、`New.log_product_formula`（提交 `72fead10`）；Liu，*The Rhythm of Primes*（[paper-liu-rhythm](#/paper/paper-liu-rhythm)），§7（定理 7.14，第 28 页）。
- 双纽线的例子与“一个数为什么不够”：Rubinstein，*An outline of the shortened proof*（[paper-rubinstein-outline](#/paper/paper-rubinstein-outline)），“Chebyshev's principle”与“Why a single number fails”两节；证明见 [[gram-determinant-squeeze]]。
- 数值：[计算一栏](#/computations?at=chebyshev-hilbert)。
