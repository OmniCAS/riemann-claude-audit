The proofs of all five final statements pass through one statement: every Dirichlet L-function is non-zero on \(\operatorname{Re}s>\tfrac12\). This chapter starts from that statement and follows the chain of dependencies downwards, to the single inequality to which the analytic frame reduces it: a one-sided upper bound on windows for the weighted smoothed Chebyshev function of a cyclotomic level. The analysis of the three preceding chapters comes together here; everything the later parts do serves this inequality.

## The statement

The deep statement (ZF*) is: for every \(N\ge1\), every Dirichlet character \(\chi\) modulo \(N\) and every complex \(s\) with \(\operatorname{Re}s>\tfrac12\), provided \(\chi\) is not principal or \(s\neq1\),
\[
L(s,\chi)\neq0 .
\]
Here \(L(s,\chi)\) is the L-function as defined in Mathlib, which is also defined for imprimitive characters and takes a conventional value at \(s=1\) for principal characters ([[mathlib-junk-values]]). (ZF*) is literally the proposition of the third final statement (S2) {{status:code-review}}; in the formalization it appears under three names, all the same proposition. By the extra Euler factors of imprimitive characters, (ZF*) is equivalent to its case (ZF) for primitive characters ([[zf-statement]]); by the functional equations, (ZF) implies the Riemann Hypothesis and the other final statements ([the endgame](#/endgame)).

## The top of the dependency chain

Going down from the final statements, each step is an implication whose left side follows from its right side.

1. (S1)–(S4) \(\Leftarrow\) (ZF*): functional equations, non-vanishing \(\Gamma\)-factors and \(\zeta(0)=-\tfrac12\); see [[endgame-reduction]]. The Lean version of this step is certified by comparator {{status:certified}}.
2. (ZF*) \(\Leftarrow\) (ZF): the L-function of an imprimitive character is that of a primitive character times finitely many Euler factors that do not vanish on \(\operatorname{Re}s>0\).
3. (ZF) \(\Leftarrow\) every cyclotomic level is zero-free: a primitive character \(\psi\) belongs to its own cyclotomic level \(\operatorname{cyc}\psi\) ([[level]]).
4. Cyclotomic levels are zero-free \(\Leftarrow\) a one-sided upper bound on windows: this is [[main-theorem-analytic]], made of [[windowed-landau-criterion|the windowed Landau criterion]] and the choice of \(\varepsilon\). It asks that for every small \(\varepsilon\), \(G_{\operatorname{cyc}\psi}(x)\le x^{1/2+9\varepsilon}\) on a sequence of windows of exponent \(\tfrac32\), which is [[window-inequality|the window inequality]].
5. The window inequality \(\Leftarrow\) (I) accounting and character averaging: on data families that satisfy the host conditions and are tied along their windows, divisibility is at most size, and averaging gives the bound; (II) supply: for every small \(\varepsilon\) such a family exists, and its window set has windows of exponent \(\tfrac32\).
6. (I) and (II) \(\Leftarrow\) the three inputs below, together with the formalized literature ([the formalized literature](#/book/part-literature)) and the construction of the data families ([the accounting of the chain](#/book/part-chain), [host fields and auxiliary primes](#/book/part-host), [the assembly](#/book/part-assembly)).

Steps 1–4 are classical-style analysis with complete written proofs. Steps 5 and 6 are the substance of the route and the content of the later parts.

## Its three inputs

The final assembly starts from three statements, all discussed in [Galois cohomology and p-adic Hodge theory](#/book/part-galois).

The weak local–global statement (LG): for regular algebraic polarised cuspidal automorphic representations over CM fields there are attached Galois representations, but compatibility with the local correspondence is required only in two restricted cases ([[weak-local-global-lg]]). The assembly uses it twice ([[weak-local-global-lg]]).

The partial local Langlands statement \((\mathrm{LLC}^{-})\): a map of local parameters obeying certain rules. A map obeying these rules need not be the local Langlands correspondence, so it must not be read as the classical theorem ([[partial-llc]]).

The \(\text{Ш}\) window bound (V): a uniform bound on windows for the Tate–Shafarevich groups of Tate twists. The exponent \(\tfrac32\) of the window inequality comes from here ([[sha-window-bound-v]]).

Besides these, the accounting and the construction of hosts contain four load-bearing points: the square-root bounds for the auxiliary primes and twisted characters, the divisibility and loss bounds along the chain, the identification between lattice data and the sum over primes, and the plus part of the \(\text{Ш}\) window bound ([[load-bearing-a-twisted-bounds]], [[load-bearing-b-divisibility]], [[load-bearing-c-identification]], [[load-bearing-d-sha-plus]]).

## Status

In the upper half of the chain only the endgame is certified, by comparator; the analytic frame (smoothed Chebyshev functions, the windowed Landau criterion, the reduction to cyclotomic levels) has complete written proofs in its chapters, not yet independently reviewed {{status:paper}}. The lower half is the substance of the whole argument. The window inequality and the three inputs hold in the sense of the Lean kernel, on the strength of third-party checks of the whole archive, which have not been reproduced here {{status:third-party}}. The mathematics behind them has no complete proof reviewed by people yet: of the four load-bearing points only the first has a written proof, the other three only reconstructions from the Lean text, and seven internal packages have not been read through {{status:unverified}}. So the route claims that (ZF*) holds, and the whole weight of this claim rests on the window inequality.

## Files the final assembly loads in addition

Besides the modules the proof needs, the final assembly also loads a part on small class numbers; the final proofs do not use it: the bound on small class numbers occurs only in this unused branch. The build therefore compiles slightly more than the proof needs, which does not affect the logic {{status:code-review}}. The community version loads only the parts the proof needs and drops these files ([the original code and the community version](#/community-version)).

## Sources

- The archive (alpoge-lean-archive): `src/Main.lean`; `Development/AutomorphicArithmetic/CharacterBoxes/EveryCharacter.lean` (`UpperTheory.EveryCharacter`, `UpperTheory.Top.plugWin`, `UpperTheory.Top.plugAll`, \(\lambda=3/2\)); `CharacterBoxes/ZeroFreeAllOfTopG.lean` (`UpperTheory.Top.zeroFreeAll_of_topG`); `Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/TopWin.lean` (`zeroFreeOn_of_tiedWin_cyc`); `Formalism.VW.rh_of_every`, `Formalism.VW.critLine`; `MainTheoremsAll`, loaded by the final assembly, and `MainTheorems` in the community version. The top of the dependency chain is read off the source.
- paper-adriazola-route §1 (Results 1–5 and the current status), §6 (the interface statements R1–R6), §7.4 (the assembly), §9 (the existence statement R5 and its inputs).
- paper-jaswal-zenodo §3.9 and Theorem 3.5 (the assembly); a map of local parameters need not be the local Langlands correspondence (`RecTExists`, `IsRecT`).
- The bound on small class numbers only in the unused branch: zulip-main, the message of 2026-11-21 19:51 UTC.
- The community repository (repo-community): the imports of `Main.lean`.
