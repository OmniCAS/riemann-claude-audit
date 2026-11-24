## 陈述

固定 \(\varepsilon>0\)。称 \((m_0,a_0,U)\) 对 \(Y\) **合格**（eligible），如果
\[
8\mid m_0,\qquad(a_0,m_0)=1,\qquad\tfrac14(\log Y)^2\log m_0\le\log U,\qquad Y^{\varepsilon/6}\le\log U\le Y^{\varepsilon/5}(\log Y)^2 ,
\]
并记 \(P=P(m_0,a_0,U)\) 为 \((\sqrt U,U]\) 中模 \(m_0\) 余 \(a_0\) 的素数的集合。

定理。对每个 \(\ell,B>0\) 存在 \(Y_0\)，使对 \(Y\ge Y_0\) 与每个合格的 \((m_0,a_0,U)\)：

(a) \(|P|\ge U^{9/10}\)；

(b) 存在一个与 \(m_0\) 互素的奇无平方因子数 \(n^*\)，使每个与 \(m_0\) 互素、满足 \(1<s\le Y^{\ell}\) 且 \(s\ne n^*\) 的奇无平方因子数 \(s\) 都满足
\[
\Bigl|\sum_{q\in P}\Bigl(\frac qs\Bigr)\Bigr|\le Y^{-B}|P| .
\]
换句话说，这样的 \(s\) 中至多一个不满足这个界。

\(P\) 中的素数 \(q\) 都在模 \(8\) 的同一个类中，所以由二次互反律，对与 \(m_0\) 互素的奇数 \(s\)，\((\tfrac sq)=\pm(\tfrac qs)\)，符号与 \(q\in P\) 无关；对 \(m_0\) 的素因子 \(p\)，\((\tfrac pq)\) 在 \(P\) 上是常数。所以 (b) 正是[[quadratic-twist-families]]命题 1 的假设，例外类由形如 \(rt\) 的数组成，其中 \(r\) 只含 \(m_0\) 的素因子，\(t\in\{1,n^*\}\)。

## 证明

(a) 是[[dev-pnt-relative-error]]的推论 2。

(b) 的大小。设 \(s\) 如上，\(m=m_0s\)。由合格条件 \(\log m_0\le4\log U/(\log Y)^2\)，而 \(\log U\ge Y^{\varepsilon/6}\) 使 \(\ell\log Y\le\log U/(\log Y)^2\)（\(Y\) 大时），所以 \(\log U/\log m\ge(\log Y)^2/5\)。于是[[dev-pnt-relative-error]]的定理 1 在 \(X=U\) 与 \(X=\sqrt U\) 处都适用于模 \(m\)，相对误差
\[
\delta\le A_0\Bigl(e^{-c(\log Y)^2/10}+e^{-\sqrt{cY^{\varepsilon/6}/2}}\Bigr)\le Y^{-B-1}.
\]

分类。把 \(P\) 按模 \(m\) 的类 \(b\)（\(b\equiv a_0\bmod m_0\)，\((b,s)=1\)）分开，\((\tfrac qs)=(\tfrac bs)\) 在每个类上是常数。记 \(M_b\) 为该类在 \((\sqrt U,U]\) 上的主项，则类中的素数个数是 \(M_b(1+O(\delta))\)，而 \(\delta\le\tfrac12\) 时 \(\sum_bM_b\le2|P|\)。所以
\[
\sum_{q\in P}\Bigl(\frac qs\Bigr)=\sum_b\Bigl(\frac bs\Bigr)M_b+O(\delta|P|).
\]
相对误差在这里不可缺少：若 \(m_0\) 本身有例外特征，\(P\) 可能比 \(U/(\varphi(m_0)\log U)\) 小得多，加性误差会超过 \(|P|\)。

主项。由中国剩余定理，满足 \(b\equiv a_0\bmod m_0\) 的类与 \((\mathbb Z/s)^\times\) 一一对应，而 \(s>1\) 无平方因子时 \(b\mapsto(\tfrac bs)\) 是模 \(s\) 的非主特征，所以 \(M_b\) 中与 \(b\) 无关的部分（不含 \(\chi_1\) 的那部分）求和为零。含 \(\chi_1\) 的部分形如 \(-\chi_1(b)\cdot(\text{与 }b\text{ 无关的量})\)，它对 \(b\) 的和为零，除非 \(\chi_1(b)(\tfrac bs)\) 在这些类上是常数，即 \(\chi_1\) 在模 \(s\) 的分量恰是 \((\tfrac\cdot s)\)。这时若 \(\beta_1\le1-c/(3\log(m_0Y^{\ell}))\)，在 \([\sqrt U,U]\) 上 \(t^{\beta_1-1}\le U^{-(1-\beta_1)/2}\le Y^{-B-1}\)，这部分至多 \(2Y^{-B-1}M_b\)；若 \(\beta_1\) 更靠近 \(1\)，称 \(s\) 为**坏的**。

