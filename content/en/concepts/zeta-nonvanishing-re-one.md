## Statement

Theorem. \(\zeta(1+it)\neq0\) for every real \(t\neq0\). Consequently \(\zeta\) has no zeros in the closed half-plane \(\operatorname{Re}s\ge1\) apart from the pole \(s=1\).

For \(\operatorname{Re}s>1\), non-vanishing is a direct consequence of the [[euler-product]] ([[critical-strip-line]], Proposition 1). On the line \(\operatorname{Re}s=1\) the Euler product no longer converges, and a genuine argument is needed. The proof below uses only the Euler product at \(\sigma>1\), followed by the limit \(\sigma\to1^+\).

## Proof

For every real \(\theta\),
\[
3+4\cos\theta+\cos2\theta=2(1+\cos\theta)^2\ge0 .
\]
Let \(\sigma>1\). By the Euler product, \(\log\zeta(s)=\sum_p\sum_{k\ge1}\frac1k p^{-ks}\), an absolutely convergent series, with the branch of the logarithm that is real on the real axis. Taking real parts,
\[
\log|\zeta(\sigma+it)|=\sum_p\sum_{k\ge1}\frac{p^{-k\sigma}}{k}\cos(kt\log p),
\]
and therefore
\[
\log\bigl(\zeta(\sigma)^3\,|\zeta(\sigma+it)|^4\,|\zeta(\sigma+2it)|\bigr)=\sum_p\sum_{k\ge1}\frac{p^{-k\sigma}}{k}\bigl(3+4\cos(kt\log p)+\cos(2kt\log p)\bigr)\ge0,
\]
that is, for every \(\sigma>1\) and real \(t\),
\[
\zeta(\sigma)^3\,|\zeta(\sigma+it)|^4\,|\zeta(\sigma+2it)|\ge1 .
\]
Suppose that \(\zeta(1+it)=0\) with \(t\neq0\), and let \(\sigma\to1^+\). Since \((\sigma-1)\zeta(\sigma)\to1\), we have \(\zeta(\sigma)^3\le2(\sigma-1)^{-3}\) for \(\sigma\) close to \(1\); \(\zeta\) is holomorphic at \(1+it\) and vanishes there, so \(|\zeta(\sigma+it)|\le C(\sigma-1)\); and \(1+2it\neq1\), so \(\zeta\) is holomorphic near \(1+2it\) and \(|\zeta(\sigma+2it)|\le C'\). The left side is therefore at most \(2C^4C'(\sigma-1)\), which tends to \(0\), contradicting the inequality.

## Intuition

Here is where the weights \(3,4,1\) come from. Suppose \(\zeta\) has a zero of order \(m\) at \(1+it\). Since the terms with \(k\ge2\) have a bounded sum, \(\sum_pp^{-\sigma}=\log\frac1{\sigma-1}+O(1)\), while \(\log|\zeta(\sigma+it)|=m\log(\sigma-1)+O(1)\) gives
\[
\sum_pp^{-\sigma}\cos(t\log p)=-m\log\frac1{\sigma-1}+O(1).
\]
So the average of \(\cos(t\log p)\) with weights \(p^{-\sigma}\) tends to \(-m\). A cosine is at least \(-1\), so \(m=1\) and the average tends to \(-1\): almost all of the weight sits on primes with \(p^{-it}\approx-1\). By convexity, the weighted average of \(\cos(2t\log p)=2\cos^2(t\log p)-1\) is at least \(2\cdot(\text{average})^2-1\to1\), so \(\log|\zeta(\sigma+2it)|\to+\infty\), as if \(1+2it\) were a pole, which is impossible.

The same reasoning shows that any non-negative trigonometric polynomial \(a_0+a_1\cos\theta+a_2\cos2\theta\) with \(a_2\ge0\) and \(a_1>a_0\) would do: the product \(\zeta(\sigma)^{a_0}|\zeta(\sigma+it)|^{a_1}|\zeta(\sigma+2it)|^{a_2}\) is at least \(1\), while a zero would make it tend to zero like \((\sigma-1)^{a_1-a_0}\). The polynomial \(2(1+\cos\theta)^2\) is the simplest choice with these properties.

## Examples

The identity can be checked by expanding: \(2(1+\cos\theta)^2=2+4\cos\theta+2\cos^2\theta=3+4\cos\theta+\cos2\theta\). Equality \(3-4+1=0\) holds at \(\theta=\pi\); at \(\theta=\pi/2\) the value is \(2\).

