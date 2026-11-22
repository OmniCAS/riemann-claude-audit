## Definition

Let \(\chi\) be a [[dirichlet-character|Dirichlet character]] modulo \(N\). Since \(\chi(-1)^2=\chi(1)=1\), we have \(\chi(-1)\in\{1,-1\}\). \(\chi\) is **even** if \(\chi(-1)=1\) and **odd** if \(\chi(-1)=-1\). The **parity index** \(\mathfrak a\in\{0,1\}\) is defined by \(\chi(-1)=(-1)^{\mathfrak a}\), so that for all integers \(n\)
\[
\chi(-n)=(-1)^{\mathfrak a}\chi(n).
\]

Basic properties:

- Parity is the homomorphism \(\chi\mapsto\chi(-1)\): \((\chi\psi)(-1)=\chi(-1)\psi(-1)\), and \(\bar\chi\) has the parity of \(\chi\).
- The trivial character is even. For \(N\ge3\), \(-1\not\equiv1\pmod N\), so by the [[character-orthogonality|orthogonality relations]] \(\sum_\chi\chi(-1)=0\): half of the characters are odd and half even, \(\varphi(N)/2\) of each. For \(N=1,2\) there is only one character, and it is even.
- Since \(-1\) is prime to every modulus, an [[induced-character|induced character]] has the parity of the primitive character inducing it.
- **The Gamma factor is determined by the parity**: \(\gamma_\chi(s)=\Gamma_{\mathbb R}(s+\mathfrak a)\) with \(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\) ([[completed-dirichlet-l-function]]).

In Mathlib, `DirichletCharacter.Even ψ` is defined as `ψ (-1) = 1` and `Odd ψ` as `ψ (-1) = -1`; `even_or_odd` says that one of the two holds.

## Intuition

The functional equation comes from Poisson summation for a theta function. If \(\chi\) is an even function, \(\sum_{n\in\mathbb Z}\chi(n)e^{-\pi n^2t/N}\) is non-zero and can be used directly; if \(\chi\) is odd, the terms \(n\) and \(-n\) of this sum cancel and it is identically zero, so one must use \(\sum_n\chi(n)\,n\,e^{-\pi n^2t/N}\) instead. The extra factor \(n\) turns \(\Gamma(s/2)\) in the Mellin transform into \(\Gamma((s+1)/2)\); this is the \(\mathfrak a\) in \(\gamma_\chi\). So the parity determines the Gamma factor and hence the location of the trivial zeros: the poles of the Gamma factor must be cancelled by zeros of \(L(s,\chi)\).

Another side: for the character \(\chi_D\) of a quadratic field, \(\chi_D(-1)\) is the sign of the discriminant \(D\) ([[quadratic-character-field]]); in general \(\chi(-1)\) is the action of complex conjugation on the abelian field belonging to \(\chi\), so even characters correspond to totally real fields and odd ones to CM fields.

## Examples

**Modulo 5.** \(\chi(-1)=\chi(4)=\chi(2)^2\). With the notation \(\chi_k(2)=i^k\) of [[dirichlet-character]], \(\chi_k(-1)=(-1)^k\): \(\chi_0\) and \(\chi_2=(\cdot/5)\) are even, \(\chi_1,\chi_3\) are odd, \(2=\varphi(5)/2\) of each.

**Where the trivial zeros are.** For non-trivial \(\chi\), \(L(0,\chi)=-\frac1N\sum_{a=1}^{N}a\,\chi(a)\).
- \(\chi_2\) (even): \(\sum a\chi_2(a)=1-2-3+4=0\), so \(L(0,\chi_2)=0\): a non-trivial even primitive character has a trivial zero at \(s=0\), and further ones at \(s=-2,-4,\dots\).
- \(\chi_1\) (odd): \(\sum a\chi_1(a)=1\cdot1+2i+3(-i)+4(-1)=-3-i\), so \(L(0,\chi_1)=\tfrac{3+i}{5}\neq0\) (numerically \(0.6+0.2i\)); the trivial zeros of an odd character are at \(s=-1,-3,-5,\dots\).

**Modulo 8.** \(\chi_{-4}(7)=-1\), \(\chi_{-8}(7)=-1\), \(\chi_8(7)=1\): \(\chi_{-4},\chi_{-8}\) are odd and belong to the imaginary quadratic fields \(\mathbb Q(i),\mathbb Q(\sqrt{-2})\); \(\chi_8\) is even and belongs to the real quadratic field \(\mathbb Q(\sqrt2)\).

