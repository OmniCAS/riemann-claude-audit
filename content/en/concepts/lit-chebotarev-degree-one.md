## Statement

This bundle holds three qualitative statements on the distribution of primes: two "there is one prime" forms of Chebotarev's theorem, and Linnik's theorem on the least prime in an arithmetic progression ([[global-class-field-theory]], [[linnik-theorem]]).

| Item | Statement in the code | Enters the route | Verdict | Status |
|---|---|---|---|---|
| L20 Chebotarev (degree-one primes) | let \(L/F\) be a finite Galois extension of number fields, \(g\in\operatorname{Gal}(L/F)\), \(S\) a finite set of primes. There is \(v\notin S\), unramified in \(L\), of residue degree \(1\) (over \(\mathbb Q\)), such that the Frobenius of some prime above \(v\) restricts to \(g\) on \(L\) | B7 | weaker | {{status:classical}} |
| L24 Chebotarev (open subgroups) | let \(U\subset G_F\) be an open normal subgroup, \(g\in G_F\), \(A\) a finite set of primes. There is \(v\notin A\) with residue degree and ramification index \(1\) (over \(\mathbb Q\)), such that some prime above \(v\) has inertia contained in \(U\) and a Frobenius \(\sigma\) with \(\sigma g^{-1}\in U\) | B7 | weaker | {{status:classical}} |
| L23 Linnik's theorem | there are \(C,A>0\) such that for all \(q\ge1\) and \(\gcd(a,q)=1\) the least prime \(p\equiv a\pmod q\) satisfies \(p\le Cq^{A}\) | B8 | faithful | {{status:classical}} |

### Differences from the original statements

The Chebotarev density theorem asserts that the primes whose Frobenius lies in a conjugacy class \(C\) have Dirichlet density (and natural density) \(\#C/[L:F]\). L20 and L24 assert only that one such prime exists outside any finite set, and that it can be taken of residue degree \(1\); this follows from the density theorem, since the primes of residue degree greater than \(1\) have density zero, so these are weaker forms. L24 is L20 written for an open normal subgroup \(U\) of \(G_F\), i.e. \(L=\bar F^{U}\), with the further requirement that \(v\) be unramified over \(\mathbb Q\), which removes only finitely many primes.

The code also has the full Chebotarev density theorem (Dirichlet density), proved in its foundations of class field theory; it is not an item of the literature module. L23 agrees with Linnik's theorem, with no numerical values for the constant \(C\) and the exponent \(A\).

## Example

Take \(F=\mathbb Q\), \(L=\mathbb Q(\zeta_8)\), \(\operatorname{Gal}(L/\mathbb Q)\cong(\mathbb Z/8)^\times\); the Frobenius of an odd prime \(p\) is \(p\bmod8\). For \(g=7\) and \(S=\varnothing\), L20 asks for one \(p\equiv7\pmod8\), and the least is \(7\); if \(S=\{7\}\), the next is \(23\). Each residue class has density \(\tfrac14\); that is the content of the density theorem, and L20 does not say it.

For \(q=8\), \(a=7\), L23 gives the least prime \(7\le C\cdot8^{A}\); one may take \(A=5\), and here \(p\) is of course far below the bound.

## Role in this problem

On the Galois side of the route Chebotarev's theorem is used to choose primes with a given Frobenius, for instance to compare the Frobenius characteristic polynomials of two Galois representations ([[l-adic-galois-representations]]). L20 and L24 give only "there is one prime"; they are fields of the unitary-group hypothesis bundle B7, and the consumers of B7 can only use this form. Linnik's theorem is a field of the theta local inputs B8; the part on the host field and the auxiliary primes also uses small primes in arithmetic progressions ([[linnik-theorem]]). All three are proved outright in the code, without \(O\) ([[literature-module]]) {{status:code-review}}.

## Sources

- Chebotarev 1926; Neukirch 1999 (the Chebotarev density theorem, Dirichlet density); Linnik 1944; Xylouris 2011 (Linnik's constant \(5\)).
- alpoge-lean-archive, the literature module (`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`):
  - L20 `chebotarev_degree_one_of_literature`; `GlobalTheory.Published.ChebotarevDegreeOne` (`src/Development/AbelianVarietyTheory/PublishedTheorems/GaloisCohomology₂/ChebotarevDegreeOneIffCheb.lean`).
  - L24 `cheb_of_literature`, proof `GlobalTheory.Published.cheb_holds`; `GlobalTheory.TwSys.Cheb` (`…/Definitions/NonGaloisDescent/GaloisSideTwistedSelmerAuxiliaryPrimes.lean`).
  - L23 `linnik_of_literature`; `GlobalTheory.Published.Linnik` (`…/PublishedTheorems/PublishedFoundations/PrimesInProgressionNonempty.lean`).
- The density form: `src/GroundTheory/GlobalFields/TateThesis/Chebotarev.lean` (`hasDirichletDensity_chebotarevSet`). paper-jaswal-zenodo §6, Table 2 (Chebotarev: Full, in Dirichlet density).
