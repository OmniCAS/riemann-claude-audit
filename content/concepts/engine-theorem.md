## 陈述

固定 \(K\ge1\)，令 \(Z=Y^{400K}\)，沿用[[jacobi-sums-over-primes]]中“合格”的定义与 \(P=P(m_0,a_0,U)\)。

定义（方盒估计）。称本原特征 \(\chi\) 满足参数为 \((Q,C,\tau;Y,X)\) 的**方盒估计**，如果 \(\chi\ne1\)，导子不超过 \(Q\)，\(L(s,\chi)\) 有高度 \(Q\) 的零点自由方盒，\(|\tfrac{L'}L(1,\chi)|\le C\log Y\)，并且对一切 \(Y\le y\le X\) 有 \(|\widehat G_\chi(y)|\le y^{1/2+\tau}\)。

定理（引擎）。存在绝对常数 \(C\)，使对 \(0<\varepsilon\le\tfrac14\)、\(\tau>0\)、\(K\ge1\)、\(\eta>0\)、\(R\ge1\) 存在 \(Y_0\)，满足：设 \(Y\ge Y_0\)，\((m_0,a_0,U)\) 合格，且 \(m_0\) 的每个素因子或者不超过 \(Y^{\varepsilon/5}\)，或者大于 \(Z\)；设 \(1\le F\le U^{1/2}\)，\(\Xi\) 是至多 \(R\) 个导子不超过 \(F\) 的本原特征的集合。则 \(P\) 非空，并且除去至多 \(\eta|P|\) 个元素之外，每个 \(q\in P\) 都使所有 \(\xi\in\Xi\) 的扭 \(\chi=\xi(\tfrac\cdot q)\) 满足参数为 \((FU,C,\tau;Y,Y^K)\) 的方盒估计。

引擎把本章前面的各部分装在一起：候选者的个数与 Legendre 符号和（[[jacobi-sums-over-primes]]）、均方（[[mean-square-prime-family]]）、方盒的零密度（[[zero-density-box]]）与尾项（[[tail-and-log-derivative]]）。好素数对的两个阶段是它的两次应用（[[existence-of-good-pairs]]）。

## 证明

本原性。\(q>\sqrt U\ge F\) 大于 \(\xi\) 的导子 \(f_\xi\)，所以 \(q\nmid f_\xi\)，\(\xi(\tfrac\cdot q)\) 是导子 \(f_\xi q\le FU\) 的本原特征（导子互素的本原特征之积仍本原），不是主特征；并且对一切 \(n\) 有 \(\chi(n)=\xi(n)(\tfrac nq)\)。不同的 \(q\) 给出不同的特征，因为 \(q\) 是导子的最大素因子。

大小。\(\log F\le\tfrac12\log U\) 与 \(\log U\le Y^{\varepsilon/5}(\log Y)^2\) 给出 \(Y^{\varepsilon/6}\le\log(FU)\le\tfrac32Y^{\varepsilon/5}(\log Y)^2\le Y^{\varepsilon/4}\)（\(Y\) 大时），这正是[[tail-and-log-derivative]]推论 2 所要的范围。

两类坏素数。设 \(B_1\) 为某个扭在高度 \(FU\) 的方盒中有零点的 \(q\) 的集合。由[[zero-density-box]]的推论 2，\(|B_1|\le C(FU)^{1/4}\le CU^{3/8}\)；由[[jacobi-sums-over-primes]]的 (a)，\(|P|\ge U^{9/10}\)，所以 \(Y\) 大时 \(|B_1|\le\tfrac\eta2|P|\)。对每个 \(\xi\in\Xi\)，设 \(B_2(\xi)\) 为在某个 \(y\in[Y,Y^K]\) 处 \(|S(y,q,\xi)|>\tfrac12y^{1/2+\tau}\) 的 \(q\) 的集合，其中 \(S(y,q,\xi)=\sum_{n\le Z}\Lambda(n)\min(1,y/n)\xi(n)(\tfrac nq)\)。由[[mean-square-prime-family]]的定理 2（取 \(\kappa=\xi\)），\(|B_2(\xi)|\le\frac\eta{2(R+1)}|P|\)，对 \(\xi\) 求并至多 \(\tfrac\eta2|P|\)。

其余的 \(q\)。对 \(q\notin B_1\cup\bigcup_\xi B_2(\xi)\)，每个扭都有高度 \(FU\) 的方盒；由[[tail-and-log-derivative]]推论 2 (b)，\(|\tfrac{L'}L(1,\chi)|\le C\log Y\)；而 \(S_Z(y)\) 对 \(\chi\) 就是 \(S(y,q,\xi)\)，由推论 3（这里用到 \(\varepsilon\le\tfrac14\)），\(|\widehat G_\chi(y)|\le y^{1/2+\tau}\) 在 \([Y,Y^K]\) 上成立。例外的 \(q\) 合计至多 \(\eta|P|\)。

## 例子

在[[window-pair]]的玩具参数（\(z=5\)、\(z'=20\)）下看引擎的两次实例化，只看各个量是什么；这样小的 \(Y\) 不满足合格条件。对 \(\zeta\)（\(M=1\)），第一阶段取 \(m_0=8\)、\(a_0=3\)、\(U=e^5\)、\(F=8\)，\(\Xi\) 是导子整除 \(8\) 的四个本原特征 \(1,\chi_{-4},\chi_8,\chi_{-8}\)；\(P\) 是 \(19,43,\dots,139\) 这八个素数。对 \(q=19\)，四个扭的导子是 \(19,76,152,152\)，都不超过 \(FU=8e^5\approx1187\)。第二阶段对 \(q=19\) 取 \(m_0=4560\)、\(a_0=2279\)、\(U=e^{20}\)、\(F=8e^5\)，\(\Xi\) 由 \(\xi(\tfrac\cdot{19})^a\)（\(a\in\{0,1\}\)）诱导的八个本原特征组成，导子至多 \(152\le F\)；方盒的高度是 \(FU=8e^{25}\)。

## 在本问题中的作用

第一阶段：\(m_0=8\)、\(a_0=3\)、\(U=e^z\)、\(F=8M\)，\(\Xi\) 是导子整除 \(8M\) 的本原特征。第二阶段：对第一个集合中的每个 \(q\)，\(m_0=16q\prod_{3\le p\le z}p\)，\(a_0\) 由[[primorial-crt]]给出，\(U=e^{z'}\)，\(F=8Me^z\)，\(\Xi\) 是 \(\xi(\tfrac\cdot q)^a\) 诱导的本原特征，其中 \(z'=z(\log Y)^2\)，这时合格条件 \(\log U\le Y^{\varepsilon/5}(\log Y)^2\) 恰好以等号成立。在第二阶段，\(m_0\) 的素因子是 \(2\)、不超过 \(z\) 的奇素数与 \(q\)，而 \(q>e^{z/2}>Z\)：这就是素因子条件中“大于 \(Z\)”这一选项的用处。

## 出处

- paper-rubinstein-zeta §III.1，式 (III.7)、(III.8)（那里称为 admissible 的三元组），Theorem III.1.1 的证明 Step 6 与 Step 7。
- paper-adriazola-route §8.9 Theorem 8.10 与 §8.10 Theorem 8.12 的证明。
- alpoge-lean-archive：`Development/AutomorphicArithmetic/MeanSquareBounds/StagePow.lean`（`stage`）；`Development/AutomorphicArithmetic/MeanSquareBounds/PrimeSetTwoBounds.lean`（`admitted`、`Ind`、`GoodC`、`Box`、`BoxAll`）；`Development/AutomorphicArithmetic/MeanSquareBounds/TwistPrim.lean`（`twist_prim`）；`Development/AutomorphicArithmetic/MeanSquareBounds/IndUnique.lean`（`ind_unique`）。
