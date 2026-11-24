## Statement

This bundle holds three items of the local Langlands theory of \(p\)-adic \(\mathrm{GL}_n\): the local converse theorem, and the two copies of the route's partial local Langlands statement \((\mathrm{LLC}^{-})\) ([[local-langlands-gln]], [[partial-llc]]).

| Item | Statement in the code | Enters the route | Verdict | Status |
|---|---|---|---|---|
| L74 the local converse theorem | \(k\) of characteristic zero, \(\psi\) non-trivial, \(m\ge1\): if cuspidal representations \(\pi_1,\pi_2\) of \(\mathrm{GL}_{m+1}(k)\) have the same \(\varepsilon\)-factors of pairs \(\varepsilon(s,\pi_i\times\tau,\psi)\) for every irreducible representation \(\tau\) of \(\mathrm{GL}_m(k)\), then \(\pi_1\cong\pi_2\) | B1; through L59; L85 (discarded) | special case (characteristic zero); notions not unfolded | {{status:classical}} |
| L75 partial local Langlands \((\mathrm{LLC}^{-})\) | for every finite place \(w\) of a number field \(E\) there is a map \(\mathrm{rc}\colon\operatorname{Irr}(\mathrm{GL}_n(E_w))\to\{\text{Weil–Deligne representations}\}\) satisfying the laws of \((\mathrm{LLC}^{-})\) | B1; through L59, L85 | weaker | {{status:paper}} |
| L85 partial local Langlands (repeated) | the same statement as L75 | final implication; through L64, L68 | weaker | {{status:paper}} |

### Differences from the original statements

L74 is stated only for local fields of characteristic zero, so it is a special case. It uses only twists by \(\mathrm{GL}_m=\mathrm{GL}_{n-1}\) and does not assume equal central characters; the usual form of the local converse theorem uses twists by all \(\mathrm{GL}_r\), \(1\le r\le n-1\), and assumes equal central characters. The two are equivalent: for a cuspidal \(\pi\) and \(\tau\) of \(\mathrm{GL}_{n-1}\), \(L(s,\pi\times\tau)=1\), so the \(\varepsilon\)-factors are the \(\gamma\)-factors; \(\gamma\)-factors are multiplicative under parabolic induction, and taking \(\tau=\tau_r\times\chi_1\times\cdots\times\chi_{n-1-r}\) (irreducible for generic \(\chi_i\)) recovers the twists by \(\mathrm{GL}_r\) from those by \(\mathrm{GL}_{n-1}\), while stability under highly ramified twists recovers the central character. Apart from the restriction to characteristic zero, we take the two to agree on this argument, without having found a published statement in exactly this form {{status:classical}}. The \(\varepsilon\)-factors are the code's own definition, not unfolded on this page, so the verdict carries the flag "notions not unfolded".

L75 and L85 are \((\mathrm{LLC}^{-})\): only the laws are required (the rank-one law, the Langlands-classification law, injectivity and compatibility with duals on "good" representations, the type law in depth zero, and so on), with no \(L\)- or \(\varepsilon\)-factors and no bijectivity. The local Langlands correspondence gives a map satisfying the laws, so the statement is weaker; this deduction, that the true correspondence satisfies laws 1–8, is written out in the book as Proposition 2 of [[partial-llc]], so the two rows are marked as text reconstruction rather than classical; conversely, a map satisfying the laws need not be the local Langlands correspondence, and the map constructed in the code's proof of existence is not ([[partial-llc]]). L75 is exactly the second component of the open literature statements \(O\); L85 is obtained from L75 by a lemma with twelve hypotheses that returns the first ([[trivial-literature-slots]]) {{status:code-review}}.

## Example

For \(n=1\) the rank-one law of \((\mathrm{LLC}^{-})\) says \(\mathrm{rc}(\chi)=\chi\circ a\), with \(a\) the local Artin map: this is local class field theory, and all maps satisfying the laws agree on characters. For \(n=2\) and \(\pi=\mathrm{St}\otimes\chi\), the Langlands-classification law gives \(\mathrm{rc}(\pi)=(\chi\circ a)\otimes\mathrm{Sp}(2)\), the two-dimensional Weil–Deligne representation with non-zero monodromy operator \(N\), in agreement with the true correspondence. On the cuspidal representations that are not good (for \(F\not\cong\mathbb Q_p\) all cuspidal representations of \(\mathrm{GL}_2(F)\), for \(F\cong\mathbb Q_p\) those that are not twists of depth-zero representations), the laws only require the image to be two-dimensional and irreducible, compatible with twists by real powers of \(\nu\), and with \(|\det\mathrm{rc}(x)(w)|=|\omega_x(a(w))|\); different maps may give different values there, and the code's construction puts placeholder values there ([[partial-llc]]).

L74 for \(m=1\) says: two cuspidal representations of \(\mathrm{GL}_2\) with the same \(\varepsilon(s,\pi_i\times\chi,\psi)\) for every character \(\chi\) are isomorphic. This is the local form of the classical converse theorem for \(\mathrm{GL}_2\).

## Role in this problem

\((\mathrm{LLC}^{-})\) is one of the two deep statements of the route and, with (LG), makes up the open literature statements \(O\) ([[open-literature-statements]]). L75 is a field of the local representation theory bundle B1, and L85 is the sixth argument of the final implication; on the final route both are filled by the proof outright of \((\mathrm{LLC}^{-})\). L74 is a field of B1 and is also used for L59 ([[lit-galois-reps-polarised-pairs]]). L74 is proved outright in the code; L75 and L85 are the component of \(O\) ([[literature-module]]) {{status:code-review}}.

## Sources

- Henniart 1993 (the local converse theorem); Chen 2006, Jacquet–Liu 2018 (converse theorems with fewer twists); Jacquet–Piatetski-Shapiro–Shalika 1983 (\(L\)- and \(\varepsilon\)-factors of pairs); Harris–Taylor 2001, Henniart 2000 (the local Langlands correspondence).
- alpoge-lean-archive, the literature module (`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`):
  - L74 `local_converse_gl_of_literature`, proof `DiscreteGroups.sglob.LConv.localConverseGL`; `GlobalTheory.Published.LocalConverseGL` (`src/Development/AbelianVarietyTheory/PublishedTheorems/GaloisCohomology₂/LocalConverseGL.lean`).
  - L75 `local_langlands_recT_exists_of_literature`, which is `O.localLanglandsExists`; L85 `local_langlands_gl_recT_exists_of_literature`, which is `UpperTheory.One.M.New.llOf_alt` applied to L75 and eleven literature theorems; the statement `UpperTheory.Zero.LLC.RecTExists` with `IsRecT` (`src/Development/AutomorphicArithmetic/Foundations/LocalLanglands/IsRecTOfIsRec.lean`).
- paper-jaswal-zenodo §5.3, §6, Table 2 (local Langlands: Weak; the constructed map is not the local Langlands correspondence).
