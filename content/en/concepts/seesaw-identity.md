## Statement

Fix the data ([[sizes-of-data]]). A **twist** \(\vartheta\) is an automorphic character of \(U(1)\) of weight \(0\) whose tame part is non-trivial exactly on a finite set \(Q\) of places, prime to \(MN\) and disjoint from its conjugate; write \(q=\prod_{w\in Q}Nw\).

- **Source forms** are algebraic modular forms on \(U(X_0)\) of a given weight and level ([[source-forms]]). A source form \(\varphi\) is **ramified** if for every \(v\mid\pi_N\) its translates by \(z_v^k\) (\(0\le k<N-1\)) sum to \(0\), where \(z_v\) is a fixed scaling: an integral norm-one idele, \(1\) away from \(v\) and \(\bar v\), of order \(N-1\) modulo \(v\).
- **The Poincaré map** ([[poincare-map]]). \(Y_0\) carries a grading whose Bessel subgroup \(R_0=U\rtimes U(X_0)\) carries the generic character \(\psi_U\) of its unipotent radical. For an archimedean point \(g\) of \(U(Y_0)\) and a linear form \(t\) on the values of forms on \(X_0\), \(\mathcal P_{g,t}\varphi\) is the form on \(Y_0\) with \(\langle y,\mathcal P_{g,t}\varphi\rangle=\int_{[R_0]}\mathcal W_\varphi(r)\overline{y(rg)}\,dr\), where \(\mathcal W_\varphi(uh)=\psi_U(u)\,t\bigl(\rho(h_\infty^{-1})\varphi(h_{\mathrm f})\bigr)\): its inner product with a form is the Bessel period of \(\varphi\).
- **The lower chain** \(\iota_\vartheta\): the \(m\) theta lifts \(Y_0\to Y_1\to\dots\to Y_m\), twisted by \(\vartheta\) ([[lift-chain]]).
- **The composite lift** \(B_{\vartheta,\Psi}\) ([[composite-lift]]). A **chain datum** \(\Psi\) for \(\vartheta\) is a finitely supported function on tuples of translations: the translations in its support vanish at the places prime to \(Mq\), its values are integral away from \(q\), its total size is at most \(M^{3fmn_m^2}\) if \(Q=\varnothing\), and its glued tensor is jointly invariant under the levels of \(X_0,\dots,X_{m-1}\). \(B_{\vartheta,\Psi}\) is the chain \(X_0\to\dots\to X_m\) of double lifts with the glued tensor as data, followed by the restriction to \(Y_m\).

**Theorem** (the seesaw identity). Let \(t\) be a linear form on the values of forms on \(X_0\) and \(g\) an archimedean point of \(U(Y_0)\). There is \(c\ne0\) such that every twist \(\vartheta\) has a chain datum \(\Psi\) with
\[
\iota_\vartheta\bigl(\mathcal P_{g,t}\varphi\bigr)=c\,B_{\vartheta,\Psi}(\varphi)\qquad\text{for every ramified source form }\varphi .
\]

The constant \(c\) does not depend on \(\vartheta\); \(\Psi\) does. The theorem does not assert that the right side is non-zero: if a constant arising in the proof vanishes, \(\Psi=0\) does the job. Its content is that \(\Psi\) is a chain datum: its coefficients are integral away from \(q\), so the right side, an algebraic object between definite spaces, has no new denominators away from the conductor of the twist, and its size is under control.

## Structure of the proof

The steps below are stated in outline only, without complete proofs.

**Step 1** (pairing and descent). Pair \(\iota_\vartheta(\mathcal P\varphi)\) with a form \(x\) on \(Y_m\) and move the \(m\) lifts to the side of \(x\) as theta descents; by the definition of the Poincaré map what remains is the pairing of the Bessel period of \(\varphi\) with the descent ([[seesaw-duality]]).

**Step 2** (unfolding one lift at a time). The Bessel period is unfolded against one theta lift: the theta kernel is expanded along rational maps, and after multiplication by a \(\psi_U\)-equivariant function only the translates of the shift survive; each step introduces an outer variable in \(U(Y_j)(\mathbb A)\) ([[bessel-periods]]). The archimedean part of the outer variable is integrated once and for all, and its finite part runs over a finite set of classes (the cut), with weights. Two consecutive steps combine into one double lift \(X_{2i}\to X_{2i+1}\to X_{2i+2}\) between the definite parts, and the unfolded functions are upper chains ([[unfolding-stages]]).

