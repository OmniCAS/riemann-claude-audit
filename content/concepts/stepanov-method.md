## 陈述

设 \(p\) 是奇素数，\(f\in\mathbb F_p[X]\) 的次数为 \(d\ge1\)，并且 \(f\) 不是 \(a\,h(X)^2\)（\(a\in\mathbb F_p\)，\(h\in\mathbb F_p[X]\)）的形式。令 \(c=\tfrac{p-1}2\)，\(g=f^c\)；由 Euler 判别法，当 \(f(x)\ne0\) 时，\(f(x)\) 是平方当且仅当 \(g(x)=1\)。记
\[
S_f=\{x\in\mathbb F_p:\ f(x)\ \text{是非零平方}\},\qquad N=\#\{(x,y)\in\mathbb F_p^2:\ y^2=f(x)\}.
\]

**定理 1**（Stepanov）。若 \(p\ge16d^2\)，则
\[
\#S_f<\frac p2+\frac32(d+1)\sqrt p\qquad\text{并且}\qquad|N-p|<3(d+1)\sqrt p+d .
\]

误差的指数是曲线 \(y^2=f(x)\) 的黎曼猜想中的 \(\tfrac12\)，这个指数不能再降：对椭圆曲线，\(|N-p|\) 可以接近 \(2\sqrt p\)（[[hasse-weil-bound]]）。常数不如 \(f\) 无平方因子时 Weil 的界 \(|N-p|\le(d-1)\sqrt p\)（[[weil-bound-character-sums]]），但证明只用到 \(\mathbb F_p\) 上的多项式。它把 \(S_f\) 的点当作同一个辅助多项式的零点来数，这个多项式在每个点处消失到 \(M\) 阶，然后拿带重数的零点个数与次数比较。

## 证明

记 \(\partial\) 为对 \(X\) 的形式导数。取正整数 \(M,K,J\)，满足

(i) \(2(K-1)+d<p\)；(ii) \(M\le c\)；(iii) \(J(2K-M)>M(K-1)+\tfrac12(d-1)M(M-1)\)。

辅助多项式是
\[
F(X)=\sum_{j=0}^{J-1}\bigl(r_j(X)+s_j(X)\,g(X)\bigr)X^{jp},\qquad r_j,s_j\in\mathbb F_p[X],\quad\deg r_j,\ \deg s_j<K .
\]

**引理 2**（辅助多项式不为零）。在 (i) 之下，若 \(F=0\)，则所有 \(r_j\) 与 \(s_j\) 都为零。

*证明。* 记 \(R=\sum_jr_jX^{jp}\)，\(S=\sum_js_jX^{jp}\)。由 \(R=-gS\) 与 \(g^2=f^{p-1}\) 得 \(fR^2=f^pS^2\)，又因 \(f\) 的系数在 \(\mathbb F_p\) 中，\(f^p=f(X^p)\)。令 \(r(X,Y)=\sum_jr_j(X)Y^j\)，\(s(X,Y)=\sum_js_j(X)Y^j\)，以及
\[
A(X,Y)=f(X)\,r(X,Y)^2-f(Y)\,s(X,Y)^2 .
\]
则 \(A(X,X^p)=0\)。\(A\) 关于 \(X\) 的次数至多为 \(d+2(K-1)<p\)，而 \(i<p\) 时单项式 \(X^iY^j\) 变成两两不同的单项式 \(X^{i+jp}\)；所以 \(A=0\)，即在 \(\mathbb F_p[X,Y]\) 中 \(f(X)\,r^2=f(Y)\,s^2\)。由于 \(f\) 不是常数乘平方，有某个不可约的 \(\pi(X)\) 以奇数次幂整除 \(f\)。在唯一分解整环 \(\mathbb F_p[X,Y]\) 中，\(\pi(X)\) 仍然不可约，并且不整除 \(f(Y)\)。若 \(r\ne0\)，则 \(\pi\) 的指数在左边是奇数、在右边是偶数，矛盾；所以 \(r=0\)，从而 \(s=0\)。\(\blacksquare\)

**引理 3**（导数）。对 \(k\le c\)，\(\partial^kg=f^{c-k}P_k\)，其中 \(P_0=1\)，\(P_{k+1}=(c-k)f'P_k+fP_k'\)，\(\deg P_k\le k(d-1)\)。对 \(k<M\)，
\[
f^k\,\partial^kF=\sum_jX^{jp}\bigl(A_{jk}+g\,B_{jk}\bigr),\qquad A_{jk}=f^k\partial^kr_j,\quad B_{jk}=\sum_{i=0}^k\binom ki f^{k-i}\bigl(\partial^{k-i}s_j\bigr)P_i ,
\]
其中 \(A_{jk}\)、\(B_{jk}\) 的次数至多为 \(K-1+k(d-1)\)，它们的系数是 \(r_j,s_j\) 的系数的线性函数。

