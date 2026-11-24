## Statement

The partial local Langlands statement \((\mathrm{LLC}^{-})\) is the version of the local Langlands correspondence that the route uses: a map that agrees with the true correspondence on the “good” representations and takes placeholder values on the others. Below, \(F=E_w\) is the completion of a number field \(E\) at a finite place \(w\), \(\nu=|\det|\), and the notation is that of [[local-langlands-gln]] and [[weil-deligne-representations]].

### Good representations

A cuspidal representation \(y\) of \(\mathrm{GL}_n(F)\) is **good** if \(n=1\); or if \(F\cong\mathbb Q_p\) (a continuous isomorphism) and \(y=y_0\otimes(\chi\circ\det)\) with \(\chi\) a smooth character and \(y_0\) having non-zero vectors fixed by the principal congruence subgroup \(K(1)\) (depth zero, [[depth-zero-supercuspidals]]). An irreducible representation is good if its cuspidal support consists of good cuspidal representations. So for \(F\not\cong\mathbb Q_p\) the good representations are exactly those with cuspidal support made of characters, that is the subquotients of principal series.

### The laws

Let \(a\colon W_F\to F^\times\) be a local Artin map (the reciprocity isomorphism of local class field theory, [[global-class-field-theory]]), and let \(\mathrm{rc}\) map each \(\operatorname{Irr}_n(F)\) to Weil–Deligne representations. The **laws** for \((a,\mathrm{rc})\) are:

- law 1: \(\dim\mathrm{rc}(x)=n\);
- law 2: for a character \(\chi\), \(\mathrm{rc}(\chi)=\chi\circ a\);
- law 3: if \(x\) is the Langlands quotient of segments \(\Delta_1,\dots,\Delta_r\), then \(\mathrm{rc}(x)=\bigoplus_i\mathrm{rc}(\rho_i)\otimes\mathrm{Sp}(|\Delta_i|)\), \(\rho_i\) the beginning of \(\Delta_i\);
- law 4: cuspidal representations go to irreducible ones;
- law 5: for real \(s\), \(\mathrm{rc}(x\otimes\nu^s)=\mathrm{rc}(x)\otimes|\cdot|^s\);
- law 6: for all \(x\) and \(w\in W_F\), \(|\det\mathrm{rc}(x)(w)|=|\omega_x(a(w))|\), \(\omega_x\) the central character;
- law 7: for good \(x\): compatibility with twists by characters, \(\det\mathrm{rc}(x)=\omega_x\circ a\), compatibility with duals, injectivity (if \(y\) is good and \(\mathrm{rc}(x)=\mathrm{rc}(y)\), then \(x=y\)), and good representations of depth zero go to tame ones;
- law 8, the **type law**: let \(F\cong\mathbb Q_p\), \(\theta\) a regular character of \(\mathbb F_{p^n}^\times\), and \(\tau_\theta\) the cuspidal representation of \(\mathrm{GL}_n(\mathbb F_p)\) whose character at an element with irreducible characteristic polynomial having the root \(z\) is \((-1)^{n-1}\sum_j\theta(z^{p^j})\) ([[depth-zero-supercuspidals]]). If the restriction of \(\sigma\in\operatorname{Irr}_n(F)\) to \(\mathrm{GL}_n(\mathbb Z_p)\) contains the inflation of \(\tau_\theta\), then \(\mathrm{rc}(\sigma)\) has \(N=0\), and its characteristic polynomial at an inertia element \(t\) is \(\prod_{j=0}^{n-1}(X-\theta(z^{p^j}))\), where \(z\) is the image of \(t\) in \(\mathbb F_{p^n}^\times\) under the local Artin map of the unramified extension of degree \(n\).

A map \(\mathrm{rc}\) satisfying these laws is a **partial reciprocity map**.

