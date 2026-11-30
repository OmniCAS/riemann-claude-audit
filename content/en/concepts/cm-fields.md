## Definition

A number field all of whose embeddings are real is **totally real**. A number field \(E\) is a **CM field** if it is a quadratic extension of a totally real field \(F\) and is itself totally complex ([[number-field]]). Then \(F\) is the largest totally real subfield of \(E\), written \(E^+\). Equivalently, \(E=F(\sqrt{-\delta})\) with \(\delta\in F\) **totally positive**: \(\tau(\delta)>0\) for every embedding \(\tau\) of \(F\). A **CM type** of \(E\) is a set \(\Phi\) of half of the embeddings such that \(\Phi\) and its complex conjugate \(\bar\Phi\) partition all embeddings.

Proposition 1 (complex conjugation is central). Let \(E\) be a CM field and \(c\) the non-trivial automorphism of \(E/E^+\). Then for every embedding \(\sigma\colon E\to\mathbb C\) and every \(x\in E\),
\[
\sigma(c(x))=\overline{\sigma(x)} .
\]
Hence \(c\) commutes with every automorphism of \(E\); composites and Galois closures of CM fields are CM fields.

Proposition 2. A totally complex number field \(E\) that is an abelian extension of \(\mathbb Q\) is a CM field.

Hermitian forms make sense over a CM field. For \(a_1,\dots,a_n\in F\) put \(h(x,y)=\sum_ia_ix_i\,c(y_i)\) for \(x,y\in E^n\). By Proposition 1, \(\sigma(h(x,x))=\sum_i\sigma(a_i)|\sigma(x_i)|^2\) for every embedding \(\sigma\). So when all \(a_i\) are totally positive, \(h\) is a positive definite Hermitian form under every embedding; it is called **totally positive definite**, and its unitary group is compact at every real place of \(F\) ([[definite-unitary-groups]]).

## Proof

Proposition 1: write \(E=F(\sqrt{-\delta})\) and \(x=a+b\sqrt{-\delta}\) with \(a,b\in F\). Since \(F\) is totally real, \(\sigma(a)\) and \(\sigma(b)\) are real; since \(\sigma(\sqrt{-\delta})^2=-\sigma(\delta)<0\), \(\sigma(\sqrt{-\delta})\) is purely imaginary. Hence
\[
\sigma(c(x))=\sigma(a)-\sigma(b)\sigma(\sqrt{-\delta})=\overline{\sigma(a)+\sigma(b)\sigma(\sqrt{-\delta})}=\overline{\sigma(x)}.
\]
If \(g\) is an automorphism of \(E\), the same identity for \(\sigma\circ g\) gives \(\sigma gc=\overline{\sigma g}=\sigma cg\), so \(gc=cg\). The statements on composites and Galois closures follow from the same identity; for details see the textbooks listed in the sources.

Proposition 2: for every embedding \(\sigma\), \(c_\sigma(x)=\sigma^{-1}\bigl(\overline{\sigma(x)}\bigr)\) defines an automorphism of \(E\) (\(E/\mathbb Q\) is Galois, so \(\sigma(E)\) is stable under complex conjugation). For another embedding \(\sigma g\), \(c_{\sigma g}=g^{-1}c_\sigma g=c_\sigma\) because the Galois group is abelian. So \(c=c_\sigma\) does not depend on \(\sigma\), and \(c\neq1\) because \(E\) is totally complex. For \(x\) in the fixed field \(F\) of \(c\), \(\overline{\sigma(x)}=\sigma(c(x))=\sigma(x)\): every embedding maps \(F\) into \(\mathbb R\), so \(F\) is totally real, and \([E:F]=2\). ∎

## Examples

\(E=\mathbb Q(\zeta_5)\). Here \(E^+=\mathbb Q(\zeta_5+\zeta_5^{-1})=\mathbb Q(\sqrt5)\), since \(\zeta_5+\zeta_5^{-1}=\tfrac{-1+\sqrt5}2\). With \(t=\zeta_5+\zeta_5^{-1}\) we have \(t^2+t-1=0\) and \((\zeta_5-\zeta_5^{-1})^2=t^2-4=-3-t=-\tfrac{5+\sqrt5}2\), so \(E=F(\sqrt{-\delta})\) with \(\delta=\tfrac{5+\sqrt5}2\). Both conjugates \(\tfrac{5\pm\sqrt5}2\approx3.618,\ 1.382\) are positive, so \(\delta\) is totally positive. A numerical check: the embedding \(\zeta_5\mapsto e^{2\pi i/5}\) gives \((2i\sin72^\circ)^2\approx-3.618034\), and \(\zeta_5\mapsto e^{4\pi i/5}\) gives \((2i\sin144^\circ)^2\approx-1.381966\). Complex conjugation is \(\zeta_5\mapsto\zeta_5^{-1}\).

