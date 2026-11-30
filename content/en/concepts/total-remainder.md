## Statement

Fix admissible data ([[sizes-of-data]], Definition 2): scales \(x\le x_1\le b\) and \(a=xb\); the group \(\Phi\cong(\mathbb Z/q_1)^\times\) of the \(f\) infinite places of \(E\), with the \(a\)-places \(\Phi_a\) (class \(1\) modulo \(q_0\)) and the \(b\)-places \(\Phi_b\) (class \(-1\)); the weight \(\kappa\), equal to \(b\) on \(\Phi_b\) and to \(a/x_1\) elsewhere; the ranks \(m,k\); the principal level \(M\) and the period \(\Omega\).

Let \(\Lambda_K(n)=\Lambda(n)\bigl(1-\chi_d(n)\bigr)\). Its value at a prime power \(p^j\) is \(2\log p\) if \(p\) is inert and \(j\) is odd, \(\log d\) if \(p=d\), and \(0\) otherwise (\(p\) split, or \(p\) inert and \(j\) even). So \(\Lambda_K\) counts only the non-split primes, that is, the inert primes and \(d\). For \(\nu\) prime to \(q_1\), \(-\nu\tau\) is the product in \(\Phi\) of the class of \(-\nu\) and \(\tau\); for other \(\nu\) put \(-\nu\tau=\tau\), which does not affect the sums below, because then \(\Lambda_K(\nu)=0\) ([[sizes-of-data]], Lemma 5).

**Definition.** For real \(y\), \(\tau\in\Phi\) and an integer \(j\ge0\), put
\[
s_{\mathrm{fin}}(y,\tau)=\sum_{1\le\nu\le a}\Lambda_K(\nu)\Bigl(\frac y\nu-\kappa(-\nu\tau)\Bigr)_+,\qquad s_\infty(j)=\log j!+j\log\frac M\Omega .
\]
\(s_{\mathrm{fin}}\) is the **prime sum**, and \(s_\infty(j)\) is the **size** charged to a derivative of order \(j\). Put
\[
h_{\mathrm{dir}}=\sum_{\tau\in\Phi}\Bigl(s_\infty\bigl(\kappa(\tau)\bigr)-s_{\mathrm{fin}}\bigl(\kappa(\tau),\tau\bigr)\Bigr),\qquad h=mk\,h_{\mathrm{dir}},
\]
\[
s_{\mathrm{main}}=a\Bigl(\log\frac a{\bar\kappa}+c_1\Bigr),\qquad\mathrm{rem}=\sum_{\tau\in\Phi_a}\bigl(s_{\mathrm{fin}}(a,\tau)-s_{\mathrm{main}}\bigr),
\]
where \(\log\bar\kappa\) is the mean of \(\log\kappa\) over all \(f\) places and \(c_1\) is the constant of the prime remainder \(R_1\) ([[one-sided-criterion]]). \(h_{\mathrm{dir}}\) is the **cost of one direction**, \(h\) the **main amount**, \(s_{\mathrm{main}}\) the **expected value** of the prime sums at the \(a\)-places, and \(\mathrm{rem}\) the **remainder**.

The prime sum is a divisibility: the exponent to which a derivative of order \(y\) of a theta function at the place \(\tau\) is guaranteed to be divisible by each non-split prime \(p\), times \(\log p\), summed ([[derivative-count]]). The size \(s_\infty\) bounds the same derivative at the archimedean places. So \(s_\infty-s_{\mathrm{fin}}\) is the cost of a derivative that divisibility does not repay.

**Theorem (sizes of the prime sums).** Let \(0\le y\le a\) and \(\tau\in\Phi\).

