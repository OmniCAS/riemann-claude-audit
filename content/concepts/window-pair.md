## 定义

在整章中固定 \(0<\varepsilon<\tfrac1{52}\) 与充分大的 \(Y\)，并记
\[
z=Y^{\varepsilon/5},\qquad z'=z(\log Y)^2 .
\]

定义 1（窗口对）。素数对 \((q,d)\) 称为 \((\varepsilon,Y)\) 的**窗口对**（window pair），如果

(W1) \(q\equiv3\pmod8\)，且 \(\tfrac12z<\log q\le z\)；

(W2) \(d\equiv7\pmod{16}\)，且 \(\tfrac12z'<\log d\le z'\)；

(W3) \(q\mid d+1\)，并且每个奇素数 \(p\le z\) 都整除 \(d+1\)。

辅助素数对上有三层条件，这条路线把它们分开使用。

最弱的一层只是算术：\((q,d)\) 满足**宿主假设**，指 \(q,d\) 是素数，\(q\equiv3\pmod8\)，\(d\equiv7\pmod{16}\)，并且 \((\tfrac{-d}q)=1\)。它不含任何大小条件。

中间一层是窗口对：在宿主假设之上加了 (W3) 与 (W1)、(W2) 中的大小窗口。

最强的一层是宿主的全部数据。原始宿主数据要求宿主假设；整数 \(e\ge2\) 与模数 \(Q_S\)，满足 \(2^{e+2}\mid Q_S\)、\(\gcd(Q_S,qd)=1\)，并且 \((\tfrac{-d}l)=1\) 对 \(Q_S\) 的每个奇素因子 \(l\) 成立；以及 \(\mathbb Q(\zeta_{Q_Sqd})\) 中 Galois 群为 \((\mathbb Z/2)^2\times H\) 的域 \(E\) 与它的 Artin 映射（[[host]]）。完整的宿主再加上：\(\sqrt{-q}\in E\)，\(Q_S\le n^2\)，\(o^{64}\le2^e\)，\(q\ne3\)，\(q,d>4tr+1\)（\(t,r\) 是秩），一个界 \(B\) 使 \((\tfrac{-d}p)=1\) 对一切奇素数 \(p\le B\) 成立且 \(4l\le B\) 对 \(Q_S\) 的每个奇素因子 \(l\) 成立，以及与 \((q,d)\) 无关的其余数据（水平用的两个素数、两个模 \(15\) 余 \(1\) 的素数、一个理想、顶集与厚集）。

命题 2（窗口对的推论）。若 \((q,d)\) 是 \((\varepsilon,Y)\) 的窗口对，则

(i) \((q,d)\) 满足宿主假设；

(ii) \((\tfrac{-d}p)=1\) 对每个奇素数 \(p\le z\) 成立，并且 \(-d\equiv1\pmod8\)；所以 \(2\)、\(q\) 与一切不超过 \(z\) 的奇素数在 \(K=\mathbb Q(\sqrt{-d})\) 中分裂，\(K\) 中惰性的奇素数都大于 \(z\)；

(iii) 对每个正奇数 \(a\)，\((\tfrac{-q}a)=(\tfrac aq)\)，\((\tfrac{-d}a)=(\tfrac ad)\)；

(iv) \(\log(qd)\le z+z'\le2z'\)。

## 证明

(i) 与 (ii)。若奇素数 \(p\) 整除 \(d+1\)，则 \(-d\equiv1\pmod p\) 是模 \(p\) 的平方；\(p=q\) 与 \(p\le z\) 都是这种情形。\(d\equiv7\pmod{16}\) 给出 \(-d\equiv9\equiv1\pmod8\)，这正是 \(2\) 在 \(\mathbb Q(\sqrt{-d})\) 中分裂的条件；奇素数 \(p\nmid d\) 在 \(K\) 中分裂当且仅当 \((\tfrac{-d}p)=1\)（[[prime-splitting-ramification]]）。

(iii)。设 \(n\in\{q,d\}\)，\(n\equiv3\pmod4\)。由 Jacobi 符号的二次互反律（[[quadratic-reciprocity]]），\((\tfrac na)=(\tfrac an)(-1)^{\frac{a-1}2\cdot\frac{n-1}2}=(\tfrac an)(-1)^{\frac{a-1}2}\)，而 \((\tfrac{-1}a)=(-1)^{\frac{a-1}2}\)，相乘即得。

