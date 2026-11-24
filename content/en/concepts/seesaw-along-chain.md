## Statement

Applying seesaw duality ([[seesaw-duality]]) repeatedly along a chain of lifts turns a period at one end of the chain into an iterated period at the other end. This page states the identities of this kind on the side of the records (they come in two forms), gives a toy model with finite sums, and explains where each form sits in the route.

### The chain on the records side

The records side has a family of Hermitian and skew-Hermitian spaces with Weil representations between neighbours (the table of [[column-chain]]; [[weil-representation]]). The Weil representation here is described by axioms: it preserves theta functions, is compatible with the Heisenberg action, is trivial on rational points, is unitary, and has a prescribed factor at the split places; the existence of a Weil representation satisfying these axioms for every pair of Hermitian spaces is a theorem. A **theta chain** consists of the lifts given successively by the theta kernels of these Weil representations, with levels \(0,1,\dots,m\). It is a different object from the column chain of the divisibility side, whose kernels are theta functions built from the sigma function of a CM curve; the tie between the two is described in [[bessel-identity]].

At every other step the chain passes through a Fourier–Jacobi subgroup \(J\) and a Bessel subgroup \(B\). A column \(\psi\) at level \(0\) can be lifted step by step to level \(m\), written \(\operatorname{up}(\psi)\); a form \(F\) at level \(m\) can be read out step by step along the chain, which gives its column periods, or descended step by step, which gives a form \(\operatorname{down}(F)\) on the group at level \(0\).

Theorem 1 (the iterated-integral form, as the route claims). Suppose the data at every step of the chain are theta functions of Weil representations, \(F\) is a continuous automorphic form at level \(m\), \(\varphi\) is a form on the Bessel subgroup at level \(0\), and the relevant integrals converge absolutely. Then the iterated integral of the column periods of \(F\) along the chain equals the Bessel period of the descended form at level \(0\):
\[
\operatorname{Iter}\bigl(\operatorname{colPer}(F,\varphi)\bigr)=\mathcal P_B\bigl(\operatorname{down}(F),\varphi\bigr).
\]

Theorem 2 (the relation-transport form, as the route claims). Let \(\psi_1,\dots,\psi_r\) be columns at level \(0\) (in the prescribed ramified part), \(F_1,\dots,F_r\) forms at level \(m\), each with a tuple of data \(\mathbf t_i\), and \(\alpha_i\in\mathbb C\). If the periods at level \(m\) satisfy the linear relation
\[
\sum_i\alpha_i\,c_{\mathrm{top}}(\mathbf t_i)\,\operatorname{tail}\bigl(\operatorname{up}(\psi_i),F_i\bigr)=0,
\]
then the Bessel periods at level \(0\) satisfy the same relation: \(\sum_i\alpha_i\,c_{\mathrm{bot}}(\mathbf t_i)\,\mathcal P_B\bigl(\psi_i,\operatorname{down}(F_i)\bigr)(y,v)=0\) for all arguments \(y,v\).

Both forms are obtained by induction from an identity for double steps. At every double step \(j\to j+2\), the integral over the finite places of the product of two Weil-translated vacua against a column reading equals the Bessel period of step \(j+2\) times the constant
\[
c_V(j)=\kappa(j,\sigma)\,\mathrm{sc}_j\,\mathrm{sc}_{j+1}\,c_Q(j)\,c_G(j)\,c_T(j),\qquad c_Q(j)=\prod_{q\in Q}\bigl(\operatorname{idx}_q(j+1)\operatorname{idx}_q(j+2)\bigr)^{-1}.
\]
Here \(Q\) is the set of twist places and \(\operatorname{idx}_q(i)\) an index at the twist place \(q\) at level \(i\); \(\mathrm{sc}_j\) is the scalar by which the integral changes when the base point of step \(j\) is moved; \(\kappa(j,\sigma)\) is the ratio of volumes of an open compact subgroup that appears when the integral collapses to the twist places, \(\sigma\) being the shift parameter of the Bessel level of this step; and \(c_G(j)\), \(c_T(j)\) are two constants given by the data of the kernels. The coefficient \(c(\mathbf t)\) of the whole identity is the product of the constants of the laws of the steps divided by the normalisation constants of the theta lifts; the factors \(\kappa\) and \(c_G\) cancel in the ratio \(c(\mathbf t)/c(\mathbf t_0)\), and the remaining differences are roots of unity.

