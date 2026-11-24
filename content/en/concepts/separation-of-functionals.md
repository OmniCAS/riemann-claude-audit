## Statement

That the master list has an element is the largest construction of the whole route ([[master-hypothesis-list]]). It has five steps: the separation of functionals; the rationality of the rows; the fitting of Fourier coefficients and the evaluation grid; open parameters and the linked bundles of the third layer; and the selection of a class ([[kits-and-family-assembly]]). This page treats the first three, which all live on the records side and use the axiomatic Weil representation; the last section lists the places where the theta correspondence enters the whole construction.

### The rows of a record

A record has a finite-dimensional complex **row space** \(\mathcal E\). For each tuple of characters \(t\) (the reference tuple \(\mu_0\) and the tuples \(\mu_w\) at the twist places) there is a **row map** \(\Theta_t\), sending a vector space \(A_t\) defined over \(\mathbb L\) to \(\mathcal E\); it is given by theta integrals of the Weil representation. On the other side, the columns \(\Psi\) and theta data \(\Phi\) of the record give a family of integrals \(f_{\Psi,\Phi}\): integrate a row form against the column \(\Psi\) with the theta datum \(\Phi\), then read off a number with a real vector \(\rho\) and a functional \(\xi\) on the space of theta coefficients. For a smooth vector \(w\) of the first level and \(t\) in the eigenspace of the trivial character, write \(\operatorname{row}(w,t)\) for the corresponding row form.

### Three statements

Statement 1 (separation of functionals (SEP)). For every \(\varepsilon>0\) and every \(C_F\ge6510\) there is \(x_0\) such that for every record at a scale \(x\ge x_0\) with parameter \(\varepsilon\) (satisfying the size conditions and the tie of the Eisenstein series), every realisation, every grid datum with constants \((1,C_F,b)\), every Weil representation over it, every row volume and every non-zero smooth vector \(w\), there are a real vector \(\rho\) and a functional \(\xi\) such that for every non-zero \(t\) in the eigenspace of the trivial character there are a column \(\Psi\) and a theta datum \(\Phi\) for which the integral \(f_{\Psi,\Phi}\bigl(\rho,\xi;\operatorname{row}(w,t)\bigr)\) converges and is non-zero.

Statement 2 (rationality of the rows). At every stage of the construction there are finitely many functionals \(\psi_1,\dots,\psi_N\in\mathcal E^*\) with trivial common kernel such that \(\psi_i\bigl(\Theta_t(x)\bigr)\in\mathbb L\) (through the fixed complex embedding) for every tuple \(t\) and every rational vector \(x\in A_t\).

Statement 3 (fitting of Fourier coefficients and the evaluation grid). There are constants \(C_{F,0}\) and \(C_{F,1}\): for \(C_F\ge C_{F,1}\) the condition of the evaluation grid holds at large scales; for \(C_F\ge C_{F,0}\), at the points with a grid, the target lattice \(R\) satisfies the slope bound
\[
\mu_{\max}(R)\le x^{C_H}b-\operatorname*{mean}_v\log\kappa_v .
\]
The construction takes \(C_F=\max(C_{F,0},C_{F,1})\).

All three are theorems of the formal statements {{status:code-review}}. Statement 1 is derived from the local theta inputs, Howe duality at the unramified places and the convergence of Siegel–Weil integrals for unitary groups; statement 2 from the assembly of test vectors, which uses Siegel sets, real Howe duality, Green's cuspidal characters, functional equations from the literature, the proportionality of theta integrals and local matching ([[theta-integral-agreement]]) and statement 1; statement 3 uses the same inputs together with the cuspidality of iterated lifts and the seesaw identity along the chain ([[seesaw-along-chain]]). These proofs have been read only as far as the statements and the structure of the calls. The slope bound for the target lattice in statement 3 belongs to the internal package PC-6 of the construction of the records ([[package-pc6-record-construction]]), which has not been read.

## Proof

The link between separation and rationality is pure linear algebra.

Lemma. Let \(\mathcal E\) be a finite-dimensional complex vector space, \(\psi_1,\dots,\psi_N\in\mathcal E^*\) with trivial common kernel, and \(\mathbb L\subset\mathbb C\) a subfield. Put \(\mathcal E_{\mathbb L}=\{e\in\mathcal E:\psi_i(e)\in\mathbb L\ \text{for all}\ i\}\). Then \(\mathcal E_{\mathbb L}\) is an \(\mathbb L\)-subspace, and \(\mathcal E_{\mathbb L}\otimes_{\mathbb L}\mathbb C\to\mathcal E\) is injective; in particular \(\dim_{\mathbb L}\mathcal E_{\mathbb L}\le\dim_{\mathbb C}\mathcal E\).

Proof. The map \(J=(\psi_1,\dots,\psi_N)\colon\mathcal E\to\mathbb C^N\) is injective, and \(\mathcal E_{\mathbb L}=J^{-1}(\mathbb L^N)\cong J(\mathcal E)\cap\mathbb L^N\). Vectors of \(\mathbb L^N\) that are linearly independent over \(\mathbb L\) remain linearly independent over \(\mathbb C\) (arrange them in a matrix: some minor is non-zero, and that minor is computed in \(\mathbb L\)), so \(\bigl(J(\mathcal E)\cap\mathbb L^N\bigr)\otimes\mathbb C\to J(\mathcal E)\) is injective. ∎

So statement 2 says that the row images of rational vectors all lie in the \(\mathbb L\)-subspace \(\mathcal E_{\mathbb L}\), which is an \(\mathbb L\)-structure on the complex subspace it spans (not necessarily all of \(\mathcal E\)). This is exactly what is needed to define the lattice \(R\) and the pairings on it with rational values. Statement 1 supplies enough functionals: for each non-zero \(w\) it gives a functional that is non-zero on every non-zero \(t\), and with enough such functionals the common kernel is zero. The difficulty is to show that these functionals take rational values on rational vectors, and that is the assembly of test vectors.

