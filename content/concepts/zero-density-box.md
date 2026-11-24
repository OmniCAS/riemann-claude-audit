## 陈述

记 \(\sigma_0=1-\tfrac1{400}\)。高度 \(Q\) 的**方盒**是区域 \(\operatorname{Re}s>\sigma_0\)、\(|\operatorname{Im}s|\le Q\)。

定理 1（方盒的零密度）。存在常数 \(C\)，使对每个 \(Q\ge3\)，导子不超过 \(Q\)、且 \(L(s,\chi)\) 在高度 \(Q\) 的方盒中有零点的本原特征 \(\chi\) 至多有 \(CQ^{1/4}\) 个。

推论 2（坏素数的计数）。设 \(Q\ge3\)，\(F>0\)，\(B\) 是一个素数集合，其中每个 \(q>F\)，并且对每个 \(q\in B\) 都有一个导子为 \(fq\le Q\)、\(f\le F\) 的本原特征，它的 \(L\) 函数在高度 \(Q\) 的方盒中有零点。则 \(|B|\le CQ^{1/4}\)。

定理 1 是一个故意取得很粗的零密度估计。经典的零密度定理给出，对 \(\tfrac45\le\sigma\le1\)，导子不超过 \(Q\) 的本原特征在 \(\operatorname{Re}s\ge\sigma\)、\(|\operatorname{Im}s|\le T\) 中的零点总数是 \(O\bigl((Q^2T)^{5(1-\sigma)/2}\log^{14}(QT)\bigr)\)（[[zero-density-estimates]]）；取 \(\sigma=\sigma_0\)、\(T=Q\)，这是 \(O(Q^{3/160}\log^{14}Q)\)，远好于 \(Q^{1/4}\)。这条路线只需要形如 \(CQ^a\)、指数 \(a<\tfrac35\) 的界（见下文“作用”），于是自己证明了这个较弱但证明短得多的版本。

## 证明

导子为 \(1\) 的特征至多一个，下面只看导子 \(f\ge2\) 的特征。令 \(q_0=\lceil Q\rceil\)，\(Y=q_0^4\)，\(J=8(\lfloor\log_2q_0\rfloor+1)\)，\(N=2^J\ge q_0^8\)。对每个在方盒中有零点的 \(\chi\) 取定一个零点 \(\rho_\chi=\beta_\chi+i\gamma_\chi\)。

第一步，检测。由[[mollifier-method]]的命题 3，对每个 \(\chi\) 存在 \(0\le j<J\)，使在 \(U=Y2^j\) 处
\[
\Bigl|\sum_{U<n\le2U}a(n)\chi(n)n^{-\rho_\chi}\Bigr|\ge\frac1{2J}.
\]

第二步，对固定的 \(j\) 计数。记 \(T_j\) 为对应于 \(j\) 的特征的集合。令 \(b_n=a(n)n^{-\sigma_0}\)，\(v_\chi(n)=\overline{\chi(n)}\,n^{\sigma_0-\overline{\rho_\chi}}\)（\(U<n\le2U\)），于是上面的和就是 \(\langle b,v_\chi\rangle\)。由[[large-sieve]]的定理 2，
\[
\frac{|T_j|}{4J^2}\le\sum_{\chi\in T_j}|\langle b,v_\chi\rangle|^2\le\|b\|^2\max_\chi\sum_{\chi'\in T_j}|\langle v_\chi,v_{\chi'}\rangle| .
\]
对角项 \(\langle v_\chi,v_\chi\rangle=\sum_nn^{2(\sigma_0-\beta_\chi)}\le U\)。非对角项是 \(\sum_n\overline{\chi(n)}\chi'(n)n^{-w}\)，\(w=\overline{\rho_\chi}+\rho_{\chi'}-2\sigma_0\)，\(\operatorname{Re}w>0\)，\(|w|\le2+2Q\)；由那一页的引理 4，它至多 \(2Q^2(3+2Q)\le6Q^3\)。

