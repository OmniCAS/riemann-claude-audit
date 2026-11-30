## Statement

For a prime \(d\) write \(\chi_d=(\cdot/d)\), and for a character \(\xi\) modulo \(N\) let \(\xi\chi_d\) be the product character modulo \(Nd\).

**Theorem 1 (choice of \(d\)).** Let \(N\ge1\), \(\beta>\tfrac12\) and \(H\ge0\), and let \(a\) be an invertible residue class modulo \(N\) all of whose primes are \(\equiv7\pmod8\) and do not divide \(N\). Then there is a prime \(d\equiv a\pmod N\) such that
\[
L(s,\xi\chi_d)\ne0\qquad\text{for every character }\xi\text{ modulo }N\text{ and every }s\text{ with }\operatorname{Re}s\ge\beta,\ |\operatorname{Im}s|\le H .
\]

This is the input of the [[one-sided-criterion]] that removes the zeros of the twisted L-functions \(L(s,\xi\chi_d)\) from the residues. It follows from a count of the bad primes, defined in Theorem 2.

**Theorem 2 (zero density for quadratic twists).** With \(N\), \(a\), \(H\) as above and \(\beta=\tfrac12+9\delta\), \(\delta>0\), call a prime \(d\equiv a\pmod N\) **bad** if some \(L(s,\xi\chi_d)\), \(\xi\) modulo \(N\), has a zero with \(\operatorname{Re}s\ge\beta\), \(|\operatorname{Im}s|\le H\). Then the number of bad primes \(d\le X\) is \(O(X^{1-\delta/2})\) as \(X\to\infty\), the constant depending on \(N\), \(\delta\), \(H\).

