## Statement

The load-bearing point (D) is the Vandiver-type part of the \(\text{Ш}\) window bound (V): on the windows of (V), the plus parts of \(\text{Ш}^1\) of the Tate twists over the host \(\chi\)-fields satisfy the plus-part bound (P) ([[plus-part-bound-p]])
\[
\sum_{\ell\ \text{odd}}\log\ell\sum_{0<i<t}h^+_\ell(E,i)\le\bigl(\operatorname{cond}(E)\,t\bigr)^C+C\exp\bigl(x^{4\varepsilon/5}\bigr),
\]
with a constant \(C\) independent of the window and of the auxiliary primes \(q,d\). Unfolded into checkable content, (D) asks that the counting statements (CI), (CII), (CIII), (CV) hold, with bounds for each character Selmer length polynomial in \(\ell\), \(i\) and \(N_h\), (CI) being a bound summed over all primes at once ([[pointwise-plus-bound]]); and that the residually reducible automorphy statements they rest on, (OC), (NU), (Sp4) and (RT3), hold ([[one-character-congruence-oc]], [[gsp4-automorphy-sp4]], [[r-equals-t-rt3]]). The windows themselves depend on two further matters listed with it: the formal proof of the Ferrero–Washington theorem ([[ferrero-washington]]), and the uniformity in \((q,d)\) of the number \(R_0\) of centres at \(\ell=2\). The latter is part of the window theorem in the code (\(R_0\) depends only on \(\psi\)), and its proof has not been read ([[window-theorem-w]]); if the uniformity failed, the \(J\) of (V) would depend on \(X\).

The announcement calls the bound new and describes it as a significant weakening of Vandiver's conjecture ([[vandiver-weakening-idea]]).

### What is established

