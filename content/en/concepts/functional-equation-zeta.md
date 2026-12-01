## Statement

Write \(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\) ([[gamma-function]]) and \(\Lambda(s)=\Gamma_{\mathbb R}(s)\zeta(s)\) ([[completed-zeta]]).

\(\Lambda\) continues to a meromorphic function on \(\mathbb C\) with simple poles only at \(s=0\) and \(s=1\), and
\[
\Lambda(1-s)=\Lambda(s).
\]
Equivalently, as an identity between meromorphic functions on \(\mathbb C\),
\[
\zeta(1-s)=2(2\pi)^{-s}\,\Gamma(s)\cos\Bigl(\frac{\pi s}2\Bigr)\zeta(s).
\]
For \(s\notin\{1,0,-1,-2,\dots\}\) every factor on both sides of the second formula is finite, and it is an equality of numbers.

The first is called the symmetric form, the second the asymmetric form.

## Proof

Let \(\vartheta(t)=\sum_{n\in\mathbb Z}e^{-\pi n^2t}\) for \(t>0\) and \(\omega(t)=\tfrac12(\vartheta(t)-1)=\sum_{n\ge1}e^{-\pi n^2t}\). The Fourier transform of \(e^{-\pi x^2t}\) is \(t^{-1/2}e^{-\pi\xi^2/t}\), and the Poisson summation formula \(\sum_nf(n)=\sum_n\hat f(n)\) gives
\[
\vartheta(1/t)=\sqrt t\,\vartheta(t),\qquad\text{that is,}\qquad \omega(1/t)=\sqrt t\,\omega(t)+\tfrac12\bigl(\sqrt t-1\bigr).
\]
For \(\operatorname{Re}s>1\), integrating term by term with \(\int_0^\infty e^{-\pi n^2t}t^{s/2}\tfrac{dt}t=\pi^{-s/2}\Gamma(s/2)n^{-s}\) (absolute convergence allows the interchange) gives \(\Lambda(s)=\int_0^\infty\omega(t)\,t^{s/2}\tfrac{dt}t\). Split the integral at \(t=1\), substitute \(t\mapsto1/t\) on \((0,1)\) and use the transformation formula:
\[
\int_0^1\omega(t)t^{s/2}\frac{dt}t=\int_1^\infty\omega(t)t^{(1-s)/2}\frac{dt}t+\frac12\int_1^\infty\bigl(t^{(1-s)/2}-t^{-s/2}\bigr)\frac{dt}t=\int_1^\infty\omega(t)t^{(1-s)/2}\frac{dt}t+\frac1{s-1}-\frac1s .
\]
So for \(\operatorname{Re}s>1\)
\[
\Lambda(s)=\frac1{s(s-1)}+\int_1^\infty\bigl(t^{s/2}+t^{(1-s)/2}\bigr)\,\omega(t)\,\frac{dt}t .
\]
Since \(\omega(t)\) decays like \(e^{-\pi t}\) as \(t\to\infty\), the integral on the right is an entire function of \(s\), and the right side as a whole is invariant under \(s\mapsto1-s\). This gives at once the continuation of \(\Lambda\), its poles and its symmetry.

The asymmetric form follows from the symmetric one and two formulas for \(\Gamma\). From \(\zeta=\Lambda/\Gamma_{\mathbb R}\), \(\zeta(1-s)=\zeta(s)\cdot\Gamma_{\mathbb R}(s)/\Gamma_{\mathbb R}(1-s)\), and
\[
\frac{\Gamma_{\mathbb R}(s)}{\Gamma_{\mathbb R}(1-s)}=\frac{\Gamma_{\mathbb R}(s)\Gamma_{\mathbb R}(1+s)}{\Gamma_{\mathbb R}(1-s)\Gamma_{\mathbb R}(1+s)}=\frac{2(2\pi)^{-s}\Gamma(s)}{\pi^{-1}\,\Gamma\bigl(\tfrac{1-s}2\bigr)\Gamma\bigl(\tfrac{1+s}2\bigr)}=2(2\pi)^{-s}\Gamma(s)\cos\Bigl(\frac{\pi s}2\Bigr),
\]
using the duplication formula \(\Gamma_{\mathbb R}(s)\Gamma_{\mathbb R}(s+1)=2(2\pi)^{-s}\Gamma(s)\) in the numerator and the reflection formula \(\Gamma(\tfrac{1-s}2)\Gamma(\tfrac{1+s}2)=\pi/\cos(\pi s/2)\) in the denominator.

## Intuition

Two different maps are involved, and they should not be confused. The map \(s\mapsto1-s\) is the half-turn about the point \(\tfrac12\); it takes \(\Lambda\) to itself. Since the coefficients are real, also \(\Lambda(\bar s)=\overline{\Lambda(s)}\). The composite is \(s\mapsto1-\bar s\), and this is the mirror reflection in the critical line \(\operatorname{Re}s=\tfrac12\); the set of zeros is invariant under all three maps. The source of the symmetry is the self-duality of the integer lattice: Poisson summation says precisely that the dual lattice of \(\mathbb Z\subset\mathbb R\) is again \(\mathbb Z\).

