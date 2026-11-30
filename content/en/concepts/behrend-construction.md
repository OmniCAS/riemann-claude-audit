## Statement

**Theorem (Behrend).** There is a constant \(c>0\) such that for every \(N\ge2\) the set \(\{1,\dots,N\}\) contains a subset \(A\) without three-term arithmetic progressions with
\[
|A|\ \ge\ N\exp\bigl(-c\sqrt{\log N}\bigr).
\]
One can take \(c=2\sqrt{2\log2}+o(1)\approx2.35\). Having no three-term progression means that \(x+z=2y\) with \(x,y,z\in A\) has only the trivial solutions \(x=y=z\).

## Proof

Take integers \(d\ge2\) and \(M\ge1\). For \(v=(v_0,\dots,v_{d-1})\in\{0,\dots,M-1\}^d\) put \(s(v)=\sum_iv_i(2M)^i<(2M)^d\). Since \(v_i+w_i<2M\), the sum \(s(v)+s(w)\) involves no carries, so \(s(u)+s(w)=2s(v)\) implies \(u+w=2v\) coordinatewise. \(|v|^2=\sum v_i^2\) takes at most \(d(M-1)^2+1\le dM^2\) values, so some sphere \(|v|^2=r\) contains at least \(M^d/(dM^2)\) lattice points; let \(A\) be their image (shifted by \(1\) into \(\{1,\dots,(2M)^d\}\)). If \(u+w=2v\) with \(|u|=|v|=|w|\), then \(|v|^2=|(u+w)/2|^2\le\tfrac12(|u|^2+|w|^2)\) with equality only for \(u=w\), so \(u=v=w\): \(A\) has no three-term progression. Given \(N\), take \(d\approx\sqrt{2\log N/\log2}\) and \(M=\lfloor N^{1/d}/2\rfloor\); then \((2M)^d\le N\) and
\[
|A|\ \ge\ \frac{M^{d-2}}d\ \ge\ N\exp\Bigl(-\frac{2\log N}{d}-d\log2-O(\log\log N)\Bigr)=N\exp\bigl(-(2\sqrt{2\log2}+o(1))\sqrt{\log N}\bigr).
\]

## Examples

\(d=3\), \(M=3\): coordinates \(0,1,2\), base \(6\). The sphere \(|v|^2=5\) carries the six permutations of \((0,1,2)\), with image \(\{8,13,38,48,73,78\}\subset[0,215]\). The halves of the pairwise sums, \(28,23,43,58,63,\dots\), are not in the set, so it contains no three-term progression. The advantage of the construction appears only for large \(N\): as \(N\to\infty\), \(|A|/N\) decreases more slowly than any negative power of \(N\).

## Role in this problem

The proof of the one-sided bound chooses a sparse set of \(b\)-places among the infinite places of the field \(E\): for primes \(\ell\le kt\) and \(0<i<j<l_0\), no three \(b\)-places have the form \(\sigma\), \(\pm\ell^i\sigma\), \(\pm\ell^j\sigma\) ([[sizes-of-data]]). The places are taken of the form \(-g^e\) with \(g=1+3l_0q_0\), and the exponents \(e\) come from a strengthened form of the construction above: the digits are taken in base \(BH\), so that all weighted means \((\alpha+\alpha')e_2\equiv\alpha e_1+\alpha'e_3\) with total weight at most \(B\) are avoided at once, not only \(x+z=2y\); the proof is still the strict convexity of the sphere ([[existence-of-data]], Lemma 1 and Proposition 2). Sparseness is then used for the sharpness of the divisibility bound ([[bound-attained]]) and for the local loss above \(\ell\) ([[local-loss]]). The file of the code that uses the construction is named in the sources.

## Sources

- Behrend 1946 (*Proc. Nat. Acad. Sci. USA* 32); Salem–Spencer 1942 (an earlier, weaker construction). The constant \(2\sqrt{2\log2}\): the standard computation, see Tao–Vu 2006 (*Additive Combinatorics*).
- The strengthened form for several equations at once: Shapira, *Behrend-type constructions for sets of linear equations*, Acta Arith. 2006; compare Alon–Shapira 2006, Lemma 4.1.
- Lean, commit `72fead10`: the construction is used in `grh/src/New/Reduction/Data/Existence.lean`, where `New.exists_three_term_free` is the strengthened form (with Mathlib's `Behrend.exists_large_sphere`, `Behrend.sphere` and `Behrend.map`), `New.eq_of_add_mul_eq_of_sum_sq_eq` is the strict convexity of the sphere, and `New.Parameters.exists_large_isSparse` and `New.Parameters.exists_isSparse` build the sparse \(b\)-places from it.
- Liu, *The Rhythm of Primes*, §8.3, Lemma 8.5 (p. 30).
