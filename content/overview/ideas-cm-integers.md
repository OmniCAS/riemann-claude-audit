Chebyshev 的比较需要一个被许多素数整除、大小又可以算出来的对象。这条证明用有复乘的椭圆曲线的 theta 函数的导数：在不分裂的素数（即惰性的素数与 \(d\)）处它们被迫高度可除，可除的指数以 \(\log p\) 为权求和，恰好是素数余项里的那个加权素数和。形式群的部分是经典的；把它推广到许多变量、许多位上的计数，是证明的第二部分，本书目前只读了它的陈述。

## 不分裂的素数处的形式群

设椭圆曲线有复乘 \(\mathcal O_K\)，\(K=\mathbb Q(\sqrt{-d})\)（[[complex-multiplication]]）。在 \(K\) 中惰性的好约化素数 \(p\) 处，它的约化是超奇异的，形式群的高为 \(2\)（[[formal-groups-height]]）。对数可以取成
\[
l(X)=X+\frac{X^{p^2}}p+\frac{X^{p^4}}{p^2}+\cdots ,
\]
反函数中 \(X^a\) 的系数的 \(p\) 进赋值不小于 \(-(a-1)/(p^2-1)\)。\(a\) 阶导数是这个系数乘以 \(a!\)，而 \(v_p(a!)=a/(p-1)-O(\log a)\)，所以净得的可除指数是
\[
\frac a{p-1}-\frac a{p^2-1}=\frac{ap}{p^2-1}=a\Bigl(\frac1p+\frac1{p^3}+\frac1{p^5}+\cdots\Bigr)
\]
减去 \(O(\log a)\)。分裂素数处形式群的高为 \(1\)，反函数的分母几乎吃掉 \(a!\) 的全部可除性，没有净增益 {{status:classical}}。在 \(y^2=x^3-x\)（复乘 \(\mathbb Z[i]\)）上，形式群参数的第 \(101\) 阶导数在 \(3,7,11\) 处的指数是 \(37,14,9\)，而 \(101\,p/(p^2-1)\) 是 \(37.9,14.7,9.3\)；分裂素数 \(5,13,17\) 不整除任何一个非零的导数（[计算一栏](#/computations?at=formal-group-valuation)）。

## 可除的指数就是素数和

上式只含 \(p\) 的奇数次幂，而惰性素数的奇数次幂恰是 \(1-\chi_d(p^h)=2\) 的那些幂；偶数次幂处 \(1-\chi_d=0\)，分裂素数处也是 \(0\)。所以以 \(\log p\) 为权，可除的指数就是 \(\sum_\nu\Lambda(\nu)(1-\chi_d(\nu))\,a/\nu\) 的形状：素数余项里的权在这里自然出现。

证明中的 theta 函数定义在 \(E=K(\zeta_{q_1})\) 的全部 \(f\) 个无穷位 \(\tau\) 上。Frobenius 把位 \(\tau\) 处的变量与位 \(-p^e\tau\) 处的变量耦合，那里的求导阶数由权 \(\kappa(-p^e\tau)\) 给定，于是每一项被截成斜坡。在位 \(\tau\) 处求 \(y\) 阶导数，\(p\) 处被保证的指数是**局部素数和**
\[
s_p(y,\tau)=v(\pi_p)\sum_{e\in I_p}\Bigl(\frac y{p^e}-\kappa(-p^e\tau)\Bigr)_+ ,\qquad
s_{\mathrm{fin}}(y,\tau)=2\sum_p\log p\;s_p(y,\tau),
\]
其中 \(I_p\) 是使 \(1-\chi_d(p^e)\ne0\) 的指数 \(e\ge1\)，\(\pi_p\) 是 \(p\) 之上的素元，\(v(p)=1\)，和截到 \(p^e\le a\)（[[derivative-count]]）{{status:statement}}；\(s_{\mathrm{fin}}\) 正是[[total-remainder]]中的素数和。在很多变量、沿子式之积求导的情形下，这个下界（只差 \(fN^3\log\) 量级的误差）是[[derivative-count]]，可除性能达到也有一个陈述（[[bound-attained]]）；两者本书都只读了陈述。

## 一个数为什么不够

单个导数有三个缺陷。其一，可除性只在不分裂的素数处，大小却是 \(a\log a\) 的量级，惰性素数只占约一半（[Chebyshev：可除性对大小](#/ideas-chebyshev)）。其二，每个素数各取整一次，累计与要估计的量同阶。其三，比较必须精确到一次项：主项是 \(a\log a\) 量级，要证的误差小得多，所以大小一侧的常数也必须算准。

证明对第三点的处理是：一个 \(j\) 阶导数被记的大小是 \(s_\infty(j)=\log j!+j\log(M/\Omega)\)，其中 \(\Omega\) 由 \(\log\Omega=\gamma-\operatorname{Re}\tfrac{L'}L(1,\chi_d)+\log(2\pi/\mathrm{rd}_E)\) 给出，是 CM 椭圆曲线周期的类平均（Kronecker 极限公式与 Chowla–Selberg 公式，[[cm-mean-period]]）；同一个常数 \(\tfrac{L'}L(1,\chi_d)\) 出现在素数余项的常数 \(c_1\) 中，所以在大小减去期望的素数和时相消（[[sizes-of-data]]，[[archimedean-size]]）。前两点则由换成格之间的映射来处理。

## 换成格之间的映射

对象换成定酉群上自守形式之间的 theta 提升：复合提升的值是 CM 椭圆曲线的 theta 函数在原点的导数（jet）的组合，每一次提升在每个位上求导，\(m\) 次提升构成一条链，可除性的指数沿链相加（[[iterated-theta-lifts]]，[[composite-lift]]）。对一个 \(D\) 维空间里的整族向量，可除性按秩平均，每个素数只取整一次；比较由 Gram 行列式完成。这些在[theta 函数的导数](#/book/part-derivatives)一部展开（第 28–32 章），给专家的入口见[复乘与形式群](#/expert-cm)。

## 出处

- 经典结果：CM 曲线在惰性素数处的超奇异约化（Deuring 1941；Silverman，*The Arithmetic of Elliptic Curves*）；形式群的高与对数（Lubin–Tate 1965，Honda 1970）；Chowla–Selberg 1967；Kronecker 极限公式。
- 局部素数和与素数和的关系、计数、可达：Liu，*The Rhythm of Primes*（[paper-liu-rhythm](#/paper/paper-liu-rhythm)），§§11–14（定理 11.4，第 47 页；定理 12.12，第 57 页；定理 14.11，第 77 页）；Lean `New.Data.localPrimeSum`、`New.Parameters.norm_jet_minorProd_le_of_hasNormalForm`、`New.Data.exists_rpow_neg_localPrimeSumTotal_le_norm_coeff`（提交 `72fead10`）。
- \(\Omega\) 与常数的相消：Lean `New.Parameters.bigOmega`（提交 `72fead10`），见 [[sizes-of-data]] 与 [[cm-mean-period]] 两页的出处。
- 双纽线的例子：Rubinstein，*An outline of the shortened proof*（[paper-rubinstein-outline](#/paper/paper-rubinstein-outline)），“Complex multiplication forces divisibility by the inert primes”一节。
- 数值：[计算一栏](#/computations?at=formal-group-valuation)。
