## Statement

Write \(\pi(X;M,b)\) for the number of primes up to \(X\) congruent to \(b\) modulo \(M\), and \(\operatorname{li}(X)=\int_2^Xdt/\log t\). Let \(8\mid M\). An **exceptional pair** modulo \(M\) is a pair \((\chi_1,\beta_1)\) with \(\chi_1\) a real non-principal character modulo \(M\), \(\beta_1\) real, \(L(\beta_1,\chi_1)=0\) and \(1-\frac1{8\log M}<\beta_1<1\).

Theorem 1 (the prime number theorem in progressions to large moduli, with relative error). There are constants \(c,A_0,C_0>0\) such that for every \(8\mid M\) one can fix an exceptional pair \((\chi_1,\beta_1)\) modulo \(M\) (none if there is none) so that for every \(X\ge2\) with \(C_0\log M\log(\log M+2)\le\log X\) and every \(b\) prime to \(M\),
\[
\bigl|\pi(X;M,b)-\mathfrak m(X;M,b)\bigr|\le A_0\Bigl(e^{-c\log X/\log M}+e^{-\sqrt{c\log X}}\Bigr)\mathfrak m(X;M,b),
\]
where \(\mathfrak m(X;M,b)=\bigl(\operatorname{li}(X)-\chi_1(b)\operatorname{li}(X^{\beta_1})\bigr)/\varphi(M)\), and \(\mathfrak m=\operatorname{li}(X)/\varphi(M)\) if there is no exceptional pair.

Corollary 2 (the number of candidates). Let \(\varepsilon>0\). For every large \(Y\) and every \((m_0,a_0,U)\) with
\[
8\mid m_0,\quad(a_0,m_0)=1,\quad\tfrac14(\log Y)^2\log m_0\le\log U,\quad Y^{\varepsilon/6}\le\log U\le Y^{\varepsilon/5}(\log Y)^2 ,
\]
there are at least \(U^{9/10}\) primes congruent to \(a_0\) modulo \(m_0\) in \((\sqrt U,U]\).

The error has to be measured relative to the main term containing the exceptional zero. If \(\chi_1(b)=1\) and \(\beta_1\) is very close to \(1\), the main term is about \(\frac X{\varphi(M)\log X}\min(1,(1-\beta_1)\log X)\), which is about \((1-\beta_1)X/\varphi(M)\) when \((1-\beta_1)\log X\le1\), far smaller than the usual \(\frac X{\varphi(M)\log X}\), and an additive error would swallow it whole; in the classes with \(\chi_1(b)=-1\) the main term almost doubles (a numerical example is in [[gallagher-pnt-progressions]]).

## Proof

The route's Lean code proves Theorem 1 itself, from a smoothed explicit formula, a zero-density estimate with a loss of \((\log MT)^B\) and a Deuring–Heilbronn estimate with a logarithmic loss ([[log-free-zero-density]], [[deuring-heilbronn]]); the extra factor \(\log(\log M+2)\) in the range of Theorem 1 is what absorbs these logarithmic losses.

Here is a derivation of Theorem 1 from a published statement, in steps that can be checked. The statement is a relative prime number theorem for \(\theta\): there is \(c_3>0\) such that for coprime \(m\ge2\), \(b\) and \(t\ge m^{12}\),
\[
\theta(t;m,b):=\sum_{\substack{p\le t\\p\equiv b\ (m)}}\log p=\Lambda_b(t)\bigl(1+O(\kappa(t))\bigr),\qquad\Lambda_b(t)=\frac1{\varphi(m)}\Bigl(t-\chi_1(b)\frac{t^{\beta_1}}{\beta_1}\Bigr),
\]
with \(\kappa(t)=e^{-c_3\log t/\log m}+e^{-c_3(\log t)^{3/5}(\log\log t)^{-1/5}}\), the term with \(\chi_1\) being present only when the modulus \(m\) has an exceptional zero in the sense of the Landau–Page theorem ([[exceptional-zero-landau-page]]).

