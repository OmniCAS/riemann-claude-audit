## Definition

Let \(\overline E\) be a Euclidean lattice of rank \(n\) ([[euclidean-lattice]]). Its **dual lattice** is
\[
E^\vee=\{y\in E_{\mathbb R}:\ \langle y,x\rangle\in\mathbb Z\ \text{for all}\ x\in E\},
\]
with the norm of \(E_{\mathbb R}\); equivalently \(E^\vee=\operatorname{Hom}(E,\mathbb Z)\) with the dual norm. If \(e_1,\dots,e_n\) is a basis of \(E\), the dual basis \(e_i^*\) (\(\langle e_i^*,e_j\rangle=\delta_{ij}\)) is a basis of \(E^\vee\), with Gram matrix \(G^{-1}\). \(E\) is **integral** if \(\langle E,E\rangle\subset\mathbb Z\), that is \(E\subset E^\vee\), and **unimodular** (or self-dual) if \(E=E^\vee\).

Proposition. (a) \((E^\vee)^\vee=E\) and \(\operatorname{covol}(\overline{E^\vee})=\operatorname{covol}(\overline E)^{-1}\), that is \(\widehat{\deg}\,\overline{E^\vee}=-\widehat{\deg}\,\overline E\).

(b) If \(F\subset E\) is saturated, then \(F^\perp=E^\vee\cap F_{\mathbb R}^\perp\) is a saturated sublattice of \(E^\vee\), and there are isometries
\[
\overline{F^\perp}\cong\bigl(\overline{E/F}\bigr)^\vee,\qquad\overline{E^\vee/F^\perp}\cong\overline F^{\,\vee}.
\]

(c) \(\widehat\mu_{\max}(\overline{E^\vee})=-\widehat\mu_{\min}(\overline E)\) and \(\widehat\mu_{\min}(\overline{E^\vee})=-\widehat\mu_{\max}(\overline E)\) ([[bost-slope-inequality]]).

(d) (Transference) For \(1\le i\le n\),
\[
1\;\le\;\lambda_i(\overline E)\,\lambda_{n+1-i}(\overline{E^\vee})\;\le\;n,
\]
where \(\lambda_i\) are the successive minima ([[successive-minima]]).

## Proof

(a): The Gram matrix of the dual basis is \(G^{-1}\), whose determinant is the inverse of \(\det G\); the dual basis of \(E^\vee\) is the \(e_i\).

(b): \(F\) is a direct summand of \(E\), so the restriction map \(E^\vee\to F^\vee\), \(y\mapsto\langle y,\cdot\rangle|_F\), is surjective, with kernel \(F^\perp\); hence \(E^\vee/F^\perp\) is torsion-free and \(F^\perp\) is saturated. For \(y\in F_{\mathbb R}^\perp\) and \(x\in E\), \(\langle y,x\rangle=\langle y,\pi(x)\rangle\), where \(\pi\) is the projection onto \(F_{\mathbb R}^\perp\) and \(\pi(E)\) is exactly the quotient lattice \(\overline{E/F}\) ([[covolume-gram-determinant]]); so \(F^\perp\) is the dual of \(\pi(E)\) inside \(F_{\mathbb R}^\perp\). The quotient \(E^\vee/F^\perp\) is realised by the orthogonal projection \(p\) of \(E^\vee\) onto \(F_{\mathbb R}\); since \(\langle p(y),f\rangle=\langle y,f\rangle\), \(p(E^\vee)\) lies in \(F^\vee\), and by surjectivity it equals \(F^\vee\).

(c): By (b), \(F\mapsto F^\perp\) is a bijection between the saturated sublattices on the two sides, with \(\widehat\mu(\overline{F^\perp})=-\widehat\mu(\overline{E/F})\). The maximal slope is always attained by a saturated sublattice, so taking the supremum over \(F\) gives the first formula; the second follows from the first and (a).

