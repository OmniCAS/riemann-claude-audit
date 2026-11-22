## Statement

**Theorem.** \(\zeta(1+it)\neq0\) for every real \(t\neq0\). Together with the [[euler-product|Euler product]]: \(\zeta\) has no zeros on the closed half-plane \(\operatorname{Re}s\ge1\) apart from the pole \(s=1\). For every Dirichlet character \(\chi\), likewise \(L(s,\chi)\neq0\) on \(\operatorname{Re}s\ge1\) (excluding \(s=1\) for the trivial character, [[l-nonvanishing-re-one]]).

**Proof (the 3–4–1 inequality).** For every real \(\theta\),
\[
3+4\cos\theta+\cos2\theta=2(1+\cos\theta)^2\ge0 .
\]
Let \(\sigma>1\). From \(\log\zeta(s)=\sum_p\sum_{k\ge1}p^{-ks}/k\) we get \(\log|\zeta(\sigma+it)|=\sum_{p,k}\tfrac1k p^{-k\sigma}\cos(kt\log p)\), hence
\[
\log\bigl|\zeta(\sigma)^3\zeta(\sigma+it)^4\zeta(\sigma+2it)\bigr|=\sum_{p,k}\frac{p^{-k\sigma}}{k}\bigl(3+4\cos(kt\log p)+\cos(2kt\log p)\bigr)\ge0,
\]
that is, \(|\zeta(\sigma)|^3|\zeta(\sigma+it)|^4|\zeta(\sigma+2it)|\ge1\). Suppose \(\zeta(1+it)=0\) with \(t\neq0\). Let \(\sigma\to1^+\): \(\zeta(\sigma)^3\sim(\sigma-1)^{-3}\); \(\zeta(\sigma+it)=O(\sigma-1)\), so its fourth power is \(O((\sigma-1)^4)\); and \(\zeta(\sigma+2it)\) stays bounded, since \(1+2it\neq1\) is not a pole. The product is \(O(\sigma-1)\to0\), contradicting \(\ge1\).

For a character \(\chi\) one uses \(L(\sigma,\chi_0)^3L(\sigma+it,\chi)^4L(\sigma+2it,\chi^2)\), with \(\chi_0\) the trivial character of the same modulus. The only case needing separate treatment is \(\chi^2=1\), \(t=0\), i.e. a real character at \(s=1\): there \(L(1,\chi)\neq0\) is the heart of Dirichlet's theorem and needs another method (the class number formula or a positivity argument).

## Intuition

If \(\zeta(1+it)=0\), then for "most" primes \(p\) one would need \(p^{-it}\approx-1\), driving \(\log|\zeta(\sigma+it)|\) to \(-\infty\). But then \(p^{-2it}\approx+1\), and \(\zeta(\sigma+2it)\) would grow like \(\zeta(\sigma)\) as \(\sigma\to1\), as if \(1+2it\) were a pole, which is impossible. The 3–4–1 inequality makes this reasoning quantitative: the weights 3, 4, 1 make the combination non-negative.

