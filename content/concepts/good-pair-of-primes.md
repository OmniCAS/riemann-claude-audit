## 定义

沿用[[window-pair]]的记号 \(0<\varepsilon<\tfrac1{52}\)、\(z=Y^{\varepsilon/5}\)、\(z'=z(\log Y)^2\)，并固定 \(M\ge1\)（对 \(\zeta\) 取 \(M=1\)，对本原特征 \(\psi\) 取它的导子）与窗口的指数 \(K\ge1\)。
对非主特征 \(\chi\)，沿用[[smoothed-chebyshev-functions]]中的复值函数
\[
\widehat G_\chi(y)=\sum_{n\le y}\Lambda(n)\chi(n)\Bigl(\frac yn-1\Bigr)+y\,\frac{L'}{L}(1,\chi).
\]

定义 1（扭）。设 \(q,d\) 是素数，\(\xi\) 是模 \(M\) 的特征，\(i,j\in\{0,1\}\)。**扭**（twist）是函数
\[
\operatorname{tw}(\xi,q,d,i,j)(a)=\xi(a)\Bigl(\frac aq\Bigr)^i\Bigl(\frac ad\Bigr)^j ,\qquad (a,2Mqd)=1 .
\]
它在与 \(2Mqd\) 互素的整数上是一个特征的值；诱导它的本原特征记为 \(\chi=\chi(\xi,q,d,i,j)\)，即 \(\chi\) 本原，并且 \(\chi(a)=\operatorname{tw}(\xi,q,d,i,j)(a)\) 对一切 \((a,2Mqd)=1\) 成立（[[induced-character]]）。

定义 2（零点自由方盒）。称 \(L(s,\chi)\) 有高度 \(Q\) 的**零点自由方盒**（zero-free box），如果 \(L(s,\chi)\ne0\) 在
\[
\operatorname{Re}s>1-\tfrac1{400},\qquad|\operatorname{Im}s|\le Q
\]
上成立。所用的两个高度是 \(h_0=8Me^{z}\) 与 \(h_1=8Me^{z+z'}\)。

定义 3（好素数对）。素数对 \((q,d)\) 称为 \((M,\varepsilon,Y,X)\) 的**好素数对**（good pair），如果

(P1) \((q,d)\) 是 \((\varepsilon,Y)\) 的[[window-pair|窗口对]]，并且 \(\gcd(M,qd)=1\)；

(P2) 对每个模 \(M\) 的特征 \(\xi\) 与每个 \((i,j)\ne(0,0)\)，\(\chi=\chi(\xi,q,d,i,j)\) 对一切 \(Y\le y\le X\) 满足
\[
|\widehat G_\chi(y)|\le y^{1/2+\varepsilon/2},\qquad\Bigl|\frac{L'}{L}(1,\chi)\Bigr|\le4\log y ;
\]

(P3) 对每个导子整除 \(8M\) 的实本原特征 \(\rho\) 与每个 \((i,j)\ne(0,0)\)，\(L(s,\chi(\rho,q,d,i,j))\) 有高度 \(h_j\) 的零点自由方盒。

这条路线要的是陈述 (GP)：对 \(X=Y^K\)，所有充分大的 \(Y\) 都有好素数对（[[existence-of-good-pairs]]）。

## 直观理解

(P2) 中的特征的导子极大：\(\chi\) 的导子整除 \(8Mqd\)，而 \(\log q\approx z\)、\(\log d\approx z'\)，所以 \(j=1\) 时 \(\log f(\chi)\asymp Y^{\varepsilon/5}(\log Y)^2\)。需要界的范围却只是 \(Y\le y\le Y^K\)，\(\log y\le K\log Y\)，即 \(y\) 不超过 \(\log f(\chi)\) 的一个固定次幂。对一个给定的特征，在这个范围内得到 \(y^{1/2+\varepsilon/2}\) 的界与 GRH 同样强：若 \(L(s,\chi)\) 满足 GRH，显式公式给出 \(|\widehat G_\chi(y)|\ll y^{1/2}\log f(\chi)\)，因为 \(y\ge Y\) 且 \(\varepsilon/2>\varepsilon/5\)，这确实不超过 \(y^{1/2+\varepsilon/2}\)；反过来，没有 GRH，对单个特征现有方法给不出这样的界。

(P2) 也不只是关于 \(n\le y\) 的素数：\(\widehat G_\chi(y)=-y\int_y^\infty\psi(u,\chi)u^{-2}\,du\) 含有 \(L'/L(1,\chi)\)，即一切素数。把和在 \(Z=Y^{400K}\) 处截断，
\[
\widehat G_\chi(y)=-\sum_{n\le Z}\Lambda(n)\chi(n)\min\Bigl(1,\frac yn\Bigr)-y\sum_{n>Z}\frac{\Lambda(n)\chi(n)}n ,
\]
前一部分由对 \(q\)（或 \(d\)）的均方控制，后一部分由 (P3) 那样的零点自由方盒控制（[[tail-and-log-derivative]]）。方盒的宽度 \(\tfrac1{400}\) 远大于经典零点区域的宽度 \(c/\log f(\chi)\approx Y^{-\varepsilon/5}\)，所以 (P3) 不是经典定理，而是一个对几乎所有候选者成立的性质；它由零密度估计得到（[[zero-density-box]]）。

## 例子

在 \(Y=e^2\)、\(z=5\)、\(z'=20\) 这组远离定理范围的玩具参数下，\((q,d)=(19,43319)\) 满足窗口对的全部同余与大小条件（见[[window-pair]]）。对 \(\zeta\)（\(M=1\)），(P2) 涉及三个特征：\((\tfrac\cdot{19})\)，导子 \(19\)，奇；\((\tfrac\cdot{43319})\)，导子 \(43319\)，奇；它们的乘积，导子 \(19\cdot43319=823061\)，偶。(P3) 涉及 \(\rho\in\{1,\chi_{-4},\chi_8,\chi_{-8}\}\) 与三个 \((i,j)\)，共 \(12\) 个实特征。对 \(\chi=(\tfrac\cdot{19})\)，由 Hurwitz \(\zeta\) 函数算得 \(L(1,\chi)\approx0.7207\)、\(\tfrac{L'}L(1,\chi)\approx-0.0849\)，并且在 \(10^2\le y\le10^5\) 上 \(|\widehat G_\chi(y)|/\sqrt y\le0.85\)。见[计算一栏](#/computations?at=aux-pairs)。

## 在本问题中的作用

好素数对是宿主域的两个辅助素数（[[host]]）。(P2) 给出宿主条件中关于有界特征的 (E5)、(E6)，其中常数 \(4\) 就是宿主要求中的常数（[[host-conditions]]）；(P3) 排除了导子含 \(q\) 或 \(d\) 的实特征的例外实零点，从而得到细尺度上的界（[[real-box-thin-scale]]）；(P1) 提供宿主所需的同余。对单个特征，(P2) 是 GRH 强度的陈述，它为何不构成循环论证，见[[load-bearing-a-twisted-bounds]]。

## 出处

- paper-adriazola-route Result 5，§8 开头（两个素数的范围与需要的界），§8.2 Lemma 8.2（截断恒等式）。
- paper-rubinstein-zeta §III.1，Theorem III.1.1 (a)–(e) 与其后的注记 (1)–(4)；§I.6 Estimate B 之后“是否循环”的讨论。
- paper-jaswal-zenodo §3.8（PairGood 与 PairEx 的转述）。
- alpoge-lean-archive：`Development/AutomorphicArithmetic/CharacterBoxes/PairGood.lean`（`tw`、`ZeroBox`、`height`、`PairGood`、`PairEx`）；`Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/Analytic.lean`（`An.gChi`、`An.logDerivativeAtOne`、`An.Induces`）。
