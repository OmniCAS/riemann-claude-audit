## Statement

The construction of the records has to compare two theta integrals that come from two different Hermitian spaces and yet are automorphic forms on the same unitary group. This page states the comparison theorem of the formal statements and its local companion, and explains where it sits in the route; no reference for it is known, and there is no written proof.

### The setting

Let \(E/F\) be a CM extension with \(E\) Galois over \(\mathbb Q\) and \(E/F\) unramified at the finite places; let \(\psi\) be the standard additive character of \(F\), unramified at every inert place, the inert places lying above primes other than \(2\) and having norm greater than \(3\). The three spaces are

- \(V\): a Hermitian space of rank \(a\), of signature \((a-p,p)\) at every infinite place;
- \(V'\): a Hermitian space of rank \(a'\), of signature \((q,a'-q)\);
- \(W\): a skew-Hermitian space of rank \(a+a'\), of signature \((a+a'-p-q,\ p+q)\);

with \(a'<a\), \(a+a'\) even, \(2(p+q)+1<a'\) and \(2(p+q)+1<\tfrac{a-a'}2\). So \(p+q\) is small, all three spaces are nearly definite, and \(U(W)\) is far from quasi-split. Further, let \(\alpha,\beta\) be Hecke characters of \(E\) (with values on the unit circle) whose weights differ by more than \(a+a'\) at every infinite place and whose restrictions to \(F\) are given powers of a quadratic character; put \(\nu=\alpha/\beta\), and let \(S_0\cup Q\) be a finite set of bad places. Let \(\omega\) be the Weil representation of \(U(V)\times U(W)\) with splitting characters \((\beta,\beta/\alpha)\), and \(\omega'\) that of \(U(V')\times U(W)\) with splitting characters \((\alpha,\alpha/\beta)\) ([[weil-representation]], [[reductive-dual-pairs]]). The theta integrals are the functions on \(U(W)\)
\[
I(\Phi)(h)=\int_{[U(V)]}\theta_\omega(g,h;\Phi)\,dg,\qquad I'(\Phi')(h)=\int_{[U(V')]}\theta_{\omega'}(g,h;\Phi')\,dg .
\]
Two Schwartz functions \(\Phi,\Phi'\) are **matched** if the images of their polynomial parts at the real places and of their local parts at the finite places agree in a given tensor product of spaces of local coinvariants.

### The theorem

Statement (proportionality of theta integrals, a theorem of the formal statements). In this setting:

1. Convergence: \(I(\Phi)\) converges absolutely for every Schwartz function; for \(\Phi'\) in a subspace the theta function decays rapidly in \(g\), and \(I'(\Phi')\) converges and has moderate growth.
2. Proportionality: there is a unique constant \(c\) with \(I(\Phi)=c\,I'(\Phi')\) (as functions on \(U(W)(\mathbb A)\)) for all matched \((\Phi,\Phi')\); moreover \(c\neq0\), and \(I'\) is not identically zero.
3. Coinvariants: at the good places the kernel of the local coinvariant map is exactly the augmentation subspace of the Weil representation, with the corresponding surjectivity and factorisation properties.
4. Removing hyperbolic planes (step relations of Rallis type). Removing from \(V'\) and \(W\) a hyperbolic plane compatible with the lattices, the Cartan involutions and the bases (\(a'=b+2\to b\), \(V\) unchanged), the two constants satisfy
\[
c\cdot L^{S_0}\Bigl(\tfrac{a-b}2,\ \nu\Bigr)=u\cdot c_1,\qquad u\cdot C\cdot\mathrm{stepFac}=1 ;
\]
removing a hyperbolic plane from \(V\) and \(W\) (\(a=b+2\to b\), with \(V'\) definite and unchanged),
\[
c=C\cdot\mathrm{stepFac}\cdot L^{S_0}\Bigl(\tfrac{a-a'}2,\ \nu\Bigr)\cdot c_1 .
\]
Here \(L^{S_0}\) is the Hecke \(L\)-function with the Euler factors above \(S_0\) removed, \(\mathrm{stepFac}\) is a product of \(\pm1\)-st powers of the values of \(\nu\) on two fractional ideals, of local values of \(\nu\) at the bad places and of local \(\varepsilon\)-factors, with three signs that are the same for all number fields; \(C\neq0\) depends only on the geometric data (the spaces, coordinates, vacuum vectors, measures and fundamental domains, the planes, and the matching maps at the real places), not on \(\alpha,\beta\), the Weil representations or the matching maps at the finite places. None of these constants is explicit.

The companion statement (local matching) says that the local maps used in the matching exist.

Both integrals are automorphic forms on the same group \(U(W)\). Classically, the Siegel–Weil formula writes a theta integral as an Eisenstein series ([[siegel-weil-formula]]), but there the group is the quasi-split \(U(n,n)\); here \(U(W)\) is nearly definite at every infinite place and not quasi-split, and \(V\) and \(V'\) do not lie in one Witt tower. So this is neither a case of the Siegel–Weil formula nor of the first term identity. No reference is known for the proportionality of the two integrals, nor for the change of the constant by a partial \(L\)-value when a hyperbolic plane is removed.

## Proof

There is no written proof. In the formal statements, the proportionality and the local matching are theorems on the final route: they are derived from a Siegel–Weil formula (for a definite space of rank \(m\) and a space of rank \(n\), the Siegel Eisenstein series at \(s_0=\tfrac{m-n}2\) is \(1\) or \(2\) times the mean of the theta function) and a weak form of the meromorphic continuation of Siegel Eisenstein series, through spherical splitting, Howe duality at the inert places, multiplicity one and finiteness at the ramified places, local lifts, a Siegel core and the existence of the Weil representation {{status:code-review}}. The structure of the derivation, namely the induction on \(p+q\), the closing arguments of the definite case and of the step that removes a plane, and the origin of the constants, is now written in the subsection on L141 of [[lit-siegel-weil-convergent]], which also lists the steps the book still does not prove.

Here is the one purely classical point in the step relations.

Proposition. The partial \(L\)-values in the step relations are finite and non-zero. Hence in the first case \(c\neq0\) if and only if \(c_1\neq0\) (since \(u\cdot C\cdot\mathrm{stepFac}=1\) gives \(u\neq0\)); in the second case the same conclusion holds provided also \(\mathrm{stepFac}\neq0\). So the non-degeneracy of the proportionality passes along the removal of hyperbolic planes.

Proof. In the first case the data after the removal satisfy \(2(p+q)+1<\tfrac{a-b}2\), so \(\sigma=\tfrac{a-b}2\) is an integer greater than \(1\); in the second case the data before the removal give \(\sigma=\tfrac{a-a'}2>1\). Since \(\nu\) takes values on the unit circle, for \(\operatorname{Re}s=\sigma>1\)
\[
\prod_{\mathfrak p\notin S_0}\bigl(1+N\mathfrak p^{-\sigma}\bigr)^{-1}\le\bigl|L^{S_0}(\sigma,\nu)\bigr|\le\prod_{\mathfrak p\notin S_0}\bigl(1-N\mathfrak p^{-\sigma}\bigr)^{-1},
\]
because the absolute value of each Euler factor \((1-\nu(\mathfrak p)N\mathfrak p^{-\sigma})^{-1}\) lies between \((1+N\mathfrak p^{-\sigma})^{-1}\) and \((1-N\mathfrak p^{-\sigma})^{-1}\), and the products converge absolutely. The two ends are \(\zeta_E^{S_0}(2\sigma)/\zeta_E^{S_0}(\sigma)>0\) and \(\zeta_E^{S_0}(\sigma)<\infty\). ∎

On \(\mathrm{stepFac}\) in the second case: the values of \(\nu\) on the fractional ideals and at the bad places are non-zero, and a local \(\varepsilon\)-factor is a local Gauss sum of \(\nu\) times a non-zero factor. The setting requires \(\nu\) to be ramified and \(\psi\) unramified at these places, and then by the classical formula the Gauss sum has absolute value \(N\mathfrak p^{c/2}\neq0\) (\(c\) the exponent of the conductor). So \(\mathrm{stepFac}\neq0\) holds classically, but the formal statements do not state it as a separate statement.

## Examples

Ranks and signatures satisfying all the conditions. Take \(a=14\), \(a'=6\), \(p=0\), \(q=1\): \(V\) has signature \((14,0)\), \(V'\) has \((1,5)\), \(W\) has \((19,1)\); \(2(p+q)+1=3\) is less than \(a'=6\) and than \(\tfrac{14-6}2=4\). Removing a hyperbolic plane of signature \((1,1)\) from \(V'\) and \(W\) gives \(b=4\), \(q=0\): \(V'\) becomes \((0,4)\) and \(W\) becomes \((18,0)\), both definite; the conditions \(1<4\) and \(1<\tfrac{14-4}2=5\) still hold. The \(L\)-value of the step relation is at \(\sigma=\tfrac{14-4}2=5\).

The size of this \(L\)-value can be bounded independently of the field. Let \([E:\mathbb Q]=d\). Above each rational prime \(p\) there are at most \(d\) prime ideals, each of norm at least \(p\), so the two ends in the proof satisfy
\[
\Bigl(\frac{\zeta(2\sigma)}{\zeta(\sigma)}\Bigr)^d\le\bigl|L^{S_0}(\sigma,\nu)\bigr|\le\zeta(\sigma)^d .
\]
For \(\sigma=5\): \(\zeta(5)=1.0369278\) and \(\zeta(10)=1.0009946\). For \(d=4\), \(0.8684\le|L^{S_0}(5,\nu)|\le1.1561\); for \(d=8\), \(0.7542\le|L^{S_0}(5,\nu)|\le1.3366\). So when a hyperbolic plane is removed the \(L\)-value changes the constant only by a bounded factor bounded away from zero, and the change sits mainly in the local factor \(\mathrm{stepFac}\) and the geometric constant \(C\).

## Role in this problem

The proportionality and the local matching are inputs of the construction of an element of the master list ("non-emptiness of the list" in [[master-hypothesis-list]]): they are used in the assembly of test vectors (the rationality of the rows), the fitting of Fourier coefficients, the evaluation grid, and the matching of local factors at the twist places and the equality of two theta integrals ([[separation-of-functionals]]). They also give a derived form (theta integrals from two spaces on one group are proportional for matched data, stated in another notation), used in the arguments for the constants and the convergence on the row side.

It is a different statement from the input of the Bessel identity (the theta-integral identity, [[bessel-identity]]); the route uses both. The step relations are analogues of relations of the Rallis inner product formula ([[rallis-inner-product-formula]]): there a constant is the value of an \(L\)-function at a point, here it is the partial \(L\)-value by which the constant changes when a hyperbolic plane is removed. It is one of the statements of the route without a known precedent.

## Sources

- paper-jaswal-zenodo §4.3 (the statements ThetaIntegralsAgree and LocalMatching: setting, convergence, the constant of proportionality, the two step relations for removing hyperbolic planes; proved from the Siegel–Weil formula and a weak continuation of Eisenstein series; \(U(W)\) is not quasi-split, so this is not a case of the Siegel–Weil formula or of the first term identity, and no reference is known), Table 1.
- paper-adriazola-route §4.7 (the construction of the records and its inputs).
- Weil 1965; Kudla–Rallis 1994; Ichino 2004, Yamana 2014 (the Siegel–Weil formula for unitary groups); Gan–Qiu–Takeda 2014 (the regularised Siegel–Weil formula and the first term identity); Neukirch 1999 (Euler products and Dedekind zeta functions).
- alpoge-lean-archive: `Development/AbelianVarietyTheory/BlockTheory/DivisorBase/WeilTensorModels.lean` (`Geo`, `Chars`, `IsTriple`, `IsConst`, `IsMatched`, `Decay`, `OneConst`, `Coinv`, `Plane.IsAdapted`, `stepFac`, `StepBeta`, `StepAlpha`, `LocalMatching`, `ThetaIntegralsAgree`); `Development/WeilBound/ThetaLifts/Reductions/FiniteClosure/TheoremKOfMod.lean` (`PositivityTheory.ThKR.theoremK_head2`); `Development/WeilBound/ThetaLifts/AgreeOfLeaves.lean` (`agree_of_leaves`); `Development/WeilBound/ThetaLifts/LatticeBasics/HypothesesS.lean` (`SiegelWeilStd`), `HypothesesE.lean` (`EisBL`); `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean` (`theta_integrals_agree_and_local_matching_of_literature`); `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/SiegelEisensteinSecondTermHypotheses.lean` (`nonempty_hyps_definite_side_of_closed_bound`, `every_character_of_theta_integrals_local_matching`); `Development/AbelianVarietyTheory/Statements/HeckeThetaIntegrals/ThetaIntegralsAgree.lean` (the derived form `GlobalTheory.SquareSt.ThetaIntegralsAgree`); `Development/AbelianVarietyTheory/Proofs/DivisorProofs/ChainFrameTripleHaarIdentity.lean` (`theta_integrals_of_minguez`).
- Numerics: \(\zeta(5)\) and \(\zeta(10)\) computed directly.
