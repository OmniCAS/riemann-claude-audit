## Statement

The top condition, the supply of hosts, the window inequality on families and the windowed Landau criterion together give (ZF). Every step is logic or a choice of \(\varepsilon\), and all of them are written out below.

Theorem (the formal assembly). Let \(\lambda>1\). If the top condition (T) holds ([[top-condition]]) and for every primitive character \(\psi\) the host requirement \(R_\psi\) has a supply of hosts \(\mathrm{Sup}_\lambda(R_\psi)\) of exponent \(\lambda\) ([[supply-theorem]], [[host-conditions]]), then (ZF) holds: \(L(s,\psi)\neq0\) for every primitive character \(\psi\) and every \(\operatorname{Re}s>\tfrac12\) (with \(s\neq1\) when \(\psi\) is trivial).

Each of the three inputs has its source: (T) itself provides the families; the window inequality on families ([[window-inequality-on-families]]) turns the families into an upper bound; the windowed Landau criterion ([[windowed-landau-criterion]], through Proposition 1 of [[level]]) turns the upper bound into the exclusion of zeros.

## Proof

Fix a primitive character \(\psi\) and write \(\Lambda=\operatorname{cyc}\psi\) for its cyclotomic level.

Step 1, families. By Proposition (b) of [[families-of-lattice-data]], every family in \(C_{R_\psi}(\lambda)\) satisfies (HV). By hypothesis, \(\mathrm{Sup}_\lambda(R_\psi)\) holds. Applying (T) with \(\lambda\) and \(G=R_\psi\) gives \(e_D,e_L\) and \(\varepsilon_1>0\) such that for every \(0<\varepsilon<\varepsilon_1\) there are a family \(\mathcal F_\varepsilon\in C_{R_\psi}(\lambda)\) with parameter \(\varepsilon\) and constants \(K,c_{HH},e_K,C_L,x_0\) with which \(\mathcal F_\varepsilon\) satisfies (TC) at every \(x\ge x_0\) with \(x\in\mathcal W(\mathcal F_\varepsilon)\).

Step 2, the upper bound. By Proposition (b), \(\mathcal F_\varepsilon\) has windows of exponent \(\lambda\) and satisfies the host conditions of \(\Lambda\) (constant \(4\), from \(x_1+1\) on). By the window inequality on families there is \(x_1(\varepsilon)\) with
\[
G_\Lambda(x)\le x^{1/2+(e_D+e_L+7)\varepsilon}\qquad(x\ge x_1(\varepsilon),\ x\in\mathcal W(\mathcal F_\varepsilon)).
\]

Step 3, choosing \(\theta\) and \(\varepsilon\). Let \(\operatorname{Re}s>\tfrac12\). Put \(\mu=\min(\operatorname{Re}s-\tfrac12,\tfrac12)>0\), \(\theta=\tfrac12+\tfrac\mu2\), \(\delta=\tfrac\mu2\) and \(c=e_D+e_L+7\). Take
\[
\varepsilon=\min\Bigl(\frac{\varepsilon_1}2,\ \frac{\delta}{|c|+1}\Bigr).
\]
Then \(0<\varepsilon<\varepsilon_1\) and \(c\varepsilon\le|c|\varepsilon\le\frac{|c|}{|c|+1}\delta\le\delta\). Hence \(\tfrac12+c\varepsilon\le\theta\). Moreover \(\theta-\tfrac12=\tfrac\mu2<\mu\le\operatorname{Re}s-\tfrac12\), so \(\tfrac12<\theta<\operatorname{Re}s\); and \(\mu\le\tfrac12\) gives \(\theta\le\tfrac34<1\), as the criterion requires \(\theta<1\).

Step 4, windows. Let \(W=\mathcal W(\mathcal F_\varepsilon)\cap[\max(x_1(\varepsilon),1),\infty)\). For \(x\in W\), \(x\ge1\) and \(\tfrac12+c\varepsilon\le\theta\), so \(G_\Lambda(x)\le x^{1/2+c\varepsilon}\le x^\theta\). Since \(\mathcal W(\mathcal F_\varepsilon)\) has windows of exponent \(\lambda\), so does \(W\) by property (i) of [[windows-of-exponent]], and therefore the set \(\{x:G_\Lambda(x)\le x^\theta\}\) has windows of exponent \(\lambda\).

Step 5, the criterion. By Proposition 1 of [[level]], the level \(\Lambda\) is zero-free above \(\theta\): the \(L\)-function of each of its characters does not vanish for \(\operatorname{Re}s'>\theta\). Since \(\psi\in K_\psi\) and \(\operatorname{Re}s>\theta\), \(L(s,\psi)\neq0\). Since \(\psi\) and \(s\) were arbitrary, this is (ZF). ∎

The proof is that of [[main-theorem-analytic]], with the hypothesis there ("for every \(\varepsilon\) a set \(W_\varepsilon\) with windows") realised concretely as the window set of a family. The order of the choices cannot be reversed: \(s\) determines \(\theta\), \(\theta\) determines \(\varepsilon\), \(\varepsilon\) determines the family, and the family determines the windows.

## Example

Take \(s=0.6+10i\), \(e_D=2\), \(e_L=0\), \(c=9\). Then \(\mu=0.1\), \(\theta=0.55\), \(\delta=0.05\). If \(\varepsilon_1\ge0.01\), then \(\varepsilon=\min(\varepsilon_1/2,\,0.005)=0.005\) and \(c\varepsilon=0.045\le0.05\). So one family with parameter \(0.005\) suffices: at the large scales of its windows \([Y,Y^{\lambda}]\), \(G_\Lambda(x)\le x^{0.545}\le x^{0.55}\). The lemmas of the construction generally require \(\varepsilon<\tfrac1{52}\approx0.0192\), and \(0.005\) is within this range.

Take \(\psi=1\): \(\Lambda=\operatorname{cyc}1\) has only the trivial character, \(G_\Lambda=G\), and the conclusion of the theorem is \(\zeta(s)\neq0\) (\(\operatorname{Re}s>\tfrac12\), \(s\neq1\)). Even for \(\zeta\) alone, the proof uses the host requirement \(R_1\), its supply, and the families given by (T).

## Role in this problem

This is the step of the assembly that joins the two halves (I) and (II) of the window inequality; \(\lambda\) is arbitrary, and the final assembly takes \(\lambda=\tfrac32\) ([[g-v-h-imply-zf]]). It uses only (T) and the supply, both as hypotheses; so the theorem above is a completely proved implication, and the weight of its conclusion lies entirely in whether (T) and the supply hold.

## Sources

- paper-jaswal-zenodo Theorem 3.5 and its sketch of proof (\(\theta=\tfrac12+\tfrac12\min(\operatorname{Re}s-\tfrac12,\tfrac12)\), \((e_D+e_L+7)\varepsilon\le\tfrac12\min(\cdots)\)).
- paper-adriazola-route §7.4.
- alpoge-lean-archive: `Development/AutomorphicArithmetic/CharacterBoxes/ZeroFreeAllOfTopG.lean` (`UpperTheory.Top.zeroFreeAll_of_topG`, `hypV_of_cls`, `eFamC_of_cls`); `Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/TopWin.lean` (`zeroFreeOn_of_tiedWin_cyc`, `zeroFreeOn_of_tiedWin`, `level_of_tiedWin`, `exists_small_eps`, `windows_iff`); `Development/AutomorphicArithmetic/PrimitiveCosets/LevelGmLeOnFamilyScales.lean` (`level_gm_le_on_family_scales`); `Development/AutomorphicArithmetic/PrimitiveCosets/Imports.lean` (`UpperTheory.Comparison₂.formB`).
