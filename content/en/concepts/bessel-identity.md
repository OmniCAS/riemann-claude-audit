## Definition

The two ends of the chain do different things: the divisibility is proved at the first step of the chain, whereas the lattice \(N_u\) and the period pairing \(B_u\) compared in the accounting are defined through the periods at the last step ([[column-chain]], [[seven-inequalities]]). The frame theorem has to compare these pairings ([[frame-theorem]]); what it can handle is a family of maps given by inner products with Poincaré series, because the Gram matrix of such maps can be computed by unfolding. The Bessel identity is the statement that replaces the former by the latter.

Fix the data of a member. For each word \(u\), \(\mathcal M_u\) is its column space (a finite-dimensional complex inner product space), \(\mathcal E\) is the space of rows (likewise), and \(B_u\colon\mathcal M_u\times\mathcal E\to\mathbb C\) is the period pairing; on the lattices \(N_u\subset\mathcal M_u\) and \(R\subset\mathcal E\) it takes values in the coefficient field \(\mathbb L\). The rows are realised by a conjugate-linear isometry \(s\colon\mathcal E\to\mathcal H\) in a Hilbert space \(\mathcal H\) of square-integrable functions on an arithmetic quotient of an indefinite unitary group, and each word has a linear map \(P_u\colon\mathcal M_u\to\mathcal H\), where \(P_u(\varphi)\) is a Poincaré series built from \(\varphi\) ([[frame-theorem]], [[bessel-periods]]). The pairing
\[
\operatorname{bes}_u(\varphi,F)=\bigl\langle s(F),\,P_u(\varphi)\bigr\rangle_{\mathcal H}
\]
is called the **Bessel functional** of \(u\). The name follows the usage of the formal statements; it is an inner product with a Poincaré series, and not by definition a Bessel period.

Definition (the Bessel identity). The data satisfy the **Bessel identity** if

1. (rationality) for \(\varphi\in N_u\otimes\mathbb Q\) and \(x\in R\otimes\mathbb Q\), \(B_u(\varphi,x)\) is the image of an element of \(\mathbb L\) under the fixed complex embedding;
2. there is an isometry \(V\) of \(\mathcal E\), the same for all words, and for each word \(u\) there are \(a_u\in\mathbb C^\times\) and an isometry \(U_u\) of \(\mathcal M_u\) with
\[
B_u(\varphi,F)=a_u\,\bigl\langle s(VF),\,P_u(U_u\varphi)\bigr\rangle_{\mathcal H}\qquad(\varphi\in\mathcal M_u,\ F\in\mathcal E).
\]

It is one of the nine clauses of the divisibility link condition ([[divisibility-link-condition]]), next to the integrality \(B_u(N_u)\subset R^\vee\), the height bounds and the inequality (A4).

## Proof

Proposition. On the final route, the families constructed satisfy the Bessel identity at every large scale {{status:code-review}}.

This is a theorem of the formal statements; here is the structure of its proof. No step assumes (W).

1. By definition, \(B_u\) is the column pairing for the reference tuple of characters \(\mu_0\): \(B_u(\varphi,F)=\operatorname{per}_u(\mu_0;\varphi,\iota F)\).
2. The period \(P_t(u)\) of the divisibility side equals the column pairing of the records side. This is the second tie of [[column-chain]]; on this route it is supplied by a lemma of the construction, not assumed, but the proof of that lemma has not been read.
3. The theta-integral identity: there are data such that for every word \(u\) and every tuple of characters \(t\),
\[
\zeta(u,t)\,P_t(u)(\varphi,F)=a_u\,\bigl\langle s\bigl(V\Theta_t(F)\bigr),\,P_u(U\varphi)\bigr\rangle_{\mathcal H},
\]
where \(\Theta_t\) is the row map of the records side for the tuple \(t\), \(V,U\) are isometries, \(a_u\neq0\), \(\zeta(u,t)\neq0\), \(\zeta(u,\mu_0)=1\), and \(\zeta(u,t)\) is a unit at the relevant places. Its proof passes through Bessel periods on the records side: linear relations between column periods are first transported along the whole chain to Bessel periods of row forms against column forms (integrals over a Bessel subgroup against a character of its unipotent radical) — this is the relation-transport form of the seesaw identity ([[seesaw-along-chain]]), derived from the laws of the family by an argument that has not been traced — and linear relations between Bessel periods are then transported to inner products with Poincaré series.
4. Linear algebra: applying step 3 to the reference tuple and using several ties of the realisation record (the tie of the chain, the tie of the rows, the normalisation of the columns, the tie of the pairing, and a surjection), the column period is replaced by \(B_u\) and the isometries on the rows and the columns are merged, which gives the equation of the definition.

Step 3 is the substantive one. Its inputs (a bundle of hypotheses on the realisation and a joint condition) are supplied by the construction of the family; their proofs have been followed only as far as the construction.

### The classical mechanism: unfolding

Why an inner product with a Poincaré series has to do with Bessel periods is seen from the following classical lemma.