**Step 3** (support and coset sums). For a ramified source form the unfolded functions have bounded support, so the cuts are finite, with multiplicities given by stabiliser indices that divide powers of \(q\) ([[coset-sums]]).

**Step 4** (finite evaluation of the vacuum). Evaluating the vacuum along a double lift produces the gluing above \(N\); the evaluated data are admissible combinations of glued vacua, with controlled denominators and sizes ([[neighbour-lattice]], [[admissible-combinations]]).

**Step 5** (the top of the chain). \(Y_m\) is definite and its grading has an empty string, so its Bessel group is all of \(U(Y_m)\). The integral is a mean over finitely many classes of integrals of products of matrix coefficients over a compact group, which by Schur orthogonality are pairings divided by a dimension; the resulting map is equivariant for the block group, so by the uniqueness of the branching map it is a multiple of the restriction ([[weyl-character-branching]]).

**Step 6** (normalisation). The sum over the cuts is written as the seesaw datum \(\phi_\vartheta\): it is jointly invariant, \(\iota_\vartheta(\mathcal P\varphi)=c_0\operatorname{res}\bigl(\operatorname{chain}(\phi_\vartheta)\varphi\bigr)\), and \(\phi_\vartheta=\sum_xr(x)\,C\operatorname{Glue}(x)\) with \(B^{2m}r(x)\) integral away from \(q\), \(B=M^{fn_m^2}\). If \(c_0C\ne0\), put \(u=B^{2m}/(c_0C)\); then \(uc_0\phi_\vartheta\) has coefficients integral away from \(q\), collecting equal translations gives the chain datum \(\Psi\), and \(c=u^{-1}\). If \(c_0C=0\), take \(u=1\) and \(\Psi=0\). ∎

## Examples

When the quotients are finite sets, the skeleton of the seesaw identity is the adjointness of finite sums: the pairing of a lift equals the pairing of a descent. Let the forms at level \(j\) be functions on a class set \(\mathcal C_j\), with inner product \(\langle f,g\rangle_j=\sum_{L\in\mathcal C_j}|\Gamma_L|^{-1}f(L)\overline{g(L)}\), and the lift at step \(j\) be \((\theta_jf)(L')=\sum_{L\in\mathcal C_{j-1}}|\Gamma_L|^{-1}K_j(L,L')f(L)\) ([[iterated-theta-lifts]]). Put \((\theta_j^*g)(L)=\sum_{L'\in\mathcal C_j}|\Gamma_{L'}|^{-1}\overline{K_j(L,L')}\,g(L')\). Both sides equal \(\sum_{L,L'}|\Gamma_L|^{-1}|\Gamma_{L'}|^{-1}K_j(L,L')f(L)\overline{g(L')}\), so \(\langle\theta_jf,g\rangle_j=\langle f,\theta_j^*g\rangle_{j-1}\), and by induction
\[
\bigl\langle\theta_m\cdots\theta_1\varphi,\ F\bigr\rangle_m=\bigl\langle\varphi,\ \theta_1^*\cdots\theta_m^*F\bigr\rangle_0 .
\]
This is Step 1: lifts are exchanged for descents.

