## Definition

Write \(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\) ([[gamma-function]]). Let \(\chi\) be a [[dirichlet-character|Dirichlet character]] modulo \(N\) with parity index \(\mathfrak a\) (\(\chi(-1)=(-1)^{\mathfrak a}\), [[character-parity]]). The **gamma factor** of \(\chi\) is
\[
\gamma_\chi(s)=\Gamma_{\mathbb R}(s+\mathfrak a)=\pi^{-(s+\mathfrak a)/2}\,\Gamma\Bigl(\frac{s+\mathfrak a}2\Bigr),
\]
and the **completed L-function** of \(\chi\) is
\[
\Lambda(s,\chi)=\gamma_\chi(s)\,L(s,\chi).
\]
This definition makes sense for every character of every modulus; the gamma factor depends only on the parity. For the character of modulus \(1\), \(\Lambda(s,\mathbf 1_1)=\Gamma_{\mathbb R}(s)\zeta(s)\) is the [[completed-zeta|completed zeta function]].

For a primitive character (so that \(N\) is the conductor) one usually takes the symmetric normalisation
\[
\xi(s,\chi)=\Bigl(\frac N\pi\Bigr)^{(s+\mathfrak a)/2}\Gamma\Bigl(\frac{s+\mathfrak a}2\Bigr)L(s,\chi)=N^{(s+\mathfrak a)/2}\,\Lambda(s,\chi).
\]
The two differ by the entire factor \(N^{(s+\mathfrak a)/2}\), which vanishes nowhere, so they have the same zeros and poles. The [[functional-equation-dirichlet|functional equation]] reads, in the two normalisations,
\[
\xi(s,\chi)=\varepsilon(\chi)\,\xi(1-s,\bar\chi),\qquad
\Lambda(1-s,\chi)=\varepsilon(\chi)\,N^{s-1/2}\,\Lambda(s,\bar\chi),
\]
where \(\varepsilon(\chi)\) is the root number ([[gauss-sum]]). To pass from the form for \(\xi\) to the form for \(\Lambda\), replace \(s\) by \(1-s\), use \(\varepsilon(\chi)\varepsilon(\bar\chi)=1\), and substitute \(\xi=N^{(s+\mathfrak a)/2}\Lambda\).

The zeros and poles of the completed L-function can be described exactly in terms of local orders.

First, \(\Gamma\) has no zeros and \(1/\Gamma\) is entire, so \(1/\gamma_\chi\) is entire, and its zeros are exactly the points \(s=-\mathfrak a-2k\) (\(k\ge0\)), all simple. Hence \(L(s,\chi)=\Lambda(s,\chi)\cdot\gamma_\chi(s)^{-1}\) is an identity between meromorphic functions, and at every point \(s_0\)
\[
\operatorname{ord}_{s_0}L(s,\chi)=\operatorname{ord}_{s_0}\Lambda(s,\chi)+\begin{cases}1,&s_0\in\{-\mathfrak a,-\mathfrak a-2,\dots\},\\0,&\text{otherwise}.\end{cases}
\]

Second, on the right half-plane \(\operatorname{Re}s>0\) the real part of \((s+\mathfrak a)/2\) is positive, so it is not a pole of \(\Gamma\), and \(\gamma_\chi(s)\) is finite and non-zero ([[endgame-reduction]]). Therefore on \(\operatorname{Re}s>0\) the functions \(L(s,\chi)\) and \(\Lambda(s,\chi)\) have the same zeros, with the same orders; the simple pole of the \(L\)-function of a principal character at \(s=1\) is kept unchanged in \(\Lambda\).

Third, if \(\chi\) is a non-principal primitive character, \(\Lambda(s,\chi)\) is entire (it is the Mellin transform of a theta series, see [[functional-equation-dirichlet]]), and by the functional equation it does not vanish on \(\operatorname{Re}s<0\) or on \(\operatorname{Re}s=0\). Inserting this into the first point: the zeros of \(L(s,\chi)\) in the left half-plane are exactly the points \(s=-\mathfrak a-2k\), all simple; these are the trivial zeros. The zeros of \(\Lambda\) are exactly the non-trivial zeros of \(L\).

