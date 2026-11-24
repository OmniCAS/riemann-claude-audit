## Statement

Notation as on [[plus-part-to-characters]], with \(\Psi=\eta\chi_{\mathrm{cyc}}^i\).

### Host frames and (RT3)

Let \(K=\mathbb Q(\sqrt{-1})\), \(S\) the set of places dividing \(\ell N\) (with the infinite place), and \(\Gamma_S\) the quotient of \(G_{\mathbb Q}\) unramified outside \(S\). Consider representations with values in \(\mathrm{GL}_3\rtimes\{\pm1\}\): the group used to extend conjugate self-dual three-dimensional representations of \(G_K\) to \(G_{\mathbb Q}\), the sign part being given by the quadratic character \(\chi_4\) of \(K\). A **host frame** is a deformation problem of this kind whose residual object is the Eisenstein-type \(1\oplus\bar\Psi\oplus\bar\Psi^{-1}\), with chosen decomposition groups and local conditions at the places of \(S\) and a complex conjugation ([[l-adic-galois-representations]]). Points are sorted into types by their residual structure; points of type I are those whose residual structure is the one obtained from a Selmer class in Case I.

(RT3): for an odd prime \(\ell\), \(\iota\colon\bar{\mathbb Q}_\ell\cong\mathbb C\), a coefficient ring \(\mathcal O\), \(N\), \(i\), \(\eta\) and data satisfying the host conditions, and for every host frame, there is a **marked element** \(g_1\in\Gamma_S\) such that for every universal deformation \((R,u)\):

1. the weight-zero part of \(R\) is finite over \(\mathcal O\);
2. every \(\bar{\mathbb Q}_\ell\)-point \(r\) of type I is automorphic: \(r|_{G_K}\), twisted by \(\chi_{\mathrm{cyc}}^{-1}\), is attached to a regular algebraic conjugate self-dual cuspidal representation of \(\mathrm{GL}_3(\mathbb A_K)\).

This is a conclusion of \(R=\mathbb T\) type: the deformation ring is finite and its points of type I come from automorphic representations ([[r-equals-t]]). The same theorem of the code also gives a companion statement: for the deformation data of Case I there is a marked element for which the “ends” are finite and automorphic in ranks three and two; it enters (OC) as “automorphy with unramified coefficients” ([[one-character-congruence-oc]]).

### Deriving (CV)

