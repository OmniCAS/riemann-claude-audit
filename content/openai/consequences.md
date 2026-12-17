## 一个数域的零点能管到哪些函数

[组装完成](#/openai/assembly)后，定理 1.1 把每个数域的 Dedekind ζ 函数在开带 \(0<\Re s<1\) 内的零点限制到中线。[推论 1.2](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L103-L122)随即提到两类函数。有限阶 Hecke \(L\) 函数在开带内全纯，带内零点都在中线上。对 Artin \(L\) 函数，带内**零点和极点**都在中线上。为什么后一条要多说两个字？

## 从高斯整数读出一个 Dirichlet 特征

取 \(K=\mathbb Q(i)\)。定义模 4 的特征 \(\chi_{-4}\)，偶数取 0，奇数模 4 余 1 时取 1，余 3 时取 \(-1\)。令 \(u=p^{-s}\)，把 \(\zeta(s)\) 和 \(L(s,\chi_{-4})\) 在 \(p\) 处的因子相乘，得到

\[
 \frac1{(1-u)(1-\chi_{-4}(p)u)}
 =
 \begin{cases}
 (1-u)^{-1} & p=2,\\
 (1-u)^{-2} & p\equiv1\pmod4,\\
 (1-u^2)^{-1} & p\equiv3\pmod4.
 \end{cases}
\]

三行分别对应分歧、分裂、惰性。例如 \(p=3\) 时，两个因子的关于 \(u\) 的一次项抵消，留下范数 9 的素理想。先在 \(\Re s>1\) 相乘，再作亚纯延拓，得到

\[
 \zeta_{\mathbb Q(i)}(s)=\zeta(s)L(s,\chi_{-4}).
\]

在开带内右侧两个函数都全纯。于是 \(L(s,\chi_{-4})\) 的零点一定是左侧的零点。这里起作用的是**没有极点可以抵消零点**。

[推论的证明](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L11456-L11473)把这件事推广到任意数域 \(k\)。类域论把有限阶 Hecke 特征放进某个有限阿贝尔扩张 \(K/k\) 的特征群。此时 \(\zeta_K\) 分解成本原 Hecke \(L\) 函数的乘积，每个因子在开带内全纯，所以同一推理成立。

## 非阿贝尔扩张怎样防止抵消

一般有限伽罗瓦扩张 \(K/k\) 的群 \(G\) 可能非阿贝尔。Brauer 诱导把一个有限维复表示的 Artin \(L\) 函数写成若干中间域上 Hecke 函数的整数次幂之积，有的指数可以为负。分母为零就可能出现极点。

[命题 3.4](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1720-L1763)给出更细的控制。固定开带内一点 \(\rho\)，记 \(m=\operatorname{ord}_\rho\zeta_K\)，每个不可约特征标对应的阶数记为 \(n_\psi=\operatorname{ord}_\rho L(s,\psi,K/k)\)。零点取正阶，极点取负阶。把这些整数放进虚特征标 \(\Theta=\sum_\psi n_\psi\psi\)。

对任意 \(g\in G\)，限制到循环群 \(\langle g\rangle\)。由 Frobenius 互反律与诱导相容性，限制后的各重数是这个循环扩张相应 Hecke 函数的零点阶数，故非负，总和为 \(m\)。循环群的一维特征取值模长为 1，所以 \(|\Theta(g)|\le m\)。再用特征标正交性，

\[
 \sum_\psi n_\psi^2
 =\frac1{|G|}\sum_{g\in G}|\Theta(g)|^2
 \le m^2.
\]

这就是[零点章](#/openai/zeros)用来传递反例的同一条不等式。现在反过来读，有三种情况。

- **偏离中线。** 定理 1.1 给 \(m=0\)，每个 \(n_\psi\) 都为零。因此这一扩张的所有 Artin 函数在该点全纯且非零。
- **顶域 ζ 的单零点。** \(m=1\) 时至多一个系数为 \(\pm1\)。由 \(\Theta(1)=1\)，该系数只能为 \(+1\)，且对应一维表示。这里也不会有极点。
- **顶域 ζ 的重零点。** 平方和上界本身不能保证每个系数非负。这留下了可能性，尚未给出任何极点实例。

用最小的非阿贝尔群 \(S_3\) 做一次检验。其不可约表示的维数为 \(1,1,2\)，分别是平凡、符号和标准表示。正则表示分解时各出现与维数相同的次数，因此单看乘积只能得到

\[
 m=n_{\rm triv}+n_{\rm sgn}+2n_{\rm std}.
\]

假想三个阶数依次为 \(0,2,-1\)。一次关系允许右端为零，平方和却是 5，超过允许的上界 \(0^2\)。这个假想例子展示了循环子群的额外约束怎样排除原本看似可能的抵消。

## 对照 Lean 时容易漏掉的三个条件

[Hecke 特征的定义](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/ComparatorChallenges/HeckeArtin.lean#L33-L62)要求全局伊代尔群上的连续乘法特征在主伊代尔上平凡，并存在同一个正整数 \(N\)，使所有值的 \(N\) 次幂均为 1。任意无限阶特征不在这个量词内。

[Dirichlet 命题](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/ComparatorChallenges/ExtendedRiemannHypothesis.lean#L67-L85)对每个正模数和每个**本原**特征成立，排除平凡零点后才断言实部为 \(1/2\)。模 1 排除负偶整数，奇特征排除负奇整数，其他本原偶特征排除含 0 的非正偶整数。这条题面直接量化所有复数点。

[Hecke 声明](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/ComparatorChallenges/HeckeArtin.lean#L64-L69)和[Artin 声明](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/ComparatorChallenges/HeckeArtin.lean#L79-L108)都允许删去任意有限集 \(S\) 中的欧拉因子。删去一项相当于乘上其局部分母。Artin 分母取惯性不变空间上的行列式，分解出的因子形如 \(1-\omega(Nv)^{-s}\)，其中 \(\omega\) 是单位根。它只可能在 \(\Re s=0\) 为零。两者都要求[偏离中线处全纯且非零](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/ComparatorChallenges/HeckeArtin.lean#L18-L29)，其中 Hecke 另要求整个开带内全纯。

回看开头的模 4 特征。把它诱导到模 12 时，要让所有 3 的倍数都取零，因而删去 3 的欧拉因子。新函数满足

\[
 L(s,\chi_{12}^{\rm ind})=(1+3^{-s})L(s,\chi_{-4}).
\]

这里 \(\chi_{12}^{\rm ind}\) 专指从 \(\chi_{-4}\) 诱导来的特征。令 \(s=i\pi/\log 3\)，括号恰好为零。这种新增的零点在开带边界上。因此断言若扩展到整个复平面，并且只排除前面列出的平凡零点，本原性就不能省去。

## 一个可推出的素数估计

把上述结论代回[第 3 节显式公式](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1832-L1872)，可得到一个具体的推论。固定光滑权 \(W\)，支集包含于 \([0,\log 2]\)。对 \(a=1,3\)，当 \(X\to\infty\) 时，

\[
 \sum_{p\equiv a\ (4)}
 \frac{\log p}{p}W\!\left(\log\frac pX\right)
 =\frac12\int_{\mathbb R}W(u)\,du+O_W(X^{-1/2}).
\]

在高斯数域里，这两类素数各对应一个[弗罗贝尼乌斯类](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1780-L1805)。取 \(t=\log X\)，每个零点项都带因子 \(X^{\rho-1}\)，模长为 \(X^{-1/2}\)，固定光滑权使零点和绝对收敛。除去素数幂也在误差以内。平方项由切比雪夫估计 \(\sum_{p\le y}\log p=O(y)\) 控制，因为 \(X\le p^2\le 2X\) 时分母至少是 \(X\)，分子的总和为 \(O(\sqrt X)\)。对三次及以上只需 \(p\le(2X)^{1/3}\)，幂次至多有 \(O(\log X)\) 种，故更高次幂合计 \(O_W(X^{-2/3}\log X)\)。

这是固定模 4、固定光滑权的加权估计。改用硬截断或让模数随 \(X\) 增长，都需要重新估计误差。这一步是从论文推出的算例。下一章可[逐条核对 Lean 的正式命题](#/openai/lean)。