Fourth, the remaining cases follow from this. If \(\chi\) is non-principal but not primitive, \(\Lambda(s,\chi)=\Lambda(s,\chi^*)\prod_{p\mid N}(1-\chi^*(p)p^{-s})\) (\(\chi\) and \(\chi^*\) have the same parity, [[l-function-imprimitive-factors]]); it is still entire and has additional zeros only on the imaginary axis. The character of modulus \(1\) is the exception: \(\zeta(0)=-\tfrac12\neq0\), the pole of \(\Gamma_{\mathbb R}(s)\) at \(s=0\) is not cancelled, and so \(\Lambda(s,\mathbf 1_1)\) has simple poles at both \(s=0\) and \(s=1\). For \(N>1\), \(\Lambda(s,\mathbf 1_N)=\Lambda(s,\mathbf 1_1)\prod_{p\mid N}(1-p^{-s})\); the zero of the product at \(s=0\) cancels this pole, and only the pole at \(s=1\) remains.

## Intuition

\(\Gamma_{\mathbb R}(s)=\int_{\mathbb R}e^{-\pi x^2}|x|^{s}\,\tfrac{dx}{|x|}\) is the local zeta integral of the real numbers and can be regarded as the Euler factor at the infinite place: a finite place \(p\) contributes \((1-\chi(p)p^{-s})^{-1}\), the infinite place contributes \(\Gamma_{\mathbb R}(s+\mathfrak a)\), and the conductor contributes \(N^{s/2}\). Once the factor at infinity is included, the completed L-function is the Mellin transform of a theta series, and only then does the functional equation become a clean symmetry \(s\leftrightarrow1-s\).

## Examples

\(\chi_{-3}\) (odd, \(N=3\)). \(\xi(s,\chi_{-3})=(3/\pi)^{(s+1)/2}\Gamma(\tfrac{s+1}2)L(s,\chi_{-3})\). At \(s=1\), \(L(1,\chi_{-3})=\tfrac{\pi}{3\sqrt3}\), so \(\xi(1)=\tfrac3\pi\cdot\Gamma(1)\cdot\tfrac{\pi}{3\sqrt3}=\tfrac1{\sqrt3}\). At \(s=0\), \(L(0,\chi_{-3})=-\tfrac13\bigl(1\cdot1+2\cdot(-1)\bigr)=\tfrac13\), so \(\xi(0)=\bigl(\tfrac3\pi\bigr)^{1/2}\Gamma(\tfrac12)\cdot\tfrac13=\tfrac1{\sqrt3}\). \(\xi(0)=\xi(1)\) is exactly what the functional equation requires, since \(\chi_{-3}\) is real with root number \(1\). In the normalisation without the conductor, \(\Lambda(1)=\pi^{-1}\Gamma(1)\cdot\tfrac{\pi}{3\sqrt3}=\tfrac1{3\sqrt3}\) and \(\Lambda(0)=\pi^{-1/2}\Gamma(\tfrac12)\cdot\tfrac13=\tfrac13\); they satisfy \(\Lambda(0)=3^{1/2}\,\Lambda(1)\), which is \(\Lambda(1-s,\chi)=\varepsilon(\chi)N^{s-1/2}\Lambda(s,\bar\chi)\) at \(s=1\).