Lemma (unfolding). Let \(G\) be a unimodular locally compact group, \(\Gamma\subset G\) discrete and \(\Gamma_\infty\subset\Gamma\) a subgroup; let \(f\) be a function on \(\Gamma_\infty\backslash G\) such that the Poincaré series \(P_f(g)=\sum_{\gamma\in\Gamma_\infty\backslash\Gamma}f(\gamma g)\) converges absolutely and \(\sum_\gamma|f(\gamma g)|\) times \(|F|\) is integrable on \(\Gamma\backslash G\). Then for a function \(F\) on \(\Gamma\backslash G\),
\[
\int_{\Gamma\backslash G}F(g)\,\overline{P_f(g)}\,dg=\int_{\Gamma_\infty\backslash G}F(g)\,\overline{f(g)}\,dg .
\]

Proof. Take a fundamental domain \(\mathcal D\) for \(\Gamma\backslash G\); then \(\Gamma_\infty\backslash G\) is tiled by the disjoint sets \(\gamma\mathcal D\) (\(\gamma\in\Gamma_\infty\backslash\Gamma\)), up to a null set. Since \(F(\gamma g)=F(g)\),
\[
\int_{\mathcal D}F\,\overline{P_f}=\sum_{\gamma}\int_{\mathcal D}F(\gamma g)\overline{f(\gamma g)}\,dg=\sum_\gamma\int_{\gamma\mathcal D}F\bar f=\int_{\Gamma_\infty\backslash G}F\bar f,
\]
and the exchange of sum and integral is justified by absolute integrability. ∎

Let \(R=T\ltimes N\) be a Bessel subgroup (\(T\) its reductive part, \(N\) its unipotent radical), \(\Gamma_\infty=\Gamma\cap R\) with \(\Gamma_\infty\backslash R\) of finite volume, and \(f(ng)=\psi(n)f(g)\) for a character \(\psi\) of \(N\). Decomposing along \(R\backslash G\), the right side becomes
\[
\int_{R\backslash G}\Bigl(\int_{\Gamma_\infty\backslash R}F(rg)\,\overline{f(rg)}\,dr\Bigr)dg ,
\]
and the inner integral first takes the \(\psi\)-Fourier coefficient of \(F\) along \(N\) and then integrates it along \(T\) against the restriction of \(f\) to \(T\): this is exactly the shape of a Bessel period ([[bessel-periods]]). So in the classical setting "\(B_u\) is a non-zero constant times an inner product with a Poincaré series" can be read as "\(B_u\) is an integral transform of a Bessel period"; the two are not equivalent.

### The conditional reading

