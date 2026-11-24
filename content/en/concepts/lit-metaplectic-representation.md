## Statement

This bundle holds nine items on the Weil representation and Howe duality: real and non-archimedean Weil (metaplectic) representations, the Stone–von Neumann theorem, the splitting of the metaplectic cover over unitary groups, global Weil representations, Howe duality, and one bespoke statement on the rationality of theta functions ([[weil-representation]], [[reductive-dual-pairs]], [[local-theta-correspondence]]). Let \((W,\langle\,,\rangle)\) be a symplectic space, \(H(W)\) its Heisenberg group, and \(\psi\) a non-trivial additive character.

| Item | Statement in the code | Enters the route | Verdict | Status |
|---|---|---|---|---|
| L134 Stone–von Neumann | non-archimedean, characteristic not \(2\): a smooth irreducible representation of \(H(W)\) with central character \(\psi\) exists and is unique up to isomorphism | B8 | faithful | {{status:classical}} |
| L127 the metaplectic representation | there are a double cover \(\mathrm{Mp}\) of \(\mathrm{Sp}_{2m}(\mathbb R)\) and a unitary representation \(\Omega\) on \(L^2(\mathbb R^m)\) preserving Schwartz space, compatible with the Heisenberg action, the non-trivial central element of the cover acting by \(-1\); the Gaussian \(e^{-\pi\lvert x\rvert^2}\) is an eigenvector of the maximal compact subgroup, with eigenvalue \(c\) satisfying \(c^2\det(\text{holomorphic part})=1\) | B8 | faithful | {{status:classical}} |
| L131 the real metaplectic representation | as L127, and on smooth vectors \(\mathfrak{sp}\) acts by second-order differential operators | B8 | faithful | {{status:classical}} |
| L126 Kudla's splitting | non-archimedean, characteristic zero, \(E/F\) quadratic, \(Q\) an \(\alpha\)-dimensional Hermitian form, \(\chi\) a character of \(E^\times\) with \(\chi|_{F^\times}=\eta_{E/F}^{\alpha}\): on \(S(\mathrm{Mat}_{\alpha\times\nu}(E))\) there is a smooth unitary representation of split \(\mathrm U(\nu,\nu)\), compatible with the Heisenberg action, with \(\omega(m(a))\varphi(x)=\chi(\det a)\lvert N\det a\rvert^{\alpha/2}\varphi(xa)\) on the Levi | B8 | special case | {{status:classical}} |
| L136 global Weil representations | a CM extension \(E/F\), a Hermitian space \(X\), a skew-Hermitian space \(W\), Hecke characters with \(\chi_X|_{\mathbb A_F^\times}=\eta^{\dim X}\), \(\chi_W|_{\mathbb A_F^\times}=\eta^{\dim W}\): a Weil representation of \(\mathrm U(X)\times\mathrm U(W)\) exists | B8 | faithful | {{status:classical}} |
| L137 the Weil datum of a unitary dual pair | for two Hermitian spaces of the route's data and characters with the same restriction conditions, the corresponding Weil representation exists | B5, B7, B8 | special case | {{status:classical}} |
| L124 polynomial Howe duality | the actions of \((\mathrm{GL}_n(\mathbb C),\mathrm{GL}_{n'}(\mathbb C))\) on \(\mathbb C[M_{n\times n'}]\) and of \((\mathrm U(n),\mathrm U(n'))\) on the corresponding space satisfy Howe duality: a decomposition \(\bigoplus_\lambda V_\lambda\otimes V'_\lambda\) with \(\lambda\mapsto\lambda'\) injective | B8 | faithful | {{status:classical}} |
| L125 archimedean Howe duality | at the infinite places of a CM extension, strictly increasing chains of "theta subspaces" of the Fock model have bounded length, and the sum of two proper theta subspaces is proper | B8 | bespoke | {{status:unverified}} |
| L135 rational invariance of theta functions | written in the route's data (CM curves, standard lattices, Weil data): there are integers \(a,a'\) satisfying linear relations given by the signs and the infinity types, together with the invariance conditions listed in the statement | B8 | bespoke | {{status:unverified}} |

### Differences from the original statements

L134, L127, L131 and L136 agree with the classical statements; L127 writes the eigenvalue of the Gaussian in squared form, which reflects exactly the sign of the double cover. L126 writes the Schrödinger model only for split \(W\) (\(\mathrm U(\nu,\nu)\)), while such splittings exist for all unitary dual pairs, so it is a special case; L137 is the global Weil representation on the route's data, also a special case. L124 is classical invariant theory, the polynomial form of Howe duality.

L125 is named after Howe duality but states two properties of the lattice of theta subspaces of the Fock model at infinity; the Howe duality theorem asserts that the theta correspondence is a bijection and relates it to \(K\)-types, and neither can be read off directly from the other, so it is judged bespoke {{status:code-review}}. L135 is a statement written in the route's data, without a published counterpart {{status:code-review}}.

## Example

\(m=1\), \(\mathrm{Sp}_2(\mathbb R)=\mathrm{SL}_2(\mathbb R)\). The rotation \(k_\theta\) in the maximal compact subgroup \(\mathrm{SO}(2)\) has holomorphic part \(e^{i\theta}\), so the condition \(c^2e^{i\theta}=1\) of L127 gives \(c=\pm e^{-i\theta/2}\): the Gaussian \(e^{-\pi x^2}\) is a vector of weight \(\tfrac12\), and the sign \(\pm\) is exactly the choice of one of the two lifts of \(k_\theta\) to the double cover. For \(\theta=\pi\), \(k_\pi=-1\), the two lifts give \(c=\pm(-i)\), whose square is \(-1\), in agreement with \(c^2\cdot(-1)=1\).

L124 for \(n=2\), \(n'=1\): the degree-\(k\) part of \(\mathbb C[x_1,x_2]\) is \(\mathrm{Sym}^k\mathbb C^2\otimes(t\mapsto t^k)\), and different \(k\) give non-isomorphic pairs; this is the simplest Howe duality.

## Role in this problem

The Weil representation is the engine of the route's chain of theta lifts: each lift is a theta integral on a unitary dual pair and needs a global Weil representation and splitting characters ([[weil-representation]], [[global-theta-lift]], [[column-chain]]). All nine items are in the theta local inputs B8, and L137 also in the analytic bundle B5 and the unitary-group hypothesis bundle B7; the consumption lemma of the final implication reads the archimedean Howe duality L125 of B8 directly. All are proved outright in the code, without \(O\) ([[literature-module]]) {{status:code-review}}.

## Sources

- Weil 1964 (the metaplectic representation); Stone 1930, von Neumann 1931; Kudla 1994 (splitting over unitary dual pairs); Howe 1989 (invariant theory and archimedean Howe duality); Shimura 1976 (rationality of theta functions); Lion–Vergne 1980 (examples of the Weil representation).
- alpoge-lean-archive, the literature module (`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`); the statements are under `src/Development/AbelianVarietyTheory/PublishedTheorems/`:
  - L134 `stone_von_neumann_of_literature`; `StoneVonNeumann` (`GlobalTheta/PlaneFormNondegenerate.lean`).
  - L127 `metaplectic_representation_of_literature`; `MetaplecticRepresentation` (`TwistedTraceFormula/MetaplecticRepresentation.lean`). L131 `real_metaplectic_representation_of_literature`; `GlobalTheory.Published.RealMetaplecticRepresentation` (`TwistedTraceFormula/RealMetaplecticRepresentation.lean`).
  - L126 `kudla_splitting_split_unitary_of_literature`; `GlobalTheory.Published.KudlaSplittingSplitUnitary` (`TwistedTraceFormula/KudlaSplittingSplitUnitary.lean`).
  - L136 `weil_representation_exists_of_literature`; `GlobalTheory.Published.WeilRepresentationExists` (`Divisors₂/WeilRepresentationExists.lean`). L137 `weil_representation_unitary_pair_of_literature`; `GlobalTheory.Published.WeilRepresentationUnitaryPair` (`AutomorphicForms₂/WeilRepresentationUnitaryPair.lean`).
  - L124 `gl_howe_duality_of_literature`; `GlobalTheory.Published.GLHoweDuality` (`TwistedTraceFormula/IrreducibleDistinctUnitary.lean`). L125 `howe_duality_real_of_literature`; `GlobalTheory.Published.HoweDualityReal` (`Divisors₂/HoweDualityReal.lean`), read by the consumption lemma as `F.howeDualityReal`.
  - L135 `theta_rational_invariance_of_literature`; `GlobalTheory.Published.ThetaRationalInvariance` (`GlobalTheta/ThetaRationalInvarianceHolds.lean`).
