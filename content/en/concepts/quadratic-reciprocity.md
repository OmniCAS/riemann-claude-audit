## Statement

Theorem (quadratic reciprocity). Let \(p\neq q\) be odd primes and \((\cdot/p)\) the [[legendre-jacobi-symbol|Legendre symbol]]. Then
\[
\Bigl(\frac pq\Bigr)\Bigl(\frac qp\Bigr)=(-1)^{\frac{p-1}2\cdot\frac{q-1}2},
\]
and there are two supplementary laws,
\[
\Bigl(\frac{-1}p\Bigr)=(-1)^{\frac{p-1}2},\qquad\Bigl(\frac 2p\Bigr)=(-1)^{\frac{p^2-1}8}.
\]
With \(p^*=(-1)^{(p-1)/2}p\), the first identity is equivalent to \((q/p)=(p^*/q)\).

Corollary. Let \(d\equiv3\pmod4\) be prime and \(\ell\neq d\) an odd prime. Then \((\ell/d)=(-d/\ell)\). Hence an odd prime \(\ell\neq d\) is inert in the imaginary quadratic field \(\mathbb Q(\sqrt{-d})\) if and only if \(\ell\) is a non-square modulo \(d\); if \(d\equiv7\pmod8\), the prime \(2\) splits in it.

Proof of the corollary: by the first supplementary law and reciprocity (\(d\equiv3\pmod4\)), \((-d/\ell)=(-1)^{(\ell-1)/2}(d/\ell)=(-1)^{(\ell-1)/2}\cdot(-1)^{(\ell-1)/2}(\ell/d)=(\ell/d)\). A prime splits, is inert or ramifies in a quadratic field according as the Kronecker symbol \(\chi_{-d}\) takes the value \(1,-1,0\) ([[quadratic-character-field]]); and \(\chi_{-d}(\ell)=(-d/\ell)\), while \(\chi_{-d}(2)=1\) if and only if \(-d\equiv1\pmod8\).

## Proof

