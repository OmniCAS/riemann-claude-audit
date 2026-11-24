## Statement

The shape theorem arranges the forty-six components of [[master-hypothesis-list]] and Green's parametrisation ([[statement-g-green]]) into the inputs of [[assembly-theorem]], and obtains [[top-condition]]. So that the master list appears only once, the route splits the argument in two: the "shape" is an implication universally quantified over the components of the list, and the "bridge" substitutes an element of the list.

Definition (shape). Let \(V,\mathrm{NR}\) be propositions, \(N\) a predicate on family classes and \(\mathcal G\) a proposition. The **shape** \(S(V,\mathrm{NR},N,\mathcal G)\) is the statement: for any values of the forty-six components of an element of \(H(N,\mathrm{DS})\) (each taken as a separate variable, not packed into an element), under the additional hypotheses \(V\) and \(\mathrm{NR}\), \(\mathcal G\) holds. \(V\) and \(\mathrm{NR}\) are two side slots.

Theorem (the shape theorem). (G) implies \(S(\top,\top,N_{\mathrm{LN}},(\mathrm T))\), where \(\top\) is the true proposition, \(N_{\mathrm{LN}}(\mathcal C)\) is "(LN) is closed on \(\mathcal C\)", and (T) is the top condition.

Lemma (the bridge lemma). If \(S(V,\mathrm{NR},N,\mathcal G)\), \(V\) and \(\mathrm{NR}\) hold and \(H(N,\mathrm{DS})\) has an element, then \(\mathcal G\) holds.

Corollary. (G) and \(H(N_{\mathrm{LN}},\mathrm{DS})\neq\varnothing\) imply (T).

## Proof

The bridge lemma. Take an element of \(H(N,\mathrm{DS})\), substitute its components one by one into \(S\), and then \(V\) and \(\mathrm{NR}\). Only three substitutions are not verbatim: the selection \(\sigma\) is split into its six parts; two conditions are replaced by equivalent forms; and the definite rows are replaced by their projection. The result is \(\mathcal G\). ∎

The corollary follows from the bridge lemma with \(V=\mathrm{NR}=\top\).

The shape theorem. Fix values of the forty-six components of \(H(N_{\mathrm{LN}},\mathrm{DS})\), with family class \(\mathcal A\). To prove (T), let \(\lambda>1\) and let \(G\) be a host requirement with a supply of hosts on windows of exponent \(\lambda\) such that every family in \(C_G(\lambda)\) satisfies (HV); we must show \(\mathrm{Conn}(C_G(\lambda))\). Apply [[assembly-theorem]] with
\[
\mathcal C=\mathcal A^{\mathrm{ch}},\qquad\mathcal C'=(\mathcal A\cap C_G(\lambda))^{\mathrm{ch}},\qquad\mathcal E=C_G(\lambda),\qquad C_{\mathrm{abs}}=2,\ C_0=3,\ e_D=2,\ e_L=0 .
\]
The four premises of the assembly theorem have to be checked.

(a) Design existence. (M2) and Minkowski's theorem ([[minkowski-finite-subgroups]]) give design choices for the good-twist part of \(\mathcal A\cap C_G(\lambda)\); this is where the supply of hosts is used. Then the selection of (M1), the duty of (M3), the two closed conditions of (M6) and the analytic inputs of (M7) give, by Proposition 3 of [[closed-conditions]], design existence for the smooth, good-twist part of \(\mathcal C'\) with \(C_0=3\).

(b) The inclusions \(\mathcal C'\subset\mathcal C\) and \(\mathcal C'\subset\mathcal E\) hold by definition.

(c) (HV) is a premise of (T).

(d) The nine link conditions are closed on \(D_3(\mathcal A)=\mathrm{Des}(\mathcal A^{\mathrm{ch}},3)\):