*证明。* \(\partial^kg\) 的公式由 \(\partial\bigl(f^{c-k}P_k\bigr)=f^{c-k-1}\bigl((c-k)f'P_k+fP_k'\bigr)\) 归纳得到，它给出 \(f^k\partial^kg=g\,P_k\)。由于 \(\partial(X^{jp})=jpX^{jp-1}=0\)，Leibniz 法则不动因子 \(X^{jp}\)，并且 \(f^k\partial^k(s_jg)=\sum_i\binom kif^{k-i}(\partial^{k-i}s_j)\,f^i\partial^ig=g\,B_{jk}\)。次数的界由 \(\deg r_j,\deg s_j\le K-1\)、\(\deg P_i\le i(d-1)\) 与 \(\deg f=d\) 得到。\(\blacksquare\)

*第 1 步：消失到 \(M\) 阶。* 要求多项式
\[
T_k(X)=\sum_jX^j\bigl(A_{jk}+B_{jk}\bigr),\qquad k=0,\dots,M-1,
\]
恒为零。由于 \(\deg T_k\le J+K-2+k(d-1)\)，这至多是
\[
\sum_{k<M}\bigl(J+K-1+k(d-1)\bigr)=M(J+K-1)+\tfrac12(d-1)M(M-1)
\]
个关于 \(r_j,s_j\) 的 \(2JK\) 个系数的齐次线性条件。由 (iii)，条件少于未知数，所以有非零解，再由引理 2，\(F\ne0\)。对 \(x\in S_f\) 有 \(x^{jp}=x^j\) 与 \(g(x)=1\)，所以引理 3 给出 \(f(x)^k\,\partial^kF(x)=T_k(x)=0\)；因为 \(f(x)\ne0\)，对 \(k<M\) 有 \(\partial^kF(x)=0\)。由于 \(M\le c<p\)，\(k<M\) 时 \(k!\) 在 \(\mathbb F_p\) 中可逆，Taylor 公式表明 \((X-x)^M\) 整除 \(F\)。

*第 2 步：零点对次数。* \(F\) 在 \(S_f\) 的每个点处有至少 \(M\) 阶的零点，所以
\[
M\cdot\#S_f\le\deg F\le K-1+cd+(J-1)p .
\]

*第 3 步：参数。* 取 \(M=\lfloor\sqrt p\rfloor\)，\(K=\lfloor\tfrac{p-d+1}2\rfloor\)，\(J\) 为满足 (iii) 的最小整数。由 \(p\ge16d^2\) 得 \(\sqrt p\ge4d\ge4\)，所以 (i)、(ii) 成立，\(M\ge\sqrt p-1\ge\tfrac34\sqrt p\)，并且 \(2K-M\ge p-d-\sqrt p\ge\tfrac{11}{16}p\)。由 \(J\) 的取法，\((J-1)(2K-M)\le M(K-1)+\tfrac12(d-1)M(M-1)\)，所以
\[
\frac{(J-1)p}M\le\frac p2+\frac{p\bigl((M-2)+(d-1)(M-1)\bigr)}{2(2K-M)}<\frac p2+\frac{pd(M-1)}{2(2K-M)}<\frac p2+\frac8{11}d\sqrt p ,
\]
而 \((K-1+cd)/M<p(d+1)/(2M)\le\tfrac23(d+1)\sqrt p\)。相加，并用 \(\tfrac8{11}d<\tfrac56(d+1)\)，
\[
\#S_f<\frac p2+\Bigl(\frac8{11}d+\frac23(d+1)\Bigr)\sqrt p<\frac p2+\frac32(d+1)\sqrt p .
\]

