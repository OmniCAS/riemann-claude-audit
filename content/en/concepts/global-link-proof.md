## Statement

The last of the nine link conditions combines the others into the tied-chain condition. The notation is that of [[assembly-theorem]], [[closed-conditions]] and [[tied-chain-condition]].

Definition (the global link condition (Lgl)). Let \(\mathcal F\) be a family of lattice data and \(C_{\mathrm{abs}},C_H,C_0,e_D,e_L\) real numbers. The **global inputs** (GI) are the conjunction of five link conditions:
\[
(\mathrm{GI})=(L_G)\wedge(\mathrm{LS})_{C_0}\wedge(\mathrm{LIRR})\wedge(L_{\mathrm{DIV}})_{C_{\mathrm{abs}},C_H}\wedge(L\mu).
\]
The family \(\mathcal F\) satisfies **(Lgl)** if the choice conditions \(\mathrm{Ch}(C_0,C_H)\) and (GI) imply that there are constants \(K,c_{HH},e_K,C_L,x_0\) with which \(\mathcal F\) satisfies (TC), with exponents \(e_D,e_L\), at every \(x\ge x_0\) with \(x\in\mathcal W(\mathcal F)\).

Write \(\mathcal A^{\mathrm{ch}}\) for the families in a family class \(\mathcal A\) that satisfy the side conditions of the design choices: \(D_\Gamma(u)\mid M(2fN_m)\), tame and pairwise distinct local types at the two auxiliary level primes, zero-free boxes for the \(L\)-functions of the auxiliary characters, congruence and size conditions on the auxiliary primes \(q,d\), and \(C_{YL}\le9\) (Definition 6 of [[closed-conditions]]); and \(D_3(\mathcal A)=\mathrm{Des}(\mathcal A^{\mathrm{ch}},3)\) for its design class.

Proposition (the global link). Let \(\mathcal A\) be a family class, and suppose that

(i) every family in \(\mathcal A\) satisfies its duty: a bundle of conditions on each family from which \((L\eta)\), \((L_G)\) and the small-share condition on the top weights follow;

(ii) the real-place conditions (RP) are closed on \(D_3(\mathcal A)\): eventually the data of every member are tied at the real places and carry symmetric, tied column forms;

(iii) the mass ratio under volume (MV): for every set of data, the volume tie implies the volume ratio in codimension \(1\);

(iv) the genus mass (GM): for every set of data, the mass of totally definite Hermitian lattices of rank \(2\) equals the prescribed value.

Then on \(D_3(\mathcal A)\): (a) "\(\mathrm{Ch}(3,C_H)\Rightarrow(L\nu)\wedge{}\) the \(\mu\)-rank condition" is closed; (b) "(Tu) and (Sz) imply (Lgl) with \(C_{\mathrm{abs}}=2\), \(C_0=3\), \(e_D=2\), \(e_L=0\)" is closed.

Part (b) rests on the following construction.

Theorem ((TC) from family conditions). Let the family \(\mathcal F\) satisfy: the counting conditions; upper and lower bounds for the slopes of the base lattices; the slopes of the divided lattices follow from \((L_G)\) and \((L\mu)\); the lattice conditions follow from \((L_{\mathrm{DIV}})\), full rank and the \(\mu\)-rank condition; the node conditions; the frame condition follows from the ratio condition, the code condition, (LS), (LIRR) and \((L_{\mathrm{DIV}})\); the loss condition follows from \(|T|\), the bad tops and \((L_G)\); the character conditions; the size windows given by the thick set; and the covering condition. Then \(\mathcal F\) satisfies (Lgl) with \(e_D=C_{\mathrm{abs}}\) and the given \(e_L\).

## Proof

