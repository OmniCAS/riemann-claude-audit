## 定理

**定理。** 设\(\chi\)是模\(N\ge1\)的 Dirichlet 特征，\(\operatorname{Re}s>\tfrac12\)。则除非\(\chi\)为主特征且\(s=1\)，都有\(L(s,\chi)\ne0\)。

当\(N=1\)时，这说的是\(\zeta\)在\(\operatorname{Re}s>\tfrac12\)中没有零点，再由函数方程，每个非平凡零点都在临界线上；同样的反射给出所有 Dirichlet L 函数的临界线陈述（[[endgame-reduction]]）。这就是在 Lean 中证明的定理，本页分六步说明它是怎样证明的。每一步都注明了精确陈述并证明它的那一页。

## 论证

**1. 一个素数和的上界就足够了。** 固定\(18480\)的倍数\(q_0\)和素数\(d\equiv q_0/2-1\pmod{q_0}\)；令\(K=\mathbb Q(\sqrt{-d})\)，\(\chi_d=(\cdot/d)\)。*素数余项*为
\[
R_{q_0}(x)=\sum_{\substack{n\le x\\ n\equiv1\,(q_0)}}\Lambda(n)\bigl(1-\chi_d(n)\bigr)\Bigl(\frac1n-\frac1x\Bigr)-\frac{\log x}{\varphi(q_0)}-c ,
\]
其中\(c\)是使\(R_{q_0}(x)\to0\)的那个常数。这个和取遍\(K\)中惰性素数的奇次幂以及\(d\)的各次幂。若对该类中的每个素数\(d\)，对所有大的\(x\)都有\(R_{q_0}(x)\le x^{\beta-1}\)，则没有一个\(L(s,\psi)\)（\(\psi\)模\(q_0\)）在\(\operatorname{Re}s>\beta\)中为零（[[one-sided-criterion]]）；取\(q_0=18480N\)，就覆盖了模\(N\)的每个特征。证明用的是 Landau 引理：\(R_{q_0}\)的变换在这些零点处有极点，而只要实点处的留数符号正确，单侧的界就能排除这些极点。\(L(s,\psi)\)的零点符号正确；扭\(L(s,\psi\chi_d)\)的零点以错误的符号进入，它们通过在取定点\(s\)之后、借助零点密度计数来选取\(d\)而避开（[[choice-of-d]]）。不需要关于实零点的任何假设。

**2. 需要证明什么。** 对每个\(\varepsilon>0\)，对所有大的\(x\)有\(R_{q_0}(x)\le x^{-1/2+\varepsilon}\)。此后的一切都围绕这个不等式，针对一个固定的\(d\)和一个大整数\(x\)。

**3. 大小对整除性。** Chebyshev 用一个整数界定了\(n\)与\(2n\)之间的素数：\(\binom{2n}{n}\)被其中每个素数整除，且至多为\(4^n\)，所以\(\sum_{n<p\le2n}\log p\le n\log4\)。一般地，绝对值至多为\(e^{S}\)、被\(\prod p^{e_p}\)整除的非零整数给出\(\sum e_p\log p\le S\)。单个整数给出的精度不会超过一个常数因子。这里把整数换成许多具有代数坐标的向量的 Gram 行列式：Hadamard 不等式用向量的大小从上方界定它，而一旦向量是整的，乘积公式就从下方界定它（[[twist-for-each-prime]]）。

**4. 整除性从哪里来。** 坐标是以\(K\)为复乘的椭圆曲线的 theta 函数的导数。在\(K\)中惰性的素数\(p\)处，这样的曲线有超奇异约化，高阶导数被\(p\)的幂整除。模型情形是双纽线正弦，
\[
\operatorname{sl}(z)=z-\frac{12}{5!}z^5+\frac{3024}{9!}z^9-\frac{4390848}{13!}z^{13}+\cdots ,
\]
其中\(12\)被\(3\)整除，\(3024\)被\(3\)和\(7\)整除，\(4390848\)被\(3\)、\(7\)和\(11\)整除：\(z^n/n!\)的系数被每个满足\(p\le n\)的素数\(p\equiv3\pmod4\)整除。在构造中，域的复位\(\tau\)处\(y\)阶导数的整除性，以\(\log p\)为权并对\(p\)求和，就是*素数和*
\[
s_{\mathrm{fin}}(y,\tau)=\sum_{\nu\le a}\Lambda(\nu)\bigl(1-\chi_d(\nu)\bigr)\Bigl(\frac y\nu-\kappa(-\nu\tau)\Bigr)_+ ,
\]
它就是第 1 步中的和，只是截断编码在权\(\kappa\)中（[[derivative-count]]）。取整对每个素数只发生一次，而不像在阶乘中那样对每个素数幂各发生一次；正因如此，计数在首项上是精确的。

**5. 一个行列式，从两侧界定。** 这些向量是不定酉群\(U(Y_0)\)上的自守形式（即*目标形式*）在\(m\)个 theta 提升构成的链下的像；它们的整性在链末端的定酉群上读出（[[target-lattice]]）。记\(h\)为*主量*，即整除性未能偿还的总大小；记\(\mathrm{rem}\)为某些位处素数和之和减去其期望值。证明三个定理。

