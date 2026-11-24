## Definition

Let \(\Lambda(n)\) be the [[von-mangoldt-function|von Mangoldt function]] and \(\gamma\) [[euler-mascheroni-constant|Euler's constant]]. For real \(x\ge1\), the **smoothed Chebyshev function** is
\[
G(x)=\sum_{n\le x}\Lambda(n)\Bigl(\frac xn-1\Bigr)-x\log x+(1+\gamma)x .
\]
Let \(\chi\) be a non-principal Dirichlet character modulo \(q\). By [[l-nonvanishing-re-one]], \(L(1,\chi)\neq0\), so the complex-valued function
\[
\widehat G_\chi(x)=\sum_{n\le x}\Lambda(n)\chi(n)\Bigl(\frac xn-1\Bigr)+\frac{L'}{L}(1,\chi)\,x
\]
is defined, and so is its real part
\[
G_\chi(x)=\operatorname{Re}\widehat G_\chi(x)=\sum_{n\le x}\Lambda(n)\operatorname{Re}\chi(n)\Bigl(\frac xn-1\Bigr)+\operatorname{Re}\frac{L'}{L}(1,\chi)\,x .
\]
For the trivial character modulo \(1\) we put \(\widehat G_1=G_1=G\). A character is **admissible** if it is the trivial character modulo \(1\) or a non-principal character; \(G_\chi\) is only used for admissible \(\chi\).

Since \(x/n-1\ge0\) for \(n\le x\), the sums can also be written over all \(n\ge1\) with the ramp weight \((x/n-1)_+=\max(x/n-1,0)\). This weight and its Mellin kernel \(\frac1{s(s-1)}\) are compared with other smoothings in [[smoothed-prime-sums]]; where the subtracted linear term and the term \(x\log x\) come from is explained by part (b) of Proposition 1 below and by [[mellin-transform-chebyshev]].

Proposition 1. Let \(\chi\) be non-principal.

(a) \(G\) and \(\widehat G_\chi\) are continuous on \([1,\infty)\); between consecutive integers they are differentiable, with
\[
G'(x)=\sum_{n\le x}\frac{\Lambda(n)}n-\log x+\gamma,\qquad \widehat G_\chi'(x)=\sum_{n\le x}\frac{\Lambda(n)\chi(n)}n+\frac{L'}{L}(1,\chi).
\]

(b) With \(\psi(x)=\sum_{n\le x}\Lambda(n)\) and \(\psi(x,\chi)=\sum_{n\le x}\Lambda(n)\chi(n)\) ([[chebyshev-functions]], [[twisted-chebyshev]]),
\[
G(x)=x\int_1^x\frac{\psi(t)-t}{t^2}\,dt+(1+\gamma)x,\qquad \widehat G_\chi(x)=-x\sum_{n>x}\frac{\Lambda(n)\chi(n)}n-\psi(x,\chi).
\]

(c) \(\widehat G_{\bar\chi}(x)=\overline{\widehat G_\chi(x)}\). Hence \(G_\chi=\tfrac12\bigl(\widehat G_\chi+\widehat G_{\bar\chi}\bigr)\) and \(G_{\bar\chi}=G_\chi\).

(d) For all \(x\ge1\), \(|\widehat G_\chi(x)|\le C_\chi x^2\) and \(|G(x)|\le Cx^2\). More precisely, there are constants \(B,K\) (depending on \(\chi\)) such that for \(x,y\ge1\)
\[
|G(x)|\le Bx,\quad|\widehat G_\chi(x)|\le Bx,\quad|G(x)-G(y)|\le K|x-y|,\quad|\widehat G_\chi(x)-\widehat G_\chi(y)|\le K|x-y| .
\]

## Proof

(a) The term \(\Lambda(n)\chi(n)(x/n-1)\) vanishes at \(x=n\), so when \(x\) passes an integer \(n\) the new term starts from \(0\) and the sum is continuous. On \((m,m+1)\) the range of summation does not change, and differentiating term by term gives both formulas; for \(G\) one also uses \(\frac d{dx}\bigl(-x\log x+(1+\gamma)x\bigr)=-\log x+\gamma\).

(b) Interchange sum and integral: \(x\int_1^x\psi(t)t^{-2}\,dt=x\sum_{n\le x}\Lambda(n)\int_n^xt^{-2}\,dt=\sum_{n\le x}\Lambda(n)(x/n-1)\), and \(x\int_1^xt\cdot t^{-2}\,dt=x\log x\). For \(\chi\), the series \(\sum_n\Lambda(n)\chi(n)/n\) converges to \(-\frac{L'}{L}(1,\chi)\) ([[log-derivative-l]]), so \(\frac{L'}{L}(1,\chi)x=-x\sum_{n\le x}\Lambda(n)\chi(n)/n-x\sum_{n>x}\Lambda(n)\chi(n)/n\); substitute this into the definition.

(c) \(\bar\chi(n)=\overline{\chi(n)}\). The function \(s\mapsto\overline{L(\bar s,\chi)}\) is holomorphic, and by the Dirichlet series it equals \(L(s,\bar\chi)\) on \(\operatorname{Re}s>1\); by the identity theorem ([[identity-theorem-isolated-zeros]]), \(L(s,\bar\chi)=\overline{L(\bar s,\chi)}\) on the whole plane. Differentiating and putting \(s=1\) gives \(\frac{L'}{L}(1,\bar\chi)=\overline{\frac{L'}{L}(1,\chi)}\). Conjugating term by term gives (c).

(d) Since \(\Lambda(n)\le\log n\le n\) and \(0\le x/n-1\le x/n\), each term has absolute value at most \(x\), and there are at most \(x\) terms, so the sum is at most \(x^2\); the linear term and \(x\log x\le x^2\) are absorbed into the constant. The precise bounds come from (a): by [[mertens-estimates]], \(\sum_{n\le x}\Lambda(n)/n=\log x+O(1)\), so \(G'\) is bounded; \(\sum_{n\le x}\Lambda(n)\chi(n)/n\) converges, so it is bounded too, and \(\widehat G_\chi'\) is bounded. A continuous function with bounded derivative is Lipschitz, and \(|G(x)|\le|G(1)|+K(x-1)\) gives the linear bound; likewise for \(\widehat G_\chi\).

The route uses only the crude bound \(Cx^2\); the linear bounds serve the sampled sums ([[windowed-landau-criterion]]) and the numerical estimates.

## Examples

\(G(1)=1+\gamma\approx1.5772\), because the sum is empty. On \([1,2]\) the sum is still zero (\(\Lambda(1)=0\), and the term \(n=2\) vanishes at \(x=2\)), so \(G(2)=2(1+\gamma)-2\log2\approx1.7681\). Adding up the prime powers up to \(2\cdot10^6\) directly:

\[
\begin{array}{lcccccc}
x & 10 & 10^2 & 10^4 & 10^5 & 10^6 & 2\cdot10^6\\
G(x) & 1.8608 & 1.7217 & 1.7493 & 3.6715 & 11.0404 & -12.2678\\
\sqrt x & 3.16 & 10 & 100 & 316.2 & 1000 & 1414.2
\end{array}
\]
\(G\) oscillates around \(\log2\pi\approx1.8379\), with amplitude far below \(\sqrt x\); how its size is tied to the zeros is the subject of [[chebyshev-normalisation-heuristic]].

Take the non-principal character \(\chi_{-4}\) modulo \(4\) (\(\chi_{-4}(n)=1,-1,0\) for \(n\equiv1\), \(n\equiv3\), \(n\) even). \(L(1,\chi_{-4})=\pi/4\), and the Laurent expansion of the Hurwitz zeta function ([[hurwitz-zeta]]) gives \(\frac{L'}{L}(1,\chi_{-4})\approx0.245610\). At \(x=10\) the prime powers that contribute are \(3,5,7,9\):
\[
-\log3\cdot\tfrac73+\log5\cdot1-\log7\cdot\tfrac37+\log3\cdot\tfrac19\approx-2.5634+1.6094-0.8340+0.1221=-1.6659,
\]
and adding \(10\times0.245610\) gives \(G_{\chi_{-4}}(10)\approx0.7902\). Larger values are \(G_{\chi_{-4}}(10^4)\approx6.995\), \(G_{\chi_{-4}}(10^6)\approx-18.850\), \(G_{\chi_{-4}}(2\cdot10^6)\approx53.754\). For a complex character take the character \(\psi\) of order four modulo \(5\) with \(\psi(2)=i\): \(\frac{L'}{L}(1,\psi)\approx0.157865-0.088336\,i\) and \(\widehat G_\psi(10^6)\approx21.749-50.668\,i\), so \(G_\psi(10^6)=G_{\bar\psi}(10^6)\approx21.749\).

## Role in this problem

\(G\) is \(\psi(x)-x\) integrated once (Proposition 1(b)), so its order of growth, like that of \(\psi(x)-x\), is governed by the real parts of the zeros, while its expansion over zeros converges absolutely ([[chebyshev-normalisation-heuristic]]). The two subtracted terms \(x\log x\) and \((1+\gamma)x\), and the linear term of \(G_\chi\), cancel exactly the principal part of the Mellin transform at \(s=1\), so that the poles of the transform in \(\operatorname{Re}s>0\) are exactly the zeros ([[mellin-transform-chebyshev]]). Taking real parts makes \(G_\chi\) a real function whose size can be compared; by (c) it sees the zeros of \(\chi\) and of \(\bar\chi\) together.

The inequality that [the proof route](#/book/part-statement) has to prove is a one-sided upper bound for a positive combination \(G+\sum_iw_iG_{\chi_i}\): [[windowed-landau-criterion|the windowed Landau criterion]] shows that such a bound on a sequence of windows excludes zeros in \(\operatorname{Re}s>\theta\), [[level]] gives the combination \(G_\Lambda\) the route actually uses, and [[window-inequality|the window inequality]] is the bound that remains to be proved. The choice of the ramp weight makes a hypothetical real zero \(\beta\in(0,1)\) contribute the positive term \(x^\beta/(\beta(1-\beta))\), which is why a one-sided upper bound can work ([[smoothed-prime-sums]]).

## Sources

- Davenport 2000: the convergence of \(\sum_n\Lambda(n)\chi(n)/n\) and the properties of \(L'/L\); Montgomery–Vaughan 2007: Mertens' estimates.
- paper-adriazola-route §2.1, (2.1), (2.2), (2.6), (2.7).
- paper-rubinstein-zeta §I.1, (I.2), and the values of \(G(10^4)\), \(G(10^5)\), \(G(10^6)\), \(G(2\cdot10^6)\).
- paper-jaswal-zenodo §§3.1–3.2.
- alpoge-lean-archive: `Formalism/StatementOC.lean` (`Formalism.Gz`, `Formalism.Gchi`); `Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/Analytic.lean` (`An.G`, `An.gChi`); `Development/AutomorphicArithmetic/DedekindLFunctions/CharFamily.lean` (`Deduction.ramp`, `Deduction.Gchi`, `Deduction.G`); in the same directory `LandauTheorems/GchiGrowth.lean` (`Gchi_growth`), `GchiConj.lean` (`Gchi_conj`), `LFunctionConj.lean` (`LFunction_conj`).
- The archive has three definitions of \(G\) (`Formalism.Gz`, `An.G`, `Deduction.G`), equal pointwise for \(x\ge1\); `Formalism.Gchi` is the real-valued form of \(G_\chi\), used only for \(\chi\neq1\).
- Numerical values: prime powers by sieving, added up directly; \(L'/L(1,\chi)\) from the Stieltjes constants in mpmath.