The functional equation also determines the growth of \(\zeta\) in the vertical direction. The factor in the asymmetric form has modulus about \((|t|/2\pi)^{\sigma-1/2}\) (Stirling's formula), so on \(\operatorname{Re}s=-\delta\) the size of \(|\zeta|\) is about \(|t|^{1/2+\delta}\), while on \(\operatorname{Re}s=1+\delta\) it is bounded. Interpolating between the two lines with the Phragmén–Lindelöf principle gives the convexity bound: \(\zeta(\tfrac12+it)=O_\varepsilon\bigl((1+|t|)^{1/4+\varepsilon}\bigr)\) for every \(\varepsilon>0\). The [[lindelof-hypothesis]] asserts \(\zeta(\tfrac12+it)=O_\varepsilon\bigl((1+|t|)^{\varepsilon}\bigr)\) for every \(\varepsilon>0\); it is a consequence of the Riemann Hypothesis.

The functional equation of \(\zeta\) is the first of a large family: every primitive Dirichlet character, every number field and every automorphic representation has a completed \(L\)-function with a functional equation of the form \(\Lambda(1-s,\tilde\pi)=\varepsilon\,\Lambda(s,\pi)\). For \(\zeta\) the root number is \(\varepsilon=1\) and the dual is \(\zeta\) itself.

## Examples

Take \(s=4\):
\[
\zeta(-3)=2(2\pi)^{-4}\,\Gamma(4)\cos(2\pi)\,\zeta(4)=\frac{2\cdot6}{16\pi^4}\cdot\frac{\pi^4}{90}=\frac1{120},
\]
in agreement with \(\zeta(-3)=-B_4/4=\tfrac1{120}\) (\(B_4=-\tfrac1{30}\)).

The symmetric form at \(s=2\) and \(s=-1\): \(\Lambda(2)=\pi^{-1}\Gamma(1)\zeta(2)=\tfrac\pi6\); on the other side \(\Gamma(-\tfrac12)=-2\sqrt\pi\) and \(\zeta(-1)=-\tfrac1{12}\), so
\[
\Lambda(-1)=\pi^{1/2}\,\Gamma\bigl(-\tfrac12\bigr)\,\zeta(-1)=\sqrt\pi\cdot(-2\sqrt\pi)\cdot\Bigl(-\frac1{12}\Bigr)=\frac\pi6 .
\]

Growth in the left half-plane: at \(s=2-100i\) the factor \(|2(2\pi)^{-s}\Gamma(s)\cos(\pi s/2)|\approx63.497\) is almost equal to \((100/2\pi)^{3/2}\approx63.494\); \(|\zeta(2-100i)|\approx1.1920\), hence \(|\zeta(-1+100i)|\approx75.688\). On the line \(\operatorname{Re}s=-1\), \(\zeta\) grows like \(|t|^{3/2}\), while at the mirror points on \(\operatorname{Re}s=2\) it is bounded.

The cosine factor vanishes at the odd integers. \(s=3,5,7,\dots\) give the trivial zeros \(\zeta(-2)=\zeta(-4)=\dots=0\) ([[trivial-zeros]]). At \(s=1\) the cosine vanishes while \(\zeta(s)\) has a pole; the product is finite and the result is \(\zeta(0)=-\tfrac12\neq0\). At \(s=-1,-3,\dots\) the zeros of the cosine cancel the poles of \(\Gamma(s)\). The functional equations of all characters of modulus at most 30 have been checked numerically, see [the computations](#/computations?at=functional-equations).

## Role in this problem

The functional equation confines the non-trivial zeros to the critical strip and makes them symmetric about the critical line; therefore "\(\zeta\) has no zeros in \(\operatorname{Re}s>\tfrac12\)" is equivalent to the Riemann Hypothesis. But the functional equation alone does not imply the Riemann Hypothesis: the function constructed by Davenport and Heilbronn, a linear combination of two \(L\)-functions, satisfies a functional equation of the same kind but has no Euler product; it has infinitely many zeros in \(\operatorname{Re}s>1\), and numerical computation has found zeros of it in \(\tfrac12<\operatorname{Re}s<1\) as well.

The last step of the main line uses the symmetric form ([[endgame-reduction]], Theorem 5 with \(M=1\)). Let \(\zeta(s)=0\) with \(s\ne1\) and \(s\) not a trivial zero. Since \(\zeta(0)=-\tfrac12\), also \(s\ne0\), so \(\Gamma_{\mathbb R}(s)\) is finite, \(\Lambda(s)=\Gamma_{\mathbb R}(s)\zeta(s)=0\), and hence \(\Lambda(1-s)=0\); as \(1-s\ne0,1\) and \(1/\Gamma_{\mathbb R}\) is entire, \(\zeta(1-s)=0\). Applying "\(\zeta\) has no zeros on \(\operatorname{Re}s>\tfrac12\) other than at \(s=1\)" at \(s\) and at \(1-s\) gives \(\operatorname{Re}s=\tfrac12\). The derivation is not confined to the critical strip: a zero in \(\operatorname{Re}s\le0\) other than a trivial zero would be reflected to \(\operatorname{Re}s\ge1\) and is excluded too. For Dirichlet \(L\)-functions the derivation uses the [[functional-equation-dirichlet]] of primitive characters, which replaces \(\chi\) by \(\bar\chi\).

## Sources

- Riemann 1859: the functional equation and the theta function proof.
- Titchmarsh 1986: the theta function proof and both forms of the functional equation; growth in the vertical direction, the convexity bound and the Lindelöf hypothesis; the example of Davenport and Heilbronn.
- Davenport 2000: the theta function and Poisson summation.
- Liu, *The Rhythm of Primes*, Theorem 9.8 (p. 38).
- Lean, commit `72fead10`: `New.zeta_zeros_on_line` (`New/Main.lean`); Mathlib's `completedRiemannZeta_one_sub`, `riemannZeta_one_sub`.
- The numerical values for the growth in the left half-plane: computed with mpmath; the numerical check of the functional equations: the computation functional-equations.