Step 1, partial summation. Put \(\pi^*(U)=\pi(U;m,b)-\pi(\sqrt U;m,b)\). Then
\[
\pi^*(U)=\frac{\theta(U)}{\log U}-\frac{\theta(\sqrt U)}{\log\sqrt U}+\int_{\sqrt U}^U\frac{\theta(t)\,dt}{t\log^2t}.
\]
Replacing \(\theta\) by \(\Lambda_b\) turns the right side into exactly \(M_b=\frac1{\varphi(m)}\int_{\sqrt U}^U(1-\chi_1(b)t^{\beta_1-1})\frac{dt}{\log t}\), because \(\Lambda_b'(t)=(1-\chi_1(b)t^{\beta_1-1})/\varphi(m)\). Since \(\Lambda_b\) is positive and increasing, \(|\pi^*(U)-M_b|\le C\kappa\,\Lambda_b(U)\bigl(\frac1{\log U}+\frac2{\log U}+\frac2{\log U}\bigr)\), where \(\kappa\) is the supremum of \(\kappa(t)\) on \([\sqrt U,U]\).

Step 2, \(\Lambda_b(U)\le4\log U\cdot M_b\). If \(\chi_1(b)=1\), \(\Lambda_b'\) is increasing, so \(\int_{U/2}^U\Lambda_b'\ge\frac12\Lambda_b(U)\); otherwise \(\Lambda_b'\) lies between \(1/\varphi(m)\) and \(2/\varphi(m)\) and \(\int_{U/2}^U\Lambda_b'\ge\frac14\Lambda_b(U)\). In both cases \(M_b\ge\frac1{\log U}\int_{U/2}^U\Lambda_b'\ge\Lambda_b(U)/(4\log U)\). Hence \(|\pi^*(U)-M_b|\le20C\kappa M_b\): the error stays relative.

Step 3, the parameters. Take \(m=M\) and \(U=X\). The range \(C_0\log M\log(\log M+2)\le\log X\) gives \(\sqrt X\ge M^{12}\), and on \([\sqrt X,X]\), \(\kappa\le e^{-c_3\log X/(2\log M)}+e^{-\frac{c_3}2\sqrt{\log X}}\), which are the two terms of Theorem 1. The primes up to \(\sqrt X\) and the part of the main term on \([2,\sqrt X]\) are both at most \(\sqrt X\), while the effective bound \(1-\beta_1\ge c/M\) (the elementary weak form in [[siegel-theorem]]) gives \(\mathfrak m(X;M,b)\ge cX/(M^2\log X)\); the range gives \(\log M\le\log X/(C_0\log(\log M+2))\le\log X/(1.4C_0)\) (here \(M\ge8\)), a ratio that is small but does not tend to zero, so \(\mathfrak m(X;M,b)\ge cX^{1-1.5/C_0}/\log X\) and they contribute a relative error of at most \(X^{-1/2+1.5/C_0}\log X/c\), which is below \(X^{-1/3}\) once \(C_0\) is large. Finally, the two conventions for the exceptional zero differ (the threshold \(1-\frac1{8\log M}\) against the Landau–Page threshold \(1-\frac c{\log M}\)); a real zero lying in one range only satisfies \(X^{\beta_1-1}\le e^{-c'\log X/\log M}\), and the difference it makes in the main term is absorbed by the first term after decreasing \(c\).

The starting point of this derivation is the statement quoted above; its relation to Gallagher's original paper rests on later expositions and was not compared line by line with the original. From that statement on, the partial summation and the check of the parameters above are complete.

Corollary 2. Steps 1 and 2 with \(m=m_0\) and \(b=a_0\) give \(|P|\ge\frac12M_{a_0}\). By the effective bound \(1-\beta_1\ge c/m_0\), \(1-t^{\beta_1-1}\ge c'/m_0\) for \(t\in[U/2,U]\), so \(M_{a_0}\ge c'U/(2m_0^2\log U)\). The condition \(\frac14(\log Y)^2\log m_0\le\log U\) gives \(m_0\le U^{4/(\log Y)^2}\), hence \(M_{a_0}\ge2U^{9/10}\) for large \(Y\). This lower bound is why the error must be relative: if \(m_0\) itself has an exceptional character with \(\chi_1(a_0)=1\), the class contains markedly fewer primes.

## Example

With the toy parameters of [[window-pair]] and \(q=19\): \(m_0=4560\), \(a_0=2279\), \(\varphi(m_0)=1152\). The class contains \(22{,}212\) primes in \((e^{10},e^{20}]\), against the main term \((\operatorname{li}(e^{20})-\operatorname{li}(e^{10}))/1152\approx22{,}233.6\), a ratio of \(0.999\). For \(q=139\) (\(m_0=33360\)) the count is \(2927\) against \(2900.0\), a ratio of \(1.009\). These moduli are small and have no exceptional zero, so the main term is the difference of \(\operatorname{li}\) divided by \(\varphi(m_0)\); the numbers show the shape of the count and do not test the constants of Theorem 1. See [the computations](#/computations?at=aux-pairs).

## Role in this problem

Theorem 1 is applied to the moduli \(m_0s\), where \(m_0\) is the modulus of the progression containing the candidates and \(s\le Y^{A}\) is squarefree: by quadratic reciprocity \(\sum_{q\in P}(\tfrac sq)\) is a sum of the character \((\tfrac\cdot s)\) over \(P\), which splits along the classes modulo \(m_0s\), each counted by Theorem 1 ([[jacobi-sums-over-primes]]). In the second stage \(\log m_0\le4z\) while \(\log d\approx z'=z(\log Y)^2\), so \(\log X/\log M\ge c(\log Y)^2\) and the error \(e^{-c\log X/\log M}\) is smaller than every negative power of \(Y\); this is beyond what the prime number theorem for a single character and the Landau–Page theorem can do. Corollary 2 makes the sets of candidates of both stages large enough ([[existence-of-good-pairs]]). Among the classical inputs of this layer, it is the only statement not found in the literature in this exact form.

## Sources

- Gallagher 1970 (*A large sieve density estimate near \(\sigma=1\)*, Theorem 7); Thorner–Zaman 2021 (Corollary 1.4, as quoted in paper-rubinstein-zeta §III.1 (Q2)).
- paper-adriazola-route §8.1 (the statement (C7) and the remark after it: not found in this exact form in the literature, derived from Gallagher's theorem by partial summation, not compared line by line with the original), §10 ((C7) is the weakest of the quoted inputs).
- paper-rubinstein-zeta §III.1: (Q1), (Q2), equation (III.6) and its proof, "the size of P" in Step 1.
- alpoge-lean-archive: `Formalism/GL3MeanSquares/PrimePairOfPrimeNumberTheoremInProgressions.lean` (`liX`, `piAP`, `IsExcPair`, `mainAP`, `PNTAPRelW`); `Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/PNTFinal.lean` (`pnt_progressions_relative_weak_holds`); `Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/DeuringHeilbronnM.lean` (`ExplicitS`: a smoothed explicit formula; `LogDensityM`: all characters modulo \(M\) have at most \(C(MT)^{A(1-\sigma)}(\log MT)^B\) zeros in \(\operatorname{Re}s\ge\sigma\), \(|\operatorname{Im}s|\le T\)); `Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/PNTDHBSt.lean` (`DeuringHeilbronnMB`: if \(\beta_1>1-c_1/\log(MT)\), the other zeros have \(1-\operatorname{Re}\rho\ge\frac{c_2}{\log MT}\log\frac{c_1}{(1-\beta_1)(\log MT)^B}\)); `Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/MSqCount.lean` (`count_a`); `Formalism/LandauZeroFreeBounds/SiegelWalfiszAPOfSiegelLower.lean` (`excBound`).
