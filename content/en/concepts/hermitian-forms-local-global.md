## Statement

Let \(F\) be a number field; quadratic forms are non-degenerate forms over \(F\).

Theorem 1 (Hasse–Minkowski). A quadratic form is isotropic over \(F\) (has a non-zero zero) if and only if it is isotropic over every completion \(F_v\) ([[places-completions]]); two quadratic forms are isometric over \(F\) if and only if they are isometric over every \(F_v\). Over a non-archimedean local field every form in at least five variables is isotropic, so a form in at least five variables is isotropic over \(F\) if and only if it is indefinite at every real place.

Theorem 2 (Hasse's norm theorem). Let \(L/F\) be cyclic. An element \(x\in F^\times\) is a norm from \(L\) if and only if it is a local norm at every place. For \(L=F(\sqrt\delta)\): if \(x=a_v^2-\delta b_v^2\) is solvable in every \(F_v\), then \(x=a^2-\delta b^2\) is solvable in \(F\).

Let \(E/F\) be a quadratic extension with conjugation \(z\mapsto\bar z\). The **discriminant** of a Hermitian space \((V,h)\) over \(E\) ([[hermitian-spaces]]) is the class of the determinant of a Gram matrix in \(F^\times/N(E^\times)\).

Theorem 3 (Landherr; the local case Jacobowitz). (a) At a finite place \(v\) of \(F\), a non-degenerate Hermitian space over \(E_v/F_v\) is determined up to isometry by its dimension and its discriminant in \(F_v^\times/N(E_v^\times)\) (by the dimension alone when \(v\) splits in \(E\)); at a real place that becomes complex in \(E\) it is determined by its signature \((p_v,q_v)\). (b) Two Hermitian spaces over \(E\) are isometric if and only if they have the same dimension, the same discriminant in \(F^\times/N(E^\times)\) and the same signature at every real place that becomes complex. (c) A family of local data comes from a global space if and only if almost all local discriminants are trivial and \(\prod_{v\ \text{finite}}\eta_v(d_v)\prod_{v\ \text{real}}(-1)^{q_v}=1\), where \(\eta_v\) is the local quadratic character of \(E/F\) ([[global-class-field-theory]]).

Proposition (HR). Let \(E/F\) be a CM extension ([[cm-fields]]) and \(a,b,n\in F\) totally positive. Then there are \(s,t\in E\) with \(a\,s\bar s+b\,t\bar t=n\).

## Proof

For Theorems 1–3 see the literature in the sources; the proof of Theorem 1 comes down in the end to Theorem 2 for quadratic extensions. We prove the proposition. Write \(E=F(\sqrt\delta)\) with \(\delta\) totally negative. For \(s=x_1+x_2\sqrt\delta\), \(s\bar s=x_1^2-\delta x_2^2\). Consider the quadratic form in five variables over \(F\)
\[
Q=a\,x_1^2-a\delta\,x_2^2+b\,x_3^2-b\delta\,x_4^2-n\,x_5^2 .
\]
At each real place the first four coefficients are positive and the last is negative, so \(Q\) is indefinite everywhere; by Theorem 1 it has a non-zero zero \(x\) over \(F\). The case \(x_5=0\) cannot occur: \(a,b\) are totally positive, so \(a\,s\bar s+b\,t\bar t\) is positive definite at every embedding and vanishes only for \(s=t=0\), while \(x_1,\dots,x_4\) are determined by \(s,t\). So \(x_5\neq0\), and dividing by \(x_5\) gives \(s,t\). ∎

## Examples

The local conditions in Hasse–Minkowski cannot be dropped: \(x^2+y^2-3z^2\) is indefinite over \(\mathbb R\) but anisotropic over \(\mathbb Q_3\). A solution not all divisible by \(3\) would have \(x^2+y^2\equiv0\pmod3\), forcing \(3\mid x,y\), then \(9\mid3z^2\) and \(3\mid z\), a contradiction.

\(E=\mathbb Q(\sqrt{-3})\), \(F=\mathbb Q\). The prime \(2\) is inert in \(E\) and \(v_2(2)=1\) is odd, so by part (c) on [[local-fields]], \(2\) is not a local norm at \(\mathbb Q_2\); hence \(x^2+xy+y^2=2\) has no rational solution, and the one-dimensional spaces \(\langle1\rangle\) and \(\langle2\rangle\) are not isometric. But \(2=1\cdot\bar1+1\cdot\bar1\): the binary form \(\langle1,1\rangle\) represents \(2\), as the proposition says. By Theorem 3 (b), \(\langle1,1\rangle\cong\langle2,2\rangle\): the discriminants \(1\) and \(4=N(2)\) differ by a norm, and both signatures are \((2,0)\). Directly: \((1,1)\) has squared length \(2\), and its orthogonal complement is spanned by \((1,-1)\), also of squared length \(2\).

## Role in this problem

The data of the route ask for a family of Hermitian spaces of prescribed dimensions and signatures, each with a unimodular lattice ([[hermitian-lattices]], [[iterated-theta-lifts]]): the totally definite \(X_j\) and \(V_j\); the \(Y_j\) of signature \((r+jt-\lfloor\tfrac{m-j}2\rfloor,\lfloor\tfrac{m-j}2\rfloor)\), indefinite for \(j\le m-2\) and definite for \(j=m-1,m\); and the \(W_j\) of signature \((k+j-1,m-j)\), indefinite for \(j\le m-1\), with \(W_m\) definite ([[hermitian-spaces]]). The route takes the CM extension unramified at all finite places ([[definite-unitary-groups]]), and then a unimodular lattice at a finite place forces the local discriminant to be trivial; by Theorem 3 (b) a space is determined by its dimension and its signatures at the real places, and (c) requires the number of real places with odd \(q_v\) to be even, which is guaranteed by \([F:\mathbb Q]\) being even when the same signature is taken at every real place. Of these theorems the route uses only two consequences: Landherr's theorem, and the proposition (HR), which is used in the proof of the mass ratio of unimodular definite lattices ([[hermitian-representation-hr]], [[siegel-mass-formula]]). Both rest only on Hasse's norm theorem for quadratic extensions: it gives Theorem 1 for forms in at least five variables, and from that (HR) and Landherr's theorem follow ([[lit-global-artin-reciprocity]], [[lit-hermitian-hasse-principle]]).

## Sources

- Serre 1973 (the Hasse–Minkowski theorem over \(\mathbb Q\)); O'Meara 1963 (quadratic forms over number fields); Cassels–Fröhlich 1967 (Hasse's norm theorem); Landherr 1936; Jacobowitz 1962 (local classification of Hermitian forms); Scharlau 1985 (local–global principles for Hermitian forms).
- alpoge-lean-archive: `src/Development/AbelianVarietyTheory/Proofs/AdelicLatticeProofs/HasseNormTheoremQuadraticExtension.lean` (`GlobalTheory.QNorm.hasseNormSt`); `src/Development/AbelianVarietyTheory/Proofs/AdelicLatticeProofs/ExistsCongrIffTraceFormsIsometricCm.lean` (`isotropic_of_indefinite`, `landherr_of_hasseNormSt`); `src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/BinaryHermitianRepresents.lean` (`GlobalTheory.Mass.binary_hermitian_represents`); `src/Formalism/GL3MeanSquares/GenusMeanAsymptotics/UnimodularClassRepresentatives/MassLandSt.lean` (`HermRepUnram`).
