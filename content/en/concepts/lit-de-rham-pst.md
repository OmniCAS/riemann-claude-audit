## Statement

This bundle holds six items of \(p\)-adic Hodge theory: basic properties of Fontaine's period ring \(B_{\mathrm{cris}}\), potential semistability of de Rham representations, lattices in crystalline representations and prismatic \(F\)-crystals, and the Dieudonné theory and the Hodge–Tate sequence of \(p\)-divisible groups over \(\mathcal O_C\) ([[de-rham-crystalline-semistable]]). Let \(K/\mathbb Q_p\) be finite, \(C=\widehat{\bar K}\), \(A_{\mathrm{inf}}=W(\mathcal O_{C^\flat})\), \(\theta\colon A_{\mathrm{inf}}\to\mathcal O_C\), and \(\xi\) a generator of \(\ker\theta\).

| Item | Statement in the code | Enters the route | Verdict | Status |
|---|---|---|---|---|
| L38 de Rham implies potentially semistable | for period rings tied to Fontaine's \(B_{\mathrm{cris}}\) and \(B_{\mathrm{dR}}\): every de Rham representation of \(G_K\) is potentially semistable | B2, B7; through L58, L64, L65 | faithful; notions not unfolded | {{status:classical}} |
| L39 Bhatt–Scholze (integral form) | every stable \(\mathbb Z_p\)-lattice \(T\) in a crystalline representation of \(G_K\) is realised by a prismatic \(F\)-crystal \(\mathcal E\) on \((\mathcal O_K)_{\Delta}\): \(\mathcal E(A_{\mathrm{inf}})\otimes W(C^\flat)\cong W(C^\flat)\otimes T\), compatibly with \(\varphi\) and \(G_K\); \(G_K\)-homomorphisms of lattices come uniquely from homomorphisms of \(F\)-crystals | B6; through L40 | faithful | {{status:classical}} |
| L40 Bhatt–Scholze (lattice variant) | L39 for lattices with coefficients in the ring of integers of a finite extension \(L/\mathbb Q_p\) | B7 | faithful | {{status:classical}} |
| L41 properties of \(B_{\mathrm{cris}}\) | the tensor map, \(\varphi\) and \(B_{\mathrm{cris}}\to B_{\mathrm{dR}}\) are injective; the fundamental exact sequence \(0\to\mathbb Q_p\to B_{\mathrm{cris}}^{\varphi=1}\to B_{\mathrm{dR}}/B_{\mathrm{dR}}^+\to0\); \(\varphi-1\) is onto on \(\operatorname{Fil}^0\); \(B_{\mathrm{cris}}\) is \((\mathbb Q_p,G_K)\)-regular | B6 | faithful; notions not unfolded | {{status:classical}} |
| L42 prismatic Dieudonné theory | there are functors \(M(G)\) (a free \(A_{\mathrm{inf}}\)-module of rank the height) and \(D(G)\) on \(p\)-divisible groups \(G\) over \(\mathcal O_C\) with \(\varphi(\xi)M\subset\varphi(M)\), \(M\to D\) a \(\theta\)-linear surjection with kernel \(\xi M\), and an exact sequence \(0\to\omega_G\to D(G)\to\operatorname{Lie}G^\vee\to0\) | B9 | weaker | {{status:classical}} |
| L43 Fargues exactness | for a \(p\)-divisible group \(G\) over \(\mathcal O_C\) with its Weil pairing \(B\): \(x\in T_pG\otimes\mathcal O_C\) vanishes under the Hodge–Tate map \(T_pG\otimes\mathcal O_C\to\omega_{G^\vee}\) if and only if \(x\) is orthogonal to the kernel of \(T_pG^\vee\otimes\mathcal O_C\to\omega_G\) | covolume bound | faithful | {{status:classical}} |

### Differences from the original statements

L38 and L41 are written on period rings constructed in the code. L38 is stated for a family of abstract period data, assumed to be tied by ring isomorphisms to the concrete \(B_{\mathrm{cris}}\) and \(B_{\mathrm{dR}}\) of the code; under this tie it is Berger's \(p\)-adic monodromy theorem. Whether such statements are faithful depends on the definitions of the period rings, which this page does not unfold; their verdicts carry the flag "notions not unfolded" ([[bespoke-notions-caveat]]).

L39 is the two halves of the Bhatt–Scholze theorem, essential surjectivity and full faithfulness from crystalline lattices to prismatic \(F\)-crystals, written by evaluating on \(A_{\mathrm{inf}}\) and tensoring with \(W(C^\flat)\).

L42 only asserts that a pair of functors with these properties exists; the classification theorem for \(p\)-divisible groups is stronger, an equivalence between \(p\)-divisible groups and Breuil–Kisin–Fargues modules. So it is a weaker form.

L43 is an integral form, while the classical form is the exactness of the Hodge–Tate sequence over \(C\). The two are equivalent: both sides are saturated submodules of the free \(\mathcal O_C\)-module \(T_pG\otimes\mathcal O_C\) (a kernel of a map to a torsion-free module, and an annihilator of any set, are saturated), and since \(\mathcal O_C\) is a valuation ring, two saturated submodules that agree after \(\otimes C\) are equal; agreement after \(\otimes C\) is exactly the exactness in the middle of the Hodge–Tate sequence.

