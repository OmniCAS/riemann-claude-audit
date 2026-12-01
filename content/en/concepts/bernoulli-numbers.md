## Definition

The **Bernoulli numbers** \(B_n\) are defined by
\[
\frac{t}{e^t-1}=\sum_{n\ge0}B_n\frac{t^n}{n!}:
\]
\(B_0=1\), \(B_1=-\tfrac12\), \(B_2=\tfrac16\), \(B_4=-\tfrac1{30}\), …, and \(B_n=0\) for odd \(n\ge3\). The **Bernoulli polynomials** are \(B_n(X)=\sum_j\binom njB_jX^{n-j}\). For a primitive Dirichlet character \(\chi\) of conductor \(f\), the **generalised Bernoulli numbers** \(B_{n,\chi}\) are defined by
\[
\sum_{a=1}^f\chi(a)\frac{te^{at}}{e^{ft}-1}=\sum_{n\ge0}B_{n,\chi}\frac{t^n}{n!},\qquad\text{that is,}\quad B_{n,\chi}=f^{n-1}\sum_{a=1}^f\chi(a)B_n(a/f).
\]
For \(\chi=1\) (\(f=1\)), \(B_{n,1}=B_n\) except \(B_{1,1}=+\tfrac12\). A prime \(p\) is **regular** if it does not divide the class number of \(\mathbb Q(\zeta_p)\), and irregular otherwise; a pair \((p,k)\) with \(p\mid B_k\), \(2\le k\le p-3\) even, is an **irregular pair**.

## Statement

Let \(n\ge1\).

(1) (Special values) \(\zeta(1-n)=-B_n/n\) for \(n\ge2\), and \(L(1-n,\chi)=-B_{n,\chi}/n\) for \(\chi\ne1\). \(B_{n,\chi}\ne0\) if and only if \(\chi(-1)=(-1)^n\) (except for \(\chi=1\), \(n=1\)).

(2) (von Staudt–Clausen) For even \(n\ge2\), \(B_n+\sum_{(p-1)\mid n}\frac1p\in\mathbb Z\).

(3) (Kummer congruences) Let \(p\) be prime and \(m,n\ge2\) even with \(m\equiv n\not\equiv0\pmod{p-1}\). Then \(B_m/m\equiv B_n/n\pmod p\). More generally, if \(m\equiv n\pmod{(p-1)p^a}\) (still with \(n\not\equiv0\pmod{p-1}\)), then \((1-p^{m-1})B_m/m\equiv(1-p^{n-1})B_n/n\pmod{p^{a+1}}\).

(4) (Kubota–Leopoldt) Let \(p\) be an odd prime, \(\chi\) an even Dirichlet character and \(\omega\) the Teichmüller character modulo \(p\). There is a \(p\)-adic meromorphic function \(L_p(s,\chi)\) on \(\mathbb Z_p\) (analytic for \(\chi\ne1\), with a simple pole at \(s=1\) for \(\chi=1\)) such that for all \(n\ge1\)
\[
L_p(1-n,\chi)=-\bigl(1-\chi\omega^{-n}(p)p^{n-1}\bigr)\frac{B_{n,\chi\omega^{-n}}}n .
\]
(3) is a consequence of (4).

(5) (Integrality and size) If \(f\mid N\), then \(N\prod_{p\le n+1}p\cdot B_{n,\chi}\) is an algebraic integer; for \(n\ge2\) and \(0\le x\le1\), \(|B_n(x)|\le4\,n!/(2\pi)^n\), hence
\[
\Bigl|N\prod_{p\le n+1}p\cdot B_{n,\chi}\Bigr|\le16N^{n+1}n!\qquad(n\ge2).
\]

