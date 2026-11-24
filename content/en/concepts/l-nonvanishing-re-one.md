## Statement

Let \(N\ge1\), let \(\chi\) be a [[dirichlet-character|Dirichlet character]] modulo \(N\), and let \(\operatorname{Re}s\ge1\). If \(\chi\neq\mathbf 1_N\) or \(s\neq1\), then
\[
L(s,\chi)\neq0 .
\]
The only excluded case is the principal character at \(s=1\), where \(L(s,\mathbf 1_N)\) has a simple pole. In particular \(L(1,\chi)\neq0\) for \(\chi\neq\mathbf 1_N\); this is the heart of Dirichlet's theorem on primes in arithmetic progressions. For \(N=1\) the theorem is the non-vanishing of \(\zeta\) on \(\operatorname{Re}s\ge1\) ([[zeta-nonvanishing-re-one]]).

## Proof

Write \(s=\sigma+it\). There are three cases.

First, \(\sigma>1\). The [[dirichlet-l-function|Euler product]] converges absolutely, and each factor satisfies \(|1-\chi(p)p^{-s}|^{-1}\ge(1+p^{-\sigma})^{-1}\), so
\[
|L(s,\chi)|\ge\prod_p(1+p^{-\sigma})^{-1}=\frac{\zeta(2\sigma)}{\zeta(\sigma)}>0 .
\]

Second, \(\sigma=1\), and \(\chi\) is not real or \(t\neq0\). Then \(L(s,\chi^2)\) has no pole at \(1+2it\): for \(\chi^2\neq\mathbf 1_N\) it is entire, and for \(\chi^2=\mathbf 1_N\) its only pole \(s=1\) differs from \(1+2it\). For \(\sigma>1\), take the logarithm of the Euler product and write \(\chi(p)p^{-it}=e^{i\varphi_p}\) (\(p\nmid N\)):
\[
\log\bigl|L(\sigma,\mathbf 1_N)^3\,L(\sigma+it,\chi)^4\,L(\sigma+2it,\chi^2)\bigr|=\sum_{p\nmid N}\sum_{k\ge1}\frac{p^{-k\sigma}}k\bigl(3+4\cos k\varphi_p+\cos2k\varphi_p\bigr)\ge0,
\]
since \(3+4\cos\theta+\cos2\theta=2(1+\cos\theta)^2\ge0\). Suppose \(L(1+it,\chi)=0\), with order \(m\ge1\). Let \(\sigma\to1^+\): \(|L(\sigma,\mathbf 1_N)|^3\) grows like \((\sigma-1)^{-3}\), \(|L(\sigma+it,\chi)|^4\) is at most a constant times \((\sigma-1)^{4m}\), and \(|L(\sigma+2it,\chi^2)|\) stays bounded; so the product is \(O\bigl((\sigma-1)^{4m-3}\bigr)\to0\), contradicting the fact that it is at least \(1\).