- (a) The terms of \(s_{\mathrm{fin}}(y,\tau)\) with \(\nu>x_1\) vanish, and \(0\le s_{\mathrm{fin}}(y,\tau)\le4y\log x_1\le y\log b\).
- (b) For integers \(0\le j\le a\), \(20j\log b\le s_\infty(j)\le25j\log b\).
- (c) \(\kappa(\tau)\log b\le s_\infty(\kappa(\tau))-s_{\mathrm{fin}}(\kappa(\tau),\tau)\le25\,\kappa(\tau)\log b\).
- (d) \(b\,\#\Phi_a\le h_{\mathrm{dir}}\le25fb\log b\), and \(h\ge x^4fa\); in particular \(h\ge0\).

**Proposition (two identities for the remainder).**

- (e) For an integer \(A\) and \(0<z\le A\), \(\displaystyle\sum_{n\le A}\lambda_q(n)\Bigl(\frac An-\frac Az\Bigr)_+=A\Bigl(R_q(z)+\frac{\log z}{\varphi(q)}+c_q\Bigr)\), with \(\lambda_q\) and \(R_q\) as in [[one-sided-criterion]].
- (f) \(\displaystyle\sum_{\tau\in\Phi}\log\kappa(\tau)=f(\log a-\log x_1)-\#\Phi_b(\log x-\log x_1)\), and \(f=\#\Phi_a\,\varphi(q_0)\).

*Recalled from [[one-sided-bound]], where it is Proposition 2 and is proved from (e), (f) and a counting lemma:* \(\mathrm{rem}=a\bigl(\#\Phi_b\,(R_{q_0}(x)-R_{q_0}(x_1))+\#\Phi_a\,R_1(x_1)\bigr)\); equivalently, the mean of the prime sums at the \(a\)-places is \(s_{\mathrm{main}}+\mathrm{rem}/\#\Phi_a\).

(d) and this identity are the facts that [[main-inequality]] and [[one-sided-bound]] use: the first gives \(h\ge x^4fa\) and \(h\ge0\), the second writes the remainder through prime remainders. This page proves (a)–(f).

## Proof

**Lemma (a bound of Mertens's type).** For an integer \(N\ge1\), \(\sum_{n\le N}\Lambda(n)/n\le2\log N\).

*Proof.* For \(n\le N\), \(\lfloor N/n\rfloor\ge1\) and \(N/n<\lfloor N/n\rfloor+1\le2\lfloor N/n\rfloor\). Further \(\sum_{n\le N}\Lambda(n)\lfloor N/n\rfloor=\sum_{k\le N}\sum_{n\mid k}\Lambda(n)=\log N!\le N\log N\). Hence \(N\sum_{n\le N}\Lambda(n)/n\le2\log N!\le2N\log N\). \(\blacksquare\)

*Proof of (a).* Every weight is at least \(a/x_1\ge y/x_1\), so for \(\nu>x_1\) we have \(y/\nu-\kappa(-\nu\tau)<0\) and the term vanishes. Each term is non-negative and, as \(0\le1-\chi_d\le2\), at most \(2\Lambda(\nu)\,y/\nu\). By the lemma,
\[
0\le s_{\mathrm{fin}}(y,\tau)\le2y\sum_{\nu\le\lfloor x_1\rfloor}\frac{\Lambda(\nu)}\nu\le4y\log x_1 ,
\]
and \(4\log x_1\le\log b\) since \(10^6\log x_1\le\log b\) by (D1).

*Proof of (b).* \(0\le\log j!\le j\log j\le j\log a\le2j\log b\), since \(a=xb\le b^2\). And \(20\log b\le\log(M/\Omega)\le23\log b\) ([[sizes-of-data]], Theorem 4).

*Proof of (c).* Take \(y=j=\kappa(\tau)\le b\le a\). By (b), \(s_\infty(\kappa)\ge20\kappa\log b\); by (a), \(s_{\mathrm{fin}}(\kappa,\tau)\le\kappa\log b\); so the difference is at least \(19\kappa\log b\ge\kappa\log b\). The upper bound follows from (b) and \(s_{\mathrm{fin}}\ge0\).

*Proof of (d).* Sum (c) over \(\tau\). For the lower bound keep only the \(b\)-places: they contribute at least \(\#\Phi_b\cdot b\log b\), and \(\#\Phi_b\log b\ge T=\#\Phi_a\). For the upper bound use \(\kappa\le b\). Finally \(h=mk\,h_{\mathrm{dir}}\ge mk\,bT\), while \(x^4fa=x^5\varphi(q_0)\,bT\); and \(m\ge\sqrt x\), \(k\ge r/2\ge x^5/2\) and \(\varphi(q_0)\le C_0\le\tfrac1{100}\log x\) give \(mk\ge\tfrac12x^{5.5}\ge x^5\varphi(q_0)\).

*Proof of (e).* By the definition of \(R_q\), \(A\bigl(R_q(z)+\log z/\varphi(q)+c_q\bigr)=\sum_{n\le z}\lambda_q(n)(A/n-A/z)\). For \(n\le z\) the bracket is non-negative; for \(z<n\le A\) it is negative and its positive part vanishes.

*Proof of (f).* The weight is \(a/x\) on \(\Phi_b\) and \(a/x_1\) elsewhere, so \(\log\kappa(\tau)=\log a-\log x_1-[\tau\in\Phi_b](\log x-\log x_1)\); sum over \(\tau\). The identity \(f=\#\Phi_a\varphi(q_0)\) is Proposition 6 (c) of [[sizes-of-data]]. \(\blacksquare\)

What cancels in the recalled identity is worth stating: the main terms \(\log x\), \(\log x_1\) and \(c_1\) of the prime sums are removed exactly by \(s_{\mathrm{main}}\), and the constant \(c_{q_0}\) cancels between the two cut-offs; what is left is the prime remainders themselves. On the other side, \(\log(M/\Omega)=1+c_1+\log(M\mathrm{rd}_E/2\pi)\), so \(c_1\) also cancels in \(s_\infty(a)-s_{\mathrm{main}}\), which is used in the upper bound of Theorem A ([[archimedean-size]]).

## Example

Take the smallest parameters \(q_0=18480\), \(d=9239\). The primes below \(13\) split in \(K\) ([[sizes-of-data]], Lemma 5), and so do \(13\) and \(17\); the inert primes below \(60\) are \(19,23,29,31,41,47,59\). So \(\Lambda_K(n)=0\) for all \(n<19\), \(\Lambda_K(19)=2\log19\) and \(\Lambda_K(19^2)=0\). If all the \(\kappa(-\nu\tau)\) equal the same \(\kappa\) and \(y=30\kappa\), then
\[
\sum_{\nu}\Lambda_K(\nu)\Bigl(\frac y\nu-\kappa\Bigr)_+=\kappa\Bigl(2\log19\cdot\frac{11}{19}+2\log23\cdot\frac7{23}+2\log29\cdot\frac1{29}\Bigr)\approx5.55\,\kappa ,
\]
and only the terms with \(\nu\le y/\kappa=30\) occur: the contribution of each prime grows linearly in \(y\), starting at \(y=\nu\kappa\). In the actual data \(y/\kappa\) is at most \(x_1\), which is the source of the cut-off in (a).

## Sources

- Lean, commit `72fead10`: the definitions are `New.Data.primeSum` (\(s_{\mathrm{fin}}\)), `New.Data.jetSize` (\(s_\infty\)), `New.Data.directionAmount` (\(h_{\mathrm{dir}}\)), `New.Data.mainAmount` (\(h\), which Liu writes \(h_{\mathrm{main}}\)), `New.Data.mainPrimeSum` (\(s_{\mathrm{main}}\)), `New.Data.totalRemainder` (\(\mathrm{rem}\)), `New.Data.errorUnit`, and `New.lambdaKResidueClass` (\(\lambda_q\), and \(\Lambda_K\) for \(q=1\)) (`New/Reduction/Data/AdmissibleData.lean`, `New/Reduction/PrimeSums.lean`, `New/Reduction/Zeros/PrimeError.lean`). The lemma: `New.sum_vonMangoldt_div_le`; (a) `New.Data.lambdaKResidueClass_mul_posPart_le_ite`, `New.Data.primeSum_le`, `New.Data.primeSum_mem_Icc`, using `New.lambdaKResidueClass_le_two_mul_vonMangoldt`; (b) `New.Data.jetSize_mem_Icc`; (c) `New.Data.jetSize_sub_primeSum_mem_Icc`; (d) `New.Data.directionAmount_mem_Icc`, `New.Data.le_mainAmount`, `New.Data.mainAmount_nonneg`; (e) `New.sum_lambdaKResidueClass_mul_posPart`; (f) `New.Data.sum_log_weight`, `New.Data.f_eq_card_aPlaces_mul`, `New.Data.card_aPlaces`; the recalled identity and its proof on [[one-sided-bound]]: `New.Data.sum_aPlaces_lambdaKResidueClass_mul_posPart`, `New.Data.card_filter_mem_bPlaces`, `New.Data.sum_aPlaces_primeSum`, `New.Data.card_aPlaces_mul_mainPrimeSum`, `New.Data.totalRemainder_eq`; the cancellation of \(c_1\): `New.Data.jetSize_sub_mainPrimeSum_le`. Statements and constants were compared with these declarations. The code's \(\chi_K\) (`chiK`) is the book's \(\chi_d\); the \(h_{\mathrm{main}}\) of the code and of Liu is written \(h\) in this book, as in [[main-inequality]].
- Liu, *The Rhythm of Primes*, §9.1 (p. 35): the definitions, Lemma 9.1, Proposition 9.2 and Lemma 9.3; the proofs above follow it.
- The inert primes of the example were computed directly from the Legendre symbol \((p/9239)\).
