## 内容

条件 (W1) 要求可除的指数是素数幂的平滑函数。有复乘的椭圆曲线（[[complex-multiplication]]）上的函数的导数可以有这种性质。最简单的例子是双纽线正弦 \(\mathrm{sl}\)，即 \(t\mapsto\int_0^tdu/\sqrt{1-u^4}\) 的反函数。它满足 \(\mathrm{sl}''=-2\,\mathrm{sl}^3\)，由此逐项算出的 \(A_n=\mathrm{sl}^{(n)}(0)\) 都是整数，只在 \(n\equiv1\pmod4\) 时非零：
\[
A_1=1,\quad A_5=-12,\quad A_9=3024,\quad A_{13}=-4390848,\quad\dots
\]
曲线 \(y^2=1-x^4\) 有 \(\mathbb Z[i]\) 的复乘，\(p\equiv3\pmod4\) 在 \(\mathbb Z[i]\) 中惰性。对双纽线正弦的计算显示：对每个算过的惰性素数，\(p\) 在 \(A_n\) 中的指数接近
\[
\frac{np}{p^2-1}=n\Bigl(\frac1p+\frac1{p^3}+\frac1{p^5}+\cdots\Bigr),
\]
而分裂素数不必整除 \(A_n\)。这是对一个例子的计算，不是一般的定理。

形式群给出一个启发式的解释（[[formal-groups-height]]）。在惰性素数处，复乘曲线的形式群高为 \(2\)，它的对数的行为像 \(X+X^{p^2}/p+X^{p^4}/p^2+\cdots\)。反函数的系数因此损失约 \(a/(p^2-1)\) 的 \(p\) 进赋值，而 \(a\) 阶导数要乘以 \(a!\)，后者的赋值约为 \(a/(p-1)\)。二者之差是
\[
a\Bigl(\frac1{p-1}-\frac1{p^2-1}\Bigr)=\frac{ap}{p^2-1},
\]
其中只出现 \(p\) 的奇次幂，这是惰性素数的标志。分裂素数处形式群高为 \(1\)，对数在 \(p^j\) 次项就有分母 \(p^j\)，反函数损失约 \(a/(p-1)\)，抵掉 \(a!\) 的全部赋值，没有增益。这个解释并不保证别的函数有同样的速率：在 CM 点 \(i\) 处对 Eisenstein 级数 \(E_4\) 的 Taylor 系数作同样的计算，得到的速率只有 \(2n/(p^2-1)\)，远小于这个值。路线需要的是链上特定的 theta 函数在惰性素数处有这样的可除性，这是有限位一部要论证的事（[[inert-prime-credit]]）。

再减去一个大的权重 \(w\)。每一项 \(a/p^i\) 变成
\[
\Bigl(\frac a{p^i}-w\Bigr)_+=w\Bigl(\frac y{p^i}-1\Bigr)_+,\qquad y=\frac aw,
\]
正是 \(G\) 的斜坡，放大了 \(w\) 倍。对 \(\mathbb Q(\sqrt{-d})\) 的惰性素数按权 \(2\log p\) 求和，得到一个精确的恒等式（[[inert-prime-identity]]）：

