## Definition

**Legendre symbol.** Let \(p\) be an odd prime and \(a\in\mathbb Z\):

\[
\Bigl(\frac ap\Bigr)=\begin{cases}0,& p\mid a,\\ 1,& a\ \text{is a non-zero square modulo }p,\\ -1,&\text{otherwise}.\end{cases}
\]

**Euler's criterion**: \((a/p)\equiv a^{(p-1)/2}\pmod p\). Since \((\mathbb Z/p)^\times\) is cyclic of even order, the squares form exactly the subgroup of index 2, so \(a\mapsto(a/p)\) is the unique [[dirichlet-character|Dirichlet character]] of order 2 modulo \(p\), the quadratic character modulo \(p\); its conductor is \(p\), and its parity is given by \((-1/p)=(-1)^{(p-1)/2}\).

**Jacobi symbol.** Let \(n\) be a positive odd integer, \(n=\prod_ip_i^{e_i}\):
\[
\Bigl(\frac an\Bigr)=\prod_i\Bigl(\frac a{p_i}\Bigr)^{e_i},\qquad\Bigl(\frac a1\Bigr)=1 .
\]
It is multiplicative in \(a\) and in \(n\), depends only on \(a\bmod n\), takes values in \(\{0,\pm1\}\), and \((a/n)=0\) if and only if \(\gcd(a,n)>1\). As a function of \(a\) it is a real character modulo \(n\).

**[[quadratic-reciprocity|Quadratic reciprocity]] (Jacobi form).** For coprime positive odd \(m,n\):
\[
\Bigl(\frac mn\Bigr)\Bigl(\frac nm\Bigr)=(-1)^{\frac{m-1}2\cdot\frac{n-1}2},\qquad
\Bigl(\frac{-1}n\Bigr)=(-1)^{\frac{n-1}2}=\chi_4(n),\qquad
\Bigl(\frac2n\Bigr)=(-1)^{\frac{n^2-1}8}=\chi_8(n).
\]

In Mathlib, `legendreSym p a` (note the order: the prime first) is defined as `quadraticChar (ZMod p) a`; `jacobiSym a b` is the product of Legendre symbols over the list of prime factors of `b`, with notation `J(a | b)`; reciprocity is `legendreSym.quadratic_reciprocity` and `jacobiSym.quadratic_reciprocity`, the supplementary laws `jacobiSym.at_neg_one` and `jacobiSym.at_two`.

## Intuition

The Legendre symbol is the simplest non-trivial real character; it records whether \(a\) is a square. The Jacobi symbol gives up this meaning (see the example below) in exchange for convenience: with reciprocity one computes \((a/n)\) like the Euclidean algorithm, without factoring \(a\). More important is the other side of reciprocity: for fixed \(a\), \(n\mapsto(a/n)\) is also a character, of modulus dividing \(4|a|\). This is the character of a quadratic field: how a prime \(p\) splits in \(\mathbb Q(\sqrt a)\) depends only on the class of \(p\) modulo \(4|a|\) ([[quadratic-character-field]]).

## Examples

**Modulo 7.** The non-zero squares are \(1,2,4\) (\(1^2,3^2\equiv2,2^2\)). Euler's criterion: \(3^3=27\equiv-1\pmod7\), so \((3/7)=-1\). Reciprocity gives the same: \((3/7)(7/3)=(-1)^{1\cdot3}=-1\) and \((7/3)=(1/3)=1\).

**The Jacobi symbol does not mean “is a square”.** \((2/15)=(2/3)(2/5)=(-1)(-1)=1\), but \(x^2\equiv2\pmod{15}\) has no solution, since it has none modulo 3.

**Computing with reciprocity.** \(7\) and \(15\) are both \(\equiv3\pmod4\), so \((7/15)=-(15/7)=-(1/7)=-1\). Directly: \((7/3)(7/5)=(1/3)(2/5)=1\cdot(-1)=-1\).

**Computing without factoring.** \(219\) and \(383\) are both \(\equiv3\pmod4\), so
\[
\Bigl(\frac{219}{383}\Bigr)=-\Bigl(\frac{164}{219}\Bigr)=-\Bigl(\frac{41}{219}\Bigr)=-\Bigl(\frac{14}{41}\Bigr)=-\Bigl(\frac{7}{41}\Bigr)=-\Bigl(\frac{6}{7}\Bigr)=1 .
\]
The steps use: \(383\equiv164\pmod{219}\); \(164=4\cdot41\); \(41\equiv1\pmod4\), so the symbol flips without sign, and \(219\equiv14\pmod{41}\); \(41\equiv1\pmod8\), so \((2/41)=1\); flip again, \(41\equiv6\pmod7\); \((6/7)=(-1/7)=-1\). Check by factoring \(219=3\cdot73\): \((3/383)=-(383/3)=-(2/3)=1\) and \((73/383)=(383/73)=(18/73)=(2/73)=1\), with product 1.