The theorem is the key input to the prime number theorem: \(\psi(x)\sim x\) is equivalent to the absence of zeros of \(\zeta\) on \(\operatorname{Re}s=1\) ([[prime-number-theorem]]). The reason is that \(\int_1^\infty(\psi(x)-x)x^{-s-1}dx=-\tfrac{\zeta'(s)}{s\,\zeta(s)}-\tfrac1{s-1}\) (for \(\operatorname{Re}s>1\)) extends continuously to the line \(\operatorname{Re}s=1\) only if \(\zeta\) has no zeros on that line, and a Tauberian theorem (Wiener–Ikehara) deduces \(\psi(x)/x\to1\) precisely from such continuity on the boundary. It is far weaker than RH but already needs a real argument: the Euler product does not converge on \(\sigma=1\).

Together with the partial fraction expansion of \(\zeta'/\zeta\) ([[hadamard-product]]), the same 3–4–1 combination gives a quantitative statement: if \(\beta+i\gamma\) is a zero with \(|\gamma|\ge2\), then \(1-\beta\ge c/\log|\gamma|\). This is de la Vallée Poussin's zero-free region ([[zero-free-region-zeta]]), which gives the prime number theorem with error term \(x\,e^{-c\sqrt{\log x}}\).

## Examples

**The inequality itself.** \(\theta=\pi\): \(3-4+1=0\), with equality; \(\theta=\pi/2\): \(3+0-1=2\). Expanding: \(2(1+\cos\theta)^2=2+4\cos\theta+2\cos^2\theta=3+4\cos\theta+\cos2\theta\).

**Numbers.** Take the ordinate of the first zero, \(t=14.134725\). At \(\sigma=1.1\): \(|\zeta(1.1+it)|\approx0.377\) and the product \(|\zeta(1.1)^3\zeta(1.1+it)^4\zeta(1.1+2it)|\approx44.4\); at \(\sigma=1.01\): \(|\zeta(1.01+it)|\approx0.331\) and the product is \(\approx2.38\times10^4\). Although \(|\zeta(\sigma+it)|\) is small, it does not tend to zero like \(\sigma-1\), while \(\zeta(\sigma)^3\approx(\sigma-1)^{-3}\) grows fast, and the product is far above 1. The same \(t\) gives a zero at \(\sigma=\tfrac12\): the zero is at distance \(\tfrac12\) from the line \(\operatorname{Re}s=1\).

**Real characters at \(s=1\).** The case that the 3–4–1 argument cannot reach is handled by the class number formula: for an imaginary quadratic field \(\mathbb Q(\sqrt d)\) with discriminant \(d<0\), \(L(1,\chi_d)=\dfrac{2\pi h}{w\sqrt{|d|}}>0\), with \(h\) the class number and \(w\) the number of roots of unity ([[class-number-formula-dirichlet]]). For \(\mathbb Q(i)\): \(d=-4\), \(h=1\), \(w=4\), and the right side is \(2\pi/(4\cdot2)=\pi/4\), which is exactly \(L(1,\chi_4)=1-\tfrac13+\tfrac15-\cdots\).

**Values on the line \(\operatorname{Re}s=1\).** \(|\zeta(1+i)|\approx1.095\), \(|\zeta(1+10i)|\approx1.395\), \(|\zeta(1+14.1347i)|\approx0.326\), \(|\zeta(1+100i)|\approx1.634\). At the ordinate of the first zero \(|\zeta(1+it)|\) is noticeably smaller, because there is a zero at horizontal distance \(\tfrac12\); but it is not zero. The theorem gives no size for a lower bound on \(|\zeta(1+it)|\); the quantitative bound \(1/|\zeta(1+it)|=O(\log|t|)\) needs the zero-free region.

## Role in this problem

- **The endgame's standard fact (M2).** "\(\zeta(0)=-\tfrac12\), and \(\zeta(s)\neq0\) on \(\operatorname{Re}s\ge1\)" is one of the [[standard-facts-m1-m10|standard facts used in the endgame]], supplied by Mathlib's `riemannZeta_ne_zero_of_one_le_re` {{status:mathlib}}. This site's `rh_of_right` does not need it (it uses the deep statement on \(\operatorname{Re}s>\tfrac12\) only); the archive's second route `Claim.zeta` uses it twice, to exclude zeros with \(\operatorname{Re}s\ge1\) and, when \(\operatorname{Re}s\le0\), to reach a contradiction at the reflected point \(1-s\) {{status:code-review}} ([[rh-second-route]]).
- **The windowed Landau criterion.** The criterion (main-line paper, Theorem 2.4) requires the poles of the Mellin transform in \(\operatorname{Re}s>\theta\) to have real part less than 1; these poles are zeros of L-functions, so one needs the absence of zeros on \(\operatorname{Re}s\ge1\) {{status:paper}}. §2.1 of the main-line paper lists it first among the four classical facts it uses. The archive's `Deduction.charFamily_LFunction_ne_zero_of_one_le_re` provides it for every member of a character family, through `riemannZeta_ne_zero_of_one_le_re` for modulus 1 and `LFunction_ne_zero_of_one_le_re` otherwise {{status:code-review}} ([[windowed-landau-criterion]]).
- **The definition of the smoothed Chebyshev functions.** The term \(\tfrac{L'}{L}(1,\chi)\) in \(G_\chi\) needs \(L(1,\chi)\neq0\) ([[smoothed-chebyshev-functions]]).
- **Quantitative strengthening.** The zero-free region \(\sigma>1-c/\log(|t|+2)\) used in Part VIII is the quantitative version of the same argument ([[zero-free-region-zeta]]); (C2) of §8.1 of the main-line paper (the prime number theorem for characters) rests on its Dirichlet version {{status:classical}}.
- **How Mathlib organises it.** Mathlib first proves `LFunction_ne_zero_of_one_le_re` for general Dirichlet characters (with real quadratic characters at \(s=1\) treated separately), and the case of \(\zeta\), `riemannZeta_ne_zero_of_one_le_re`, follows from the character modulo 1 through `LFunction_modOne_eq` {{status:mathlib}}.

## Common pitfalls

- **\(s=1\) is a pole.** Mathlib's `riemannZeta_ne_zero_of_one_le_re` also holds at \(s=1\), but only because the conventional value \(\zeta(1)=(\gamma-\log4\pi)/2\) is non-zero; this is not mathematical content ([[mathlib-junk-values]]).
- **The Euler product does not give this directly.** The product does not converge on \(\sigma=1\); the proof uses the inequality at \(\sigma>1\) and the limit \(\sigma\to1\).
- **It is not a zero-free region.** The theorem says only that the line \(\operatorname{Re}s=1\) has no zeros; it gives no strip of fixed width to its left without zeros.
- **Real characters at \(s=1\) need separate treatment.** The 3–4–1 argument fails for \(\chi^2=1\), \(t=0\).

## Sources

- Titchmarsh 1986: the 3–4–1 proof of \(\zeta(1+it)\neq0\) (Mertens).
- Davenport 2000: \(L(1+it,\chi)\neq0\) and \(L(1,\chi)\neq0\).
- Mathlib (commit `0df444a360eaa60ab8c11dca51a86af692955474`): `Mathlib/NumberTheory/LSeries/Nonvanishing.lean` (`DirichletCharacter.norm_LSeries_product_ge_one`, `DirichletCharacter.norm_LFunction_product_ge_one`, `DirichletCharacter.LFunction_ne_zero_of_re_eq_one`, `DirichletCharacter.LFunction_ne_zero_of_one_le_re`, `riemannZeta_ne_zero_of_one_le_re`); `Mathlib/NumberTheory/LSeries/Dirichlet.lean` (`riemannZeta_ne_zero_of_one_lt_re`).
- Main-line paper (paper-adriazola-route) §2.1 (the four classical facts), §2.3, Theorem 2.4, §8.1 (C2).
- The values of \(\zeta\) on \(\operatorname{Re}s=1\) and of the 3–4–1 products: computed by us with mpmath (a computation, not a proof).
- Archive: `src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean` (`Claim.zeta`); `src/Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/CharFamilyLFunctionNeZeroOfOneLeRe.lean` (`Deduction.charFamily_LFunction_ne_zero_of_one_le_re`).
