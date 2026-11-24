## Statement

Notation as on [[plus-part-to-characters]] and [[case-split]], with \(\Psi=\eta\chi_{\mathrm{cyc}}^i\).

### Deformation data for Cases II and III

In Cases II and III, \((\ell-1)\mid2i\) or \(\ell\in B_\psi\); \(\bar\Psi^2\) may be unramified at \(\ell\), and the three-dimensional \(1\oplus\bar\Psi\oplus\bar\Psi^{-1}\) is no longer in general position ([[case-split]]). The route turns to four-dimensional representations of \(G_{\mathbb Q}\) with values in \(\mathrm{GSp}_4\). A **deformation datum** \(D\) records: the twist \(i\), the character \(\eta\), an auxiliary character \(\xi=\xi_0\xi'\), a set \(S\) of primes where ramification is allowed, and some chosen Galois elements; the residual representation is a sum of four characters built from \(\Psi\) and \(\xi\), and the points of \(D\) are its lifts with values in \(\mathrm{GSp}_4\). In Case II, \(\xi_0=1\), \(\xi'\) is a primitive odd character modulo \(2^{n}\), and \(S\) is the set of prime factors of \(2\ell N_h\); in Case III, \(\xi_0\) is a character modulo \(p_1\) of order \(\operatorname{ord}\eta\) (this is why \(p_1\equiv1\) modulo the odd part of \(o\)), and \(S\) is the set of prime factors of \(2\ell N_hp_1\). The exponent \(n\) is given explicitly in terms of \(\ell\), \(N_h\) and \(\eta\).

### The statement (Sp4)

For \(t\)-large host data, an odd prime \(\ell\), \(0<i<t\), \((\ell,i,\eta)\) in Case II or III, and every “good” deformation datum \(D\) of the corresponding case:

1. the weight-zero part of the deformation ring is finite over \(\mathcal O\);
2. no reducible point with block-diagonal image spans the full matrix algebra of the first block;
3. there is \(\iota\colon\bar{\mathbb Q}_\ell\cong\mathbb C\) such that every irreducible \(\bar{\mathbb Q}_\ell\)-point \(r\) is automorphic: for every imaginary quadratic field \(K\) over which \(r\) stays irreducible, \(r|_{G_K}\) is attached to a regular algebraic cuspidal automorphic representation of \(\mathrm{GL}_4(\mathbb A_K)\).

### Deriving \((\mathrm{CII})\wedge(\mathrm{CIII})\)