**Modulo 7: characters of odd order are even.** 3 generates \((\mathbb Z/7)^\times\) and \(-1\equiv6=3^3\), so \(\chi(-1)=\chi(3)^3\). With \(\chi(3)=e^{2\pi ik/6}\) (\(k=0,\dots,5\)) one gets \(\chi(-1)=(-1)^k\): the three characters with \(k=1,3,5\) are odd, among them \(k=3\), which is \((\cdot/7)\) and is odd because \((-1/7)=(-1)^{(7-1)/2}=-1\); the three with \(k=0,2,4\) are even, including the two characters of order 3 (in the example of [[character-order-subgroup]], \(\psi(6)=1\)). In general, if the order \(o\) of \(\chi\) is odd, then \(\chi(-1)=\pm1\) and \(\chi(-1)^o=\chi^o(-1)=1\), so \(\chi(-1)=1\).

## Role in this problem

- **The endgame.** Mathlib's `gammaFactor χ s` is \(\Gamma_{\mathbb R}(s)\) or \(\Gamma_{\mathbb R}(s+1)\) according to `χ.Even`. For \(\operatorname{Re}s>0\) both arguments have positive real part, so they avoid the poles of \(\Gamma\), and \(\Gamma\) has no zeros, hence \(\gamma_\chi(s)\neq0\); this site's certified `RHAudit.gamma_ne_zero` checks exactly this for each of the two parities ([[gamma-factor-nonvanishing]]) {{status:certified}}. So in the critical strip \(L(s,\chi)=0\) is equivalent to the vanishing of the completed L-function, which can be reflected with the [[functional-equation-dirichlet|functional equation]].
- **The special character of a level.** A level may contain at most one “special” character of weight 1, which must be real and odd ([[level]]); the cyclotomic level used on the route has no special character {{status:code-review}}.
- **The field of the inert primes.** The character of the imaginary quadratic field \(\mathbb Q(\sqrt{-d})\) of Part III (\(d\equiv3\pmod4\) prime) is \((n/d)\), and it is odd ([[inert-prime-identity]]).
- **Part VI.** In the window bound for Tate–Shafarevich groups, complex conjugation splits the modules into the parts with eigenvalue \((-1)^e\) and \((-1)^{e+1}\) ([[sign-decomposition]]), and the plus part is controlled by the characters with \(\psi(-1)=(-1)^e\) ([[plus-part-to-characters]]) {{status:paper}}.

## Common pitfalls

- **“Even” refers to \(\chi(-1)\), not to \(n\).** An even character can be non-zero on odd numbers.
- **Not every zero at \(s=0\) comes from the Gamma factor.** The trivial character modulo \(N>1\) has \(L(0,\mathbf 1_N)=0\) because the Euler factor \(1-p^{-s}\) vanishes at \(s=0\) (see [[dirichlet-l-function]]); this is not a trivial zero.
- **The functional equation does not change the Gamma factor.** \(\bar\chi\) has the parity of \(\chi\), so \(\Lambda(s,\chi)\) and \(\Lambda(1-s,\bar\chi)\) use the same \(\Gamma_{\mathbb R}(s+\mathfrak a)\).

## Sources

- Davenport 2000 (*Multiplicative Number Theory*): parity and theta functions, the \(\mathfrak a\) in the functional equation.
- Washington 1997 (*Introduction to Cyclotomic Fields*): \(L(0,\chi)=-B_{1,\chi}\); even characters and totally real abelian fields.
- Mathlib (pinned version, tag v4.33.1): `Mathlib/NumberTheory/DirichletCharacter/Basic.lean` (`DirichletCharacter.Even`, `DirichletCharacter.Odd`, `DirichletCharacter.even_or_odd`); `Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` (`gammaFactor`, `Even.LFunction_neg_two_mul_nat_add_one`, `Odd.LFunction_neg_two_mul_nat_sub_one`).
- Main-line paper (paper-adriazola-route) §7.4 (in (7.9) at most one real odd character has weight 1).
- This repository: `lean/Solution/Endgame.lean` (`RHAudit.gamma_ne_zero`), `lean/comparator/endgame.json`.