What the formal statements prove is only this: \(B_u\) equals a non-zero constant times an inner product with a Poincaré series on an indefinite unitary group, and the proof passes through Bessel periods of row forms and column forms on the records side. Reading \(B_u\) as "the Bessel period of the iterated theta lift along the chain of the divisibility side" (the claim that "the period of the iterated lift is a Bessel period"; see the sources) needs two things that the formal statements do not state: first, that the kernel \(\Theta_{L,L'}\) of the divisibility side is the theta kernel of a Weil representation (hypothesis (W) of [[column-chain]]); second, that the row maps \(\Theta_t\) of the records side are the iterated lifts of this chain. The tie of step 2 is an equality of numbers, not an identification of maps. So this reading is a conditional statement: under these two facts one expects \(B_u\) to be a non-zero multiple of the Bessel period of the descended form at the top of the chain.

## Examples

On \(\mathrm{SL}_2(\mathbb Z)\) everything can be computed. Let \(k=12\), \(P_1(z)=\sum_{\gamma\in\Gamma_\infty\backslash\Gamma}(cz+d)^{-12}e^{2\pi i\gamma z}\) the first Poincaré series of weight \(12\), \(\Gamma_\infty=\{\pm\bigl(\begin{smallmatrix}1&n\\0&1\end{smallmatrix}\bigr)\}\), and \(\langle f,g\rangle=\int_{\Gamma\backslash\mathbb H}f\bar g\,y^{12}\,dx\,dy/y^2\). By the unfolding lemma, for a cusp form \(f=\sum_na_nq^n\),
\[
\langle f,P_1\rangle=\int_0^\infty\!\!\int_0^1f(z)e^{-2\pi i\bar z}\,y^{10}\,dx\,dy=a_1\int_0^\infty e^{-4\pi y}y^{10}\,dy=\frac{10!}{(4\pi)^{11}}\,a_1 .
\]
The inner product with \(P_1\) takes the first Fourier coefficient, times a non-zero constant. For \(\Delta=q-24q^2+\cdots\), \(\langle\Delta,P_1\rangle=10!/(4\pi)^{11}=2.94073\times10^{-6}\). The space of cusp forms of weight \(12\) is one-dimensional, so \(P_1=c\Delta\); by the Petersson formula the first coefficient of \(P_1\) is
\[
c=1+2\pi\sum_{c'\ge1}\frac{K(1,1;c')}{c'}J_{11}\Bigl(\frac{4\pi}{c'}\Bigr)=2.840287\ldots ,
\]
with Kloosterman sums \(K\) and the Bessel function \(J_{11}\) (summed over \(c'<400\)). Hence \(\langle\Delta,\Delta\rangle=\langle\Delta,P_1\rangle/c=1.03536\times10^{-6}\), the known value of the Petersson norm of \(\Delta\). The scalar \(a_u\) and the isometries \(V,U_u\) of the Bessel identity play the role of the constant \(10!/(4\pi)^{11}\) here: they do not change the fact that the pairing is a coefficient functional.

## Role in this problem

The frame theorem relates the slope of the target lattice to the mean of the slopes of the words, provided the maps \(B_u\) form a nearly tight frame ([[frame-theorem]]). The Bessel identity replaces \(B_u\) by the map \(\varphi\mapsto\langle s(\cdot),P_u\varphi\rangle\), up to a common isometry \(V\), an isometry \(U_u\) for each word and a scalar \(a_u\); the Gram matrix \(P_u^*P_{u'}\) of the latter maps unfolds into a sum of orbital integrals, and their near-orthogonality for distinct words is Theorem \(S\) ([[near-orthogonality-theorem-s]], [[master-hypothesis-list]]). The rationality clause makes \(B_u\) take values in \(\mathbb L\) on the lattices, so that slopes and heights make sense ((A3) of [[seven-inequalities]]). The seesaw identity along the chain occurs in two forms ([[seesaw-along-chain]]): the iterated-integral form enters the construction of the rows on the records side, and the relation-transport form (carrying linear relations along the chain down to the Bessel periods at the bottom) enters the theta-integral identity of step 3, and hence the Bessel identity. The bridge between the divisibility side and the records side is the equality of numbers in step 2.

## Common pitfalls

- Thinking that the formal statements prove "\(B_u\) is a Bessel period". It proves the form with an inner product with a Poincaré series; Bessel periods occur in the proof, but of forms on the records side.
- Thinking that the constant \(a_u\) or the isometries change slopes. Isometries preserve the Hilbert–Schmidt structure; \(a_u\) is one non-zero scalar per word and is absorbed in the height \(h_u\).
- Thinking that independence of the Hecke characters is a clause here. The dependence on the tuple of characters sits only in the units \(\zeta(u,t)\) of step 3; a statement that the periods for all tuples differ by roots of unity is not on this route.

## Sources

- paper-adriazola-route §4.7 (records and seesaw identities; the theta-integral identity and the Bessel identity).
- paper-jaswal-zenodo §4.3 (the identity for column periods, its proof through Bessel periods, the shape of the Bessel identity; the condition of independence of the tuple is not on the route), §4.5 (up to isometries the column map is a Poincaré series, and the kernel unfolds into a sum of orbital integrals).
- paper-rubinstein-zeta §III.8 (quoted as (P)).
- alpoge-remark page 4, item 12 of the timeline (the period of the iterated lift is a Bessel period, independent of the Hecke characters).
- Iwaniec 1997 (Poincaré series, unfolding and the Petersson formula); Gan–Gross–Prasad 2012 (Bessel subgroups and Bessel periods).
- alpoge-lean-archive: `Formalism/SharpRestriction/GlobalTheoremInputs.lean` (`BesselId`, `LinkDIV_at`); `Formalism/LocalRingCardinality/RhoDetPrimeEqMuTildeMulChiPow.lean` (`D7.besS`, `D7.BuRational`); `Formalism/LocalToGlobal/SiegelLatticeTheory/FlagStabilizerTensors/KerJoinS.lean` (`KerJoinS`, `besselId_of_joins`); `Formalism/LocalToGlobal/SiegelLatticeTheory/FlagStabilizerTensors/AdmissibleOfTransported.lean` (`kernelJoin_of_multiplicity`); `Formalism/LocalToGlobal/IndefiniteReal/IsometricPeriodsOfHypotheses.lean` (`MIDat`, `MIid`, `AuNZ`); `Formalism/LocalToGlobal/IndefiniteReal/IsometricPeriodsOfUnitHypotheses.lean` (`MIUnit2`, `MIstar2`); `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/MiStar2AtRealisation.lean` (`miStar2_at_realisation_alt`); `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/MiStar2OfFamilies.lean` (`miStar2_of_bot_lev_fam_served_puNZ`); `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/JointOfFamAllQ.lean` (`joint_of_famAllQ_alt`); `Development/AbelianVarietyTheory/Definitions/LatticeFrames/ValLastX.lean` (`MainX`); `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/FormsAtZero.lean` (`JointCondition`, `BottomRelation`, `PairingFormCondition`); `Development/AbelianVarietyTheory/Definitions/LatticeFrames/CxTiesOf.lean` (`DcPtG`); `Development/AbelianVarietyTheory/Proofs/IwasawaDecomposition/ChKerCCongr.lean` (`face_pt`, proof not read); `Formalism/LocalToGlobal/Divisibility/RecBridge.lean` (`linkDIV_at_words`).
- Numerics: \(10!/(4\pi)^{11}\) computed directly; Kloosterman sums summed over \(c'<400\).
