## The theorem

**Theorem.** Let \(\chi\) be a Dirichlet character modulo \(N\ge1\) and let \(\operatorname{Re}s>\tfrac12\). Then \(L(s,\chi)\ne0\), unless \(\chi\) is principal and \(s=1\).

For \(N=1\) this says that \(\zeta\) has no zero with \(\operatorname{Re}s>\tfrac12\), and the functional equation then puts every non-trivial zero on the critical line; the same reflection gives the critical-line statements for all Dirichlet L-functions ([[endgame-reduction]]). This is the theorem proved in Lean, and this page tells how, in six steps. Each step names the page where it is stated precisely and proved.

## The argument

**1. An upper bound for one prime sum is enough.** Fix a multiple \(q_0\) of \(18480\) and a prime \(d\equiv q_0/2-1\pmod{q_0}\); let \(K=\mathbb Q(\sqrt{-d})\) and \(\chi_d=(\cdot/d)\). The *prime remainder* is
\[
R_{q_0}(x)=\sum_{\substack{n\le x\\ n\equiv1\,(q_0)}}\Lambda(n)\bigl(1-\chi_d(n)\bigr)\Bigl(\frac1n-\frac1x\Bigr)-\frac{\log x}{\varphi(q_0)}-c ,
\]
with \(c\) the constant for which \(R_{q_0}(x)\to0\). The sum runs over odd powers of primes inert in \(K\) and powers of \(d\). If \(R_{q_0}(x)\le x^{\beta-1}\) for all large \(x\), for every prime \(d\) of the class, then no \(L(s,\psi)\), \(\psi\) modulo \(q_0\), vanishes in \(\operatorname{Re}s>\beta\) ([[one-sided-criterion]]); taking \(q_0=18480N\) covers every character modulo \(N\). The proof is Landau's lemma: the transform of \(R_{q_0}\) has poles at the zeros, and a bound from one side excludes them if the residues at real points have the right sign. The zeros of the \(L(s,\psi)\) do; the zeros of the twists \(L(s,\psi\chi_d)\) enter with the wrong sign, and are avoided by choosing \(d\), after the point \(s\), by a zero-density count ([[choice-of-d]]). No hypothesis on real zeros is needed.

**2. What has to be proved.** For every \(\varepsilon>0\), \(R_{q_0}(x)\le x^{-1/2+\varepsilon}\) for all large \(x\). Everything from here on is about this inequality, for one fixed \(d\) and one large integer \(x\).

**3. Size against divisibility.** Chebyshev bounded the primes between \(n\) and \(2n\) by one integer: \(\binom{2n}{n}\) is divisible by each of them and is at most \(4^n\), so \(\sum_{n<p\le2n}\log p\le n\log4\). In general a non-zero integer of absolute value at most \(e^{S}\) that is divisible by \(\prod p^{e_p}\) gives \(\sum e_p\log p\le S\). A single integer cannot give more than a constant factor of precision. Here the integer is replaced by a Gram determinant of many vectors with algebraic coordinates: Hadamard's inequality bounds it from above by the sizes of the vectors, and the product formula bounds it from below once the vectors are integral ([[twist-for-each-prime]]).

**4. Where the divisibility comes from.** The coordinates are derivatives of theta functions of elliptic curves with complex multiplication by \(K\). At a prime \(p\) inert in \(K\) such a curve has supersingular reduction, and derivatives of high order are divisible by powers of \(p\). The model case is the lemniscate sine,
\[
\operatorname{sl}(z)=z-\frac{12}{5!}z^5+\frac{3024}{9!}z^9-\frac{4390848}{13!}z^{13}+\cdots ,
\]
where \(12\) is divisible by \(3\), \(3024\) by \(3\) and \(7\), and \(4390848\) by \(3\), \(7\) and \(11\): the coefficient of \(z^n/n!\) is divisible by every prime \(p\equiv3\pmod4\) with \(p\le n\). In the construction, the divisibility of a derivative of order \(y\) at a complex place \(\tau\) of the field, weighted by \(\log p\) and summed over \(p\), is the *prime sum*
\[
s_{\mathrm{fin}}(y,\tau)=\sum_{\nu\le a}\Lambda(\nu)\bigl(1-\chi_d(\nu)\bigr)\Bigl(\frac y\nu-\kappa(-\nu\tau)\Bigr)_+ ,
\]
which is the sum of Step 1 with the cut-off encoded in the weights \(\kappa\) ([[derivative-count]]). The rounding happens once for each prime, not once for each prime power as in a factorial; this is what lets the count be exact to leading order.

**5. One determinant, bounded from both sides.** The vectors are the images of automorphic forms on an indefinite unitary group \(U(Y_0)\), the *target forms*, under a chain of \(m\) theta lifts; their integrality is read on the definite group at the end of the chain ([[target-lattice]]). Write \(h\) for the *main amount*, the total size that divisibility does not repay, and \(\mathrm{rem}\) for the sum of the prime sums at certain places minus its expected value. Three theorems are proved.