(iv) 由 (W1)、(W2) 与 \(z\le z'\) 得到。

## 例子

取玩具参数 \(Y=e^2\)、\(\varepsilon=\tfrac52\log5\)，于是 \(z=5\)、\(z'=20\)。这远不在定理的范围内（那里 \(\varepsilon<\tfrac1{52}\)，\(Y\) 极大），只用来看同余的结构。第一个集合是 \(e^{2.5}<q\le e^5\) 中 \(q\equiv3\pmod8\) 的素数：\(19,43,59,67,83,107,131,139\)。对每个 \(q\)，(W2) 与 (W3) 说 \(d\) 落在模 \(m_0=240q\) 的一个类中（[[primorial-crt]]）。在 \((e^{10},e^{20}]\) 中共找到 \(59{,}471\) 个窗口对，每个 \(q\) 的个数与预言值 \((\operatorname{li}(e^{20})-\operatorname{li}(e^{10}))/\varphi(m_0)\) 之比在 \(0.996\) 到 \(1.018\) 之间；对每一对都验证了命题 2 的 (i)–(iii)。按 \(q\) 排序的第一对是 \((19,43319)\)（\(d\) 最小的一对则是 \((43,25799)\)）：\(43319=16\cdot2707+7\)，\(43320=2^3\cdot3\cdot5\cdot19^2\)，\(\log19\approx2.94\in(2.5,5]\)，\(\log43319\approx10.68\in(10,20]\)。

两层条件的差别也可以数出来。在 \((e^{10},e^{10}+2\cdot10^6]\) 中 \(d\equiv7\pmod{16}\) 的 \(18{,}555\) 个素数里，满足宿主假设 \((\tfrac{-d}{19})=1\) 的有 \(9{,}274\) 个，约一半；满足 \(19\cdot15\mid d+1\) 的只有 \(130\) 个，与 \(18555/(18\cdot8)\approx129\) 相符。[[host]]一页的小例子 \(q=3\)、\(d=23\) 满足宿主假设与 \(3\mid24\)，但不满足完整宿主的 \(q\ne3\)。见[计算一栏](#/computations?at=aux-pairs)。

## 在本问题中的作用

三层条件各有用处。宿主假设决定宿主域的算术：\(d\equiv3\pmod4\) 使 \(K\subset\mathbb Q(\zeta_d)\)，并使复共轭落在 \(\Phi=\operatorname{Gal}(E/K)\) 之外（\(q\equiv3\pmod4\) 同样使 \(\sqrt{-q}\in\mathbb Q(\zeta_q)\)），\((\tfrac{-d}q)=1\) 与 \(-d\equiv1\pmod8\) 使 \(q\) 与 \(2\) 在 \(K\) 中分裂，从而它们的 Frobenius 落在 \(\Phi\) 中（[[host]]的命题 2）。

窗口对出现在两处。第一，好素数对（[[good-pair-of-primes]]）首先是窗口对，(W3) 使 \(Q_S\) 的奇素因子（\(\psi\) 的导子的素因子，\(Y\) 大时都不超过 \(z\)）满足 \((\tfrac{-d}l)=1\)，这是原始宿主数据所要求的；大小窗口给出 \(\log(Q_Sqd)\le2x^{\varepsilon/5}(\log x)^2\)，这是[[real-box-thin-scale]]用到的界。第二，\(\text{Ш}\) 窗口界 (V)（[[sha-window-bound-v]]）是对一切窗口对陈述的：对充分大的 \(X\) 与 \((\varepsilon,X^{1/J})\) 的每个窗口对 \((q,d)\)，存在 \(Y\in[X^{1/J},X^{1/2}]\)，使在 \([Y,Y^2]\) 的每个尺度上，由 \((q,d)\) 建成的宿主域都满足 \(\text{Ш}\) 的界。好素数对的选取不用 (V)，(V) 也不依赖于所选的对是否“好”；宿主的供给把两者合在一起（[[supply-theorem]]）。

完整宿主中的界 \(B\) 可以取 \(B=z\)：由 (W3)，\((\tfrac{-d}p)=1\) 对一切奇素数 \(p\le z\) 成立；而 \(Q_S\) 的奇素因子 \(l\) 整除 \(M\)，只要 \(4l\le z\) 对 \(M\) 的每个素因子 \(l\) 成立（\(Y\) 大时总是如此），就有 \(4l\le B\)。完整宿主的附加条件 \(q\ne3\) 与 \(q,d>4tr+1\) 用在链的有限位局部计算中 {{status:code-review}}。对窗口对它们由大小自动成立：\(\log q>\tfrac12z\) 是 \(Y\) 的幂，而 \(t,r\) 是尺度 \(x\le Y^J\) 的多项式。

## 出处

- paper-jaswal-zenodo §3.4（窗口对与小素数在 \(\mathbb Q(\sqrt{-d})\) 中分裂），§3.8（窗口上的素数对与宿主域，(V) 对依赖于 \((q,d)\) 的窗口 \([Y,Y^2]\) 成立）。
- paper-rubinstein-zeta §III.1，Theorem III.1.1 (a)–(c) 与注记 (3)。
- paper-adriazola-route §8 开头（两个素数的范围与同余）。
- alpoge-lean-archive：`Development/AutomorphicArithmetic/CharacterBoxes/ExistsPageN.lean`（`WinPair`、`VAt`、`VWinAt`、`IsChiField`）；`Formalism/FrobeniusOrbits/Statement.lean`（`HostHyp`）；`Development/AutomorphicArithmetic/CharacterBoxes/PairHyp.lean`（`pairHyp`）；`Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/ConjEMemHostFIff.lean`（`HostRaw`、`HostDer`、`HostAx`）；`Formalism/LocalRingCardinality/DataHost.lean`（`Host`，字段 `q_ne_three`、`qd_big`、`split_small`、`small_le`）；`Development/AutomorphicArithmetic/CharacterBoxes/WinPairs.lean`（`winPairs`）；`Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/AdmissibleTableOfLocalBounds.lean` 与 `TheoremBOfAdmittedHypotheses.lean`（`q_ne_three`、`qd_big` 的使用处）。
