## Definition

Let \(E/F\) be a CM extension, \(F\) totally real with \(f=[F:\mathbb Q]\) ([[cm-fields]]). A Hermitian space \((V,h)\) over \(E\) ([[hermitian-spaces]]) is **totally definite** if \(h\) is definite at every real place of \(F\), that is, of signature \((n,0)\) or \((0,n)\). Then
\[
U(V)(F\otimes_{\mathbb Q}\mathbb R)\cong U(n)^f
\]
is compact, and \(U(V)\) is called a **totally definite unitary group**. The standard space \(E^n\) with \(h=\sum_ix_i\bar y_i\) is totally definite.

Theorem. Let \(V\) be totally definite, \(U=U(V)\), and \(K_f\subset U(\mathbb A_{F,f})\) an open compact subgroup.

(a) \(U(F)\) is discrete in \(U(\mathbb A_{F,f})\); for every \(g\), \(\Gamma_g=U(F)\cap gK_fg^{-1}\) is a finite group.

(b) The class set \(U(F)\backslash U(\mathbb A_{F,f})/K_f\) is finite.

(c) With class representatives \(g_1,\dots,g_c\) and \(\Gamma_i=\Gamma_{g_i}\),
\[
U(F)\backslash U(\mathbb A_F)/K_f\ \cong\ \bigsqcup_{i=1}^c\Gamma_i\backslash U(F\otimes\mathbb R),
\]
a finite union of quotients of a compact group by finite groups.

Proposition 1 (parity). If \(E/F\) is unramified at every finite place, then \(f\) is even.

Proposition 2. Let \(q\neq d\) be primes \(\equiv3\pmod4\), \(E\) an abelian number field containing \(\sqrt{-q}\) and \(\sqrt{-d}\), and \(E^+\) its maximal totally real subfield. Then \(E/E^+\) is unramified at every finite place.

## Proof

(a): \(F\) is discrete in \(\mathbb A_F\), so \(U(F)\) is discrete in \(U(\mathbb A_F)\); \(U(F\otimes\mathbb R)\) is compact, so the projection to \(U(\mathbb A_{F,f})\) is still discrete. A discrete subgroup meets the compact set \(gK_fg^{-1}\) in a finite set. (b) is the finiteness of class numbers of reductive groups (see the sources); for stabilisers of lattices it can also be proved directly by Minkowski reduction, as on [[genus-and-class]]. (c): \(U(\mathbb A_F)=\bigsqcup_iU(F)\,g_i\,U(F\otimes\mathbb R)K_f\), and the \(i\)-th piece modulo \(U(F)\) and \(K_f\) is \(\Gamma_i\backslash U(F\otimes\mathbb R)\).

Proposition 1: let \(\eta=\prod_v\eta_v\) be the quadratic character of \(E/F\) ([[global-class-field-theory]]). Then \(\eta(-1)=1\). At each real place \(E_v=\mathbb C\) and \(\eta_v\) is the sign, so \(\eta_v(-1)=-1\); at an unramified finite place \(\eta_v\) is trivial on units, so \(\eta_v(-1)=1\). Hence \((-1)^f=1\).

Proposition 2: \(E\) is abelian, so complex conjugation \(c\) is central in the Galois group, and \(E/E^+\) ramifies above \(p\) if and only if \(c\) lies in the inertia group \(I_p(E/\mathbb Q)\). Let \(E\subset\mathbb Q(\zeta_N)\) with \(N=p^kN'\), \(p\nmid N'\). By the decomposition law of cyclotomic fields, \(I_p\) consists of the restrictions to \(E\) of the \(\sigma_a\) with \(a\equiv1\pmod{N'}\) ([[cyclotomic-fields]]). If \(p\neq q\), such \(a\) are \(\equiv1\pmod q\), and \(\sigma_a(\sqrt{-q})=(a/q)\sqrt{-q}=\sqrt{-q}\), while \(c(\sqrt{-q})=-\sqrt{-q}\); so \(c\notin I_p\). If \(p=q\), argue in the same way with \(\sqrt{-d}\). ∎

## Examples

\(E=\mathbb Q(\sqrt{-3},\sqrt{-23})\), \(E^+=F=\mathbb Q(\sqrt{69})\), \(f=2\). By Proposition 2, \(E/F\) is unramified at all finite places: \(3\) has ramification index \(2\) in both \(E\) and \(F\), so does \(23\), and \(2\) is unramified in both ([[prime-splitting-ramification]]). The unitary group of the standard space \(E^n\) has \(U(F\otimes\mathbb R)\cong U(n)\times U(n)\). Another example is \(E=\mathbb Q(\zeta_{12})=\mathbb Q(\sqrt{-1},\sqrt{-3})\) over \(F=\mathbb Q(\sqrt3)\). The argument of Proposition 2 still applies, with \(\sqrt{-1}\) in place of \(\sqrt{-d}\) at \(p=3\): the \(a\equiv1\pmod4\) fix \(i\), while \(c(i)=-i\). The ramification indices say the same: \(2\) is unramified in \(\mathbb Q(\sqrt{-3})\) and ramified in \(\mathbb Q(i)\) and in \(\mathbb Q(\sqrt3)\), so it has ramification index \(2\) in both \(E\) and \(F\); likewise for \(3\). Conversely, for \(f=1\) Proposition 1 says that \(E/\mathbb Q\) must ramify at some prime, in agreement with Minkowski's theorem that every non-trivial extension of \(\mathbb Q\) has a ramified prime ([[minkowski-convex-body]]).

## Role in this problem

The chain of lifts of the route uses only totally definite unitary groups \(U(X_j)\) ([[iterated-theta-lifts]]). By (c), an automorphic form on \(U(X_j)\) is determined by vectors at finitely many classes, and an integral over the group is a finite sum weighted by \(1/|\Gamma_i|\), so a theta lift is a matrix that can be written down ([[automorphic-forms-definite-unitary]], [[column-chain]]). On such groups theta integrals are finite sums and raise no convergence question; the Siegel–Weil formula identifies the finite sum with a value of an Eisenstein series, and all questions of convergence stay on the side of the Eisenstein series ([[global-theta-lift]], [[lit-siegel-weil-convergent]]). The route takes the CM extension \(E/F\) unramified at all finite places; the host field contains \(\sqrt{-q}\) and \(\sqrt{-d}\) with \(q\equiv d\equiv3\pmod4\), so it satisfies this condition by Proposition 2, and by Proposition 1 its maximal totally real subfield has even degree, in agreement with \([E^+:\mathbb Q]=2n\) ([[host]]). The condition makes unimodular lattices locally unique at every finite place, so the mass formula has no local correction factors ([[siegel-mass-formula]]).

## Sources

- Borel 1963 (finiteness of class numbers for adele groups); Gross 1999 (algebraic modular forms on definite groups, class sets and finite stabilisers); Shimura 1964 (arithmetic of unitary groups).
- paper-adriazola-route §4.7 (the groups of the tower of lifts are definite, automorphic forms are finite vectors of polynomial functions on frames, and period integrals reduce to finite sums over classes).
- alpoge-lean-archive: `src/Formalism/LocalRingCardinality/DataSpaces.lean` (`CMData`, which requires `IsCMUnram`; `HSpace.IsDefinite`; `X_def` in `Spaces`); `src/Formalism/HermitianLattices/StatementMass.lean` (`IsCMUnram`); `src/Development/AbelianVarietyTheory/Proofs/IwasawaDecomposition/FiniteClassSetHermitianUnitaryOpenLevel.lean` (`exists_finset_classes`: the class set is finite for every open subgroup).
