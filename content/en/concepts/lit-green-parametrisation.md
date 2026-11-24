## Statement

This bundle holds seven items on finite and compact groups: Brauer induction in degree zero, cuspidal representations of finite general linear groups and the mirabolic subgroup, Green's parametrisation of cuspidal representations and its series, induced modules in the lowest alcove in characteristic \(p\), and Weyl's branching law ([[depth-zero-supercuspidals]], [[weyl-character-branching]]). Write \(G_d=\mathrm{GL}_d(\mathbb F_q)\); a character \(\theta\) of \(\mathbb F_{q^d}^\times\) is **regular** if \(\theta,\theta^q,\dots,\theta^{q^{d-1}}\) are pairwise distinct.

| Item | Statement in the code | Enters the route | Verdict | Status |
|---|---|---|---|---|
| L99 Brauer induction in degree zero | a representation \(\rho\) of a finite group \(G\): \(\chi_\rho-\dim\rho=\sum_ic_i\bigl(\operatorname{Ind}_{H_i}^G\chi_i-\operatorname{Ind}_{H_i}^G\mathbf 1\bigr)\) with \(c_i\in\mathbb Z\) and \(\chi_i\) one-dimensional characters of subgroups \(H_i\) | B1; L85 (discarded) | faithful | {{status:classical}} |
| L100 cuspidal representations and the mirabolic subgroup | \(G_d\) has cuspidal representations, and the restriction of a cuspidal representation to the mirabolic subgroup is isomorphic to the Gelfand–Graev representation induced from a non-degenerate character | B8 | faithful | {{status:classical}} |
| L101 Green's parametrisation | for prime \(q\): Frobenius orbits of regular characters correspond bijectively to cuspidal representations of \(G_d\) (the statement (G) of the assembly) | B7 | special case (\(q\) prime) | {{status:classical}} |
| L102 Green's regular characters | for prime \(q\): there is \(\theta\mapsto\tau_\theta\) such that regular \(\theta\) give cuspidal characters with \(\tau_\theta(1)=\prod_{i=1}^{d-1}(q^i-1)\) and \(\tau_\theta=(-1)^{d-1}\sum_{i<d}\theta(z^{q^i})\) on elements with irreducible characteristic polynomial and root \(z\); \(\tau_\theta=\tau_{\theta'}\) if and only if \(\theta'=\theta^{q^i}\); every cuspidal character is some \(\tau_\theta\) | B1, B7 | special case (\(q\) prime) | {{status:classical}} |
| L103 Green series | for prime \(q\) and \(N\): there is a family of class functions indexed by polynomials in \(\mathbb F_q[X]\) satisfying the relations of Green's series | B8, B9 | special case (\(q\) prime) | {{status:classical}} |
| L104 induced modules in the lowest alcove | \(k\) of characteristic \(p\), \(\lambda\) a dominant weight of \(\mathrm{GL}_N\) with \(\lambda_i-\lambda_j+j-i\le p\) for \(i<j\): the induced module \(\nabla(\lambda)\) is non-zero and simple | B9 | faithful | {{status:classical}} |
| L105 Weyl's branching law | \(N=n+1\): the irreducible representation \(V_\lambda\) of \(\mathrm{GL}_N(\mathbb C)\) restricted to \(\mathrm{GL}_n(\mathbb C)\) (and to \(\mathrm U(n)\)) is \(\bigoplus V_\mu\) over the \(\mu\) interlacing \(\lambda\), \(\lambda_1\ge\mu_1\ge\lambda_2\ge\cdots\ge\mu_n\ge\lambda_N\), each once | B8 | faithful | {{status:classical}} |

### Differences from the original statements

The three items of Green are formalised only for prime \(q\) (that is, for prime fields \(\mathbb F_p\)); Green's parametrisation and its series hold for all finite fields, so these are special cases. The route uses them only over prime fields: the reductions of its depth-zero \(p\)-adic representations are \(\mathrm{GL}_d(\mathbb F_p)\), since the route's good representations occur only where \(E_w\cong\mathbb Q_p\) ([[partial-llc]]). L99 is the degree-zero corollary of Brauer's induction theorem; L100 is the classical property of Gelfand–Graev representations; L104 is the classical statement that induced modules in the closure of the lowest alcove are simple; L105 is Weyl's interlacing law.

## Example

Green (L102) for \(d=2\): cuspidal representations have dimension \(q-1\); there are \((q^2-1)-(q-1)=q^2-q\) regular characters, paired by \(\theta\sim\theta^q\), so \(G_2\) has \((q^2-q)/2\) cuspidal representations. For \(q=2\), \(G_2=\mathrm{GL}_2(\mathbb F_2)\cong S_3\) has exactly one cuspidal representation, of dimension \(1\): the sign character. Check the character formula: an element of order three has the irreducible characteristic polynomial \(x^2+x+1\), whose root \(z\in\mathbb F_4\) is a primitive cube root of unity; with \(\theta\) a character of order three of \(\mathbb F_4^\times\), \(\tau_\theta=-(\theta(z)+\theta(z^2))=-(\omega+\omega^2)=1\), the sign of a three-cycle.

Weyl's branching law (L105) for \(\lambda=(2,1,0)\): the interlacing \(\mu\) are \((2,1),(2,0),(1,1),(1,0)\), of dimensions \(2+3+1+2=8=\dim V_{(2,1,0)}\) (the adjoint representation of \(\mathrm{GL}_3\)).

## Role in this problem

Green's parametrisation is the statement (G) of the route's assembly: the consumption lemma of the final implication obtains (G) precisely from L102 in the unitary-group hypothesis bundle \(P\) ([[statement-g-green]], [[open-literature-statements]]). It also gives the depth-zero type law of \((\mathrm{LLC}^{-})\) ([[partial-llc]]). L99 and L102 are in the local representation theory bundle B1, L101 and L102 in the unitary-group hypothesis bundle B7, L100, L103 and L105 in the theta local inputs B8, and L103 and L104 in the arithmetic-geometry bundle B9. All seven are proved outright in the code, without \(O\) ([[literature-module]]) {{status:code-review}}.

## Sources

- Brauer 1947; Serre 1977 (Brauer's theorem and its corollaries); Gelfand–Graev 1962; Green 1955 (characters of finite general linear groups); Jantzen 2003 (representations of algebraic groups, the lowest alcove); Weyl 1939 (the branching law); Fulton–Harris 1991 (examples of branching).
- alpoge-lean-archive, the literature module (`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`); the statements are under `src/Development/AbelianVarietyTheory/PublishedTheorems/`:
  - L99 `brauer_degree_zero_of_literature`; `GlobalTheory.Published.BrauerDegreeZero` (`GaloisCohomology₂/BrauerDegreeZero.lean`).
  - L100 `cuspidal_mirabolic_of_literature`; `GlobalTheory.Published.CuspidalMirabolic := CuspidalExists ∧ CuspidalRestrictsToInduced` (`PublishedFoundations/BlockTriangularOfSubOne.lean`).
  - L101 `green_cuspidal_of_literature`; `GlobalTheory.Published.GreenCuspidal := GlobalTheory.GLq.Green` (`GaloisCohomology₂/GreenCuspidalIff.lean`).
  - L102 `green_regular_characters_of_literature`; `GlobalTheory.Published.GreenRegularCharacters` (`GaloisCohomology₂/GreenRegularCharacters.lean`); in the consumption lemma, `GlobalTheory.GreenBridge.green_of_regular P.greenRegularCharacters`.
  - L103 `green_series_st_of_literature`, deduced from the Green parametrisation; `GlobalTheory.Published.GreenSeriesSt` (`PublishedFoundations/GreenSeriesSt.lean`).
  - L104 `induced_simple_lowest_alcove_of_literature`; `GlobalTheory.Published.InducedSimpleLowestAlcove` (`GlobalTheta/WeylDualWeylLatticesAgreeOfLowestAlcove.lean`).
  - L105 `weyl_branching_of_literature`; `GlobalTheory.Published.WeylBranching` (`PublishedFoundations/FiniteIntertwining.lean`).