**Supplementary law.** \((2/n)\) for \(n\equiv1,3,5,7\pmod8\) is \(1,-1,-1,1\), which is \(\chi_8\) in the table of [[dirichlet-character]].

## Role in this problem

- **Twists.** The characters coming from host fields are the twists \(\operatorname{tw}(\xi,q,d,i,j)(a)=\xi(a)(a/q)^i(a/d)^j\) ([[twists-zero-free-boxes]]). The archive writes the two Legendre-symbol factors with Mathlib's `jacobiSym` (`TwistAny.lean`) {{status:code-review}}.
- **The primes of a host.** Host data require primes \(q\equiv3\pmod8\) and \(d\equiv7\pmod{16}\) with \((-d/q)=1\) ([[host]]); Proposition 9.5 of the main-line paper builds the host field from them ([[host-field-existence]]) {{status:paper}}.
- **Inert primes.** A prime \(\ell\nmid 2d\) is inert in \(\mathbb Q(\sqrt{-d})\) if and only if \((-d/\ell)=-1\). The archive's `GlobalTheory.Survey.InertPlacesGoodSet.inert_jacobi` derives `jacobiSym (-(D.host.d : ℤ)) l ≠ 1` from inertness {{status:code-review}}. In the inert-prime identity of Part III, the quadratic character modulo \(d\) is \((n/d)\) ([[inert-prime-identity]], [[local-excess-ask]]).
- **Auxiliary primes.** Proposition 8.7 (§8.6) of the main-line paper bounds sums of Legendre symbols over candidate primes \(q\equiv3\pmod8\); its proof uses reciprocity for the Jacobi symbol and detects the class of \(q\) modulo 8 with the four characters modulo 8 ([[jacobi-sums-over-primes]]) {{status:paper}}. §9.4 also lists quadratic reciprocity among the classical facts on which the size lemmas of the host construction depend {{status:unverified}}.

## Common pitfalls

- **Mathlib's argument order.** `legendreSym p a` is \((a/p)\) and `jacobiSym a b` is \((a/b)\): the orders are opposite.
- **\((a/n)=1\) does not imply that \(a\) is a square modulo \(n\)** (for composite \(n\)); see \((2/15)\) above.
- **“Jacobi sums over primes” are not [[jacobi-sum|Jacobi sums]].** The former are sums of Legendre symbols over a set of primes, the latter a convolution of two characters over a finite field.
- **A character in the numerator; in the denominator only through reciprocity.** \(a\mapsto(a/p)\) is a character modulo \(p\); \(p\mapsto(a/p)\) is at first defined only on primes and becomes a Dirichlet character, the Kronecker symbol, only through reciprocity ([[quadratic-character-field]]).

## Sources

- Ireland–Rosen 1990 (*A Classical Introduction to Modern Number Theory*): Legendre and Jacobi symbols and quadratic reciprocity.
- Mathlib (pinned version, tag v4.33.1): `Mathlib/NumberTheory/LegendreSymbol/Basic.lean` (`legendreSym`, `legendreSym.eq_pow`, `legendreSym.eq_one_iff`); `Mathlib/NumberTheory/LegendreSymbol/QuadraticReciprocity.lean` (`legendreSym.quadratic_reciprocity`, `legendreSym.at_two`); `Mathlib/NumberTheory/LegendreSymbol/JacobiSymbol.lean` (`jacobiSym`, `jacobiSym.quadratic_reciprocity`, `jacobiSym.quadratic_reciprocity_three_mod_four`, `jacobiSym.at_neg_one`, `jacobiSym.at_two`).
- Main-line paper (paper-adriazola-route) §8.6 Proposition 8.7, §9.4, Proposition 9.5.
- Archive: `src/Development/AutomorphicArithmetic/CharacterBoxes/TwistAny.lean`; `src/Development/AbelianVarietyTheory/Counterexamples/HeckeCharacterExamples/InertPlacesGoodSet.lean` (`inert_jacobi`).
