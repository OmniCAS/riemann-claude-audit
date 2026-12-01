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

The totally definite spaces of the main line are \(X_0,\dots,X_m\), the \(V_j\), \(W_m\), and the last two spaces \(Y_{m-1}\) and \(Y_m\) of the chain ([[spaces-x-y-w-v]]). By (c), automorphic forms on their unitary groups are vectors on finitely many classes, algebraic modular forms in Gross's sense, and an integral over \(U(F)\backslash U(\mathbb A_F)\) becomes a finite sum weighted by the inverse orders of the stabilisers, all weights being \(1\) for free levels ([[automorphic-forms-definite-unitary]]). So a theta lift between definite spaces is a finite sum over classes, with a kernel given by Taylor coefficients of theta functions, and the composite lift is made of such lifts ([[definite-theta-kernels]], [[composite-lift]]); the quotient \([U(Y_m)]\) at the top is a finite union of quotients of a compact group, and the last step of the seesaw identity uses Schur orthogonality there ([[seesaw-identity]]). The field \(E=K(\zeta)\) of the main line contains a primitive root of unity of order \(5040\), hence \(\sqrt{-3}\) and \(\sqrt{-7}\), and is abelian; by Proposition 2 (with \(q=3\), \(d=7\)) \(E/E^+\) is unramified at every finite place, and by Proposition 1 the degree \(f\) of \(E^+\) is even, in agreement with \(f=T\varphi(q_0)\) ([[sizes-of-data]]). Being unramified makes the standard lattice unimodular at every finite place, so a space is determined by its signs at the real places ([[hermitian-forms-local-global]]).

## Sources

- Borel 1963 (finiteness of class numbers for adele groups); Gross 1999 (algebraic modular forms on definite groups, class sets and finite stabilisers); Shimura 1964 (arithmetic of unitary groups).
- Lean (commit `72fead10`): `Lib/Adelic/Reduction/DefiniteClassSums.lean` (`New.Space.isCocompact_of_definite`, `New.Space.hasFiniteType_of_isLevel`: finitely many classes and finite stabilisers; `New.Space.integral_quotMeasure_eq_classSum`: an integral over the quotient is a class sum); `Lib/Adelic/Adeles/Basic.lean` (`New.HasPrimitiveRoot5040`); `Lib/General/NumberTheory/EmbeddingsAndDifferent.lean` (`New.differentIdeal_eq_top`: the relative different of \(E/E^+\) is trivial, proved with \(i\in E\) and an element with \(\omega+\bar\omega=1\), \(\omega\bar\omega=2\), not through Proposition 2).
- Liu, *The Rhythm of Primes*, Appendix B.14, p. 469; §18.8, Proposition 18.13, p. 120.