*Proof of Theorem 1 from Theorem 2.* A smaller \(\beta\) gives a larger box, so we may assume \(\beta<1\) and write \(\beta=\tfrac12+9\delta\) with \(\delta>0\). Suppose every prime of the class were bad. By Theorem 2 the number \(A(X)\) of primes \(p\le X\) with \(p\equiv a\pmod N\) is at most \(CX^{\theta}\), \(\theta=1-\delta/2\). By partial summation, for \(\sigma>\theta\),
\[
\sum_{p\le X,\ p\equiv a}p^{-\sigma}=A(X)X^{-\sigma}+\sigma\int_2^XA(t)\,t^{-\sigma-1}\,dt
\]
is bounded in \(X\); take \(\sigma=1-\delta/4\). Since \(\log p\le C'p^{\delta/4}\), the series \(\sum_{p\equiv a}\log p/p\) would converge. But it diverges for every invertible class \(a\), by Dirichlet's theorem ([[dirichlet-theorem-primes-ap]]). \(\blacksquare\)

## Step 1: theta series, a mollifier and the integral \(J\)

Fix \(j\in\{0,1\}\) and use the notation of [[dirichlet-theta-series]]: \(w(z)=z^je^{-\pi z^2}\), \(\theta_c(u)=u^{1/2}\sum_{n\ge1}c(n)w(nu)\) for \(|c(n)|\le1\), and \(\Gamma_j(s)=\tfrac12\pi^{-(s+j)/2}\Gamma(\frac{s+j}2)\). We use from there the trivial bound \(|\theta_c(u)|\le3e^{-u}u^{-1/2}\) (Lemma 2 there), Riemann's formula \(\int_0^\infty\theta_c(u)u^{s-1/2}\,du/u=\Gamma_j(s)\sum c(n)n^{-s}\) for \(\operatorname{Re}s>1\), which for \(c=\chi\mu\) equals \(\Gamma_j(s)/L(s,\chi)\) (Lemma 3 there), and Theorem 1 there: Riemann's formula for \(c=\chi\) on \(\operatorname{Re}s>0\), and the fold for primitive \(\chi\).

**Definition.** For \(T>0\) and a sequence \(c\) with \(|c(n)|\le1\) put
\[
J(c,T)=\int_{1/T}^\infty\bigl(|\theta_c(u)|+|\theta_{c\mu}(u)|\bigr)\frac{du}u,\qquad\mathcal M(s)=\int_{1/T}^\infty\theta_{c\mu}(u)\,u^{s-1/2}\,\frac{du}u .
\]

Both integrals converge by the trivial bound. \(\mathcal M\) is the Mellin transform of a function bounded by \(3Te^{-u}\), so it is holomorphic on \(\operatorname{Re}s>0\) and bounded on \(\tfrac12\le\operatorname{Re}s\le2\), where \(|u^{s-1}|\le u^{-1/2}+u\). For \(c=\chi\) it is the theta series of \(\chi\mu\) cut at \(u>1/T\), a smoothed mollifier of length about \(T\) ([[mollifier-method]]).

**Lemma 3.** Let \(\chi\) be a Dirichlet character, \(T>0\), \(\Lambda_j(s)=\Gamma_j(s)L(s,\chi)\), and \(\mathcal M\) formed with \(c=\chi\).

1. On \(\operatorname{Re}z=2\): \(|\Lambda_j(z)\mathcal M(z)-\Gamma_j(z)^2|\le9/T\).
2. If \(\chi\ne1\) is primitive of conductor \(q\le T^2\) and parity \(j\), then on \(\operatorname{Re}z=\tfrac12\): \(|\Lambda_j(z)|\le2J(\chi,T)\) and \(|\mathcal M(z)|\le J(\chi,T)\).

*Proof.* Part 1. On \(\operatorname{Re}z=2\), \(|u^{z-1/2}\theta_c(u)/u|=u^{1/2}|\theta_c(u)|\le3e^{-u}\) for every \(c\). By Riemann's formula for \(\operatorname{Re}z>1\), \(|\Lambda_j(z)|\le\int_0^\infty3e^{-u}du=3\), and \(\Gamma_j(z)/L(z,\chi)-\mathcal M(z)\) is the integral of the same integrand for \(c=\chi\mu\) over \(0<u<1/T\), at most \(3/T\). Since \(L(z,\chi)\ne0\) there, \(\Lambda_j\mathcal M-\Gamma_j^2=\Lambda_j\,(\mathcal M-\Gamma_j/L)\), of absolute value at most \(9/T\).

Part 2. On \(\operatorname{Re}z=\tfrac12\), \(|u^{z-1/2}|=1\). Riemann's formula on \(\operatorname{Re}s>0\) and the fold give \(|\Lambda_j(z)|\le\int_0^\infty|\theta_\chi|\,du/u=2\int_{q^{-1/2}}^\infty|\theta_\chi|\,du/u\le2\int_{1/T}^\infty|\theta_\chi|\,du/u\), since \(q^{-1/2}\ge1/T\). And \(|\mathcal M(z)|\le\int_{1/T}^\infty|\theta_{\chi\mu}|\,du/u\). \(\blacksquare\)

## Step 2: a zero forces \(J\) to be large

**Proposition 4.** Let \(\delta>0\), \(H\ge0\) and \(j\in\{0,1\}\). There is \(T_0\) such that for every \(T\ge T_0\) the following holds. If \(\chi\ne1\) is primitive of conductor \(q\le T^2\) and parity \(j\), and \(L(s,\chi)=0\) for some \(s\) with \(\operatorname{Re}s\ge\tfrac12+9\delta\) and \(|\operatorname{Im}s|\le H\), then \(J(\chi,T)>T^{2\delta}\).

*Proof.* Let \(G\) bound \(|\Gamma_j|\) on the strip \(\tfrac12\le\operatorname{Re}z\le2\) (as \(w\ge0\), \(|\Gamma_j(z)|\le\Gamma_j(\operatorname{Re}z)\)), and put \(C=9+G^2\). By Lemma 2 of [[endgame-reduction]], \(\Gamma_j(z)=\tfrac12\Gamma_{\mathbb R}(z+j)\) is continuous and has no zero on the rectangle \(\tfrac12\le\operatorname{Re}z\le1\), \(|\operatorname{Im}z|\le H\), so \(|\Gamma_j|\ge c>0\) there. Choose \(T_0\ge1\) with \(CT_0^{-2\delta}<c^2\). These constants depend only on \(j\), \(\delta\), \(H\).

Let \(T\ge T_0\) and suppose \(J(\chi,T)\le T^{2\delta}\). The function \(\Psi=\Lambda_j\mathcal M-\Gamma_j^2\) is holomorphic on \(\operatorname{Re}z>0\), since \(L(s,\chi)\) is entire, and bounded on the closed strip \(\tfrac12\le\operatorname{Re}z\le2\): \(\Lambda_j\) is there the Mellin transform of \(\sum\chi(n)w(nu)\), which is at most \(3eq\,e^{-u}\) (Corollary 6 of [[dirichlet-theta-series]]). By Lemma 3, \(|\Psi|\le2J^2+G^2\le CT^{4\delta}\) on \(\operatorname{Re}z=\tfrac12\) and \(|\Psi|\le CT^{-1}\) on \(\operatorname{Re}z=2\).

Since \(L(s,\chi)\ne0\) for \(\operatorname{Re}s\ge1\) ([[zeta-nonvanishing-re-one]]), the zero satisfies \(\operatorname{Re}s\le1\), so it lies in the strip, with weight \(\lambda=(\operatorname{Re}s-\tfrac12)/\tfrac32\ge6\delta\) towards the right line. Hadamard's three-lines theorem (a function holomorphic on an open strip, continuous and bounded on its closure, is bounded at a point of weight \(\lambda\) by \(M_0^{1-\lambda}M_1^\lambda\), where \(M_0,M_1\) bound it on the two lines) gives
\[
|\Gamma_j(s)|^2=|\Psi(s)|\le(CT^{4\delta})^{1-\lambda}(CT^{-1})^{\lambda}=C\,T^{4\delta-\lambda(1+4\delta)}\le C\,T^{-2\delta},
\]
where \(\Psi(s)=-\Gamma_j(s)^2\) because \(L(s,\chi)=0\). As \(s\) lies in the rectangle, \(c^2\le CT^{-2\delta}<c^2\), a contradiction. \(\blacksquare\)

## Step 3: \(J\) is small on average

For \(n\ge1\) let \(n^\circ\) be its odd part, and let \((\cdot/m)\) be the Jacobi symbol ([[legendre-jacobi-symbol]]). For a sequence \(\alpha\) with \(|\alpha_n|\le1\) and an integer \(v\ge1\) put \(c_v(n)=\alpha_n(-v/n^\circ)\) and \(\theta_v=\theta_{c_v}\).

**Theorem 5 (mean value).** Let \(\delta>0\). There is \(C\) such that for all \(T>0\), \(u\ge1/T\) and all \(\alpha\) with \(|\alpha_n|\le1\),
\[
\sum_{1\le v\le T^2}|\theta_v(u)|^2\le C\,T^2u^{-2\delta}.
\]

*Proof.* For \(A>0\), \(e^x\ge(x/A)^A\) and \(|w(x)|\le3e^{-x}\) give \(|w(x)|\le C_Ax^{-A}\) for \(x>0\), hence \(u|w(nu)w(mu)|\le C_A^2u^{1-2A}(nm)^{-A}\). Expand \(|\theta_v(u)|^2\) as an absolutely convergent double series over \((n,m)\) and use \((-v/n^\circ)(-v/m^\circ)=(-v/(nm)^\circ)\):
\[
\sum_{v\le T^2}|\theta_v(u)|^2\le\sum_{n,m\ge1}u\,|w(nu)w(mu)|\,\Bigl|\sum_{v\le T^2}\Bigl(\frac{-v}{(nm)^\circ}\Bigr)\Bigr| .
\]
*Pairs with \((nm)^\circ\) a square.* Bound the inner sum by \(T^2\) and take \(A=\tfrac12+\delta\): the term is at most \(C_A^2\,T^2u^{-2\delta}(nm)^{-1/2-\delta}\). For these pairs \(knm\) is a square with \(k\in\{1,2\}\). If \(knm=r^2\), put \(g=\gcd(kn,r)\), \(kn=bg\), \(r=c'g\) with \(\gcd(b,c')=1\); then \(bm=c'^2g\), so \(b\mid g\), say \(g=ab\), and \(kn=ab^2\), \(m=ac'^2\), \(knm=(abc')^2\). Hence \(\sum_{knm=\square}(knm)^{-\sigma}\le\sum_{a,b,c'}(abc')^{-2\sigma}=\zeta(2\sigma)^3\) for \(\sigma=\tfrac12+\delta\), and these pairs contribute at most \(C_A^2(1+2^\sigma)\zeta(1+2\delta)^3\,T^2u^{-2\delta}\).

*The other pairs.* Then \(m'=(nm)^\circ\) is odd and not a square, so \(v\mapsto(v/m')\) is a non-principal character modulo \(m'\) (Lemma 2 of [[quadratic-twist-families]]), and \((-v/m')=(-1/m')(v/m')\). The [[polya-vinogradov|Pólya–Vinogradov inequality]] and \(1+\log x\le(1+2/\delta)x^{\delta/2}\) for \(x\ge1\) give \(|\sum_{v\le T^2}(-v/m')|\le2\sqrt{m'}(1+\log m')\le2(1+2/\delta)(nm)^{1/2+\delta/2}\). Take \(A=\tfrac32+\delta\): the term is at most \(2(1+2/\delta)C_A^2\,u^{-2}u^{-2\delta}(nm)^{-1-\delta/2}\), and \(u^{-2}\le T^2\). Since \(\sum_{n,m}(nm)^{-1-\delta/2}=\zeta(1+\delta/2)^2\), these pairs contribute \(O_\delta(T^2u^{-2\delta})\). \(\blacksquare\)

**Corollary 6.** Let \(\delta>0\). There is \(C'\) such that for all \(T>0\) and all \(\alpha\) with \(|\alpha_n|\le1\), \(\sum_{1\le v\le T^2}J(c_v,T)\le C'\,T^{2+\delta}\).

*Proof.* There are at most \(T^2\) values of \(v\), so by Cauchy–Schwarz and Theorem 5, \(\sum_v|\theta_v(u)|\le(T^2\cdot CT^2u^{-2\delta})^{1/2}=\sqrt C\,T^2u^{-\delta}\) for \(u\ge1/T\). Integrating against \(du/u\) over \(u>1/T\) gives \(\sum_v\int_{1/T}^\infty|\theta_v|\,du/u\le\sqrt C\,T^2\cdot T^\delta/\delta\). The coefficients \(c_v(n)\mu(n)=\alpha_n\mu(n)(-v/n^\circ)\) have the same form with \(\alpha\mu\) in place of \(\alpha\), so the same bound holds for the second half of \(J\); take \(C'=2\sqrt C/\delta\). \(\blacksquare\)

## Step 4: reciprocity and the count

**Lemma 7.** Let \(d\equiv7\pmod8\) be prime.

1. For every \(n\ge1\), \((n/d)=(-d/n^\circ)\).
2. If \(\psi\) is primitive modulo \(M\) and \(d\nmid M\), then \(\psi\chi_d\) is primitive modulo \(Md\), hence non-principal, and its parity is opposite to that of \(\psi\).

*Proof.* Part 1. Write \(n=2^km\) with \(m=n^\circ\) odd. Since \(d\equiv7\pmod8\), \((2/d)=1\), so \((n/d)=(m/d)\). If \(d\mid m\) both sides vanish. Otherwise quadratic reciprocity for the Jacobi symbol, with \(d\equiv3\pmod4\), gives \((m/d)=(-1)^{(m-1)/2}(d/m)=(-1/m)(d/m)=(-d/m)\) ([[quadratic-reciprocity]]).

Part 2. Let \(f\) be the conductor of \(\psi\chi_d\), a divisor of \(Md\); the character \(\chi_d\) has conductor \(d\). The conductor of a product of characters divides the least common multiple of their conductors. Since \(\psi=(\psi\chi_d)\cdot\chi_d^{-1}\) on the integers prime to \(Md\), \(M\mid fd\), and as \(\gcd(M,d)=1\), \(M\mid f\). Since \(\chi_d=(\psi\chi_d)\cdot\psi^{-1}\) there, \(d\mid fM\), so \(d\mid f\). Hence \(f=Md\). Finally \(\chi_d(-1)=(-1/d)=-1\) because \(d\equiv3\pmod4\). \(\blacksquare\)

*Proof of Theorem 2.* For each character \(\xi\) modulo \(N\), let \(\psi\) modulo \(M\mid N\) be the primitive character inducing it, and let \(j\) be the parity opposite to that of \(\psi\). Let \(d\le X\) be a bad prime for which \(L(s,\xi\chi_d)\) vanishes at a point \(s\) of the box. The prime \(d\) is \(\equiv7\pmod8\) and does not divide \(N\), so Lemma 7 applies to \(\psi\chi_d\).

The character \(\xi\chi_d\) modulo \(Nd\) is induced by \(\psi\chi_d\), which is non-principal; by Lemma 4 of [[endgame-reduction]], \(L(s,\xi\chi_d)=L(s,\psi\chi_d)\prod_{p\mid Nd}(1-\psi\chi_d(p)p^{-s})\), and the Euler factors do not vanish because \(\operatorname{Re}s>0\) (Lemma 3 there). So \(L(s,\psi\chi_d)=0\). By Lemma 7, \(\psi\chi_d\) is primitive of conductor \(Md\) and parity \(j\), and its coefficients are \(\psi(n)(n/d)=\psi(n)(-d/n^\circ)=c_d(n)\) with \(\alpha=\psi\). Put \(T=\sqrt{NX}\); then \(Md\le NX=T^2\). For \(X\) so large that \(T\ge T_0\) (Proposition 4, for this \(\delta\), \(H\) and both parities), Proposition 4 gives \(J(c_d,T)>T^{2\delta}\).

All the \(J(c_v,T)\) are non-negative and \(d\le X\le T^2\), so by Corollary 6 the number \(B_\xi\) of such primes satisfies
\[
B_\xi\,T^{2\delta}\le\sum_{1\le v\le T^2}J(c_v,T)\le C'\,T^{2+\delta},\qquad B_\xi\le C'\,T^{2-\delta}=C'(NX)^{1-\delta/2}.
\]
Summing over the \(\varphi(N)\) characters \(\xi\) bounds the number of bad primes \(d\le X\) by \(O(X^{1-\delta/2})\). \(\blacksquare\)

## Examples

*Reciprocity.* For \(d=23\equiv7\pmod8\) the squares modulo \(23\) are \(1,2,3,4,6,8,9,12,13,16,18\). So \((2/23)=1=(-23/1)\), which is where \((2/d)=1\) is used; \((3/23)=1=(-23/3)=(1/3)\); and \((5/23)=-1=(-23/5)=(2/5)\). For \(d=7\): \((6/7)=-1=(-7/3)=(2/3)\).

*Parity.* For \(\xi\) trivial, \(\psi\) is the character modulo \(1\) and the twists are \(\chi_d\) themselves, odd, so \(j=1\). For \(\xi\) induced by the odd character \(\chi_{-4}\) the twists \(\chi_{-4}\chi_d\) are even, of conductor \(4d\), and \(j=0\). Each \(\xi\) fixes one parity for all \(d\), which is why Step 2 is needed only for the two values of \(j\).

*Sizes.* For \(\beta=0.6\), \(\delta=1/90\), Theorem 2 bounds the bad primes up to \(X\) by \(O(X^{1-1/180})\). This is below the number \(X/\log X\) of all primes only asymptotically: \(X^{1-1/180}<X/\log X\) only for \(X\) beyond about \(10^{560}\). The comparison is not needed. The proof of Theorem 1 uses only that \(\sum p^{-\sigma}\) over the bad primes converges for \(\sigma=1-\delta/4=1-1/360\), which the saving of \(X^{\delta/2}\) gives; then \(\sum\log p/p\) over the bad primes converges, while over the whole class it diverges.

## Role in this problem

The prime \(d\) fixes the imaginary quadratic field \(K=\mathbb Q(\sqrt{-d})\) of the whole construction. Theorem 1 is used once: in the proof of the one-sided criterion, with \(N=q_0\) and \(H=|\operatorname{Im}\rho|\) for the point \(\rho\) at which non-vanishing is to be shown. The condition \(d\equiv7\pmod8\) is what Lemma 7 needs, through \((2/d)=1\) and \(d\equiv3\pmod4\); it also makes \(2\) split in \(K\).

Estimates of this kind are known in stronger forms, from mean values of real character sums; the form here is a weak density bound for the twists of the characters of one fixed modulus.

## Sources

- Lean, compared at commit `72fead10`, file `Lib/Analytic/QuadraticTwist.lean`: `New.exists_entireL_quadTwist_ne_zero` (Theorem 1; its conclusion is stated for `New.entireL (New.quadTwist ξ d)`, and `New.entireL` of `Lib/General/NumberTheory/ImaginaryQuadraticField.lean` is \(L\) here, as the twists are not principal: `New.quadTwist_ne_one` in `Lib/Analytic/EntireLFunction.lean`), `New.zero_density_quadTwist` with `New.IsBadPrime` (Theorem 2), `New.exists_card_zero_quadTwist_le` (the count for one primitive \(\psi\), with \(T^2\ge Md\)); `New.thetaTailIntegral` and `New.mollifier` (the definitions of \(J\) and \(\mathcal M\)), `New.mollifier_differentiableOn_and_bounded`; `New.norm_mul_mollifier_sub_le`, `New.norm_gaussianMellin_mul_LFunction_le`, `New.norm_mollifier_le` (Lemma 3); `New.three_lines_bound_of_LFunction_eq_zero`, `New.exists_pos_le_norm_gaussianMellin`, `New.eventually_rpow_lt_thetaTailIntegral` (Proposition 4, with the constant \(C=9+G^2\)); `New.exists_abs_gaussianMonomial_le_rpow`, `New.exists_mul_abs_gaussianMonomial_mul_le`, `New.exists_summable_ge_of_isSquare`, `New.exists_summable_ge_of_isSquare_ordCompl`, `New.norm_sum_jacobiSym_ordCompl_le`, `New.exists_summable_mul_norm_sum_jacobiSym_le`, `New.sum_sq_thetaSeries_jacobiSym_le` (Theorem 5); `New.sum_integral_norm_thetaSeries_div_le`, `New.sum_thetaTailIntegral_le` (Corollary 6); `New.legendreSym_eq_jacobiSym_ordCompl`, `New.isPrimitive_quadTwist` (Lemma 7). The Euler factors are cancelled with `New.prod_euler_factor_ne_zero` of `Lib/Analytic/ZeroSymmetry.lean`. From Mathlib: the three-lines theorem `HadamardThreeLines.norm_le_interp_of_mem_verticalClosedStrip'`, the divergence `ArithmeticFunction.vonMangoldt.not_summable_residueClass_prime_div`, and `LSeriesSummable_of_sum_norm_bigO` for the partial summation. Every step above was compared with these declarations; the summability of \(\sum_{knm=\square}(knm)^{-\sigma}\) is proved there by the same parametrisation \(kn=ab^2\), \(m=ac^2\).
- Liu, *The Rhythm of Primes*, Theorem 5.6 (p. 20) and Appendix B, §B.6, Lemma B.11, Proposition B.12, Lemma B.13, Theorem B.14, Corollary B.15 and the proof of Theorem 5.6 (pp. 462–463); the proofs above follow it.
- Jutila 1975; Heath-Brown 1995 (mean values of real character sums and the resulting zero-density estimates).
