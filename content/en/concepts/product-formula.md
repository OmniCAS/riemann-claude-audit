## Statement

For a prime \(\ell\), \(\overline{\mathbb Q}_\ell\) is an algebraic closure of \(\mathbb Q_\ell\), with the absolute value \(|\cdot|_\ell\) extending \(|\ell|_\ell=\ell^{-1}\). Both \(\mathbb C\) and \(\overline{\mathbb Q}_\ell\) are algebraically closed fields of characteristic \(0\) and cardinality \(2^{\aleph_0}\), so by Lemma 4 below there are field isomorphisms between them.

**Definition 1.** A **prime place** is a pair \(\iota=(\ell,j)\) of a prime \(\ell\) and a field isomorphism \(j\colon\mathbb C\to\overline{\mathbb Q}_\ell\); we write \(\iota\mid\ell\), and \(\iota(z)=j(z)\) for \(z\in\mathbb C\), so that \(\iota\) also denotes the isomorphism. For \(z\in\mathbb C\) put \(|z|_\iota=|\iota(z)|_\ell\). The **conjugate prime place** is \(\bar\iota=(\ell,\,z\mapsto j(\bar z))\); it lies over \(\ell\) as well. The ring \(\mathcal O_\iota=\{z\in\mathbb C:|z|_\iota\le1\}\) is a valuation ring of \(\mathbb C\); for \(z\in\mathcal O_\iota\) we say that \(z\) is **integral** at \(\iota\).

\(|\cdot|_\iota\) is a non-archimedean absolute value on \(\mathbb C\) with value group \(\ell^{\mathbb Q}\): every prime place sees all algebraic numbers, not only those of a fixed number field.

**Definition 2.** Let \(y=(y_\iota)\) be a family of complex numbers indexed by the prime places, and \(c\in\mathbb R\). The family \(y\) has **height at most \(c\)**, written \(h(y)\le c\), if there are \(H\in\mathbb C^\times\), a real number \(\alpha\) and real numbers \(h_\ell\ge0\), one for each prime \(\ell\), such that

1. \(|\sigma(H)|\le e^\alpha\) for every field automorphism \(\sigma\) of \(\mathbb C\);
2. \(|Hy_\iota|_\iota\le\ell^{h_\ell}\) for every prime place \(\iota\mid\ell\);
3. \(\alpha+\sum_{\ell\in T}h_\ell\log\ell\le c\) for every finite set \(T\) of primes.

The multiplier \(H\), and so the archimedean bound, is the same for all \(\iota\), while \(y_\iota\) may vary with \(\iota\): each prime place may take its own number. Heights may be negative. “\(h(y)\le c\)” is only a notation; no number \(h(y)\) is defined.

