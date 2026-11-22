## Content

**Step 2 of the announcement (10-09).** This step says: on a CM curve, for a prime \(p\) inert in \(K\), the invariant derivation \(D\) satisfies \(D^p\equiv0\); and \(D^a\theta(0)/\Omega^a\) is divisible by
\[
p^{\,a/p+a/p^3+\cdots-O(\log a)},
\]
where \(\theta\) is a theta function and \(\Omega\) a period {{status:unverified}}. (In the announcement PDF the \(p\) of \(D^p\) is a superscript; extracted text loses the superscript and invites the misreading \(D_p\).) This is a toy version on a CM curve of the idea of “divisibility”, and the germ of what the announcement calls “differentiating whole numbers”.

**The classical background.** The following three things are classical.

1. *The invariant derivation and the Hasse invariant.* Let \(E\) be an elliptic curve over a field of characteristic \(p\), \(\omega\) an invariant differential and \(D\) the dual invariant derivation (invariant vector field). In characteristic \(p\), \(D^p\) is again an invariant derivation, so \(D^p=H\cdot D\) for a constant \(H\), the Hasse invariant; \(H=0\), i.e. \(D^p=0\), exactly when \(E\) is supersingular (the kernel of Frobenius is \(\alpha_p\) rather than \(\mu_p\)). By Deuring's criterion, a curve with complex multiplication by \(\mathcal O_K\) is supersingular at a prime \(p\) of good reduction exactly when \(p\) does not split in \(K\). So a natural reading of “\(D^p\equiv0\bmod p\) for inert \(p\)” is “the CM curve is supersingular at the inert primes”. This is our reading; no reconstruction confirms that it is what the announcement means {{status:unverified}}.
2. *A formal group of height 2.* At an inert prime the [[formal-groups-height|formal group]] of a CM curve has height 2, and its logarithm has the shape \(l(X)=X+X^{p^2}/p+X^{p^4}/p^2+\cdots\). For this model one proves by induction that the coefficient of \(z^a\) in the inverse series has \(p\)-adic valuation at least \(-(a-1)/(p^2-1)\). An \(a\)-th derivative multiplies by \(a!\), and \(v_p(a!)=a/(p-1)-O(\log a)\). The difference is
\[
a\Bigl(\frac1{p-1}-\frac1{p^2-1}\Bigr)=\frac{ap}{p^2-1}=a\Bigl(\frac1p+\frac1{p^3}+\frac1{p^5}+\cdots\Bigr),
\]
exactly the exponent of step 2. Only odd powers of \(p\) occur, the signature of an inert prime. At a split prime the formal group has height 1, the logarithm already has the denominator \(p^j\) in degree \(p^j\), the inverse series loses about \(a/(p-1)\), which cancels the divisibility of \(a!\) completely, and there is no gain.
3. *The period.* Dividing by \(\Omega^a\) normalises the derivatives to algebraic numbers: theta-type sums over a lattice are algebraic once the powers of the period are removed, and each derivative costs one factor of the period. This is also why the term \(-a\log\Omega\) appears later in the size estimates ([[cm-mean-period]]).

**In the code.** The code-map guide matches step 2 with two declarations: `IntInert` (integrality of the corrected theta kernels at inert primes \(p\ge5\) after substituting the formal logarithm) and `kernel_bounds_generic` (a bound for the derivatives at 0 of every power series of that form, with exponent a sum of terms \(\max(as/p^e-c,0)\) with \(e\) odd, less a loss) ([[theta-kernel-integrality-inert]], [[valuation-estimate-inert]]). The first is listed as a statement without a known reference {{status:unverified}}. The zeta-case guide says that the exponent of step 2 cannot be confirmed on the simplest example, the theta function of \(\mathbb Z[i]\), where the exponent computed is smaller, so the object or normalisation in the announcement must differ from that model {{status:unverified}}.

## Intuition

“Differentiation creates divisibility”: in a suitable algebraic coordinate the Taylor coefficients of the function are \(p\)-integral; an \(a\)-th derivative multiplies a coefficient by \(a!\); at an inert prime the denominators of the inverse logarithm eat only part of the divisibility of \(a!\), and the net gain is \(ap/(p^2-1)\). With a cutoff \(w\), each term \(a/p^i\) becomes \((a/p^i-w)_+=w\,(y/p^i-1)_+\) (\(y=a/w\)), exactly the kernel of the smoothed Chebyshev function \(G\) magnified by \(w\) ([[inert-prime-credit]]). So the divisibility that a CM curve produces at the inert primes measures exactly the sum over inert primes, that is \(G-G_\chi\) ([[inert-prime-identity]]). This is where “multiplicity” over the integers comes from: not differentiating integers, but differentiating a function of arithmetic origin and looking at what divides the result.

## Examples

