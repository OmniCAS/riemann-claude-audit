## Statement

Theorem 1 (the primorial bound). For every real \(z\ge1\), \(\prod_{p\le z}p\le4^z\).

Theorem 2 (the Chinese remainder theorem). If \(m_1,\dots,m_k\) are pairwise coprime, then for any integers \(r_1,\dots,r_k\) the system \(a\equiv r_i\pmod{m_i}\) (\(1\le i\le k\)) has exactly one solution modulo \(m_1\cdots m_k\).

Corollary 3 (the residue class of the second stage). Let \(z\ge3\), let \(q>z\) be an odd prime, and
\[
m_0=16\,q\prod_{3\le p\le z}p .
\]
There is a unique class \(a_0\bmod m_0\) with \(a_0\equiv7\pmod{16}\) and \(a_0\equiv-1\) modulo \(q\) and modulo every odd prime \(p\le z\). This class is prime to \(m_0\), and an integer \(d\) lies in it exactly when \(d\equiv7\pmod{16}\) and \(q\prod_{3\le p\le z}p\) divides \(d+1\). Moreover
\[
\log m_0\le\log16+\log q+z\log4 ,
\]
so \(\log m_0\le4z\) when \(\log q\le z\) and \(z\ge2\).

## Proof

It suffices to prove Theorem 1 for integers \(z=n\), by induction on \(n\). For \(n\le2\) check directly; for even \(n>2\), \(n\) is not prime and the claim reduces to \(n-1\). Let \(n=2m+1\). Every prime in \((m+1,2m+1]\) divides the binomial coefficient \(\binom{2m+1}m\), and \(2\binom{2m+1}m\le\binom{2m+1}m+\binom{2m+1}{m+1}\le2^{2m+1}\), so the product of these primes is at most \(4^m\). By the induction hypothesis the product of the primes up to \(m+1\) is at most \(4^{m+1}\); multiplying gives \(4^{2m+1}\).

Theorem 2 is standard: the map \(\mathbb Z/m_1\cdots m_k\to\prod\mathbb Z/m_i\) is injective (a number divisible by every \(m_i\) is divisible by their product), and both sides have the same number of elements.

Corollary 3. The numbers \(16\), \(q\) and the primes \(3\le p\le z\) are pairwise coprime, and Theorem 2 gives a unique \(a_0\). It is odd modulo \(16\) and is \(-1\) modulo \(q\) and each \(p\), hence prime to \(m_0\). Being \(-1\) modulo pairwise coprime odd numbers is the same as their product dividing \(d+1\). Finally, Theorem 1 gives \(\prod_{3\le p\le z}p\le4^z\), and taking logarithms gives the bound for \(\log m_0\); when \(\log q\le z\) and \(z\ge2\), \(\log16+z+z\log4\le4z\).

## Example

Take \(z=5\) and \(q=19\): \(m_0=16\cdot19\cdot3\cdot5=4560\) and \(a_0=2279\), since \(2279=16\cdot142+7\) and \(2280=2^3\cdot3\cdot5\cdot19\), so \(2279\) is \(-1\) modulo \(3\), \(5\) and \(19\). The first prime of this class in \((e^{10},e^{20}]\) is \(d=43319\), with \(d+1=2^3\cdot3\cdot5\cdot19^2\). The primorial: \(\prod_{p\le5}p=30\le4^5=1024\).

Take \(z=7\) and \(q=43\): \(m_0=16\cdot43\cdot105=72240\) and \(\log m_0\approx11.19\le4z=28\).

## Role in this problem

Corollary 3 is the arithmetic progression of the second auxiliary prime \(d\): in the second stage of [[existence-of-good-pairs]], \(d\) is chosen from the class \(a_0\) modulo \(m_0\), among primes of size \(\log d\approx z'=z(\log Y)^2\). The bound \(\log m_0\le4z\) is far smaller than \(\log d\), and this ratio is what allows the prime number theorem in progressions to large moduli ([[dev-pnt-relative-error]]) for the moduli \(m_0s\). The congruences are exactly the conditions \(q\mid d+1\) and "every odd prime \(p\le z\) divides \(d+1\)" of [[window-pair]], which make \(2\), \(q\) and all odd primes up to \(z\) split in \(\mathbb Q(\sqrt{-d})\).

## Sources

- Hardy–Wright 2008 (the primorial bound and the Chinese remainder theorem).
- paper-adriazola-route §8.10 (the modulus \(m_0\) and the class \(a_0\) of the second stage); paper-rubinstein-zeta §III.1, Step 7 of the proof of Theorem III.1.1.
- Mathlib: `primorial_le_4_pow`, `Nat.chineseRemainder`.
- alpoge-lean-archive: `Development/AutomorphicArithmetic/MeanSquareBounds/LogOddM.lean` (`log_oddM`); `Development/AutomorphicArithmetic/MeanSquareBounds/ExistsCoprimePrimePairSetSecondEqPPset.lean` (the Chinese remainder step); `Formalism/GL3MeanSquares/SecondEstimateOfIntervalHypothesis.lean` (`oddM`).