**Lemma 3** (calculus of heights). Let \(y\), \(y'\) be families of complex numbers indexed by the prime places.

(a) If \(h(y)\le c\le c'\) and \(|y'_\iota|_\iota\le|y_\iota|_\iota\) for all \(\iota\), then \(h(y')\le c'\).

(b) If \(h(y)\le c\) and \(h(y')\le c'\), the pointwise product satisfies \(h(yy')\le c+c'\). Hence finitely many families with \(h(y^{(i)})\le c_i\) satisfy \(h\bigl(\prod_iy^{(i)}\bigr)\le\sum_ic_i\), and \(h(y^n)\le nc\).

(c) If \(h(y)\le c\le c'\), the \(N_\iota\) are positive integers prime to the prime of \(\iota\) and \(e_\iota\in\mathbb Q\), then the family \(N_\iota^{e_\iota}y_\iota\) (powers of positive reals) has height at most \(c'\).

(d) Let \(H\ne0\), a real \(\alpha\) and reals \(e_\ell\) of any sign satisfy \(|\sigma H|\le e^\alpha\) for all \(\sigma\), \(|Hy_\iota|_\iota\le e^{e_\ell}\) for all \(\iota\mid\ell\), and \(\alpha+\sum_{\ell\in T}e_\ell\le c\) for all finite sets \(T\) of primes. Then \(h(y)\le c\). In particular (\(H=1\), \(\alpha=0\)), if \(|y_\iota|_\iota\le e^{e_\ell}\) and \(\sum_{\ell\in T}e_\ell\le c\) for all finite \(T\), then \(h(y)\le c\).

(e) If \(H\ne0\) and \(|\sigma H|\le e^c\) for all \(\sigma\), then the constant family \(H^{-1}\) has height at most \(c\).

**Lemma 4** (Steinitz). Let \(K\) be a countable field, \(\Omega\) an algebraically closed field of cardinality \(2^{\aleph_0}\), and \(f\colon K\to\mathbb C\), \(g\colon K\to\Omega\) field embeddings. Then some field isomorphism \(\sigma\colon\mathbb C\to\Omega\) satisfies \(\sigma\circ f=g\). In particular, every embedding of a number field \(F\subset\mathbb C\) into \(\mathbb C\) extends to an automorphism of \(\mathbb C\), and every embedding of \(F\) into \(\overline{\mathbb Q}_\ell\) extends to an isomorphism \(\mathbb C\to\overline{\mathbb Q}_\ell\).

**Theorem 5** (product formula). If the constant family \(1\) has height at most \(c\), then \(c\ge0\).

**Corollary 6.** Let \(z\in\mathbb C^\times\), let the constant family \(z\) have height at most \(c\), and let \(|\sigma(z)|\le e^{c'}\) for every automorphism \(\sigma\) of \(\mathbb C\). Then \(-c\le c'\).

Corollary 6 generalises “a nonzero integer is at least \(1\)”: a nonzero number with controlled denominators (\(h(z)\le c\)) cannot be small at all its conjugates. Only constant families enter Corollary 6; a family that varies with \(\iota\) can have a smaller height, as an example below shows.

## Proof

*Proof of Lemma 3.* (a) Keep \(H\), \(\alpha\), \(h_\ell\). (b) Take the multiplier \(HH'\) and the numbers \(\alpha+\alpha'\) and \(h_\ell+h'_\ell\); \(|HH'y_\iota y'_\iota|_\iota=|Hy_\iota|_\iota|H'y'_\iota|_\iota\le\ell^{h_\ell+h'_\ell}\). Finite products follow by induction on the number of factors; the empty product is the constant family \(1\), of height at most \(0\) with \(H=1\). (c) Write \(e_\iota=u/w\) with \(w\ge1\) and \(\rho=N_\iota^{e_\iota}>0\). Then \(\rho^w=N_\iota^u\), and \(|N_\iota|_\iota=|N_\iota|_\ell=1\) since \(N_\iota\) is prime to \(\ell\); so \(|\rho|_\iota=1\) and \(|\rho y_\iota|_\iota=|y_\iota|_\iota\). Apply (a). (d) Take \(h_\ell=\max(e_\ell,0)/\log\ell\). Then \(|Hy_\iota|_\iota\le e^{e_\ell}\le e^{\max(e_\ell,0)}=\ell^{h_\ell}\), and for finite \(T\), \(\alpha+\sum_{\ell\in T}h_\ell\log\ell\) is \(\alpha\) plus the \(e_\ell\) with \(\ell\in T\) and \(e_\ell\ge0\), which is at most \(c\) by the hypothesis for this subset. (e) Apply (d) to \(y=H^{-1}\) with \(e_\ell=0\). \(\blacksquare\)

*Proof of Lemma 4.* Take a transcendence basis \(B\) of \(\mathbb C\) over \(f(K)\) and a transcendence basis \(B'\) of \(\Omega\) over \(g(K)\). An algebraic extension of an infinite field has the cardinality of that field, and \(f(K)(B)\) has cardinality \(\max(\aleph_0,|B|)\); so \(|B|=2^{\aleph_0}\), and likewise \(|B'|=2^{\aleph_0}\). A bijection \(B\to B'\), together with \(g\circ f^{-1}\), gives an isomorphism of purely transcendental extensions \(f(K)(B)\to g(K)(B')\). The fields \(\mathbb C\) and \(\Omega\) are algebraic closures of these two, and by the uniqueness of algebraic closures the isomorphism extends to \(\mathbb C\to\Omega\). Finally, \(\mathbb Q_\ell\) has cardinality \(2^{\aleph_0}\) (by \(\ell\)-adic expansions), and so has its algebraic closure. \(\blacksquare\)

**Lemma 7** (the product formula for \(\mathbb Q\)). For \(q\in\mathbb Q^\times\), \(\log|q|+\sum_p\log|q|_p=0\); the sum runs over the primes, and only the primes dividing the numerator or the denominator of \(q\) give non-zero terms.

*Proof.* By unique factorisation \(|q|=\prod_pp^{v_p(q)}\), while \(|q|_p=p^{-v_p(q)}\). \(\blacksquare\)

**Lemma 8** (algebraicity). If for some prime \(\ell\) there is a constant \(C\) with \(|H|_\iota\le C\) for all \(\iota\mid\ell\), then \(H\) is algebraic over \(\mathbb Q\).

*Proof.* \(\overline{\mathbb Q}_\ell\) is uncountable and its elements algebraic over \(\mathbb Q\) are countable, so some \(t\in\overline{\mathbb Q}_\ell\) is transcendental over \(\mathbb Q\). Suppose that \(H\) is transcendental. For each \(k\ge0\), \(\ell^{-k}t\) is transcendental too, and the field isomorphism \(\mathbb Q(H)\to\mathbb Q(\ell^{-k}t)\), \(H\mapsto\ell^{-k}t\), extends by Lemma 4 (with \(K=\mathbb Q(X)\)) to some \(\iota\colon\mathbb C\to\overline{\mathbb Q}_\ell\). Then \(|H|_\iota=\ell^k|t|_\ell\), unbounded in \(k\), a contradiction. \(\blacksquare\)

**Lemma 9** (a bound for the norm from the conjugates). Let \(H\) be algebraic, \(F=\mathbb Q(H)\), \(n=[F:\mathbb Q]\) and \(q=N_{F/\mathbb Q}(H)\). Let \(\Omega\) be \(\mathbb C\) or some \(\overline{\mathbb Q}_\ell\), with its absolute value. If \(|\iota(H)|\le e^{\mu}\) for every field isomorphism \(\iota\colon\mathbb C\to\Omega\), then \(|q|\le e^{n\mu}\); for \(\Omega=\overline{\mathbb Q}_\ell\) the left side is the \(\ell\)-adic absolute value of the rational number \(q\).

*Proof.* \(q=\prod_\tau\tau(H)\), the product over the \(n\) embeddings \(\tau\) of \(F\) into \(\Omega\). By Lemma 4 each \(\tau\) is the restriction to \(F\) of an isomorphism \(\iota\colon\mathbb C\to\Omega\), so each factor is at most \(e^{\mu}\). \(\blacksquare\)

*Proof of Theorem 5.* Let \(H\), \(\alpha\), \(h_\ell\) witness \(h(1)\le c\). By condition 2, \(|H|_\iota\le\ell^{h_\ell}\) for all \(\iota\mid\ell\); for \(\ell=2\) the bound does not depend on \(\iota\), so \(H\) is algebraic by Lemma 8. Let \(n=[\mathbb Q(H):\mathbb Q]\ge1\) and \(q=N_{\mathbb Q(H)/\mathbb Q}(H)\), which lies in \(\mathbb Q^\times\) since \(H\ne0\). Lemma 9 with \(\Omega=\mathbb C\) and condition 1 gives \(\log|q|\le n\alpha\), and with \(\Omega=\overline{\mathbb Q}_\ell\) and condition 2 it gives \(\log|q|_\ell\le nh_\ell\log\ell\). Let \(T\) be the set of primes dividing the numerator or the denominator of \(q\). By Lemma 7 and condition 3,
\[
0=\log|q|+\sum_{\ell\in T}\log|q|_\ell\le n\Bigl(\alpha+\sum_{\ell\in T}h_\ell\log\ell\Bigr)\le nc ,
\]
so \(c\ge0\). \(\blacksquare\)

*Proof of Corollary 6.* By Lemma 3 (e) with \(H=z\), the constant family \(z^{-1}\) has height at most \(c'\); by Lemma 3 (b), the constant family \(z^{-1}\cdot z=1\) has height at most \(c'+c\). By Theorem 5, \(c+c'\ge0\). \(\blacksquare\)

For the number field \(F=\mathbb Q(H)\), the embeddings of \(F\) into \(\overline{\mathbb Q}_\ell\) fall into groups, one for each prime ideal \(\mathfrak p\) of \(F\) above \(\ell\), with \(e_{\mathfrak p}f_{\mathfrak p}\) embeddings in each; so the product in Lemma 9 is the product of the local norms at the \(\mathfrak p\), and the proof of Theorem 5 is the product formula for number fields ([[places-completions]]; Lemma 4 of [[gram-determinant-squeeze]]) written with prime places as indices.

## Examples

*Constant rational families.* For \(q\in\mathbb Q^\times\), \(H=q^{-1}\), \(\alpha=-\log|q|\) and \(h_\ell=0\) show that the constant family \(q\) has height at most \(-\log|q|\); by Corollary 6 (with \(c'=\log|q|\)) no smaller \(c\) works. So \(12\) has height at most \(-\log12\) and \(1/12\) has height at most \(\log12\): divisibility lowers the height and denominators raise it. For a nonzero integer \(z\), \(H=1\) gives \(h(z)\le0\), and Corollary 6 gives \(|z|\ge1\).

*A Gaussian integer.* Let \(z=2+i\). An automorphism of \(\mathbb C\) maps \(i\) to \(\pm i\), so \(|\sigma(z)|=\sqrt5\). With \(H=z\), the constant family \(z^{-1}\) has height at most \(\tfrac12\log5\); Corollary 6 for \(z^{-1}\) (with \(|\sigma(z^{-1})|=5^{-1/2}\)) shows that no smaller bound holds.

*A family that varies with the place.* The polynomial \(X^2+1\) has two roots in \(\mathbb Z_5\), congruent to \(2\) and \(3\) modulo \(5\). So for \(\iota\mid5\), \(\iota(i)\) is congruent to \(2\) or \(3\) modulo \(5\). The numbers \(\iota(2+i)\) and \(\iota(2-i)\) have product \(5\) and sum \(4\), a unit, so exactly one of them has absolute value \(1/5\) and the other is a unit. Let \(y_\iota=(2+i)^{-1}\) if \(2+i\) is a unit at \(\iota\), and \(y_\iota=(2-i)^{-1}\) otherwise; for \(\ell\ne5\) both \(2\pm i\) are units at \(\ell\), and we take \(y_\iota=(2+i)^{-1}\). Then \(|y_\iota|_\iota=1\) for all \(\iota\), and Lemma 3 (d) (with \(H=1\), \(e_\ell=0\)) gives \(h(y)\le0\), less than the \(\tfrac12\log5\) that each of the constant families \((2\pm i)^{-1}\) needs. Corollary 6 does not apply to \(y\), which is not constant.

## Role in this problem

The lower bound of Theorem C comes from Corollary 6, applied to one constant family: the Gram determinant \(\operatorname{Gram}(1)\) of the untwisted lifts of a basis. At each prime place \(\iota\), \(\operatorname{Gram}(1)\) is written as the product of the Gram determinant for a twist \(\xi_\iota\) chosen for \(\iota\), the ratio \(Z(1)/Z(\xi_\iota)\) and further factors; the heights of the factors add by Lemma 3, so the constant family \(\operatorname{Gram}(1)\) has controlled height, while its conjugates are controlled by the covolume ([[twist-for-each-prime]]). This is why Definition 2 lets \(y_\iota\) vary with \(\iota\) but keeps the multiplier \(H\) fixed: each prime may read valuations through its own twist, and the archimedean size is read once. The height of the ratios \(Z(1)/Z(\xi_\iota)\) is estimated in the proof of Theorem C ([[proof-of-theorem-c]]).

## Sources

- Lean, compared at commit `72fead10`, file `New/Reduction/Lattices/Heights.lean`: `New.PrimePadicIso` (Definition 1; the conjugate `New.PrimePadicIso.conj` and the valuation ring `New.PrimePadicIso.integers` are in `New/Reduction/Lattices/TwistedLattice.lean`); `New.HeightLe` (Definition 2); `New.HeightLe.mono` (Lemma 3 (a)), `New.HeightLe.mul`, `New.HeightLe.prod`, `New.HeightLe.pow` ((b)), `New.HeightLe.rpow_mul` ((c)), `New.HeightLe.of_mul_le` and `New.HeightLe.of_le` ((d)), `New.HeightLe.inv_const` ((e)); `New.log_product_formula` (Lemma 7, with the sum over the primes below a bound exceeding the numerator and the denominator of \(q\)); `New.HeightLe.norm_algebraMap_norm_gen_le` (Lemma 9); `New.HeightLe.nonneg_of_one` (Theorem 5); `New.HeightLe.neg_le_of_norm_map_le` (Corollary 6). The \(\overline{\mathbb Q}_\ell\) of the code is `PadicAlgCl ℓ`, the algebraic closure, not its completion, with the norm extending the \(\ell\)-adic norm.
- Lemmas 4 and 8: `New.exists_ringEquiv_extend` (in `Lib/General/Geometry/GaloisCovers.lean`, stated for countable rings and injective maps), `New.mk_complex_eq_mk_padicAlgCl` (\(\mathbb C\) and \(\overline{\mathbb Q}_\ell\) have the same cardinality, in `Lib/PadicHodge/PeriodRings/Ainf.lean`), `New.isAlgebraic_of_norm_complexToCp_le` (in `Lib/General/NumberTheory/PadicLimitsValuation.lean`; the code takes a transcendental element of large norm from the density of the transcendental elements in \(\overline{\mathbb Q}_\ell\), the text above uses \(\ell^{-k}t\) as Liu does).
- Liu, *The Rhythm of Primes*, §7.1, Definitions 7.1 and 7.2, Lemma 7.3 and Proposition 7.4, p. 24; the proofs above follow it.
- Related work: É. Gaudron, *Pentes des fibrés vectoriels adéliques sur un corps global*, Rend. Sem. Mat. Univ. Padova 119 (2008); E. Bombieri and W. Gubler, *Heights in Diophantine Geometry*, Cambridge University Press (2006), Chapter 1; J. Neukirch, *Algebraic Number Theory*, Springer (1999) (the product formula); E. Steinitz, *Algebraische Theorie der Körper*, J. reine angew. Math. 137 (1910) (algebraically closed fields classified by characteristic and transcendence degree).
