This is the centre of the whole proof: three theorems bound one Gram determinant from both sides, a huge main amount cancels in the comparison, the remainder times the length \(m\) of the chain is bounded by the errors, and dividing by \(m\ge\sqrt x\) gives the exponent \(\tfrac12\). From the three theorems to the final bound the book has complete proofs; the proofs of the three theorems themselves are spread over chapters 33–68, and the book has so far read only their statements.

## The quantities compared

Fix a multiple \(q_0\) of \(18480\) and a prime \(d\equiv q_0/2-1\pmod{q_0}\), \(K=\mathbb Q(\sqrt{-d})\). For each large integer \(x\) the proof fixes admissible data ([[sizes-of-data]]): scales \(x<x_1<b\) with \(x^{10^6}\le x_1\) and \(x_1^{10^6}\le b\); the order of differentiation \(a=xb\); the number of lifts \(m\in[\sqrt x,2\sqrt x]\); a rank \(k\ge x^5/2\); the CM field \(E=K(\zeta_{q_1})\), whose \(f\ge x^{11}\) infinite places form a group \(\Phi\cong(\mathbb Z/q_1)^\times\), with the *\(a\)-places* \(\Phi_a\) congruent to \(1\) modulo \(q_0\) and the sparse *\(b\)-places* \(\Phi_b\) congruent to \(-1\); the weight \(\kappa\) of a place is \(b\) on \(\Phi_b\) and \(a/x_1\) elsewhere.