## Examples

Separation is not automatic. The even unimodular positive definite lattices of rank \(16\) form two classes, \(E_8\oplus E_8\) and \(D_{16}^+\). Their theta series are modular forms of weight \(8\) for \(\mathrm{SL}_2(\mathbb Z)\) with constant term \(1\); the space of such forms is one-dimensional, so both equal the Eisenstein series
\[
E_8(\tau)=1+480\sum_{n\ge1}\sigma_7(n)q^n=1+480q+61920q^2+\cdots .
\]
Check: \(E_8\oplus E_8\) has \(240+240=480\) vectors of norm \(2\), and \(D_{16}^+\) has \(2\cdot16\cdot15=480\). On the space of functions on the two classes of this genus, take \(f(L_1)=|\operatorname{Aut}L_1|\) and \(f(L_2)=-|\operatorname{Aut}L_2|\); its theta lift to \(\mathrm{SL}_2\) is \(\theta_{L_1}-\theta_{L_2}=0\): the theta functionals of degree one do not separate the two classes. With Siegel theta series of higher degree the two still agree in degrees \(1,2,3\) and differ in degree \(4\). Statement 1 asserts that at large scales the theta integrals of the records side are enough to separate every non-zero row form.

## Role in this problem

These three steps are the first half of the construction of an element of the master list ([[master-hypothesis-list]]); the second half is open parameters, linked bundles and the selection of a class ([[kits-and-family-assembly]]). The rationality of the rows makes the target lattice \(R\) and the period pairings \(B_u\) defined over \(\mathbb L\) (the rationality clause of [[bessel-identity]]); the slope bound of statement 3 enters the size condition on the target lattice in the divisibility link condition and the covolume bound ([[divisibility-link-condition]], [[cusp-form-covolume-bound]]).

### Where the theta correspondence enters the construction

The route is often described as iterated theta lifting (see the sources). In the formal statements the theta correspondence occurs in four places, of different kinds.

1. The column chain of the divisibility side ([[column-chain]]): the kernel of a lift is a theta function of a lattice pair built from the sigma function of a CM curve, and the lift is its derivative at the origin. Identifying this kernel with a theta kernel of the Weil representation is hypothesis (W), which the route does not state.
2. The Weil representation of the records side: described by axioms, with a proof of existence. It occurs in the integrality of theta kernels at CM points ([[cm-point-theta-kernels]]), in the separation of functionals and the row maps (this page), and in the seesaw identities along the theta chain ([[seesaw-along-chain]]).
3. Step relations of Rallis type: the constant of proportionality of two theta integrals is multiplied by a partial \(L\)-value when a hyperbolic plane is removed ([[theta-integral-agreement]]).
4. Bessel periods: the period pairing is a non-zero constant times an inner product with a Poincaré series, and the proof passes through Bessel periods on the records side ([[bessel-identity]]).

The bridge between place 1 and the other three is only an equality of numbers (the period of the divisibility side equals the column pairing of the records side), not an identification of maps.

## Sources

- paper-adriazola-route §4.7 (the construction of the records: four intermediate statements and an assembly in eight steps; the internal package PC-6 is unread), §9 (the inputs of the existence statement).
- paper-jaswal-zenodo §4.5 (the main conditions of the master list and the selection of a class).
- alpoge-remark page 4, item 8 of the timeline (iterated theta lifts between totally definite unitary groups).
- Serre 1973 (the space of modular forms of weight \(8\), the \(E_8\) lattice and theta series of even unimodular lattices); Conway–Sloane 1999 (\(E_8\oplus E_8\) and \(D_{16}^+\)); Igusa 1981 (the difference of their Siegel theta series in degree \(4\) is the Schottky form).
- alpoge-lean-archive: `Development/AbelianVarietyTheory/BlockTheory/DivisorBase/LevelPlusSubgroup.lean` (`Separates`, `FunctionalsSeparate`); `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/LocalTypeDictionary/FunctionalsSeparateOfHoweUnramOfSiegelWeil.lean` (`functionalsSeparate_of_howeUnram_of_siegelWeil`); `Formalism/LocalToGlobal/IndefiniteReal/RationalAdjoints/RatZOfTests.lean` (`RowTest`); `Development/AbelianVarietyTheory/Definitions/GlobalTwisting/GeometricWeakTiesOfStrong.lean` (`RowRat`); `Development/AbelianVarietyTheory/Proofs/IwasawaDecomposition/RowRatWOfRowTest.lean` (`rowRatW_of_rowTest`); `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/LocalTypeDictionary/TestVectorAtDatumOfJoin.lean` (`test_vector_assembly_holds`); `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/FourierCoefficientFitOfJoin.lean` (`fourier_coefficient_fit_of_join_alt`); `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/LeafInfinitePlaceBound.lean` (`ConstantFunctionFits`); `Formalism/LocalToGlobal/IndefiniteForms/IndefSide.lean` (`FUN`); `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/LocalTypeDictionary/EvaluationGridOfJoin.lean` (`evaluation_grid_of_join`); `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/RowFunAtGridA.lean` (`rowFun_at_gridA_alt`); `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/SiegelEisensteinSecondTermHypotheses.lean` (`nonempty_hyps_definite_side_of_closed_bound`, the assembly of the five steps); `Formalism/LocalToGlobal/IndefiniteReal/LocalNewformFunction.lean` (`IsWeilDatumO`, `thetaKO`).
