## Statement

This page puts the results of the chapter together into one statement: at a scale \(x\), if the host satisfies the host conditions and a slope record satisfies the core hypotheses, then \(G_{\operatorname{cyc}\psi}(x)\le x^{1/2+(e_D+e_L+7)\varepsilon}\), with a threshold for "\(x\) large enough" that does not depend on the host. It is the content at a single point of the conditional form (I) of [[window-inequality|the window inequality]].

Definition 1 (the core hypotheses (K1)–(K8)). Let the host ([[host-field-existence]]) have Galois group \(\mathcal G=(\mathbb Z/2)^2\times H\), let \(A_0\le H\), let \(T\subseteq H\) be the set of tops, and let \(e_D,e_L,K_{\mathrm{err}},c_F,e_K\) and \(\varepsilon>0\) be constants (\(K_{\mathrm{err}}\), \(c_F\) and \(e_K\) are the \(K\), \(c_F\) and \(e_K\) of Proposition 1 of [[three-error-shapes]]). (K1)–(K8) hold at \(x\) if there are a set \(U\) of base indices with a translate map \(\operatorname{tr}\colon U\to H\), a number \(m\) of lifts, a slope record with its system of constants, a family of constants \(\ell\), a thick set \(T_2\), weights \(a_\tau\) of the tops, nodes \(w(u_0,j,\rho)\) and parameters \(\eta',X',\theta\) such that:

(K1) \(\ell\) is compatible with the host ([[fourier-dictionary]]);

(K2) the scale of the record is \((x,\varepsilon)\), and its constants satisfy \(e_{\mathrm{Div}}\le e_D\), \(e_{\mathrm{Loss}}\le e_L\), and the frame constant of the record is at most \(c_F\);

(K3) the translates cover \(A_0\): every \(s\in A_0\) is some \(\operatorname{tr}(u)\);

(K4) the identification hypothesis (Id) ([[gap-bound-top-inequality]]);

(K5) the record satisfies the eleven hypotheses (H1)–(H11) of the bookkeeping lemma ([[bookkeeping-lemma]]) and the error windows (Proposition 1 of [[three-error-shapes]]);

(K6) \(B_0\le2nmb\,x^\varepsilon\) and \(N_c\le|T_2|\,kb\,x^{2\varepsilon}/n^2\);

(K7) the nodes and parameters satisfy (N1)–(N3), the thin-scale condition (TS) and the cost windows (CW) ([[weight-cost-conditions]]);

(K8) the size of the rest (RS) holds, and \(T_2\subseteq A_0\).

Theorem (the window inequality at a point). Let \(\psi_0\) be a primitive character, \(\Lambda=\operatorname{cyc}\psi_0\), let \(e_D,e_L,K_{\mathrm{err}},c_F,e_K,C\) be constants and \(\varepsilon>0\). There is \(x_1\) such that for every \(x\ge x_1\), every frame, every host and every set of tops \(T\): if the host conditions (E1)–(E6) hold with constant \(C\) ([[host-conditions]]) and (K1)–(K8) hold at \(x\), then
\[
G_{\operatorname{cyc}\psi_0}(x)\le x^{1/2+(e_D+e_L+7)\varepsilon}.
\]
\(x_1\) depends only on \(\Lambda\) and these constants, not on the frame, the host or \(T\).

Lemma (size windows). (RS), the conditions \(m\le x^{1/2+\varepsilon/2}\) and \(xm\le k\) of the error windows, \(T_2\subseteq H\), and \(x^{3\varepsilon/8}\ge26\) together give the size windows (SW) ([[weight-cost-conditions]]), that is, all the hypotheses of Proposition 2 of [[three-error-shapes]] (with \(N_T=|T|\) and \(N_2=|T_2|\)).

## Proof

Lemma. (RS) gives \(a\le2xb\), \(N_T\ge\tfrac12x^{-\varepsilon/8}n\), \(N_2\ge x^{-\varepsilon}n\), \(m\ge x^{1/2-\varepsilon}\) and \(k\le n^2x^{1/2-\varepsilon}\); \(N_2\le n\) because \(T_2\subseteq H\); the remaining two conditions come from the error windows.

Theorem. Four steps; every threshold depends only on the constants.