Step 1, masses, volumes and base lattices. The following eleven conditions are closed on \(D_3(\mathcal A)\). Four hold for every family: the mass ratio of unimodular definite lattices of consecutive ranks (from [[hermitian-representation-hr]], [[siegel-mass-formula]]), a two-sided bound for the degree of a representation (through the gap of its Harish-Chandra parameter, on [the archimedean side](#/book/part-archimedean)), and lower and upper bounds for the slopes of the base lattices. The other seven follow from (RP): the volume of the base level equals the mass (this one also uses (MV) and (GM)), column values exist, and five conditions on freeness, slopes and integrality of Hecke operators for the lattices at level zero ([divisibility at finite places](#/book/part-inert)).

Step 2, part (a). From Step 1 and (Tu), level structures exist eventually, hence full rank, and then the \(\mu\)-rank condition follows from the ratio condition \(C_0^{-1}\le d_u\Gamma_P^2/D_*\le C_0\). Closedness follows from Proposition 1 (a) of [[closed-conditions]].

Step 3, the witness. Let \(\mathcal F\) satisfy the conditions of the theorem, and let the choice conditions and (GI) hold. At every large scale \(x\in\mathcal W(\mathcal F)\), take a base member \(i_0\), take \(pt\colon A\to I_x\) from the covering condition, and fill the record with the member's own lattices and the numbers of the host. The eleven hypotheses of [[bookkeeping-lemma]] come from:

- (H2), that is (A4), and (H3), (H4), (H10): the clauses of \((L_{\mathrm{DIV}})\), with constant \(C\) and exponent \(C_{\mathrm{abs}}\), so \(e_D=C_{\mathrm{abs}}\);
- (H5): the counting conditions and (Tu); (H6): the bounds for the base slopes;
- (H7), that is (A2): the gains of \((L_G)\) and \((L\mu)\), through the formula for modifications at finite places;
- (H8), that is (A1): the conditions on \(|T|\) and the bad tops, \((L_G)\), the small-share condition, and the identity saying that the sum of the record equals the sum of the local quadratic parts at the inert places; there is no power of \(x\) here, \(e_L=0\);
- (H9), (H11): the frame theorem ([[frame-theorem]]), with \(\delta\) from (LIRR) and \(\eta,e\) from (LS);
- (H1): positivity.

The thin scales and the values at \(x\) come from the thin-scale bound and the bounds for the three characters of order two among the choice conditions; the sizes, the cost windows and the remaining sizes come from the density of the thick set, \(|T|\) and the ranks. These are the six groups of (TC). This construction has been read at the level of its statements and structure, not traced through to the end {{status:unverified}}; the part of it that concerns the identification is [[load-bearing-c-identification]].

Step 4, part (b). The duty gives the small-share condition; the conjunction of the eleven conditions of Step 1 with the counting conditions and the conditions on \(C_H\), together with Step 3, shows that (Lgl) under (Tu) and (Sz) is closed on \(D_3(\mathcal A)\). ∎

## Example

The parameters of (LS) and (LIRR) become small only at very large scales. With \(\varepsilon=\tfrac1{100}\), \(\exp(-x^{\varepsilon/8})\) is \(0.326\) at \(x=10^{40}\), \(0.042\) at \(x=10^{400}\), \(4.5\times10^{-5}\) at \(x=10^{800}\) and \(3.7\times10^{-44}\) at \(x=10^{1600}\). Only then are the factor \(\frac1{1-\delta}\) and the term \((\eta+4\sqrt e)H_F\) of the frame inequality (H9) close to their ideal values, which shows once more that the family conditions are conditions that hold "eventually".

The error exponent: the error of (A4) in \((L_{\mathrm{DIV}})\) is \(C\,N_Ta\,L_a+C\,m(B_0+N_c)x^{C_{\mathrm{abs}}\varepsilon}\); with R3, \(m(B_0+N_c)\) is about \(2nm^2b\,x^{\varepsilon}\), multiplied by \(x^{2\varepsilon}\). This is where \(e_D=2\) in the exponent of the window inequality comes from.

## Role in this problem

The global link condition is the step from the link conditions to (TC), and the ninth input of [[assembly-theorem]]. The four hypotheses of the proposition are components of [[master-hypothesis-list]]: the duty of (M3), (RP) of (M5), and (MV) and (GM) of (M7). (MV) and (GM) are used only for "base volume equals mass"; (HR) enters only through the mass ratio of consecutive ranks. The witness built here provides both the local ties and the identification; the local ties turn the eleven hypotheses into the seven inequalities for actual lattices, and the identification turns the sum of the record into the sum over inert primes. The content of the former is supplied by [divisibility at finite places](#/book/part-inert) and [the archimedean side](#/book/part-archimedean); the latter is the load-bearing point (C).

## Sources

- paper-jaswal-zenodo §4.1 (LinkGLOBAL: under ChosenE the five inputs give ChainTied; `link_gl` proves it under two size conditions from Duty, the real-place conditions, the volume ratio and the genus mass), §4.5 (masses and volumes).
- paper-adriazola-route §4.7 (the records), §9 (the inputs of the existence statement).
- alpoge-lean-archive: `Formalism/SharpRestriction/GlobalTheoremInputs.lean` (`GlobalTheoremInputs`, `LinkGLOBAL`); `Development/AbelianVarietyTheory/Proofs/GlobalInterpolation/LinkGl.lean` (`GlobalTheory.Top.link_gl`); `Formalism/SharpRestriction/GlobalSchurBounds/LogXLowerFamilyOfTheorems.lean` (`FamGLmin`, `FamGLmin.link8`, `FamGLmin.muRank`, `linkGLOBAL_of_7w`); `Formalism/SharpRestriction/GlobalSchurBounds/LinkMin.lean` (`linkGLOBAL7_min`, `linkGLOBAL_items`); `Formalism/SharpRestriction/GlobalSchurBounds/QuadraticLogDerivCongr.lean` (`linkGLOBAL`, (Lgl) from the family conditions); `Formalism/SharpRestriction/GlobalSchurBounds/FrameCodeOfAdditive.lean` (`AskIsF`, `askIsF`, `losses_family_of_division_side`); `Formalism/SharpRestriction/GlobalSchurBounds/LossesSmallShares.lean` (`LinkGLOBAL7`); `Formalism/SharpRestriction/GlobalSchurBounds/LinkTied.lean` (`RealPlaceSecondLayerConditions`); `Formalism/SharpRestriction/GlobalSchurBounds/MassRatioUnfoldedOfTheoremTwo.lean` (`MassRatioUnderVolume`); `Formalism/LocalToGlobal/GlobalTheory/GL5/DiscreteSeriesOfFormalDegree.lean` (`GenusMassAt`).
- Numbers: \(\exp(-x^{\varepsilon/8})\), computed directly.