In the formal statements Theorem 1 comes from eight laws that hold for every datum: the unfolding of the Bessel period of a theta lift, the evaluation after unfolding, the unfolding of a Fourier–Jacobi period, the double-step law, Fubini at the last step on a compact quotient, the iterated theta unfolding, a contraction law, and a pointwise seesaw identity at the last step. They are derived from one theorem, that Weil data descend along a Witt decomposition to its core, and eight further theorems, one for each law. Theorem 2 is derived from the laws of the family, by an argument that has not been traced.

## Proof

### A toy model: adjoints of finite sums

The spaces \(W_j\) of the records side in the route are indefinite, so what follows is not a case of the route's identity, only a toy model of its structure: when the quotients are finite sets, the seesaw identity is the exchange of finite sums, and iterating it along the chain is composing adjoints. Let the forms at level \(j\) be functions on a set \(\mathcal C_j\) of classes with the inner product \(\langle f,g\rangle_j=\sum_{L\in\mathcal C_j}|\Gamma_L|^{-1}f(L)\overline{g(L)}\), and let the \(j\)-th lift be
\[
(\theta_jf)(L')=\sum_{L\in\mathcal C_{j-1}}\frac{K_j(L,L')}{|\Gamma_L|}f(L)
\]
([[iterated-theta-lifts]]).

Proposition. Put \((\theta_j^*g)(L)=\sum_{L'\in\mathcal C_j}|\Gamma_{L'}|^{-1}\overline{K_j(L,L')}\,g(L')\). Then \(\langle\theta_jf,g\rangle_j=\langle f,\theta_j^*g\rangle_{j-1}\), and so for \(\varphi\) at level \(0\) and \(F\) at level \(m\)
\[
\bigl\langle\theta_m\cdots\theta_1\varphi,\ F\bigr\rangle_m=\bigl\langle\varphi,\ \theta_1^*\cdots\theta_m^*F\bigr\rangle_0 .
\]

Proof. Both sides of the first identity equal \(\sum_{L,L'}|\Gamma_L|^{-1}|\Gamma_{L'}|^{-1}K_j(L,L')f(L)\overline{g(L')}\), a finite sum whose order can be exchanged. Induction on \(m\) gives the second. ∎

The left side lifts \(\varphi\) to level \(m\) and pairs it with \(F\); the right side brings \(F\) down to level \(0\) by the adjoints and pairs it with \(\varphi\). This has the shape of the two sides of Theorem 1, the right side corresponding to the period of \(\operatorname{down}(F)\) against \(\varphi\). Since both sides are linear in \(\varphi\) and in \(F\), a family of linear relations on the left is the same family of linear relations on the right, which is the shape of Theorem 2. When each step restricts \(K_j\) to a subgroup and the pairing becomes a period along that subgroup, the same argument gives the seesaw identity (the proof in [[seesaw-duality]]), and this is where Bessel periods come in.

### The case of the route: double steps and six exact identities

The proof in the route is an induction on the length of the chain, one double step at a time, with an integrated seesaw at the last step. As reconstructed, the value of a double step comes down to six exact identities: moving base points, at the cost \(\mathrm{sc}_j\mathrm{sc}_{j+1}\); Heisenberg combinations at disjoint sets of places commute; the integral collapses to the twist places, with the factor \(\kappa\); the integral at the twist places gives \(c_Q\); the kernel data give \(c_Gc_T\); at the level places the middle variable enters both Weil actions, which multiply the two vacua by \(a^{-1}\) and \(a\), and these cancel in the bilinear product. The laws at the twist places reduce, by induction on the number of twist places and Fubini over places, to a local double-step identity at one split place, where \(U(V)\cong\mathrm{GL}_n\), the Weil representation is the linear model \(\omega(g,h)\Phi(x)=\mu(\det g,\det h)\Phi(h^{-1}xg)\), and the identity follows by root exchange. The classical inputs are Howe duality for \((\mathrm{GL}_a,\mathrm{GL}_b)\), multiplicity-one branching from \(U(n+1)\) to \(U(n)\), Schur's lemma and the irreducibility of Weyl modules.

