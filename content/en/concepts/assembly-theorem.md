## Statement

The assembly theorem combines "each link condition holds for families that are large enough" with "families that are large enough exist" into "the family class contains tied families". Closed conditions, design classes and design existence are in [[closed-conditions]], family classes and \(\mathrm{Conn}\) in [[families-of-lattice-data]], and (TC) in [[tied-chain-condition]].

Link conditions. The following nine are conditions on a family \(\mathcal F\) (and a parameter \(C_H\)); "eventually" means for all large \(x\) and all members at \(x\); \(\ell_w=\log N(w)/[\mathbb L:\mathbb Q]\), \(e_w\) is the ramification index, \(\eta_j(w)\) is the defect of the \(j\)-th lift at a twisted place \(w\), and \(D_0\) is the common dimension.

1. (LN) ([[loss-at-twisted-places]]): eventually, whenever the Tate–Shafarevich groups of the host are finite, the twisting defect of every lift \(j\) satisfies
\[
\sum_{w\ \text{twisted}}\ell_we_w\eta_j(w)\le d_{Z_0}(j)\Bigl(C\bigl(fmbL^2+(\log x)^2N_c\bigr)+\sum_l\log l\sum_{1\le i<t}\operatorname{length}\text{Ш}_l(E,i)\Bigr).
\]
2. \((L\eta)\): eventually the local data of the members cover all twisted places.
3. (LIRR): eventually \(0\le\delta\le\exp(-x^{\varepsilon/(7J)})\), where \(\delta\) is the defect of the slope inequality.
4. Rank equality: eventually \(d_{Z_0}(j)=D_0\) for every lift.
5. \((L_{\mathrm{DIV}})_t\): under (Tu) and (Sz), \((L\eta)\) and (DB) imply \((L_{\mathrm{DIV}})\) with error exponent \(C_{\mathrm{abs}}\varepsilon\) ([[divisibility-link-condition]]); here (DB) says that eventually \(\sum_{w\ \text{twisted}}\ell_we_w\eta_j(w)\le D_0\,C\,x^{\varepsilon}(B_0+N_c)\).
6. \((L\nu)\) and the \(\mu\)-rank condition: under the choice conditions \(\mathrm{Ch}(C_0,C_H)\), the lattices have full rank and the \(\mu\)-rank condition holds.
7. \((L_G)\) ([[link-condition-lg]]): the gain estimates.
8. (LS) ([[near-orthogonality-theorem-s]]): under (Tu), Hilbert–Schmidt near-orthogonality with parameters at most \(\exp(-x^{\varepsilon/8})\).
9. (Lgl) ([[global-link-proof]]): under (Tu) and (Sz), the choice conditions and the global inputs \((L_G)\wedge(\mathrm{LS})\wedge(\mathrm{LIRR})\wedge(L_{\mathrm{DIV}})\wedge(L\mu)\) imply that there are constants with which (TC) holds, with exponents \(e_D,e_L\), at all large \(x\) in \(\mathcal W(\mathcal F)\).

Here \((L\mu)\) is R1: \(\bigl|\mu(N_u)-\mu(N_u^H)-\sum_w\sigma(w,\mathrm{sg}_u(w))\bigr|\le C\,X''\).

