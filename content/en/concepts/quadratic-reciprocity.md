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

\(d=23\). Since \(23\equiv7\pmod8\), the second supplementary law gives \((2/23)=1\); and \((3/23)=(-23/3)=(1/3)=1\) because \(-23\equiv1\pmod3\). So \(2\) and \(3\) both split in \(\mathbb Q(\sqrt{-23})\), in agreement with the direct computation on [[quadratic-fields]]. The non-zero squares modulo \(23\) are \(1,2,3,4,6,8,9,12,13,16,18\), so \(5,7,11,17,19\) are inert in \(\mathbb Q(\sqrt{-23})\). Checking one by reciprocity: \(7\) and \(23\) are both \(\equiv3\pmod4\), so \((7/23)=-(23/7)=-(2/7)=-1\).

The smallest parameters of the proof route. Take \(q_0=18480=2^4\cdot3\cdot5\cdot7\cdot11\). The least prime with \(d\equiv q_0/2-1=9239\pmod{q_0}\) is \(d=9239\), and \(d+1=9240=2^3\cdot3\cdot5\cdot7\cdot11\). For an odd prime \(p\mid q_0\) the corollary gives \((p/d)=(-d/p)=(1/p)=1\), since \(-d\equiv1\pmod p\); and \(d\equiv7\pmod8\), so \((2/d)=1\). Thus \(2,3,5,7,11\) all split in \(\mathbb Q(\sqrt{-9239})\). Going further: \(9239=13\cdot710+9\), and \(-9239\equiv4\pmod{13}\) is a square, so \(13\) splits; \(9239\equiv8\pmod{17}\) and \(-8\equiv9=3^2\pmod{17}\), so \(17\) splits too; \(9239\equiv5\pmod{19}\), and \(-5\equiv14\) is not a square modulo \(19\) (the non-zero squares modulo \(19\) are \(1,4,5,6,7,9,11,16,17\)), so \(19\) is inert, the least non-split prime. A check by reciprocity: \(19\) and \(9239\) are both \(\equiv3\pmod4\), so \((19/9239)=-(9239/19)=-(5/19)=-(19/5)=-(4/5)=-1\).

## Role in this problem

The main line uses reciprocity in three places. First, the quadratic character of \(K=\mathbb Q(\sqrt{-d})\) is \((\cdot/d)\): by the corollary, an odd prime \(p\neq d\) splits in \(K\) if and only if \((p/d)=1\); by the second supplementary law \((2/d)=1\) for \(d\equiv7\pmod8\), so every non-split prime is odd. The form used in the proof is the action of Frobenius on \(\sqrt{-d}\): in a ring of characteristic \(p\), \((\sqrt{-d})^p=(-d)^{(p-1)/2}\sqrt{-d}=(p/d)\sqrt{-d}\) (Euler's criterion and the corollary), and the decomposition of primes in \(K\) and in \(E=K(\zeta)\) is read off from this ([[quadratic-fields]], [[prime-decomposition-e]]). Second, every prime dividing \(q_1\) splits in \(K\): these primes divide \(q_0\), and \(d+1\) is an odd multiple of \(q_0/2\), so \(-d\equiv1\pmod p\) for every odd prime \(p\mid q_0\), as in the example above; hence every non-split prime (that is, every inert prime and \(d\)) is at least \(13\) ([[sizes-of-data]]). Third, the choice of \(d\) averages over the quadratic twists \(\psi\cdot(\cdot/d)\); reciprocity writes the coefficient \((n/d)\) as \((-d/n^\circ)\), with \(n^\circ\) the odd part of \(n\), a Jacobi symbol in the variable \(d\), so that the sum over \(d\) becomes a character sum ([[choice-of-d]]).

## Sources

- Ireland–Rosen 1990 (quadratic reciprocity and the supplementary laws, the proof by Gauss sums); Serre 1973 (another write-up of the same proof).
- Mathlib: `legendreSym.quadratic_reciprocity`, `legendreSym.at_neg_one`, `legendreSym.at_two`, `jacobiSym.quadratic_reciprocity'`, `jacobiSym.mod_right'`.
- Lean, compared at commit `72fead10`: `New.QuadField.chiK_two` (the second supplementary law) and `New.QuadField.chiK_eq_pow_of_sq_eq_neg` (Euler's criterion and reciprocity: \((p/d)\) is the \((p-1)\)-th power of a square root of \(-d\)), which give `New.QuadField.eq_map_betaK_pow_iff` and `New.QuadField.q_eq_iff_chiK_ne_neg_one`, in `Lib/General/NumberTheory/ImaginaryQuadraticField.lean`; `New.Parameters.forall_map_galOfPlaceInt_eq_pow_iff` (in `New/Derivatives/Field/PrimeDecomposition.lean`); `New.Parameters.chiK_eq_one_of_dvd` (in `New/Reduction/Data/FieldsAndPlaces.lean`; the code gets \((p/d)=(p/(4p-1))=1\) from \(d\equiv-1\pmod{4p}\) and the fact that the Jacobi symbol depends on its denominator only modulo \(4p\) (`jacobiSym.mod_right'`, a consequence of reciprocity)); `New.legendreSym_eq_jacobiSym_ordCompl` (in `Lib/Analytic/QuadraticTwist.lean`).
- Liu, *The Rhythm of Primes*, §8.1, proof of Lemma 8.2, p. 29; §10.2, proof of Lemma 10.4, p. 41; Appendix B, Lemma B.13, p. 462.
