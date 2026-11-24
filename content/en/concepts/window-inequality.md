## Statement

The **window inequality** is the one statement that the proof route leaves to the parts beyond the analytic frame. Let \(\psi\) be a primitive character and \(G_{\operatorname{cyc}\psi}\) the weighted smoothed Chebyshev function of its cyclotomic level ([[level]]):
\[
G_{\operatorname{cyc}\psi}(x)=G(x)+\frac1{3o+1}\sum_{\xi\in K_\psi,\ \xi\neq1}G_\xi(x),
\]
where \(o\) is the order of \(\psi\) and \(K_\psi\) consists of the primitive characters inducing the powers of \(\psi\).

Statement (the window inequality). For every primitive character \(\psi\) and every sufficiently small \(\varepsilon>0\) there is a set of scales \(W_\varepsilon\) with [[windows-of-exponent|windows]] of exponent \(\tfrac32\) such that
\[
G_{\operatorname{cyc}\psi}(x)\le x^{1/2+9\varepsilon}\qquad\text{for all sufficiently large }x\in W_\varepsilon .
\]

The route proves it in two halves.

(I) The conditional form. Let \(\mathcal D\) be a data family at scale \(\varepsilon\): at every scale \(x\) of its window set \(\operatorname{Win}(\mathcal D)\) there are a host field, a chain of lattices and auxiliary characters. If \(\mathcal D\) satisfies the host conditions for the level \(\operatorname{cyc}\psi\) ([[host-conditions]]) and, at the large scales of \(\operatorname{Win}(\mathcal D)\), the tied-chain condition with parameters \(e_D,e_L\) ([[tied-chain-condition]]), then for all sufficiently large \(x\in\operatorname{Win}(\mathcal D)\)
\[
G_{\operatorname{cyc}\psi}(x)\le x^{1/2+(e_D+e_L+7)\varepsilon}.
\]

(II) The supply. For every sufficiently small \(\varepsilon\) there is a data family \(\mathcal D\) satisfying the hypotheses of (I) whose window set has windows of exponent \(\tfrac32\), with parameters \(e_D=2\), \(e_L=0\).

(I) and (II), with \(W_\varepsilon=\operatorname{Win}(\mathcal D)\), give the statement above with exponent \(\tfrac12+(2+0+7)\varepsilon=\tfrac12+9\varepsilon\). The route claims that (I) and (II) both hold; their Lean proofs in the archive have been checked by others with independent kernels, but there is no complete written proof yet; the label “Not traced” in the header refers to the latter.

## Intuition

The window inequality is as strong as the corresponding generalized Riemann Hypothesis. On the one hand, if every \(L(s,\xi)\) with \(\xi\in K_\psi\) satisfies the generalized Riemann Hypothesis, the smoothed explicit formula gives \(G_{\operatorname{cyc}\psi}(x)=O(\sqrt x+\log x)\) for all \(x\) ([[chebyshev-normalisation-heuristic]]), and the window inequality holds for every \(\varepsilon>0\). On the other hand, by [[main-theorem-analytic]], the window inequality implies that the L-functions of \(K_\psi\) have no zeros on \(\operatorname{Re}s>\tfrac12\). Nor can the exponent \(\tfrac12\) be lowered: \(\zeta\) has zeros on the critical line, so by the contrapositive of the criterion, for \(\theta<\tfrac12\) the bound \(G_{\operatorname{cyc}\psi}(x)\le x^\theta\) fails in every sufficiently distant window. The windowed, one-sided form only adapts the statement to what the route can supply; it does not make the problem easier ([[window-inequality-strength]]).

The exponent \(\tfrac12+(e_D+e_L+7)\varepsilon\) collects the losses of the accounting, each only \(x^{O(\varepsilon)}\): \(e_D\) bounds the exponent of the family's loss on the divisibility side, \(e_L\) the exponent of the other losses ([the accounting of the chain](#/book/part-chain)), and the constant \(7\) does not depend on the family.

## Evidence and scope

