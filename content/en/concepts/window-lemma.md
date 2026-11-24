## Statement

Lemma 1 (exceptional twists). Let \(\ell\) be a prime, \(K\supseteq\mathbb Q_\ell\) a field with a non-archimedean absolute value \(|\cdot|\) extending that of \(\mathbb Q_\ell\), \(s_1,\dots,s_r\in K\), \(Z\ge1\) an integer and \(B=\lfloor\log_\ell Z\rfloor\). Put
\[
\mathrm{Exc}=\{1\le i\le Z:\ |s_j-i|<\ell^{-B}\ \text{for some}\ j\}.
\]
Then \(\#\mathrm{Exc}\le r\), and every \(1\le i\le Z\) with \(i\notin\mathrm{Exc}\) satisfies \(|s_j-i|\ge\ell^{-B}\) for all \(j\).

Lemma 2 (the window lemma). Let \(R\ge0\) be an integer, \(0<\eta\le C\), \(X>1\), \(\mathrm{Exc}\) a set of at most \(R\) positive integers, and
\[
J=2^{R+2}(C/\eta)^R .
\]
Then there is \(Y\) with \(X^{1/J}\le Y\) and \(Y^2\le X\) such that for every \(x\in[Y,Y^2]\) and every \(i\in\mathrm{Exc}\): if \(i\le x^C\), then \(i\le x^\eta\).

## Proof

Lemma 1. The second sentence is the definition of \(\mathrm{Exc}\). For fixed \(j\), if two distinct integers \(1\le a,b\le Z\) both satisfy \(|s_j-a|<\ell^{-B}\) and \(|s_j-b|<\ell^{-B}\), the ultrametric inequality gives \(|a-b|<\ell^{-B}\), that is, \(\ell^{B+1}\mid a-b\); but \(0<|a-b|<Z<\ell^{B+1}\), a contradiction. So each \(s_j\) contributes at most one element, and \(\#\mathrm{Exc}\le r\).

Lemma 2. Put \(L=\log X\), \(\beta=C/\eta\ge1\) and \(u_j=\tfrac L2(2\beta)^{-j}\) for \(0\le j\le R\). If \(x\in[e^{u_j},e^{2u_j}]\) and \(x^\eta<i\le x^C\), then \(\log i\in(\eta u_j,\,2Cu_j]\). The intervals \(I_j=(\eta u_j,2Cu_j]\) are pairwise disjoint, because \(2Cu_{j+1}=2Cu_j/(2\beta)=\eta u_j\). At most \(R\) of the \(R+1\) intervals contain some \(\log i\) with \(i\in\mathrm{Exc}\), so some \(I_j\) contains none; take \(Y=e^{u_j}\). Then for \(x\in[Y,Y^2]\) no \(i\in\mathrm{Exc}\) satisfies \(x^\eta<i\le x^C\), which is the conclusion. Finally \(Y^2=e^{2u_j}\le e^L=X\), and
\[
u_j\ge u_R=\frac L{2(2\beta)^R}=\frac L{2^{R+1}\beta^R}\ge\frac LJ ,
\]
so \(Y\ge X^{1/J}\). (The proof gives the constant \(2^{R+1}(C/\eta)^R\), half the \(J\) of the statement.)

## Intuition

On the logarithmic scale \(u=\log x\), an exceptional twist \(i\) does harm only for \(u\in[\log i/C,\log i/\eta)\): for smaller \(u\), \(i\) is beyond the range \(x^C\) of the twists in use, and for larger \(u\), \(i\le x^\eta\) and the coarse bound handles it. Each exceptional twist forbids an interval of ratio \(C/\eta\); dividing the scales into \(R+1\) blocks of ratio \(2C/\eta\), the pigeonhole principle gives a block untouched by all exceptional twists, and the window \([Y,Y^2]\) is taken in it. The price is that \(J\) grows exponentially with \(R\), and the window occupies only a small part of \([X^{1/J},X]\).

## Examples

Take \(R=1\), \(C=401\), \(\eta=\tfrac1{100}\), so \(J=8\cdot40100=320800\), and let \(\log X=10^7\). If the single exceptional twist has \(\log i=1000\), the forbidden range is \(u\in[2.49,10^5)\); the first block, \(u_0=5\times10^6\), already avoids it, and \(Y=e^{5\times10^6}\), \(Y^2=X\). If \(\log i=10^7\), the forbidden range is \(u\in[24938,10^9)\) and contains the first block; the second block, \(u_1=5\times10^6/80200=62.3\), avoids it, and \(Y=e^{62.3}\ge X^{1/J}=e^{31.2}\).

An instance of exceptional twists. Over \(\mathbb Q\), for \(\ell=37\) and \(i\equiv31\pmod{36}\), the length of \(\text{Ш}^1_{37}(\mathbb Q,i)\) (by the Mazur–Wiles theorem, the \(37\)-adic valuation of the numerator of \(B_{i+1}/(i+1)\)) fits the shape \(1+v_{37}(i-s)\) with a centre \(s\in\mathbb Z_{37}\), \(s\equiv24\pmod{37}\): among \(i\le2659\) the length is \(2\) only for \(i\equiv283\pmod{1332}\) and \(1\) otherwise ([computations](#/computations?at=sha-bernoulli)). With \(Z=2659\), \(B=\lfloor\log_{37}2659\rfloor=2\), an exceptional twist must satisfy \(v_{37}(i-s)\ge3\), and there is at most one.

## Role in this problem

These two lemmas produce the windows of the \(\text{Ш}\) window bound (V) ([[sha-window-bound-v]]). In the proof of the window theorem \((\mathrm{Win})\) ([[window-theorem-w]]), the Iwasawa bound \((\mathrm{Iw})\) gives at most \(R_\ell\) centres for \(\ell=2\) and for each of finitely many small primes; Lemma 1, with \(Z=\lfloor X^C\rfloor\) and \(C=401\), turns them into at most \(R=\sum R_\ell\) exceptional twists; Lemma 2 with \(\eta=\varepsilon/(2C_K)\) chooses a window on which every exceptional twist is at most \(x^\eta\), so that effective finiteness (K) can handle them ([[effective-finiteness-k]]). \(J\) depends only on \(R\), \(C\) and \(\eta\); this is why the number of centres must not depend on the auxiliary primes, which grow with \(X\). This choice is how the analogy with “a pigeonhole on \(\mathbb F_{q^n}/\mathbb F_q\)” is realised on the route; it does not use Behrend's construction, which the route uses to choose the thick set over the host field ([[behrend-construction]]).

## Sources

- paper-naskrecki-guide §6 (exceptional twists: two exceptional twists at the same centre differ by a multiple of \(\ell^{k+1}\); the interval lemma with \(J=4(2B)^R\)); paper-zhang-ihes §5.5 (Lemma 5.5 and its proof with \(R+1\) disjoint intervals); paper-rubinstein-zeta §III.9.4 (“The window”: reading of the exceptional centres and the window).
- alpoge-remark, items 11 and 19 of the timeline and footnote 7.
- alpoge-lean-archive: `src/Development/AutomorphicArithmetic/AutomorphicVarieties/LayeredIsomorphisms/Exc.lean` (`UpperTheory.V.Win.exc`); `src/Development/AutomorphicArithmetic/AutomorphicVarieties/LayeredIsomorphisms/Near1.lean` (`near1`); `src/Development/AutomorphicArithmetic/AutomorphicVarieties/LayeredIsomorphisms/Window1.lean` (`UpperTheory.V.Win.window1`, a proof by induction on \(R\)); `src/Development/AutomorphicArithmetic/AutomorphicVarieties/LayeredIsomorphisms/Window.lean` (`UpperTheory.V.Win.window`); `src/Development/AutomorphicArithmetic/AutomorphicVarieties/LayeredIsomorphisms/SecondBound.lean` (`FirstBound`, `Good`).