Take a chain of two steps with small numbers. Level \(0\) has two classes \(L_1,L_2\) with \(|\Gamma_{L_1}|=2\), \(|\Gamma_{L_2}|=6\); level \(1\) one class \(M\) with \(|\Gamma_M|=4\); level \(2\) one class \(N\) with \(|\Gamma_N|=8\). Take kernels \(K_1(L_1,M)=3\), \(K_1(L_2,M)=1\), \(K_2(M,N)=2\), and \(\varphi(L_1)=1\), \(\varphi(L_2)=2\), \(F(N)=1\). Pairing at level \(2\): \((\theta_1\varphi)(M)=\tfrac12\cdot3\cdot1+\tfrac16\cdot1\cdot2=\tfrac{11}6\), \((\theta_2\theta_1\varphi)(N)=\tfrac14\cdot2\cdot\tfrac{11}6=\tfrac{11}{12}\), and
\[
\langle\theta_2\theta_1\varphi,F\rangle_2=\tfrac18\cdot\tfrac{11}{12}\cdot1=\tfrac{11}{96}.
\]
Bringing \(F\) down to level \(0\): \((\theta_2^*F)(M)=\tfrac18\cdot2\cdot1=\tfrac14\), \((\theta_1^*\theta_2^*F)(L_1)=\tfrac14\cdot3\cdot\tfrac14=\tfrac3{16}\), \((\theta_1^*\theta_2^*F)(L_2)=\tfrac14\cdot1\cdot\tfrac14=\tfrac1{16}\), and
\[
\langle\varphi,\theta_1^*\theta_2^*F\rangle_0=\tfrac12\cdot1\cdot\tfrac3{16}+\tfrac16\cdot2\cdot\tfrac1{16}=\tfrac9{96}+\tfrac2{96}=\tfrac{11}{96}.
\]
The two sides agree. The middle weight \(\tfrac14\) appears once on each side: in the lift \(\theta_2\) on the left, in the adjoint \(\theta_1^*\) on the right. The lower chain of the main line lifts between indefinite spaces, whose quotients are not finite sets, and Steps 2–5 are how the exchange is carried out there.

## Role in this problem

The seesaw identity is the bridge of Theorem A: the image of a Poincaré series under the lower chain, on the side of the target forms, is a fixed non-zero multiple of a composite lift on the side of the source forms ([[proof-of-theorem-a]]). The composite lift is an algebraic object between definite spaces; its divisibility at every prime is controlled by derivatives of theta functions ([[derivative-count]], [[local-divisibility]]) and its size by the sizes of jets ([[archimedean-size]]); the coefficients of the chain datum are integral away from the conductor of the twist, so these bounds pass unchanged to the side of the target forms. The theorem does not assert that the composite lift is non-zero; the non-vanishing of the chain and its lower bound belong to Theorem C ([[proof-of-theorem-c]]).

## Sources

- Kudla 1984 (seesaw dual pairs); Gan–Gross–Prasad 2012 (Bessel models); Gan–Ichino 2016 (the local theory of Bessel and Fourier–Jacobi periods under theta lifts); B. Wang 2025 (global theta lifts and periods attached to nilpotent orbits); Gross 1999 (algebraic modular forms on definite groups).
- Lean (commit `72fead10`): `New/UpperBound/Seesaw/SeesawIdentity.lean` (`New.Data.seesaw_identity`; `New.Data.seesawDatum`, `New.Data.isInvariant_seesawDatum`, `New.Data.exists_lowerChainUpTo_poincareAt_eq`, `New.Data.exists_isAdmissibleCombination_seesawDatum`); `New/UpperBound/Seesaw/UnfoldingStages.lean` (`New.Seesaw.DoubleLiftData.exists_integral_constTermAtStringMap_mul_eq`, `New.Data.exists_unfoldStage_eq_algFormCoeff`, `New.Data.hasLatticeBounds_of_unfoldStage_ne_zero`); `New/UpperBound/Seesaw/IntegralAsCosetSum.lean` and `New/UpperBound/Seesaw/Cut.lean` (cuts and coset sums); `New/UpperBound/Seesaw/GoodDatum.lean` (`New.Data.exists_isAdmissibleCombination_gluedVacuum`); `Lib/Weil/Periods/Unfolding.lean` (one unfolding step); `New/UpperBound/Objects/PoincareMap.lean` (`New.Data.poincareAt`); `New/UpperBound/Objects/Columns.lean` (`New.Data.IsChainDatum`, `New.Data.compositeLift`).
- Liu, *The Rhythm of Primes*, §18, Theorem 18.15, p. 122; Propositions 18.13–18.14, pp. 120–121; Theorems 18.3, 18.4, 18.7, 18.10, 18.12 and Proposition 18.8, pp. 106–118; §16.3, Definition 16.6, p. 94; §16.5, Definition 16.10, p. 97; Appendix B.15, Proposition B.27, p. 471.