- **A (short forms).** There are integral forms whose lifts have squared norm at most \(\exp(h-m\,\mathrm{rem}+\text{error})\), and families of them have small index.
- **B (enough forms).** Translates of these forms span all but a fraction \(4/b^2\) of the target.
- **C (integral forms are long).** For any family spanning that much, covolume plus twice the index is at least \(D\,(h-\text{error})\), where \(D\) is the dimension of the target.

Comparing the upper bound from A and B with the lower bound C, the main amount cancels, and
\[
m\cdot\mathrm{rem}\le f\,a\,\log^5b
\]
([[main-inequality]]). The main amount is at least \(x^4fa\) and is never evaluated.

**6. The exponent \(\tfrac12\).** The weights \(\kappa\) are arranged so that \(\mathrm{rem}=a\,\#\Phi_b\,\bigl(R_{q_0}(x)-R_{q_0}(x_1)\bigr)+a\,\#\Phi_a\,R_1(x_1)\), with a second cut-off \(x_1\) so large that the prime number theorem makes the terms at \(x_1\) negligible. Dividing the main inequality by \(m\) gives \(R_{q_0}(x)\le\varphi(q_0)\log^6b/m+\cdots\). The data have \(m\ge\sqrt x\) and \(\log b\le2x^{\eta}\), so
\[
R_{q_0}(x)\le\bigl(64\varphi(q_0)+3\bigr)\,x^{-1/2+6\eta}
\]
([[one-sided-bound]]); taking \(7\eta\le\varepsilon\), this gives the inequality of step 2. The remainder is gained once for each of the \(m\) lifts; that is the role of the chain.

## The sizes

All quantities depend on the large integer \(x\) and on the small parameter \(\eta>0\) of the data.

| quantity | role | size |
|---|---|---|
| \(m\) | number of theta lifts | between \(\sqrt x\) and \(2\sqrt x\) |
| \(r\), \(k\) | ranks of the hermitian spaces | \(x^5\le r\le3x^5\), \(r/2\le k\le r\) |
| \(x_1\) | second cut-off | \(\lfloor\exp(x^{\eta/6})\rfloor\), so \(x^{10^6}\le x_1\) |
| \(b\) | weight at the \(b\)-places | \(x^{\eta}\le\log b\le x^{\eta}+1\), and \(x_1^{10^6}\le b\) |
| \(a=xb\) | order of differentiation | |
| \(f\) | number of infinite places of the field \(E=K(\zeta)\) | at least \(x^{11}\) |
| \(M\), \(N\) | levels | \(b^{20}\le M\le b^{22}\); \(m\log b\le\log N\le30\,m\log b\) |
| \(h\) | main amount | at least \(x^4fa\) |
| errors | in Theorems A, B, C | at most \(fa\log^5b\) in all |

## Where each step is proved

Which statement of these steps uses which is drawn, statement by statement, in the [statement graph](#/statement-graph).

| step | chapters | written account in this book |
|---|---|---|
| 1 | [the reduction](#/book/part-reduction) | complete proofs of the criterion and of the choice of \(d\), including the zero-density count |
| 2, 5 (the deduction), 6 | [lattices and the main inequality](#/book/part-lattices) | complete proofs, given Theorems A, B, C and the existence of the data |
| 3 | [size against divisibility](#/book/g-size) (Chapter 12), [twisted lattices](#/book/l-twisted) (Chapter 21) | complete proofs: the Gram determinant bounded from both sides ([[gram-determinant-squeeze]]) and its extension with a twist for each prime ([[twist-for-each-prime]]) |
| 4 | [derivatives of theta functions](#/book/part-derivatives) | see the chapters |
| Theorem A | [the upper bound](#/book/part-upper) | see the chapters |
| Theorem B | [the spanning theorem](#/book/part-spanning) | see the chapters |
| Theorem C | [the determinant and one lift](#/book/part-determinant), [the congruences](#/book/part-congruences) | see the chapters |

## What is classical in it

The Lean source separates a library of results that it classes as known, each proved there in the form it needs and often in a weaker form than the published one ([the background library](#/book/part-library)), from the steps of the argument, for which it names related work and no source. Among the steps: one-sided criteria go back to Landau, and the usual form assumes that there are no real zeros; zero-density estimates for quadratic twists are known in stronger forms; bounds for a determinant by size against divisibility are known from the slope method and from interpolation determinants ([[bost-slope-inequality]]); the divisibility of derivatives at supersingular primes has precedents for single curves. The chain of lifts and Theorems A, B and C have no source in the literature: the source names related work for them, and no paper accompanies it.

## Sources

- Lean: `Main.lean` and `Statements.lean` (the theorem and the five final statements); `New.LFunction_ne_zero_of_primeRemainder_le`, `New.star_inequality`, `New.eventually_primeRemainder_natCast_le`, `New.grh`. The sizes are those of the reading guide `GUIDE.md` of the Lean source, §3, at commit `72fead10`.
- Liu, *The Rhythm of Primes*, §2; Rubinstein, *An outline of the shortened proof*, §0. The six steps follow the code; the two texts were used to check the order of the argument.
- The coefficients of the lemniscate sine were computed for this page from \(\operatorname{sl}''=-2\operatorname{sl}^3\), and the divisibility was checked for the coefficients up to \(z^{29}\).