\(\chi_5=(\cdot/5)\) (even, \(N=5\)). \(\xi(s,\chi_5)=(5/\pi)^{s/2}\Gamma(s/2)L(s,\chi_5)\). At \(s=1\), \(\xi(1)=(5/\pi)^{1/2}\Gamma(\tfrac12)L(1,\chi_5)=\sqrt5\,L(1,\chi_5)=2\log\tfrac{1+\sqrt5}2\approx0.962424\) (the class number formula, [[quadratic-character-field]]). At \(s=0\), \(\Gamma(s/2)\sim2/s\) has a simple pole while \(L(0,\chi_5)=0\) (the example in [[character-parity]]); the two cancel, and \(\xi(0)=2L'(0,\chi_5)\). The root number is \(1\), so the functional equation gives \(\xi(0)=\xi(1)\), that is, \(L'(0,\chi_5)=\log\tfrac{1+\sqrt5}2\approx0.481212\); differentiating \(L(s,\chi_5)\) numerically gives the same value.

Trivial zeros. For an odd character, \(\Gamma((s+1)/2)\) has poles at \(s=-1,-3,\dots\) while \(\xi\) is finite there, so \(L(-1,\chi_{-3})=L(-3,\chi_{-3})=\dots=0\).

A numerical check of the functional equation for all primitive characters of modulus at most \(30\) (in the normalisation \(\xi\)) is in the [computations](#/computations?at=functional-equations).

## Role in this problem

The passage from the half-plane to the critical line ([[endgame-reduction]]) uses the completed L-function in the critical strip. Let \(\psi\) be primitive, \(0<\operatorname{Re}s<1\) and \(L(s,\psi)=0\). By the second point, \(\Lambda(s,\psi)=0\); the functional equation gives \(\Lambda(1-s,\bar\psi)=0\); \(1-s\) also lies in the right half-plane, and the second point once more gives \(L(1-s,\bar\psi)=0\). If \(\operatorname{Re}s<\tfrac12\), then \(\operatorname{Re}(1-s)>\tfrac12\), which contradicts non-vanishing on the half-plane \(\operatorname{Re}s>\tfrac12\). So non-vanishing on the half-plane implies that all zeros in the critical strip lie on the critical line. This uses only that the gamma factor does not vanish on the right half-plane, and no cancellation in the left half-plane.

In the [[choice-of-d]] the completed L-function appears as \(\Gamma_j(s)L(s,\chi)\), with \(\Gamma_j(s)=\tfrac12\Gamma_{\mathbb R}(s+j)\), the Mellin transform of the theta series of a primitive twist ([[dirichlet-theta-series]]). There the gamma factor must be bounded below on a rectangle in \(\tfrac12\le\operatorname{Re}s\le1\), which holds because \(\Gamma_{\mathbb R}(s+j)\) has neither zeros nor poles in \(\operatorname{Re}s>0\).

## Common pitfalls

Do not mix the two normalisations: the functional equation of \(\xi\) has no power of the conductor, while that of \(\Lambda\) has the extra factor \(N^{s-1/2}\); applying the formula of one normalisation to the other is off by a power of \(N\).

The gamma factor is not harmless in the left half-plane: at \(s=-\mathfrak a-2k\), \(\gamma_\chi\) has a pole, and the order of \(L\) is one more than that of \(\Lambda\). So “\(L\) and \(\Lambda\) have the same zeros” holds only in the right half-plane.

## Sources

- Davenport 2000: gamma factors, \(\xi(s,\chi)\) and theta series, trivial zeros.
- Iwaniec–Kowalski 2004: completed L-functions and the local factor at infinity.
- Tate 1967: local zeta integrals.
- Lean, commit `72fead10`: Mathlib's `DirichletCharacter.gammaFactor`, `DirichletCharacter.completedLFunction` and `DirichletCharacter.LFunction_eq_completed_div_gammaFactor`; `New.gammaFactor_eq_zero_or_LFunction_one_sub_eq_zero` in `Lib/Analytic/ZeroSymmetry.lean`; `New.gaussianMellin_eq` (\(\Gamma_j(s)=\Gamma_{\mathbb R}(s+j)/2\)) and `New.hasMellin_thetaSeries_char` in `Lib/Analytic/DirichletTheta.lean`.