\((\mathrm{LLC}^{-})\): for every number field \(E\), every valuation of an algebraic closure and the finite place \(w\) below it, there is \((a,\mathrm{rc})\) satisfying laws 1–8.

The construction has three steps. The first takes the Artin map of local class field theory. The second defines the map on cuspidal representations: characters by law 2; for \(F\cong\mathbb Q_p\), depth-zero cuspidal representations and their twists get the tame parameters given by Green's parametrisation; every other cuspidal representation \(y\) of dimension \(n\ge2\) gets the **placeholder value** \(J_n\otimes|\cdot|^{e(y)}\), where \(J_n\) is a fixed irreducible \(n\)-dimensional Weil–Deligne representation with \(|\det J_n|=1\) which, for \(F\cong\mathbb Q_p\), is not a twist of a tame one, and the real number \(e(y)\) is chosen so that law 6 holds. The third extends the map to all irreducible representations by law 3.

Theorem 1 (uniqueness on good representations). If \((a,\mathrm{rc})\) and \((a',\mathrm{rc}')\) both satisfy the laws, then \(\mathrm{rc}(x)=\mathrm{rc}'(x)\) for every good \(x\).

Proposition 2 (agreement with the local Langlands correspondence). With the standard normalisation, the true local Langlands correspondence \(\operatorname{rec}_F\) satisfies laws 1–8; law 8 uses the published inertial formula in depth zero. Hence every partial reciprocity map agrees with \(\operatorname{rec}_F\) on the good representations. Both are theorems in the code {{status:code-review}}.

Proposition 3 (placeholder values are inert in the weak local–global statement (LG)). Let \(\mathrm{rc}\) be a partial reciprocity map and \(\sigma\in\operatorname{Irr}_n(F)\) with \(N=0\) on \(\mathrm{rc}(\sigma)\), and suppose that the Weil group image of \(\mathrm{rc}(\sigma)\) is abelian, or that \(F\cong\mathbb Q_p\) and \(\mathrm{rc}(\sigma)\) is tame. Then \(\sigma\) is good.

## Proof

Some classical facts. (a) A local Artin map is unique for a given normalisation. (b) A tame irreducible \(n\)-dimensional representation of \(W_F\) has the form \(\operatorname{Ind}_{W_{F_n}}^{W_F}\xi\), with \(F_n/F\) unramified of degree \(n\), \(\xi\) a tame character, and \(\xi|_{I_F}\) a regular character of \(k_n^\times\); two such representations that are isomorphic on inertia differ by the twist by an unramified character. Indeed, after conjugation we may assume \(\xi|_I=\xi'|_I\), so \(\xi'=\xi\mu'\) with \(\mu'\) an unramified character of \(W_{F_n}\), which is the restriction of an unramified character \(\mu\) of \(W_F\), and \(\operatorname{Ind}(\xi\cdot\mu|_{W_{F_n}})=\operatorname{Ind}(\xi)\otimes\mu\). (c) A depth-zero cuspidal representation contains on \(\mathrm{GL}_n(\mathbb Z_p)\) the inflation of some \(\tau_\theta\), and every regular \(\theta\) occurs in this way.

Proof of Theorem 1. By (a) and the uniqueness in law 2 on characters, \(a=a'\) and \(\mathrm{rc}\), \(\mathrm{rc}'\) agree on characters. Let \(F\cong\mathbb Q_p\) and let \(y_0\) be a depth-zero cuspidal representation of dimension \(n\ge2\), containing \(\tau_\theta\) by (c). By law 7, \(\mathrm{rc}(y_0)\) is tame; by law 4 it is irreducible, so \(N=0\). By law 8 its characteristic polynomials on inertia are determined by \(\theta\), hence so is its restriction to inertia; by (b), \(\mathrm{rc}'(y_0)\cong\mathrm{rc}(y_0)\otimes\mu\) with \(\mu\) unramified. By the central character part of law 7 both have the same determinant, so \(\mu^n=1\), hence \(\mu|_{W_{F_n}}\) is trivial and \(\mathrm{rc}'(y_0)\cong\mathrm{rc}(y_0)\). For \(y_0\otimes\chi\circ\det\) use the twist part of law 7. Finally, the Langlands data of a good \(x\) are segments made of \(\nu^s\)-twists of good cuspidal representations, which are again good, and laws 3 and 5 give \(\mathrm{rc}(x)=\mathrm{rc}'(x)\). ∎

Proof of Proposition 3. Write \(\sigma\) as the Langlands quotient of segments \(\Delta_1,\dots,\Delta_r\). By law 3, \(N=0\) forces every segment to have length \(1\), and \(\mathrm{rc}(\sigma)=\bigoplus_i\mathrm{rc}(\rho_i)\), \(\rho_i\) running over the cuspidal support. The abelian case: each \(\mathrm{rc}(\rho_i)\) is irreducible (law 4) with abelian image, hence one-dimensional by Schur's lemma, so \(\rho_i\) is a character (law 1) and is good. The tame case: each \(\mathrm{rc}(\rho_i)\) is tame and irreducible, equal by (b) to \(\operatorname{Ind}\xi_i\) with \(\xi_i|_I=\theta_i\) regular. Take the depth-zero cuspidal representation \(y_i\) corresponding to \(\theta_i\) by (c); by the argument of Theorem 1, \(\mathrm{rc}(y_i)\) is isomorphic to \(\mathrm{rc}(\rho_i)\) on inertia, so \(\mathrm{rc}(\rho_i)\cong\mathrm{rc}(y_i)\otimes\mu\) with \(\mu\) unramified. By the twist part of law 7, \(\mathrm{rc}(y_i\otimes\mu\circ a^{-1}\circ\det)=\mathrm{rc}(\rho_i)\), and by injectivity \(\rho_i=y_i\otimes\mu\circ a^{-1}\circ\det\), which is good. ∎

Sketch of proof of Proposition 2. Laws 1, 2 and 4, and the twist, central character and dual parts of law 7 are characterising properties of \(\operatorname{rec}_F\); law 3 is the Zelevinsky–Langlands dictionary; laws 5 and 6 are special cases of the twist and central character properties; injectivity holds because \(\operatorname{rec}_F\) is a bijection; “depth zero goes to tame” and law 8 are the essentially tame correspondence in depth zero ([[local-langlands-gln]]).

### Why the placeholder values do no harm

For \(F\not\cong\mathbb Q_p\), every cuspidal representation of dimension at least \(2\) gets a placeholder value; for \(F\cong\mathbb Q_p\), every cuspidal representation that is not a twist of a depth-zero one does. So the map constructed is not the local Langlands correspondence: outside the good representations it is not injective and not compatible with duals. The laws are designed so that a placeholder map satisfies them: injectivity, duals, twists and central characters are asked only for good representations; law 6 constrains only \(|\det|\), which is what \(e(y)\) is chosen to match; and \(J_n\) is irreducible, as law 4 asks. Proposition 3 shows the harmlessness: every non-trivial comparison of the weak local–global statement (LG) requires \(N=0\) and an abelian or tame parameter, so it fires only at good local components, where \(\mathrm{rc}=\operatorname{rec}_F\); at the other places (LG) asserts only the dimension ([[weak-local-global-lg]]). That the placeholder values are harmless in (LG) does not make them harmless elsewhere: any use of \(\mathrm{rc}\) as the true local Langlands correspondence outside the good representations would be unreliable.

### Place in the route

\((\mathrm{LLC}^{-})\) occurs three times on the route. Its laws are what the comparison conditions of (LG) quantify over. It is a component of the open literature statements \(O\), and together with (LG) it fills local inputs of the bundle \(P\) of unitary-group hypotheses, used to construct the open parameter statements of the master list that depend on parameters ([[open-literature-statements]], [[unitary-group-hypotheses]], [[master-hypothesis-list]]). In the construction of (LG), the compatibility (R2) at bad places also uses it ([[bad-places-r1-r2]]; this bad-place statement is neither law 2 nor the interface statement R2).

### How far it has been traced

Existence, Theorem 1, Proposition 2 and the two lemmas that Proposition 3 needs (an abelian irreducible parameter is one-dimensional; over \(\mathbb Q_p\) a cuspidal representation with tame parameter is a twist of depth zero) are theorems in the code, whose statements have been read; complete proofs of Theorem 1 and Proposition 3 are given above. The depth-zero parametrisation over \(\mathbb Q_p\) and the existence of the placeholder parameters, on which the second step of the construction rests, have been read only at the level of their statements.

## Examples

A parameter fixed by the laws. \(F=\mathbb Q_3\), \(\theta\) a character of \(\mathbb F_9^\times\) of order \(8\), and \(y_0\) the corresponding depth-zero cuspidal representation. Every partial reciprocity map sends \(y_0\) to a tame irreducible representation whose inertial characteristic polynomial is \(X^2-i\sqrt2\,X-1\) (the example of [[local-langlands-gln]]), with determinant fixed by the central character; by Theorem 1 it is \(\operatorname{rec}_F(y_0)\).

A placeholder value. Let \(F\) be the unramified quadratic extension of \(\mathbb Q_3\) and \(y\) a depth-zero cuspidal representation of \(\mathrm{GL}_2(F)\). Since \(F\not\cong\mathbb Q_3\), \(y\) is not good and gets the value \(J_2\otimes|\cdot|^{e(y)}\). If \(|\omega_y(\varpi)|=q^{-c}\), then \(|\det(J_2\otimes|\cdot|^e)(\Phi)|=q^{-2e}\), and law 6 asks for \(e(y)=c/2\). At such a place (LG) asserts only that \(r|_{G_{E_w}}\) is two-dimensional.

## Role in this problem

Together with (LG), \((\mathrm{LLC}^{-})\) makes up the part of the load-bearing point (E) concerned with Galois representations ([[load-bearing-e-galois-bc]]). It isolates the part of the local Langlands correspondence that the route really needs: characters, depth zero and the Langlands classification, without \(L\)- or \(\varepsilon\)-factors. The item-by-item comparison with the literature is on [[lg-vs-literature]].

## Sources

- paper-jaswal-zenodo §5.3 (the statement of \((\mathrm{LLC}^{-})\), the good cuspidal representations, the placeholder parameters \(J_{w,n}\); it is not the local Langlands correspondence), Table 2.
- The local Langlands correspondence and depth zero: Harris–Taylor 2001; Henniart 2000; Bushnell–Henniart 2005; Green 1955. The Langlands classification: Zelevinsky 1980.
- alpoge-lean-archive: `src/Development/AutomorphicArithmetic/Foundations/LocalLanglands/IsRecTOfIsRec.lean` (`GoodCusp`, `Good`, `TypeLaw`, `LawsT`, `IsRecT`, `RecTExists`, `RecTUnique`, `isRecT_of_isRec`); `src/Development/AutomorphicArithmetic/Foundations/LocalLanglands/LocalCentralUnits/RecTExists.lean` (`UpperTheory.Zero.LLC.recTExists`); `src/Development/AutomorphicArithmetic/Foundations/LocalLanglands/LocalCentralUnits/RecTUnique.lean` (`recTUnique`); `src/Development/AutomorphicArithmetic/Foundations/LocalLanglands/LocalCentralUnits/CuspEx.lean` (`cuspEx`); `src/Development/AutomorphicArithmetic/Foundations/LocalLanglands/RecTTransport.lean` (`JunkEx`, `TameUniq`); `src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/InertCharpoly/CharPolOfInert.lean` (`dim_one_of_dvd`, `dz_of_cusp`).
