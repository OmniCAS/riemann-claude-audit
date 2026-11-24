## Definition

The top condition is a uniform principle of existence of families: as soon as good hosts exist on windows, there are families that satisfy the tied-chain condition on those windows. Host requirements, the family classes \(C_G(\lambda)\), (HV) and \(\mathrm{Conn}\) are defined in [[families-of-lattice-data]]; the supply of hosts in [[supply-theorem]].

Definition (the top condition (T)). The **top condition** (T) asserts: for every \(\lambda>1\) and every host requirement \(G\), if

(a) \(G\) has a supply of hosts \(\mathrm{Sup}_\lambda(G)\) of exponent \(\lambda\), and

(b) every family in \(C_G(\lambda)\) satisfies (HV),

then \(\mathrm{Conn}(C_G(\lambda))\): there are \(e_D,e_L\) and \(\varepsilon_1>0\) such that for every \(0<\varepsilon<\varepsilon_1\) the class \(C_G(\lambda)\) contains a family with parameter \(\varepsilon\) that satisfies (TC) at all large scales of its window set.

(T) is stated for all requirements \(G\), but the route only uses \(G=R_\psi\). For \(R_\psi\), (b) is automatic (Proposition (b) of [[families-of-lattice-data]]), so only (a) remains.

### Existence of tied data

Theorem (families with tied chains exist). Assume (G) and (V), and that \(H(N_{\mathrm{LN}},\mathrm{DS})\) has an element. Then for every primitive character \(\psi\) there is \(\varepsilon_1>0\) such that for every \(0<\varepsilon<\varepsilon_1\) there is a family \(\mathcal F\) of lattice data with parameter \(\varepsilon\) such that:

1. \(\mathcal F\) has windows of exponent \(\tfrac32\);
2. at every member for every \(x>x_1\), the host conditions of \(\operatorname{cyc}\psi\) hold with constant \(4\) and the host field satisfies \(\mathrm{SZ}(E,t,\sqrt b)\);
3. there are constants \(K,c_{HH},e_K,C_L,x_0\) with which \(\mathcal F\) satisfies (TC), with \(e_D=2\) and \(e_L=0\), at every \(x\ge x_0\) with \(x\in\mathcal W(\mathcal F)\).

## Proof

By the corollary of [[shape-theorem]], (G) and \(H(N_{\mathrm{LN}},\mathrm{DS})\neq\varnothing\) imply (T), with exponents \(e_D=2\) and \(e_L=0\). Fix a primitive character \(\psi\). By [[supply-theorem]], (V) at \(\psi\) implies \(\mathrm{Sup}_{3/2}(R_\psi)\). By Proposition (b) of [[families-of-lattice-data]], every family in \(C_{R_\psi}(\tfrac32)\) satisfies (HV). Applying (T) with \(\lambda=\tfrac32\) and \(G=R_\psi\) gives \(\mathrm{Conn}(C_{R_\psi}(\tfrac32))\): there is \(\varepsilon_1\) such that for every \(0<\varepsilon<\varepsilon_1\) there are \(\mathcal F\in C_{R_\psi}(\tfrac32)\) and constants with (TC) at the large scales of \(\mathcal W(\mathcal F)\). Membership in the class is items 1 and 2, and \(\mathrm{Conn}\) is item 3. ∎

## Example

The order of the quantifiers: for every \(\psi\) there is \(\varepsilon_1\); for every \(\varepsilon<\varepsilon_1\) there is a family \(\mathcal F\); there are constants and \(x_0\); for every \(x\ge x_0\) in \(\mathcal W(\mathcal F)\), (TC) holds. The family may vary with \(\varepsilon\) and the constants with the family, but not with \(x\); [[window-inequality-on-families]] explains why the constants must be chosen before \(x\).

Take \(\psi=\chi_{-4}\): \(o=2\), and the function of the cyclotomic level is \(G+\tfrac17G_{\chi_{-4}}\). The theorem gives a family that carries data satisfying (TC) on a sequence of windows \([Y,Y^{3/2}]\). The supplied hosts satisfy the relation between ranks and scale at every scale ([[rank-scale-relation]]): with \(\varepsilon=\tfrac1{100}\), the degree \(4n\) of the host satisfies \(x^{2.08}\le n\le2x^{2.08}\) and the chain has length about \(x^{0.4994}\), which at \(x=10^{12}\) gives \(n\approx10^{25}\) and \(m\approx10^{6}\).

The dependencies of this part:
\[
H\neq\varnothing\ \text{and}\ (\mathrm G)\ \xrightarrow{\ \text{shape theorem, bridge lemma}\ }\ (\mathrm T),\qquad (\mathrm V)\ \xrightarrow{\ \text{supply theorem}\ }\ \mathrm{Sup}_{3/2}(R_\psi),\qquad (\mathrm T)+\mathrm{Sup}\ \longrightarrow\ (\mathrm{ZF}).
\]
Every step after the shape theorem and the supply theorem is logic; the mathematical content of the nonemptiness of \(H\), of (V) and of the nine link conditions lies in the earlier parts {{status:unverified}}.

## Role in this problem

The top condition is the supply (II) of the window inequality: together with the conditional form (I) ([[window-inequality-on-families]]) it gives the hypothesis of [[main-theorem-analytic]], and hence (ZF) ([[top-condition-implies-zf]]). It is stated for all host requirements, which separates the existence of hosts (from the Tate–Shafarevich window bound) from the existence of families (from the master list): the former is in [auxiliary primes and host fields](#/book/part-host), the latter in [[shape-theorem]] and [[master-hypothesis-list]]. The route claims that (T) holds; it has been checked by others in the sense of the Lean kernel, but the construction of the master list on which it rests does not yet have a complete written proof.

## Sources

- paper-jaswal-zenodo §3.9 (TopG: for every \(\lambda>1\) and every requirement, if hosts exist on windows and every family of the class satisfies HypV, then FamilyClassConnected).
- paper-adriazola-route §9 (R5: the existence statement and its inputs).
- alpoge-lean-archive: `Development/AutomorphicArithmetic/CharacterBoxes/ZeroFreeAllOfTopG.lean` (`UpperTheory.Top.TopG`, `hypV_of_cls`); `DivinNOfHypV.lean` (`FamilyClassConnected`); `SupplyChi.lean` (`UpperTheory.Top.supplyChi`); `Supply.lean` (`GChi`); `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/TopShape.lean` and `ShapeOf.lean` ((T) from the shape and the bridge).
- Numbers: computed from the relation (RV) of [[rank-scale-relation]].