- **A（短形式）。** 存在整形式，其提升的范数平方至多为\(\exp(h-m\,\mathrm{rem}+\text{误差})\)，且由它们构成的族指标很小。
- **B（足够多的形式）。** 这些形式的平移张成目标空间中除去比例\(4/b^2\)之外的全部。
- **C（整形式是长的）。** 对任何张成这么大部分的族，协体积加上两倍指标至少为\(D\,(h-\text{误差})\)，其中\(D\)是目标空间的维数。

把由 A 和 B 得到的上界与下界 C 相比较，主量相消，得到
\[
m\cdot\mathrm{rem}\le f\,a\,\log^5b
\]
（[[main-inequality]]）。主量至少为\(x^4fa\)，而且从不被计算出来。

**6. 指数\(\tfrac12\)。** 权\(\kappa\)的安排使得\(\mathrm{rem}=a\,\#\Phi_b\,\bigl(R_{q_0}(x)-R_{q_0}(x_1)\bigr)+a\,\#\Phi_a\,R_1(x_1)\)，其中第二个截断\(x_1\)大到素数定理使\(x_1\)处的项可以忽略。把主不等式除以\(m\)，得到\(R_{q_0}(x)\le\varphi(q_0)\log^6b/m+\cdots\)。数据满足\(m\ge\sqrt x\)与\(\log b\le2x^{\eta}\)，所以
\[
R_{q_0}(x)\le\bigl(64\varphi(q_0)+3\bigr)\,x^{-1/2+6\eta}
\]
（[[one-sided-bound]]）；取\(7\eta\le\varepsilon\)，这就给出第 2 步要证的不等式。对\(m\)个提升中的每一个，余项都获益一次；这就是链的作用。

## 各量的大小

所有的量都依赖于大整数\(x\)和数据的小参数\(\eta>0\)。

| 量 | 作用 | 大小 |
|---|---|---|
| \(m\) | theta 提升的个数 | 介于\(\sqrt x\)与\(2\sqrt x\)之间 |
| \(r\), \(k\) | Hermite 空间的秩 | \(x^5\le r\le3x^5\), \(r/2\le k\le r\) |
| \(x_1\) | 第二个截断 | \(\lfloor\exp(x^{\eta/6})\rfloor\)，故\(x^{10^6}\le x_1\) |
| \(b\) | \(b\)-位处的权 | \(x^{\eta}\le\log b\le x^{\eta}+1\)，且\(x_1^{10^6}\le b\) |
| \(a=xb\) | 求导的阶 | |
| \(f\) | 域\(E=K(\zeta)\)的无穷位个数 | 至少为\(x^{11}\) |
| \(M\), \(N\) | 水平 | \(b^{20}\le M\le b^{22}\)；\(m\log b\le\log N\le30\,m\log b\) |
| \(h\) | 主量 | 至少为\(x^4fa\) |
| 误差 | 定理 A、B、C 中的 | 总共至多为\(fa\log^5b\) |

## 各步在哪里证明

各步之间谁用到谁，逐条陈述画在[陈述依赖图](#/statement-graph)中。

| 步 | 章节 | 本书中的书面论述 |
|---|---|---|
| 1 | [归约](#/book/part-reduction) | 判据与\(d\)的选取的完整证明，包括零点密度计数 |
| 2，5（推导部分），6 | [格与主不等式](#/book/part-lattices) | 完整证明，以定理 A、B、C 和数据的存在为前提 |
| 3 | [大小对可除性](#/book/g-size)（第 12 章），[扭转格](#/book/l-twisted)（第 21 章） | 完整证明：Gram 行列式的两边界定（[[gram-determinant-squeeze]]）与每个素数一个扭的推广（[[twist-for-each-prime]]） |
| 4 | [theta 函数的导数](#/book/part-derivatives) | 见相应章节 |
| 定理 A | [上界](#/book/part-upper) | 见相应章节 |
| 定理 B | [张成定理](#/book/part-spanning) | 见相应章节 |
| 定理 C | [行列式与单个提升](#/book/part-determinant)，[同余](#/book/part-congruences) | 见相应章节 |

## 其中哪些是经典的

Lean 源码把一个它归为已知结果的库（[背景库](#/book/part-library)；其中每个结果都以它所需的形式在那里证明，往往比已发表的形式弱）与论证的各步分开；对后者，它列出相关工作，但不给出处。就各步而言：单侧判据可追溯到 Landau，通常的形式假设没有实零点；二次扭的零点密度估计已有更强的形式；以大小对整除性来界定行列式的方法，从斜率方法和插值行列式中已为人知（[[bost-slope-inequality]]）；超奇异素数处导数的整除性对单条曲线已有先例。提升之链以及定理 A、B、C 在文献中没有出处：源码为它们列出了相关工作，没有论文与它配套。

## 出处

- Lean：`Main.lean`与`Statements.lean`（本定理以及五个最终陈述）；`New.LFunction_ne_zero_of_primeRemainder_le`，`New.star_inequality`，`New.eventually_primeRemainder_natCast_le`，`New.grh`。各量的大小取自 commit `72fead10` 处这份形式化的阅读指南 `GUIDE.md` §3。
- Liu，*The Rhythm of Primes*，§2；Rubinstein，*An outline of the shortened proof*，§0。六个步骤依循代码；这两份文本用来核对论证的顺序。
- 双纽线正弦的系数是为本页由\(\operatorname{sl}''=-2\operatorname{sl}^3\)算出的，整除性已对直到\(z^{29}\)的系数验证。
