## Statement

Let \(\psi\) be a primitive character and \(C_t=401\). Consider the following three statements (notation as on [[sha-window-bound-v]], [[window-theorem-w]], [[minus-part-bound-m]]).

\((\mathrm{Win})\) The window theorem: for admissible \((e,t)\) and pairs of primes \((q,d)\) satisfying its conditions there is \(Y\in[X^{1/J},X^{1/2}]\) such that for \(x\in[Y,Y^2]\), \(\sum_{i<t(x)}h_2(E,i)\le\exp(x^{4\varepsilon/5})\), and the primes of \(B_\psi\) have the same bound on fixed layers.

\((\mathrm M^-)\) The minus-part bound: \(\sum_{\ell\ne2}\log\ell\sum_{1\le i<t}h^-_\ell(E,i)\le\beta^-(E,t)=3[E:\mathbb Q]t^2\log(tN_E)+C\sum_{2\ne\ell\mid o}\ell[E:\mathbb Q]^2t^2\log^2(t\ell N_E)\).

(P) The plus-part bound: there are \(C\) and two primes such that for every window given by \((\mathrm{Win})\), with \(q,d\) larger than \(2X^{401}+1\) and than certain numbers depending only on \(\psi\), for \(x\in[Y,Y^2]\) and the \(\chi\)-field \(E\),
\[
\sum_{\ell\ne2}\log\ell\sum_{1\le i<t(x)}h^+_\ell(E,i)\le(N_Et(x))^C+C\exp(x^{4\varepsilon/5}).
\]

Proposition (the assembly). \((\mathrm{Win})\), \((\mathrm M^-)\) and (P) imply \((\mathrm V)_\psi\).

## Proof

A complete proof, using only elementary estimates {{status:paper}}. Fix \(0<\varepsilon<\tfrac1{52}\) and \(e\) with the exponent condition \(x^{2+8\varepsilon}\le2^{e(x)}\le2x^{2+8\varepsilon}\), and let \(t(x)=\lfloor x^{401}\rfloor\).

Step 1, admissibility. For \(x\ge2\): \(2^{e(x)}\ge x^2\ge4\), so \(e(x)\ge2\); \(2^{e(x)}\le2x^{2+8\varepsilon}\le x\cdot x^3=x^4\) (as \(2+8\varepsilon<3\) and \(x\ge2\)); and \(2\le t(x)\le x^{401}\). So \((e,t)\) satisfies the conditions of \((\mathrm{Win})\) with \(A_1=4\).

