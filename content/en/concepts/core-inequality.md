## Statement

The accounting bounds the gap at every translate \(u_0\in A_0\) ([[gap-bound-top-inequality]]): the sum of \(\operatorname{Re}\mathrm{De}\) over the tops \(\tau\in T\) and the lifts \(j\), a combination of values of \(G^\Psi\) at many nodes, is at most the error bracket. The Landau criterion, however, needs an upper bound for \(G_{\operatorname{cyc}\psi}\) at the single point \(x\). The core inequality takes this step: the average over the translates \(u_0\) removes the characters non-trivial on \(A_0\), the sum over the tops \(\tau\) gives the kept characters a positive weight, and the sample points are then moved to \(x\).

Notation as on [[balance-identity]] and [[host]]: \(\mathcal G=(\mathbb Z/2)^2\times H\), \(n=|H|\), \(f=2n\), \(\Phi=\{e_1=0\}\), the partner map \(p_\tau\); \(A_0\le H\), \(T_2\subseteq A_0\) non-empty, \(\delta_2=|T_2|/n\); \(\rho=(0,e_2,h)\) is **thick** with respect to \(u_0\) if \(e_2=1\) and \(h\in T_2+u_0\); \(\Psi_0\) is the set of characters trivial on \(\{0\}\times\{0\}\times A_0\) ([[kept-and-bounded-characters]]). For every character \(\psi\) of \(\mathcal G\) there is a function \(G_\psi=G^\Psi(\psi,\cdot)\), and
\[
\mathrm{De}(a,\tau,w)=\frac1f\sum_{g\notin\Phi}\ \sum_\psi\overline{\psi(g)}\,w(p_\tau g)\,G_\psi\Bigl(\frac a{w(p_\tau g)}\Bigr).
\]

Lemma 1 (Lipschitz in the node). For every character \(\psi\), arbitrary constants \(\ell\), \(A>0\) and \(0<w,w'\le A\),
\[
\bigl|w\,G_\psi(A/w)-w'\,G_\psi(A/w')\bigr|\le\frac{3A\,|w-w'|}{\min(w,w')}.
\]

Lemma 2 (local variation). There is an absolute constant \(C_d\) such that for \(y,z\ge1\): \(|G(y)-G(z)|\le C_d|y-z|\), and for non-trivial \(\psi\), \(|G_\psi(y)-G_\psi(z)|\le|y-z|\bigl(\log\max(y,z)+C_d+|\ell(\psi)|\bigr)\).

