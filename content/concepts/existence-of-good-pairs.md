## 陈述

沿用[[window-pair]]与[[good-pair-of-primes]]的记号：\(z=Y^{\varepsilon/5}\)，\(z'=z(\log Y)^2\)，窗口的指数 \(K\ge1\)，并令 \(N_0=8M\)。

定理（好素数对的存在，(GP)）。对每个 \(M\ge1\)、\(0<\varepsilon<\tfrac1{52}\) 与 \(K\ge1\)，存在 \(Y_1\)，使对每个 \(Y\ge Y_1\) 都有 \((M,\varepsilon,Y,Y^K)\) 的好素数对 \((q,d)\)。并且 \(q\) 可以取自 \(\tfrac12z<\log q\le z\)、\(q\equiv3\pmod8\) 的素数中至少一半；对每个这样的 \(q\)，\(d\) 可以取自 \(\tfrac12z'<\log d\le z'\)、落在[[primorial-crt]]的类 \(a_0\bmod m_0\) 中的素数里至少一半。

证明分为两个阶段与一次选择。设 \(\eta>0\)，\(P_1\) 为 \((e^{z/2},e^z]\) 中 \(q\equiv3\pmod8\) 的素数的集合。

命题 1（第一阶段：选 \(q\)）。\(Y\) 充分大时 \(P_1\) 非空，并且除去至多 \(\eta|P_1|\) 个元素之外，每个 \(q\in P_1\) 都使：对每个模 \(N_0\) 的特征 \(\xi\)，诱导 \(\xi(\tfrac\cdot q)\) 的本原特征满足参数为 \((N_0e^z,C,\tfrac\varepsilon2;Y,Y^K)\) 的方盒估计（[[engine-theorem]]）。

命题 2（第二阶段：选 \(d\)）。设 \(q\in P_1\)（任意一个），\(P_2(q)\) 为 \((e^{z'/2},e^{z'}]\) 中模 \(m_0=16q\prod_{3\le p\le z}p\) 余 \(a_0\) 的素数的集合。\(Y\) 充分大时 \(P_2(q)\) 非空，并且除去至多 \(\eta|P_2(q)|\) 个元素之外，每个 \(d\in P_2(q)\) 都使：对每个模 \(N_0\) 的 \(\xi\) 与 \(a\in\{0,1\}\)，诱导 \(\xi(\tfrac\cdot q)^a(\tfrac\cdot d)\) 的本原特征满足参数为 \((N_0e^{z+z'},C,\tfrac\varepsilon2;Y,Y^K)\) 的方盒估计。

## 证明

整个证明取 \(\tau=\tfrac\varepsilon2\)、\(Z=Y^{400K}\)。

命题 1。用引擎，取 \(m_0=8\)、\(a_0=3\)、\(U=e^z\)、\(F=N_0\)，\(\Xi\) 为诱导各个模 \(N_0\) 的特征的本原特征（至多 \(N_0\) 个）。合格条件在 \(Y\) 大时成立：\(\tfrac14(\log Y)^2\log8\le z=Y^{\varepsilon/5}\)，\(Y^{\varepsilon/6}\le z\le z(\log Y)^2\)；\(m_0\) 唯一的素因子 \(2\) 不超过 \(Y^{\varepsilon/5}\)；\(F=N_0\le e^{z/2}=U^{1/2}\)。方盒高度是 \(FU=N_0e^z\)。

命题 2。用引擎，取 \(m_0,a_0\) 如上、\(U=e^{z'}\)、\(F=N_0e^z\)，\(\Xi\) 为诱导 \(\xi(\tfrac\cdot q)^a\) 的本原特征（至多 \(2N_0\) 个，导子不超过 \(N_0q\le F\)）。合格条件：由[[primorial-crt]]，\(\log m_0\le4z\)，所以 \(\tfrac14(\log Y)^2\log m_0\le z(\log Y)^2=\log U\)；\(Y^{\varepsilon/6}\le z\le\log U\)；\(\log U=Y^{\varepsilon/5}(\log Y)^2\)，上界以等号成立。\(m_0\) 的素因子是 \(2\)、不超过 \(z=Y^{\varepsilon/5}\) 的奇素数，以及 \(q\)，而 \(\log q>\tfrac z2>400K\log Y=\log Z\)。\(F=N_0e^z\le e^{z'/2}\)，因为 \(z'\ge4z\)。方盒高度是 \(FU=N_0e^{z+z'}\)。

选择。取 \(\eta=\tfrac12\)。由命题 1，好的 \(q\) 至少占 \(P_1\) 的一半，取其中一个；由命题 2，对这个 \(q\)，好的 \(d\) 至少占 \(P_2(q)\) 的一半，取其中一个。

验证 (P1)。\(q\equiv3\pmod8\)、\(\tfrac12z<\log q\le z\)；\(d\equiv7\pmod{16}\)、\(\tfrac12z'<\log d\le z'\)，并且 \(d\equiv-1\) 模 \(q\) 与模每个奇素数 \(p\le z\)，即 (W3)。\(q>e^{z/2}>N_0>M\)、\(d>q\)，所以 \(\gcd(M,qd)=1\)。这是一个[[window-pair|窗口对]]。

验证 (P2)、(P3)。设 \(\xi\) 是模 \(M\) 的特征，把它看成模 \(N_0\) 的特征 \(\xi'\)：与 \(2Mqd\) 互素的整数也与 \(N_0\) 互素，两者在这些整数上取值相同。设 \((i,j)\ne(0,0)\)，\(\chi\) 诱导 \(\operatorname{tw}(\xi,q,d,i,j)\)。一个本原特征由它在与任一给定模数互素的整数上的值唯一确定（[[induced-character]]），所以改变诱导的水平不改变 \(\chi\)。若 \(j=0\)（于是 \(i=1\)），\(\chi\) 就是诱导 \(\xi'(\tfrac\cdot q)\) 的本原特征，由命题 1 满足方盒估计，方盒高度 \(N_0e^z=h_0\)；若 \(j=1\)，\(\chi\) 诱导 \(\xi'(\tfrac\cdot q)^i(\tfrac\cdot d)\)，由命题 2 满足方盒估计，高度 \(N_0e^{z+z'}=h_1\)。所以 \(|\widehat G_\chi(y)|\le y^{1/2+\varepsilon/2}\) 在 \([Y,Y^K]\) 上成立。对 \(L'/L\)：方盒高度 \(Q=h_j\) 满足 \(Y^{\varepsilon/6}\le z\le\log Q\le\log N_0+z+z'\le3z'\)，由[[tail-and-log-derivative]]推论 2 (c)（取 \(a=3\)，用到 \(\varepsilon<\tfrac1{52}\)），\(|\tfrac{L'}L(1,\chi)|\le4\log Y\le4\log y\)。(P3) 是同样的论证，取 \(\xi'=\rho\) 为导子整除 \(8M\) 的实本原特征。

## 例子

在[[window-pair]]的玩具参数下，第一阶段的集合有 \(8\) 个素数，对每个 \(q\)，第二阶段的集合有 \(2927\) 到 \(22{,}212\) 个素数，共 \(59{,}471\) 个窗口对。对其中三对 \((19,43319)\)、\((43,232318679)\)、\((139,485137799)\)，以及另一组参数（\(z=7\)、\(z'=112\)）下的一对 \((59,2091659496012996154685159)\)，计算 \(\zeta\) 情形的三个扭特征的截断和 \(S_Z(y)\)（\(Z=10^7\)）：在 \(10^2\le y\le10^5\) 上，\(|S_Z(y)|/\sqrt{y\log y}\) 的最大值在 \(0.34\) 与 \(3.99\) 之间，与随机符号的和同一量级。这些参数远不在定理的范围内，计算只说明各个量的形状。见[计算一栏](#/computations?at=aux-pairs)。

## 在本问题中的作用

(GP) 是宿主供给的输入（[[supply-theorem]]）：对 \(M\) 取 \(\psi\) 的导子，在每个窗口的尺度上取一个好素数对，再用它构造宿主域（[[host-field-existence]]）。好素数对给出宿主条件 (E5)、(E6)（[[host-conditions]]）与实特征的方盒（[[real-box-thin-scale]]）。

这个定理没有任何假设：证明只用到[[load-bearing-a-twisted-bounds]]中列出的经典输入，不用 (ZF)、GRH、\(\text{Ш}\) 窗口界或宿主条件。这些输入中，大模数的算术级数素数定理在文献中没有这里所用的确切形式，它的推导与状态见[[dev-pnt-relative-error]]。在 Lean 代码中第二阶段对 \(P_1\) 中每个 \(q\)（不仅是好的 \(q\)）都成立，并且对整个区间 \(z(\log Y)^2\le z'\le K^2z(\log Y)^2\) 证明（为此把 \(\varepsilon\) 换成 \(\tfrac65\varepsilon\) 以满足合格条件），而窗口对的定义只用 \(z'=z(\log Y)^2\) {{status:code-review}}。

## 出处

- paper-adriazola-route Result 5，§8.9 Theorem 8.10，§8.10 Proposition 8.11 与 Theorem 8.12，Corollary 8.13（那里的 (ii) 是 \(401c_0K\log Y\)，没有改进到常数 \(4\)）。
- paper-rubinstein-zeta §III.1，Theorem III.1.1 及其证明 Step 6、Step 7 与最后的验证。
- paper-jaswal-zenodo §3.8。
- alpoge-lean-archive：`Development/AutomorphicArithmetic/MeanSquareBounds/Stage1Succ.lean`（`stage1`）；`Development/AutomorphicArithmetic/MeanSquareBounds/CharOf.lean`（`stage2`）；`Development/AutomorphicArithmetic/MeanSquareBounds/PairShare.lean`（`pair_share`）；`Development/AutomorphicArithmetic/MeanSquareBounds/PairExists.lean`（`pair_exists`）；`Development/AutomorphicArithmetic/MeanSquareBounds/RowsOfMem.lean`（`rows_of_mem`）；`Development/AutomorphicArithmetic/MeanSquareBounds/IndDrop.lean`（`ind_drop`）；`Development/AutomorphicArithmetic/MeanSquareBounds/pairEx.lean`（`QH.pairEx`）；`Development/AutomorphicArithmetic/MeanSquareBounds/PrimeSetTwoBounds.lean`（`GoodQ`、`GoodD`、`Rows`、`primePairSetFirst`、`primeSetTwoBounds`）。