Step 2, choosing \(J\) and the thresholds. Take \(J\) from \((\mathrm{Win})\) and (P), and put \(J'=\max(J,1)\). Let \((q,d)\) be a window pair at the scale \(Y_0=X^{1/J'}\): \(\tfrac12Y_0^{\varepsilon/5}<\log q\le Y_0^{\varepsilon/5}\) and \(\log d\le Y_0^{\varepsilon/5}\log^2Y_0\). Then \(q,d>\exp(\tfrac12X^{\varepsilon/(5J')})\), which for large \(X\) exceeds \(2X^{401}+1\), the numbers of (P) depending only on \(\psi\), and the conductor of \(\psi\) (so \((q,d)\) is prime to the conductor); and \(\log(qd)\le2Y_0^{\varepsilon/5}\log^2Y_0\le Y_0^{\varepsilon/4}=X^{\varepsilon/(4J')}\le X^{\varepsilon/(4J)}\). So the conditions of \((\mathrm{Win})\) and (P) hold, and \((\mathrm{Win})\) gives \(Y\) with \(X^{1/J}\le Y\) and \(Y^2\le X\), while \(X^{1/J'}\le X^{1/J}\) (\(J'\ge J\)).

Step 3, combining on the window. Let \(x\in[Y,Y^2]\) and \(E=E_{\psi,e(x),q,d}\). \(E\) is a CM field. Its conductor satisfies \(N_E\le2^{e+2}Mqd\), so \(\log(N_Et)\le\log(8M)+(2+8\varepsilon)\log x+401\log x+\log(qd)\); since \(\log(qd)\le x^{\varepsilon/4}\) (because \(x\ge Y\ge X^{1/J'}\)), for large \(x\) we get \(u:=\log(N_Et)\le2x^{\varepsilon/4}\). Moreover \([E:\mathbb Q]\le N_E\), so \([E:\mathbb Q]t^2\le(N_Et)^2=\exp(2u)\), and \(o\) is fixed; hence
\[
\beta^-(E,t)\le3u\exp(2u)+Co^2\exp(2u)(u+\log o)^2\le K\exp(8x^{\varepsilon/4}),
\]
with \(K\) depending only on \(\psi\). By the sign split ([[sign-decomposition]], Corollary 3),
\[
\sum_\ell\log\ell\sum_{i<t}h_\ell(E,i)\le\log2\cdot\exp(x^{4\varepsilon/5})+K\exp(8x^{\varepsilon/4})+\bigl(\exp(2Cx^{\varepsilon/4})+C\exp(x^{4\varepsilon/5})\bigr).
\]
Every exponent on the right is a power of \(x\) smaller than \(\varepsilon\) (\(\tfrac45\varepsilon\) and \(\tfrac14\varepsilon\)), so for \(x\ge x_0\) the right side is at most \(\exp(\tfrac12x^\varepsilon)\). Finiteness follows from the finiteness of the three parts.

Step 4. Choose \(X_0\) with \(X_0^{1/J'}\ge x_0\) and such that all the “for large \(X\)” of Step 2 hold. Then \((\mathrm V)_\psi\) holds with \(J'\) and \(X_0\).

## Examples

When the terms fall below \(\sqrt b\). Take \(\varepsilon=\tfrac1{53}\) and ignore constants: for the term of \(\ell=2\), \(\log2\cdot\exp(x^{4\varepsilon/5})\le\exp(x^\varepsilon/2)\) is equivalent to \(x^{4\varepsilon/5}+\log\log2\le\tfrac12x^\varepsilon\), that is \(x^{\varepsilon/5}\gtrsim1.95\), \(\log x\gtrsim177\); the coarse minus term \(\exp(8x^{\varepsilon/4})\) needs \(x^{3\varepsilon/4}\gtrsim16\), that is \(\log x\gtrsim196\); with the polynomial bound \(3[E:\mathbb Q]t^2\log(tN_E)\) for the minus parts instead, the threshold is \(\log x\approx742\) ([computations](#/computations?at=sha-bernoulli)). The threshold for the plus term \(\exp(2Cx^{\varepsilon/4})\) depends on \(C\), for which the code gives no value.

## Role in this problem

This is the last step of the proof of the \(\text{Ш}\) window bound (V) ([[sha-window-bound-v]]). It shows that the real content of (V) lies in the three inputs: the window theorem at \(\ell=2\) and the small primes ([[window-theorem-w]]), the minus parts controlled by Bernoulli numbers ([[minus-part-bound-m]]), and the plus parts controlled by automorphic congruences ([[plus-part-bound-p]]). The plus parts must hold on the same windows chosen by \((\mathrm{Win})\), because at the primes of \(B_\psi\) they use exactly the bounds of \((\mathrm{Win})\) on those layers; this is why the code combines \((\mathrm{Win})\) and (P) into one “joint window” statement. The bound is extremely generous: the largest of the three terms is only \(\exp(O(x^{4\varepsilon/5}))\).

## Sources

- paper-zhang-ihes §5.6 (the assembly: \(\log(N_Eh')\le2x^{\varepsilon/4}\), \([E:\mathbb Q]\le N_E\), the sum of four terms at most \(\exp(\tfrac12x^\varepsilon)\)); paper-jaswal-zenodo §5.2 (the form \((\operatorname{cond}(E)t)^C+C\exp(x^{4\varepsilon/5})\) of the plus part); paper-rubinstein-zeta §III.9.4 (the decomposition and the table).
- alpoge-lean-archive: `src/Development/AutomorphicArithmetic/AutomorphicVarieties/PrimeSetBoundDataOfPrimitiveChar.lean` (`HVAt`, `ThmHV`, `JointWin`, `jointWin_of`, `admitted`, `PrimePair`); `src/Development/AutomorphicArithmetic/AutomorphicVarieties/CMFieldExponentialBounds/AdmissibleOfPageN.lean` (`admissible_of_pageN`, `vwinAt_of_joint`, `vwin_of_joint`); `src/Development/AutomorphicArithmetic/AutomorphicVarieties/CMFieldExponentialBounds/ErrorTermsLeSqrtExpRpow.lean` (`error_terms_le_sqrt_exp_rpow`); `src/Development/AutomorphicArithmetic/AutomorphicVarieties/CMFieldExponentialBounds/LogConductorMulHeightLeOfPageN.lean`; `src/Development/AutomorphicArithmetic/AutomorphicVarieties/HeightAndVanishing/JointWinOfCounts.lean`.