Theorem (the core inequality). Let \(\mathcal K\subseteq\Psi_0\) contain the trivial character, with \(\psi(1,0,0)=1\) for every \(\psi\in \mathcal K\); let \(T\subseteq H\) with \(N_T=|T|\ge1\); let \(c,\nu\ge0\) be such that every \(\psi\in \mathcal K\) non-trivial on \(\{0\}\times H\) satisfies
\[
\Bigl|\sum_{\tau\in T}\psi(0,0,\tau)-c\,N_T\Bigr|\le\nu N_T\qquad\text{(EQ)}
\]
and put \(c_\psi=1\) (\(\psi\in \mathcal K\) trivial on \(\{0\}\times H\)) or \(c\) (the other \(\psi\in \mathcal K\)). Let \(x\ge3\) and suppose the nodes satisfy (N1)–(N3) of [[weight-cost-conditions]] with \(0\le\eta'\le b\), with constants \(m\ge1\) and \(M_{\mathrm{loc}}\ge0\), and that: Lemma 1 holds for every \(\psi\); \(|G_\psi(y)-G_\psi(x)|\le M_{\mathrm{loc}}\) for \(\psi\in\Psi_0\) and \(|y-x|\le1\); the thin-scale condition (TS) holds; and
\[
\frac1{|A_0|}\sum_{u_0\in A_0}\sum_{\tau\in T}\sum_{j=1}^m\operatorname{Re}\mathrm{De}\bigl(a_\tau,\tau,w(u_0,j)\bigr)\le\mathrm{Err}.
\]
Then
\[
N_Tmb\,\frac{\delta_2}2\Bigl(\sum_{\psi\in \mathcal K}c_\psi\operatorname{Re}G_\psi(x)-\nu\sum_{\psi\in \mathcal K}|G_\psi(x)|-\sum_{\psi\in\Psi_0\setminus \mathcal K}|G_\psi(x)|-|\Psi_0|M_{\mathrm{loc}}\Bigr)\le\mathrm{Err}+N_Tm\bigl(2f\theta(x+1)b+6f(x+1)\eta'\bigr).
\]

Corollary 1 (the bound at a point). Under the hypotheses of the theorem, suppose in addition (CW) and the size windows (SW) ([[weight-cost-conditions]]), \(\mathrm{Err}\le x^{C\varepsilon}\mathcal B\) (\(\mathcal B\) the error bracket, \(C\ge0\)), and
\[
4x^{\varepsilon-1}+\nu\sum_{\psi\in \mathcal K}|G_\psi(x)|+|\Psi_0|M_{\mathrm{loc}}\le\tfrac3{13}\,x^{1/2+(C+3)\varepsilon}.\qquad\text{(R)}
\]
Then
\[
\sum_{\psi\in \mathcal K}c_\psi\operatorname{Re}G_\psi(x)\le x^{1/2+(C+3)\varepsilon}+\sum_{\psi\in\Psi_0\setminus \mathcal K}|G_\psi(x)|.
\]

Corollary 2 (the cyclotomic level). Let \(\mathcal K=\mathcal K_A\) be the kept characters of the cyclotomic level \(\operatorname{cyc}\psi_0\), suppose the character hypotheses (KB) hold with \(c=\frac1{3o+1}\) and \(M_\Psi=4o\), that \(\ell\) is compatible with the host and that the host condition (E5) holds. Then there is \(x_1\), depending only on \(\varepsilon,C,o\) and the constants in (KB), such that (R) holds for \(x\ge x_1\), and
\[
G_{\operatorname{cyc}\psi_0}(x)\le x^{1/2+(C+4)\varepsilon}.
\]

## Proof

Lemma 1. For non-trivial \(\psi\), \(v\mapsto vG_\psi(A/v)=\sum_n\Lambda(n)\psi(n)(A/n-v)_++A\ell(\psi)\) is continuous and piecewise linear on \((0,A]\), with derivative \(-\sum_{n\le A/v}\Lambda(n)\psi(n)\), of absolute value at most \(\psi(A/v)\le1.04\,A/v\) ([[chebyshev-functions]]). For the trivial character the derivative of \(vG(A/v)\) is \(-\psi(A/v)+A/v\), again of absolute value at most \(1.04\,A/v\). Integration gives \(1.04A\,|\log(w/w')|\le1.04A|w-w'|/\min(w,w')\).

Lemma 2. By Proposition 1(a) of [[smoothed-chebyshev-functions]], between integers \(G'(y)=\sum_{n\le y}\Lambda(n)/n-\log y+\gamma\) and \(G_\psi'(y)=\sum_{n\le y}\Lambda(n)\psi(n)/n+\ell(\psi)\); by Mertens' estimate \(\sum_{n\le y}\Lambda(n)/n=\log y+O(1)\) ([[mertens-estimates]]) they are bounded by \(C_d\) and \(\log y+C_d+|\ell(\psi)|\) respectively. The functions are continuous, and the mean value theorem gives the claim.

Theorem. Fix \(u_0,\tau,j\) and write \(w=w(u_0,j)\) and \(a=a_\tau\); by (N1), \((x-1)b\le a\le(x+1)b\). Split the sum over \(g\notin\Phi\) in \(\mathrm{De}(a,\tau,w)\) according to whether \(p_\tau g\) is thick.

Step 1, the thin places. If \(p_\tau g\) is not thick, then by (N3) \(y=a/w(p_\tau g)\ge\frac{(x-1)b}{2b'}\ge\frac{(x-1)X'}{2x}\ge\frac{X'}3\), and (TS) gives \(|w(p_\tau g)G_\psi(y)|\le\theta a\). With at most \(f\) elements \(g\), \(2f\) characters and the factor \(\tfrac1f\) in front, the thin part is at most \(2f\theta a\le2f\theta(x+1)b\).

Step 2, moving the thick nodes. If \(p_\tau g\) is thick, (N2) and the hypothesis \(\eta'\le b\) give \(b\le w(p_\tau g)\le2b\le(x-1)b\le a\) (as \(x\ge3\)), so Lemma 1 applies; Lemma 1 with \(w'=b\) gives \(|w(p_\tau g)G_\psi(a/w(p_\tau g))-bG_\psi(a/b)|\le3a\eta'/b\le3(x+1)\eta'\). Replacing every thick node by \(b\) changes \(\mathrm{De}\) by at most \(\tfrac1f\cdot f\cdot2f\cdot3(x+1)\eta'=6f(x+1)\eta'\).

Step 3, the average over translates. The partner \(p_\tau g=(0,e_2+1,h+\tau)\) of \(g=(1,e_2,h)\) is thick with respect to \(u_0\) if and only if \(e_2=0\) and \(h=s+u_0-\tau\) with \(s\in T_2\). Since \((1,0,0)\) has order \(2\), \(\psi(1,0,0)=\pm1\), and
\[
\frac1{|A_0|}\sum_{u_0\in A_0}\sum_{\substack{g\notin\Phi\\ p_\tau g\ \text{thick}}}\overline{\psi(g)}
=\psi(1,0,0)\,\psi(0,0,\tau)\sum_{s\in T_2}\overline{\psi(0,0,s)}\cdot\frac1{|A_0|}\sum_{u_0\in A_0}\overline{\psi(0,0,u_0)} .
\]
By orthogonality on \(A_0\) ([[character-orthogonality]]), the mean over \(u_0\) is \(0\) for \(\psi\notin\Psi_0\) and \(1\) for \(\psi\in\Psi_0\); then \(T_2\subseteq A_0\) gives \(\sum_s=|T_2|\). Since \(|T_2|/f=\delta_2/2\), after the thick nodes are replaced by \(b\) the mean over \(u_0\) of the thick part is
\[
\frac{\delta_2}2\,b\sum_{\psi\in\Psi_0}\psi(1,0,0)\,\psi(0,0,\tau)\,G_\psi\Bigl(\frac{a_\tau}b\Bigr).
\]

Step 4, the sum over the tops and the move to \(x\). By (N1) and the definition of \(M_{\mathrm{loc}}\), replacing \(G_\psi(a_\tau/b)\) by \(G_\psi(x)\) changes this by at most \(\frac{\delta_2}2b\,|\Psi_0|M_{\mathrm{loc}}\). Put \(S_\psi=\sum_{\tau\in T}\psi(0,0,\tau)\), so \(|S_\psi|\le N_T\). For \(\psi\in \mathcal K\), \(\psi(1,0,0)=1\) and (EQ) gives \(|S_\psi-c_\psi N_T|\le\nu N_T\) (the left side is \(0\) when \(\psi\) is trivial on \(\{0\}\times H\)). Hence
\[
\operatorname{Re}\sum_{\psi\in\Psi_0}\psi(1,0,0)S_\psi G_\psi(x)\ge N_T\Bigl(\sum_{\psi\in \mathcal K}c_\psi\operatorname{Re}G_\psi(x)-\nu\sum_{\psi\in \mathcal K}|G_\psi(x)|-\sum_{\psi\in\Psi_0\setminus \mathcal K}|G_\psi(x)|\Bigr).
\]

Step 5, together. For fixed \(j\) the four steps give
\[
N_Tb\,\frac{\delta_2}2\bigl(\cdots\bigr)\le\frac1{|A_0|}\sum_{u_0}\sum_\tau\operatorname{Re}\mathrm{De}\bigl(a_\tau,\tau,w(u_0,j)\bigr)+N_T\bigl(2f\theta(x+1)b+6f(x+1)\eta'\bigr),
\]
with the bracket of the conclusion; summing over \(j\) gives the theorem.

Corollary 1. Divide the conclusion of the theorem by \(N_Tmb\,\delta_2/2\). By Proposition 2 of [[three-error-shapes]], the term \(x^{C\varepsilon}\mathcal B\) is at most \(\tfrac{10}{13}x^{1/2+(C+3)\varepsilon}\). By (CW), \(2f\theta(x+1)b+6f(x+1)\eta'\le b/x+b/x\), which divided by \(b\delta_2/2\) gives \(4/(x\delta_2)\le4x^{\varepsilon-1}\) ((SW) gives \(\delta_2\ge x^{-\varepsilon}\)). By (R) this term together with the terms containing \(\nu\) and \(M_{\mathrm{loc}}\) is at most \(\tfrac3{13}x^{1/2+(C+3)\varepsilon}\). And \(\tfrac{10}{13}+\tfrac3{13}=1\).

Corollary 2. By (KB), \(\nu=4o\,x^{-1+\varepsilon}\), \(|\Psi_0|\le4o\), and \(|\ell(\psi)|\le K_o\) (kept) or \(C_E\log x\) (bounded). By Lemma 2 take \(M_{\mathrm{loc}}=\log(x+1)+C_d+K_o+C_E\log x\); Lemma 2 and \(G_\psi(1)=\ell(\psi)\) give \(|G_\psi(x)|\le x(\log x+C_d+K_o)\). So the left side of (R) is \(O_o(x^\varepsilon\log x)\), at most \(\tfrac3{13}x^{1/2}\) for large \(x\), with a threshold depending only on \(\varepsilon,o,C_d,K_o,C_E\). By Corollary 1 and Proposition 4 of [[kept-and-bounded-characters]],
\[
G_{\operatorname{cyc}\psi_0}(x)\le x^{1/2+(C+3)\varepsilon}+4o\,x^{1/2+\varepsilon}\le(1+4o)\,x^{1/2+(C+3)\varepsilon}\le x^{1/2+(C+4)\varepsilon},
\]
the last step requiring \(x^\varepsilon\ge1+4o\).

### The exponent ledger

\(C\) is the exponent \(e_D+e_L+3\) of the gap bound ([[gap-bound-top-inequality]]). Division by the weight \(N_Tmb\,\delta_2/2\) of the thick samples adds \(3\varepsilon\) (the share \(\tfrac{10}{13}\) comes from the error bracket, the share \(\tfrac3{13}\) from the thin nodes, the moving of the thick nodes, the values near \(x\) and the deviation \(\nu\sum_{\mathcal K}|G_\psi(x)|\) of the shares), which gives \(e_D+e_L+6\); the bounded characters add \(\varepsilon\), which gives \(e_D+e_L+7\). On the route \(e_D=2\) and \(e_L=0\), and the exponent is \(\tfrac12+9\varepsilon\) ([[three-error-shapes]], [[window-inequality]]).

## Examples

The quadratic case. Take \(A_0=H\) and \(\mathcal K=\{1\}\): \(\Psi_0\) consists of the trivial character, \(\chi_1(g)=(-1)^{e_1}\), \(\chi_2(g)=(-1)^{e_2}\) and \(\chi_1\chi_2\), and the theorem bounds \(G(x)\) by the excess plus three numbers \(|G_\chi(x)|\). For \(\zeta\) these are the twists by \((\tfrac\cdot q)\), \((\tfrac\cdot d)\) and \((\tfrac\cdot{qd})\). Without absolute values, the combination after averaging is \(G+G_{(\cdot/q)}-G_{(\cdot/d)}-G_{(\cdot/qd)}\), the weight \((1+\chi_q)(1-\chi_d)\).

A numerical check ([computations](#/computations?at=host-averaging)). On the host of the character of order three modulo \(7\) (\(|\mathcal G|=96\), \(|A_0|=8\), \(|T_2|=3\), \(\delta_2=0.125\)), with random complex numbers in place of \(G_\psi\), the identity of Step 3 holds for every top \(\tau\) with relative error at most \(1.8\times10^{-15}\); for a single translate the characters outside \(\Psi_0\) contribute up to \(0.204\), and after the average over translates only \(2\times10^{-16}\) is left. On \(20\) tops with exact shares, \(\tfrac1{N_T}\sum_\tau\psi(0,0,\tau)\) is \(1\) for the trivial character and \(0.1=\tfrac1{3o+1}\) for \(\psi_0,\psi_0^2\). With the actual \(G^\Psi\) (compatible \(\ell\)) at \(x=10^5\), the combination \(\sum_{\Psi_0}\psi(1,0,0)\tfrac{S_\psi}{N_T}G_\psi(x)\) of Step 4 and \(\sum_{\xi\in\langle\psi_0\rangle}c_\xi\bigl(G_\xi+G_{\xi(\cdot/q)}-G_{\xi(\cdot/d)}-G_{\xi(\cdot/qd)}\bigr)(x)\) both equal \(-419.698559\), with kept part \(G_{\operatorname{cyc}\psi_0}(10^5)=8.668\). On the host of \(\zeta\) the same combination is \(-214.349362\), and \(G(10^5)=3.671\).

## Role in this problem

The core inequality is the step of [the assembly](#/book/part-assembly) that turns the bounds of the chain into the bound at a point needed by the Landau criterion ([[window-inequality-at-point]], [[main-theorem-analytic]]). Its proof is orthogonality on a finite abelian group plus elementary analysis and is given here in full; the balance identity, the shares and the Fourier dictionary are proved in full as well ([[balance-identity]], [[kept-and-bounded-characters]], [[fourier-dictionary]]). Its input is the gap bound at every translate, which the accounting gives when the seven inequalities hold for the actual lattices; the seven inequalities and (V) are claims of the route in the parts on the geometric core, and hypotheses here. The identification (W) of the kernels in [[column-chain]] is not among them: the route does not assume it, and it is needed only to read the columns as iterated theta lifts.

The average over translates removes the characters non-trivial on \(A_0\): there are \(4n-4o\) of them, and none of them comes with any control of \(G_\psi(x)\). Among the remaining \(4o\) characters, the shares of the tops give the kept characters the positive weight \(\tfrac1{3o+1}\), and the bounded characters need only the square-root bounds of the host conditions.

## Sources

- paper-adriazola-route §7.2 Theorem 7.2 and its proof (the theorem), §7.4 Proposition 7.4 and Corollary 7.5 (the shares \(\tfrac{10}{13}\) and \(\tfrac3{13}\) of Corollary 1), §7.1 Proposition 7.1 (the quadratic case), last paragraphs of §7.4 ((R) holds for large \(x\) in the setting of the formalization).
- paper-jaswal-zenodo §3.5, §3.7 Proposition 3.4.
- paper-kramer-unpacking §§10.1–10.3.
- paper-zhang-ihes §6.
- Rosser–Schoenfeld 1962: \(\psi(y)<1.04\,y\).
- alpoge-lean-archive: `Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/ChCore.lean` (`Deduction.ch_core`; Step 3 is `CharacterBalanceMoves.sum_Th`, Steps 1 and 2 are `th_le`, Step 4 is `one_char`, and Lemma 2 is used in `move`); `Formalism/SizeWindowBrackets/GrowthBoundGivesRiemannHypothesis.lean` (`LipW`, `DerivInt`, `DerivIntAll`, `ThinScales`); `Development/AutomorphicArithmetic/DedekindLFunctions/SplitInertia.lean` (`PsiA`, `GmA`, `SigA`, `CharsA`); `Development/AutomorphicArithmetic/PrimitiveCosets/CoreGm.lean` (`UpperTheory.Comparison₂.core_gm`, Corollary 2).
