This is the centre of the design. The analytic quantity to be bounded, \(G-G_\chi\), is exactly the defect of a product-formula inequality satisfied by Taylor coefficients of theta functions at CM points: on one side divisibility at inert primes, on the other archimedean size, and the difference is the error of the prime number theorem minus that of its twist by \(\chi\), both integrated once.

## The inert-prime identity

Let \(d>3\) be a prime with \(d\equiv3\pmod4\), let \(\chi=\chi_{-d}\) be the quadratic character, and call \(p\) inert if \(\chi(p)=-1\). For \(a\ge1\) put
\[
D(a)=\sum_{n\le a}\Lambda(n)\bigl(1-\chi(n)\bigr)\Bigl(\frac an-1\Bigr),\qquad M(a)=a\Bigl(\log a-1-\gamma+\frac{L'}{L}(1,\chi)\Bigr).
\]
For a prime power \(n=p^i\), \(1-\chi(n)\) is \(2\) if \(p\) is inert and \(i\) is odd, \(1\) if \(p=d\), and \(0\) otherwise. So
\[
D(a)=2\sum_{p\ \text{inert}}\log p\sum_{i\ \text{odd}}\Bigl(\frac a{p^i}-1\Bigr)_++\log d\sum_{i\ge1}\Bigl(\frac a{d^i}-1\Bigr)_+ .
\]

Proposition (the inert-prime identity). For all real \(a\ge w>0\),
\[
2\sum_{p\ \text{inert}}\sum_{i\ \text{odd}}\log p\Bigl(\frac a{p^i}-w\Bigr)_++\log d\sum_{i\ge1}\Bigl(\frac a{d^i}-w\Bigr)_+=a\Bigl(\log\frac aw-1-\gamma+\frac{L'}{L}(1,\chi)\Bigr)+w\Bigl(G\bigl(\tfrac aw\bigr)-G_\chi\bigl(\tfrac aw\bigr)\Bigr).
\]
In particular \(D(a)-M(a)=G(a)-G_\chi(a)\) {{status:paper}}.

Proof: put \(y=a/w\). The left side is \(\sum_{n\le y}\Lambda(n)(1-\chi(n))(a/n-w)\), that is \(w\sum_{n\le y}\Lambda(n)(y/n-1)-w\sum_{n\le y}\Lambda(n)\chi(n)(y/n-1)\). By the definitions this is \(w\bigl(G(y)+y\log y-(1+\gamma)y\bigr)-w\bigl(G_\chi(y)-\frac{L'}{L}(1,\chi)y\bigr)\), which is the right side.

The proof is two lines, and the content is in the reading. The left side is a sum of \(p\)-adic exponents, the divisibility side. The main term is \(a\log a\) minus a linear term, the size side. The defect is the error of the prime number theorem and of its twist by \(\chi\), integrated once. A bound \(D(a)\le M(a)+O(a^{1/2+\varepsilon})\) for a family of \(a\) is an upper bound for \(G-G_\chi\).

The table shows the sizes for \(w=1\). The identity itself is exact, and the last two columns, computed in two ways, agree to every printed digit. This is a computation, not a proof; the values of \(\frac{L'}{L}(1,\chi_{-d})\) come from Hurwitz zeta values at 25 digits, and for \(d=7\) it is \(0.015636\ldots\). The defect is of the size \(\sqrt a\) that the Riemann Hypothesis predicts, against main terms of size \(a\log a\).

| \(d\) | \(a\) | \(D(a)\) | \(M(a)\) | \(D(a)-M(a)=G(a)-G_\chi(a)\) | \(\sqrt a\) |
|---|---|---|---|---|---|
| 7 | \(10^4\) | 76493.871 | 76487.604 | 6.267 | 100 |
| 7 | \(10^6\) | 12253853.518 | 12253930.583 | \(-77.065\) | 1000 |
| 11 | \(10^6\) | 12154354.601 | 12154076.589 | 278.012 | 1000 |
| 19 | \(10^5\) | 985004.059 | 985079.612 | \(-75.553\) | 316 |
| 23 | \(10^6\) | 11816282.803 | 11816173.945 | 108.858 | 1000 |
| 31 | \(10^6\) | 11787702.582 | 11787137.741 | 564.841 | 1000 |

## Where the divisibility comes from

Let \(C\) be an elliptic curve with complex multiplication by \(\mathcal O_K\), \(K=\mathbb Q(\sqrt{-d})\), and let \(p\ge5\) be inert. Then \(C\) has supersingular reduction at \(p\), and its formal group is a Lubin–Tate group of height two over \(\mathbb Z_{p^2}\), with logarithm \(\ell(X)=\sum_{j\ge0}X^{p^{2j}}/p^j\) in a suitable parameter.

Lemma (the credit). Let \(F(X)\) be a formal power series with coefficients in \(\mathbb Z_{p^2}\), and write \(F(\ell^{-1}(z))=\sum_ac_az^a\). Then
\[
v_p\bigl(a!\,c_a\bigr)\ \ge\ \frac{a-s_p(a)}{p-1}-\frac{a-1}{p^2-1}\ =\ \frac{ap}{p^2-1}-O(\log a),
\]
where \(s_p(a)\) is the sum of the base-\(p\) digits of \(a\). At a split prime, where the logarithm is \(\sum_jX^{p^j}/p^j\), the same computation gives no gain {{status:paper}}.

Proof: let \(\varpi^{p^2-1}=p\). Then \(\varpi^{-1}\ell(\varpi Y)=\sum_jp^{e_j}Y^{p^{2j}}\) with \(e_j=\frac{p^{2j}-1}{p^2-1}-j=\sum_{i<j}p^{2i}-j\ge0\), so it is an integral series in \(Y\) with linear term \(Y\), and its compositional inverse \(\epsilon(z)\) is integral. Hence \(\ell^{-1}(z)=\varpi\,\epsilon(z/\varpi)\); the coefficient of \(z^a\) in any integral series in \(\ell^{-1}(z)\) has valuation at least \(-(a-1)v_p(\varpi)=-(a-1)/(p^2-1)\); and \(v_p(a!)=(a-s_p(a))/(p-1)\) by Legendre's formula. At a split prime \(\varpi^{p-1}=p\), the loss is \((a-1)/(p-1)\), and the net bound is \((1-s_p(a))/(p-1)\): no gain.

The credit \(ap/(p^2-1)=\sum_{i\ \text{odd}}a/p^i\) is the smooth form of the odd half of \(v_p(a!)\). Weighted by \(\log Np=2\log p\), it is the inert part of \(D(a)\), with the node \(w\) subtracted and the floors removed. This explains why inert primes and odd powers occur: the credit is the gap between the valuation of a factorial and the cost of rescaling the parameter of a formal group of height two. For one curve and one variable a classical divisibility theorem gives exactly this exponent. One form of it is: if \(p\) is inert and prime to the discriminant of an integral Weierstrass model, and \(b\in\mathcal O_K\) is prime to \(p\), then the \(n\)-th derivative at \(0\) of \(\wp(z)-z^{-2}\), times \((1-b^{n+2})(1-p^n)\), is divisible by \(p^{\lfloor np/(p^2-1)\rfloor}\) {{status:classical}}. This form is taken from a secondary account and has not been compared with the original literature (see the sources).

## The model, and what is used

The announcement's model object is \((\partial^a\vartheta)(0)/\Omega^a\), for the normalised sigma function \(\vartheta\) of the CM curve, an invariant derivation \(\partial\) (written \(D\) in the announcement; another letter is used here to avoid a clash with \(D(a)\) above) and the CM period \(\Omega\). Suppose it were an algebraic integer, integral in the formal parameter at every inert prime, and of archimedean size \(\exp\bigl(\tfrac12\mathrm{ph}(a)-\tfrac a2\log\Omega+O(a^{1/2+\varepsilon})\bigr)\) at every embedding, where \(\mathrm{ph}(y)=y\log y-y\), as the Fock-space bound \(|F^{(a)}(0)|\le S\,a!\,(e/a)^{a/2}\) suggests. Here \(\Omega\) is the CM period in its class-mean normalisation: for the reduced forms of discriminant \(-d\), with roots \(\tau_{\mathfrak a}\) in the upper half-plane,
\[
\log\Omega:=\frac1h\sum_{[\mathfrak a]}\log\bigl(4\pi\operatorname{Im}\tau_{\mathfrak a}\,|\eta(\tau_{\mathfrak a})|^4\bigr)=\gamma+\log\frac{2\pi}{\sqrt d}-\frac{L'}{L}(1,\chi),
\]
the second equality being Kronecker's first limit formula summed over the class group, that is, the Chowla–Selberg formula in Kronecker's form {{status:classical}}. The code uses the period of the curve over the host field \(E\), normalised by the relative different: \(\log\Omega_E=\gamma+\log(2\pi/\mathrm{rd}_E)-\operatorname{Re}\frac{L'}{L}(1,\chi)\) with \(\mathrm{rd}_E=|\operatorname{disc}E|^{1/[E:\mathbb Q]}\). The two differ by \(\log(\mathrm{rd}_E/\sqrt d)=[E:\mathbb Q]^{-1}\log N_{E/\mathbb Q}\mathfrak D_{E/K}\), the contribution of the relative different of \(E\) over \(K\). Both identities are theorems of the code, and the class-mean identity has been checked numerically for \(d=7,11,19,23,31,43,47,67\), the two sides differing by less than \(10^{-39}\); this is a computation, not a proof.

On this supposition, the product formula over \(K\), with the credit at the inert primes, would bound the inert part of \(D(a)\) by \(\mathrm{ph}(a)-a\log\Omega\), plus linear terms fixed by the normalisations of \(\partial\) and \(\Omega\), plus errors. The terms \(a\log a\) and \(a\frac{L'}{L}(1,\chi)\) are those of \(M(a)\). In the accounting the remaining linear terms cancel exactly once the period is normalised by the root discriminant of the host field ([the accounting and the exponent one half](#/expert-accounting)). For one object, however, the result would only bound a difference \(G-G_\chi\), which the criterion does not accept without excluding real zeros, and its errors could not be made smaller than \(O(a)\), because of rounding ([zeros against poles over a number field](#/expert-bost)). This paragraph is a heuristic, not a statement of the code.

Three facts qualify the model.

- As stated, it fails in the simplest cases. For the theta series of \(\mathbb Z[i]\) the derivative of order \(120\), divided by a power of the period, is a rational number \(r_{30}\) in which the exponent of \(3\) is \(14\), against \(120\cdot3/8=45\) predicted; for derivatives of a Weierstrass sigma function the exponent of \(3\) at \(n=101\) is \(13\), against \(37.9\). A single Taylor coefficient of \(E_4\) at \(i\) has only the rate \(2n/(p^2-1)\). These are computations.
- The theta function itself is not integral at a supersingular prime: its power series has radius of convergence less than one. In the code the integral object is a corrected kernel: the Taylor expansion at \(0\) of a theta function of a pair of lattices is written \(\exp(-\Upsilon)\cdot U\) with \(U\) integral, where \(\Upsilon\) is a sum of coboundaries of \(-\log\bigl(\vartheta(z(t))/(z'(0)t)\bigr)\) for the formal group law, semilinear for the Frobenius of \(\mathbb Q_{p^2}\) {{status:paper}}.
- In the code the credit comes from large weights \(\alpha_s\) at the tops of a chain, through a valuation estimate with caps and losses, and not from one derivative at one CM point ([[valuation-estimate-inert]]) {{status:paper}}.

So the inert-prime identity is the exact bridge, the lemma on the credit is the mechanism, and the integrality of the corrected kernels is the deep local input ([[theta-kernel-integrality-inert]]). That input has been tested numerically up to total degree \(84\) at the prime \(3\); under it, a complete divisibility theorem holds for orbits of length two; it has a written reconstruction from the code, and no reference for it has been found (what each text says is in the sources). The zeta-case guide calls it hypothesis (B). This is not the same statement as the text's load-bearing point (B): that point is the divisibility inequality and the loss bound along the whole chain ([[load-bearing-b-divisibility]]), and the integrality of the corrected kernels is an upstream input of it.

## Where this is in the book

- [The sum over inert primes](#/book/c-inert): [[inert-prime-credit]], [[inert-prime-identity]], [[balance-identity]].
- [Formal groups and p-divisible groups](#/book/i-bg-formal): [[formal-groups-height]]; [complex multiplication and Hecke operators](#/book/i-bg-cm): [[complex-multiplication]].
- [The gain at inert primes](#/book/i-gain): [[theta-kernel-integrality-inert]], [[valuation-estimate-inert]], [[load-bearing-b-divisibility]].
- [Heights of the period maps and the CM period](#/book/a-heights): [[cm-mean-period]].
- The idea in outline: [[invariant-derivation-cm-idea]]; for a general reader: [new “integers”: CM curves and inert primes](#/ideas-cm-integers).

## Sources

- Lubin–Tate 1965 (formal groups of height two and their logarithms); Katz 1981 (divisibility for one curve and one variable); Bannai–Kobayashi 2010 (the form quoted in the text is taken from the account in the code-map guide §4.4, and has not been compared here with the articles of Katz or of Bannai and Kobayashi); Chowla–Selberg 1967 and Kronecker's first limit formula.
- Announcement (alpoge-remark) p. 3, timeline item 2 (the model object and its exponent).
- Zeta-case guide (paper-rubinstein-zeta) §I.4.1 (the theta series of \(\mathbb Z[i]\): the exponent of \(3\) in \(r_{30}\) is \(14\)), Part II §6.5, p. 45 (the Weierstrass sigma function: the exponent of \(3\) is \(13\) at \(n=101\)), §III.5 (hypothesis (B), its test up to total degree \(84\) at the prime \(3\), and the theorem for orbits of length two).
- Main-line paper (paper-adriazola-route) §4.4 and Figure 6 (Taylor coefficients of \(E_4\) at \(i\), rate \(2n/(p^2-1)\)), §4.5 (the gain mechanism reconstructed from the code, including the integrality of the corrected kernels), §5.1, Proposition 5.1 (the inert-prime identity), §5.2 (valuations at inert primes).
- Code-map guide (paper-jaswal-zenodo) §4.4 (the form of Bannai and Kobayashi; the radius of convergence of the theta series; no reference for the integrality of the corrected kernels), Table 1.
- Archive (alpoge-lean-archive): `logOmVal_eq`, `meanLogPeriod_chowlaSelberg` (the two period identities); `first_kernel_law_global_small`, `lubin_tate_transfer_integral` (the corrected kernels); `kernel_bounds_generic` (the valuation estimate).
- Numbers: the values in the table are summed directly over prime powers up to \(10^6\), with \(\frac{L'}{L}(1,\chi_{-d})\) computed from Stieltjes constants in mpmath; see also [the computations](#/computations?at=inert-identity). The check of the class-mean identity is a computation of this book: for \(d=7,11,19,23,31,43,47,67\) (class numbers \(1,1,1,3,3,1,5,1\)), summing over the reduced forms, with the eta function computed from its \(q\)-product at 40 digits, the two sides differ by less than \(10^{-39}\); the example of the text's [[bost-slope-idea]] checks \(d=7,11,19,43\) to \(10^{-11}\).