Theorem (assembly). Let \(\mathcal C,\mathcal C',\mathcal E\) be family classes and \(C_{\mathrm{abs}},C_0,e_D,e_L\) real numbers, and suppose that

(a) design existence \(\mathrm{DE}(\mathcal C'_{\mathrm{sm,tw}},C_0)\) holds, where \(\mathcal C'_{\mathrm{sm,tw}}\) consists of the families in \(\mathcal C'\) with smooth \(D_\Gamma\) and good twists;

(b) \(\mathcal C'\subset\mathcal C\) and \(\mathcal C'\subset\mathcal E\);

(c) every family in \(\mathcal E\) satisfies (HV);

(d) the nine link conditions are closed on the design class \(\mathrm{Des}(\mathcal C,C_0)\).

Then \(\mathrm{Conn}(\mathcal E)\) holds with exponents \(e_D,e_L\). The route takes \(C_{\mathrm{abs}}=2\), \(C_0=3\), \(e_D=2\), \(e_L=0\).

## Proof

Step 1, the conjunction. By Proposition 1 (a) of [[closed-conditions]], the conjunction of the nine link conditions is closed on \(\mathrm{Des}(\mathcal C,C_0)\): there is \(\varepsilon_1>0\) and, for every \(0<\varepsilon\le\varepsilon_1\), a transport \(K_\varepsilon\) such that every \((K_\varepsilon,C_H)\)-large family in \(\mathrm{Des}(\mathcal C,C_0)\) satisfies all nine. Let \(\varepsilon_3\) be the threshold of (a) and put \(\varepsilon_*=\min(\varepsilon_1,\varepsilon_3)\).

Step 2, choosing the family. Let \(0<\varepsilon<\varepsilon_*\). Apply (a) to the transport \(K_\varepsilon\): there are \(\mathcal F\in\mathcal C'_{\mathrm{sm,tw}}\) and \(C_H\ge0\) such that \(\mathcal F\) is \((K_\varepsilon,C_H)\)-large and satisfies \(\mathrm{Ch}(C_0,C_H)\), (Tu) and (Sz). By (b), \(\mathcal F\in\mathcal C\); it is smooth, has good twists, and satisfies the choice conditions and the two size conditions, so \(\mathcal F\in\mathrm{Des}(\mathcal C,C_0)\), and the nine link conditions hold for \(\mathcal F\) with this \(C_H\).

Step 3, the defect bound (DB). By (b), \(\mathcal F\in\mathcal E\), so by (c) it satisfies (HV): eventually the Tate–Shafarevich groups are finite and \(V:=\sum_l\log l\sum_{i<t}\operatorname{length}\text{Ш}_l(E,i)\le\sqrt b\). Write \(y=x^\varepsilon=L\) and \(B_0=fmb\,y\). Take \(x\) so large that \((\log x)^2\le y\). By (LN) and the rank equality,
\[
\sum_w\ell_we_w\eta_j(w)\le D_0\bigl(C(fmb\,y^2+(\log x)^2N_c)+V\bigr)\le D_0\bigl(|C|\,y(B_0+N_c)+V\bigr).
\]
Moreover \(V\le\sqrt b\le b\le B_0\le y(B_0+N_c)\), since \(b\ge1\), \(fmy\ge1\) and \(N_c\ge0\). So (DB) holds with constant \(|C|+1\). This is [[loss-at-twisted-places]].

Step 4, divisibility and slopes. From \((L_{\mathrm{DIV}})_t\), (Tu), (Sz), \((L\eta)\) and (DB) we get \((L_{\mathrm{DIV}})\). From \((L_{\mathrm{DIV}})\), full rank, the \(\mu\)-rank condition, the bound for \(\log T_u\) that follows from (Tu) and the bound for \(\log D_\Gamma\) that follows from (Sz), we get \((L\mu)\): the lattice \(N_u\) is defined as \(N_u^H\) times the fractional ideal \(\prod_w\mathfrak P_w^{-\lfloor e_w\mathrm{sg}_u(w)\rfloor}\), and by the formula for modifications at finite places ([[slope-modification-finite-places]]) its slope differs from \(\mu(N_u^H)+\sum_w\sigma(w,\mathrm{sg}_u(w))\) only through rounding; the gains vanish at primes above \(X''\), and \(\log T_u\), \(\log D_\Gamma(u)\) are at most a constant times \(X''\), so the difference is at most \(C\,X''\).

Step 5, the ties. Now the choice conditions and the global inputs \((L_G)\), (LS) (by (Tu)), (LIRR), \((L_{\mathrm{DIV}})\), \((L\mu)\) all hold. By (Lgl) (with (Tu) and (Sz)) there are constants \(K,c_{HH},e_K,C_L,x_0\) with which \(\mathcal F\) satisfies (TC), with exponents \(e_D,e_L\), at every \(x\ge x_0\) with \(x\in\mathcal W(\mathcal F)\). And \(\mathcal F\in\mathcal E\). Since \(\varepsilon\in(0,\varepsilon_*)\) was arbitrary, this is \(\mathrm{Conn}(\mathcal E)\). ∎

The proof itself only rearranges quantifiers and inequalities between real numbers. The mathematical content lies in whether the nine link conditions are closed on the design class and whether design existence holds; [[shape-theorem]] supplies both from the components of [[master-hypothesis-list]] and Green's parametrisation.

## Example

Which hypotheses of [[bookkeeping-lemma]] the nine link conditions serve:

| Link condition | Supplies |
|---|---|
| (LN), rank equality and (HV) | (DB): the defect at twisted places, which enters the error of (H2), that is (A4) |
| \((L\eta)\), \((L_{\mathrm{DIV}})_t\) | (H2), (H3), (H4), integrality \(B_u(N_u)\subset R^\vee\), the height bound, the Bessel identity, (H10) |
| \((L\mu)\) and \((L_G)\) | (H7), that is (A2), and the loss (H8), that is (A1) |
| (LS), (LIRR), \((L_{\mathrm{DIV}})\), and the ratio and code conditions among the choice conditions | the frame theorem (H9) and its parameters (H11) |
| full rank, \(\mu\)-rank and \((L_{\mathrm{DIV}})\) | the lattice conditions: the lattices of the members have full rank and satisfy the \(\mu\)-rank condition |
| (Lgl) | combines all of these with the sizes, thin scales and values at \(x\) into (TC) |

(H1), (H5) and (H6) do not come from link conditions but from family conditions: positivity, counting (together with (Tu)), and the bounds for the slopes of the base lattices (Step 1 of [[global-link-proof]]).

"Eventually" can be very far out. Step 3 needs \((\log x)^2\le x^\varepsilon\). With \(\varepsilon=\tfrac1{100}\) and \(u=\log x\), the condition is \(2\log u\le u/100\), which holds for \(u\ge1457\), that is \(x\ge10^{633}\). The windowed criterion only needs arbitrarily distant windows, so such thresholds do no harm.

The exponent \(e_D=C_{\mathrm{abs}}\): in the route (Lgl) is proved with \(e_D=C_{\mathrm{abs}}\), because the error of (A4) in \((L_{\mathrm{DIV}})\) is \(C\,m(B_0+N_c)x^{C_{\mathrm{abs}}\varepsilon}\); the loss side carries no power of \(x\), so \(e_L=0\). Hence the exponent of the window inequality is \(\tfrac12+(2+0+7)\varepsilon=\tfrac12+9\varepsilon\).

## Role in this problem

The assembly theorem is the last step of [[shape-theorem]]: the shape theorem arranges the components of the master list and Green's parametrisation into nine closed link conditions and a design existence, and then calls this theorem to obtain \(\mathrm{Conn}(C_G(\lambda))\), which is the conclusion of [[top-condition]]. Together with [[window-inequality-on-families]] it forms the purely logical part of the way from the link conditions to (ZF); the mathematical content, that the seven inequalities hold for actual lattices, lies entirely in the nine link conditions, which the parts on [divisibility at finite places](#/book/part-inert), [the archimedean side](#/book/part-archimedean), [the Galois side](#/book/part-galois) and [the records](#/book/w-records) supply, and which the route claims to hold.

## Sources

- paper-jaswal-zenodo §3.9 (TopG proved with \(e_D=2\), \(e_L=0\)), §4.1 (LinkGLOBAL and the five global inputs), §4.5 (DIVinN from (HV), LinkN and the rank equality).
- paper-adriazola-route §6 (R1–R4 and LinkDIV, LinkMu, LinkN).
- alpoge-lean-archive: `Development/AutomorphicArithmetic/CharacterBoxes/DesWin.lean` (`UpperTheory.Top.topDesWin`); `Formalism/SharpRestriction/GlobalTheoremInputs.lean` (`LinkN`, `LinkEta`, `LinkIRR`, `SmallLevelRankEq`, `DIVinN`, `BesselId`, `LinkMu`, `LinkDIV`, `LinkDIVt`, `LinkG`, `LinkS`, `GlobalTheoremInputs`, `LinkGLOBAL`); `Development/AutomorphicArithmetic/CharacterBoxes/DivinNOfHypV.lean` (`divinN_at`, `divinN_of_hypV`, `log_sq_le_rpow`); `Formalism/SharpRestriction/AdmissibleParameterJoins/SumLogPrimeFactorsLe.lean` (`linkMu_of_linkDIV`); `Development/AutomorphicArithmetic/CharacterBoxes/ShapeWin.lean`, `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/TopShape.lean` (called with \(2,3,2,0\)); `Formalism/SharpRestriction/GlobalSchurBounds/LogXLowerFamilyOfTheorems.lean` (`FamGLmin.link8`: (Lgl) with \(e_D=C_{\mathrm{abs}}\), \(e_L=0\)).
- Numbers: the threshold of \(2\log u\le u/100\), computed directly.