(6) (Kummer's criterion) An odd prime \(p\) is regular if and only if \(p\) divides none of the numerators of \(B_2,B_4,\dots,B_{p-3}\).

## Proof

(5). From \(B_n(X)=\sum_j\binom njB_jX^{n-j}\), \(f^{n-1}B_n(a/f)=\sum_j\binom njB_ja^{n-j}f^{j-1}\); denominators come only from the factor \(f^{-1}\) of the term \(j=0\) and from the denominators of the \(B_j\), which by (2) are squarefree with prime factors \(p\) satisfying \((p-1)\mid j\), so \(p\le n+1\). Hence \(f\prod_{p\le n+1}p\cdot B_{n,\chi}\) is integral, and so is the same number with a multiple \(N\) of \(f\). Size: for \(n\ge2\) there is the Fourier expansion \(B_n(x)=-\frac{n!}{(2\pi i)^n}\sum_{k\ne0}\frac{e^{2\pi ikx}}{k^n}\) (\(0\le x\le1\)), so \(|B_n(x)|\le2\zeta(n)\,n!/(2\pi)^n\le\frac{\pi^2}3\,n!/(2\pi)^n\). Hence \(|B_{n,\chi}|\le f^n\frac{\pi^2}3n!/(2\pi)^n\). With \(\prod_{p\le n+1}p<4^{n+1}\) this gives \(|N\prod p\cdot B_{n,\chi}|\le N^{n+1}n!\cdot4\cdot\frac{\pi^2}3(2/\pi)^n\le16N^{n+1}n!\).

(1) follows from the values of the Hurwitz zeta function at negative integers, \(\zeta(1-n,a)=-B_n(a)/n\), and \(L(s,\chi)=f^{-s}\sum_a\chi(a)\zeta(s,a/f)\) ([[functional-equation-zeta]]); the parity statement from \(B_n(1-x)=(-1)^nB_n(x)\). For (2), (3), (4) and (6) see the sources.

## Examples

\(B_{12}=-\tfrac{691}{2730}\) with \(2730=2\cdot3\cdot5\cdot7\cdot13\), exactly the product of the primes with \((p-1)\mid12\); \(B_{12}+\tfrac12+\tfrac13+\tfrac15+\tfrac17+\tfrac1{13}=1\). Kummer congruence: \(B_2/2=\tfrac1{12}\) and \(B_6/6=\tfrac1{252}\) are both \(3\) modulo \(5\). For the character \(\chi_4\) modulo \(4\): \(B_{1,\chi_4}=-\tfrac12\), \(B_{3,\chi_4}=\tfrac32\), \(B_{5,\chi_4}=-\tfrac{25}2\), so \(5\) divides \(B_{5,\chi_4}/5=-\tfrac52\).

Of the \(167\) odd primes below \(1000\), \(64\) are irregular, with \(81\) irregular pairs in all, and the largest index of irregularity is \(3\) (\(\ell=491,617,647\)). On a fixed irregular pair, the way the \(p\)-adic valuation of \(B_k/k\) varies along the residue class of \(k\) reflects (4): for \(p=37\), \(k\equiv32\pmod{36}\), among the \(74\) values \(k\le2660\) the valuation \(v_{37}(B_k/k)\) is \(1\) except for \(k\equiv284\pmod{1332}\), where it is \(2\); for \(p=59\), \(k\equiv44\pmod{58}\), the exceptional class is \(k\equiv914\pmod{3422}\). This is consistent with a simple zero of \(L_p(s,\omega^{k_0})\): the valuation has the shape \(1+v_p(k-k_*)\), with \(k_*\in\mathbb Z_p\) determined by the zero.

## Role in this problem

The main line uses generalised Bernoulli numbers in the bound for odd classes ([[odd-class-bound]]). Let \(k=e+1\ge2\), and for a Dirichlet character \(\psi\) modulo \(N\) compute \(B_{k,\psi}=N^{k-1}\sum_{a=1}^N\psi(a)B_k(a/N)\) with respect to the modulus \(N\). The numbers \((k+1)!\,N^kB_k(a/N)\) are integers, and for every \(\psi\) the integral multiple \(2(k+1)!\,N\,B_{k,\psi}\) (replaced by \(\pm2\) where \(B_{k,\psi}\) vanishes for reasons of parity) is an eigenvalue of one integer matrix. By (1) these numbers are non-zero when \(\psi(-1)=(-1)^k\), so the determinant of the matrix is non-zero; its size is controlled by the crude form \(|B_k(x)|<17\,k!\) (\(0\le x\le1\)) of the Fourier estimate in (5). This gives one integer \(0<X\le2^{(N+e+3)^6}\). Voronoi's congruence relates \((c^{k}-1)B_{k,\psi}\) (\(c\equiv1\pmod N\)) modulo \(m\) to the power sums \(\sum_a\psi(a)a^{k-1}\) weighted by \(\lfloor ca/(Nm)\rfloor\), so \((c^{k}-1)X\) lies in all the twisted Stickelberger ideals, and \(4X^2\) kills each odd character component of the classes of the Tate twist \(e\) (so \(4\varphi(N)\cdot4X^2\) kills the odd classes). This is an analogue of Stickelberger's theorem, and in the main line it takes the place of the main conjecture of Mazur and Wiles ([[cyclotomic-class-groups-plus-minus]], [[cyclotomic-in-lib]]); it enters the Taylor–Wiles places in triangles and Ribet's element on the side of Theorem C ([[triangle-primes]], [[ribet-element]]). The main line uses only this form of (1) and (5), and Voronoi's congruence; it does not use (3), (4) or (6).

## Sources

- Washington 1997 (Bernoulli numbers, generalised Bernoulli numbers, von Staudt–Clausen, Kummer congruences, the Kubota–Leopoldt \(p\)-adic L-function, Kummer's criterion); Kubota–Leopoldt 1964; Iwasawa 1969; Ireland–Rosen 1990 (Voronoi's congruence).
- Lean (commit `72fead10`): `Lib/Cyclotomic/Voronoi.lean` (`New.OddPart.LFunction_neg_nat_eq_zero_iff`: for \(e\ne0\), \(L(-e,\chi)=0\) exactly when \(\chi(-1)=(-1)^e\); `New.OddPart.abs_bernoulliFun_lt`: \(|B_{e+1}(x)|<17\,(e+1)!\); `New.OddPart.voronoi_congruence_bernoulli`: Voronoi's congruence; `New.OddPart.sum_mul_bernoulli_ne_zero`; `New.OddPart.exists_isStickelbergerBound`: an integer \(0<X\le2^{(N+e+3)^6}\)); `Lib/Cyclotomic/OddSha.lean` (`New.exists_length_shaOdd_le`: the explicit bound for the length of odd classes).
- Liu, *The Rhythm of Primes*, Appendix B.25, Theorem B.41, p. 484.
- Tables of irregular primes: Washington 1997; the valuations at \(37\) and \(59\): computed with Voronoi's congruence modulo \(\ell^3\) (Ireland–Rosen 1990) and checked against the exact Bernoulli numbers.
