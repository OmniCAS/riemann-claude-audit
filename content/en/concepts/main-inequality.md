## Statement

The one-sided bound for the prime remainder ([[one-sided-criterion]], Theorem 2) is deduced from one inequality between quantities attached to a large integer \(x\). This page states the three theorems that the rest of the book proves, and derives the inequality from them.

### The data

Fix \(q_0\), a multiple of \(18480\), and a prime \(d\equiv q_0/2-1\pmod{q_0}\); put \(K=\mathbb Q(\sqrt{-d})\) and \(\Lambda_K(n)=\Lambda(n)(1-\chi_d(n))\). For a large integer \(x\) the construction provides *admissible data* ([[sizes-of-data]]). What is needed here is the following.

- Integers \(x<x_1<b\) with \(x^{10^6}\le x_1\), \(x_1^{10^6}\le b\) and \((\log b)^{100}\le x\); the order of differentiation \(a=xb\); the number of lifts \(m\), with \(\sqrt x\le m\le2\sqrt x\); a rank \(k\ge x^5/2\).
- A CM field \(E=K(\zeta)\), with \(\zeta\) a root of unity of order \(q_1=q_0T\). The integer \(T\) has no prime factors other than 2 and 3, so every prime dividing \(q_1\) divides \(q_0\) and therefore splits in \(K\). Its \(f=T\varphi(q_0)\) infinite places are indexed by \(\Phi=(\mathbb Z/q_1)^\times\). The *\(a\)-places* \(\Phi_a\) are the \(T\) places \(\equiv1\pmod{q_0}\); the *\(b\)-places* \(\Phi_b\) are a sparse set of places \(\equiv-1\pmod{q_0}\), with \(\#\Phi_a\le\#\Phi_b\log b\).
- A weight \(\kappa\colon\Phi\to\mathbb Z\): \(\kappa(\tau)=b=a/x\) for \(\tau\in\Phi_b\) and \(\kappa(\tau)=a/x_1\) otherwise. Let \(\log\bar\kappa\) be the mean of \(\log\kappa\) over \(\Phi\).
- Positive numbers \(M\) and \(\Omega\) with \(20\log b\le\log(M/\Omega)\le23\log b\).

### The quantities compared

For real \(y\) and \(\tau\in\Phi\) the **prime sum** is
\[
s_{\mathrm{fin}}(y,\tau)=\sum_{1\le\nu\le a}\Lambda_K(\nu)\Bigl(\frac y\nu-\kappa(-\nu\tau)\Bigr)_+ ,
\]
and the **size** charged to a derivative of order \(j\) is \(s_\infty(j)=\log j!+j\log(M/\Omega)\). The prime sum is a divisibility: the exponent, summed over primes with weight \(\log p\), to which a derivative of order \(y\) of a theta function at the place \(\tau\) is divisible ([[derivative-count]]). The size bounds the same derivative at the archimedean places. Put
\[
h_{\mathrm{dir}}=\sum_{\tau\in\Phi}\bigl(s_\infty(\kappa(\tau))-s_{\mathrm{fin}}(\kappa(\tau),\tau)\bigr),\qquad h=mk\,h_{\mathrm{dir}},
\]
\[
s_{\mathrm{main}}=a\bigl(\log(a/\bar\kappa)+c_1\bigr),\qquad \mathrm{rem}=\sum_{\tau\in\Phi_a}\bigl(s_{\mathrm{fin}}(a,\tau)-s_{\mathrm{main}}\bigr).
\]
Here \(c_1\) is the constant of the prime remainder \(R_1\). The **main amount** \(h\) is the cost of the derivatives that divisibility does not repay; it satisfies \(h\ge x^4fa\). The **remainder** \(\mathrm{rem}\) is the sum of the prime sums at the \(a\)-places minus its expected value; by [[one-sided-bound]] it equals \(a\,\#\Phi_b\,R_{q_0}(x)\) up to terms at the cut-off \(x_1\).

### Index and covolume

A *prime place* is a pair \(\iota=(\ell,j)\) of a prime \(\ell\) and a field isomorphism \(j\colon\mathbb C\to\overline{\mathbb Q}_\ell\). The **target** \(\mathcal T\) is a finite-dimensional space of good forms on the indefinite unitary group \(\mathrm U(Y_0)\), of dimension \(D\ge1\); it has no evident integral structure, and integrality is read through the lifts below on the definite unitary group \(\mathrm U(Y_m)\). It carries, for each \(m\)-fold *twist* \(\xi\) (a character of \(\mathrm U(1)(\mathbb A_E)\) of weight \(0\) whose tame part \(\psi_w\) at each place \(w\) of a finite set \(Q(\xi)\) satisfies \(\psi_w^{\,j}\ne1\) for \(1\le j\le m\); [[sizes-of-data]], Definition 3; the trivial twist is \(1\)), a linear map \(\Theta_\xi\) into an inner product space, the chain of \(m\) theta lifts whose \(j\)-th lift is twisted by \(\xi^j\); and for each prime place \(\iota\mid\ell\) a module of *integral* forms, those whose images under all \(\Theta_\xi\) with \(\ell\nmid\mathrm{Nm}\,Q(\xi)\) are integral at \(\iota\) ([[target-lattice]], [[twist-for-each-prime]]). A finite family \(y=(y_i)\) in \(\mathcal T\) has

- **index at most \(\delta\)** if there are \(\delta_\ell\ge0\) with \(\sum_\ell\delta_\ell\log\ell\le\delta\) and, for every \(\iota\mid\ell\), a matrix \(u\) with entries integral at \(\iota\) and \(|\det u|_\iota\ge\ell^{-\delta_\ell}\) such that every \(\sum_ku_{ik}y_k\) is integral at \(\iota\);
- **covolume at most \(c\)** if \(\bigl|\det\bigl(\langle\sigma\Theta_1y_i,\sigma\Theta_1y_k\rangle\bigr)_{i,k}\bigr|\le e^{c}\) for every automorphism \(\sigma\) of \(\mathbb C\), where \(\sigma\) acts on the coordinates in which the inner product has a rational matrix.

The index measures how far the family is from being integral, and the covolume is the logarithm of the Gram determinant of its lifts, at every conjugate. By Hadamard's inequality, if \(\|\Theta_1y_i\|_\sigma^2\le e^{B}\) for all \(i\) and \(\sigma\), then \(y\) has covolume at most \(nB\), where \(n\) is the number of vectors.

### The three theorems

The **source** \(\mathcal S\) is a space of algebraic modular forms on a definite unitary group, with integral forms \(\mathcal S^{\mathrm{int}}\); \(\bar G\) is a finite group acting on the forms of the target side; for \(g\in\bar G\), \(\mathfrak p_g\colon\mathcal S\to\mathcal T\) is the translate by \(g\) of a normalised Poincaré map ([[source-forms]], [[target-forms]]).

**Theorem A (short forms).** (a) \(\mathcal S\) is spanned by the forms \(\varphi\in\mathcal S^{\mathrm{int}}\) with
\[
\|\Theta_1\mathfrak p_g\varphi\|_\sigma^2\le\exp\bigl(h-m\,\mathrm{rem}+fa\log^4b\bigr)\qquad\text{for all }g\in\bar G\text{ and all }\sigma .
\]
(b) For every finite \(\Sigma\subset\bar G\), every finite family of forms each lying in some \(\mathfrak p_g(\mathcal S^{\mathrm{int}})\), \(g\in\Sigma\), has index at most \(\#\Sigma\cdot\dim\mathcal S\cdot2fa\log^3b\).

**Theorem B (enough forms).** There is \(\Sigma\subset\bar G\) with
\[
\#\Sigma\cdot\dim\mathcal S\le5D\log(1+2b^2)\qquad\text{and}\qquad\dim\sum_{g\in\Sigma}\mathfrak p_g(\mathcal S)\ge\Bigl(1-\frac4{b^2}\Bigr)D .
\]

**Theorem C (integral forms are long).** Let \(y_1,\dots,y_n\in\mathcal T\) be linearly independent with \(n\ge(1-4/b^2)D\). If the family has index at most \(\delta\) and covolume at most \(c\), then
\[
c+2\delta\ge D\bigl(h-3fa\log^4b\bigr).
\]

Theorem A is an upper bound in which the main amount appears with the remainder subtracted; Theorem C is a lower bound in which it appears alone.

**Theorem (main inequality).** \(m\,\mathrm{rem}\le fa\log^5b\).

## Proof

Write \(E_0=fa\log^4b\) and \(B=h-m\,\mathrm{rem}+E_0\). Take \(\Sigma\) as in Theorem B. By Theorem A (a), the forms \(\varphi\in\mathcal S^{\mathrm{int}}\) with \(\|\Theta_1\mathfrak p_g\varphi\|_\sigma^2\le e^{B}\) for all \(g\), \(\sigma\) span \(\mathcal S\); so their images under the \(\mathfrak p_g\), \(g\in\Sigma\), span \(\sum_{g\in\Sigma}\mathfrak p_g(\mathcal S)\). Choose among these images a basis \(y_1,\dots,y_n\) of that span. Then
\[
\Bigl(1-\frac4{b^2}\Bigr)D\le n\le D .
\]

*Covolume.* Each \(y_i\) satisfies \(\|\Theta_1y_i\|_\sigma^2\le e^{B}\), so by Hadamard's inequality the family has covolume at most \(nB\).

*Index.* By Theorem A (b) and the bound for \(\#\Sigma\), the family has index at most \(\#\Sigma\dim\mathcal S\cdot2fa\log^3b\le D\,I_0\), where \(I_0=10\log(1+2b^2)\,fa\log^3b\).

*Comparison.* Theorem C applies and gives
\[
D\,(h-3E_0)\le n\,(h-m\,\mathrm{rem}+E_0)+2D\,I_0 .
\]
Since \(h+E_0\ge0\) and \(n\le D\), we have \(n(h+E_0)\le D(h+E_0)\). Subtracting, the main amount \(h\) disappears:
\[
n\,m\,\mathrm{rem}\le D\,(4E_0+2I_0).
\]
Finally \(D\le2n\), because \(4/b^2\le\tfrac12\). Dividing by \(n\),
\[
m\,\mathrm{rem}\le2(4E_0+2I_0)=8fa\log^4b+40\log(1+2b^2)\,fa\log^3b\le fa\log^5b ,
\]
the last step because \(\log b\) is large. \(\blacksquare\)

## What cancels, and what it costs

The main amount is at least \(x^4fa\) and is never evaluated: it enters the upper bound through Theorem A and the lower bound through Theorem C, with coefficient \(n\) on one side and \(D\) on the other, and \(n\) is within a factor \(1-4/b^2\) of \(D\) by Theorem B. What survives is the errors, smaller than \(h\) by a factor of at least \(x^4/\log^5b\).

| error, per dimension of the target | from | amount |
|---|---|---|
| size of the lifts | Theorem A (a) | \(fa\log^4b\) |
| index, counted twice | Theorems A (b) and B | \(20\log(1+2b^2)\,fa\log^3b\) |
| covolume | Theorem C | \(3fa\log^4b\) |

So each of the three theorems has to be accurate to a relative error of about \(\log^4b/x^4\): Theorem A must capture the divisibility of the lifts almost exactly, Theorem B may lose only the fraction \(4/b^2\) of the dimension, and Theorem C may lose nothing of the main amount.

The exponent \(\tfrac12\) appears on dividing by \(m\). The remainder is \(a\,\#\Phi_b\,R_{q_0}(x)\) up to negligible terms, so the main inequality gives \(R_{q_0}(x)\le\varphi(q_0)\log^6b/m\) up to those terms, and \(m\ge\sqrt x\) ([[one-sided-bound]]).

## Role in this problem

Three groups of chapters prove the three theorems: Theorem A in [the upper bound](#/book/part-upper), with the divisibility supplied by [the derivatives of theta functions](#/book/part-derivatives); Theorem B in [the spanning theorem](#/book/part-spanning); Theorem C in [the determinant and one lift](#/book/part-determinant) and [the congruences](#/book/part-congruences). The product formula behind Theorem C is [[twist-for-each-prime]].

## Sources

- Lean: `New.Data.span_short_integralRamified_eq_top` and `New.Data.indexLe_normalizedPoincare` (Theorem A), `New.Data.enough_forms` (Theorem B), `New.Data.integral_forms_long` (Theorem C), `New.TwistedLattice.covolumeLe_of_normSqAt_le` (Hadamard), `New.Data.mainAmount_nonneg`, `New.star_inequality` (the main inequality). The twists are the \(m\)-fold twists `New.Data.MFoldTwist` (`New/Reduction/Data/LevelAndTwists.lean`), those of `New.Data.targetLattice`. The statements above, including the constants, were compared with these declarations and with the table of errors in the head of the file that proves the inequality, at commit `72fead10`.
- Liu, *The Rhythm of Primes*, §9.1–9.3 (Theorems A, B, C and Theorem 9.4); the proof above follows it. Rubinstein, *An outline of the shortened proof*, Step 9.
- Related size-against-divisibility arguments: Bombieri 1973 (Stepanov's method); Pritsker 2005 (the Gelfond–Schnirelman method); Bost 2001 and Laurent 1994 (slopes and interpolation determinants).
