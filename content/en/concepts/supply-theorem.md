## Statement

The window inequality needs a good host ([[good-host-conditions]]) at every scale of a sequence of windows. This page defines the supply of hosts, proves that it follows from the window bound (V) for Tate–Shafarevich groups, and explains where the window exponent \(\tfrac32\) comes from.

Definition 1 (supply of hosts). A host requirement \(P\) is a property of a scale, ranks, a good host, a constant \(C_5\) and a prime \(q_0\). \(P\) has a **supply of hosts** of exponent \(\lambda\), written \(\mathrm{Sup}_\lambda(P)\), if for every \(0<\varepsilon<\tfrac1{52}\) there are constants \(C_{T_2}\), \(C_8\ge1\), \(C_5,c_6,C_b>0\), \(x_0\), \(J\ge1\) and a set \(\mathcal W\) containing [[windows-of-exponent|windows]] of exponent \(\lambda\) such that for every \(x\ge x_0\) in \(\mathcal W\) there are ranks satisfying the relation with the scale, a good host with these constants and a prime \(q_0\) that satisfy \(P\).

Definition 2 (the requirement \(R_\psi\) of the cyclotomic level, [[host-conditions]]). For a primitive character \(\psi\), \(R_\psi\) asks that the [[host-conditions|host conditions]] (E1)–(E6) of the cyclotomic level \(\operatorname{cyc}\psi\) hold at \(x\) with constant \(4\), and that the host field satisfies the \(\text{Ш}\) budget with parameters \(t\) and \(\sqrt b\) ([[sha-budget]]).

