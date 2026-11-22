## Statement

**The step kernel.** For \(c>0\), \(y>0\) and \(T>0\) put
\[
I(y,T)=\frac1{2\pi i}\int_{c-iT}^{c+iT}y^s\,\frac{ds}{s},\qquad
\delta(y)=\begin{cases}0,&0<y<1,\\ \tfrac12,&y=1,\\ 1,&y>1.\end{cases}
\]
Then \(|I(y,T)-\delta(y)|<y^c\min\bigl(1,\ (T|\log y|)^{-1}\bigr)\) for \(y\neq1\), and \(|I(1,T)-\tfrac12|<c/T\).

**Truncated Perron formula.** Let the [[dirichlet-series|Dirichlet series]] \(F(s)=\sum_{n\ge1}a_nn^{-s}\) converge absolutely on the line \(\operatorname{Re}s=c>0\), and let \(x>0\), \(T>0\). Applying the estimate to \(y=x/n\) and summing over \(n\) (absolute convergence allows the sum and the integral to be interchanged) gives
\[
{\sum_{n\le x}}'a_n=\frac1{2\pi i}\int_{c-iT}^{c+iT}F(s)\,\frac{x^s}{s}\,ds+R(x,T),\qquad
|R(x,T)|\le\sum_{n\neq x}|a_n|\Bigl(\frac xn\Bigr)^c\min\Bigl(1,\frac1{T|\log(x/n)|}\Bigr)+\frac cT\,|a_x| ,
\]
where \(\sum'\) means that, for integer \(x\), the term \(n=x\) is counted with weight \(\tfrac12\), and the last term occurs only for integer \(x\). As \(T\to\infty\), \(R\to0\); along the whole line the integral converges only conditionally.

**Smoothed form.** For \(c>1\) and \(y>0\),
\[
\frac1{2\pi i}\int_{(c)}y^s\,\frac{ds}{s(s-1)}=(y-1)_+ ,
\]
with an absolutely convergent integral, since \(|s(s-1)|^{-1}\asymp|t|^{-2}\) (the check by residues is on [[dirichlet-series]]). Hence, if \(F\) converges absolutely on \(\operatorname{Re}s=c>1\), then for all \(x>0\)
\[
\sum_{n\le x}a_n\Bigl(\frac xn-1\Bigr)=\frac1{2\pi i}\int_{(c)}F(s)\,\frac{x^s}{s(s-1)}\,ds ,
\]
with no truncation and no error term. With \(a_n=\Lambda(n)\) and \(F=-\zeta'/\zeta\) the left side is the ramp sum inside the [[smoothed-chebyshev-functions|smoothed Chebyshev function]] \(G\).

## Intuition

The integral of the kernel \(y^s/s\) along a vertical line is a switch: for \(y>1\) one moves the line to the left and crosses the pole at \(s=0\), of residue 1; for \(y<1\) one moves it to the right and crosses nothing. Truncating at height \(T\) blurs the switch over the range \(|\log y|\lesssim1/T\), so the error comes from the coefficients with \(n\) close to \(x\).

The step function \(\mathbf 1_{n\le x}\) jumps, so its Mellin transform decays only like \(1/|t|\) and the integral converges only conditionally. The ramp \((x/n-1)_+\) is continuous, the kernel decays like \(1/|t|^2\), the integral converges absolutely, and moving the line later needs no truncation. The price is that the left side is no longer the partial sum itself but an integral of it: with \(A(u)=\sum_{n\le u}a_n\), the identity \(x\int_n^x u^{-2}\,du=x/n-1\) gives
\[
\sum_{n\le x}a_n\Bigl(\frac xn-1\Bigr)=x\int_1^xA(u)\,\frac{du}{u^2}.
\]

## Examples

**\(a_n=1\), step kernel.** Here \(F=\zeta\). Moving the line from \(c=2\) to the left, the pole at \(s=1\) gives \(x\) and the one at \(s=0\) gives \(\zeta(0)=-\tfrac12\); the main term is \(x-\tfrac12\). But \(\lfloor x\rfloor-(x-\tfrac12)=\tfrac12-\{x\}\) is a sawtooth that does not decay: the remaining integral has to represent it, and no shift of the line can make it small.

**\(a_n=1\), smooth kernel.** \(\sum_{n\le x}(x/n-1)=\frac1{2\pi i}\int_{(2)}\zeta(s)x^s\,\frac{ds}{s(s-1)}\). At \(s=1\), \(\zeta(s)=\tfrac1{s-1}+\gamma+O(s-1)\) and \(\tfrac{x^s}{s(s-1)}=\tfrac{x}{s-1}\bigl(1+(s-1)\log x\bigr)\bigl(1-(s-1)\bigr)+O(1)\), so the residue at the double pole is \(x\log x-(1-\gamma)x\); at \(s=0\) the residue is \(\zeta(0)\cdot\tfrac1{0-1}=\tfrac12\). Moving the line on to \(\operatorname{Re}s=c'\in(-\tfrac12,0)\), where \(\zeta(c'+it)\ll|t|^{1/2-c'}\) by the functional equation, the remaining integral is \(O(x^{c'})\):
\[
\sum_{n\le x}\Bigl(\frac xn-1\Bigr)=x\log x-(1-\gamma)x+\tfrac12+O(x^{c'}).
\]
Check at \(x=10\): the left side is \(10H_{10}-10=19.28968\), the main terms are \(23.02585-4.22784+0.5=19.29801\), and the difference \(-0.00833\) is the next Euler–Maclaurin term \(-1/(12x)\).

**\(a_n=\Lambda(n)\).** The same computation gives the explicit formula for \(G\), see [[contour-shift-residues]]; numerical values of \(G(x)\) are in the Computations section.

## Role in this problem

- **Why the ramp weight.** Part I weights \(G\) and \(G_\chi\) with the ramp \((x/n-1)_+\) precisely so that the smoothed form holds: the kernel \(1/(s(s-1))\) makes the inverse Mellin integral absolutely convergent, and so is the sum over zeros in the explicit formula ([[explicit-formula]]). The heuristic “RH is equivalent to \(G(x)=O(x^{1/2+\varepsilon})\)” goes this way ([[chebyshev-normalisation-heuristic]]).
- **The criterion uses only the forward direction.** The [[windowed-landau-criterion]] does not invert: it computes the Mellin transform of \(G\) and studies its poles, and the argument never uses the explicit formula {{status:paper}}. In the archive this forward identity is `Deduction.mellin_ramp`: for \(n\ge1\) and \(\operatorname{Re}s>1\), \(\int_1^\infty\max(y/n-1,0)\,y^{-s-1}dy=n^{-s}/(s(s-1))\) {{status:code-review}}.
- **The truncated form elsewhere in the archive.** The directory `Development/AbelianVarietyTheory/Proofs/GlobalInterpolation/` contains the step-kernel lemma `GlobalTheory.PerronKernel.truncated_perron_kernel` (the first inequality above, with an unspecified constant) and a truncated explicit formula for primitive characters, `GlobalTheory.ExplicitFormula.truncated_explicit_formula`, which `ExplicitFormulaAndWindowCount.lean` in the same directory uses {{status:code-review}}. Whether they lie in the dependency cone of the final theorems, this site has not traced {{status:unverified}}.

## Common pitfalls

- **The term \(n=x\).** The step kernel gives \(\tfrac12\) at \(y=1\), so in Perron's formula the term at an integer \(x\) counts half; the smoothed form has no such issue, since the ramp vanishes at \(n=x\).
- **Taking the smoothed form for “Perron's formula with a smaller error”.** It is an exact identity for a different sum (an integral of the partial sums); to return to the partial sums one differences once more, and the error reappears there.
- **Ignoring absolute convergence.** Interchanging sum and integral needs absolute convergence of \(F\) on the line of integration; for \(-\zeta'/\zeta\) this means \(c>1\), so the line must start in the region of convergence and be moved left by continuation.

## Sources

- Davenport 2000 (H. Davenport, *Multiplicative Number Theory*, 3rd ed., Springer): the estimate for the step kernel and the truncated Perron formula.
- Montgomery–Vaughan 2007 (H. L. Montgomery, R. C. Vaughan, *Multiplicative Number Theory I*, Cambridge): Perron's formula and its smoothed variants.
- Main-line paper (paper-adriazola-route) §2.1 (definitions of \(G\), \(G_\chi\) and the Mellin transforms (2.3)–(2.5)).
- Archive: `src/Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/MellinRamp.lean` (`Deduction.mellin_ramp`); `src/Development/AbelianVarietyTheory/Proofs/GlobalInterpolation/TruncatedPerronKernel.lean` (`GlobalTheory.PerronKernel.truncated_perron_kernel`), `TruncatedExplicitFormula.lean` (`GlobalTheory.ExplicitFormula.truncated_explicit_formula`), `PerronIntegralShiftPrimitiveLFunctionStatement.lean`, `ExplicitFormulaAndWindowCount.lean`.