至多一个坏的 \(s\)。设 \(s_1\ne s_2\) 都是坏的，相应的例外特征 \(\chi^{(1)},\chi^{(2)}\) 诱导到模 \(m_0s_1s_2\)，它们的实零点都大于 \(1-c/(3\log(m_0Y^{\ell}))\ge1-c/\log(2m_0s_1s_2)\)。由 Landau–Page 定理（[[exceptional-zero-landau-page]]），一个模数的特征中至多一个在这个范围内有零点，所以两个诱导特征相同；比较它们在 \(u\equiv1\bmod m_0\) 上的值得 \((\tfrac u{s_1})=(\tfrac u{s_2})\) 对一切与 \(s_1s_2\) 互素的 \(u\) 成立，于是 \(s_1=s_2\)，矛盾。若有坏的 \(s\)，取 \(n^*\) 为它，否则 \(n^*\) 可以任取。

合起来，对 \(s\ne n^*\)，\(|\sum_{q\in P}(\tfrac qs)|\le(2\delta+4Y^{-B-1})|P|\le Y^{-B}|P|\)。

## 例子

在[[window-pair]]的玩具参数下，第一阶段的八个候选者是 \(19,43,59,67,83,107,131,139\)，都满足 \(q\equiv3\pmod8\)。

\(s=5\)：\(q\bmod5\) 依次是 \(4,3,4,2,3,2,1,4\)，\((\tfrac q5)\) 依次是 \(+,-,+,-,-,-,+,+\)，和为 \(0\)。由于 \(5\equiv1\pmod4\)，\((\tfrac5q)=(\tfrac q5)\)，例如 \((\tfrac5{19})=(\tfrac4 5)=1\)，确实 \(9^2=81\equiv5\pmod{19}\)。

\(s=3\)：\(q\bmod3\) 依次是 \(1,1,2,1,2,2,2,1\)，和同样为 \(0\)。由于 \(3\) 与 \(q\) 都模 \(4\) 余 \(3\)，\((\tfrac3q)=-(\tfrac q3)\)，例如 \((\tfrac3{19})=-1\)：模 \(19\) 的平方是 \(1,4,5,6,7,9,11,16,17\)，不含 \(3\)。

\(s=2\)：\((\tfrac2q)=-1\) 对全部八个 \(q\) 成立，和为 \(-8\)。这就是 \(s\) 必须与 \(m_0\) 互素的原因：\(m_0\) 的素因子由同余条件固定，属于例外类。

## 在本问题中的作用

这是[[mean-square-prime-family]]的输入：均方展开后的非对角项是 \(\sum_{q\in P}(\tfrac{nn'}q)\)，由二次互反律化为本页的和。第一阶段取 \(m_0=8\)、\(a_0=3\)、\(U=e^z\)；第二阶段取 \(m_0=16q\prod_{3\le p\le z}p\)、\(U=e^{z'}\)（[[existence-of-good-pairs]]）。证明只用到算术级数中的素数定理（含例外零点的相对形式）、Landau–Page 定理与 \(1-\beta\) 的有效下界，不涉及任何特征在 \(\operatorname{Re}s=\tfrac12\) 附近的零点。

## 出处

- paper-adriazola-route §8.6 Proposition 8.7（第一批候选者，用单个特征的素数定理与 Page 定理）与 §8.10 Proposition 8.11（第二批候选者，用 (C7)）。
- paper-rubinstein-zeta §III.1，Theorem III.1.1 的证明 Step 1（式 (III.9)、(III.10)，“至多一个坏的 \(s\)”）。
- alpoge-lean-archive：`Development/AutomorphicArithmetic/MeanSquareBounds/twistK.lean`（`twistK`）；`Development/AutomorphicArithmetic/MeanSquareBounds/PrimeSetTwoBounds.lean`（`admitted`）；`Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/MSqPage.lean`（`page_across`）；`Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/MSqCount.lean`（`count_a`）；`Formalism/LandauZeroFreeBounds/Statement.lean`（`ZFRDirichlet`）。
