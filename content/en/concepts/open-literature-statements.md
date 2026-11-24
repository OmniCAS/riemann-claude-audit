## Definition

The **open literature statements** \(O\) are the conjunction of three propositions:

1. a proposition named after Caraiani's local–global compatibility theorem;
2. the partial local Langlands statement \((\mathrm{LLC}^{-})\) ([[partial-llc]]);
3. a proposition named "Galois representations of polarised pairs".

The first and the third are the same proposition, the weak local–global statement (LG) ([[weak-local-global-lg]]). So the content of \(O\) is just \((\mathrm{LG})\wedge(\mathrm{LLC}^{-})\). Both are weak forms of literature theorems, and the route proves them itself ([[lg-vs-literature]]).

The **final implication** is the last theorem of the literature module:

> If \(O\) and the \(\text{Ш}\) window bound (V) hold ([[sha-window-bound-v]]), then \((\mathrm{ZF}^{*})\) holds: for every \(N\ge1\), every Dirichlet character \(\chi\) modulo \(N\) and every \(s\) with \(\operatorname{Re}s>\tfrac12\), if \(\chi\neq1\) or \(s\neq1\), then \(L(s,\chi)\neq0\).

Its proof applies a consumption lemma to seven arguments:

1. the unitary-group hypothesis bundle \(P\) (B7, [[unitary-group-hypotheses]]);
2. the theta local inputs (B8);
3. and 4. the two halves of the literature theorem L141: the proportionality of theta integrals on the two unitary dual pairs obtained by removing a hyperbolic plane, and the local matching ([[theta-integral-agreement]]);
5. the covolume bound for lattices of cusp forms on unitary Shimura varieties ([[cusp-form-covolume-bound]]), deduced from the fifteen inputs below;
6. the literature theorem L85, the second copy of \((\mathrm{LLC}^{-})\);
7. (V).

The consumption lemma takes the Green parametrisation (G) from the Green regular characters (L102) in \(P\) ([[statement-g-green]]), builds an element of the definite side of the master hypothesis list from arguments 1–6 ([[master-hypothesis-list]]), and deduces \((\mathrm{ZF}^{*})\) from (G), (V) and that element ([[g-v-h-imply-zf]]).

### The fifteen inputs of the covolume bound

| No. | Input | From |
|---|---|---|
| 1 | resolution of singularities in characteristic zero | L185 |
| 2 | principalisation in characteristic zero, with simple normal crossings | L184 |
| 3 | the Poincaré–Lelong formula in integrated form | L175 |
| 4 | arithmetic Hilbert–Samuel upper bounds and the arithmetic Kleiman inequality | proved outright outside the module |
| 5 | Moriwaki's arithmetic bigness: the volume is at least the top self-intersection | proved outright outside the module |
| 6 | Fargues exactness | L43 |
| 7 | Zarhin's trick | L37 |
| 8 | arithmetic Riemann–Roch for nef twists | L174 |
| 9 | integrality of the toroidal compactification of Siegel modular varieties | L164 |
| 10 | toroidal charts of fans | L166 |
| 11 | semi-negativity of the Lie algebra of a semi-abelian scheme | L34 |
| 12 | point separation | L182 |
| 13 | arithmetic degree | L168 |
| 14 | the arithmetic-geometry bundle | B9, 28 fields |
| 15 | Grothendieck's deformation theory | L30 |

The covolume bound itself is not a literature theorem: it is deduced in the code from these fifteen inputs, and the deduction belongs to the unread internal package PC-2 ([[package-pc2-tower-covolume]], [[cusp-form-covolume-bound]]).

On the final route \(O\) is taken to be \((h,r,h)\), where \(h\) is the proof of (LG) and \(r\) the proof outright of \((\mathrm{LLC}^{-})\); (V) is also deduced from \(h\). So the final theorems have no hypotheses at all.

## Example

Following the three components of \(O\) through the module shows where \(O\) is actually used.