Proposition. The extended hypothesis list \(H'\) ([[lg-to-counting-chain]]), effective finiteness (K) ([[effective-finiteness-k]]) and (RT3) imply the count (CV): there is \(C\) such that for \(t\)-large host data, \(\ell\in B_\psi\), \(i=1\) and \(\eta\in X_1\) with \(R_1(\ell,\eta)\le2^{c_2(\eta)}\), \(\log\ell\cdot V(1,\eta)\le(\ell N_h)^C\).

The other branch, \(2^{c_2(\eta)}<R_1(\ell,\eta)\), is \((\mathrm C'\mathrm V)\); it uses only (K) and Poitou–Tate duality and is proved as Proposition 2 of [[pointwise-plus-bound]]. (RT3) and this proposition are theorems in the code {{status:code-review}}.

## Proof

There is no readable written proof. In the code the derivation of (CV) uses: a statement on lifts to a unitary group obtained from (RT3); local finiteness, local Tate duality, the local and global Euler characteristics, global finiteness and Poitou–Tate duality ([[poitou-tate-duality]]); a vanishing statement over the host fields obtained from (K); a statement that certain Bernoulli numbers are residually non-zero; and the rigidity and counting statements for hosts obtained from \(H'\). None of these proofs has been read.

Judging from the statements of the lemmas in the code, the proof of (RT3) is organised as follows: first-order deformations are bounded by the Greenberg–Wiles formula with explicit local conditions ([[selmer-groups]]), with a passage to the limit by counting and the Artin–Rees lemma; the residually reducible case uses generalised matrix algebras in the sense of Bellaïche–Chenevier; the first-order bound comes from Mazur's presentation of the deformation ring by an obstruction theory and the Euler characteristic inequality \(h^2+h^0+2d\le h^1\), which gives \(b+2+2d\le a+2g\); the auxiliary place needed for the frame condition comes from the Chebotarev density theorem. These are the hypotheses of the rank-three statement. The small leaves of the patching lemmas have not been read.

## Examples

Where the two branches of Case V divide. Take \(\psi=1\), so \(B_\psi=\{3,7\}\). For \(\ell=3\): \(\theta'\) has order at most \(2\), \(f\) is the order \(2\) of \(3\) modulo \(4\), \(n_0=v_2(3^2-1)=3\), and \(R_1=16\cdot3^2\cdot4^3=9216\); so (CV) treats the characters whose \(2\)-component has conductor at least \(2^{14}\). For \(\ell=7\): \(n_0=v_2(7^2-1)=4\), \(R_1=16\cdot7^2\cdot4^4=200704\), and the threshold is \(2^{18}\). The \(2\)-part of the conductor of a \(\chi\)-field goes up to \(2^{e+2}\), and on the windows \(2^e\approx x^{2+8\varepsilon}\); so most characters fall into the branch (CV), and \((\mathrm C'\mathrm V)\) only treats the finitely many characters with bounded \(2\)-conductor.

## Role in this problem

(CV) enters the inner sum (Proposition 4 of [[pointwise-plus-bound]]) and through it the plus-part bound (P) ([[plus-part-bound-p]]). (RT3) and its companion are the rank-three part of “residually reducible automorphy lifting” in the load-bearing point (D) ([[load-bearing-d-sha-plus]]).

Comparison with the literature. Residually reducible automorphy lifting is known for \(\mathrm{GL}_2\) by Skinner–Wiles, and for \(\mathrm{GL}_n\) over CM fields by a theorem of Thorne, which treats residual representations whose semisimplification is a sum of two absolutely irreducible conjugate self-dual constituents, ordinary at \(\ell\) and subject to conditions on certain Selmer groups ([[residually-reducible-automorphy]]). The residual representation of (RT3) has three one-dimensional constituents \(1,\bar\Psi,\bar\Psi^{-1}\); Bellaïche and Chenevier studied exactly this residual structure on \(\mathrm U(3)\), but to construct Selmer classes. Whether a published theorem covers the case that (RT3) needs has not been determined.

## Sources

- paper-adriazola-route §4.6 (first-order deformations bounded by Greenberg–Wiles, Mazur's presentation, generalised matrix algebras, Chebotarev; the hypotheses of the rank-three statement; \(b+2+2d\le a+2g\)), §1.3 (the small leaves of the patching lemmas in internal package PC-7).
- paper-jaswal-zenodo §5.2 (the two branches of Case V: a unitary lift and Lemma K).
- paper-rubinstein-zeta §III.9.4 (CountV has the shape of CountII, with a further condition not transcribed; Case I needs a comparison of a deformation ring with a Hecke algebra).
- Skinner–Wiles 1999; Thorne 2015 (J. Amer. Math. Soc.); Bellaïche–Chenevier 2009 (Astérisque 324).
- alpoge-lean-archive, all under `src/Development/AutomorphicArithmetic/AutomorphicVarieties/`: `ModularityArgument/ThresholdArguments/DenseThresholdCases/ThmS6CoreS.lean` (`ThmS6Core_s`, `ThmS6_s`, `BPrime_s`); `ModularityArgument/ThresholdArguments/DenseThresholdCases/AutEnd3AltAlt.lean` (`GdEndAlt`); `ModularityArgument/ThresholdArguments/DenseThresholdCases/DnEndsTop.lean` (`ends0_alt`); `ModularityArgument/ThresholdArguments/DenseThresholdCases/CohInp.lean` (`automorphyUnramified_of_litN_of_gdEnd`); `ModularityArgument/ThresholdArguments/DenseThresholdCases/LinkedUnlE.lean` (`count_v_of_printed_bound_k_reduced_unitary_lift`); `ModularityArgument/ThresholdArguments/DenseThresholdCases/AfBridge.lean` (`AutOnAlt`); `UnitaryThreeDeformations/IsHostFrame.lean` (`IsHostFrame`, `eta4`); `AutomorphicCases/AutomorphyClauseStatement.lean` (`IsQi`); `UnitaryThreeGroups/UnitaryThreeReflectionRight.lean` (`GG`: \(\mathrm{GL}_m\rtimes\{\pm1\}\)); `WeilGroupCharacters/UniversalOrdinaryDeterminantRing.lean` (`P3core`); `HeightAndVanishing/Counts.lean` (`CountV`, `CountVs`); `HeightAndVanishing/DirichletPrimeToLPartMulLPowerPart.lean` (`Host.R1`, `c2`, `n0`).
