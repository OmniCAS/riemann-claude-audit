## 定义

设 \(\chi\) 是模 \(N\) 的 [[dirichlet-character|Dirichlet 特征]]。对 \(\operatorname{Re}s>1\)，\(\chi\) 的 **Dirichlet L 函数**（Dirichlet L-function）是
\[
L(s,\chi)=\sum_{n=1}^\infty\chi(n)\,n^{-s}=\prod_p\bigl(1-\chi(p)p^{-s}\bigr)^{-1}.
\]
因为 \(|\chi(n)|\le1\)，级数与乘积在 \(\operatorname{Re}s>1\) 上都绝对收敛；Euler 乘积来自 \(\chi\) 的完全积性，证明与 \(\zeta\) 的情形相同（[[dirichlet-series]]、[[euler-product]]）。乘积的每个因子在 \(\operatorname{Re}s>1\) 上不为零，所以 \(L(s,\chi)\) 在那里没有零点。取模 \(1\) 的特征得到 \(L(s,\mathbf 1_1)=\zeta(s)\)。

对非主的 \(\chi\)，由[[character-orthogonality|正交关系]]，\(\chi\) 在任意 \(N\) 个连续整数上的和为零，所以部分和 \(\sum_{n\le x}\chi(n)\) 有界。由分部求和，级数 \(\sum\chi(n)n^{-s}\) 在 \(\operatorname{Re}s>0\) 上收敛（不绝对收敛），并在那里定义一个全纯函数。例如 \(L(1,\chi)=\sum_n\chi(n)/n\) 是一个条件收敛的级数。

### 解析延拓

把 \(n\) 按模 \(N\) 的剩余类分组，对 \(\operatorname{Re}s>1\) 有
\[
L(s,\chi)=N^{-s}\sum_{a=1}^{N}\chi(a)\,\zeta\Bigl(s,\frac aN\Bigr),
\]
其中 \(\zeta(s,x)=\sum_{n\ge0}(n+x)^{-s}\) 是 [[hurwitz-zeta|Hurwitz zeta 函数]]。每个 \(\zeta(s,x)\) 延拓为 \(\mathbb C\) 上只在 \(s=1\) 有单极点、留数为 \(1\) 的亚纯函数，所以 \(L(s,\chi)\) 延拓为 \(\mathbb C\) 上的亚纯函数，至多在 \(s=1\) 有单极点，留数是
\[
\operatorname*{Res}_{s=1}L(s,\chi)=\frac1N\sum_{a=1}^N\chi(a)=\begin{cases}\varphi(N)/N,&\chi=\mathbf 1_N,\\0,&\chi\neq\mathbf 1_N.\end{cases}
\]
所以非主特征的 \(L\) 函数是整函数；主特征的 \(L\) 函数是 \(L(s,\mathbf 1_N)=\zeta(s)\prod_{p\mid N}(1-p^{-s})\)，在 \(s=1\) 有单极点。

### 本原特征、函数方程与零点

若 \(\chi\) 由导子为 \(N^*\) 的[[primitive-character-conductor|本原特征]] \(\chi^*\) 诱导，比较 Euler 乘积得到
\[
L(s,\chi)=L(s,\chi^*)\prod_{p\mid N}\bigl(1-\chi^*(p)\,p^{-s}\bigr).
\]
多出的因子只在虚轴 \(\operatorname{Re}s=0\) 上为零（[[l-function-imprimitive-factors]]）。所以 \(L(s,\chi)\) 的解析性质，除了虚轴上的零点之外，都由 \(L(s,\chi^*)\) 决定。

对本原特征，补上[[character-parity|奇偶性]]决定的 \(\Gamma\) 因子 \(\gamma_\chi(s)=\Gamma_{\mathbb R}(s+\mathfrak a)\) 与导子的幂，得到[[completed-dirichlet-l-function|完全 L 函数]] \(\xi(s,\chi)=N^{(s+\mathfrak a)/2}\gamma_\chi(s)L(s,\chi)\)。它满足[[functional-equation-dirichlet|函数方程]]
\[
\xi(s,\chi)=\varepsilon(\chi)\,\xi(1-s,\bar\chi),\qquad \varepsilon(\chi)=\frac{\tau(\chi)}{i^{\mathfrak a}\sqrt N},\quad|\varepsilon(\chi)|=1,
\]
其中 \(\tau(\chi)\) 是 [[gauss-sum|Gauss 和]]。

