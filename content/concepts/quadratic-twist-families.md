## 内容

固定长度 \(Z\ge1\) 与系数 \(c_n\)（\(n\le Z\)），让二次特征 \(n\mapsto(\tfrac nq)\) 随素数 \(q\) 变化，考察
\[
S_q=\sum_{n\le Z}c_n\Bigl(\frac nq\Bigr),\qquad q\in P ,
\]
其中 \(P\) 是一个有限的素数集合，每个 \(q\in P\) 都大于 \(Z\)。对固定的无平方因子数 \(s>1\)，当 \(q\) 跑遍素数时符号 \((\tfrac sq)\) 在 \(\pm1\) 之间均匀分布（这是 \(q\mapsto(\tfrac qs)\) 在算术级数中的素数定理，经[[quadratic-reciprocity]]换过来），不同的 \(s\) 之间也互相独立。于是 \((\tfrac nq)\) 像一族独立的随机符号，平方和的平均值只剩“对角”部分：\(nn'\) 是完全平方的那些项。这就是对**二次扭族**（family of quadratic twists）求均方的原理。

命题 1（带例外类的均方）。设 \(\eta\ge0\)，\(E\) 是一个由无平方因子数 \(s>1\) 组成的有限集合。若对每个不在 \(E\) 中的无平方因子数 \(1<s\le Z^2\) 都有 \(\bigl|\sum_{q\in P}(\tfrac sq)\bigr|\le\eta|P|\)，则
\[
\sum_{q\in P}|S_q|^2\le|P|\Bigl(\sum_{nn'=\square}|c_nc_{n'}|+\sum_{s\in E}\ \sum_{nn'/s=\square}|c_nc_{n'}|+\eta\Bigl(\sum_n|c_n|\Bigr)^2\Bigr).
\]

命题 2（素数幂的系数）。设 \(3\le y\le Z\)，\(|\kappa(n)|\le1\)，\(c_n=\Lambda(n)\kappa(n)\min(1,y/n)\)。则存在绝对常数 \(C\)，使
\[
\sum_{nn'=\square}|c_nc_{n'}|\le Cy\log y,\qquad\sum_{n\le Z}|c_n|\le y(\log Z+C),
\]
并且对单个 \(s>1\)，\(\sum_{nn'/s=\square}|c_nc_{n'}|\le Cy\)。

两个命题合起来说：只要 \(\eta(\log Z)^2\le1/y\)，并且例外类 \(E\) 的贡献是 \(O(y\log y)\)，均方就是 \(O(y\log y)\cdot|P|\)。\(E\) 只有有界个元素时，这由命题 2 的最后一条得到；这条路线中的 \(E\) 可以有很多元素，那里用的是一个“中性权”论证（[[mean-square-prime-family]]定理 1 的证明）。由 Chebyshev 不等式，\(|S_q|>\lambda\sqrt{y\log y}\) 的 \(q\) 至多占 \(P\) 的 \(C/\lambda^2\)。这里的平方根抵消来自对 \(q\) 的平均，而不是来自关于某一个 \(L\) 函数零点的任何信息。

例外类的来源有两个。第一，若 \(P\) 中的素数都在模 \(8\) 的同一个类里，\((\tfrac2q)\) 对所有 \(q\) 取同一个值，含 \(2\) 的奇次幂的 \(s\) 不会抵消；对模数 \(m_0\) 的其他素因子同样如此。第二，若某个实特征有例外零点（[[exceptional-zero-landau-page]]），对应的一个 \(s\) 可能不抵消；Landau–Page 定理保证这样的 \(s\) 至多一个。

## 证明

命题 1。展开平方：\(\sum_q|S_q|^2=\sum_{n,n'}c_n\overline{c_{n'}}\sum_q(\tfrac{nn'}q)\)。写 \(nn'=sr^2\)，\(s\) 无平方因子；则 \(s\le Z^2\)，并且 \(q>Z\) 不整除 \(nn'\)，所以 \((\tfrac{nn'}q)=(\tfrac sq)\)。内层和在 \(s=1\) 时等于 \(|P|\)，在 \(s\in E\) 时绝对值至多 \(|P|\)，其余情形至多 \(\eta|P|\)。