Hypothesis \((\mathrm V)_{\psi,401}\) ([[sha-window-bound-v]]). For every \(0<\varepsilon<\tfrac1{52}\) and every function \(e(x)\) with \(x^{2+8\varepsilon}\le2^{e(x)}\le2x^{2+8\varepsilon}\) there are \(J\ge1\) and \(X_0\) such that for every \(X\ge X_0\) and every [[window-pair|window pair]] \((q,d)\) at the scale \(X^{1/J}\) there is \(W\) with \(X^{1/J}\le W\) and \(W^2\le X\) such that for every \(x'\in[W,W^2]\) every field \(E\) built from \((\psi,e(x'),q,d)\) ([[host-field-existence]]) satisfies: \(\text{Ш}^1(E,\mathbb Q_\ell/\mathbb Z_\ell(-i))\) is finite for \(0<i<t\), and
\[
\sum_\ell\log\ell\sum_{1\le i<t}\operatorname{len}\text{Ш}^1\bigl(E,\mathbb Q_\ell/\mathbb Z_\ell(-i)\bigr)\le\sqrt{\exp(x'^{\varepsilon})},\qquad t=\lfloor x'^{401}\rfloor .
\]

Theorem (supply of hosts). For every primitive character \(\psi\), \((\mathrm V)_{\psi,401}\) implies \(\mathrm{Sup}_{3/2}(R_\psi)\).

Lemma (rescaling). Let \(\kappa\ge1\), \(1<\lambda<2\), \(x\in[\kappa W,(\kappa W)^\lambda]\) and \(x'=x/\kappa\). (a) If \(W\ge \kappa^{(\lambda-1)/(2-\lambda)}\), then \(x'\in[W,W^2]\), that is \([\kappa W,(\kappa W)^\lambda]\subseteq \kappa\,[W,W^2]\); for \(\lambda=\tfrac32\) the condition is \(W\ge \kappa\). (b) If \(W\ge \kappa^{\lambda/(2-\lambda)}\), then moreover \(x\le W^2\); for \(\lambda=\tfrac32\) the condition is \(W\ge \kappa^3\). For \(\lambda=2\) and \(\kappa>1\), already (a) fails.

## Proof

Lemma. (a) \(x'=x/\kappa\ge W\), and \(x'\le(\kappa W)^\lambda/\kappa=\kappa^{\lambda-1}W^\lambda\le W^2\) if and only if \(\kappa^{\lambda-1}\le W^{2-\lambda}\). (b) \(x\le(\kappa W)^\lambda\le W^2\) if and only if \(\kappa^\lambda\le W^{2-\lambda}\). For \(\lambda=2\), \(\kappa W^2<(\kappa W)^2\).

Why rescale. (V) parametrises the field by \(2^e\approx x'^{2+8\varepsilon}\), while the group of the host field has order \(n=c\,2^e\), with \(c\ge1\) from Proposition 1 (iii) of [[host-field-existence]]; the relation for the ranks asks for \(x^{2+8\varepsilon}\le n\le2x^{2+8\varepsilon}\). Put \(\kappa=c^{1/(2+8\varepsilon)}\) and \(x=\kappa x'\). Then \(c\,x'^{2+8\varepsilon}=x^{2+8\varepsilon}\), so \(x'^{2+8\varepsilon}\le2^{e(x')}\le2x'^{2+8\varepsilon}\) gives exactly \(x^{2+8\varepsilon}\le n\le2x^{2+8\varepsilon}\). The price is that the window \([W,W^2]\) of (V) becomes \([\kappa W,\kappa W^2]\) on the scale of \(x\), which no longer has the shape \([Z,Z^2]\) but contains \([Z,Z^{3/2}]\) with \(Z=\kappa W\).

Theorem. Fix \(\varepsilon\). Four steps.

Step 1, the parameters of the field. Take \(c\ge1\) and \(e_0\) from Proposition 3 of [[host-field-existence]], and put \(\kappa=c^{1/(2+8\varepsilon)}\).

Step 2, the windows. By the existence of good pairs ([[existence-of-good-pairs]]) there is \(Y_1\) such that every \(Y\ge Y_1\) has a pair of primes that is good for \((M,\varepsilon,Y,Y^J)\). Given \(y\), choose \(M_0\ge\max(1,y,Y_1,\kappa^3,\kappa^{400})\) (\(\kappa^3\) for part (b) of the lemma, \(\kappa^{400}\) for the parameter of the \(\text{Ш}\) bound), then \(X\ge\max(X_0,M_0^J)\), put \(Y=X^{1/J}\ge M_0\), and take a pair \((q,d)\) that is good for \((M,\varepsilon,Y,X)\); it is a window pair at the scale \(Y\), and (V) gives \(W\ge Y\) with \(W^2\le X\). Put \(Z=\kappa W\ge y\). For \(x\in[Z,Z^{3/2}]\), since \(W\ge M_0\ge \kappa^3\), parts (a) and (b) of the lemma give \(x'=x/\kappa\in[W,W^2]\) and \(x\le W^2\), so \(Y\le W\le x\le W^2\le X\), so \(x^{1/J}\le Y\le x\) and the pair is good on \([Y,x]\); take \(e=e(x')\), so that \(n=c\,2^e\in[x^{2+8\varepsilon},2x^{2+8\varepsilon}]\). The bound of (V) at \(x'\) implies the bound at \(x\): \(\kappa^{400}\le M_0\le x'\) gives \(\lfloor x^{400}\rfloor\le\lfloor x'^{401}\rfloor\), and \(x'\le x\) gives \(\sqrt{\exp(x'^\varepsilon)}\le\sqrt{\exp(x^\varepsilon)}=\sqrt b\).

Step 3, the host. A window pair gives (HH) and the splitting conditions for \(p\le Y^{\varepsilon/5}\) (Proposition 2 of [[host-field-existence]]); for large \(Y\), \(\log q>\tfrac12Y^{\varepsilon/5}>\log3\) and \(4M\le Y^{\varepsilon/5}\), and \(c\,2^e\ge x^{2+8\varepsilon}\) forces \(e\ge e_0\). Proposition 3 gives the field; take admissible ranks satisfying the relation with the scale; the proposition of [[good-host-conditions]] extends the host to a good host whose tops have the expected shares.

Step 4, the requirement \(R_\psi\). (E1)–(E4) (the order, the kept characters, the special character, the shares) come from the field and the tops; (E5)(E6) (the bounds at \(x\) for the bounded characters) come from the twist form and the good pair ([[host-conditions]]); the \(\text{Ш}\) budget comes from Step 2, because the host field is exactly a field of (V), and the ranks satisfy \(t\le x^{400}\).

## Examples

Take \(\varepsilon=\tfrac1{100}\). For \(\psi=1\), \(c=1\) and \(\kappa=1\): no rescaling is needed, and the windows \([W,W^2]\) of (V) are themselves the windows for \(\zeta\). For the character of order three modulo \(7\), the example of [[host-field-existence]] has \(c=3\), so \(\kappa=3^{1/2.08}=1.696\): the hosts that (V) gives for \(x'\in[W,W^2]\) have \(x^{2.08}\le n\le2x^{2.08}\) at \(x=1.696\,x'\), and the window \([1.696\,W,\,1.696\,W^2]\) contains \([Z,Z^{3/2}]\) with \(Z=1.696\,W\) as soon as \(W\ge1.696\); this is only the containment of the windows. The proof also needs \(x\le W^2\) (so that \(x\) stays within the range \(X\) on which the pair is good), which asks for \(W\ge \kappa^3=4.88\); and the strongest requirement, \(W\ge \kappa^{400}=10^{91.8}\), comes from the parameter \(t\) of the \(\text{Ш}\) bound, not from the shape of the windows.

The exponent \(\tfrac32\) is only a convenient choice: any \(1<\lambda<2\) works, and the windowed Landau criterion applies for every \(\lambda>1\) ([[windowed-landau-criterion]]).

## Role in this problem

The supply theorem is the interface statement R5: it turns (V) into the hosts that the window inequality needs ([[window-inequality]], [the interface statements and the existence of tied data](#/book/x-interface)). The chain of dependence is: (V) gives the windows \([W,W^2]\) and the \(\text{Ш}\) bound \(\to\) the rescaling gives the windows \([Z,Z^{3/2}]\) \(\to\) at every scale there is a good host satisfying \(R_\psi\) \(\to\) at these scales the tied-chain condition and the accounting give \(G_{\operatorname{cyc}\psi}(x)\le x^{1/2+9\varepsilon}\) ([[window-inequality-at-point]]) \(\to\) the windowed Landau criterion.

(V) is used here exactly twice: the windows of the whole argument are the windows of (V), which depend on the pair \((q,d)\), and it supplies the \(\text{Ш}\) budget in \(R_\psi\). The rest of the supply involves neither Tate–Shafarevich groups nor theta lifts. On this page (V) is a hypothesis; the route claims to prove it in the chapter on [the window bound for Tate–Shafarevich groups](#/book/gal-sha), where the status of (V) is "not traced" {{status:unverified}}. Under (V), every step of the supply is proved here or in the chapter on [the auxiliary pair of primes](#/book/h-primes), except the condition (Bad) on the tops of a good host, which has no written proof {{status:unverified}}.

## Sources

- paper-adriazola-route §6 (R4, R5), last paragraph of §9.3 (the statement of the supply), §9.4 item 1 and last paragraph ((V) enters twice: as a bound and as the source of the windows).
- paper-jaswal-zenodo §3.4 (the relation between \(c\,2^e\) and the scale \(x/c^{1/(2+8\varepsilon)}\)), §3.8 (the supply theorem; the exponent \(401\) of (V) gives \(400\) at the rescaled point, and \(t\le x^{400}\)).
- paper-kramer-unpacking Part III.
- alpoge-lean-archive: `Development/AbelianVarietyTheory/Definitions/GlobalTwisting/ThinScalesIffHostBound.lean` (`HostExW`, `HostExP`, `HostReq`); `Development/AutomorphicArithmetic/CharacterBoxes/Supply.lean` (`GChi`, `FReq`); `Development/AutomorphicArithmetic/CharacterBoxes/SupplyChi.lean` (`UpperTheory.Top.supplyChi`); `Development/AutomorphicArithmetic/ShortNorms/supplyOfAdmOf.lean` (`UpperTheory.T3.supplyOfAdmOf`, the four steps); `Development/AutomorphicArithmetic/CharacterBoxes/WinPairs.lean` (`UpperTheory.Top.winPairs`: \(\kappa=c^{1/(2+8\varepsilon)}\), written `k` in the code, and \(\kappa^3\le W\) gives \((\kappa W)^{3/2}\le W^2\)); `Development/AutomorphicArithmetic/CharacterBoxes/ExistsPageN.lean` (`VWinAt`, `VWin`, `VAt`, `VVle`, `PageN`, `exists_pageN`).
