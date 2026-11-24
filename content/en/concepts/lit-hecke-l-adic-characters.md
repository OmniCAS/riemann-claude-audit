## Statement

This bundle is about the \(\ell\)-adic realisations of algebraic Hecke characters and their local properties: there is a unique \(\ell\)-adic character, de Rham above \(\ell\) with Hodge–Tate weights given by the infinity type, crystalline where unramified, whose Weil–Deligne representation at every place is the local component; plus one continuity statement of the route's own ([[cm-hecke-characters]], [[l-adic-galois-representations]]). Let \(E\) be a number field, \(\chi\) a Hecke character of \(E\) with \(\chi_\infty(k)=\prod_{\varphi\colon E\to\mathbb C}\varphi(k)^{n_\varphi}\) on totally positive elements (algebraic, of infinity type \(n\)), and \(\iota\colon\bar{\mathbb Q}_\ell\cong\mathbb C\).

| Item | Statement in the code | Enters the route | Verdict | Status |
|---|---|---|---|---|
| L63 the \(\ell\)-adic character of a Hecke character | for every \(\ell\), \(\iota\) and algebraic \(\chi\) there is a unique continuous character \(r_\chi\colon G_E\to\bar{\mathbb Q}_\ell^\times\) which, through the global Artin map, differs from \(\chi\) by the \(\ell\)-adic algebraic factor determined by \(n\) | B7 | faithful | {{status:classical}} |
| L57 \(r_\chi\) is de Rham | for period data tied to Fontaine's rings: \(r_\chi\) is de Rham at every place \(w\) above \(\ell\), with Hodge–Tate jump \(-n_{\iota\tau}\) at the embedding \(\tau\) | through L58, L64, L65 | faithful; notions not unfolded | {{status:classical}} |
| L58 Weil–Deligne compatibility of algebraic characters | at every finite place \(w\), the Weil–Deligne representation of \(r_\chi|_{G_{E_w}}\) is \(\chi_w\circ\mathrm{rec}_w\) | B2; through L64, L66 | faithful | {{status:classical}} |
| L64 crystallinity of \(r_\chi\) | if \(\chi\) is unramified at \(w\mid\ell\), then \(r_\chi|_{G_{E_w}}\) is crystalline | through L65 | faithful; notions not unfolded | {{status:classical}} |
| L65 \(r_\chi\) above \(\ell\) | combined: at \(w\mid\ell\), de Rham, potentially crystalline, crystalline when \(\chi\) is unramified, with Hodge–Tate jump \(-n_{\iota\tau}\) | B2, B7 | faithful; notions not unfolded | {{status:classical}} |
| L66 Hecke parameters through reciprocity maps | at every finite place \(w\), the Weil–Deligne representation of \(r_\chi\) is \(\mathrm{rc}(\chi_w)\), for any map \(\mathrm{rc}\) satisfying the laws of \((\mathrm{LLC}^{-})\) | B7 | faithful | {{status:classical}} |
| L56 continuity in compatibility data | for every datum of the route, every \(\ell\)-adic representation \(r\colon G\to\mathrm{GL}_a(\bar{\mathbb Q}_\ell)\) occurring on the Weil–Deligne side attached to it is continuous | B5 | bespoke | {{status:unverified}} |

### Differences from the original statements

L63, L57, L58, L64 and L65 are the classical results on algebraic Hecke characters: \(r_\chi\) is locally algebraic, hence de Rham at \(\ell\) and crystalline where unramified, and its Weil–Deligne representation is the character given by local class field theory. The code writes them on its own global Artin map (see [[lit-global-artin-reciprocity]]) and its own period rings, assuming the period data tied to Fontaine's rings ([[lit-de-rham-pst]]); the sign of the Hodge–Tate weights follows the code's convention. The period rings used by L57, L64 and L65 are not unfolded on this page, and their verdicts carry the flag "notions not unfolded" ([[bespoke-notions-caveat]]).

L66 rewrites L58 through the route's partial local Langlands statement \((\mathrm{LLC}^{-})\): in rank one, the rank-one law of \((\mathrm{LLC}^{-})\) fixes any map satisfying the laws to be local class field theory on characters, so L66 and L58 say the same thing ([[partial-llc]]). L56 has no published counterpart: it asserts that the representations occurring in one class of the route's data are continuous, a statement cut to the route's needs {{status:code-review}}.