## Example

Take \(V=\mathbb Q_p(1)\) with basis \(e\), \(ge=\chi(g)e\), \(\chi\) the cyclotomic character. \(t=\log[\varepsilon]\in B_{\mathrm{cris}}^+\) satisfies \(g(t)=\chi(g)t\), \(\varphi(t)=pt\), and \(t\in\operatorname{Fil}^1B_{\mathrm{dR}}\setminus\operatorname{Fil}^2\). So \(t^{-1}\otimes e\) is \(G_K\)-invariant,
\[
D_{\mathrm{cris}}(V)=K_0\cdot t^{-1}\otimes e,\qquad \varphi(t^{-1}\otimes e)=p^{-1}\,t^{-1}\otimes e ,
\]
and the filtration jumps at \(-1\). Since \(\dim D_{\mathrm{cris}}=1=\dim V\), \(V\) is crystalline, hence de Rham and semistable (without extending the field), and L38 is trivial here. Weak admissibility: the Newton slope \(v_p(p^{-1})=-1\) equals the Hodge jump \(-1\).

An extreme case of L43: \(G=\mu_{p^\infty}\), \(G^\vee=\mathbb Q_p/\mathbb Z_p\) is étale, \(\omega_{G^\vee}=0\), so the Hodge–Tate map is zero and the left side is everything; on the right, \(T_pG^\vee\otimes C\to\omega_G\otimes C\) is an isomorphism, its kernel is zero and its annihilator is everything.

## Role in this problem

At the twisted places the route lifts cocycles to integral crystalline lattices and uses the de Rham and crystalline properties of Galois representations at \(\ell\); this layer of computation belongs to the Galois side, see [[loss-at-twisted-places]] and [[wach-modules]]. L38 is a field of the automorphy and Galois bundle B2 and of the unitary-group hypothesis bundle B7, and it is used for three items on \(\ell\)-adic realisations of Hecke characters ([[lit-hecke-l-adic-characters]]); L39 and L41 are in the local bundle B6, L40 in B7; L42 is in the arithmetic-geometry bundle B9; L43 is one of the fifteen inputs of the covolume bound ([[open-literature-statements]]). All six are proved outright in the code, without \(O\) ([[literature-module]]) {{status:code-review}}.

## Sources

- Fontaine 1994 (\(B_{\mathrm{cris}}\), \(B_{\mathrm{dR}}\), the fundamental exact sequence); Berger 2002 (the \(p\)-adic monodromy theorem); Bhatt–Scholze 2023 (prismatic \(F\)-crystals and crystalline Galois representations); Scholze–Weinstein 2013 (classification of \(p\)-divisible groups over \(\mathcal O_C\)); Anschütz–Le Bras 2023 (prismatic Dieudonné theory); Fargues 2008 (the Hodge–Tate sequence).
- alpoge-lean-archive, the literature module (`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`):
  - L38 `de_rham_pot_semistable_of_literature`; `GlobalTheory.Published.DeRhamPotSemistable` (`src/Development/AbelianVarietyTheory/PublishedTheorems/AutomorphicForms₂/DeRhamPotSemistable.lean`), with the period data `LocPrime`, `LocAinf` (`src/Formalism/SharpRestriction/LevelLetterCocycles/DataNLoc.lean`) and the tie `LocTied` (`src/Formalism/LocalRingCardinality/AdicCompletionLocal/LocTied.lean`).
  - L39 `bhatt_scholze_integral_of_literature`; `GlobalTheory.Published.BhattScholzeIntegral` (`…/PublishedTheorems/GaloisCohomology₂/BhattScholzeIntegral.lean`).
  - L40 `bhatt_scholze_crystalline_lattices_of_literature`, deduced from L39 by `GlobalTheory.bhattScholze_coeff`; `GlobalTheory.Published.BhattScholzeCrystallineLattices` (`…/GaloisCohomology₂/BhattScholzeCrystallineLattices.lean`).
  - L41 `fontaine_bcris_of_literature`; `GlobalTheory.Published.FontaineBcris` (`…/GaloisCohomology₂/OneSubPhiOntoOfFilZero.lean`).
  - L42 `prismatic_dieudonne_hodge_of_literature`; `Published.PrismaticDieudonneHodge` with `PrismaticDieudonneHodgeAt` (`…/PublishedTheorems/Divisors₂/InjectiveOfSmulMemRange.lean`).
  - L43 `fargues_exact_of_literature`; `GlobalTheory.CompanionTheory.Ar.HT.FarguesExact` (`src/Development/AutomorphicSpectrum/PublishedTheorems/Algebra₂/FarguesExact.lean`), with `hodgeTateLinear`, `dlogLinear` (`…/Definitions/Divisors/ToSpanSingletonConstGenInjective.lean`).
- paper-rubinstein-zeta §III.9 (the integral Bhatt–Scholze statement: Thms. 1.2, 5.6); paper-adriazola-route `EXTERNAL_THEOREMS.md` V12 (Fargues exactness is one of the leaves of the covolume branch).
