## Statement

This bundle is about Galois representations of regular algebraic cuspidal representations over CM fields: Clozel's cohomologicity and purity, Galois representations of polarised representations, and local–global compatibility at \(\ell\) ([[galois-reps-automorphic]], [[regular-algebraic-representations]]). Let \(E\) be a CM field with totally real subfield \(E^+\), \(\pi\) a cuspidal automorphic representation of \(\mathrm{GL}_a(\mathbb A_E)\), and \(\iota\colon\bar{\mathbb Q}_\ell\cong\mathbb C\).

| Item | Statement in the code | Enters the route | Verdict | Status |
|---|---|---|---|---|
| L60 Clozel: cohomologicity | \(E\) totally complex, \(\pi\) regular algebraic: \(\pi\) is cohomological | B2, B7; through L69 | faithful | {{status:classical}} |
| L61 Clozel: purity | \(E\) totally complex, the infinitesimal characters of \(\pi\) in \(\mathbb Z+\tfrac{a-1}2\): there is an integer \(w_0\) such that for every embedding \(\tau\) the infinitesimal character of \(\pi\) at \(\bar\tau\) is \(w_0\) minus the one at \(\tau\) | B2; through L69 | faithful | {{status:classical}} |
| L69 regular algebraic purity | \(E\) a CM field, \(\pi\) regular algebraic: the purity of L61 holds and \(\pi\) is cohomological | B7 | faithful | {{status:classical}} |
| L59 Galois representations of polarised pairs | \(\pi\) regular algebraic and \((\pi,\chi)\) a polarised pair (\(\chi\) a Hecke character of \(E^+\)): there are \(r\colon G_E\to\mathrm{GL}_a(\bar{\mathbb Q}_\ell)\), a weight \(w\) and Hodge–Tate multisets satisfying the comparison conditions of (LG) | B2; through L62 | weaker | {{status:classical}} |
| L62 Galois representations of polarised representations | as L59, with the hypothesis replaced by \(\pi\) being polarised with respect to \(\chi\) | B7 | weaker | {{status:classical}} |
| L67 local–global compatibility at \(\ell\) | \(a\ge2\), \(\pi\) conjugate self-dual and regular algebraic: there is an \(r\) satisfying the comparison conditions of (LG) (with polarising character \(\eta_{E/E^+}^a\)), and at places \(w\) above \(\ell\), for \(\pi_w\) and any map \(\mathrm{rc}\) satisfying the laws of \((\mathrm{LLC}^{-})\), when \(\mathrm{rc}(\pi_w)\) satisfies a monodromy condition, the Weil–Deligne representation of \(r|_{G_{E_w}}\) is compatible with \(\mathrm{rc}(\pi_w)\) | through L68 | weaker | {{status:classical}} |
| L68 local–global compatibility (repeated) | the same statement as L67, deduced again from L67, L85 and L143 | B7 | weaker | {{status:classical}} |

### Differences from the original statements

L60, L61 and L69 are Clozel's lemmas: regular algebraic cuspidal representations are cohomological, and the infinity type of an algebraic cuspidal representation is pure. For \(a=1\), L61 is the classical fact that the infinity type of an algebraic Hecke character of a CM field satisfies \(n_\tau+n_{\bar\tau}=w\), independent of \(\tau\). All three are written on the code's own definitions of "regular algebraic", "cohomological" and the infinitesimal character.

L59, L62, L67 and L68 are not themselves theorems of the literature but consequences of the route's weak local–global statement (LG): the code deduces them from the (LG) components of the open literature statements \(O\) (together with \((\mathrm{LLC}^{-})\), the local converse theorem and others) {{status:unverified}}. Their counterparts in the literature are the Galois representations of polarised regular algebraic cuspidal representations and their local–global compatibility at \(\ell\), which assert full local–global compatibility; the code's form asks only for the comparison conditions of (LG), and at places of Steinberg type and most ramified places it asserts only the dimension ([[weak-local-global-lg]], [[lg-vs-literature]]). Hence the verdict weaker: granted the normalisation dictionary, the theorems of the literature imply them, not conversely. L68 and L67 are the same statement, proved twice in the module.

## Example

Take \(E=\mathbb Q(i)\), \(a=1\), and \(\pi=\psi\) the Hecke character of the elliptic curve \(y^2=x^3-x\): \(\psi((\alpha))=\alpha\) for \(\alpha\equiv1\pmod{(2+2i)}\). Its infinity type at the two complex embeddings \(\tau,\bar\tau\) is \((1,0)\), so \(n_\tau+n_{\bar\tau}=1\) and \(w_0=1\) in L61. Its \(\ell\)-adic realisation \(\psi_\ell\colon G_E\to\bar{\mathbb Q}_\ell^\times\) ([[lit-hecke-l-adic-characters]]) induced to \(G_{\mathbb Q}\) is the Tate module \(V_\ell E\): for instance \(p=5=(2+i)(2-i)\); take \(\pi_5=-1+2i\equiv1\pmod{(2+2i)}\), so \(\operatorname{tr}\operatorname{Frob}_5=\pi_5+\bar\pi_5=-2\) and \(\#E(\mathbb F_5)=5+1-(-2)=8\), as a direct count confirms (\(x=0,1,4\) give \(y=0\), \(x=2,3\) give two values of \(y\) each, plus the point at infinity).

## Role in this problem

This is the heaviest bundle of the Galois side of the route: (LG) is precisely a statement about these Galois representations, and its proof is the route's own deep work ([[weak-local-global-lg]], [[load-bearing-e-galois-bc]]). L59, L60 and L61 are fields of the automorphy and Galois bundle B2; L60, L62, L68 and L69 are fields of the unitary-group hypothesis bundle B7. L60, L61 and L69 are proved outright in the code; L59, L62, L67 and L68 depend on \(O\), and on the final route they are filled by the proof of (LG) ([[open-literature-statements]]) {{status:code-review}}.

## Sources

- Clozel 1990 (the cohomologicity and purity lemmas); Weil 1956; Chenevier–Harris 2013, Harris–Taylor 2001, Shin 2011 (Galois representations of polarised representations); Caraiani 2012, 2014 (local–global compatibility).
- alpoge-lean-archive, the literature module (`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`):
  - L60 `clozel_cohomological_of_literature`; `GlobalTheory.Published.ClozelCohomological` (`src/Development/AbelianVarietyTheory/PublishedTheorems/GaloisGeometry₂/ClozelCohomologicalModel.lean`).
  - L61 `clozel_purity_of_literature`; `GlobalTheory.Published.ClozelPurity` (`…/GaloisGeometry₂/ClozelPurity.lean`).
  - L69 `regular_algebraic_purity_of_literature`, deduced from L61 and L60; `GlobalTheory.Published.RegularAlgebraicPurity` (`…/GaloisGeometry₂/RegularAlgebraicPurity.lean`).
  - L59 `pair_u_of_literature`, using `O.galoisRepOfPolarizedPairLit`, L75, L74; L62 `cusp_u_of_literature`, deduced from L148 and L59; L67 `carU_local_global_of_literature`, using `O.caraianiLocalGlobalDual`, L147, L160; L68 `carU_above_l_of_literature`, deduced from L143, L85, L67. Statements `UpperTheory.GalS.PairUAlt`, `CuspUAlt`, `CarUAlt` with the comparison condition `IsGalUAlt` (`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/WeightsConj.lean`).
- paper-jaswal-zenodo §5.3, §6, Table 2 (Galois representations over CM fields: Weak).