Lower bound in (d): let \(v_1,\dots,v_i\) attain the first \(i\) successive minima of \(\overline E\) and \(w_1,\dots,w_{n+1-i}\) the first \(n+1-i\) of \(\overline{E^\vee}\). The dimensions of their spans add up to \(n+1>n\), so the \(w\) cannot all be orthogonal to the span of the \(v\): some \(\langle v_j,w_k\rangle\neq0\). It is an integer, so \(1\le|\langle v_j,w_k\rangle|\le\|v_j\|\|w_k\|\le\lambda_i(\overline E)\lambda_{n+1-i}(\overline{E^\vee})\). The upper bound uses Gaussian measures and Poisson summation; for its proof see the literature listed in the sources. Minkowski's second theorem gives the weaker upper bound \(n!\). ∎

## Examples

The hexagonal lattice \(A_2=\mathbb Z[\omega]\subset\mathbb C\) with \(\langle z,w\rangle=\operatorname{Re}(z\bar w)\). In the basis \(1,\omega\), \(G=\begin{pmatrix}1&-1/2\\-1/2&1\end{pmatrix}\) and \(G^{-1}=\tfrac43\begin{pmatrix}1&1/2\\1/2&1\end{pmatrix}\): the dual lattice is again hexagonal, with shortest vectors of length \(\tfrac2{\sqrt3}\approx1.1547\); in fact \(A_2^\vee=\tfrac{2}{\sqrt{-3}}\mathbb Z[\omega]\), which is \(A_2\) rotated by \(90^\circ\) and enlarged by the factor \(\tfrac2{\sqrt3}\). \(\operatorname{covol}(A_2^\vee)=\tfrac43\cdot\tfrac{\sqrt3}2=\tfrac2{\sqrt3}\), the inverse of \(\operatorname{covol}(A_2)=\tfrac{\sqrt3}2\). Transference: \(\lambda_1(A_2)\lambda_2(A_2^\vee)=\tfrac2{\sqrt3}\), which lies in \([1,2]\).

\(E=\mathbb Ze_1\oplus\mathbb Z\,2e_2\subset\mathbb R^2\) (\(e_i\) the standard basis), so \(E^\vee=\mathbb Ze_1\oplus\mathbb Z\,\tfrac12e_2\). The maximal slope \(0\) of \(E\) is attained by \(\mathbb Ze_1\), and the minimal slope is the slope \(-\log2\) of the quotient \(E/\mathbb Ze_1\); the maximal slope \(\log2\) of \(E^\vee\) is attained by \(\mathbb Z\tfrac12e_2\), and its minimal slope is \(0\). This agrees with (c).

Examples of unimodular lattices: \(\mathbb Z^n\); the lattice \(E_8\) of rank \(8\), consisting of the vectors whose coordinates are all integers or all half-odd integers and add up to an even number, with \(240\) shortest vectors of length \(\sqrt2\).

## Role in this problem

In the accounting, the target of the period pairings \(B_u\) is the dual \(R^\vee\) of the lattice of forms \(R\): the pairing takes integral values on \(N_u\times R\) exactly when \(\varphi\mapsto B_u(\varphi,\cdot)\) maps \(N_u\) into \(R^\vee\). Inequality (A3) is the averaged slope inequality for these maps, (A4) gives an upper bound for the slope of \(R^\vee\), and the frame theorem involves the minimal slope of \(R^\vee\) ([[seven-inequalities]], [[frame-theorem]], [[seven-inequalities]]). For lattices over rings of integers the dual is \(\operatorname{Hom}(E,\mathcal O_K)\) with the dual metrics, and (a)–(c) hold verbatim ([[hermitian-vector-bundles]]). The route uses transference to find \(n\) linearly independent short vectors in self-dual Hermitian lattices (not necessarily a basis of the lattice), and through them to bound the mass of a genus ([[successive-minima]], [[hermitian-lattices]]).

## Sources

- Cassels 1959; Conway–Sloane 1999 (dual lattices, unimodular lattices, \(E_8\)); Banaszczyk 1993 (transference with the constant \(n\)); Bost 2020 (duality and slopes).
- paper-adriazola-route §4.3 (\(B_u\) maps \(N_u\) into \(R^\vee\)).
- alpoge-lean-archive: `src/Formalism/HarderNarasimhan/Statement.lean` (`dualZ`, `Duality`, `Example`); `src/Formalism/PeriodIntegrals/Transference.lean` (`TransferenceMinima`).
