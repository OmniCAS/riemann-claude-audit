## Statement

The final assembly starts from three top-level hypotheses: Green's parametrisation (G) ([[statement-g-green]]), the Tate–Shafarevich window bound (V) ([[sha-window-bound-v]]), and the nonemptiness of the master list ([[master-hypothesis-list]]).

Theorem. If (G) holds, the window bound (V) holds at every primitive character \(\psi\) with exponent \(401\), and \(H(N_{\mathrm{LN}},\mathrm{DS})\) has an element, then (ZF) holds, and hence (ZF*): for every \(N\ge1\), every Dirichlet character \(\chi\) modulo \(N\) and every \(\operatorname{Re}s>\tfrac12\), if \(\chi\) is not principal or \(s\neq1\), then \(L(s,\chi)\neq0\) ([[zf-statement]]).

## Proof

Step 1, the top condition. By [[shape-theorem]], (G) implies the shape \(S(\top,\top,N_{\mathrm{LN}},(\mathrm T))\); by the bridge lemma, together with \(H(N_{\mathrm{LN}},\mathrm{DS})\neq\varnothing\), this gives (T).

Step 2, the supply. For every primitive \(\psi\), by [[supply-theorem]], (V) at \(\psi\) implies \(\mathrm{Sup}_{3/2}(R_\psi)\).

Step 3, (ZF). By [[top-condition-implies-zf]] with \(\lambda=\tfrac32>1\), (T) and Step 2 give (ZF).

Step 4, (ZF*). Let \(\chi\) be a character modulo \(N\), induced by the primitive character \(\chi^*\), let \(\operatorname{Re}s>\tfrac12\), and suppose that \(\chi\) is not principal or \(s\neq1\). If \(\chi^*\) is trivial, \(\chi\) is principal, so \(s\neq1\); hence in all cases \(\chi^*\) is non-trivial or \(s\neq1\), and by (ZF), \(L(s,\chi^*)\neq0\). Moreover
\[
L(s,\chi)=L(s,\chi^*)\prod_{p\mid N}\bigl(1-\chi^*(p)p^{-s}\bigr),
\]
and no factor vanishes, since \(|\chi^*(p)p^{-s}|\le p^{-\operatorname{Re}s}<1\). So \(L(s,\chi)\neq0\). ∎

Where the exponent \(\tfrac32\) comes from ([[supply-theorem]]): (V) gives the bound for Tate–Shafarevich groups on a sequence of windows \([W,W^2]\), and the construction of the hosts multiplies the scale by a constant \(k\). If \(k^3\le W\), then \((kW)^{3/2}\le W^2\), so every \(x\) in \([kW,(kW)^{3/2}]\) is \(kx'\) with \(x'\in[W,W^2]\). Lowering the exponent from \(2\) to \(\tfrac32\) does not affect the criterion: any exponent greater than \(1\) will do.

## Example

Take \(k=10\) and \(W=10^6\): \(k^3=10^3\le W\), \(Z=kW=10^7\), \(Z^{3/2}=10^{10.5}\le W^2=10^{12}\), so every scale in \([10^7,10^{10.5}]\) divided by \(10\) lies in \([10^6,10^{12}]\).

An instance of Step 4: the character \(\chi\) modulo \(12\) induced by \(\chi_{-4}\) has \(L(s,\chi)=L(s,\chi_{-4})(1+3^{-s})\); for \(\operatorname{Re}s>\tfrac12\), \(|3^{-s}|<3^{-1/2}=0.577\), so the second factor does not vanish (the example of [[zf-statement]]).

## Role in this problem

This is the assembly from the three top-level hypotheses to (ZF*). After it comes the endgame ([[endgame-reduction]]), which derives the final statements (S1)–(S4) from (ZF*); before it, the three hypotheses themselves are obtained from the literature inputs, the weak local–global statement (LG) ([[weak-local-global-lg]]) and \((\mathrm{LLC}^-)\) ([[deep-statement-route]]). The route claims that all three hypotheses hold, and hence claims (ZF*); none of the three has a complete written proof reviewed by a person.

The formal statements contain a parallel pair of wrappers with the same conclusion, which use another form of the master list, another condition on definite rows and another version of the shape theorem; the route of the final theorem does not pass through them {{status:code-review}}.

## Sources

- paper-jaswal-zenodo §2.3–§2.4 (the three inputs and the reduction; plugAll and everyE2 are not on the route), Lemma 2.2 (from primitive characters to all characters).
- paper-adriazola-route §7.4, §9.
- alpoge-lean-archive: `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/TopPlug.lean` (`UpperTheory.Top.zero_free_all_of_green_v_win`, `UpperTheory.Top.every_character_of_green_v_win`, \(\lambda=3/2\)); `Development/AutomorphicArithmetic/CharacterBoxes/SupplyChi.lean` (`UpperTheory.Top.supplyChi`); `Development/AutomorphicArithmetic/CharacterBoxes/Imprimitive.lean` (`UpperTheory.Top.imprimitive`); `ShapeOf.lean` (`forall_goal_of_shape_of_hyps`); `TopShape.lean` (`shape_closed_link_n_of_green`); the parallel wrappers: `Development/AutomorphicArithmetic/CharacterBoxes/EveryCharacter.lean` (`UpperTheory.Top.plugWin`, `UpperTheory.Top.plugAll`, using `Hyps`, `DRS` and `shapeWin`).
