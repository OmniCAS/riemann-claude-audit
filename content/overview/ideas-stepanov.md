有限域上曲线的黎曼猜想有一个初等证明：Stepanov 的辅助多项式方法，经 Bombieri 改写后适用于一切曲线。这条证明是它的后裔。本页用超椭圆曲线的情形说明方法的四步，说明重数为什么必须便宜、两项误差为什么在平方根处平衡，最后列出它在整数上的对应物。完整的证明在[[stepanov-method]]一页。

## 辅助多项式与重数

设 \(p\) 是奇素数，\(f\in\mathbb F_p[X]\) 的次数为 \(d\ge1\)，且不是常数乘平方。令 \(S_f\) 为使 \(f(x)\) 是非零平方的 \(x\in\mathbb F_p\) 的集合，\(N\) 为曲线 \(y^2=f(x)\) 的仿射点数。

**定理（Stepanov）。** 若 \(p\ge16d^2\)，则 \(\#S_f<\tfrac p2+\tfrac32(d+1)\sqrt p\)，并且 \(|N-p|<3(d+1)\sqrt p+d\) {{status:classical}}。

证明分四步。令 \(g=f^{(p-1)/2}\)；由 Euler 判别法，\(g\) 在 \(S_f\) 上恒为 \(1\)。

1. *辅助多项式。* 取 \(F=\sum_{j<J}(r_j+s_jg)X^{jp}\)，\(r_j,s_j\) 的次数小于 \(K\)。只要 \(2(K-1)+d<p\)，\(F=0\) 就迫使所有 \(r_j,s_j\) 为零。
2. *消失的条件。* 在 \(S_f\) 的点上，\(X^{jp}\) 与 \(X^j\) 取同样的值，\(g=1\)，而求导消去 \(X^{jp}\)。所以“\(F\) 的前 \(M\) 阶导数在 \(S_f\) 上为零”只是关于 \(r_j,s_j\) 的系数的少数线性条件，未知数多于条件时有非零解。
3. *零点对次数。* 非零多项式按重数计的零点数不超过次数：\(M\cdot\#S_f\le\deg F\)。
4. *平衡。* 选取 \(K,J\) 与 \(M\approx\sqrt p\)。

把同样的界用于 \(af\)（\(a\) 为非平方）就界住了非平方的个数，于是得到 \(N\) 的两侧的界：这里也是只要上界就够。

## 重数必须便宜

第 3 步的界除以 \(M\) 之后，除主项 \(\tfrac p2\) 外有两项误差。\(\deg F\) 中只付一次的部分约为 \(\tfrac{(d+1)p}2\)，摊到 \(M\) 阶的零点上贡献约 \(\tfrac{(d+1)p}{2M}\)，随 \(M\) 减小；消失条件的个数随 \(M\) 增长，贡献约 \(\tfrac{dM}2\)。两者在 \(M\asymp\sqrt p\) 处平衡，误差在那里是 \(d\sqrt p\) 的量级：指数 \(\tfrac12\) 就是这样来的。取 \(M=1\)，即不用重数，得到的界至少是 \(\tfrac{(d+1)(p-2)}2\)：\(d\ge2\) 时它比平凡的 \(\#S_f\le p\) 还差，\(d=1\) 时它是 \(p-2\)，只比平凡界少 \(2\)。

关键在第 2 步：Frobenius 使大多项式 \(F\) 在 \(S_f\) 上的导数由小得多的多项式决定，\(M\) 阶的消失只需付出线性条件的个数，而不必付出 \(M\) 倍的次数。把一个辅助函数升到 \(M\) 次方并不能代替这一点：\((X^p-X)^M\) 在 \(\mathbb F_p\) 的每一点上消失到 \(M\) 阶，次数却是 \(Mp\)，零点与次数同比例增长，什么也没有赢得。

## 一个可以算的例子

取 \(p=10007\)，\(d=3\)，按证明选取 \(K,J\) 而让 \(M\) 变化，量
\[
\Bigl(\frac{\deg F}{M}-\frac p2\Bigr)\Big/\sqrt p
\]
在 \(M=10,50,100,200,1000\) 处是 \(20.0\)、\(4.0\)、\(3.0\)、\(4.0\)、\(16.8\)，最小值 \(2.5\) 在 \(M=80\) 处取到，与 \(\sqrt p\approx100\) 同一量级。\(M=1000\) 时，增长的一项约 \(16.7\sqrt p\)，递减的一项只有 \(0.2\sqrt p\)。数据与小情形中真的解出的辅助多项式见[计算一栏](#/computations?at=stepanov-count)。

## 整数上的对应

整数上没有 Frobenius，也没有沿算术方向的求导，所以重数要另想办法产生。这条证明的对应如下；表中右栏的各量见[[main-inequality]]。

| \(\mathbb F_p\) 上的 Stepanov 方法 | \(\mathbb Q\) 上的单侧界 |
|---|---|
| 辅助多项式 \(F\) | 酉群之间 \(m\) 次 theta 提升构成的链，\(\sqrt x\le m\le2\sqrt x\) |
| 在 \(S_f\) 的点处消失到 \(M\) 阶 | theta 函数的导数在 \(x_1\) 以下每个不分裂的素数（即惰性的素数与 \(d\)）处的可除性 |
| \(F\) 的次数 | 阿基米德位处的大小与有限位处的高度：格的协体积与指标 |
| \(\#S_f\) 的上界 | 素数余项 \(R_{q_0}(x)\) 的上界 |

重数的角色由链长扮演：余项在定理 A 的上界中对每一次提升出现一次，所以主不等式的左边是 \(m\,\mathrm{rem}\)；除以 \(m\) 得到因子 \(1/m\)，而 \(m\ge\sqrt x\) 给出指数 \(\tfrac12\)（[[one-sided-bound]]）。类比到重数的选取为止。Stepanov 的 \(M\approx\sqrt p\) 是平衡逼出来的；这里 \(m\) 在数据中事先固定于 \([\sqrt x,2\sqrt x]\)，它不能大很多，是因为证明中有三个随 \(m^2\) 增长的代价：定理 C 中一次提升的代价要求 \(3m^2\le x\log^2b\)，扭的分母要求 \(m^2\le x\log^2b/C\)，定理 A 中层 \(N\) 处的损失要求 \(m^2\le2x\log b\log x_1\)。把 \(m\) 取成 \(x^{1/2+\theta}\)，界至少变差 \(x^{5\theta}\) 倍（[[one-sided-bound]]，命题 5）{{status:proof}}。这三个不等式只是这一证明所必需的，不说明别的构造不能用更大的 \(m\)。

## 出处

- S. A. Stepanov，*On the number of points of a hyperelliptic curve over a finite prime field*，Izv. Akad. Nauk SSSR Ser. Mat. 33（1969）；E. Bombieri，*Counting points on curves over finite fields (d'après S. A. Stepanov)*，Séminaire Bourbaki 第 430 讲（1972/73）；W. M. Schmidt，*Equations over Finite Fields*（1976）；Iwaniec–Kowalski 2004。定理的显式常数与 \(p=10007\) 的数见 [[stepanov-method]] 一页的出处。
- 对应表：Liu，*The Rhythm of Primes*（[paper-liu-rhythm](#/paper/paper-liu-rhythm)），§1.3；本页的第二行按代码写明是 \(x_1\) 以下的不分裂的素数。
- \(m\) 的大小与三个随 \(m^2\) 增长的代价：Lean `New.Data.heightLe_liftDeterminant_ratio` 证明中的不等式 `h_bound`（一次提升的代价），`New.Selmer.sum_clearingBound_add_padicValNat_le`（扭的分母），`New.Data.sum_allowedLoss_mul_log_le` 中 \(p=N\) 的情形（层 \(N\) 处的损失），提交 `72fead10`，与 [[sizes-of-data]] 一页“为什么 \(m\) 约为 \(\sqrt x\)”一节相同；命题 5 的证明与所依据的声明见 [[one-sided-bound]] 与 [[sizes-of-data]] 两页；Rubinstein，*An outline of the shortened proof*（[paper-rubinstein-outline](#/paper/paper-rubinstein-outline)），“Iteration and the square root”一节。
