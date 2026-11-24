## 陈述

定理 1（素数阶乘的界）。对每个实数 \(z\ge1\)，\(\prod_{p\le z}p\le4^z\)。

定理 2（中国剩余定理）。若 \(m_1,\dots,m_k\) 两两互素，则对任意整数 \(r_1,\dots,r_k\)，同余组 \(a\equiv r_i\pmod{m_i}\)（\(1\le i\le k\)）恰有一个模 \(m_1\cdots m_k\) 的解。

推论 3（第二阶段的剩余类）。设 \(z\ge3\)，\(q>z\) 是奇素数，
\[
m_0=16\,q\prod_{3\le p\le z}p .
\]
则存在唯一的类 \(a_0\bmod m_0\)，使 \(a_0\equiv7\pmod{16}\)，并且 \(a_0\equiv-1\) 模 \(q\) 与模每个奇素数 \(p\le z\)。这个类与 \(m_0\) 互素；整数 \(d\) 落在这个类中，当且仅当 \(d\equiv7\pmod{16}\) 并且 \(q\prod_{3\le p\le z}p\) 整除 \(d+1\)。此外
\[
\log m_0\le\log16+\log q+z\log4 ,
\]
所以 \(\log q\le z\) 且 \(z\ge2\) 时 \(\log m_0\le4z\)。

## 证明

定理 1 对整数 \(z=n\) 证明即可，对 \(n\) 归纳。\(n\le2\) 时直接验证；\(n>2\) 为偶数时 \(n\) 不是素数，归结为 \(n-1\)。设 \(n=2m+1\)。区间 \((m+1,2m+1]\) 中的每个素数都整除二项式系数 \(\binom{2m+1}m\)，而 \(2\binom{2m+1}m\le\binom{2m+1}m+\binom{2m+1}{m+1}\le2^{2m+1}\)，所以这些素数之积不超过 \(4^m\)。由归纳假设，不超过 \(m+1\) 的素数之积不超过 \(4^{m+1}\)，两者相乘得 \(4^{2m+1}\)。

定理 2 是标准的：映射 \(\mathbb Z/m_1\cdots m_k\to\prod\mathbb Z/m_i\) 是单射（一个数被每个 \(m_i\) 整除就被它们的积整除），两边元素个数相同。

推论 3。\(16\)、\(q\) 与 \(3\le p\le z\) 的素数两两互素，由定理 2 得到唯一的 \(a_0\)。它模 \(16\) 是奇数，模 \(q\) 与模各个 \(p\) 是 \(-1\)，所以与 \(m_0\) 互素。\(d\equiv-1\) 模这些两两互素的奇数，等价于它们的积整除 \(d+1\)。最后，由定理 1，\(\prod_{3\le p\le z}p\le4^z\)，取对数即得 \(\log m_0\) 的界；当 \(\log q\le z\)、\(z\ge2\) 时，\(\log16+z+z\log4\le4z\)。

## 例子

取 \(z=5\)、\(q=19\)：\(m_0=16\cdot19\cdot3\cdot5=4560\)。\(a_0=2279\)：\(2279=16\cdot142+7\)，而 \(2280=2^3\cdot3\cdot5\cdot19\)，所以 \(2279\) 模 \(3\)、\(5\)、\(19\) 都是 \(-1\)。这个类中落在 \((e^{10},e^{20}]\) 里的第一个素数是 \(d=43319\)，\(d+1=2^3\cdot3\cdot5\cdot19^2\)。素数阶乘：\(\prod_{p\le5}p=30\le4^5=1024\)。

取 \(z=7\)、\(q=43\)：\(m_0=16\cdot43\cdot105=72240\)，\(\log m_0\approx11.19\le4z=28\)。

## 在本问题中的作用

推论 3 是第二个辅助素数 \(d\) 所在的算术级数：在[[existence-of-good-pairs]]的第二阶段，\(d\) 从模 \(m_0\) 的类 \(a_0\) 中、大小为 \(\log d\approx z'=z(\log Y)^2\) 的素数里选取。\(\log m_0\le4z\) 远小于 \(\log d\)，这个比例使大模数的算术级数素数定理（[[dev-pnt-relative-error]]）可以用于模数 \(m_0s\)。这些同余正是[[window-pair]]的条件 \(q\mid d+1\) 与“每个奇素数 \(p\le z\) 都整除 \(d+1\)”，它们使 \(2\)、\(q\) 与所有不超过 \(z\) 的奇素数在 \(\mathbb Q(\sqrt{-d})\) 中分裂。

## 出处

- Hardy–Wright 2008（素数阶乘的界与中国剩余定理）。
- paper-adriazola-route §8.10（第二阶段的模数 \(m_0\) 与类 \(a_0\)）；paper-rubinstein-zeta §III.1，Theorem III.1.1 的证明 Step 7。
- Mathlib：`primorial_le_4_pow`，`Nat.chineseRemainder`。
- alpoge-lean-archive：`Development/AutomorphicArithmetic/MeanSquareBounds/LogOddM.lean`（`log_oddM`）；`Development/AutomorphicArithmetic/MeanSquareBounds/ExistsCoprimePrimePairSetSecondEqPPset.lean`（中国剩余定理这一步）；`Formalism/GL3MeanSquares/SecondEstimateOfIntervalHypothesis.lean`（`oddM`）。