由此可以描述零点。设 \(\chi\) 是非主的本原特征。在 \(\operatorname{Re}s>1\) 上没有零点，在 \(\operatorname{Re}s=1\) 上也没有零点（[[l-nonvanishing-re-one]]）；由函数方程，\(\operatorname{Re}s\le0\) 上的零点只有 \(\Gamma\) 因子的极点处的**平凡零点** \(s=-\mathfrak a,-\mathfrak a-2,-\mathfrak a-4,\dots\)。其余的零点称为**非平凡零点**，它们都在临界带 \(0<\operatorname{Re}s<1\) 中。非平凡零点有两种对称：函数方程把 \(L(s,\chi)\) 的零点 \(\rho\) 对应到 \(L(s,\bar\chi)\) 的零点 \(1-\rho\)，而 \(L(\bar s,\bar\chi)=\overline{L(s,\chi)}\) 把它对应到 \(L(s,\bar\chi)\) 的零点 \(\bar\rho\)；两者合起来，\(1-\bar\rho\) 仍是 \(L(s,\chi)\) 的零点，重数相同。所以同一个 \(L\) 函数的非平凡零点关于临界线 \(\operatorname{Re}s=\tfrac12\) 对称。对非本原的 \(\chi\)，临界带中的零点与重数和 \(\chi^*\) 的相同，这些对称都继承下来；多出的只是虚轴上的零点。

## 直观理解