Third, \(\chi\neq\mathbf 1_N\) is real and \(s=1\). Put
\[
F(s)=\zeta(s)L(s,\chi)=\sum_{n\ge1}a_nn^{-s},\qquad a_n=\sum_{d\mid n}\chi(d).
\]
\(a_n\) is multiplicative; at a prime power \(p^k\), \(a_{p^k}=k+1\) if \(\chi(p)=1\), \(a_{p^k}=1\) if \(\chi(p)=0\), and, if \(\chi(p)=-1\), \(a_{p^k}=1\) for even \(k\) and \(0\) for odd \(k\). So \(a_n\ge0\) and \(a_{m^2}\ge1\). If \(L(1,\chi)=0\), the pole of \(\zeta\) at \(s=1\) is cancelled and \(F\) is entire. By [[landau-nonnegative-coefficients|Landau's theorem]], a Dirichlet series with non-negative coefficients has a singularity at the real point of its abscissa of convergence; \(F\) has no singularity, so its series converges for every \(s\), and in particular \(\sum_na_nn^{-1/2}<\infty\). But the part of this series of non-negative terms over the squares already diverges: \(\sum_ma_{m^2}/m\ge\sum_m1/m=\infty\), a contradiction.

An imprimitive character can also first be replaced by the primitive character inducing it, since the extra Euler factors do not vanish for \(\operatorname{Re}s>0\) ([[l-function-imprimitive-factors]]). The real primitive characters are the characters \(\chi_D\) of quadratic fields ([[quadratic-character-field]]), and for them the [[quadratic-character-field|class number formula]] writes \(L(1,\chi_D)\) as a positive multiple of the class number and the regulator, which also settles the third case.

## Intuition

Why \(L(1,\chi)\neq0\) matters can be seen from sums over primes. For \(\gcd(a,N)=1\) and \(\sigma>1\), the [[character-orthogonality|orthogonality relations]] and \(\log L(\sigma,\chi)=\sum_p\chi(p)p^{-\sigma}+O(1)\) give
\[
\sum_{p\equiv a\ (\mathrm{mod}\ N)}p^{-\sigma}=\frac1{\varphi(N)}\sum_\chi\bar\chi(a)\log L(\sigma,\chi)+O(1).
\]
The term of the principal character is \(\tfrac1{\varphi(N)}\log\tfrac1{\sigma-1}+O(1)\); for a non-principal character, \(\log L(\sigma,\chi)\) stays bounded as \(\sigma\to1^+\) if and only if \(L(1,\chi)\neq0\). So \(L(1,\chi)\neq0\) for all non-principal \(\chi\) implies \(\sum_{p\equiv a}p^{-\sigma}\sim\tfrac1{\varphi(N)}\log\tfrac1{\sigma-1}\): every residue class coprime to \(N\) contains infinitely many primes, and with this logarithmic weighting each class receives the share \(1/\varphi(N)\) ([[dirichlet-theorem-primes-ap]]).

The 3–4–1 argument counts orders. As \(\sigma\to1^+\), the three logarithms behave like \(3\log\tfrac1{\sigma-1}\), \(-4m\log\tfrac1{\sigma-1}\) and \(m'\log\tfrac1{\sigma-1}\), where \(m'=1\) if \(L(s,\chi^2)\) has a pole at \(1+2it\) and \(m'\le0\) otherwise. A non-negative total requires \(3-4m+m'\ge0\). Without a pole this is impossible for \(m\ge1\); what matters is that the coefficient \(4\) of \(\cos\theta\) exceeds the constant term \(3\). With a pole (\(\chi\) real and \(t=0\)), \(3-4+1=0\) and the argument just fails, which is why real characters at \(s=1\) need a separate treatment. Quantitatively this is also the hardest case: \(L(s,\chi)\) might have a real zero very close to the left of \(1\) ([[exceptional-zero-landau-page]]).

## Examples

Some explicit values: \(L(1,\chi_{-3})=1-\tfrac12+\tfrac14-\tfrac15+\cdots=\tfrac{\pi}{3\sqrt3}\approx0.604600\); \(L\bigl(1,(\cdot/5)\bigr)=\tfrac{2}{\sqrt5}\log\tfrac{1+\sqrt5}2\approx0.430409\); \(L(1,\chi_{-7})=\pi/\sqrt7\approx1.187410\); the last two come from the class number formula, both fields having class number \(1\). For the complex character \(\chi_1\) modulo \(5\) (\(\chi_1(2)=i\)), a numerical computation gives \(L(1,\chi_1)\approx0.864806+0.204153\,i\).

The coefficients in the third case. For \(\chi_{-3}\), the numbers \(a_n=\sum_{d\mid n}\chi_{-3}(d)\) for \(n=1,\dots,12\) are
\[
1,\,0,\,1,\,1,\,0,\,0,\,2,\,0,\,1,\,0,\,0,\,1 .
\]
\(a_7=2\) because \(7\equiv1\pmod3\) splits in \(\mathbb Q(\sqrt{-3})\); \(a_2=0\) but \(a_4=1\) because \(2\) is inert; \(a_3=a_9=1\) because \(3\) ramifies. \(a_n\) is the number of ideals of norm \(n\) in \(\mathbb Z[\tfrac{1+\sqrt{-3}}2]\), and \(F=\zeta\cdot L(s,\chi_{-3})\) is the Dedekind zeta function of this field; this is why the coefficients are non-negative.

Equality in the 3–4–1 inequality. \(2(1+\cos\theta)^2=0\) if and only if \(\theta\equiv\pi\pmod{2\pi}\); for instance \(3-4+1=0\) at \(\theta=\pi\). At \(\sigma=1.1\), \(\chi=\mathbf 1_1\) and \(t=14.134725\) (the height of the first non-trivial zero of \(\zeta\)), the three factors are \(|\zeta(1.1)|^3\approx1185.8\), \(|\zeta(1.1+ti)|^4\approx0.0202\) and \(|\zeta(1.1+2ti)|\approx1.849\): the middle factor is small, but the product is about \(44.35\), still at least \(1\); at \(\sigma=1.01\) the product is about \(2.38\times10^4\).

## Role in this problem

This theorem is the boundary case of the generalised Riemann Hypothesis: the hypothesis pushes the region of non-vanishing from \(\operatorname{Re}s\ge1\) to \(\operatorname{Re}s>\tfrac12\). Together with a Tauberian argument, the theorem itself gives the prime number theorem in arithmetic progressions, \(\psi(x;N,a)\sim x/\varphi(N)\) ([[pnt-arithmetic-progressions]]).

In [the proof route](#/book/part-statement), the linear term of the smoothed Chebyshev function
\[
G_\chi(x)=\sum_{n\le x}\Lambda(n)\operatorname{Re}\chi(n)\Bigl(\frac xn-1\Bigr)+x\operatorname{Re}\frac{L'}{L}(1,\chi)
\]
requires \(L(1,\chi)\neq0\) ([[smoothed-chebyshev-functions]]). Its Mellin transform is \(\tfrac12\bigl(F_\chi(s)+F_{\bar\chi}(s)\bigr)\) with \(F_\chi(s)=-\tfrac{L'}{L}(s,\chi)\tfrac1{s(s-1)}+\tfrac{L'}{L}(1,\chi)\tfrac1{s-1}\); the linear term cancels the pole at \(s=1\), so in \(\operatorname{Re}s>0\) the poles of the transform are exactly at the zeros of \(L(s,\chi)\) and \(L(s,\bar\chi)\). The main term of the inert-prime identity also contains \(\tfrac{L'}{L}(1,\chi)\), with \(\chi\) the quadratic character modulo \(d\) ([[inert-prime-identity]]). On \(\operatorname{Re}s\ge1\), the half-plane non-vanishing of the final statements ([[final-statement-nonvanishing]]) is the theorem of this page, with exactly the same exception. The choice of the auxiliary primes ([host fields and auxiliary primes](#/book/part-host)) needs quantitative forms: zero-free regions, the Landau–Page theorem and Siegel's theorem ([[zero-free-region-dirichlet]], [[siegel-theorem]]), and a bound for \(\tfrac{L'}{L}(1,\chi)\) in terms of the zeros ([[lit-hecke-tate-functional-equation]]).

## Common pitfalls

The principal character has a pole at \(s=1\), not a zero; that is exactly the point the statement excludes.

\(L(1,\chi)\neq0\) is qualitative and gives no lower bound. How small \(L(1,\chi)\) can be for a real character is precisely the question of the exceptional zero.

Non-vanishing on \(\operatorname{Re}s=1\) alone gives no error term. The error term in the prime number theorem for arithmetic progressions comes from a zero-free region to the left of \(\operatorname{Re}s=1\) ([[zero-free-region-dirichlet]]).

## Sources

- Davenport 2000: Dirichlet's theorem, the proofs of \(L(1,\chi)\neq0\) for complex and for real characters, non-vanishing on \(\operatorname{Re}s=1\), the class number formula.
- Montgomery–Vaughan 2007: the 3–4–1 inequality and non-vanishing on \(\operatorname{Re}s=1\).
- paper-adriazola-route §2.1: the definition (2.2) of \(G_\chi\) and its Mellin transform (2.3)–(2.5); Proposition 5.1 (Result 3): the inert-prime identity.
- Numerical values: computed with mpmath.