*第 4 步：点数。* 取非平方 \(a\in\mathbb F_p\)。\(af\) 满足同样的假设，\(S_{af}\) 是使 \(f(x)\) 为非平方的 \(x\) 的集合。若 \(f\) 在 \(\mathbb F_p\) 中有 \(r\le d\) 个根，则 \(N=2\#S_f+r\)，\(\#S_f+\#S_{af}+r=p\)，所以 \(N-p=\#S_f-\#S_{af}\)。记 \(E=\tfrac32(d+1)\sqrt p\)，两个集合的元素都少于 \(\tfrac p2+E\) 个，因而都多于 \(\tfrac p2-E-r\) 个，于是 \(|N-p|<2E+d\)。\(\blacksquare\)

## 重数换精度

第 2 步的界除以 \(M\) 之后，除 \(\tfrac p2\) 之外有两项误差。\(\deg F\) 中不随 \(J\) 增长的部分 \(K-1+cd\approx\tfrac{(d+1)p}2\) 只付一次，摊到 \(M\) 阶的零点上，贡献约 \(\tfrac{(d+1)p}{2M}\)，随 \(M\) 减小。消失阶由第 1 步的 \(M(J+K-1)+\tfrac12(d-1)M(M-1)\) 个线性条件支付。其中 \(MJ\) 个与 \(J\) 成正比，使 \(J\) 每加 \(1\) 只多出 \(2K-M\) 个可用的未知数，这就是 (iii) 中的 \(2K-M\)。由第 3 步，\((J-1)p/M\) 比 \(\tfrac p2\) 至多多出
\[
\frac{p\bigl((M-2)+(d-1)(M-1)\bigr)}{2(2K-M)}\approx\frac M2+\frac{(d-1)M}2=\frac{dM}2 ,
\]
其中 \(\tfrac M2\) 来自分母 \(2K-M\)，即那 \(MJ\) 个条件，\(\tfrac{(d-1)M}2\) 来自 \(P_k\) 的次数带来的 \(\tfrac12(d-1)M(M-1)\) 个条件。这一项随 \(M\) 增大，\(d=1\) 时也是如此。两者在 \(M\asymp\sqrt p\) 处平衡，误差在那里是 \(d\sqrt p\) 的量级。取 \(M=1\)，即不用重数时，界是 \(K-1+cd\)，\(d\ge2\) 时至少为 \(\tfrac{(d+1)(p-2)}2\)，比平凡的 \(\#S_f\le p\) 还差。重数之所以付得起，靠的是 Frobenius：在 \(\mathbb F_p\) 上 \(X^{jp}\) 与 \(X^j\) 取同样的值，\(g\) 在 \(S_f\) 上是常数 \(1\)，所以大多项式 \(F\) 在 \(S_f\) 上的导数由小得多的多项式 \(T_k\) 决定，而 \(\partial\) 把 \(X^{jp}\) 消掉。

对一般的曲线，同样的论证以 Riemann–Roch 空间代替多项式、以 Frobenius 代替 \(X\mapsto X^p\)，给出 Bombieri 的界：若 \(X\) 是 \(\mathbb F_q\) 上亏格为 \(g\) 的光滑射影几何不可约曲线，\(q\) 是平方数且 \(q>(g+1)^4\)，则 \(\#X(\mathbb F_q)\le q+(2g+1)\sqrt q+1\)。再加上 \(X\) 的 zeta 函数的有理性，以及由一个 Galois 覆盖得到的下界，就得到 \(X\) 的黎曼猜想（[[weil-conjectures]]，[[riemann-roch-curves]]）。这两步本页都不证明。

## 例子

\(p=13\)，\(f=X^3+X+1\)（\(d=3\)）：\(f(0),\dots,f(12)\) 模 \(13\) 的值是 \(1,3,11,5,4,1,2,0,1,11,10,4,12\)。模 \(13\) 的非零平方是 \(1,3,4,9,10,12\)，所以 \(S_f=\{0,1,4,5,8,10,11,12\}\) 有 \(8\) 个元素，\(f(x)=0\) 只在 \(x=7\)，\(N=2\cdot8+1=17\)。这里 \(p<16d^2\)，定理 1 不适用；\(N-p=4\) 在这条椭圆曲线的 Hasse 界 \(2\sqrt{13}\approx7.2\) 之内。

误差两项的平衡，取 \(p=10007\)，\(d=3\)，\(K\)、\(J\) 按第 3 步选取而让 \(M\) 变化：量 \(\bigl((K-1+cd+(J-1)p)/M-\tfrac p2\bigr)/\sqrt p\) 在 \(M=10,50,100,200,1000\) 处是 \(20.0\)、\(4.0\)、\(3.0\)、\(4.0\)、\(16.8\)，最小值 \(2.5\) 在 \(M=80\)，与 \(\sqrt p\approx100\) 同一量级。在 \(M=1000\) 处，\((J-1)p/M-\tfrac p2\) 是 \(16.6\sqrt p\)，与 \(\tfrac{dM}2\cdot\tfrac p{2K-M}=16.7\sqrt p\) 相近，递减的一项 \((K-1+cd)/M\) 只有 \(0.2\sqrt p\)；\(d=1\) 时，同一个 \(p\) 在 \(M=1000\) 处的增长项是 \(5.5\sqrt p\)。\(M\) 较小时，\(J\) 取整数使增长项被舍去，例如 \(M=80\) 时 \(J-1=40=\tfrac M2\)。定理 1 的常数 \(\tfrac32(d+1)=6\) 来自第 3 步的化简。小情形中真的解出的辅助多项式见[计算一栏](#/computations?at=stepanov-count)。

## 在本问题中的作用

Stepanov 方法是单侧界论证的模型。对应关系如下。

| \(\mathbb F_p\) 上的 Stepanov 方法 | \(\mathbb Q\) 上的单侧界 |
|---|---|
| 辅助多项式 \(F\) | 定酉群之间 \(m\) 次 theta 提升构成的链，\(m\in[\sqrt x,2\sqrt x]\) |
| 在 \(S_f\) 的点处消失到 \(M\) 阶 | theta 函数的导数在 \(x_1\) 以下每个非分裂素数处的可除性 |
| \(F\) 的次数 | 阿基米德位处的大小与有限位处的高度：格的协体积与指标 |
| \(\#S_f\) 的上界 | 素数余项的上界 |

在 \(\mathbb Z\) 上没有对整数的求导，也没有把 \(X^p\) 变成 \(X\) 的 Frobenius，所以重数要另想办法产生：余项在上界中每次提升进入一次，于是主不等式是 \(m\,\mathrm{rem}\le fa\log^5b\)，除以 \(m\in[\sqrt x,2\sqrt x]\) 就得到指数 \(\tfrac12\)（[[main-inequality]]，[[one-sided-bound]]）。类比到重数的选取为止。这里 \(M\approx\sqrt p\) 是上面的平衡逼出来的；那里 \(m\) 在可容许数据中事先固定。它为什么不能比 \(\sqrt x\) 大很多，有两种解释，本书都没有在代码里追到。一种是：\(m\) 次提升的链增加 \(m\) 个 \(t+1\) 维的块（\(t=5r\)，\(r\asymp x^5\)），相邻两次提升的权相差 \(\Delta=2r^8\)，这个差要压过各秩，而所有提升的权都要落在 \(\kappa\) 之上 \(x^{42}\) 以内；但代码中相应的条件是 \((4m+1)r^8\le x^{42}\)，按 \(r\asymp x^5\)，它允许 \(m\) 大到 \(x^2\) 的量级。另一种与上面的平衡同形：链的几项代价（定理 C 中的比较算子与分母，定理 A 中在层 \(N\) 处的损失，\(\log N\asymp m\log b\)）的界是 \(m\) 的二次式，至多约为 \(fm^2b\log^2b\)，而允许的误差是 \(fxb\) 乘以 \(\log b\) 的幂，这要求 \(m^2\) 不超过 \(x\) 乘以 \(\log b\) 的幂。代替消失的可除性在 [[derivative-count]] 中计算，大小与指标则通过一个 Gram 行列式来比较（[[gram-determinant-squeeze]]）。

## 出处

- S. A. Stepanov，*On the number of points of a hyperelliptic curve over a finite prime field*，Izv. Akad. Nauk SSSR Ser. Mat. 33（1969）（\(y^2=f(x)\) 的辅助多项式；定理 1 的显式参数与常数由本页推出）；H. Iwaniec 与 E. Kowalski，*Analytic Number Theory*，AMS Colloquium Publications 53（2004）（超椭圆曲线上的 Stepanov 方法）；W. M. Schmidt，*Equations over Finite Fields: An Elementary Approach*，Lecture Notes in Math. 536（1976）。
- E. Bombieri，*Counting points on curves over finite fields (d'après S. A. Stepanov)*，Séminaire Bourbaki 第 430 讲（1972/73），Lecture Notes in Math. 383（1974）（一般曲线的界）。
- Liu，*The Rhythm of Primes*，§1.3（对应表，本页的表据此改写：第二行按代码写明是 \(x_1\) 以下的非分裂素数）与 §2.7（各量的大小；\(m\) 不能比 \(\sqrt x\) 大很多的第一种解释）；M. O. Rubinstein，*An outline of the shortened proof of the Riemann Hypothesis*，Hexagon 2611.01258v2，“Iteration and the square root”一节（第二种解释，即 \(m\) 的二次代价）。
- Lean，主不等式与指数：`New.star_inequality`，`New.eventually_primeRemainder_natCast_le`；\(m\in[\sqrt x,2\sqrt x]\) 与 \(r\in[x^5,3x^5]\) 是 `New.Data.m_mem` 与 `New.Data.r_mem`，权的条件 \((4m+1)r^8\le x^{42}\) 在 `New.Data.shiftedWeight_mem_Icc` 中；可除性 \(\mathrm{gain}_\ell\) 是 `New.Data.gain`，它在分裂素数与 \(\ell\ge x_1\) 处为零（`New.Data.gain_eq_zero`）；提交 `72fead10`。
- \(p=10007\) 的数是第 2 步的界在第 3 步的参数下的值，由精确的整数运算算出；见[计算一栏](#/computations?at=stepanov-count)。
