## Statement

For every \(N\ge1\), every [[dirichlet-character|Dirichlet character]] \(\chi\) modulo \(N\) and every \(s\) with \(\operatorname{Re}s\ge1\): if \(\chi\neq\mathbf 1_N\) or \(s\neq1\), then

\[
L(s,\chi)\neq0 .
\]

In particular \(L(1,\chi)\neq0\) for \(\chi\neq\mathbf 1_N\). This is Mathlib's `DirichletCharacter.LFunction_ne_zero_of_one_le_re`, with the special case `LFunction_apply_one_ne_zero`; for modulus 1 it is the non-vanishing of \(\zeta\) on \(\operatorname{Re}s\ge1\) ([[zeta-nonvanishing-re-one]]). Imprimitive characters reduce to primitive ones, because the extra Euler factors do not vanish on \(\operatorname{Re}s>0\) ([[l-function-imprimitive-factors]]).

**Sketch of proof.** Three cases.

1. **\(\operatorname{Re}s>1\).** The Euler product converges absolutely and \(|L(s,\chi)|\ge\prod_p(1+p^{-\sigma})^{-1}=\zeta(2\sigma)/\zeta(\sigma)>0\) (\(\sigma=\operatorname{Re}s\)).
2. **\(\operatorname{Re}s=1\), and \(\chi^2\neq\mathbf 1_N\) or \(s\neq1\): the 3-4-1 inequality.** For \(\sigma>1\), taking logarithms of Euler products,
\[
\log\bigl|L(\sigma,\mathbf 1_N)^3L(\sigma+it,\chi)^4L(\sigma+2it,\chi^2)\bigr|=\sum_{p\nmid N}\sum_{k\ge1}\frac{p^{-k\sigma}}k\bigl(3+4\cos\theta_{p,k}+\cos2\theta_{p,k}\bigr)\ge0,
\]
where \(e^{i\theta_{p,k}}=\chi(p)^kp^{-ikt}\), because \(3+4\cos\theta+\cos2\theta=2(1+\cos\theta)^2\ge0\). If \(L(1+it,\chi)=0\), let \(\sigma\to1^+\): the first factor is \(\asymp(\sigma-1)^{-3}\), the second is \(O((\sigma-1)^4)\), the third is bounded (the hypothesis ensures that \(L(s,\chi^2)\) has no pole at \(1+2it\)); the product tends to 0, contradicting “at least 1”.
3. **Real \(\chi\neq\mathbf 1_N\), \(s=1\).** Now \(\chi^2=\mathbf 1_N\) and the previous step fails. Consider \(F(s)=\zeta(s)L(s,\chi)=\sum_na_nn^{-s}\) with \(a_n=\sum_{d\mid n}\chi(d)\). \(a_n\) is multiplicative, and at \(p^k\) it equals \(k+1\), \(1\) or \(0\) (according to \(\chi(p)=1,0,-1\) and the parity of \(k\)), so \(a_n\ge0\) and \(a_{m^2}\ge1\). If \(L(1,\chi)=0\), the pole of \(F\) is cancelled and \(F\) is entire; by [[landau-nonnegative-coefficients|Landau's theorem]] for non-negative coefficients, the Dirichlet series of \(F\) converges at every real \(s\), but \(F(\tfrac12)\ge\sum_ma_{m^2}/m=\infty\), a contradiction. Mathlib follows the same positivity idea and obtains the contradiction from \(\zeta(-2)=0\). For \(\chi=\chi_D\), the [[class-number-formula-dirichlet|class number formula]] gives \(L(1,\chi_D)>0\) directly.

## Intuition

\(L(1,\chi)\neq0\) is equivalent to the equidistribution of primes among the residue classes prime to \(N\) ([[dirichlet-theorem-primes-ap]]): by the [[character-orthogonality|orthogonality relations]], \(\sum p^{-s}\) over the primes in the class \(a\) is \(\tfrac1{\varphi(N)}\log\tfrac1{s-1}\) plus the terms \(\bar\chi(a)\log L(s,\chi)\), and the latter stay bounded at \(s=1\) if and only if \(L(1,\chi)\neq0\). The 3-4-1 argument says: if \(L(1+it,\chi)=0\), then \(\chi(p)p^{-it}\approx-1\) for most primes, hence \(\chi^2(p)p^{-2it}\approx+1\), and \(L(s,\chi^2)\) would grow near \(1+2it\) the way \(\zeta\) grows near 1, which is impossible. Real characters at \(s=1\) are the only case that needs separate treatment, and quantitatively the hardest one (Siegel zeros).

## Examples

- \(L(1,\chi_{-3})=1-\tfrac12+\tfrac14-\tfrac15+\cdots=\tfrac{\pi}{3\sqrt3}\approx0.604600\).
- \(L(1,(\cdot/5))=\tfrac{2\log\varepsilon}{\sqrt5}\) with \(\varepsilon=\tfrac{1+\sqrt5}2\) (class number formula, \(h=1\)), about \(0.430409\).
- \(L(1,\chi_{-7})=\pi/\sqrt7\approx1.187410\) ([[quadratic-character-field]]).
- The complex character \(\chi_1\) modulo 5: \(L(1,\chi_1)\approx0.864806+0.204153i\).

**The coefficients in the real case.** For \(\chi_{-3}\), \(a_n=\sum_{d\mid n}\chi_{-3}(d)\) for \(n=1,\dots,12\) is \(1,0,1,1,0,0,2,0,1,0,0,1\): \(a_7=2\) because \(7\equiv1\pmod3\) splits in \(\mathbb Q(\sqrt{-3})\); \(a_2=0\) but \(a_4=1\) because 2 is inert; \(a_3=a_9=1\) because 3 ramifies. \(a_n\) is the number of ideals of norm \(n\) in \(\mathbb Z[\tfrac{1+\sqrt{-3}}2]\), and \(F=\zeta\cdot L(s,\chi_{-3})\) is the Dedekind zeta function of this field, which is why the coefficients are non-negative.

These values were computed with mpmath and agree with the closed forms. The 3-4-1 inequality is an equality at \(\theta=\pi\): \(3-4+1=0\), its only minimum, which shows that the constants 3, 4, 1 cannot be changed at will.

## Role in this problem

- **Definition of the smoothed functions.** The linear term of \(G_\chi(x)=\sum_{n\le x}\Lambda(n)\operatorname{Re}\chi(n)(x/n-1)+x\operatorname{Re}\tfrac{L'}{L}(1,\chi)\) requires \(L(1,\chi)\neq0\) ([[smoothed-chebyshev-functions]]). With it, the Mellin transform \(-\tfrac{L'}{L}(s,\chi)\tfrac1{s(s-1)}+\tfrac{L'}{L}(1,\chi)\tfrac1{s-1}\) of \(G_\chi\) is analytic at \(s=1\), the principal part being cancelled by the linear term; so in \(\operatorname{Re}s>0\) its poles are exactly at the zeros of \(L(s,\chi)\) (main-line paper §2.1, (2.4)–(2.5)) {{status:paper}}.
- **The main term of the inert-prime identity** contains \(\tfrac{L'}{L}(1,\chi_{-d})\) ([[inert-prime-identity]]) {{status:paper}}.
- **The final statement (S2).** The half-plane \(\operatorname{Re}s>\tfrac12\) contains \(\operatorname{Re}s\ge1\), and that part is the theorem on this page; the condition “\(\chi\neq1\) or \(s\neq1\)” in (S2) is exactly the one here ([[final-statement-nonvanishing]]).
- **Quantitative forms.** Part VIII needs quantitative information on \(L(1,\chi)\) and near \(\operatorname{Re}s=1\): zero-free regions, the Landau–Page theorem and Siegel's theorem ([[zero-free-region-dirichlet]], [[exceptional-zero-landau-page]], [[siegel-theorem]]). The development uses \(|\tfrac{L'}{L}(1,\chi)-\sum_\rho\tfrac1{1-\rho}|\le C\log3q\) as a literature input ([[lit-log-derivative-at-one]]) {{status:third-party}}.

## Common pitfalls

- **For the trivial character, \(s=1\) is a pole, not a zero.** Mathlib gives `LFunction` a conventional value at the pole, so the statement must exclude the single case \(\chi=\mathbf 1_N\), \(s=1\) ([[mathlib-junk-values]]); for \(N=1\) the conventional value \(\zeta(1)\neq0\), and the exclusion is redundant.
- **“\(L(1,\chi)\neq0\)” is qualitative.** It gives no lower bound; how small \(L(1,\chi)\) can be for real characters is exactly the question of Siegel zeros.
- **Non-vanishing only, no error term.** Non-vanishing on \(\operatorname{Re}s=1\) (with a Tauberian argument) gives the prime number theorem in arithmetic progressions, \(\psi(x;q,a)\sim x/\varphi(q)\), but no error term; error terms need a zero-free region to the left of \(\operatorname{Re}s=1\) ([[zero-free-region-dirichlet]], [[pnt-arithmetic-progressions]]).

## Sources

- Davenport 2000 (*Multiplicative Number Theory*): Dirichlet's theorem and the two proofs of \(L(1,\chi)\neq0\) (complex and real characters).
- Mathlib (pinned version, tag v4.33.1): `Mathlib/NumberTheory/LSeries/Nonvanishing.lean` (`DirichletCharacter.LFunction_ne_zero_of_re_eq_one`, `DirichletCharacter.LFunction_ne_zero_of_one_le_re`, `DirichletCharacter.LFunction_apply_one_ne_zero`, `riemannZeta_ne_zero_of_one_le_re`; the head of the file describes the proofs of the two cases).
- Main-line paper (paper-adriazola-route) §2.1 (definition (2.2) of \(G_\chi\) and Mellin transforms (2.4)–(2.5)), Result 3.