The harmonic analysis at the finite places below these steps (the local double-step identity at a split place, whose first step is a trilinear form in the linear model; the laws at the level and unramified places in Schrödinger and mixed models; the producers of the data at the twist places; and the class data on which the laws are stated) is an internal package that has not been read ([[package-pc4-finite-place-seesaw]]). Seesaw identities one step at a time are in the literature; for the whole chain no reference is known.

## Examples

A chain of two steps in the toy model, with small numbers. Level \(0\) has two classes \(L_1,L_2\) with \(|\Gamma_{L_1}|=2\) and \(|\Gamma_{L_2}|=6\); level \(1\) one class \(M\) with \(|\Gamma_M|=4\); level \(2\) one class \(N\) with \(|\Gamma_N|=8\). Take the kernels \(K_1(L_1,M)=3\), \(K_1(L_2,M)=1\), \(K_2(M,N)=2\), and \(\varphi(L_1)=1\), \(\varphi(L_2)=2\) at level \(0\), \(F(N)=1\) at level \(2\).

Pairing at level \(2\): \((\theta_1\varphi)(M)=\tfrac12\cdot3\cdot1+\tfrac16\cdot1\cdot2=\tfrac{11}6\), \((\theta_2\theta_1\varphi)(N)=\tfrac14\cdot2\cdot\tfrac{11}6=\tfrac{11}{12}\), and
\[
\langle\theta_2\theta_1\varphi,F\rangle_2=\tfrac18\cdot\tfrac{11}{12}\cdot1=\tfrac{11}{96}.
\]
Bringing \(F\) down to level \(0\): \((\theta_2^*F)(M)=\tfrac18\cdot2\cdot1=\tfrac14\), \((\theta_1^*\theta_2^*F)(L_1)=\tfrac14\cdot3\cdot\tfrac14=\tfrac3{16}\), \((\theta_1^*\theta_2^*F)(L_2)=\tfrac14\cdot1\cdot\tfrac14=\tfrac1{16}\), and
\[
\langle\varphi,\theta_1^*\theta_2^*F\rangle_0=\tfrac12\cdot1\cdot\tfrac3{16}+\tfrac16\cdot2\cdot\tfrac1{16}=\tfrac9{96}+\tfrac2{96}=\tfrac{11}{96}.
\]
The two sides agree. The middle weight \(\tfrac14\) occurs once on each side: on the left inside the lift \(\theta_2\), on the right inside the adjoint \(\theta_1^*\).

## Role in this problem

### Where the two forms sit in the formal statements

The claim that "the period of the iterated lift is a Bessel period, independent of the Hecke characters used to twist" (see the sources) stands as follows in the formal statements.

1. The seesaw identity along the chain is a theorem of the formal statements, stated for the theta chain of the records side, that is, for theta lifts of the axiomatic Weil representation.
2. The iterated-integral form (Theorem 1) lies in the dependency closure of the final theorem {{status:code-review}}: the law of iterated theta unfolding gives "the iterated integral of the column periods equals the Bessel period", which is used to prove the cuspidality of iterated lifts on the records side and the lift formula for the rows, and through the fitting of Fourier coefficients it enters the construction of an element of the master list ([[separation-of-functionals]], [[master-hypothesis-list]]).
3. The relation-transport form (Theorem 2) enters the theta-integral identity: the joint condition of the family is obtained from it, and the theta-integral identity in turn gives the Bessel identity ([[bessel-identity]]). It is derived from the laws of the family by an argument that has not been traced. What ties the period pairing \(B_u\) to the divisibility side is another step in the proof of the Bessel identity: the period of the divisibility side equals the column pairing of the records side, which is an equality of numbers.
4. "The period of the iterated lift along the chain of the divisibility side is a Bessel period" needs the column chain to be identified with the theta chain, which is hypothesis (W) of [[column-chain]]; in that sense it is a conditional statement. The form with independence of the Hecke characters (the periods for all tuples of characters differ by roots of unity) is not on this route either; what is on the route are the units \(\zeta(u,t)\) of the theta-integral identity.