- (LN): this is the component \(N_{\mathrm{LN}}(D_3(\mathcal A))\) of (M5);
- \((L\eta)\) and \((L_G)\): from the selection of (M1) and the duty of (M3);
- (LIRR): from (G), the selection of (M1) and the irreducibility rows of (M5) (the proposition of [[statement-g-green]]);
- rank equality: from the selection of (M1), the conditions of (M4) on primitive rows, the \(\lambda\)-condition on rows and division rows, and the surjectivity of the level projection in (M5);
- \((L_{\mathrm{DIV}})_t\) with \(C_{\mathrm{abs}}=2\): from all row conditions of (M4) (including the link of the periods on the divisibility side, the join of rows and the stability of the lattices of the chain), from the definite rows, integrality of points and periods, bounds for columns, conditions on the selections and (RP) in (M5), and from the decay of the gap and the finite dimensionality of the spaces of rows in (M7), through constant bounds for the division kernels;
- \((L\nu)\wedge\mu\)-rank and (Lgl): from [[global-link-proof]], with inputs (M3), (RP), (MV) and (GM);
- (LS): from Theorem S, the frame condition, conditions on rows and the point counts in (M5), the independence of volume and sign in (M4), and the inputs on rows and orbital sums in (M7) (including the cost of a lift).

The assembly theorem gives \(\mathrm{Conn}(C_G(\lambda))\) with exponents \(e_D=2\), \(e_L=0\). Since \(\lambda\) and \(G\) were arbitrary, (T) holds. ∎

The proof only distributes the components among the nine inputs; that each input is closed on the design class is argued in the part where the link condition lives, and here only its statement and its use have been read.

## Example

In the route both side slots are the true proposition, so \(V\) and \(\mathrm{NR}\) contribute nothing to the bridge lemma; in the definition of the shape they are only slots reserved for other assemblies {{status:code-review}}.

A minimal example shows the division of labour between shape and bridge. Suppose the list had two components: a number \(c\) and the condition \(c>0\), and the goal were \(\exists y>0,\ y^2=c\). The shape is "for every \(c\) and every proof of \(c>0\), \(\exists y>0,\ y^2=c\)", a theorem independent of any particular \(c\); the bridge is "if the list has an element, that is if some \(c>0\) is given, the goal holds". In the route, the proof of the shape theorem is the logic of the assembly, the bridge lemma is a substitution, and "the list has an element" is a separate and deep construction.

The correspondence between the nine inputs and the groups of the list:

| Input of the assembly theorem | Comes from |
|---|---|
| design existence | (M1), (M2), Minkowski's theorem, the supply of hosts, (M3), (M6), (M7) |
| (LN) | (M5) |
| \((L\eta)\), \((L_G)\) | (M1), (M3) |
| (LIRR) | (G), (M1), (M5) |
| rank equality | (M1), (M4), (M5) |
| \((L_{\mathrm{DIV}})_t\) | (M4), (M5), (M7) |
| \((L\nu)\wedge\mu\)-rank, (Lgl) | (M3), (RP) of (M5), (MV) and (GM) of (M7) |
| (LS) | (M4), (M5), (M7) |
| (HV) | a premise of (T) |

## Role in this problem

The shape theorem is the step from the master list to the top condition: (G) and the nonemptiness of the list imply (T), and then [[top-condition-implies-zf]] and the supply of hosts give (ZF). The theorem itself is only logic, distributing the components of the list among the nine link conditions; the mathematical content of each link condition lies elsewhere: \((L_G)\) and \((L_{\mathrm{DIV}})\) in [divisibility at finite places](#/book/part-inert), (LS) and the frame theorem on [the archimedean side](#/book/part-archimedean), (LN) on [the Galois side](#/book/part-galois), the definite rows and periods in [the records](#/book/w-records).

## Sources

- paper-jaswal-zenodo §2.4 (the unfolding of the proof term: `forall_goal_of_shape_of_hyps`, `shape_closed_link_n_of_green`, the two side hypotheses set to True), §4.5.
- alpoge-lean-archive: `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/TopShape.lean` (`UpperTheory.Top.shape_closed_link_n_of_green`); `ShapeOf.lean` (`GlobalTheory.Fc.goal_of_shape_of_hyps`, `GlobalTheory.Fc.forall_goal_of_shape_of_hyps`); `TopPlug.lean` (called with `trivial, trivial`); `Development/AutomorphicArithmetic/CharacterBoxes/DesWin.lean` (`topDesWin`); `Development/AbelianVarietyTheory/Proofs/GlobalInterpolation/LinkGl.lean` (`GlobalTheory.Top.link_gl`); `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/LinkIrr.lean` (`closed_linkIRR_of_join_count`), `LinkEx.lean` (`GlobalTheory.Top.designExists_of_tuSize_aux4n_litThin`); the parallel form: `Development/AutomorphicArithmetic/CharacterBoxes/ShapeWin.lean` (`UpperTheory.Top.shapeWin`).