The following deductions have complete readable proofs: the sign split ([[sign-decomposition]]); the reduction of the plus parts to character Selmer lengths over \(\mathbb Q\) for \(\ell\nmid[E:\mathbb Q]\) ([[plus-part-to-characters]]); the case split ([[case-split]]); Case Z, the trivial character ([[case-z-trivial]]); (CIV) from the layer bound and \((\mathrm C'\mathrm V)\) from (K); the outer sum; (P) from (Ppt) on the windows of \((\mathrm{Win})\); (CI) from (OC) and (NU); and (V) from \((\mathrm{Win})\), \((\mathrm M^-)\) and (P) ([[joint-window-statement]]). The deductions of the inner sum and of the pointwise plus-part bound (Ppt) are written out too, but they use the loss estimate at \(\ell\in B_\psi\), which is read only from the code ([[pointwise-plus-bound]]). The definitions of \(\text{Ш}\) and of the \(\chi\)-fields agree with the standard notions, and the statement is not vacuous. In the sense of the Lean kernel the whole dependency closure has been checked by others; in the code (V) is derived from (LG) by a derivation that depends only on the three standard axioms {{status:third-party}}.

### What has not been read

1. The proofs of (OC), (NU) and (Ka): finiteness of the residually reducible deformation rings, rigidity of the reducible points, admissibility of the points of type I, the construction and non-vanishing of the integer \(\mathcal N\), and the count of automorphic forms ([[one-character-congruence-oc]]).
2. The proofs of (Sp4), of (RT3) and of its companion; the small leaves of the rank-four automorphy argument and of the patching lemmas have not been read either ([[gsp4-automorphy-sp4]], [[r-equals-t-rt3]]).
3. The derivation of (CV) (the unitary lift, vanishing and rigidity over the hosts, residual non-vanishing of Bernoulli numbers).
4. Effective finiteness (K) and the Borel-type rank bound (BO) ([[effective-finiteness-k]]); the formal proof of Ferrero–Washington; the uniformity of \(R_0\), a theorem of the code whose proof has not been read ([[window-theorem-w]]).
5. Whether the items of the extended hypothesis list \(H'\) are faithful to the literature ([[lg-to-counting-chain]], [the formalised classical theorems](#/book/part-literature)).
6. The loss estimate at \(\ell\in B_\psi\) in the reduction to characters ([[plus-part-to-characters]]), used by the inner sum and (Ppt).

So the status of (D) is “untraced”: the statement is a theorem in the code, and its deep parts have neither a written proof nor a match with published theorems.

### Residually reducible lifting is the crux

Three observations support this assessment.

First, where the content sits. The other parts of (V) either have classical counterparts (the minus parts correspond to the Bernoulli bound given by the main conjecture, the windows to Iwasawa theory) or are elementary assembly, and the elementary reductions of the plus part are written out, with only the loss estimate used in the inner sum read from the code. All remaining content is in (CI), (CII), (CIII) and (CV), and these all presuppose that every point of a residually reducible deformation ring is automorphic: in rank three with residual representation \(1\oplus\bar\Psi\oplus\bar\Psi^{-1}\), in rank four with a sum of four characters.

Second, the direction. The classical congruence methods (Ribet, Mazur–Wiles, Bellaïche–Chenevier, Skinner–Urban) construct Selmer classes from congruences and give lower bounds. Using congruences for upper bounds needs the deformation ring to equal the Hecke algebra; in the residually reducible case such theorems (Skinner–Wiles, Thorne) impose conditions on the constituents of the residual representation, on ordinarity and on certain Selmer groups ([[residually-reducible-automorphy]]), and they are stated for a single \(\ell\).

Third, uniformity and strength. (CI) must hold for all \(\ell\) at once, with constants polynomial in \(i\) and the level. Specialised to \(\mathbb Q\) it implies that the \(\omega^{-i}\)-component of the class group of \(\mathbb Q(\zeta_\ell)\) vanishes modulo \(\ell\) once \(\log\ell>C(i+1)^A\); the known unconditional result (for odd \(n=i+1\ge5\)) needs \(\log\ell>n^{224n^4}\). Even with \(C\) not explicit, a threshold polynomial in \(i\) is far stronger than what is known; no such published result has been found (the example on [[one-character-congruence-oc]]).

These observations show that “residually reducible lifting is the crux” describes the structure accurately; they show neither that the statements are false nor that they are true.

### The deep inputs against the literature

| Input | Used for | Closest literature | Difference |
|---|---|---|---|
| Poitou–Tate, local duality, Euler characteristics | \((\mathrm{Win})\), (CV), \((\mathrm C'\mathrm V)\) | Tate, Poitou; Neukirch–Schmidt–Wingberg | normalised forms; classical |
| Ferrero–Washington | \((\mathrm{Win})\) | Ferrero–Washington 1979 | bounded-rank form, equivalent to \(\mu=0\) |
| (K), (BO) | \((\mathrm{Win})\), the counts | Soulé; Borel | (K) only concerns \(\ell\le[L:\mathbb Q]+1\), Soulé's bound needs \(\ell\ge[L:\mathbb Q]+2\); no counterpart found |
| \((\Psi)\), the Stickelberger bound | \((\mathrm M^-)\) | Mazur–Wiles; Kolyvagin–Rubin | bounds of the kind the main conjecture gives |
| (Ka) | (OC) | Kato 2004 Thm 14.2(1) | standard strength; stated for vector spaces |
| (OC), (NU), \((\Sigma\mathrm C)\) | (CI) | Ribet, Mazur–Wiles, Bellaïche–Chenevier (lower bounds); Wiles's numerical criterion | upper bound, rank three, uniform in \(\ell,i,N\); not found |
| (Sp4) | (CII), (CIII) | Skinner–Urban; Taylor, Laumon, Weissauer | automorphy lifting with residual sum of four characters; not found |
| (RT3) and companion | (CV), (OC) | Thorne 2015; Skinner–Wiles | three one-dimensional constituents; coverage not determined |
| (LG), (BC) | everything, through \(H'\) | Harris–Taylor, Shin, Chenevier–Harris, Caraiani; Labesse, Mok | both weaker than the literature theorems ([[weak-local-global-lg]], [[isobaric-base-change-bc]]) |

### Questions for a future check

1. Is the proof of (OC) the mechanism “\(R=\mathbb T\) bounds the Selmer group by the congruence module”, and where do the factor \(2\) and the rigidity of the reducible points come from?
2. Which bound for dimensions of cohomology does the count of automorphic forms in (NU) use, and can the constants \(c,A\) be made explicit?
3. The residual representation of (RT3) has three one-dimensional constituents; how does this differ from the hypotheses of Thorne's theorem, and is the difference only technical?
4. Do the “Hida family in characteristic \(\ell\)” and the “propagation of automorphy along irreducible curves” of (Sp4) form a complete argument?
5. The uniformity of \(R_0\) in \((q,d)\): the code proves it as part of the window theorem, with \(R_0\) depending only on \(\psi\); does the argument through two quadratic steps hold?
6. Compare the specialisation of \((\Sigma\mathrm C)\) to \(\mathbb Q\) with known class group data: if values of \(C,A\) can be extracted from the code, the statement can be tested at specific \((\ell,i)\).

## Evidence and scope

The counting mechanism can be computed directly in the classical setting. For level \(1\) and even weight \(12\le k\le60\), \(D_k=\det(1+2^{k-1}-T_2\mid S_k)\) is a non-zero integer with \(\log|D_k|\le\dim S_k\cdot\log(1+2^{k-1}+2^{(k+1)/2})\); all \(51\) primes \(\ell>k+1\) dividing the numerator of \(B_k/k\) divide \(D_k\), and the sum of their \(\log\ell\) is between \(47\%\) and \(92\%\) of \(\log|D_k|\) ([computations](#/computations?at=eisenstein-congruence-count)). These are congruences over \(\mathrm{GL}_2/\mathbb Q\) that produce classes in minus parts; they show the shape “one integer controls the congruences at all \(\ell\)”, test no step of the route, and involve no residually reducible automorphy lifting.

## Role in this problem

(D), together with the square-root bounds for the twisted characters, the divisibility along the chain, the identification of lattice data with sums over primes, and the Galois representations and base change, is one of the load-bearing points of the route ([[load-bearing-a-twisted-bounds]], [[load-bearing-b-divisibility]], [[load-bearing-c-identification]], [[load-bearing-e-galois-bc]]), which meet in [the assembly](#/book/part-assembly) ([[deep-statement-route]]). Through the supply of hosts (V) fixes the windows of the whole argument, and through the loss at the twisted places it enters the divisibility ([[sha-window-bound-v]]); so (D) cannot be bypassed. In the sense of the Lean kernel the whole dependency closure has been checked by others; “untraced” here means that there is no readable complete proof that the residually reducible automorphy statements hold, and no match of them with published theorems.

## Sources

- alpoge-remark, item 17 of the timeline and footnote 6 (the bound is new; a significant weakening of Vandiver's conjecture).
- paper-adriazola-route §4.6 (the mechanism of the generic part: valuations of traces at automorphic points, the height of a non-zero integer, the count of automorphic forms; the inputs in ranks three and four), §1.3 (internal package PC-7).
- paper-jaswal-zenodo §5.2 (the structure and inputs of the plus part; no reference for a polynomial bound; Bellaïche–Chenevier construct Selmer classes from congruences), §5.4 (the specialisation to \(\mathbb Q\); Soulé and Kurihara), Tables 1 and 2.
- paper-rubinstein-zeta §III.9.4 (list (B): published counterparts cover less; list (C): apparently new; “congruences on U(3) in the manner of Ribet” confirmed at the level of statements, an upper bound needs in addition a comparison of a deformation ring with a Hecke algebra), §III.9.6.
- paper-zhang-ihes §5.4 (the plus part uses congruences on U(3) and \(\mathrm{GSp}_4\), automorphy lifting and Kato's theorem; one of the substantial arithmetic steps of the argument).
- paper-naskrecki-guide §6 (the window and \(J=4(2B)^R\): \(J\) depends on the number \(R\) of centres).
- Ribet 1976; Mazur–Wiles 1984; Wiles 1995; Skinner–Wiles 1999; Bellaïche–Chenevier 2004, 2009; Skinner–Urban 2006, 2014; Thorne 2015; Kato 2004; Soulé 1999; Kurihara 1992.
- alpoge-lean-archive: `src/Development/AutomorphicArithmetic/AutomorphicVarieties/HeightAndVanishing/JointWinOfCounts.lean` (`vwin_of_counts`); `src/Development/AutomorphicArithmetic/AutomorphicVarieties/ModularityArgument/ThresholdArguments/DenseThresholdCases/WindowBoundOfLiteratureLevel.lean` (`vwin_of_hypotheses_H_E_alt`); the others on the pages of the individual inputs.