命题 2。\(n,n'\) 都是素数幂。令 \(\sigma(p)=\sum_{j\ge1}|c_{p^j}|\)：\(p^j\le y\) 的项合计至多 \(\log y\)，\(p^j>y\) 的项是公比不超过 \(\tfrac12\) 的几何级数，合计至多 \(2\log p\)；\(p>y\) 时总和至多 \(2y\log p/p\le2\log y\)。所以 \(\sigma(p)\le3\log y\)，并且 \(p>y\) 时 \(\sigma(p)\le2y\log p/p\)。\(nn'\) 为平方，当且仅当 \(n,n'\) 是同一素数的幂且指数同奇偶，或者两者都是偶次幂。第一类至多 \(\sum_p\sigma(p)^2\)，由 Chebyshev 界 \(\pi(y)\ll y/\log y\) 与 \(\sum_{p>y}(\log p)^2/p^2\ll\log y/y\)，它是 \(O(y\log y)\)；第二类至多 \((\sum_{n=\square}|c_n|)^2=O(y)\)，因为偶次素数幂上的和是 \(O(\sqrt y)\)。第二个界是 Mertens 估计 \(\sum_{n\le Z}\Lambda(n)/n\le\log Z+C\)。对单个 \(s\)，\(nn'/s\) 为平方迫使 \(s\) 是一个素数或两个素数之积，相应的和至多 \(O(\sqrt y\log y)+O(\log^2y)\)。

## 例子

取 \(Z=y=10\)，\(c_n=\Lambda(n)\)，非零的是 \(n=2,3,4,5,7,8,9\)。按上面的分类，对角和是
\[
D=\underbrace{(2\log2)^2+(\log2)^2}_{p=2}+\underbrace{2(\log3)^2}_{p=3}+(\log5)^2+(\log7)^2+\underbrace{2\log2\log3}_{n,n'\in\{4,9\}}\approx12.716 .
\]
若 \(P\) 中的 \(q\) 都满足 \(q\equiv3\pmod8\)，则 \((\tfrac2q)=-1\) 恒成立，\(s=2\) 是例外类：\(nn'/2\) 为平方的对是 \(n\in\{2,8\}\)、\(n'\in\{4,9\}\) 及其对换，它们贡献 \(-2\cdot(2\log2)(\log2+\log3)\approx-4.968\)。预言的平均值是 \(12.716-4.968\approx7.748\)。对 \((10^4,10^6]\) 中全部 \(19{,}342\) 个 \(q\equiv3\pmod8\) 的素数直接计算，\(|S_q|^2\) 的平均值是 \(7.743\)。

长度更大时也是这样。对 \(10^{10}\) 之上最小的 \(1000\) 个 \(q\equiv3\pmod8\) 的素数，取 \(Z=10^5\)、\(c_n=\Lambda(n)\min(1,y/n)\)，\(|S_q(y)|^2\) 的平均值与对角和之比在 \(y\in[10^2,10^4]\) 上介于 \(0.96\) 与 \(1.01\) 之间，对角和本身约为 \(2.2\) 到 \(2.6\) 倍的 \(y\log y\)（\(n>y\) 的尾部 \(y\sum_{n>y}\Lambda(n)^2/n^2\) 贡献了第二个 \(y\log y\)）。见[计算一栏](#/computations?at=aux-pairs)。

## 在本问题中的作用

辅助素数 \(q,d\) 的选取全靠这个原理：在一个巨大的素数集合中，几乎所有候选者都使扭特征 \(\xi(\tfrac\cdot q)\) 的素数和有平方根抵消（[[mean-square-prime-family]]）。命题 1 所需的假设，即 \(\sum_{q\in P}(\tfrac sq)\) 除一个例外类外都很小，由二次互反律化为算术级数中的素数定理与 Landau–Page 定理（[[jacobi-sums-over-primes]]）。经典上对二次特征族的均方另有专门的大筛不等式；这条路线不用它，也不用大筛不等式（[[large-sieve]]的定理 3）。

## 出处

- Heath-Brown 1995（二次特征的大筛不等式）。
- paper-adriazola-route §1 式 (1.4)，§8.4 Proposition 8.4（带例外类的均方）与 Lemma 8.5（系数；证明给出的常数是 72 而非陈述中的 81）。
- paper-rubinstein-zeta §III.1，Theorem III.1.1 的证明 Step 2 与其后的注记 (1)、(3)。
- alpoge-lean-archive：`Development/AutomorphicArithmetic/MeanSquareBounds/meanSqK.lean`（`meanSqK`）；`Development/AutomorphicArithmetic/MeanSquareBounds/SPsqLe.lean`、`RRLe.lean`、`SumCNLe.lean`（系数的估计）。
