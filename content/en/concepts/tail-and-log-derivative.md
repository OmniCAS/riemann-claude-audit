## Statement

Let \(\chi\ne1\) be primitive. For \(w\ge1\), the **tail** of the series for \(-\frac{L'}L(1,\chi)\) after \(w\) is
\[
t_\chi(w)=-\frac{L'}L(1,\chi)-\sum_{n\le w}\frac{\Lambda(n)\chi(n)}n=\sum_{n>w}\frac{\Lambda(n)\chi(n)}n .
\]

Proposition 1 (the tail under a box). Let \(\chi\ne1\) be primitive of conductor at most \(Q\), \(Q\ge2\), and suppose \(L(s,\chi)\) has a zero-free box of height \(Q\) ([[good-pair-of-primes]]). Then for \(w\ge2\), \(0<\eta\le1\) and \(0<\delta\le\tfrac1{800}\),
\[
|t_\chi(w)|\le K_\delta\Bigl((\log Q)^2w^{-1/400+\delta}+\frac{w\log Q}{\eta Q}\Bigr)+\frac{2(w\eta+1)\log(2w)}w ,
\]
where \(K_\delta\) depends only on \(\delta\).

Corollary 2. Let \(0<\varepsilon\le1\), \(K\ge1\), \(Z=Y^{400K}\), \(Y\) large, \(\chi\) as in Proposition 1, and \(Y^{\varepsilon/6}\le\log Q\le Y^{\varepsilon/4}\). Then

(a) \(Y^K|t_\chi(Z)|\le Y^\varepsilon\);

(b) \(|\tfrac{L'}L(1,\chi)|\le C\log Y\) with an absolute constant \(C\);

(c) (the constant \(4\)) if moreover \(\varepsilon<\tfrac1{52}\) and \(\log Q\le aY^{\varepsilon/5}(\log Y)^2\) with \(a\ge1\) fixed, then \(|\tfrac{L'}L(1,\chi)|\le4\log Y\) for \(Y\ge Y_0(\varepsilon,a)\).

Corollary 3 (a bound from a small sum). For \(y\le Z\),
\[
\widehat G_\chi(y)=-S_Z(y)-y\,t_\chi(Z),\qquad S_Z(y)=\sum_{n\le Z}\Lambda(n)\chi(n)\min\Bigl(1,\frac yn\Bigr).
\]
Hence, under the conditions of Corollary 2, if \(\varepsilon\le\tfrac14\), \(\tau>0\) and \(|S_Z(y)|\le\tfrac12y^{1/2+\tau}\) for all \(y\in[Y,Y^K]\), then \(|\widehat G_\chi(y)|\le y^{1/2+\tau}\) on \([Y,Y^K]\).

## Proof

Proposition 1. Put \(h=w\eta\). Directly from the definition,
\[
\widehat G_\chi(w+h)-\widehat G_\chi(w)=-h\,t_\chi(w)+\sum_{w<n\le w+h}\Lambda(n)\chi(n)\Bigl(\frac{w+h}n-1\Bigr),
\]
and the last sum has at most \(h+1\) terms, each at most \(\log(2w)\cdot h/w\). On the other hand, by [[perron-formula]] with the kernel \(y^s/(s(s-1))\),
\[
\widehat G_\chi(y)-y\frac{L'}L(1,\chi)=\frac1{2\pi i}\int_{(2)}\Bigl(-\frac{L'}L(s,\chi)\Bigr)\frac{y^s}{s(s-1)}\,ds .
\]
Move the part \(|\operatorname{Im}s|\le Q/2\) of the line to \(\operatorname{Re}s=\sigma_1=1-\tfrac1{400}+\delta\) ([[contour-shift-residues]]). The box guarantees that no zero is crossed; the pole at \(s=1\) has residue \(-y\frac{L'}L(1,\chi)\), which cancels the term on the left. So \(\widehat G_\chi(y)\) is the integral over the new contour. Take the difference at \(y=w+h\) and \(y=w\): on \(\operatorname{Re}s=\sigma_1\), \(|(w+h)^s-w^s|\le2\eta|s|w^{\sigma_1}\), which cancels one factor \(|s|\); by Landau's lemma ([[borel-caratheodory]]) and the convexity bound, \(|\frac{L'}L(s,\chi)|\le K_\delta\log Q\) in the box for \(\operatorname{Re}s\ge\sigma_1\), \(|\operatorname{Im}s|\le Q-1\). This part contributes at most \(K_\delta(\log Q)^2\eta w^{\sigma_1}\); the horizontal segments and the rest of the line \(\operatorname{Re}s=2\) contribute at most \(K_\delta w^2\log Q/Q\). Compare and divide by \(h\).

Corollary 2 (a). Take \(w=Z\), \(\eta=Y^{-2K}\) and \(\delta=\varepsilon/(1600K)\). The first term gives \(Y^K\cdot Y^{\varepsilon/2}\cdot Y^{-K+\varepsilon/4}\), the second is at most \(Y^{404K}e^{-Y^{\varepsilon/6}}\), and the third at most \(801KY^{-K}\log Y\). Here \(400\) and \(\tfrac1{400}\) are matched: \(Z^{-1/400}=Y^{-K}\) pays for the factor \(y\le Y^K\).

(b). Apply (a) with \(K=1\) and Mertens' estimate \(\sum_{n\le Y^{400}}\Lambda(n)/n\le400\log Y+C\).

(c). Take \(w=(\log Q)^{1000}\), \(\eta=(\log Q)^{-5}\) and \(\delta=\tfrac1{4000}\); then \((\log Q)^2w^{-1/400+\delta}=(\log Q)^{-1/4}\), and Proposition 1 gives \(|t_\chi(w)|\le C\), while \(|\sum_{n\le w}\Lambda(n)\chi(n)/n|\le\log w+C=1000\log\log Q+C\). From \(\log\log Q\le\log a+\tfrac\varepsilon5\log Y+2\log\log Y\),
\[
\Bigl|\frac{L'}L(1,\chi)\Bigr|\le200\varepsilon\log Y+2000\log\log Y+C' .
\]
\(\varepsilon<\tfrac1{52}\) gives \(200\varepsilon<4-\tfrac2{13}\), and the remaining \(\tfrac2{13}\log Y\) absorbs the lower-order terms for large \(Y\). The step itself needs only \(\varepsilon<\tfrac1{50}\); at the layer of the auxiliary primes it is the place that comes closest to using \(\varepsilon<\tfrac1{52}\).

Corollary 3. \(-S_Z(y)=-\sum_{n\le y}\Lambda(n)\chi(n)-y\sum_{y<n\le Z}\Lambda(n)\chi(n)/n\) and \(-y\,t_\chi(Z)=y\frac{L'}L(1,\chi)+y\sum_{n\le Z}\Lambda(n)\chi(n)/n\); their sum is \(\widehat G_\chi(y)\). By (a), \(y|t_\chi(Z)|\le Y^K|t_\chi(Z)|\le Y^\varepsilon\le Y^{1/4}\), and \(Y^{1/4}\le\tfrac12y^{1/2}\) for \(Y\ge16\).

## Example

For \(\chi=(\tfrac\cdot{19})\) and \(\chi=(\tfrac\cdot{139})\), the Hurwitz zeta function gives exactly \(\frac{L'}L(1,\chi)\approx-0.0849\) and \(-0.4022\); compare \(\widehat G_\chi(y)\) with \(-S_Z(y)\) for \(Z=10^7\). On \(10^2\le y\le10^5\), the maximum of \(|\widehat G_\chi(y)|/\sqrt y\) is \(0.85\) and \(1.88\) respectively, while the maximum of the tail \(y|t_\chi(Z)|/\sqrt y\) is only \(0.068\) and \(0.071\): the truncated sum \(S_Z\) is almost everything. The conductors are small and \(Z\) is far below \(y^{400}\), so this is only a numerical sample of the decomposition of Corollary 3. See [the computations](#/computations?at=aux-pairs).

The arithmetic of Corollary 2 (c): for \(\varepsilon=\tfrac1{53}\), \(200\varepsilon\approx3.774\), leaving \(0.226\log Y\) for the lower-order terms.

## Role in this problem

[[engine-theorem]] combines, through Corollary 3, the small sums given by the mean square ([[mean-square-prime-family]]) and the boxes given by zero density ([[zero-density-box]]) into a bound for \(\widehat G_\chi\) on the whole window; Corollary 2 (b) gives the crude bound for \(L'/L(1,\chi)\). Corollary 2 (c) is the source of the constant \(4\) in (P2) of a good pair, and this \(4\) is the constant of the host requirement ([[host-conditions]]). The whole derivation uses only the absence of zeros in the box, Perron's formula and Landau's lemma; the width \(\tfrac1{400}\) of the box and the truncation point \(Z=Y^{400K}\) are matched to each other.

## Sources

- paper-adriazola-route §8.7 Proposition 8.8 (a version through the explicit formula; the exponent \(400\) is chosen so that the box saves \(Z^{-1/400}\) at the truncation point).
- paper-rubinstein-zeta §III.1, Step 4 of the proof of Theorem III.1.1 (equations (III.14)–(III.17), consequences (a), (b)) and Step 5 (equations (III.18), (III.19)).
- alpoge-lean-archive: `Development/AutomorphicArithmetic/MeanSquareBounds/TailKExp.lean` (`tailK`); `Development/AutomorphicArithmetic/MeanSquareBounds/kappaC.lean` (`kappaC`); `Development/AutomorphicArithmetic/MeanSquareBounds/Kappa4Loglog.lean` (`kappa4_loglog`, `kappa4`); `Development/AutomorphicArithmetic/MeanSquareBounds/BoxOfS.lean` (`box_of_S`); `Development/AutomorphicArithmetic/MeanSquareBounds/PrimeSetTwoBounds.lean` (`GoodC`, `Box`); `Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/TailDiff.lean` (`tail_diff_schi`); `Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/TailMertens.lean` (`tail_mertens`).
