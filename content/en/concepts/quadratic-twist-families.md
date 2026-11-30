## Content

For an odd integer \(m\ge1\) and an integer \(v\), \((v/m)\) is the Jacobi symbol ([[legendre-jacobi-symbol]]). For fixed \(m\), \(v\mapsto(v/m)\) is a Dirichlet character modulo \(m\), and the symbol is multiplicative in \(m\): \((v/m)(v/m')=(v/mm')\).

Fix complex coefficients \(c_n\), finitely many non-zero and supported on odd \(n\), and consider the family of sums
\[
S_v=\sum_nc_n\Bigl(\frac vn\Bigr),\qquad1\le v\le V .
\]
As \(v\) varies, the symbols \((v/n)\) for different squarefree \(n\) behave like independent random signs. The mean of \(|S_v|^2\) therefore keeps only the "diagonal", the pairs \((n,n')\) with \(nn'\) a perfect square; the other pairs cancel in the average over \(v\). This is the principle of the mean square over a **family of quadratic twists**: \(S_v\) is the twist of the sequence \(c\) by a quadratic character, and the square-root cancellation comes from the average over the family, not from information on the zeros of a single L-function.

**Proposition 1.** Let \(V\ge1\) and let \(c_n\) be as above. Then
\[
\sum_{1\le v\le V}|S_v|^2\le V\sum_{nn'=\square}|c_nc_{n'}|+2\sum_{nn'\ne\square}|c_nc_{n'}|\sqrt{nn'}\,\bigl(1+\log nn'\bigr),
\]
the sums running over ordered pairs. In particular, if \(c_n=0\) for \(n>Z\), the second term is at most \(2Z(1+2\log Z)\bigl(\sum_n|c_n|\bigr)^2\).

So the mean of \(|S_v|^2\) over \(v\le V\) is at most the diagonal sum plus \(O\bigl(V^{-1}Z\log Z(\sum|c_n|)^2\bigr)\). If \(|c_n|\asymp1\) for the odd \(n\le Z\), then \(\sum|c_n|\asymp Z\) and the diagonal sum is at least \(\sum|c_n|^2\gg Z\), so the error is \(O(Z^3\log Z/V)\) and its ratio to the diagonal is \(O(Z^2\log Z/V)\): the error is small against the diagonal once \(V\) is large compared with \(Z^2\log Z\).

**Lemma 2.** If \(m\) is odd and not a perfect square, \(v\mapsto(v/m)\) is a non-principal character modulo \(m\).

*Proof.* Write \(m=k^2a\) with \(a>1\) squarefree, and let \(p\) be a prime factor of \(a\). By the Chinese remainder theorem choose \(v\) prime to \(m\), a quadratic non-residue modulo \(p\), and \(\equiv1\) modulo every other prime factor of \(m\). Then \((v/m)=(v/k)^2(v/p)(v/(a/p))=1\cdot(-1)\cdot1=-1\). \(\blacksquare\)

*Proof of Proposition 1.* Expanding the square and using multiplicativity in the lower entry,
\[
\sum_{v\le V}|S_v|^2=\sum_{n,n'}c_n\overline{c_{n'}}\sum_{v\le V}\Bigl(\frac v{nn'}\Bigr).
\]
If \(nn'=k^2\), then \((v/k^2)=(v/k)^2\in\{0,1\}\), and the inner sum is at most \(V\). Otherwise, by Lemma 2 and the [[polya-vinogradov]], the inner sum is at most \(2\sqrt{nn'}(1+\log nn')\) in absolute value. For \(n,n'\le Z\) this is at most \(2Z(1+2\log Z)\), and \(\sum_{n,n'}|c_nc_{n'}|=(\sum|c_n|)^2\). \(\blacksquare\)

Over a set of primes \(q\) instead of all integers \(v\), as in the classical applications, the off-diagonal terms become sums \(\sum_q(s/q)\) over primes, which quadratic reciprocity turns into the prime number theorem in progressions ([[quadratic-reciprocity]]); the sharp form for odd squarefree moduli is the large sieve for real characters. Summing over all \(v\) avoids both: the off-diagonal terms are single character sums.

## Examples

Take \(c_1=c_3=c_5=c_7=1\), so \(S_v=1+(v/3)+(v/5)+(v/7)\). The products \(nn'\) of distinct indices are \(3,5,7,15,21,35\), none a square, so the diagonal consists of the four pairs \(n=n'\), with inner sums \(\#\{v\le V:\gcd(v,n)=1\}\).

For \(V=105=3\cdot5\cdot7\) every off-diagonal inner sum runs over whole periods of a non-principal character and vanishes. The diagonal gives \(105+70+84+90=349\), so \(\sum_{v\le105}|S_v|^2=349\) exactly: the mean of \(|S_v|^2\) is \(3.32\), close to the number \(4\) of diagonal pairs.

For \(V=20\) the diagonal gives \(20+14+16+18=68\). Of the off-diagonal sums only \(\sum_{v\le20}(v/15)=3\) and \(\sum_{v\le20}(v/35)=4\) are non-zero, each counted twice, so \(\sum_{v\le20}|S_v|^2=68+14=82\). Proposition 1 gives \(80+308=388\); for sums this short the Pólya–Vinogradov bound is far from the truth.

The family used in the proof of the [[choice-of-d]] has the symbol upside down, \((-v/n)\), and contains the quadratic twists \((n/d)\) by primes \(d\equiv7\pmod8\): for odd \(n\), reciprocity gives \((-d/n)=(n/d)\). For \(d=7\): \((-7/3)=(2/3)=-1=(3/7)\), and \((-7/5)=(3/5)=-1=(5/7)\).

## Role in this problem

The mean square is used once, in a smoothed variant, in Step 3 of the proof of the [[choice-of-d]]. There it bounds, on average over \(v\), the theta integrals that a zero of a twist forces to be large, so that few primes \(d\) are bad and one of the others is the prime \(d\) that the [[one-sided-criterion]] needs. In that step \(|\alpha_n|\le1\), \(n^\circ\) is the odd part of \(n\), and the sums are the theta series \(\theta_v(u)=u^{1/2}\sum_n\alpha_n(-v/n^\circ)\,w(nu)\) ([[dirichlet-theta-series]]), for all integers \(1\le v\le T^2\). The theorem proved there is
\[
\sum_{1\le v\le T^2}|\theta_v(u)|^2\ll_\delta T^2u^{-2\delta}\qquad(u\ge1/T,\ \delta>0),
\]
by the proof of Proposition 1: the diagonal is now the pairs with \((nn')^\circ\) a square, that is \(nn'\) or \(2nn'\) a square, bounded trivially; the other pairs are bounded by the Pólya–Vinogradov inequality. The weight \(w(nu)\) cuts the sum smoothly at \(n\approx1/u\le T\), the square root of the range of \(v\). The smooth cut-off takes the place of a condition on \(V\): the off-diagonal pairs contribute \(O_\delta(u^{-2-2\delta})\), which is \(O_\delta(T^2u^{-2\delta})\) since \(u\ge1/T\), the order of the bound for the diagonal. The prime \(d\) enters through reciprocity, \((n/d)=(-d/n^\circ)\) for \(d\equiv7\pmod8\); since every term is non-negative, the sum over the primes \(d\le T^2\) is bounded by the sum over all \(v\), so neither primes in progressions nor a large sieve is needed.

## Sources

- Heath-Brown 1995 (the large sieve for real characters with odd squarefree moduli, mentioned after Proposition 1); Jutila 1975 (mean values of Dirichlet polynomials with real characters).
- Used in: `Lib/Analytic/QuadraticTwist.lean` at commit `72fead10`: `New.dirichletCharacter_jacobiSym_ne_one` (Lemma 2), `New.norm_sum_jacobiSym_le`, `New.norm_sum_jacobiSym_ordCompl_le`, `New.exists_summable_mul_norm_sum_jacobiSym_le`, `New.sum_sq_thetaSeries_jacobiSym_le` (the smoothed mean square, whose docstring calls it a form of an estimate of Elliott that replaces Heath-Brown's quadratic large sieve), `New.sum_integral_norm_thetaSeries_div_le`, `New.sum_thetaTailIntegral_le`, `New.legendreSym_eq_jacobiSym_ordCompl` (reciprocity).
- Liu, *The Rhythm of Primes*, Appendix B, Lemma B.13, Theorem B.14 and Corollary B.15 (pp. 462–463).