Step 1, the gap at every translate. By (K4)–(K6) and the gap bound ([[gap-bound-top-inequality]]), when \(x\) is "large enough" in the sense of Proposition 1 of [[three-error-shapes]] (\(\log x\le x^\varepsilon\) and \(200(1+K_{\mathrm{err}})^2(1+c_F)(1+e_K)\le x^\varepsilon\)), \(\operatorname{gap}(\operatorname{tr}u)\le x^{(e_D+e_L+3)\varepsilon}\mathcal B\) for every \(u\). By (K3) this holds for every \(u_0\in A_0\), so the average over \(A_0\) is also at most \(\mathrm{Err}=x^{C'\varepsilon}\mathcal B\) with \(C'=e_D+e_L+3\).

Step 2, the character hypotheses. The host satisfies the host facts (Proposition 2 of [[host]]), so the balance identity applies and the gap is the sum of \(\operatorname{Re}\mathrm{De}\). By (K1) and the host conditions, the character hypotheses (KB) hold with \(c=\tfrac1{3o+1}\) and \(M_\Psi=4o\) (Proposition 3 of [[kept-and-bounded-characters]]).

Step 3, the core inequality. By (K7), (K8) and the lemma, Corollary 2 of [[core-inequality]] applies and gives \(G_{\operatorname{cyc}\psi_0}(x)\le x^{1/2+(C'+4)\varepsilon}=x^{1/2+(e_D+e_L+7)\varepsilon}\), provided \(x\) exceeds the threshold of Corollary 2, which depends only on \(\varepsilon,C',o\) and the constants of (KB).

Step 4, uniformity. The thresholds used are: the two of Proposition 1, \(x^{3\varepsilon/8}\ge26\), the threshold for (R) in Corollary 2, and \(x^\varepsilon\ge1+4o\). They involve only \(\varepsilon\), \(e_D,e_L,K_{\mathrm{err}},c_F,e_K,C\), \(o\) and \(K_o=\sum_{\xi\in K_\psi,\xi\ne1}|\frac{L'}L(1,\xi)|\), the last two being determined by the level. Take \(x_1\) to be their maximum.

### The exponent ledger

| step | exponent | source |
|---|---|---|
| the gap at every translate | \((e_D+e_L+3)\varepsilon\) | bookkeeping lemma and absorption of the errors |
| division by the weight of the thick samples, \(\tfrac{10}{13}+\tfrac3{13}\) | \(+3\varepsilon\) | arithmetic of the sizes; thin nodes, thick nodes, values near \(x\), deviation of the shares |
| bounded characters \(4o\,x^{1/2+\varepsilon}\) | \(+\varepsilon\) | host condition (E5), \(x^\varepsilon\ge1+4o\) |
| total | \(\tfrac12+(e_D+e_L+7)\varepsilon\) | on the route \(e_D=2\), \(e_L=0\): \(\tfrac12+9\varepsilon\) |

## Examples

Take \(\varepsilon=\tfrac1{100}\), \(e_D=2\), \(e_L=0\); the exponent is \(0.59\). The sizes of the thresholds: \(x^{3\varepsilon/8}\ge26\) asks for \(x\ge26^{800/3}\approx10^{377.3}\); for the character of order three modulo \(7\) (\(o=3\)), \(x^\varepsilon\ge13\) asks for \(x\ge13^{100}\approx10^{111.4}\); with \(K_{\mathrm{err}}=1\) and \(c_F=e_K=0\), \(200\cdot4\le x^\varepsilon\) asks for \(x\ge800^{100}\approx10^{290.3}\). So the window inequality at a point is a statement about enormous \(x\); the windowed criterion only needs windows arbitrarily far out, and that is enough ([[main-theorem-analytic]]).

Numerically, in the examples of [[level]], \(G_{\operatorname{cyc}\psi}(x)\) is far below \(\sqrt x\) for \(x\le2\cdot10^6\); this has nothing to do with the theorem, which is not a numerical estimate and whose content lies in the hypothesis (K5).

## Role in this problem

This is the form at one scale of the interface statement R6. Applied at every scale of the set of windows of a family of data, it gives the conditional form (I) of the window inequality ([[window-inequality-on-families]], [[window-inequality]]); the core hypotheses are obtained from the tied-chain condition by forgetting the ties ([[window-inequality-on-families]], [[tied-chain-condition]]), and the host conditions are given by the supply of hosts ([[supply-theorem]]).

The proof of the theorem stays entirely within finite groups, real numbers and elementary analytic number theory, and is given in full in this chapter. Its mathematical content lies entirely in the hypotheses: the eleven inequalities of (K5) must hold for the lattices of a genuine chain of theta lifts, and (K4) must identify the numbers of these lattices with the primes. The route claims to prove them for the actual lattices in the later parts ([[seven-inequalities]]) and to construct families of tied data under (V) ([the interface statements and the existence of tied data](#/book/x-interface), [[assembly-theorem]]); these claims are the content of the geometric core, not of this page.

## Sources

- paper-adriazola-route §7.4 (the three statements `ch_top`, `ch_core`, `sigA_le` and their combination, \(x^\varepsilon\ge1+4o\)), §6 (R6).
- paper-jaswal-zenodo §3.7 Proposition 3.4 (the window inequality on families for every primitive \(\psi\) and all \(e_D,e_L,C\); the constants only move \(x_1\)), §3.9.
- paper-kramer-unpacking Part IV.
- alpoge-lean-archive: `Development/AutomorphicArithmetic/PrimitiveCosets/CoreGm.lean` (`UpperTheory.Comparison₂.core_gm`, the theorem); `Development/AutomorphicArithmetic/PrimitiveCosets/CoreAtH.lean` (`CoreAtH`, that is (K1)–(K8); `HostAddCharCompatible`); `Development/AutomorphicArithmetic/DedekindLFunctions/SplitInertia.lean` (`ChainCoreH`); `Formalism/SizeWindowBrackets/GrowthBoundGivesRiemannHypothesis.lean` (`SizeWindows`, the conditions of the lemma); `Formalism/SizeWindowBrackets/ErrorFormsWeakWindowsFalse.lean` (`SizeWindowsOfBracket`); `Formalism/SizeWindowBrackets/SChain.lean` (`RestSize`, `CostWindows`); `Development/AutomorphicArithmetic/PrimitiveCosets/LevelGmLeOnFamilyScales.lean` (the application on the scales of a family).