\(L\) 函数是为了研究算术级数中的素数而引入的。对 \(\operatorname{Re}s>1\)，取 Euler 乘积的对数导数得 \(-\tfrac{L'}{L}(s,\chi)=\sum_n\Lambda(n)\chi(n)n^{-s}\)（[[log-derivative-l]]），再由正交关系，对 \(\gcd(a,N)=1\)，
\[
\sum_{n\equiv a\ (\mathrm{mod}\ N)}\frac{\Lambda(n)}{n^s}=\frac1{\varphi(N)}\sum_\chi\bar\chi(a)\Bigl(-\frac{L'}{L}(s,\chi)\Bigr).
\]
主特征在 \(s=1\) 的极点给出主项，对每个剩余类都是同一个 \(1/\varphi(N)\)；非主特征的 \(-L'/L\) 在 \(s=1\) 处有限，前提是 \(L(1,\chi)\neq0\)。这就是 [[dirichlet-theorem-primes-ap|Dirichlet 定理]]的证明思路。更细的分布由零点决定：每个非平凡零点 \(\rho\) 在素数计数中贡献一个大小约为 \(x^{\operatorname{Re}\rho}\) 的振荡项，零点离临界线越远，误差越大（[[twisted-chebyshev]]）。

## 例子

模 \(4\) 的特征 \(\chi_{-4}\)：\(\chi_{-4}(n)=0,1,0,-1\) 对应 \(n\equiv0,1,2,3\pmod4\)。它是奇的、本原的，导子为 \(4\)。
\[
L(1,\chi_{-4})=1-\tfrac13+\tfrac15-\tfrac17+\cdots=\arctan1=\frac\pi4 ,
\]
这是 Leibniz 级数；级数在 \(s=1\) 条件收敛，它的和就是延拓在 \(1\) 处的值。Euler 乘积是 \(\prod_{p\equiv1\ (4)}(1-p^{-s})^{-1}\prod_{p\equiv3\ (4)}(1+p^{-s})^{-1}\)，乘积 \(\zeta(s)L(s,\chi_{-4})\) 是 \(\mathbb Q(i)\) 的 Dedekind zeta 函数，它的第 \(n\) 个系数是 \(n\) 表成两个平方和的表示数的四分之一。Gauss 和 \(\tau(\chi_{-4})=i-(-i)=2i\)，\(|\tau|=2=\sqrt4\)，根数 \(\varepsilon=2i/(i\cdot2)=1\)。在 \(s=0\)，\(L(0,\chi_{-4})=-\tfrac14(1\cdot1+3\cdot(-1))=\tfrac12\)；作为奇特征，平凡零点在 \(s=-1,-3,-5,\dots\)。

一个非本原的例子。设 \(\chi\) 是由 \(\chi_{-4}\) 诱导的模 \(12\) 的特征，即 \(3\nmid n\) 时 \(\chi(n)=\chi_{-4}(n)\)，\(3\mid n\) 时 \(\chi(n)=0\)。\(p=2\) 的因子为 \(1\)（因为 \(\chi_{-4}(2)=0\)），所以
\[
L(s,\chi)=L(s,\chi_{-4})\bigl(1-\chi_{-4}(3)3^{-s}\bigr)=L(s,\chi_{-4})\bigl(1+3^{-s}\bigr).
\]
在 \(s=1\)，\(L(1,\chi)=\tfrac\pi4\cdot\tfrac43=\tfrac\pi3\approx1.047198\)。多出的因子在 \(3^{-s}=-1\)，即 \(s=(2k+1)\pi i/\log3\)（\(k\in\mathbb Z\)）处为零，全在 \(\operatorname{Re}s=0\) 上：\(L(s,\chi)\) 比 \(L(s,\chi_{-4})\) 多出无穷多个零点，但临界带内一个也不多。

模 \(3\) 的主特征。\(L(s,\mathbf 1_3)=\zeta(s)(1-3^{-s})\)。因子 \(1-3^{-s}\) 在 \(s=2\pi ik/\log3\) 处为零，包括 \(s=0\)：虽然 \(\zeta(0)=-\tfrac12\)，却有 \(L(0,\mathbf 1_3)=0\)。这同样是虚轴上的零点。

![临界线上几个 L 函数的绝对值](figures/l-functions-line.svg)

*图：\(|L(\tfrac12+it,\chi)|\) 在 \(0\le t\le30\) 上，\(\chi\) 取模 \(4\)、模 \(5\)（实）与模 \(3\) 的本原特征；曲线降到 \(0\) 的地方是临界线上的零点。见[计算一栏](#/computations?at=zero-free-boxes)。*

## 在本问题中的作用

[[grh-dirichlet|广义黎曼猜想]]断言：对每个 Dirichlet 特征 \(\chi\)，\(L(s,\chi)\) 的非平凡零点都在临界线 \(\operatorname{Re}s=\tfrac12\) 上。由上面的对称，这等价于：对每个特征，\(L(s,\chi)\) 在 \(\operatorname{Re}s>\tfrac12\) 上没有零点（主特征除去 \(s=1\)）。由正交关系，它给出算术级数中素数计数的平方根误差；模 \(1\) 的情形就是黎曼猜想。

第三编讨论的证明路线把最终结论陈述为一切模数、一切特征（不要求本原）的这几条陈述：\(\operatorname{Re}s>\tfrac12\) 上的非零性，以及临界带中的零点都在临界线上（[[final-statement-nonvanishing]]、[[final-statement-critical-line-all]]、[[final-statement-critical-line-primitive]]）。它声称证明的深部陈述只针对本原特征（[[zf-statement]]）；从它到最终陈述的推导只用到本章的三个经典事实：非本原特征的 Euler 因子在 \(\operatorname{Re}s>0\) 上不为零，\(\Gamma\) 因子在 \(\operatorname{Re}s>0\) 上不为零，以及本原特征的函数方程（[[zf-implies-zf-star]]、[[endgame-reduction]]）。

深部陈述的证明从[[smoothed-chebyshev-functions|平滑 Chebyshev 函数]]出发。对非主特征 \(\chi\)，
\[
G_\chi(x)=\sum_{n\le x}\Lambda(n)\operatorname{Re}\chi(n)\Bigl(\frac xn-1\Bigr)+x\operatorname{Re}\frac{L'}{L}(1,\chi),
\]
它的 Mellin 变换是 \(\tfrac12\bigl(F_\chi(s)+F_{\bar\chi}(s)\bigr)\)，其中 \(F_\chi(s)=-\tfrac{L'}{L}(s,\chi)\tfrac1{s(s-1)}+\tfrac{L'}{L}(1,\chi)\tfrac1{s-1}\)。线性项抵消了 \(s=1\) 处的极点（这里用到 \(L(1,\chi)\neq0\)），所以在 \(\operatorname{Re}s>0\) 中，变换的极点恰在 \(L(s,\chi)\) 与 \(L(s,\bar\chi)\) 的零点。\(\zeta\) 与一组本原特征的 \(G_\chi\) 以正权重相加（[[weighted-g-lambda]]），[[windowed-landau-criterion|带窗口的 Landau 判据]]由这个组合的上界一次排除所有成员在半平面中的零点。

## 常见误区

对 \(N>1\)，\(L(s,\mathbf 1_N)\) 不是 \(\zeta(s)\)：它少了 \(p\mid N\) 的 Euler 因子，因而在虚轴上多出零点，例如 \(L(0,\mathbf 1_N)=0\)。

级数与延拓要分开。非主特征的级数在 \(\operatorname{Re}s>0\) 上收敛，在 \(\operatorname{Re}s\le0\) 上发散；那里的 \(L(s,\chi)\) 指延拓，平凡零点就在那里。主特征的级数只在 \(\operatorname{Re}s>1\) 上收敛。

本原与非本原的区别不在临界带。标准形式的函数方程对本原特征陈述，非本原特征多出的 Euler 因子在 \(s\mapsto1-s\) 下不对称；但它们只影响虚轴上的零点，临界带中的零点、重数与关于临界线的对称都与本原特征相同。

这里的广义黎曼猜想只涉及 Dirichlet L 函数，不包括 Dedekind zeta 函数、Hecke L 函数或一般的自守 L 函数（[[extended-riemann-hypothesis]]）。

## 出处

- Davenport 2000：Dirichlet L 函数、Dirichlet 定理、本原特征、完全 L 函数与函数方程。
- Montgomery–Vaughan 2007：\(L(s,\chi)\) 的解析延拓与零点。
- Washington 1997：\(L(1-n,\chi)=-B_{n,\chi}/n\)。
- paper-adriazola-route §2.1，\(G_\chi\) 的定义 (2.2) 与其 Mellin 变换 (2.3)–(2.5)。