- The first component, (LG), is taken directly by the local–global compatibility field of B2 and is used by L67; L68 is deduced from L67, L85 and L143 and fills the field "local–global compatibility above \(\ell\)" of B7.
- The second component, \((\mathrm{LLC}^{-})\), is L75. L75 is a field of B1 and is used by L59 and by L85; L85 is the sixth argument of the final implication, and through L64 and L65 it reaches the fields of B2 and B7 on \(\ell\)-adic realisations of Hecke characters.
- The third component, (LG), is used by L59; L59 is the Galois-representation field of B2, and L62, deduced from L59, is the field "Galois representations of polarised cuspidal representations" of B7.

Apart from these three paths nothing in the module uses \(O\): of the 185 literature theorems only the ones named here, L59, L62, L64, L65, L67, L68, L75 and L85, depend on it ([[literature-module]]).

## Role in this problem

The final implication is where the classical literature of the module meets the two deep statements of the route. Before it, the geometric core carries literature statements as explicit hypotheses; after it, only \(O\) and (V) remain, and both come from the Galois side's proofs of (LG) and \((\mathrm{LLC}^{-})\) ([[load-bearing-e-galois-bc]]). The proof chain of (V) carries a further set of literature statements, which pass neither through the final implication nor through the literature module ([[literature-module]], [[lg-to-counting-chain]]). The shape of the final implication and of its seven arguments is read from the code by us; in the code it is a theorem, but its proof passes through the geometric core, which has no complete written proof yet {{status:unverified}}. The assembly of the whole deduction is in [the assembly](#/book/part-assembly).

## Common pitfalls

- Taking \(O\) for a hypothesis of the final theorems. On the final route it is filled by theorems; the final theorems have no hypotheses.
- Thinking that all 185 literature theorems assume \(O\). Only 8 use it; the proofs of the other 177 do not touch \(O\).
- Thinking that the covolume bound is a literature theorem. It is a conclusion deduced in the code from fifteen inputs, two of them proved outside the module.
- Thinking that every classical theorem used by the route passes through the literature module. The rank-\(n\) literature hypothesis and the extended hypothesis list of the (V) side are brought in by a separate construction, and a few of their statements are not among the 185 ([[literature-module]]).

## Sources

- alpoge-lean-archive: `src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`: `UpperTheory.LiteratureTheorems.OpenLiteratureStatements` (fields `caraianiLocalGlobalDual : UpperTheory.One.M.Row`, `localLanglandsExists : UpperTheory.Zero.LLC.RecTExists`, `galoisRepOfPolarizedPairLit : UpperTheory.One.M.Row`); `every_character_of_literature_of_vWin (O) (hV : UpperTheory.Top.VWin) : UpperTheory.EveryCharacter` (line 810).
- The consumption lemma: `UpperTheory.Lit.every_character_of_theta_integrals_local_matching` and `nonempty_hyps_definite_side_of_closed_bound` (`ThirdPlaceSeries/SiegelEisensteinSecondTermHypotheses.lean`); `UpperTheory.Top.every_character_of_green_v_win` (`ThirdPlaceSeries/TopPlug.lean`); `UpperTheory.EveryCharacter` (`CharacterBoxes/EveryCharacter.lean`).
- The covolume bound: `SelfIntersectionVolumeEstimates.topCovolSlim2_use_alt_alt` (`ThirdPlaceSeries/TopCovolSlim2Use.lean`), with conclusion `GlobalTheory.CovTop.CovolumeBoundOfX`; the two inputs from outside the module are `PositivityTheory.Pf1.HilbertSamuelMoriwaki.hsUse_outright` and `moriwakiBig_outright`.
- The final route: `UpperTheory.FinalTheorems.everyCharacter_of_row` and `everyCharacter` (`CharacterBoxes/MainConclusion.lean`), \(O=\langle h,\) `UpperTheory.Zero.LLC.recTExists`\(,h\rangle\) with \(h=\) `UpperTheory.Gal.Int.galoisLocalGlobalStrong_recParameter`, and (V) given by `UpperTheory.One.vwin_of_row h`.
- paper-adriazola-route `EXTERNAL_THEOREMS.md` V7, V12 (the published inputs of the covolume branch and the leaves of `deep_slim_use`); paper-jaswal-zenodo §4.6 (inputs of the covolume bound), §6, Table 2 (the forms of arithmetic Hilbert–Samuel and arithmetic bigness).