命题。设 \(d>3\) 是素数，\(d\equiv3\pmod4\)，\(\chi\) 是模 \(d\) 的二次特征，\(\chi(p)=-1\) 时称 \(p\) 惰性。对一切实数 \(a\ge w>0\)，
\[
2\sum_{p\ \text{惰性}}\ \sum_{i\ \text{奇}}\log p\Bigl(\frac a{p^i}-w\Bigr)_++\log d\sum_{i\ge1}\Bigl(\frac a{d^i}-w\Bigr)_+
=a\Bigl(\log\frac aw-1-\gamma+\frac{L'}{L}(1,\chi)\Bigr)+w\,(G-G_\chi)\Bigl(\frac aw\Bigr),
\]
其中 \(G_\chi(y)=\sum_{n\le y}\Lambda(n)\chi(n)(y/n-1)+y\,\frac{L'}{L}(1,\chi)\)。

证明只有一行：对素数幂 \(n=p^i\)，\(1-\chi(n)\) 在 \(p\) 惰性且 \(i\) 为奇数时是 \(2\)，在 \(p=d\) 时是 \(1\)，其余情形是 \(0\)。所以左边是 \(w\sum_{n\le y}\Lambda(n)(1-\chi(n))(y/n-1)\)，再代入 \(G\) 与 \(G_\chi\) 的定义即得。

所以只要几何对象在惰性素数处的可除指数具有这种平滑的形状，按素数加起来度量的就是 \(G-G_\chi\)。这回答了 (W1)，并在差一个特征 \(\chi\) 的意义下回答了 (W3)。

### 从一个二次域到所有特征

单个二次域只控制差 \(G-G_\chi\)，而一个差不能直接用 Landau 判据：\(L(s,\chi)\) 的实零点会给出符号错误的极点。路线要的是 \(G\) 本身，对一般的本原特征 \(\psi\) 则是正组合 \(G_{\mathrm{cyc}\,\psi}\)。对 \(\zeta\)，构造用两个辅助素数 \(q\equiv3\pmod8\)、\(d\equiv7\pmod{16}\)，且 \(q\mid d+1\)；于是 \(\chi_d(2)=\chi_d(q)=1\)，素数 \(2\) 与 \(q\) 可以略去。素数幂按 \(\chi_q\) 的值分成两行、按模 \(4n\) 的奇剩余类（\(\pm\) 视为相同）分成约 \(x^{2+8\varepsilon}\) 列；一行中密度为 \(\delta\) 的一组列被选中，权重约为 \(b=\exp(x^\varepsilon)\)，其余格子的权重很小。对选中列的平移取平均，消去对列的依赖，剩下的权是 \((1+\chi_q)(1-\chi_d)=1+\chi_q-\chi_d-\chi_q\chi_d\)。若记账的不等式成立（它们由第四、五层提供），平均之后得到
\[
G(x)+G_{\chi_q}(x)-G_{\chi_d}(x)-G_{\chi_q\chi_d}(x)\le x^{1/2+O(\varepsilon)} .
\]
三个扭的项很小，因为 \(q\) 与 \(d\) 选得好：它们的对数是 \(x\) 的幂，对二次扭族的均方估计表明，除了极少数候选，到 \(x\) 为止的和都约为 \(\sqrt x\)。这一步不用关于 \(\operatorname{Re}s=\tfrac12\) 附近零点的任何假设，没有循环论证（[辅助素数与宿主域](#/book/part-host)）。对一般的 \(\psi\)，列换成一个包含 \(\psi\) 各次幂的交换 CM 宿主域的 Galois 群，一组“顶”的份额给 \(\psi\) 的各次幂正权 \(\tfrac1{3o+1}\)（[[host]]、[[balance-identity]]、[超出量与单点处的界](#/book/x-excess)）。

## 例子

由微分方程用有理数精确地算到 \(n=101\)：

| \(p\) | \(3\) | \(7\) | \(11\) | \(19\) | \(23\) | \(31\) |
|---|---|---|---|---|---|---|
| \(p\) 在 \(A_{101}\) 中的指数 | \(37\) | \(14\) | \(9\) | \(5\) | \(4\) | \(3\) |
| \(101p/(p^2-1)\) | \(37.88\) | \(14.73\) | \(9.26\) | \(5.33\) | \(4.40\) | \(3.26\) |

分裂素数 \(5\)、\(13\)、\(17\)、\(29\) 都不整除 \(A_{101}\)。分裂素数并非一概不出现，例如 \(157\mid A_{101}\)；要点是没有什么迫使它们整除。

恒等式可以用很小的数检验。取 \(d=7\)（\(\chi(2)=1\)，\(\chi(3)=\chi(5)=-1\)）、\(a=10\)、\(w=1\)。左边只有 \(p=3,5\) 的一次幂与 \(7\) 的一项：
\[
2\bigl(\log3\cdot\tfrac73+\log5\cdot1\bigr)+\log7\cdot\tfrac37=9.1797 .
\]
右边用 \(\frac{L'}{L}(1,\chi)=0.015636\)、\(G(10)=1.860798\) 与 \(G_\chi(10)=0.091155\)，得 \(10(\log10-1-\gamma+0.015636)+1.860798-0.091155=9.1797\)，两边之差小于 \(10^{-15}\)。

## 在本问题中的作用

这个恒等式是格与零点之间的桥：几何对象的可除性在这里变成了 \(G\)。它的完整证明与在 \(d=7\)、\(a=54321\) 处的数值检验在[惰性素数上的和](#/book/c-inert)一章，惰性素数处的信用 \(ap/(p^2-1)\) 在[[inert-prime-credit]]。

## 出处

- Deuring 1941（复乘曲线在惰性素数处的约化）；Lubin–Tate 1965、Honda 1970（形式群与它的对数）；Hurwitz 1899（双纽线函数的 Taylor 系数）。
- paper-rubinstein-zeta §I.3（\(A_n\)、表与 (I.9)–(I.11)）、§I.4、§I.5–§I.6（\(\zeta\) 的表与平均）、§I.9（时间线第 2 条在最简单的例子上未能复现）。
- paper-adriazola-route §4.4（\(E_4\) 的检验）、§5.1（Result 3，Proposition 5.1，\(d=7\) 的数值）、§5.2、§7.4。
- alpoge-remark，时间线第 2 条（复乘曲线上的不变导数）。
- alpoge-lean-archive：`src/Formalism/SizeWindowBrackets/FirstPrimeNeSecondPrime.lean`（`AskMainBalance`，惰性素数上的和在 Galois 群上的一般形式）；`src/Formalism/SizeWindowBrackets/ChainSlopeWindows/StronglyIrreducible.lean`（`colour_balance`，它的证明）。
- 数值：\(A_n\) 由 Python 的有理数精确计算；\(\frac{L'}{L}(1,\chi)\) 与 \(G\) 用 mpmath 计算。