Proposition. The extended hypothesis list \(H'\) ([[lg-to-counting-chain]]), effective finiteness (K) ([[effective-finiteness-k]]) and (Sp4) imply the counts (CII) and (CIII): there is \(C\) such that every character in Case II or III has \(\log\ell\cdot V(i,\eta)\le(\ell N_h i)^C\) ([[pointwise-plus-bound]]).

(Sp4) and this proposition are theorems in the code, and (Sp4) is itself derived from \(H'\) {{status:code-review}}.

## Proof

There is no readable written proof. What follows is the mechanism and the state of the trace.

The proposition has the same shape as Case I ([[one-character-congruence-oc]]): a Selmer class gives a non-trivial deformation of a residually reducible representation; if the deformation ring is finite, the reducible points do not absorb these deformations (item 2), and all irreducible points are automorphic (item 3), then the Selmer length is controlled by the valuations of the differences between the traces at automorphic points and the Eisenstein trace, which are bounded through the number of automorphic forms and (K). The auxiliary character \(\xi\) separates residual characters that would otherwise coincide: in Case III, \(\xi_0\) has the same order as \(\eta\) and conductor \(p_1\), prime to all the relevant primes. A bound of the form \((\ell N_h i)^C\) per character suffices: these cases occur only for \((\ell-1)\mid2i\) (so \(\ell\le2i+1\)) or \(\ell\in B_\psi\), at most \(2t+|B_\psi|\) primes for each \(i\le t\), a number polynomial in \(t\) that the outer and inner sums absorb; no bound summed over all \(\ell\) at once, as in Case I, is needed.

Judging from the statements of the lemmas in the code, the proof of (Sp4) is organised as follows: a Hida family in characteristic \(\ell\) has constant pseudo-character; automorphy propagates between the minimal primes of the deformation ring along irreducible curves, by a dimension bound for the reducible loci and by a presentation of the ring whose number of relations is controlled by the global Euler characteristic; the dimension bound comes from a bound for the tangent space, a degeneration to a split point along a cocharacter, and a count of odd roots; the frame condition at an auxiliary place comes from the Chebotarev density theorem. This layer, the small leaves of the rank-four argument and the patching lemmas, has not been read.

## Examples

For \(\psi=1\) Case III is empty (the example on [[case-split]]), and only Case II remains. For the small host of [[pointwise-plus-bound]] (\(N_h=4048\), \(t=4\)), (CII) is used for the \(7\) non-trivial even characters at \((\ell,i)=(5,2)\), and for the non-trivial characters at \(\ell\in\{3,7\}\), \(i=2,3\). Take \((5,2)\): \(\omega^4=1\), so \(\bar\Psi=\bar\eta\omega^2\) and \(\bar\Psi^2=\bar\eta^2\); for \(\eta\) of order \(2\), \(\bar\Psi^2=1\), and in the three-dimensional residual representation \(1\oplus\bar\Psi\oplus\bar\Psi^{-1}\) we have \(\bar\Psi=\bar\Psi^{-1}\). The general position of Case I fails, which is why rank four is needed.

## Role in this problem

\((\mathrm{CII})\wedge(\mathrm{CIII})\) enters the outer sum (the finitely many primes with \((\ell-1)\mid2i\)) and the inner sum (the primes of \(B_\psi\)) ([[pointwise-plus-bound]]), and through them the plus-part bound (P) ([[plus-part-bound-p]]). (Sp4) is part of the load-bearing point (D) ([[load-bearing-d-sha-plus]]).

Comparison with the literature. Galois representations of cuspidal representations of \(\mathrm{GSp}_4\) were constructed by Taylor, Laumon and Weissauer ([[residually-reducible-automorphy]]); Skinner and Urban used Eisenstein congruences on \(\mathrm{GSp}_4\) and \(\mathrm U(2,2)\) to construct Selmer classes, which gives lower bounds. (Sp4) asks for the opposite direction: automorphy lifting for \(\mathrm{GSp}_4\)-valued representations whose residual representation is a sum of four characters, for all irreducible points and over all imaginary quadratic fields where they stay irreducible. No corresponding published theorem has been found, and it appears to be new.

## Sources

- paper-jaswal-zenodo §5.2 (the rank-four input: the deformation problem of \(\mathrm{GSp}_4\)-valued lifts over \(\mathbb Q\) of a residual sum of four characters; finiteness of a coefficient algebra, a proper span for one diagonal block, irreducible points attached, over the imaginary quadratic fields where they stay irreducible, to regular algebraic cuspidal representations of \(\mathrm{GL}_4\); proved from the same bundle of hypotheses as the counts).
- paper-rubinstein-zeta §III.9.4 (the row for Cases II and III in the table: “not identified”; Case III empty for \(\zeta\); the final theorem depends on SymplecticFourImageDense, not on Sp4In), list (C).
- paper-adriazola-route §4.6 (rank four: Hida families in characteristic \(\ell\), propagation of automorphy along irreducible curves, the dimension bound \(\dim\mathrm{Tan}\le d+20C\) for the reducible loci, Chebotarev), §1.3 (internal package PC-7: the small leaves of the rank-four automorphy argument and of the patching lemmas are unread).
- Taylor 1991; Laumon 2005; Weissauer 2005; Skinner–Urban 2006, 2014.
- alpoge-lean-archive, all under `src/Development/AutomorphicArithmetic/AutomorphicVarieties/`: `ModularityArgument/ThresholdArguments/DenseThresholdCases/IsAut4.lean` (`SymplecticFourImageDense`, `IsAut4Alt`); `ModularityArgument/ThresholdArguments/DenseThresholdCases/Sp4In0.lean` (`sp4In0_alt`); `ModularityArgument/ThresholdArguments/DenseThresholdCases/AdjointLiftingOfCohomology.lean` (`countII_and_countIII_of_printsH_of_sp4In`); `AutomorphicCases/SymplecticGSp4.lean` (`OfChar`, `OfCase`, `Sp4In`, the last not on the final route); `SymplecticGSp4/DecompSigmaOrd.lean` (`Raw`, `Raw.Fin0`, `Raw.NoEnd`, `Raw.AllIrr`); `HeightAndVanishing/Counts.lean` (`CountII`, `CountIII`).
