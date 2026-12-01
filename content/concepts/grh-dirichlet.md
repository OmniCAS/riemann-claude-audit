## 陈述

[[riemann-hypothesis|黎曼猜想]]是关于一个函数的零点的命题。要区分不同剩余类中的素数，就要把这个函数换成一族函数。给定模数 \(q\ge 1\)，取模 \(q\) 的[[dirichlet-character|Dirichlet 特征]] \(\chi\)。在 \(\operatorname{Re}s>1\) 上，它的[[dirichlet-l-function|Dirichlet \(L\) 函数]]由
\[
L(s,\chi)=\sum_{n\ge 1}\frac{\chi(n)}{n^s}
=\prod_p(1-\chi(p)p^{-s})^{-1}
\]
给出。乘积中，整除模数的素数的因子等于 \(1\)。当 \(q=1\) 时，唯一的特征在所有正整数上都取值 \(1\)，于是上式就是黎曼 \(\zeta\) 函数。

**广义黎曼猜想**（generalised Riemann hypothesis，简称 GRH）断言，对每个 \(q\ge 1\) 和每个模 \(q\) 的本原特征 \(\chi\)，\(L(s,\chi)\) 在开带 \(0<\operatorname{Re}s<1\) 内的每个零点 \(\rho\) 都满足 \(\operatorname{Re}\rho=\tfrac12\)。本原性指特征不能由更小模数的特征诱导，最小的诱导模数称为[[primitive-character-conductor|导子]]。临界带中的零点称为非平凡零点。对于本原特征，带外的平凡零点由完备化所用的伽马因子决定。对于非本原特征，缺去的 Euler 因子还可能在虚轴上产生零点。

这个猜想还有两个等价表述。其一允许任意 Dirichlet 特征，仍要求开临界带中的零点在临界线上。其二要求任意 \(L(s,\chi)\) 在 \(\operatorname{Re}s>\tfrac12\) 上的所有正则点处都不为零。第二种写法在主特征的情形须把 \(s=1\) 的极点排除在外。

## 证明

先比较同一特征在不同模数下的函数。若模 \(q\) 的 \(\chi\) 由模 \(f\) 的本原特征 \(\chi^*\) 诱导，那么
\[
L(s,\chi)=L(s,\chi^*)\prod_{\substack{p\mid q\\ p\nmid f}}(1-\chi^*(p)p^{-s}).
\]
在 \(\operatorname{Re}s>0\) 上，每个因子中被减去的量的模为 \(p^{-\operatorname{Re}s}<1\)。因而这些因子不会改变开临界带内的零点及其重数。这就证明了本原与任意特征两个表述的等价性。

其次，用[[functional-equation-dirichlet|函数方程]]比较临界线两边。伽马因子在带内既无极点也无零点，所以本原特征的完备函数与未完备函数在那里有相同的零点。函数方程把 \((\chi,\rho)\) 处的零点送到 \((\bar\chi,1-\rho)\)，再利用共轭关系可得 \(L(1-\bar\rho,\chi)=0\)。因此右半带的非零性足以排除左半带的零点。反过来，临界线猜想排除了右半带的零点，而 \(\operatorname{Re}s=1\) 上正则点的[[l-nonvanishing-re-one|非零性]]和右方的 Euler 乘积是无条件的。这便给出整个右半平面的表述。

## 例子

取模 \(3\) 的非主特征 \(\chi\)，使得 \(\chi(1)=1\) 与 \(\chi(2)=-1\)。把它提升到模 \(15\)，新函数比原函数多一个因子 \(1+5^{-s}\)。求解 \(5^{-s}=-1\)，得到
\[
s=\frac{(2k+1)\pi i}{\log 5},\qquad k\in\mathbb Z .
\]
离原点最近的两个点约为 \(\pm 1.952i\)，实部都等于 \(0\)。原函数在这两点解析，所以提升后的函数确有零点，而它们在猜想所涉及的开带之外。

另取一个假设的带内零点 \(\rho=\tfrac35+10i\)。反射给出同一函数的零点 \(1-\bar\rho=\tfrac25+10i\)。对于复特征，位置 \(\tfrac35-10i\) 的共轭零点属于共轭特征的函数。单个函数的临界线对称性与实轴对称性由此可以区分。

## 在本问题中的作用

在[[twisted-chebyshev|带特征的素数和]]的显式公式中，实部为 \(\beta\) 的零点贡献一个含 \(x^\beta\) 的振荡项。GRH 把这个指数固定为 \(\tfrac12\)，再由特征的正交关系得到[[pnt-arithmetic-progressions|算术级数中素数定理]]的平方根型误差。这需要控制一族函数；通常的黎曼猜想只涉及其中模为 \(1\) 的那一个。

主线声称的定理是 Dirichlet \(L\) 函数的 GRH 的半平面形式，对每个模数的每个特征成立（[[endgame-reduction]] 中的 (S2)）；它用上面证明中的论证推出对一切特征的临界线形式 (S3)、对本原特征的 (S4) 与黎曼猜想 (S1)。半平面形式本身由[[one-sided-criterion]]归结为一个素数和的上界，即[[one-sided-bound]]；证明这个上界是主线的实质部分。

## 出处

Davenport 2000（《Multiplicative Number Theory》）。Montgomery–Vaughan 2007（《Multiplicative Number Theory I》）。Iwaniec–Kowalski 2004（《Analytic Number Theory》）。Lean，commit `72fead10`：`Statements.lean` 中的 `DirichletLNonvanishingRightOfHalf`、`DirichletLZerosOnLine` 与 `PrimitiveDirichletLZerosOnLine`（上面的半平面形式与两种临界线形式）；`New/Main.lean` 中的 `New.zeros_on_line`（等价性的论证）。