### Why it is useful

The divisibility is proved at the first step of the chain, whereas \(N_u\) and \(B_u\) are defined through the periods at the last step ([[seven-inequalities]]). The seesaw identity lets linear relations between periods pass between the two ends of the chain: the iterated-integral form serves the rationality of the rows and the lift formula for the rows on the records side ([[separation-of-functionals]]), and the relation-transport form serves the theta-integral identity. Its classical prototype is [[seesaw-duality]], and the chain itself is in [[iterated-theta-lifts]].

## Sources

- paper-adriazola-route §4.7 (the value \(c_V(j)\) of a double step, the six exact identities, the cancellation at the level places, the reduction of the twist-place laws to one split place, root exchange, the unit property of the coefficient \(c(\mathbf t)\); the internal package PC-4 is unread).
- paper-jaswal-zenodo §4.3 (the identity for column periods is proved through relations transported along the whole chain, `MainX`; the model's equation is proved by unfoldings of flag integrals, an induction from the double step and an integrated seesaw at the last step; the Bessel period of an iterated lift is an iterated integral of the model's column periods; no reference for the whole chain; the condition of independence of the tuple is not on the route).
- paper-rubinstein-zeta §I.7 (the seesaw and the independence of the period from the twisting characters).
- alpoge-remark page 4, item 12 of the timeline (the period of the iterated lift is a Bessel period, independent of the Hecke characters).
- Kudla 1984 (the seesaw); Ginzburg–Rallis–Soudry 2011 (root exchange); Gan–Gross–Prasad 2012 (multiplicity one of the local Hom spaces).
- alpoge-lean-archive: `Development/AbelianVarietyTheory/Proofs/DecoratedLatticeProofs/UnfoldingsOfChain.lean` (`GlobalTheory.Unf.unfoldings_of_chain`, made of `weilDatum_descends_to_wittCore` and eight theorems); `Development/AbelianVarietyTheory/Definitions/LatticeFrames/IsQuasiFam.lean` (`DoubleStep`, `IT`, `ContrLaw`); `Development/AbelianVarietyTheory/Proofs/TwistedOperators/QEqColPer.lean` (`iter_chain`, `iter_colPer`); `Development/AbelianVarietyTheory/Proofs/TwistedOperators/IterationAndLinearityCuspidal.lean` (`pure_core`); `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/LocalTypeDictionary/TwistedIterateEventuallyLarge.lean` (`twisted_iterate_eventually_large`, `GlobalTheory.T.twisted_iterate_chain`); `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/LocalTypeDictionary/TwistedThetaIntegralUnfolding.lean` (`GlobalTheory.T.twisted_theta_integral_unfolds`); `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/LocalTypeDictionary/ThetaLiftRowPropertiesConj.lean` (`GlobalTheory.T.thetaLift_row_properties`); `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/LocalTypeDictionary/JoinedLocalSumEstimates.lean` (`GlobalTheory.T.local_sum_estimates_joined`); `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/FittedFunctionAtZeroClose.lean` (`fittedFunction_at_zero_close_alt`); `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/FourierCoefficientFitOfJoin.lean` (`fourier_coefficient_fit_of_join_alt`); `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/SiegelEisensteinSecondTermHypotheses.lean` (`nonempty_hyps_definite_side_of_closed_bound`); `Development/AutomorphicArithmetic/CharacterBoxes/MainConclusion.lean` (`UpperTheory.FinalTheorems.everyCharacter`). This chain of declarations is the dependency path of item 2. The relation-transport form: `Development/AbelianVarietyTheory/Definitions/LatticeFrames/ValLastX.lean` (`MainX`, `LastX`); `Development/AbelianVarietyTheory/Proofs/DecoratedLatticeProofs/SeesawTransportRelationsOfFamilyLawsStatement.lean` (`GlobalTheory.T.seesawTransportRelations_of_familyLaws`); `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/JointOfFamAllQ.lean` (`joint_of_famAllQ_alt`); `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/MiStar2OfFamilies.lean` (`miStar2_of_bot_lev_fam_served_puNZ`).
- Numerics: the example is computed from the definitions.
