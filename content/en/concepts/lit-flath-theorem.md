## Statement

This bundle holds two basic facts on global representations of unitary groups \(\mathrm U(J)\): irreducible unitary representations factor as restricted tensor products of local representations, and special unitary groups satisfy strong approximation ([[automorphic-forms-adelic]], [[genus-and-class]]). Let \(E/F\) be a CM extension, \(J\in M_n(E)\) a non-degenerate Hermitian matrix, \(G=\mathrm U(J)\), and \(G_v\) its points at a place \(v\) of \(F\).

| Item | Statement in the code | Enters the route | Verdict | Status |
|---|---|---|---|---|
| L156 unitary implies admissible | \(v\) finite: an irreducible unitary representation of \(G_v\) has finite-dimensional \(K\)-fixed vectors for every compact open subgroup \(K\) | through L157 | special case (\(\mathrm U(J)\)) | {{status:classical}} |
| L155 Flath's theorem | an irreducible unitary representation \(\pi\) of \(G(\mathbb A_F)\) is the restricted tensor product of local irreducible unitary representations \(\pi_v\) with respect to a family of vectors \(\xi_v\) | through L157 | special case (\(\mathrm U(J)\)) | {{status:classical}} |
| L157 normalised Flath factorisation | as L155, with almost all \(\pi_v\) unramified and \(\xi_v\) taken to be unramified vectors | B5, B7, B8 | special case (\(\mathrm U(J)\)) | {{status:classical}} |
| L162 strong approximation | \(M\ge2\), \(S=S_\infty\cup S_f\) a set of places; if the component of \(\mathrm{SU}(J)\) at \(S\) is non-compact, then \(\mathrm{SU}(J)(F)\cdot\mathrm{SU}(J)(F_S)\) is dense in \(\mathrm{SU}(J)(\mathbb A_F)\) | B7, B8, B9 | special case (\(\mathrm{SU}(J)\)) | {{status:classical}} |

### Differences from the original statements

L155–L157 are Flath's theorem and "unitary implies admissible" in the form for \(\mathrm U(J)\); both theorems hold for general reductive groups, and here they are stated only for the group the route uses, so they are special cases. L162 is the strong approximation theorem for the simply connected group \(\mathrm{SU}(J)\); strong approximation holds for general simply connected almost simple groups, so this is a special case too, and the non-compactness hypothesis cannot be dropped (the example on [[unitary-group-hypotheses]]).

## Example

Strong approximation fails for \(\mathrm U(J)\) itself, the difference being the determinant: the image of \(\det\colon\mathrm U(J)\to\mathrm U(1)\), \(\{z\in E^\times:z\bar z=1\}\), is a torus, and \(\mathrm U(1)(F)\backslash\mathrm U(1)(\mathbb A_F)/\mathrm U(1)(F_\infty)\widehat K\) is in general not a point; this is where several classes in one genus come from in the definite case. Take \(E=\mathbb Q(i)\), \(J=1\) (\(M=1\), \(\mathrm U(1)\)): \(\mathrm U(1)(\mathbb Q)=\{a+bi:a^2+b^2=1\}\) is given by Pythagorean triples, for instance \(\tfrac35+\tfrac45i\); it is not dense in \(\mathrm U(1)(\mathbb A_{\mathbb Q,f})\), since \(\mathrm U(1)(\mathbb R)\) is compact. For \(M\ge2\) and \(J\) indefinite (for instance \(\mathrm{diag}(1,-1)\)), \(\mathrm{SU}(J)(\mathbb R)\cong\mathrm{SU}(1,1)\) is non-compact and L162 gives density.

## Role in this problem

Flath's factorisation reduces questions on automorphic representations to local questions and underlies every "place by place" argument of the route ([[automorphic-forms-adelic]]); strong approximation controls the class numbers of unitary groups, used for Hermitian lattices and covolumes ([[genus-and-class]]). L157 is in the analytic bundle B5, the unitary-group hypothesis bundle B7 and the theta local inputs B8, and L162 in B7, B8 and the arithmetic-geometry bundle B9; L155 and L156 serve only to prove L157. All four are proved outright in the code, without \(O\) ([[literature-module]]) {{status:code-review}}.

## Sources

- Flath 1979 (restricted tensor product factorisation); Bernstein 1974 (unitary implies admissible); Kneser 1966, Platonov–Rapinchuk 1994 (strong approximation); Shimura 1964 (arithmetic of unitary groups).
- alpoge-lean-archive, the literature module (`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`); the statements are under `src/Development/AbelianVarietyTheory/PublishedTheorems/TwistedTraceFormula/`:
  - L156 `unitary_irreducible_admissible_of_literature`; `GlobalTheory.Published.UnitaryIrreducibleAdmissible` (`UnitaryIrreducibleAdmissible.lean`).
  - L155 `flath_tensor_product_of_literature`; `GlobalTheory.Published.FlathTensorProduct` (`FlathTensorProduct.lean`).
  - L157 `flath_factorisation_of_literature`, deduced from L155 and L156; `Published.FlathFactorisation` (`ExistsFactorisationCuspidal.lean`).
  - L162 `strong_approx_su_of_literature`; `GlobalTheory.Published.StrongApproxSU` (`NotIsCompactUnivFv.lean`).
