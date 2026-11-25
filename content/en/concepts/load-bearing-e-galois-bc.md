## Statement

The load-bearing point (E) is this: Galois representations of automorphic representations over CM fields, and the transfers between definite unitary groups and \(\mathrm{GL}_n\), hold in the three weak forms of the code. These are the weak local–global statement (LG) ([[weak-local-global-lg]]), the partial local Langlands statement \((\mathrm{LLC}^{-})\) ([[partial-llc]]) and isobaric base change (BC) ([[isobaric-base-change-bc]]); inside the proof of (LG), descent (Desc) and theta lifts between definite unitary groups are also used ([[theta-lift-nonvanishing]]).

Dependencies. (LG) implies the \(\text{Ш}\) window bound (V) ([[sha-window-bound-v]]); (LG) twice and \((\mathrm{LLC}^{-})\) once fill the open literature statements \(O\), which together with (BC) fill the bundle \(P\) of unitary-group hypotheses, used to construct an element of the master list, including the loss bound at the twisted places ([[unitary-group-hypotheses]], [[master-hypothesis-list]], [[loss-at-twisted-places]]). So (E) supports both halves of the deep statement: the supply of hosts and the master list ([[deep-statement-route]]).

### What is established

In the sense of the Lean kernel, the three weak forms and every stage of the proof of (LG) are theorems, and the dependency closure has been checked by machine by others. Mathematically, the following have been read or written.

1. Statements. (LG) and the stronger \((\mathrm{LG}_0)\), the laws of \((\mathrm{LLC}^{-})\), (BC), (Desc), the theta lift statement, and the stages of the proof of (LG), namely (Geo), (Seed), (Lac), (Cong), (Lim), (Cl), (Core), \((\mathrm{Core}_{\mathrm{all}})\) and (R1), (R2) at bad places ([[bad-places-r1-r2]]; these are not the interface statements R1, R2), have all been read; the pages of the book give their mathematical form.
2. Structure. The proof of (LG) consists of seven stages, and this structure has been read in the code arrow by arrow ([[lg-construction-architecture]]) {{status:code-review}}.
3. Proofs in the book. Uniqueness of partial reciprocity maps on good representations; the inertness of the placeholder values in (LG); the subtraction principle (its Frobenius part); the outer layer deriving (BC) from two “run” statements and rigidity; and, adjacent to (E), the step from (HV) to the defect bound ([[loss-at-twisted-places]]). All these have complete written proofs. The existence of theta lifts has been checked one level down: it is derived from a package of tools and the compactness of stabilisers.
4. Relation to the literature. Given the dictionary of normalisations, the theorems of the literature imply (LG) and \((\mathrm{LLC}^{-})\) ([[lg-vs-literature]]).

### What is not established

1. The proof of (Geo) (the holomorphic Lefschetz formula, a step of Kodaira–Spencer type, three comparison steps above \(\ell\)) and the argument by which (Seed) cuts out an \(a\)-dimensional representation ([[geometric-statement-geo]]).
2. The proofs of (Lac), (Cong), (Lim), (Cl): \(\ell\)-adic congruences across weights, limits of traces, closedness of the crystalline Frobenius ([[limit-statement-lim]]).
3. The proof of the existence of theta lifts below the package of tools and the compactness of stabilisers.
4. The proofs of (Desc), \((\mathrm{Core})\Rightarrow(\mathrm{Core}_{\mathrm{all}})\), and (R1), (R2) at bad places ([[bad-places-r1-r2]]).
5. The existence of candidate data in (BC): the analytic mechanism that produces automorphic representations of \(\mathrm{GL}_N\) from \(\pi\) has not been identified, and this is the most important open point of this part.
6. The second step of the construction of \((\mathrm{LLC}^{-})\): the depth-zero parametrisation over \(\mathbb Q_p\) and the existence of placeholder parameters, read only at the level of statements.
7. The dictionary of normalisations with the literature has not been written out item by item.

No public reconstruction writes out the proofs of this part.

### Questions for a future check

1. Write the dictionary of normalisations and verify item by item that the theorems of the literature imply \((\mathrm{LG}_0)\).
2. Which variety is the nice Hecke tower of (Geo); is it a variety of Kuga–Sato type over a unitary Shimura variety?
3. Does the weak base change theorem for definite unitary groups in the literature cover all cases of (BC) that are used? If so, the package on the existence of candidates could be replaced by a citation.
4. How does the threshold \(d_0\) of the theta lift statement compare with the stable range \(2n+2\)?
5. What role does the module on a simple twisted trace formula in the import closure play in (BC)?

## Evidence and scope

Unlike the load-bearing points (B)–(D), everything in (E) has a classical counterpart: the Galois representations and local–global compatibility of polarised cuspidal representations, the local Langlands correspondence for \(\mathrm{GL}_n\), weak base change for definite unitary groups, and the non-vanishing of theta lifts in the stable range. So if one accepts the literature, supplies the dictionary of normalisations, and checks that the weak base change theorem of the literature covers the cases of (BC) used, (E) needs no new mathematics; the risk lies in the code's own proofs, which nobody has read, not in the mathematics itself.

Two concrete comparisons show how strong (LG) is. At places where \(\pi_w\) is unramified, (LG) asserts that \(r\) is unramified with Frobenius eigenvalues the normalised Satake parameters, as strong as the literature. At places where \(\pi_w\) is a twist of the Steinberg representation, the literature asserts that the monodromy operator is non-zero, while (LG) asserts only the dimension ([[lg-vs-literature]]). Which parts of (LG) the derivation of (V) actually uses has not been traced.

## Role in this problem

(E) is one of the five load-bearing points of the route; the other four are the square-root bounds for the auxiliary primes and twisted characters, the divisibility along the chain and the loss bounds, the identification between lattice data and the sum over primes, and the plus part of the \(\text{Ш}\) window bound ([[load-bearing-a-twisted-bounds]], [[load-bearing-b-divisibility]], [[load-bearing-c-identification]], [[load-bearing-d-sha-plus]]). Its place in the assembly is in the table of inputs on [[deep-statement-route]].

## Sources

- paper-jaswal-zenodo §2.3 (the three inputs), §5.3 (the two weak inputs; both are weaker than the published theorems whose names they recall, and both are proved in the archive), Table 2.
- paper-rubinstein-zeta §III.9 ((LG) is the only input of the proof of (V) that is not a theorem; the structures named after the literature are filled by theorems).
- paper-adriazola-route §1 (the archive asks for local–global compatibility in two restricted cases and has its own proof of them through theta lifts, with no reference).
- paper-kramer-unpacking Ch. 8 (the reduction by parity).
- alpoge-lean-archive: `src/Development/AutomorphicArithmetic/CharacterBoxes/MainConclusion.lean` (`everyCharacter_of_row`, `everyCharacter`); `src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/RowSrc.lean` (`galoisLocalGlobalStrong_recParameter`); `src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/Development.lean` (the composition of the seven stages); `src/Development/AutomorphicArithmetic/Foundations/LocalLanglands/LocalCentralUnits/RecTExists.lean` (`recTExists`); `src/Development/AutomorphicArithmetic/Foundations/BaseChangeIdentities/DefiniteNHolds.lean` (`baseChangeN`); `src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/BaseChangeDescent/BcBackOffT.lean` (`desc`).
