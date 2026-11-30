The route does not work with zeros directly. It aims to prove a one-sided upper bound for a smoothed sum over primes, and only on sparse windows. This page gives the shape of that bound, the criterion that turns it into a zero-free region, and the reasons why a one-sided bound on windows is enough.

## Smoothed Chebyshev functions and Mellin transforms

For \(x\ge1\) and a non-principal Dirichlet character \(\chi\) put
\[
G(x)=\sum_{n\le x}\Lambda(n)\Bigl(\frac xn-1\Bigr)-x\log x+(1+\gamma)x,\qquad
G_\chi(x)=\sum_{n\le x}\Lambda(n)\operatorname{Re}\chi(n)\Bigl(\frac xn-1\Bigr)+\operatorname{Re}\frac{L'}{L}(1,\chi)\,x .
\]
So \(G(x)=x\int_1^x(\psi(t)-t)t^{-2}\,dt+(1+\gamma)x\) is the Chebyshev error integrated once, and the linear terms are chosen so that the Mellin transforms are holomorphic at \(s=1\). For \(\operatorname{Re}s>1\),
\[
\int_1^\infty G(x)x^{-s-1}\,dx=-\frac{\zeta'}{\zeta}(s)\frac1{s(s-1)}-\frac1{(s-1)^2}+\frac{1+\gamma}{s-1},
\]
and \(\int_1^\infty G_\chi(x)x^{-s-1}\,dx=\tfrac12\bigl(F_\chi(s)+F_{\bar\chi}(s)\bigr)\) with
\[
F_\chi(s)=-\frac{L'}{L}(s,\chi)\frac1{s(s-1)}+\frac{L'}{L}(1,\chi)\frac1{s-1}.
\]
These continue meromorphically to \(\mathbb C\). In \(\operatorname{Re}s>0\) their poles are simple, at the zeros \(\rho\), with residue \(-m(\rho)/(\rho(\rho-1))=m(\rho)/(\rho(1-\rho))\) {{status:classical}}. Under the Riemann Hypothesis the explicit formula gives \(G(x)=O(x^{1/2})\). The route claims bounds of this kind only from above, and only on sparse windows.

## A one-sided bound on windows

Definition (pole datum). A triple \((H,A,Z)\) is a pole datum if \(H\colon[1,\infty)\to\mathbb R\) is measurable with \(|H(x)|\le Bx^2\) for some constant \(B\); \(Z\subset\{\operatorname{Re}s>0\}\) has no accumulation point in \(\{\operatorname{Re}s>0\}\); \(A\) is holomorphic on \(\{\operatorname{Re}s>0\}\setminus Z\) with \(A(s)=\int_1^\infty H(x)x^{-s-1}\,dx\) for \(\operatorname{Re}s>2\); and every \(\rho\in Z\) is a simple pole of \(A\) with residue \(c_\rho\neq0\), and \(c_\rho>0\) when \(\rho\) is real.

Definition (integrated window hypothesis). Let \(0<\theta<1\) and \(\lambda>1\). \(H\) satisfies \((\mathrm{IW})_{\theta,\lambda}\) if for every \(\eta>0\) and every \(Y_0\) there are \(Y\ge Y_0\) and a measurable \(R\colon[Y,Y^\lambda]\to[0,\infty)\) with \(H\le R\) on \([Y,Y^\lambda]\) and
\[
\int_Y^{Y^\lambda}R(x)\,x^{-\theta-1}\,dx\le Y^\eta .
\]

Theorem (one-sided bound on windows). If \((H,A,Z)\) is a pole datum and \(H\) satisfies \((\mathrm{IW})_{\theta,\lambda}\), then \(\operatorname{Re}\rho\le\theta\) for every \(\rho\in Z\) {{status:reconstruction}}.

A pointwise bound on windows is a special case: if \(H(x)\le Cx^\theta\) on all of \([Y,Y^\lambda]\) for arbitrarily large \(Y\), take \(R(x)=|C|x^\theta\); the integral is \(|C|(\lambda-1)\log Y\), at most \(Y^\eta\) for large \(Y\). The integrated form allows losses of size \(Y^{o(1)}\) on a window, and it is the quantity the proof actually uses.

The design of the proof is as follows. Put \(u=\log x\), \(g(u)=H(e^u)\), \(U=\log Y\) and \(\lambda=1+\delta\). For \(\operatorname{Re}s>2\),
\[
T_k(s):=\frac{(-1)^k}{k!}A^{(k)}(s)=\int_0^\infty g(u)\,\frac{u^k}{k!}\,e^{-su}\,du .
\]

1. One-sidedness enters at one place only. For real \(\sigma>2\) and real \(t\),
\[
|T_k(\sigma+it)|+T_k(\sigma)\le2\int_0^\infty g_+(u)\,\frac{u^k}{k!}\,e^{-\sigma u}\,du ,
\]
and the right side involves only the positive part of \(g\).
2. One high Taylor coefficient sees one logarithmic window. The kernel \(u^ke^{-\sigma u}/k!\) is \(\sigma^{-k-1}\) times a Gamma density with mean \((k+1)/\sigma\) and relative width about \(k^{-1/2}\). With \(k=\lceil(1+\tfrac\delta2)\sigma U\rceil\) it is centred at the middle of \([U,\lambda U]\). On the window, \(g_+\le R(e^u)\) gives \((\sigma-\theta)^{-k}e^{\eta U}\); outside it, \(|g(u)|\le Be^{2u}\) alone gives \(BC_1\sigma^{-k}\), where \(\sigma\) is a large constant depending only on \(\delta\). So for the arbitrarily large \(U\) supplied by \((\mathrm{IW})\) and every real \(t\),
\[
|T_k(\sigma+it)|+T_k(\sigma)\le C_2\,e^{\eta U}(\sigma-\theta)^{-k}.\qquad(\star)
\]
3. Suppose \(\rho_0\in Z\) has \(\operatorname{Re}\rho_0>\theta\), and let \(D\le\sigma-\theta\) be the distance from \(\sigma\) to the poles in the closed disc \(\bar B(\sigma,\sigma-\theta)\). If every pole has real part at most \(\sigma-D\), the nearest pole is the real point \(\beta=\sigma-D>\theta\), and Cauchy's estimate gives \(T_k(\sigma)\ge c_\beta D^{-k-1}-Md'^{-k}\) with \(d'>D\), contradicting \((\star)\); this step uses \(c_\beta>0\). Otherwise some pole has real part greater than \(\sigma-D\); move vertically to \(z=\sigma+i\gamma\) so that the pole \(\rho\) nearest to \(z\) is unique, at distance \(d<D\). Since \(A\) is holomorphic on \(B(\sigma,D)\), \(T_k(\sigma)=O(d'^{-k})\), so \((\star)\) with \(t=\gamma\) bounds \(|T_k(z)|\), while the principal part gives \(|T_k(z)|\ge|c_\rho|d^{-k-1}-Md'^{-k}\). Again a contradiction, and no sign of the residue is needed.
4. In both cases the contradiction uses only \(e^{\eta U}\le(d'/d)^{k/2}\); since \(k\ge U\), it suffices that \(\eta\le\tfrac12\log(d'/d)\). Since \(\eta\) is chosen after the pole, the integrated window hypothesis must hold for every \(\eta>0\).

A second proof expands at a large real \(\sigma_1\) whose nearest poles are a single real pole or a conjugate pair. For a pair, the main term of the \(k\)-th coefficient is \(2|R_1|r^{-k-1}\cos(\alpha+(k+1)\varphi)\) with \(0<\varphi<\pi/2\); the angle advances by \(\varphi<2\pi/3\) at each step, so every block of \(\lceil2\pi/\varphi\rceil\) consecutive \(k\) contains one with cosine at least \(\tfrac12\). This proof assumes \(|H(x)|\le Bx\) and needs \(Z\) to be closed under conjugation.

The positivity of residues at real poles cannot be dropped: the transform of \(H(x)=-x^{0.8}\) is \(-1/(s-0.8)\), with residue \(-1\) at \(0.8\), while \(H\le0\le x^\theta\) everywhere.

## Positive combinations

A character family \(\mathcal F\) consists of finitely many admissible characters \(\chi_i\) (the trivial character modulo \(1\), or non-principal characters) with weights \(a_i>0\); put \(G_{\mathcal F}=\sum_ia_iG_{\chi_i}\), the trivial character giving \(G\).

Theorem (windowed Landau criterion). Let \(0<\theta<1\) and \(\lambda>1\). If \(G_{\mathcal F}(x)\le Cx^\theta\) for all \(x\in[Y,Y^\lambda]\) for arbitrarily large \(Y\), or more generally if \(G_{\mathcal F}\) satisfies \((\mathrm{IW})_{\theta,\lambda}\), then every \(L(s,\chi_i)\) is non-zero in \(\operatorname{Re}s>\theta\); for the trivial character, \(\zeta(s)\neq0\) for \(s\neq1\) {{status:reconstruction}}.

Proof: \(H=G_{\mathcal F}\) satisfies \(|H(x)|\le Bx^2\). The poles of its transform are the zeros of the \(L\)-functions of the family and their conjugates, and the residue at a zero \(\rho\) is
\[
c_\rho=\frac{S_\rho}{\rho(1-\rho)},\qquad S_\rho=\sum_ia_i\cdot\tfrac12\bigl(m_{\chi_i}(\rho)+m_{\bar\chi_i}(\rho)\bigr)>0 .
\]
The \(L\)-functions do not vanish on \(\operatorname{Re}s\ge1\), so real zeros lie in \((0,1)\), where \(\rho(1-\rho)>0\) and hence \(c_\rho>0\). Thus \((H,A,Z)\) is a pole datum, and the theorem above gives \(\operatorname{Re}\rho\le\theta\).

## Why one side is enough

A zero \(\rho\) to the right of \(\theta\) produces oscillation of size \(x^{\operatorname{Re}\rho}\) in both directions. An upper bound alone cannot be defeated by cancellation between zeros, because in a positive combination the residues of shared zeros add with non-negative multiplicities. At real zeros the sign of the residue, \(-1/(\rho(\rho-1))>0\), is the dangerous one, and it is exactly the sign that the criterion assumes; so a possible Siegel zero needs no separate treatment. A difference \(G-G_\chi\), which is what a single inert-prime computation produces ([the new integer](#/expert-integer)), can have a negative residue at a real zero, and real zeros would have to be excluded separately. This is why the route works with positive combinations.

## Why windows are enough

One high Taylor coefficient of the Mellin transform at a real point sees the function on a single logarithmic window, and its size is governed by the nearest singularity. So once \(Y\) is large enough, one window \([Y,Y^\lambda]\) already contradicts a zero. The route needs this, because its arithmetic data exist only at scales \(x\) in windows \([Y,Y^{3/2}]\) ([the inputs that control the losses](#/expert-inputs)). Intervals \([Y,cY]\) of fixed ratio are not enough: \(H(x)=x^{0.8}\cos(\log x)\) is at most \(x^{0.6}\) on every interval where \(\cos(\log x)\le0\), yet its transform has poles at \(0.8\pm i\); a window of exponent \(\tfrac32\) has logarithmic length \(\tfrac12\log Y\), which tends to infinity, so it eventually contains points where \(\cos(\log x)=1\).

## What remains to prove

Let \(\psi\) be primitive of order \(o\), and let \(K_\psi\) be the set of primitive characters inducing the powers \(\psi^j\), \(0\le j<o\). The function of its cyclotomic level is
\[
G_{\operatorname{cyc}\psi}=G+\frac1{3o+1}\sum_{1\neq\xi\in K_\psi}G_\xi .
\]
The weight \(\frac1{3o+1}\) is what averaging over the characters of a host field produces ([the inputs that control the losses](#/expert-inputs)).

Statement (window inequality). For every primitive \(\psi\) and every sufficiently small \(\varepsilon>0\) (the construction takes \(0<\varepsilon<\tfrac1{52}\)) there is a set of scales \(W_\varepsilon\) with windows of exponent \(\tfrac32\), that is, containing some \([Y,Y^{3/2}]\) with \(Y\) arbitrarily large, such that \(G_{\operatorname{cyc}\psi}(x)\le x^{1/2+9\varepsilon}\) for all sufficiently large \(x\in W_\varepsilon\) {{status:statement}}.

In the code the exponent is \(\tfrac12+(e_D+e_L+7)\varepsilon\) with \(e_D=2\) and \(e_L=0\), and the proof has two halves: a conditional form on the windows of any family of data satisfying the host conditions and the tied-chain condition, and the existence of such a family. By the criterion for positive combinations (with \(\theta=\tfrac12+9\varepsilon\), then \(\varepsilon\to0\)), the window inequality for every \(\psi\) gives (ZF), since \(\psi\in K_\psi\); the non-vanishing of the extra Euler factors gives (ZF*); and the endgame derives the final theorems from (ZF*). So the route's claim of the Riemann Hypothesis and of the generalised Riemann Hypothesis rests entirely on the window inequality.

## Where this is in the book

- [Smoothed Chebyshev functions](#/book/s-chebyshev): [[smoothed-chebyshev-functions]], [[mellin-transform-chebyshev]].
- [The windowed Landau criterion](#/book/s-landau): [[windows-of-exponent]]; [[windowed-landau-pole-data]], with all the constants and both proofs; [[windowed-landau-criterion]], with the criterion for positive combinations and its variants.
- [The cyclotomic level and the window inequality](#/book/s-reduction): [[level]], [[main-theorem-analytic]], [[window-inequality]].
- [The endgame](#/book/s-endgame): [[zf-statement]], [[endgame-reduction]].

## Sources

- Landau 1905 (the singularity theorem for Dirichlet integrals with coefficients of fixed sign).
- Main-line paper (paper-adriazola-route) §2.1 (\(G\), \(G_\chi\) and their Mellin transforms), §2.3 (Theorem 2.4, the second proof above), §2.4 (Corollary 2.5, positive combinations).
- Attribution note (paper-zhang-ihes) §0 and §2, Proposition 2.1 and Lemma 2.2 (the criterion placed in the tradition of Landau, Guinand, Turán and Weil; the tail lemma, with the same choice \(k\approx(1+\delta/2)\sigma U\)).
- Zeta-case guide (paper-rubinstein-zeta) Part II §1 (the positive-part inequality and the crude bound \(|g(u)|\ll e^{2u}\)).
- Code-map guide (paper-jaswal-zenodo) §3.3 and Theorem 3.2 (the steps of the formal proof of the windowed criterion); Theorem 3.5 and §3.9 (\(e_D=2\), \(e_L=0\), exponent \(\tfrac12+9\varepsilon\)).
- Long exposition (paper-kramer-unpacking) §§2.3–2.7.
- Archive (alpoge-lean-archive), directory `Development/AutomorphicArithmetic/DedekindLFunctions/`: `LandauTheorems/landauWindow.lean` (`landau_window`), `LandauZeroFreeCriterion.lean` (`PoleData`, `WindowHypU`), `CharFamily.lean` (`CharFamily`, `WindowHyp`), `LandauTheorems/ZeroFreeOfRpowWindow.lean` (`zeroFree_of_rpow_window`).
- The criterion is stated here in the integrated window form of the code, with the a priori growth bound \(|H(x)|\le Bx^2\), as in the text's [[windowed-landau-pole-data]]. The second proof above is the form of Theorem 2.4 of the main-line paper: it assumes the stronger growth bound \(|H(x)|\le Bx\) and uses a pointwise bound \(H(x)\le Cx^\theta\) on the windows.