Take \(t=14.134725\) (the imaginary part of the first non-trivial zero of \(\zeta\); at this height \(|\zeta(1+it)|\) is fairly small). Numerically,
\[
\begin{array}{cccc}
\sigma & \zeta(\sigma) & |\zeta(\sigma+it)| & \zeta(\sigma)^3|\zeta(\sigma+it)|^4|\zeta(\sigma+2it)|\\
1.1 & 10.584 & 0.3771 & 44.35\\
1.01 & 100.58 & 0.3315 & 2.38\times10^4\\
1.001 & 1000.58 & 0.3267 & 2.22\times10^7
\end{array}
\]
and \(|\zeta(\sigma+2it)|\) is about \(1.849\), \(1.938\) and \(1.948\) in the three rows. \(|\zeta(\sigma+it)|\) tends to the non-zero limit \(|\zeta(1+it)|\approx0.3262\), and the product grows like \((\sigma-1)^{-3}\): each time \(\sigma-1\) shrinks by a factor of ten, the product grows by a factor rising from about \(537\) towards \(1000\). If \(\zeta(1+it)\) were \(0\), the second column would tend to zero at the rate \(\sigma-1\), and the product would tend to zero like \(\sigma-1\).

Some values on the line \(\operatorname{Re}s=1\): \(|\zeta(1+i)|\approx1.095\), \(|\zeta(1+10i)|\approx1.395\), \(|\zeta(1+100i)|\approx1.634\). The theorem itself gives no lower bound for \(|\zeta(1+it)|\); the same inequality together with growth estimates for \(\zeta\) near the line gives \(1/\zeta(1+it)=O(\log|t|)\) for \(|t|\ge2\).

## Role in this problem

The theorem is the key input to the prime number theorem. For \(\operatorname{Re}s>1\),
\[
\int_1^\infty\bigl(\psi(x)-x\bigr)x^{-s-1}\,dx=-\frac{\zeta'(s)}{s\,\zeta(s)}-\frac1{s-1},
\]
and the right side extends continuously to the line \(\operatorname{Re}s=1\) if and only if \(\zeta\) has no zeros on that line; a Tauberian theorem (Wiener–Ikehara) deduces \(\psi(x)\sim x\), the [[prime-number-theorem]], from this regularity on the boundary. The same trigonometric polynomial together with the partial-fraction expansion of \(\zeta'/\zeta\) ([[hadamard-product]]) gives a quantitative strengthening: there is \(c>0\) such that \(\zeta(\sigma+it)\neq0\) for \(\sigma\ge1-c/\log(|t|+2)\) ([[zero-free-region-zeta]]), the source of the error term in the prime number theorem. This is still far from the Riemann Hypothesis: the width of the zero-free region tends to zero as \(|t|\) grows.

The same holds for Dirichlet characters \(\chi\) ([[l-nonvanishing-re-one]]), with the product \(L(\sigma,\chi_0)^3L(\sigma+it,\chi)^4L(\sigma+2it,\chi^2)\), where \(\chi_0\) is the principal character of the same modulus. The argument fails in one case: \(\chi\) a non-principal real character and \(t=0\). Then \(\chi^2\) is principal and \(L(\sigma,\chi^2)\) has a pole as \(\sigma\to1\). That \(L(1,\chi)\neq0\) has to be proved by other means; it is the heart of Dirichlet's theorem on primes in progressions. The L-function of a principal character has a pole at \(s=1\), which is excluded from the statement.

In the main line the theorem and its Dirichlet version are used in [[one-sided-criterion|the one-sided criterion]]: the functions \(E_\psi\) there (\((s-1)L(s,\psi)\) for principal \(\psi\), \(L(s,\psi)\) otherwise) have no zeros on \(\operatorname{Re}s\ge1\), so \(G_q\), built from their logarithmic derivatives, is holomorphic on \(\operatorname{Re}s\ge1\). Proposition 4 of [[choice-of-d]] uses it too: a zero has \(\operatorname{Re}s<1\), so it lies in the strip \(\tfrac12\le\operatorname{Re}s\le2\) of the three-lines theorem. The prime number theorem for the remainders uses its quantitative strengthening, the zero-free region near \(\operatorname{Re}s=1\) ([[one-sided-bound]], Theorem 4). The derivation of the final statements from the half-plane non-vanishing does not use the theorem; conversely, the critical-line form together with the theorem gives back the half-plane form, so the two forms are equivalent ([[endgame-reduction]]).

## Sources

- Titchmarsh 1986: the proof of \(\zeta(1+it)\neq0\) and \(1/\zeta(1+it)=O(\log|t|)\). The argument with the 3–4–1 inequality is due to Mertens (1898).
- Davenport 2000: \(L(1+it,\chi)\neq0\), \(L(1,\chi)\neq0\) and zero-free regions.
- Liu, *The Rhythm of Primes*, Lemma 4.6 (p. 17), Theorem 6.3 (p. 22), Proposition B.12 (p. 462).
- Lean, commit `72fead10`: `New.entireL_ne_zero` (`Lib/Analytic/EntireLFunction.lean`), which uses Mathlib's `DirichletCharacter.LFunction_ne_zero_of_one_le_re`; Mathlib's `riemannZeta_ne_zero_of_one_le_re`.
- The values in the table: computed with mpmath.