Numerically \(G_{\operatorname{cyc}\psi}\) is far inside the bound. For \(\psi=\chi_{-4}\), \(G_{\operatorname{cyc}\chi_{-4}}(x)\) at \(x=10^4,10^5,10^6,2\cdot10^6\) is about \(2.75\), \(6.25\), \(8.35\), \(-4.59\); for the character of order four modulo \(5\) it is about \(3.23\), \(2.82\), \(12.01\), \(-28.31\); at the same points \(\sqrt x\) runs from \(100\) to \(1414\) (the examples in [[level]]). For \(\psi=1\), the normalised quantity \((G(x)-\log2\pi+T(x))/\sqrt x\) (\(T(x)=\sum_{k\ge1}x^{-2k}/(2k(2k+1))\), minus the contribution of the trivial zeros) has absolute value at most \(0.0227\) on \(2\le x\le10^7\) (the [computations](#/computations?at=g-function-bound)). These numbers are compatible with the generalized Riemann Hypothesis, but the window inequality concerns arbitrarily large windows, and finitely many values are no substitute for a proof. Unconditionally, the classical zero-free region ([[zero-free-region-zeta]]) gives only bounds of the type \(G(x)=O(x\,e^{-c\sqrt{\log x}})\), far from \(x^{1/2+\varepsilon}\).

## Role in this problem

All later parts prove this one statement. Its proof has three layers. At each scale \(x\) of a window there are arithmetic data: a host field, a chain of lattices of length about \(\sqrt x\), and a set of auxiliary characters ([the accounting of the chain](#/book/part-chain), [host fields and auxiliary primes](#/book/part-host)). The data satisfy a list of inequalities between slopes, heights and sizes, from which the accounting bounds a sum over inert primes: divisibility is at most size ([[balance-identity]], [[core-inequality]]). Character averaging over the host field turns this sum into \(G_{\operatorname{cyc}\psi}(x)\) plus terms of auxiliary twists, which the host conditions control ([[window-inequality-at-point]], [the assembly](#/book/part-assembly)). The window exponent \(\tfrac32\) comes from the window bound for Tate–Shafarevich groups of Tate twists, which enters through the supply of hosts ([[sha-window-bound-v]], [[window-exponent-three-halves]], [[supply-of-hosts]]). The guide [the single deep statement](#/deep-statement) gives the whole chain of dependencies.

## Common pitfalls

The window inequality is not weaker than the generalized Riemann Hypothesis; see the intuition above. The conditional form (I) by itself establishes nothing: its mathematical weight lies entirely in its hypotheses, namely whether the families actually constructed satisfy the tied-chain condition and the host conditions, and that is the content of (II) and of the later parts. Note also that (I) and (II) must use the same data family: two statements that each hold on windows may have disjoint windows ([[windows-of-exponent]], property (iv)); the route makes the window set part of the data family, and the inequality is stated on the family's own window set.

## Sources

- paper-adriazola-route §1.1 (the window bound (1.1)), §6 (the interface statements R1–R6, of which R6 is the one-sided inequality on windows), §7.4 (the assembly).
- paper-jaswal-zenodo Proposition 3.4 (the window inequality on families), Theorem 3.5 and §3.9 (the assembly; \(e_D=2\), \(e_L=0\), exponent \(\tfrac12+9\varepsilon\)), §3.8 (hosts on windows).
- paper-kramer-unpacking Part III (auxiliary number fields and splitting conditions).
- alpoge-lean-archive: `Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/TopDefs.lean` (`EFamC`), `TopWin.lean` (`ChebyshevInequalityOnWindows`, `ChebyshevInequalityOnFamilyWindows`, `ChebyshevInequalityAtWindowScale`); `Development/AutomorphicArithmetic/PrimitiveCosets/LevelGmLeOnFamilyScales.lean` (`level_gm_le_on_family_scales`, that is (I)); `Development/AutomorphicArithmetic/CharacterBoxes/ZeroFreeAllOfTopG.lean` (`UpperTheory.Top.TopG`), `DivinNOfHypV.lean` (`FamilyClassConnected`, the form of (II)), `DesWin.lean` (`topDesWin`), `ShapeWin.lean` (called with \(e_D=2\), \(e_L=0\)), `EveryCharacter.lean` (\(\lambda=3/2\)). Lemmas of the construction generally require \(\varepsilon<1/52\).
- The MIT verification record (verify-mit-sutherland): kernel replay of all modules.
