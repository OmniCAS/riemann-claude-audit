## 内容

整数环 \(\mathbb Z\) 与有限域上的多项式环 \(\mathbb F_q[t]\) 有一部平行的词典。素数对应首一不可约多项式，即仿射直线的闭点；\(|n|\) 对应 \(q^{\deg f}\)；有理数域 \(\mathbb Q\) 对应 \(\mathbb F_q(t)\)，它的有限扩张对应 \(\mathbb F_q\) 上的曲线（[[curves-over-finite-fields]]），数域的整数环对应仿射曲线的坐标环；实位对应无穷远点。zeta 函数
\[
\zeta_{\mathbb F_q[t]}(s)=\sum_{f\ \text{首一}}q^{-s\deg f}=\frac1{1-q^{1-s}}
\]
没有零点，所以多项式的“素数定理”带有平方根误差，并且是无条件的：设 \(\pi_q(n)\) 是 \(n\) 次首一不可约多项式的个数，令 \(T=q^{-s}\)，Euler 乘积是 \(\frac1{1-qT}=\prod_P(1-T^{\deg P})^{-1}\)，\(P\) 取遍首一不可约多项式；两边取对数导数再乘以 \(T\)，比较 \(T^n\) 的系数得 \(\sum_{e\mid n}e\,\pi_q(e)=q^n\)，由 Möbius 反演
\[
\pi_q(n)=\frac1n\sum_{e\mid n}\mu(e)\,q^{n/e}=\frac{q^n}n+O\Bigl(\frac{q^{n/2}}n\Bigr).
\]
对一般的曲线 \(X\)，zeta 函数的分子是 \(2g\) 次多项式，黎曼猜想的类比是其倒根的模都等于 \(\sqrt q\)，即 [[hasse-weil-bound]]。显式公式对应 Lefschetz 迹公式 \(\#X(\mathbb F_{q^r})=q^r+1-\sum_j\alpha_j^r\)（[[grothendieck-lefschetz-trace]]），零点和变成有限和。对有限域上的曲线，这个类比的结论是 Weil 的定理（[[weil-conjectures]]），它的一个初等证明是上一节的 [[bombieri-stepanov]]。

### 整数上缺少什么

那个证明用到三样在整数上没有类似物的东西。第一是 Frobenius \(x\mapsto x^q\)：它是曲线的自同态，不动点恰好是有理点，第三步正是用它使辅助函数在每个有理点上与一个次数小得多的函数相等。第二是“求导”：重数是沿曲线的方向求导，而 \(\operatorname{Spec}\mathbb Z\) 上没有对素数求导的运算，一个整数在 \(p\) 处的“消失阶”就是 \(v_p\)，没有办法廉价地提高它。第三，Weil 的原始证明用到曲面 \(X\times X\) 上的相交理论，而 \(\operatorname{Spec}\mathbb Z\times\operatorname{Spec}\mathbb Z\) 没有好的意义；各种“一元域”的设想都试图补上这一点。

### 幂不是重数

最直接的替代办法是把辅助多项式升幂。下面的检验说明这样做不够。对整数 \(n\ge2\)，\(m\ge1\)，令
\[
I_{n,m}=\int_{[0,1]^n}\prod_{1\le i<j\le n}(x_i-x_j)^{2m}\,dx_1\cdots dx_n .
\]
\(m=1\) 时由 Andréief 恒等式 \(I_{n,1}=n!\det H_n\)，\(H_n\) 是 Hilbert 矩阵（[[chebyshev-erdos-divisibility]]）。

命题 1。令 \(N=2m(n-1)+1\)，则 \(n\,\psi(N)\ge\log(1/I_{n,m})\)。

证明。被积函数是整系数多项式，对每个变量的次数至多 \(2m(n-1)\)。单项式 \(\prod_ix_i^{k_i}\)（每个 \(k_i\le2m(n-1)\)）的积分是 \(\prod_i(k_i+1)^{-1}\)，每个 \(k_i+1\) 整除 \(d=\operatorname{lcm}(1,\dots,N)\)，所以 \(d^nI_{n,m}\) 是整数；被积函数非负且不恒为零，故它是正整数，至少为 1。取对数，并用 \(\log d=\psi(N)\)（[[chebyshev-functions]]）。

\(m\) 越大，被积函数在对角线附近消失得越高阶，但它的次数按同样的比例增长。由 Selberg 积分的闭式算出，命题 1 给出的 \(\psi(N)/N\) 的下界对 \(m=1,2,4,8\) 都趋于 \(\log2\)，并且在同一个 \(N\) 上，\(m\) 越大下界越低。Stepanov 的论证用 Frobenius 逃出了这个比例。这个检验说明了整数上的重数替代品必须做到什么：以低于提高次数的代价提高消失阶。

## 例子

\(q=2\)，\(n=10\)：\(\pi_2(10)=\tfrac1{10}(2^{10}-2^5-2^2+2)=99\)，而 \(2^{10}/10=102.4\)；差 \(3.4\) 主要来自 \(e=2\) 的项 \(2^5/10=3.2\)，这就是平方根大小的误差。

命题 1 在 \(n=2\) 时可以手算：\(I_{2,m}=\int_0^1\!\int_0^1(x-y)^{2m}\,dx\,dy=\frac1{(m+1)(2m+1)}\)。\(m=1\) 时 \(N=3\)，\(I=\tfrac16\)，\(d=6\)，\(d^2I=6\)；\(m=2\) 时 \(N=5\)，\(I=\tfrac1{15}\)，\(d=60\)，\(d^2I=240\)。在 \(N\approx1000\) 处，命题 1 给出的 \(\psi(N)/N\) 的下界对 \(m=1,2,4,8\) 分别是 \(0.6868\)、\(0.6816\)、\(0.6722\)、\(0.6556\)；在 \(N\approx10^4\) 处是 \(0.6923\)、\(0.6915\)、\(0.6901\)、\(0.6876\)，都低于 \(\log2=0.6931\)，而真值 \(\psi(N)/N\) 接近 1。

## 在本问题中的作用

这一类比是黎曼猜想研究中最持久的指引之一（[[approaches-overview]]）。在这条路线里，它决定了论证的形状：函数域上的证明按重数数零点，而整数上没有现成的重数，路线声称用 \(m\) 次 theta 提升的复合代替它。路线声称的不只是代价可加（升幂的次数同样可加），而是每一次提升的收支：一次提升在每个惰性素数处带来一份可除性，它的主项与这次提升在阿基米德一侧增加的大小的主项相同而相互抵消，每次提升的净代价至多是 \(x\) 的一个很小的幂。若是这样，\(m\) 次提升的可除性是一次的 \(m\) 倍，而记账的误差除以样本的总权重之后主要有 \(x/m\) 与 \(m\) 两种形状（略去 \(x\) 的很小的幂），两者在 \(m\approx\sqrt x\) 处平衡，这正是上面的检验所要求的：以低于提高次数的代价提高消失阶（[[seven-inequalities]]、[[main-term-cancellation]]、[[iterated-lifts-multiplicity-idea]]、[链的记账](#/book/part-chain)）。链长 \(m\approx\sqrt x\) 对应 Stepanov 的 \(M\approx\sqrt q\)。

## 出处

- Weil 1948；Rosen 2002，《Number Theory in Function Fields》（多项式的素数定理与函数域的 zeta 函数）。
- Andréief 1886；Selberg 1944（Selberg 积分）；Bombieri 1974。
- paper-adriazola-route §4.2（Proposition 4.3 与 Figure 5）。
- alpoge-remark 第 1 页（重数在整数上难以找到，“像是对整数求导”）。
- 例子中的下界由 Selberg 积分的闭式计算。
