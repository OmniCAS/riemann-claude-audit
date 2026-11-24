## Definition

[[core-inequality|The core inequality]] splits the places of the average over translates into thick and thin ones: the thick places have nodes close to \(b\) and carry the combination of characters to be read off; the thin places have very small nodes, test primes at enormous scales, and only their contribution has to be shown negligible. This page states the conditions that the nodes and the parameters must satisfy, constructs nodes satisfying them, and explains why the parameters must be so extreme.

Notation as on [[good-host-conditions]]: \(b=e^{x^\varepsilon}\), \(a=xb\), \(X'=\exp(x^{\varepsilon/3})\), \(b'=a/X'\) and \(f=2n\); \(w(u_0,j,\rho)\) is the node of the \(j\)-th lift at the place \(\rho\in\Phi\) for the translate \(u_0\); the thick places are \((0,1,s+u_0)\) with \(s\in T_2\).

Definition (conditions on the nodes and parameters). Let \(x\ge3\), \(\eta',\theta\ge0\) and \(X',b'>0\).

(N1) Weights of the tops: \(|a_\tau/b-x|\le1\) for \(\tau\in T\).

(N2) Thick nodes: \(b\le w(u_0,j,\rho)\le b+\eta'\) for \(\rho\) thick with respect to \(u_0\).

(N3) Thin nodes: \(0<w(u_0,j,\rho)\le2b'\) for the other \(\rho\in\Phi\), and \(b'X'\le xb\).

(CW) Cost windows: \(2f(x+1)\theta\le\dfrac1x\) and \(6f(x+1)\eta'\le\dfrac bx\).

(TS) Thin scale: \(|G^\Psi(\psi,y)|\le\theta y\) for every character \(\psi\) of \(\mathcal G\), the trivial one included, and every \(y\ge X'/3\) ([[real-box-thin-scale]]).

(RS) Size of the rest: \(a\le2xb\), \(N_T\ge\tfrac12x^{-\varepsilon/8}n\), \(|T_2|\ge x^{-\varepsilon}n\), \(m\ge x^{1/2-\varepsilon}\) and \(k\le n^2x^{1/2-\varepsilon}\).

(SW) Size windows: (RS) together with \(|T_2|\le n\), \(m\le x^{1/2+\varepsilon/2}\), \(xm\le k\) and \(x^{3\varepsilon/8}\ge26\); these are exactly the hypotheses of Proposition 2 of [[three-error-shapes]].

In the formalization the upper bound for the thick nodes is written \(b+\eta+1\), that is \(\eta'=\eta+1\).

## Statement

Proposition 1 (the nodes). Let \(0<\varepsilon<\tfrac1{52}\) and \(c_h\ge0\). There is \(x_0\) such that for \(x\ge x_0\), positive integers \(n\le2x^{9/4}\), \(m\le2\sqrt x\), \(W\le32n^2\), \(h_0=2\lceil x^{c_h}\rceil\), an integer \(b_1\) and \(w_j=b_1+(j+\tfrac12)h_0\) (\(0\le j<m\)):

(i) if \(\lceil b\rceil\le b_1<\lceil b\rceil+W\), then \(b\le w_j\le b+\eta'\) with \(\eta'=W+mh_0\), and \(\eta'\le b\), \(6f(x+1)\eta'\le b/x\);

(ii) if \(b_1=\lceil b'/(xn)\rceil\), or \(b'\le b_1-\lfloor b'/x\rfloor\le\tfrac54b'\), then \(0<w_j\le2b'\);

(iii) if \(a\le a_\tau\le a+a/(kx^{13})\) with \(k\ge1\), then \(|a_\tau/b-x|\le1\);

(iv) \(b'X'=xb\), and \(\theta=\exp(-x^{\varepsilon/8})\) satisfies \(2f(x+1)\theta\le1/x\).

Proposition 2 (the sizes of the parameters). (a) (CW) forces \(\theta\le\dfrac1{2fx(x+1)}<\tfrac14x^{-4-8\varepsilon}\), and keeps the relative deviation of the thick nodes from \(b\) below \(\tfrac1{12}x^{-4-8\varepsilon}\).

(b) Let \(\chi\) have conductor \(Q\), and suppose \(L(s,\chi)\) has no exceptional zero in the classical zero-free region. Estimating \(\widehat G_\chi(y)\) by the classical zero-free region, a sufficient condition for \(|\widehat G_\chi(y)|\le\theta y\) on \(y\ge X'/3\) is \(\log X'\ge C\bigl(\log Q\cdot\log\tfrac1\theta+\log^2\tfrac1\theta\bigr)\). The characters of the host have \(\log Q\le2x^{\varepsilon/5}\log^2x\); every \(\theta\) allowed by (a) has \(\log\frac1\theta\ge(4+8\varepsilon)\log x\), and even at this size (\(\log\frac1\theta\asymp\log x\)) the condition asks for \(\log X'\gtrsim x^{\varepsilon/5}\log^3x\).

(c) The route takes \(\theta=\exp(-c_6x^{\varepsilon/8})\) and \(X'=\exp(x^{\varepsilon/3})\). The condition of (b) then reads \(x^{\varepsilon/3}\ge C\bigl(x^{13\varepsilon/40}\log^2x+x^{\varepsilon/4}\bigr)\), which holds for large \(x\), with a margin of \(\tfrac\varepsilon3-\tfrac{13\varepsilon}{40}=\tfrac\varepsilon{120}\) in the exponent.

(d) At thin nodes \(w\ge\lceil b'/(xn)\rceil\) the prime powers tested can be as large as \(a/w\le xnX'=X''\).

## Proof

Proposition 1. \(n,m,h_0,W\) are bounded by powers of \(x\), while \(b,b'\) and \(1/\theta\) grow faster than every power of \(x\); choose \(x_0\) so that the comparisons used below hold. (i) \(w_j\ge\lceil b\rceil\ge b\) and \(w_j\le\lceil b\rceil+W-1+(m-\tfrac12)h_0\le b+W+mh_0\); \(12n(x+1)x\,\eta'\) is bounded by a power of \(x\), hence at most \(b\). (ii) In the first case \(w_j\le b'/(xn)+1+mh_0\le2b'\); in the second, \(b_1\le\tfrac54b'+b'/x\) and \(w_j\le b'(\tfrac54+\tfrac1x)+mh_0\le2b'\); in both cases \(w_j>0\). (iii) \(0\le a_\tau/b-x\le x/(kx^{13})\le1\). (iv) The first claim is the definition of \(b'\), the second holds because \(4n(x+1)x\le\exp(x^{\varepsilon/8})\) for large \(x\).

\(W\) is the number of roots of unity in the host field: \(\mathbb Q(\zeta_W)\subseteq E\), so \(\varphi(W)\le4n\), and \(\varphi(W)\ge\sqrt{W/2}\), hence \(W\le32n^2\).

Proposition 2. (a) Substitute \(f=2n\ge2x^{2+8\varepsilon}\) into (CW).

(b) By Proposition 1(b) of [[smoothed-chebyshev-functions]], \(\widehat G_\chi(y)=-y\sum_{n>y}\Lambda(n)\chi(n)/n-\psi(y,\chi)\), and both terms are controlled by \(\psi(u,\chi)\) for \(u\ge y\) (partial summation). The truncated explicit formula and the zero-free region \(\sigma>1-c/\log(Q(|t|+2))\) ([[zero-free-region-dirichlet]]), with truncation height \(T=\exp(\sqrt{\log u})\), give
\[
\psi(u,\chi)\ll u\exp\Bigl(-\frac{c\log u}{\log Q+\sqrt{\log u}}\Bigr)+u\exp\bigl(-\tfrac12\sqrt{\log u}\bigr).
\]
For the right side to be at most \(\theta u\) it suffices that \(\log u\ge C\log Q\log\frac1\theta\) and \(\sqrt{\log u}\ge C\log\frac1\theta\). With \(\log\frac1\theta\asymp\log x\) (the largest \(\theta\) allowed by (a) is about \(\tfrac14x^{-4-8\varepsilon}\)) this gives \(\log X'\gtrsim x^{\varepsilon/5}\log^3x\) and \(\log X'\gtrsim\log^2x\).

(c) Substitute \(\log\frac1\theta=c_6x^{\varepsilon/8}\): \(\log Q\log\frac1\theta\le2c_6x^{\varepsilon/5+\varepsilon/8}\log^2x=2c_6x^{13\varepsilon/40}\log^2x\) and \(\log^2\frac1\theta=c_6^2x^{\varepsilon/4}\). (CW): Proposition 1 (iv) is written for \(c_6=1\); for every \(c_6>0\) the same argument gives \(4n(x+1)x\le\exp(c_6x^{\varepsilon/8})\) for large \(x\), so the first condition of (CW) holds, and the second does not involve \(\theta\).

(d) \(a/w\le a\,xn/b'=xnX'\).

## Examples

Take \(\varepsilon=\tfrac1{100}\). In (a), \(\theta\) must be below about \(x^{-4.08}\); the route's \(\theta=\exp(-x^{0.00125})\) is \(e^{-17.8}\) at \(x=10^{1000}\) and \(e^{-3.2\times10^{12}}\) at \(x=10^{10^4}\). \(\log X'=x^{1/300}\) is \(2154\) at \(x=10^{1000}\), while \(x^{\varepsilon/5}\log^3x\) in (b) is \(10^2\cdot2302.6^3=1.2\times10^{12}\), so the condition is far from holding; for \(x^{\varepsilon/120}\) to exceed \(\log^2x\), \(\log x\) must reach about \(3\times10^5\). So these conditions hold only for enormous \(x\), which is allowed: every statement is "for \(x\) large enough", and the criterion only needs windows arbitrarily far out.

The scale at the thin places: at \(x=10^{1000}\), \(X''=xnX'\approx10^{3080}\cdot e^{2154}\), about \(10^{4016}\), far beyond \(x\).

## Role in this problem

These conditions are hypotheses of the core inequality: (N1)–(N3) put the sample points \(a_\tau/w\) of the thick places near \(x\), and (CW) makes the errors from the thin places and from moving the thick nodes add up to at most \(2b/x\), which after division by the weight of the thick samples is \(4x^{\varepsilon-1}\), part of the share \(\tfrac3{13}\) of the exponent ledger ([[core-inequality]], [[window-inequality-at-point]]). Proposition 1 shows that such nodes can be chosen; (TS) is guaranteed by the choice of the host ((G4) of [[good-host-conditions]]).

Proposition 2 records the price. The cost windows push \(\theta\) below \(x^{-4-8\varepsilon}\), so the thin-scale condition asks, for every character of the host including the trivial one, for an estimate of prime number theorem type with a tiny relative error above \(\exp(x^{\varepsilon/3})\); the size of the conductor \(Q_Sqd\) leaves the classical method a margin of only \(\tfrac\varepsilon{120}\) in the exponent. On the other side, the thin places test prime powers up to \(X''\): the local excess in the accounting includes these places, and the loss bound (A1) has to hold for them ([[seven-inequalities]]). Whether actual lattices can meet these extreme parameters together with the size of the rest, the error windows and the slope hypotheses is a question for the geometric core; only the arithmetic compatibility is checked here {{status:unverified}}.

## Sources

- paper-adriazola-route §9.1 (the scale: \(b\), \(a\), \(X'\), \(b'\), \(\delta_1\), and \(\theta=\exp(-cx^{\varepsilon/8})\)), §9.2 Proposition 9.2 with its proof and the remarks after it (\(W\le32n^2\), the places of the tops), §7.2 (the hypotheses on the nodes in the theorem), §7.1 (thick and thin nodes in `GrowthInequalityForm`).
- paper-jaswal-zenodo §3.7.
- Davenport 2000: zero-free regions and the prime number theorem in arithmetic progressions.
- alpoge-lean-archive: `Development/AutomorphicArithmetic/DedekindLFunctions/SplitInertia.lean` (`SizesA`, that is (N1)–(N3)); `Formalism/SizeWindowBrackets/SChain.lean` (`CostWindows`, `RestSize`); `Formalism/SizeWindowBrackets/GrowthBoundGivesRiemannHypothesis.lean` (`ThinScales`); `Formalism/SharpRestriction/GlobalSchurBounds/QuadraticLogDerivCongr.lean` (`Nodes_at`, Proposition 1).