**Lemniscate numbers.** The lemniscate sine \(\mathrm{sl}\) is the inverse function of \(t\mapsto\int_0^tdu/\sqrt{1-u^4}\) and satisfies \(\mathrm{sl}''=-2\,\mathrm{sl}^3\). The curve \(y^2=1-x^4\) has complex multiplication by \(\mathbb Z[i]\): \(p\equiv3\pmod4\) is inert, \(p\equiv1\pmod4\) splits. Let \(A_n=\mathrm{sl}^{(n)}(0)\); these are integers, non-zero only for \(n\equiv1\pmod4\). Computing term by term from the differential equation:
\[
A_5=-12,\quad A_9=3024=2^4\cdot3^3\cdot7,\quad A_{13}=-4390848=-2^6\cdot3^4\cdot7\cdot11^2,\quad A_{17}=2^8\cdot3^6\cdot7^2\cdot11\cdot211 .
\]
Compared with \(np/(p^2-1)\):

| \(n\) | \(v_3(A_n)\) | \(3n/8\) | \(v_7(A_n)\) | \(7n/48\) | \(v_5(A_n)\), \(v_{13}(A_n)\) |
|---|---|---|---|---|---|
| 9 | 3 | 3.375 | 1 | 1.31 | 0, 0 |
| 13 | 4 | 4.875 | 1 | 1.90 | 0, 0 |
| 17 | 6 | 6.375 | 2 | 2.48 | 0, 0 |
| 101 | 37 | 37.875 | 14 | 14.73 | 0, 0 |

The exponents of the inert primes are all at least \(np/(p^2-1)\) minus 1, and they grow at exactly the rate of the credit \(p/(p^2-1)\); the split primes 5 and 13 divide none of these \(A_n\). Split primes are not excluded altogether — for example \(157\mid A_{101}\) — the point is that nothing forces them to divide. (Our exact computation.)

**Why the toy is not enough.** \(|A_n|\) is about \(n!/R^n\) (\(R\approx1.854\)), so \(\log|A_n|\approx n\log n\), while the inert primes contribute only about \(\tfrac12n\log n\): “divisibility at most size” holds but is off by a factor of two and useless. The route's repair is to switch to Gaussian theta series, whose size is about \(\sqrt{a!}\), and to replace single numbers by maps between lattices. The toys computed by the reconstructions do not agree either: the main-line paper computes derivatives of \(E_4\) at the CM point \(\tau=i\) and finds the rate \(2n/(p^2-1)\); the zeta-case guide computes the theta function of \(\mathbb Z[i]\) and finds, at \(n=120\), the exponent 14 of 3 instead of \(120\cdot3/8=45\) {{status:paper}}. Having full divisibility at inert primes and Gaussian size at the same time is a theorem about the particular theta series of the proof, in particular coordinates, and so far it has only a Lean proof {{status:unverified}}.

## Role in this problem

This is the prototype of Part IV, “Finite places: the gain at inert primes”. The chapter [Divisibility at inert primes](#/book/i-gain) treats the integrality and the valuation estimates of the development, and the chapter [Background: formal groups and p-divisible groups](#/book/i-bg-formal) the height of formal groups. The credit \(ap/(p^2-1)\) matches the “charge” of an inert prime in the inert-prime identity of Part III, and the divisibility inequality of load-bearing point (B) rests on it ([[load-bearing-b-divisibility]]).

## Common pitfalls

- **Reading \(D^p\) as \(D_p\).** In the announcement it is a superscript.
- **Thinking split primes never occur.** They can divide; they are just not forced to.
- **Thinking the toy examples prove the required divisibility.** The toys have the wrong rate or the wrong size; the required statement is a theorem about specific theta kernels, proved only in Lean.
- **Taking “differentiating whole numbers” literally.** What is differentiated is a function of arithmetic origin; the integers are its derivatives at the origin.

## Sources

- Announcement (alpoge-remark), p. 3, timeline step 2 (the superscript in \(D^p\) confirmed from the font positions in the PDF).
- Zeta-case guide (paper-rubinstein-zeta) §I.3 (lemniscate numbers, the model formal group and (I.11), the three defects), §I.4.1 (the theta function of \(\mathbb Z[i]\) and the warning about the exponent), §I.9 (step 2), Part II §2 (the inductive proof for the valuation of the inverse series), §III.5.
- Main-line paper (paper-adriazola-route) §4.4 (Taylor coefficients of \(E_4\) at a CM point), §4.5 (valuation estimate and credit).
- Code-map guide (paper-jaswal-zenodo) §7 Table 3, step 2, and Table 1 (`IntInert`, `kernel_bounds_generic`).
- Classical results by the standard literature (no chapters given here): supersingularity, the Hasse invariant and the kernel of Frobenius (Mumford 1970, *Abelian Varieties*; Silverman 1986, *The Arithmetic of Elliptic Curves*); the reduction type of CM curves at inert and split primes (Deuring 1941); height and logarithm of formal groups (Lubin–Tate 1965, Honda 1970).
- Lemniscate numbers: Hurwitz's classical study; the values were computed exactly by us in rational arithmetic.
