## Statement

The whole assembly can be followed from the inputs to the final statements: which statements are combined, how they are combined, and which part supplies the inputs of each step. The guide [the one deep statement](#/deep-statement) walks the same chain from the top down; here we walk it from the bottom up and prove every step that is pure assembly.

Theorem (the assembly, as the route claims it). Assume the weak local–global statement (LG) ([[weak-local-global-lg]]) and the partial local Langlands statement \((\mathrm{LLC}^-)\) ([[partial-llc]]), and assume the literature statements that the route quotes ([the formalised classical theorems](#/book/part-literature)). Then (ZF*) holds ([[zf-statement]]), and hence the final statements (S1)–(S4) ([[endgame-reduction]]). On this page (LG) means only this weak local–global statement; the link condition for the gains is written \((L_G)\) ([[link-condition-lg]]).

In the formal statements, (LG) and \((\mathrm{LLC}^-)\) are themselves proved (in forms weaker than the theorems of the literature), so the final theorem has no hypotheses. On this basis the route claims the Riemann Hypothesis and the generalised Riemann Hypothesis for Dirichlet \(L\)-functions; in the sense of the Lean kernel, the whole dependency closure of the final theorem has been checked by others {{status:third-party}}, but several of the steps below do not yet have a complete written proof reviewed by a person.

The chain. From the inputs upwards there are nine steps:

1. (LG) implies (V): the bound on windows for the Tate–Shafarevich groups of Tate twists ([[sha-window-bound-v]]). (LG) is used here once more ([[weak-local-global-lg]]).
2. The literature statements, (LG) and \((\mathrm{LLC}^-)\) fill two bundles of inputs: the bundle \(P\) of unitary-group hypotheses ([[unitary-group-hypotheses]]) and the local theta inputs; from them come the agreement of theta integrals in towers and the local matching ([[theta-integral-agreement]]), and the covolume bound.
3. The statement on Green's regular characters in \(P\) implies Green's parametrisation (G) ([[statement-g-green]]).
4. The items of Step 2 and \((\mathrm{LLC}^-)\) imply that the master list \(H(N_{\mathrm{LN}},\mathrm{DS})\) has an element ([[master-hypothesis-list]]).
5. (G) and \(H\neq\varnothing\) imply the top condition (T): the shape theorem and the bridge lemma ([[shape-theorem]]), which use the assembly theorem ([[assembly-theorem]]) and the global link ([[global-link-proof]]).
6. (V) implies the supply of hosts \(\mathrm{Sup}_{3/2}(R_\psi)\) for every primitive \(\psi\) ([[supply-theorem]]).
7. (T) and the supply imply (ZF) ([[top-condition-implies-zf]]): (T) first gives families satisfying (TC), the window inequality on families ([[window-inequality-on-families]]) then gives the window inequality \(G_{\operatorname{cyc}\psi}(x)\le x^{1/2+9\varepsilon}\) ([[window-inequality]]), and the main theorem of the analytic frame ([[main-theorem-analytic]]) gives (ZF).
8. (ZF) implies (ZF*): the extra Euler factors of imprimitive characters do not vanish for \(\operatorname{Re}s>0\).
9. (ZF*) implies (S1)–(S4): the endgame {{status:certified}}.

## Proof

The implications of Steps 6–9, and the logical part of Step 5 (the assembly theorem and the bridge lemma), have complete proofs on their own pages. Step 5 also rests on deriving, from the components of the master list, that the nine link conditions are closed on the design class, and this derivation is not proved in the book: \((L_G)\) and \((L\eta)\) come from the duty, \((L_{\mathrm{DIV}})_t\) comes through constant bounds for the division kernels, and the witness of (TC) in (Lgl) is marked as not traced on [[global-link-proof]]. Steps 2–4 have been read only at the level of their statements. Here the steps are put together. Assume (LG), \((\mathrm{LLC}^-)\) and the literature statements. Step 1 gives (V); Steps 2–4 give (G) and \(H(N_{\mathrm{LN}},\mathrm{DS})\neq\varnothing\). By [[g-v-h-imply-zf]] (which is Steps 5–8: the shape and the bridge give (T), (V) gives the supply with \(\lambda=\tfrac32\), the formal assembly gives (ZF), and the Euler factors give (ZF*)) we obtain (ZF*). The endgame gives (S1)–(S4). ∎

The handling of quantifiers in Step 7 is the only delicate point of the whole assembly: for a given \(s\), first take \(\theta=\tfrac12+\tfrac12\min(\operatorname{Re}s-\tfrac12,\tfrac12)\), then \(\varepsilon\) with \(9\varepsilon\le\theta-\tfrac12\), then a family with parameter \(\varepsilon\) from (T), whose constants are chosen before the scale, and finally the window set of that very family ([[top-condition-implies-zf]]).

### Hypotheses supplied by other parts

The assembly itself is logic. The following inputs are supplied by other parts; each is a claim of the route, and the status is that of its written proof.

| Input | Place in the assembly | Supplied by | Status |
|---|---|---|---|
| the seven inequalities for actual lattices | the nine link conditions \((L_G)\), \((L\mu)\), \((L_{\mathrm{DIV}})\), (LS), (LIRR), (LN), combined into (TC) by (Lgl) | [[seven-inequalities]]; [divisibility at finite places](#/book/part-inert), [the archimedean side](#/book/part-archimedean), [the records](#/book/w-records) | written reconstruction, partly not traced |
| the identification (W) of the kernels of the chain with theta lifts | not assumed; needed only to read the columns as iterated theta lifts | [[column-chain]] | not written |
| the three links of the kernels | the first holds by construction; the second (periods on the divisibility side equal the column pairings of the records) is a component of \(H\); the third (the Bessel identity) is a clause of \((L_{\mathrm{DIV}})\) | [[column-chain]], [[bessel-identity]], [[seesaw-along-chain]] | code review and written reconstruction |
| the Tate–Shafarevich window bound (V) | the supply of hosts; through (HV) and (LN), the control of the defect at twisted places | [the window bound for Tate–Shafarevich groups](#/book/gal-sha) | not traced |
| (LG) and \((\mathrm{LLC}^-)\) | imply (V); fill \(P\); construct \(H\) | [the Galois side](#/book/part-galois) | proved in the archive, weaker than the theorems of the literature |
| literature statements | the two bundles of inputs, the covolume bound, the analytic inputs | [the formalised classical theorems](#/book/part-literature) | judged one by one |
| square-root bounds for the auxiliary primes | the bounds in the host conditions for the three characters of order two and the bounded characters | [auxiliary primes and host fields](#/book/part-host) | written reconstruction |
| the identification | in (TC), equating the sum of the record with the sum over primes | [[load-bearing-c-identification]] | not traced |
| the nonemptiness of the master list | Step 4 | [[master-hypothesis-list]], [the records](#/book/w-records) | statements and five-step structure read; not traced |
| the derivation of the nine closed link conditions from the components of the list | an input of Step 5 | [[shape-theorem]], [[global-link-proof]] | statements and uses read; not traced |

The weight of the argument lies in five places: the square-root bounds for the auxiliary primes and the twisted characters, the divisibility along the chain and the loss bounds, the identification between lattice data and the sum over primes, the plus part of the Tate–Shafarevich window bound, and the weak forms of Galois representations and base change ([[load-bearing-a-twisted-bounds]], [[load-bearing-b-divisibility]], [[load-bearing-c-identification]], [[load-bearing-d-sha-plus]], [[load-bearing-e-galois-bc]]). The first has a complete written proof from classical inputs (the prime number theorem in progressions to large moduli, (C7), is derived there from a quoted published statement that has not been compared line by line with the original; see [[dev-pnt-relative-error]]); the others have only reconstructions from the Lean text, in part down to internal packages that have not been read to the end.

## Example

Even for \(\zeta\) alone, that is \(\psi=1\), every step of the chain is still there. \(o=1\), \(K_1=\{1\}\), \(G_{\operatorname{cyc}1}=G\). The host field is built from the conductor \(1\) and a pair of auxiliary primes \((q,d)\); the subgroup \(A_0\) has index \(o=1\), so it is the whole group, and the share of the tops is \(\tfrac4{3o+1}=1\). The only kept character is the trivial one, and the bounded characters are the \(3o=3\) quadratic characters \(\chi_{-q},\chi_{-d},\chi_{qd}\), for which the host conditions ask \(|G_\chi(x)|\le x^{1/2+\varepsilon}\) at \(x\). If (T) and the supply for \(R_1\) hold, then (T) gives the families, the window inequality on families gives \(G(x)\le x^{1/2+9\varepsilon}\) on windows of exponent \(\tfrac32\), and the criterion gives \(\zeta(s)\neq0\) (\(\operatorname{Re}s>\tfrac12\), \(s\neq1\)), the instance \(N=1\) of (ZF*), from which the endgame gives (S1). So in this route the Riemann Hypothesis cannot be separated from Dirichlet \(L\)-functions: even for \(\psi=1\) the proof passes through a host field, auxiliary primes and their \(L\)-functions.

## Role in this problem

This is the overall assembly drawing of the route. It shows three things: every purely logical step from the inputs to (ZF*) has a complete proof; all the mathematical content is concentrated in a few inputs (the seven inequalities, the links of the kernels, (V), (LG), \((\mathrm{LLC}^-)\), the construction of the master list, the identification); and the final statements are checked consequences of (ZF*). The parts of the book on the proof route are there to give the arguments for the inputs in this table.

## Sources

- paper-adriazola-route §1.2 (outline of the argument), §1.3 (current status and internal packages), §6, §7.4, §9, §11 (the table of the reconstruction boundary).
- paper-jaswal-zenodo §2.3 (the three inputs: (LG) in the form Row0b, RecTExists, VWin; VWin is proved from (LG)), §2.4 (the unfolding of the proof term).
- alpoge-lean-archive: `src/Main.lean`; `src/Supplements/Kernels/MainTheorems.lean` (`allChi`, `rhOfAll`); `Development/AutomorphicArithmetic/CharacterBoxes/MainConclusion.lean` (`UpperTheory.FinalTheorems.everyCharacter_of_row`, `UpperTheory.FinalTheorems.everyCharacter`); `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean` (`UpperTheory.LiteratureTheorems.OpenLiteratureStatements`, `every_character_of_literature_of_vWin`); `SiegelEisensteinSecondTermHypotheses.lean` (`nonempty_hyps_definite_side_of_closed_bound`, `every_character_of_theta_integrals_local_matching`); `TopPlug.lean`; `Development/AutomorphicArithmetic/AutomorphicVarieties/ModularityArgument/ThresholdArguments/DenseThresholdCases/VwinOfRow.lean` (`UpperTheory.One.vwin_of_row`); `Development/AutomorphicArithmetic/Foundations/LocalLanglands/LocalCentralUnits/RecTExists.lean` (`UpperTheory.Zero.LLC.recTExists`); `Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/RowSrc.lean` (`UpperTheory.Gal.Int.galoisLocalGlobalStrong_recParameter`).