In the code L64 and L65 are proved through L85, the second copy of \((\mathrm{LLC}^{-})\), and so depend formally on the open literature statements \(O\); mathematically they are classical ([[open-literature-statements]]).

## Example

Take \(E=\mathbb Q\) and \(\chi\) the algebraic Hecke character unramified at every prime \(p\) with \(\chi(p)=p\), of infinity type \(n=1\). Its \(\ell\)-adic realisation is the cyclotomic character \(\varepsilon_\ell\): \(\varepsilon_\ell(\operatorname{Frob}_p)=p\) for \(p\neq\ell\). At \(p\neq\ell\), L58 says that the Weil–Deligne representation of \(\varepsilon_\ell|_{G_{\mathbb Q_p}}\) is the unramified character \(\operatorname{Frob}_p\mapsto p\); at \(\ell\), L64 says that \(\varepsilon_\ell|_{G_{\mathbb Q_\ell}}\), that is \(\mathbb Q_\ell(1)\), is crystalline, which is the computation of \(D_{\mathrm{cris}}(\mathbb Q_\ell(1))\) in the example of [[lit-de-rham-pst]]: one-dimensional, with a single Hodge–Tate jump.

## Role in this problem

The Galois side of the route treats Hecke characters of CM fields as automorphic representations of rank one, and uses their \(\ell\)-adic realisations for the character components and twists of Galois representations ([[cm-hecke-characters]]). L58 and L65 are fields of the automorphy and Galois bundle B2, L63, L65 and L66 of the unitary-group hypothesis bundle B7, and L56 is in the analytic bundle B5; L57 and L64 serve only to prove the others. All seven are proved in the code; L64 and L65 depend on \(O\) through L85, the others do not use \(O\) ([[literature-module]]) {{status:code-review}}.

## Sources

- Weil 1956 (algebraic Hecke characters); Serre 1968 (\(\ell\)-adic representations and locally algebraic characters); Fontaine 1994 (crystalline representations); Tate 1979 (Weil–Deligne representations and local class field theory).
- alpoge-lean-archive, the literature module (`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`):
  - L63 `hecke_l_adic_character_of_literature`; `GlobalTheory.Published.HeckeLAdicCharacter` (`src/Development/AbelianVarietyTheory/PublishedTheorems/AutomorphicForms₂/ExistsUniqueHcharOfFiniteOrder.lean`, with `IsAlgPos`, `IsLAdicOf`).
  - L57 `hecke_l_adic_character_de_rham_of_literature`; `GlobalTheory.Published.HeckeLAdicCharacterDeRham` (`…/PublishedTheorems/GaloisCohomology₂/HeckeLAdicCharacterDeRham.lean`).
  - L58 `algebraic_character_wd_of_literature`, deduced from L2, L57, L38; `GlobalTheory.Published.AlgebraicCharacterWD` (`…/PublishedTheorems/GaloisGeometry₂/AlgebraicCharacterWD.lean`).
  - L64 `hecke_l_adic_character_crystalline_of_literature`; `GlobalTheory.Published.HeckeLAdicCharacterCrystalline` (`…/GaloisCohomology₂/HeckeLAdicCharacterCrystalline.lean`).
  - L65 `hecke_l_adic_character_above_of_literature`; `GlobalTheory.Published.HeckeLAdicCharacterAbove := GlobalTheory.TripleGal.CharAbove` (`…/Definitions/NonGaloisDescent/CharAbove.lean`).
  - L66 `hecke_l_adic_parameter_above_of_literature`, deduced from L58; `GlobalTheory.Published.HeckeLAdicParameterAboveAlt` (`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/HeckeLAdicParameterAbove.lean`).
  - L56 `ht_card_of_literature`; `GlobalTheory.HeightCounting.HtCard := PhtCmp` (`…/PublishedTheorems/AutomorphicForms₂/HtCard.lean`, with `PhtCmp` in `…/Definitions/AutomorphicMembership/NonemptyAllIff.lean`).