Let \(\zeta=e^{2\pi i/p}\) and let \(g=\sum_{a\bmod p}(a/p)\zeta^a\) be the quadratic [[gauss-sum|Gauss sum]]; we know \(g^2=p^*\). In the ring \(R=\mathbb Z[\zeta]/q\mathbb Z[\zeta]\) the map \(x\mapsto x^q\) is a ring homomorphism, so
\[
g^q\equiv\sum_a\Bigl(\frac ap\Bigr)\zeta^{aq}=\Bigl(\frac qp\Bigr)\sum_a\Bigl(\frac{aq}p\Bigr)\zeta^{aq}=\Bigl(\frac qp\Bigr)g\pmod q .
\]
Multiply both sides by \(g\): the left side is \(g^{q+1}=p^*\,(p^*)^{(q-1)/2}\equiv p^*\,(p^*/q)\pmod q\) (Euler's criterion), the right side is \((q/p)\,p^*\). The number \(p^*\) is invertible modulo \(q\); \(\mathbb Z[\zeta]\) is a free \(\mathbb Z\)-module with basis \(1,\zeta,\dots,\zeta^{p-2}\), so \(\mathbb Z\cap q\mathbb Z[\zeta]=q\mathbb Z\); and \(\pm1\) are distinct modulo the odd number \(q\). Hence \((q/p)=(p^*/q)\). Finally \((p^*/q)=(-1/q)^{(p-1)/2}(p/q)\), and the first supplementary law is Euler's criterion for \(a=-1\).

The second supplementary law follows in the same way with \(\tau=\zeta_8+\zeta_8^{-1}\), \(\tau^2=2\): in \(\mathbb Z[\zeta_8]/p\) we have \(\tau^p\equiv\zeta_8^p+\zeta_8^{-p}\), which equals \(\tau\) for \(p\equiv\pm1\pmod8\) and \(-\tau\) for \(p\equiv\pm3\pmod8\); on the other hand \(\tau^p=\tau\cdot2^{(p-1)/2}\equiv(2/p)\,\tau\). Multiply by \(\tau\) and compare. ∎

## Examples

The host field asks for auxiliary primes with \(q\equiv3\pmod8\), \(d\equiv7\pmod{16}\) and \((-d/q)=1\); the pairs the route actually chooses satisfy the stronger \(q\mid d+1\). The smallest illustration is \(q=3\), \(d=23\): \(23\equiv7\pmod{16}\) and \(3\mid24\). By the corollary, \((2/23)=1\) because \(23\equiv7\pmod8\), and \((3/23)=(-23/3)=1\) because \(-23\equiv1\pmod3\). So \(2\) and \(3\) both split in \(\mathbb Q(\sqrt{-23})\), in agreement with the direct computation on [[quadratic-fields]]. The non-zero squares modulo \(23\) are \(1,2,3,4,6,8,9,12,13,16,18\), so \(5,7,11,17,19\) are inert in \(\mathbb Q(\sqrt{-23})\). Checking one by reciprocity: \(7\) and \(23\) are both \(\equiv3\pmod4\), so \((7/23)=-(23/7)=-(2/7)=-1\).

An example with \(q>3\) is \(q=11\), \(d=263\): \(263=16\cdot16+7\) and \(264=2^3\cdot3\cdot11\). Then \(-263\equiv1\) modulo \(3\) and modulo \(11\), so \((3/263)=(11/263)=1\), and \((2/263)=1\); whereas \((5/263)=(-263/5)=(2/5)=-1\), and \(5\) is inert. The condition \(q\mid d+1\) is stronger than \((-d/q)=1\): the latter asks only that \(-d\) be some square modulo \(q\), the former that \(-d\equiv1\pmod q\), so that the symbol in the corollary equals \(1\) with no computation.

## Role in this problem

[[inert-prime-identity|The inert-prime identity]] works over \(\mathbb Q(\sqrt{-d})\), with \(d>3\) a prime \(\equiv3\pmod4\). By the corollary its quadratic character is \((\cdot/d)\), and the coefficient \(1-\chi(p^i)\) is \(2\) when \(p\) is inert and \(i\) is odd. Several of the congruence conditions on the auxiliary primes are there for the corollary: \(d\equiv7\pmod8\) gives \((2/d)=1\) and \(q\mid d+1\) gives \((q/d)=1\); the choice of \(d\) also asks \(d\equiv-1\) modulo every odd prime up to \(z=Y^{\varepsilon/5}\) (\(Y\) the scale of the window, \(\varepsilon\) a fixed small parameter), so the symbols of these small primes equal \(1\) too. So \(2\), \(q\) and these small primes split in \(\mathbb Q(\sqrt{-d})\) and do not occur in the sum over inert primes, and the symbols \((s/d)\) of integers \(s\) built from them are fixed ([[host]], [[jacobi-sums-over-primes]]). In the choice of the auxiliary prime \(q\), reciprocity is used the other way round, to move \(q\) from the denominator to the numerator: \((s/q)\) becomes the value at \(q\) of a Dirichlet character ([[legendre-jacobi-symbol]]), which uses \((2/q)=-1\) from \(q\equiv3\pmod8\). The remaining congruence conditions serve other purposes; for instance \(q\equiv d\equiv3\pmod4\) gives \(\sqrt{-q}\in\mathbb Q(\zeta_q)\) and \(\sqrt{-d}\in\mathbb Q(\zeta_d)\), so the host field contains both square roots ([[definite-unitary-groups]]).

## Sources

- Ireland–Rosen 1990 (quadratic reciprocity and the supplementary laws, the proof with Gauss sums); Serre 1973 (another write-up of the same proof).
- paper-adriazola-route §8.10, proof of Proposition 8.11 (\(d\equiv7\pmod8\) and \(d\equiv-1\pmod p\) give \((2/d)=(p/d)=1\)).
- Mathlib: `legendreSym.quadratic_reciprocity`, `legendreSym.at_neg_one`, `legendreSym.at_two`.
- alpoge-lean-archive: `src/Development/AutomorphicArithmetic/CharacterBoxes/ExistsPageN.lean` (`WinPair`: \(q\equiv3\pmod8\), \(d\equiv7\pmod{16}\), \(q\mid d+1\), small odd primes dividing \(d+1\)); `src/Development/AbelianVarietyTheory/Proofs/IwasawaDecomposition/ExistsPrimeSevenModSixteenGood.lean` (`kronSym_eq_one_of_dvd`, `kronSym_two_eq_one`); `src/Formalism/FrobeniusOrbits/Statement.lean` (`HostHyp`).
