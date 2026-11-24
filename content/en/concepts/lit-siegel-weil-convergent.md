## Statement

This bundle holds the global tools of the theta correspondence: continuation of Siegel Eisenstein series, the doubling method, several forms of the Siegel–Weil formula, convergence of theta integrals, the Rallis inner product formula, as well as the only trivial slot of the code and the bespoke statement L141 that the final implication reads directly ([[siegel-weil-formula]], [[siegel-eisenstein-series]], [[rallis-inner-product-formula]]). Let \(E/F\) be a CM extension, \(V\) a Hermitian space of rank \(m\) over \(E\), \(W\) a skew-Hermitian space of rank \(n\), \(r\) the Witt index of \(V\); let \(E(g,s,\Phi)\) be the Siegel Eisenstein series on \(\mathrm U(n,n)\) made from a section \(\Phi\) of the Weil representation, \(I(g,\Phi)\) the theta integral, and \(s_0=\tfrac{m-n}2\). Weil's convergence condition is \(r=0\) or \(m-r>n\).

| Item | Statement in the code | Enters the route | Verdict | Status |
|---|---|---|---|---|
| L122 continuation of Siegel Eisenstein series | for sections of a degenerate principal series on the doubled space, \(E(g,s)\) continues meromorphically and becomes regular at each point after multiplication by \((s-s_0)^k\) | B7; through L123 | weaker | {{status:classical}} |
| L139 Siegel Eisenstein series (half-plane) | \(E(g,s)\) converges and is holomorphic in some right half-plane; at each point, after multiplication by \((s-s_0)^k\), it is holomorphic against given growth functionals | through L141 | weaker | {{status:classical}} |
| L123 the doubling method | three conjuncts: the conclusion of L122; the true proposition; the unfolding identity of the doubling integral (for large \(\operatorname{Re}s\)) and continuation of the local zeta integrals | B5, B7, B8; through L130 | weaker (with a trivial conjunct) | {{status:classical}} |
| L98 the unramified doubling integral | characteristic zero, \(\pi\) an unramified representation of \(\mathrm{GL}_n\) with Satake parameter \(\alpha\): \(\int f_s(\iota(g,1))\omega_\pi(g)\,dg=L(s+\tfrac12,\pi)L(s+\tfrac12,\pi^\vee)/d_n(s)\) | B5, B7, B8 | faithful | {{status:classical}} |
| L129 convergence of theta integrals | under Weil's convergence condition the theta integral converges absolutely | through L130 | special case | {{status:classical}} |
| L128 Siegel–Weil in the convergent range | for \(m<\dim\le2m\) under the convergence condition, the theta integral is integrable and \(E(g,s_0,\Phi)=I(g,\Phi)\) | B7; through L130 | special case | {{status:classical}} |
| L142 Siegel–Weil in the convergent range (second form) | the same conclusion, in another notation | B7 | special case | {{status:classical}} |
| L133 Siegel–Weil in the Schrödinger model | in the convergent range, the holomorphic value at \(s_0\) of the Eisenstein series of a Fock vector equals the theta integral | B7 | special case | {{status:classical}} |
| L138 Siegel–Weil in Weil's range | the theta integral is bounded by a continuous seminorm; when \(2\dim V_A<\dim V_B\) the Eisenstein series converges absolutely and equals the theta mean | B5, B7, B8 | special case | {{status:classical}} |
| L140 definite Siegel–Weil | one side definite (\(\min(r,s)=0\)), \(K\)-finite sections: \(E(g,s_0,\Phi)=c\cdot I(g,\Phi)\) with \(c=1\) (\(n<m\)) or \(2\) | through L141 | special case | {{status:classical}} |
| L130 the Rallis inner product formula | in the convergent range, the Petersson inner product of theta lifts equals the value at \(s_0\) of the doubling zeta integral (divided by the volume of the quotient for \(\mathrm U(W)\)) | B8 | special case | {{status:classical}} |
| L132 the first trivial slot | named simple pole of the Siegel Eisenstein series; the statement is "true" | B7 | trivial slot |  |
| L141 agreement of theta integrals and local matching | after removing a hyperbolic plane, matching theta integrals on the two unitary dual pairs differ by a non-zero constant, and the local data can be matched | final implication | bespoke | {{status:unverified}} |

### Differences from the original statements

L122 and L139 give only continuation and finiteness of pole orders, without the functional equation, weaker than the classical results on the continuation of Siegel Eisenstein series. L123 is the part of the doubling method the route needs, the unfolding identity and the continuation of local integrals; its middle conjunct is "true", standing where the simple-pole statement used to be ([[trivial-literature-slots]]). L132 is that trivial slot: earlier hypothesis bundles put the simple-pole statement here, and on the route it has been replaced by "true".

L128, L129, L130, L133, L138, L140 and L142 are written on the route's data (Hermitian spaces over the host field, standard lattices and Weil data), so they are special cases; the Siegel–Weil formula itself and the Rallis inner product formula hold for general unitary dual pairs. L140 covers only the case with one side definite and \(K\)-finite sections, the unitary version of the classical definite case. L98 is the unramified computation of the doubling method.

L141 is the third and fourth argument of the final implication and has no published counterpart; its content and its role in the route are explained in [[theta-integral-agreement]]. The code deduces it from L139 and L140; the book has no complete written proof {{status:unverified}}.

## Example