Write \(\Lambda_K(n)=\Lambda(n)(1-\chi_d(n))\) and put
\[
s_{\mathrm{fin}}(y,\tau)=\sum_{\nu\le a}\Lambda_K(\nu)\Bigl(\frac y\nu-\kappa(-\nu\tau)\Bigr)_+,\qquad s_\infty(j)=\log j!+j\log\frac M\Omega .
\]
\(s_{\mathrm{fin}}\) is the divisibility guaranteed for a derivative of order \(y\) at the place \(\tau\) ([New “integers”](#/ideas-cm-integers)), and \(s_\infty\) is the size charged to a derivative of order \(j\). From them one defines ([[total-remainder]]):

- the **main amount** \(h=mk\sum_{\tau\in\Phi}\bigl(s_\infty(\kappa(\tau))-s_{\mathrm{fin}}(\kappa(\tau),\tau)\bigr)\): the part of the cost of \(m\) lifts, differentiating in about \(k\) directions, that the divisibility does not repay; it is at least \(x^4fa\);
- the **remainder** \(\mathrm{rem}=\sum_{\tau\in\Phi_a}\bigl(s_{\mathrm{fin}}(a,\tau)-s_{\mathrm{main}}\bigr)\): the prime sums at the \(a\)-places less their expected value \(s_{\mathrm{main}}=a(\log(a/\bar\kappa)+c_1)\).

The identity of the two cut-offs writes the remainder through prime remainders ([[one-sided-bound]], Proposition 2) {{status:proof}}:
\[
\mathrm{rem}=a\Bigl(\#\Phi_b\bigl(R_{q_0}(x)-R_{q_0}(x_1)\bigr)+\#\Phi_a\,R_1(x_1)\Bigr).
\]
The terms at \(x_1\) are negligible by the prime number theorem, so \(\mathrm{rem}\) is essentially \(a\,\#\Phi_b\,R_{q_0}(x)\): an upper bound for \(\mathrm{rem}\) is an upper bound for \(R_{q_0}(x)\).

## Three theorems

The target \(\mathcal T\) is a \(D\)-dimensional space of good forms on the indefinite unitary group \(\mathrm U(Y_0)\) (\(Y_0\) has \(\lfloor m/2\rfloor\) minus signs). For each twist \(\xi\) (an anticyclotomic Hecke character), \(\Theta_\xi\) is the chain of \(m\) theta lifts \(Y_0\to\cdots\to Y_m\), which ends at the definite unitary group \(\mathrm U(Y_m)\); the integrality of target forms is read through \(\Theta_\xi\) on \(Y_m\) ([[target-lattice]]). The source space \(\mathcal S\) consists of algebraic modular forms on the definite unitary group \(\mathrm U(X_0)\), and its forms enter \(\mathcal T\) through normalised Poincaré maps \(\mathfrak p_g\), \(g\) running over a finite group \(\bar G\). The **covolume** is the logarithm of the Gram determinant of the images under \(\Theta_1\) at every conjugate, and the **index** measures how far a family is from being integral ([[main-inequality]]). Write \(E_0=fa\log^4b\).

**Theorem A (short forms).** \(\mathcal S\) is spanned by integral forms \(\varphi\) with \(\|\Theta_1\mathfrak p_g\varphi\|_\sigma^2\le\exp(h-m\,\mathrm{rem}+E_0)\) for all \(g\) and \(\sigma\); and for a finite \(\Sigma\subset\bar G\), every finite family whose members each lie in some \(\mathfrak p_g(\mathcal S^{\mathrm{int}})\), \(g\in\Sigma\), has index at most \(\#\Sigma\cdot\dim\mathcal S\cdot2fa\log^3b\).

**Theorem B (enough forms).** There is \(\Sigma\subset\bar G\) with \(\#\Sigma\dim\mathcal S\le5D\log(1+2b^2)\) such that \(\sum_{g\in\Sigma}\mathfrak p_g(\mathcal S)\) has dimension at least \((1-4/b^2)D\).

**Theorem C (integral forms are long).** If \(n\ge(1-4/b^2)D\) linearly independent forms in \(\mathcal T\) have index at most \(\delta\) and covolume at most \(c\), then \(c+2\delta\ge D\,(h-3E_0)\).

For the proofs of the three theorems the book has so far read only the statements {{status:statement}}: A is in [The upper bound](#/book/part-upper), using [Derivatives of theta functions](#/book/part-derivatives); B is in [Spanning](#/book/part-spanning); C is in [The determinant and one lift](#/book/part-determinant) and [Congruences](#/book/part-congruences).

## What cancels

By A and B, take \(n\) short integral forms in \(\mathcal T\) as a basis. By Hadamard's inequality their covolume is at most \(n(h-m\,\mathrm{rem}+E_0)\); their index is at most \(D\,I_0\), \(I_0=10\log(1+2b^2)\,fa\log^3b\). Theorem C gives
\[
D\,(h-3E_0)\le n\,(h-m\,\mathrm{rem}+E_0)+2D\,I_0 .
\]
Both sides contain the main amount \(h\), with coefficients \(D\) and \(n\) that differ only by the factor \(1-4/b^2\); \(h\) cancels, and with \(D\le2n\) one gets

**The main inequality.** \(m\,\mathrm{rem}\le fa\log^5b\) ([[main-inequality]]) {{status:proof}}.

The main amount is at least \(x^4fa\), but its value is never needed: it enters the upper bound through A and the lower bound through C. The errors that remain are all smaller than it by at least a factor \(x^4/\log^5b\): the size of the lifts, \(fa\log^4b\) (Theorem A); the index, counted twice, \(20\log(1+2b^2)fa\log^3b\) (Theorems A and B); the covolume, \(3fa\log^4b\) (Theorem C). So each theorem must be almost exact: A must capture the divisibility of the lifts almost exactly, B may lose only a share \(4/b^2\) of the dimension, and C may lose no part of the main amount.

Inside Theorem A there are two more cancellations: the exponent \(g_\ell\) asked of each prime \(\ell\) (the gain) cancels between the size and the valuations; and the constant \(\tfrac{L'}L(1,\chi_d)\) cancels between \(s_\infty(a)\) and \(s_{\mathrm{main}}\) ([New “integers”](#/ideas-cm-integers)).

## Where one half comes from

From the identity of the two cut-offs and the main inequality ([[one-sided-bound]], Proposition 3) {{status:proof}},
\[
R_{q_0}(x)\le\frac{\varphi(q_0)\log^6b}{m}+|R_{q_0}(x_1)|+\log b\cdot|R_1(x_1)| .
\]
\(\log^5b\) comes from the main inequality and one more \(\log b\) from \(\#\Phi_a/\#\Phi_b\le\log b\); the factor \(1/m\) is the gain of the chain: the remainder enters the upper bound of Theorem A once for each of the \(m\) lifts. The data have \(m\ge\sqrt x\) and \(\log b\le2x^{\eta}\), and the terms at \(x_1\) are less than \(x^{-2}\) by the prime number theorem, so
\[
R_{q_0}(x)\le\bigl(64\varphi(q_0)+3\bigr)\,x^{-1/2+6\eta},
\]
and \(7\eta\le\varepsilon\) gives \(R_{q_0}(x)\le x^{-1/2+\varepsilon}\) {{status:proof}}.

The exponent \(\tfrac12\) is the reciprocal of the exponent in \(m\asymp\sqrt x\), and the shape is that of Stepanov's balance: the gain is \(1/m\), the costs grow like \(m^2\). Three inequalities in the proof require \(m^2\) to be at most \(x\) times a power of \(\log b\) (the cost of one lift and the denominators of the twists in Theorem C, the loss at the level \(N\) in Theorem A); taking \(m=x^{1/2+\theta}\) makes the bound worse by a factor at least \(x^{5\theta}\) ([[one-sided-bound]], Proposition 5). The sizes of all quantities are in the table of [[sizes-of-data]].

## Sources

- Definitions and the identity: Lean `New.Data.primeSum`, `New.Data.jetSize`, `New.Data.mainAmount`, `New.Data.totalRemainder`, `New.Data.totalRemainder_eq` (commit `72fead10`); proofs on [[total-remainder]] and [[one-sided-bound]].
- The signs of the spaces: `GUIDE.md` §2, Lean `New.Data.signsY` and `New.Data.negCount_gridSigns` (\(Y_j\) has \(\lfloor(m-j)/2\rfloor\) minus signs), the target forms `New.Data.targetForms` and the head of `New/Reduction/IntegralTargetForms.lean` (commit `72fead10`).
- The three theorems and the main inequality: Lean `New.Data.span_short_integralRamified_eq_top`, `New.Data.indexLe_normalizedPoincare` (Theorem A), `New.Data.enough_forms` (Theorem B), `New.Data.integral_forms_long` (Theorem C), `New.star_inequality` (commit `72fead10`), and the table of errors at the head of the file that proves the inequality; proof on [[main-inequality]].
- The final bound: Lean `New.Data.primeRemainder_le`, `New.eventually_primeRemainder_natCast_le`, `New.eventually_primeRemainder_le_rpow` (commit `72fead10`).
- Liu, *The Rhythm of Primes* ([paper-liu-rhythm](#/paper/paper-liu-rhythm)), §2.4–2.7 (the cancellation of the gains, the sizes), §9 (Theorems A, B, C and Theorem 9.4, pp. 36–37; Theorem 9.6, p. 37).
- Rubinstein, *An outline of the shortened proof* ([paper-rubinstein-outline](#/paper/paper-rubinstein-outline)), steps 9–10 and the section “Iteration and the square root”.
