## Statement

For a primitive character \(\psi\) and a real number \(\theta\), \(\psi\) is zero-free above \(\theta\) if \(L(s,\psi)\neq0\) for all \(\operatorname{Re}s>\theta\) (with \(s\neq1\) when \(\psi=1\)). For a property \(Q\) of primitive characters write
\[
(\mathrm{ZF})_Q:\quad\text{every primitive character with property }Q\text{ is zero-free above }\tfrac12 .
\]
When \(Q\) always holds this is (ZF) of [[zf-statement]]. Levels and the cyclotomic level \(\operatorname{cyc}\psi\) are defined in [[level]].

Theorem (the main theorem of the analytic frame). Suppose that for every primitive character \(\psi\) with property \(Q\) there are \(\lambda>1\), real numbers \(e_D,e_L\) and \(\varepsilon_1>0\) such that for every \(0<\varepsilon<\varepsilon_1\) there are a set \(W_\varepsilon\) with [[windows-of-exponent|windows]] of exponent \(\lambda\) and an \(x_1(\varepsilon)\) with
\[
G_{\operatorname{cyc}\psi}(x)\le x^{1/2+(e_D+e_L+7)\varepsilon}\qquad(x\in W_\varepsilon,\ x\ge x_1(\varepsilon)).
\]
Then \((\mathrm{ZF})_Q\) holds. In particular, if this holds for every primitive character, then (ZF) holds, hence (ZF*) by [[zf-statement]], and then the five final statements by the endgame ([[endgame-reduction]]).

The proof route supplies the hypothesis in two parts: (I) the window inequality: for every data family that satisfies the host conditions and the tied-chain condition on its own window set, the bound above holds at the large \(x\) of its window set; (II) for every small \(\varepsilon\) such a data family exists, and its window set has windows of exponent \(\lambda\). Together, with \(W_\varepsilon\) the window set of this family, they give the hypothesis of the theorem ([[window-inequality]]). In the final assembly \(\lambda=\tfrac32\), \(e_D=2\), \(e_L=0\), and the exponent is \(\tfrac12+9\varepsilon\).

## Proof

Step 1, reduction to levels. If every \(\psi\) with property \(Q\) belongs to some zero-free level, then \((\mathrm{ZF})_Q\) holds: a level is zero-free when each of its characters is zero-free above \(\tfrac12\). Since \(\psi\in K_\psi\), it suffices to show that every \(\operatorname{cyc}\psi\) is zero-free.

Step 2, choosing \(\theta\) and \(\varepsilon\). Fix \(\psi\) and \(\operatorname{Re}s>\tfrac12\). Put
\[
m=\min\bigl(\operatorname{Re}s-\tfrac12,\ \tfrac12\bigr)>0,\qquad\theta=\tfrac12+\tfrac m2 .
\]
Then \(\tfrac12<\theta\le\tfrac34<1\) and \(\theta<\operatorname{Re}s\). Choose \(\varepsilon\in(0,\varepsilon_1)\) with \((e_D+e_L+7)\varepsilon\le\tfrac m2\), for instance \(\varepsilon=\min\bigl(\tfrac{\varepsilon_1}2,\ \tfrac m{2(|e_D+e_L+7|+1)}\bigr)\). For \(x\in W_\varepsilon\) with \(x\ge\max(x_1(\varepsilon),1)\),
\[
G_{\operatorname{cyc}\psi}(x)\le x^{1/2+(e_D+e_L+7)\varepsilon}\le x^\theta .
\]
So the set \(\{x:G_{\operatorname{cyc}\psi}(x)\le x^\theta\}\) contains \(W_\varepsilon\cap[\max(x_1,1),\infty)\) and, by property (i) of windows, has windows of exponent \(\lambda\).

Step 3, the criterion. By Proposition 1 of [[level]], that is, [[windowed-landau-criterion|the windowed Landau criterion]] applied to the cyclotomic level, \(\operatorname{cyc}\psi\) is zero-free above \(\theta\). In particular every \(\xi\in K_\psi\) is non-zero at \(s\). Since \(s\) was an arbitrary point of \(\operatorname{Re}s>\tfrac12\), \(\operatorname{cyc}\psi\) is zero-free, and by Step 1 \((\mathrm{ZF})_Q\) holds.