第三步，系数。由除数界（\(\delta=\tfrac1{200}\)），\(\|b\|^2=\sum_{U<n\le2U}|a(n)|^2n^{-2\sigma_0}\le C_1U^{-197/200}\)。

第四步，合起来。\(|T_j|/(4J^2)\le C_1U^{-197/200}(U+6Q^3|T_j|)\)。由于 \(U\ge Y\ge Q^4\)，\(Q\) 大时 \(6C_1Q^3U^{-197/200}\le1/(8J^2)\)，这一项可以移到左边，得到 \(|T_j|\le8C_1J^2U^{3/200}\)。而 \(U\le Y2^J\le256q_0^{12}\)，所以 \(U^{3/200}=O(Q^{0.18})\)。对 \(j<J\) 求和，总数至多 \(1+O(J^3Q^{0.18})\le CQ^{1/4}\)。

推论 2。对每个 \(q\in B\) 取定一个这样的特征 \(\psi_q\)，导子 \(f_qq\)。若 \(\psi_q=\psi_{q'}\)，则 \(f_qq=f_{q'}q'\)，\(q\mid f_{q'}q'\)；而 \(f_{q'}\le F<q\)，所以 \(q\mid q'\)，\(q=q'\)。于是 \(q\mapsto\psi_q\) 是单射，\(|B|\) 不超过定理 1 中的个数。

## 例子

取 \(Q=10^6\)：\(q_0=10^6\)，\(\lfloor\log_2q_0\rfloor=19\)，\(J=160\)，\(N=2^{160}\approx1.46\cdot10^{48}\)，软化子长度 \(Y=10^{24}\)，二进区间覆盖 \((10^{24},1.46\cdot10^{72}]\)。证明的数值常数在这样的 \(Q\) 上还远不起作用，它只是一个渐近的陈述。

方盒本身可以对小导子直接检验：模 \(3\) 到 \(13\) 的全部 \(37\) 个非平凡本原特征（以及 \(\zeta\)）在比方盒宽得多的区域 \([0.51,3]\times[-30,30]\) 中都没有零点（[计算一栏](#/computations?at=zero-free-boxes)）。定理 1 说的是，即使在导子巨大的范围里，例外也只是极少数。

## 在本问题中的作用

在[[engine-theorem]]中，候选素数 \(q\) 属于 \((\sqrt U,U]\)，扭 \(\xi(\tfrac\cdot q)\) 的导子是 \(f_\xi q\le FU\)，\(f_\xi\le F\le\sqrt U<q\)。推论 2 取 \(Q=FU\)，说明使某个扭在高度 \(FU\) 的方盒中有零点的 \(q\) 至多 \(C(FU)^{1/4}\le CU^{3/8}\) 个；而候选者至少有 \(U^{9/10}\) 个（[[jacobi-sums-over-primes]]），所以这些“坏”素数只占极小的比例。这里用到的只是“方盒中有零点的特征很少”，没有对任何一个特征假设零点区域。

## 出处

- Montgomery 1971（零密度定理，Theorem 12.2）。
- paper-adriazola-route §8.1 (C5)，§8.8 Proposition 8.9（无方盒的候选者的计数）。
- paper-rubinstein-zeta §III.1：(Q3)，Theorem III.1.1 的证明 Step 6。
- alpoge-lean-archive：`Formalism/GL3MeanSquares/ZeroDensityBox.lean`（`ZeroDensityBox`）；`Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/CountZDefs.lean`（`Detect`、`BlockCount`、`Num`、`FinalOf`）；`Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/CountZAll.lean`（`zero_density_box`）；`Development/AutomorphicArithmetic/MeanSquareBounds/CountBadCore.lean`（`count_bad_core`）；`Development/AutomorphicArithmetic/MeanSquareBounds/CountBad.lean`（`count_bad`）。