\(E=\mathbb Q(\sqrt{-3},\sqrt{-7})\). It is abelian over \(\mathbb Q\) with group \((\mathbb Z/2)^2\) and totally complex, so it is CM by Proposition 2. Complex conjugation changes the signs of both \(\sqrt{-3}\) and \(\sqrt{-7}\) and fixes \(\sqrt{-3}\sqrt{-7}=-\sqrt{21}\), so \(E^+=\mathbb Q(\sqrt{21})\). The two of the four embeddings with \(\sqrt{-7}\mapsto i\sqrt7\) form a CM type.

A non-example: \(\mathbb Q(\sqrt[3]2,\sqrt{-3})\) is a totally complex Galois extension with group \(S_3\). Complex conjugation is a transposition, not central; the cubic subfields \(\mathbb Q(\sqrt[3]2\,\zeta_3^k)\) are not totally real, so there is no totally real subfield of index \(2\), and the field is not CM.

## Role in this problem

The field \(E=K(\zeta)\) of the main line embeds in \(\mathbb Q(\zeta_{q_1d})\), so it is a totally complex abelian field and, by Proposition 2, a CM field; its complex conjugation sends \(\zeta\) to \(\zeta^{-1}\) and \(\sqrt{-d}\) to \(-\sqrt{-d}\) ([[cyclotomic-fields]]). Proposition 1 is used in three places. First, conjugates of Gram determinants: for vectors with coordinates in \(E\) and a rational Gram matrix, \(\sigma(\langle v_i,v_k\rangle)=\langle\sigma v_i,\sigma v_k\rangle\), because the embedding \(\sigma\) commutes with complex conjugation (Lemma 5 of [[gram-determinant-squeeze]]). Second, characters of \(\mathrm U(1)\): \(\mathrm U(1)(\mathbb A)\) consists of the adeles \(u\) of \(E\) with \(u\bar u=1\), and the twists of the main line are characters of it ([[sizes-of-data]]). Third, Hermitian spaces: \(X_j\), \(Y_j\), \(W_j\), \(V_j\) are Hermitian spaces over \(E/E^+\), of which \(X_j\) and \(V_j\) are totally positive definite, so their unitary groups are compact at every real place of \(E^+\) ([[spaces-x-y-w-v]], [[definite-unitary-groups]]). Moreover \(E\) contains a primitive root of unity of order \(5040\), so \(E/E^+\) is unramified at every finite place and \(|d_E|=d_{E^+}^2\) ([[local-fields]]).

## Sources

- Washington 1997 (CM fields, centrality of complex conjugation, unit index); Shimura 1998 (CM fields and CM types).
- Mathlib: `NumberField.IsCMField`, `NumberField.IsCMField.of_isAbelianGalois` (a totally complex abelian field is CM).
- Lean, compared at commit `72fead10`: `New.Parameters.toCycloField` and the `IsAbelianGalois` instance of \(E\) over \(\mathbb Q\) (in `New/Reduction/Data/FieldsAndPlaces.lean`), through which `New.Data.E` carries Mathlib's `IsCMField` (in `New/Reduction/Data/AdmissibleData.lean`); the CM type `New.CMType`; `New.HasPrimitiveRoot5040` (in `Lib/Adelic/Adeles/Basic.lean`, with the instance for \(E\) in `New/Derivatives/Field/PrimeDecomposition.lean`); `New.differentIdeal_eq_top` and `New.abs_discr_eq_discr_maximalRealSubfield_sq` (in `Lib/General/NumberTheory/EmbeddingsAndDifferent.lean`); `New.isCMField_of_forall_exists_conj` and `New.isCMField_adjoinRoot_of_forall_root_mul_star_eq` (two criteria for CM fields, in `Lib/General/NumberTheory/CMFields.lean`, used for base change of Galois representations and for auxiliary fields in the trace formula).
- Liu, *The Rhythm of Primes*, §8.2, Proposition 8.3 (a), (b), p. 29.