The oldest case. \(E=\mathbb Q(i)\), \(L=\mathbb Z[i]^2\) with Hermitian form \(\lvert z_1\rvert^2+\lvert z_2\rvert^2\); as a quadratic form on \(\mathbb Z^4\) it is the sum of four squares. Every lattice in its genus is isomorphic to \(\mathbb Z^4\) as a \(\mathbb Z\)-lattice (the only positive definite odd unimodular lattices of rank at most \(8\) are the \(\mathbb Z^n\)), so the theta average over the genus is its own theta series, and the Siegel–Weil formula says that it equals the Eisenstein series:
\[
\sum_{z\in L}q^{\lvert z_1\rvert^2+\lvert z_2\rvert^2}=1+\sum_{n\ge1}r_4(n)q^n,\qquad r_4(n)=8\sigma(n)-32\sigma(n/4),
\]
with \(\sigma(n/4)=0\) when \(4\nmid n\). Check: \(r_4(1)=8\) (\(\pm1\) in one of four places), \(r_4(2)=24\), \(r_4(3)=32\), \(r_4(4)=8\cdot7-32=24\) (the \(8\) vectors \((\pm2,0,0,0)\) and the \(16\) vectors \((\pm1,\pm1,\pm1,\pm1)\)).

## Role in this problem

This bundle is the analytic basis of the chain of theta lifts and of the seesaw identities: the Siegel–Weil formula turns theta integrals into values of Eisenstein series, and the Rallis inner product formula controls the non-vanishing and the norms of lifts ([[siegel-weil-formula]], [[rallis-inner-product-formula]], [[theta-lift-nonvanishing]]). L141 enters the final implication directly; L123, L98 and L138 occur in the analytic bundle B5, the unitary-group hypothesis bundle B7 and the theta local inputs B8, L122, L128, L132, L133 and L142 in B7, and L130 in B8; L129 serves only L130, and L139 and L140 only L141. All are proved in the code, without \(O\) ([[literature-module]]) {{status:code-review}}.

## Sources

- Siegel 1935, Weil 1965 (the Siegel–Weil formula and the convergence condition); Kudla–Rallis 1988, 1994, Ichino 2004 (the Siegel–Weil formula for unitary groups); Langlands 1976, Tan 1999 (continuation and poles of Eisenstein series); Piatetski-Shapiro–Rallis 1987 (the doubling method); Rallis 1984, Gan–Qiu–Takeda 2014 (the Rallis inner product formula); Grosswald 1985 (sums of four squares).
- alpoge-lean-archive, the literature module (`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`):
  - L122 `siegel_eisenstein_continuation_of_literature`; `GlobalTheory.Published.SiegelEisensteinContinuation` (`src/Development/AbelianVarietyTheory/PublishedTheorems/SiegelWeil₂/SiegelEisensteinContinuationOfDoublingMethod.lean`). L139 `eis_bl_of_literature`; `GlobalTheory.ThK.Dbl.EisBL` (`src/Development/WeilBound/ThetaLifts/LatticeBasics/HypothesesE.lean`).
  - L123 `doubling_method`; `GlobalTheory.Published.DoublingMethodLocalZetaIntegrals := ResidueKilled.DM`. L132 `siegel_eisenstein_simple_pole`; `GlobalTheory.Published.UnusedSlot72 := True` (both in `…/ThetaPairLifts/LocalTypeDictionary/DiscreteSpectrumResidualClassification.lean`).
  - L98 `unramified_doubling_gl_of_literature`; `GlobalTheory.Published.UnramifiedDoublingGL` (`…/PublishedTheorems/TwistedTraceFormula/PairwiseDisjointCell.lean`).
  - L129 `weil_theta_convergence_of_literature`; `GlobalTheory.Published.WeilThetaConvergence` (`…/Divisors₂/WeilThetaConvergence.lean`). L128 `siegel_weil_unitary_convergent_of_literature`; `GlobalTheory.Published.SiegelWeilUnitaryConvergent` (`…/SiegelWeil₂/SiegelWeilUnitaryConvergent.lean`). L142 `siegelWeilU_unitary_convergent_of_literature`; `HeckeCharacterZeroLocus.SiegelWeilU.SiegelWeilUnitaryConvergent`. L133 `siegel_weil_unitary_schrodinger_of_literature`; `GlobalTheory.Published.SiegelWeilUnitarySchrodinger` (`…/SiegelWeil₂/SiegelWeilUnitarySchrodinger.lean`). L138 `weil_siegel_formula_unitary_of_literature`; `GlobalTheory.Published.WeilSiegelFormulaUnitary` (`…/TwistedTraceFormula/WeilSiegelFormulaUnitary.lean`). L140 `siegel_weil_std_of_literature`; `GlobalTheory.ThK.Dbl.SiegelWeilStd` (`src/Development/WeilBound/ThetaLifts/LatticeBasics/HypothesesS.lean`).
  - L130 `rallis_inner_product_convergent_of_literature`, deduced from L123, L128, L129; `GlobalTheory.Published.RallisInnerProductConvergent` (`…/TwistedTraceFormula/LowerLiftsZeroOfWittIdxEqZero.lean`).
  - L141 `theta_integrals_agree_and_local_matching_of_literature`, deduced from L139 and L140 by `PositivityTheory.ThKR.theoremK_head2`; `ThetaIntegralsAgree ∧ LocalMatching` (`src/Development/AbelianVarietyTheory/BlockTheory/DivisorBase/WeilTensorModels.lean`).
- paper-jaswal-zenodo §6, Table 2 (Siegel–Weil: Special; continuation of Siegel Eisenstein series: Weak); paper-adriazola-route `EXTERNAL_THEOREMS.md` V5, V6 (the constant of Siegel–Weil and its two convergent forms).