The order of the choices matters: first \(\theta\) is fixed by \(s\), then \(\varepsilon\) by \(\theta\). For a fixed \(\varepsilon\) the hypothesis gives only an exponent \(\tfrac12+O(\varepsilon)\), while the criterion needs a fixed \(\theta<1\); letting \(\varepsilon\) shrink with \(s\) turns "the exponent is \(\tfrac12+O(\varepsilon)\) for every \(\varepsilon\)" into "zero-free above every \(\theta>\tfrac12\)".

## Examples

Take \(s=0.6+10i\). Then \(m=0.1\) and \(\theta=0.55\); with the exponent \(\tfrac12+9\varepsilon\) of the final assembly one needs \(9\varepsilon\le0.05\), i.e. \(\varepsilon\le\frac1{180}\). So to exclude a zero at \(s\) it is enough to have \(G_{\operatorname{cyc}\psi}(x)\le x^{0.55}\) on a sequence of windows of exponent \(\tfrac32\). For comparison, for \(\psi=\chi_{-4}\), \(G_{\operatorname{cyc}\chi_{-4}}(10^6)\approx8.35\) while \((10^6)^{0.55}\approx1995\); the numbers are far inside the bound, but the theorem needs a proof for arbitrarily large windows, not finitely many values.

Two of the simplest cases. \(\psi=1\): \(o=1\) and \(G_{\operatorname{cyc}1}=G\); the theorem says that if for every small \(\varepsilon\), \(G(x)\le x^{1/2+9\varepsilon}\) on a sequence of windows, then \(\zeta\) has no zeros on \(\operatorname{Re}s>\tfrac12\) ([[rh-from-right-half-plane]]). \(\psi=\chi_{-4}\): \(o=2\), the combination is \(G+\tfrac17G_{\chi_{-4}}\), and the conclusion gives the half-plane non-vanishing of \(\zeta\) and of \(L(s,\chi_{-4})\) together.

## Role in this problem

This theorem is the interface between the analytic frame of [the proof route](#/book/part-statement) and everything else. Everything to its left ([[smoothed-chebyshev-functions]], [[mellin-transform-chebyshev]], [[windowed-landau-pole-data]], [[windowed-landau-criterion]], [[level]]) is classical-style analysis with complete proofs; to its right only one thing has to be supplied: the one-sided upper bound for the cyclotomic levels on windows of exponent \(\tfrac32\), that is, [[window-inequality|the window inequality]]. The guide [the single deep statement](#/deep-statement) follows this chain of dependencies down from the final statements.

If the data families exist at all large scales, the criterion without windows ([[non-windowed-criterion]]) can be used instead; the route does not take this branch.

## Sources

- paper-adriazola-route §1.1 (Result 1), §6 (the interface statement R6), §7.4 (the assembly).
- paper-jaswal-zenodo §3.9 (the order of choices: first \(\theta=\tfrac12+\tfrac12\min(\operatorname{Re}s-\tfrac12,\tfrac12)\), then \(\varepsilon\)).
- alpoge-lean-archive: `Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/ExplicitFormulaErrorOfHostConditions.lean` (`PChar.ZeroFreeAbove`, `ZeroFreeOn`, `ZeroFreeEven` (\(Q=\) even), `ZeroFreeAll`, `Level.ZeroFreeLevel`, `zeroFreeOn_of_levels`, `zeroFreeOn_of_cyc`); `TopWin.lean` (`exists_small_eps`, `level_of_tiedWin`, `zeroFreeOn_of_tiedWin`, `zeroFreeOn_of_tiedWin_cyc`, `ChebyshevInequalityAtWindowScale`); `TopDefs.lean`; `Development/AutomorphicArithmetic/CharacterBoxes/ZeroFreeAllOfTopG.lean` (`UpperTheory.Top.zeroFreeAll_of_topG`), `EveryCharacter.lean` (`UpperTheory.Top.plugWin`, \(\lambda=3/2\)); `CharacterBoxes/ShapeWin.lean` and `CharacterBoxes/DesWin.lean` (`topDesWin`, called with \(e_D=2\), \(e_L=0\)).
