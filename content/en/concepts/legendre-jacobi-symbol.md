## Definition

Let \(p\) be an odd prime and \(a\) an integer. The **Legendre symbol** is
\[
\Bigl(\frac ap\Bigr)=\begin{cases}0,& p\mid a,\\ 1,& a\ \text{is a non-zero square modulo }p,\\ -1,&\text{otherwise}.\end{cases}
\]
Euler's criterion says \((a/p)\equiv a^{(p-1)/2}\pmod p\). The group \((\mathbb Z/p\mathbb Z)^\times\) is cyclic of even order, and the non-zero squares form exactly the subgroup of index \(2\), so \(a\mapsto(a/p)\) is the unique [[dirichlet-character|Dirichlet character]] of order \(2\) modulo \(p\), called the quadratic character modulo \(p\). It is primitive, with conductor \(p\), and its [[character-parity|parity]] is given by \((-1/p)=(-1)^{(p-1)/2}\).

Let \(n\) be a positive odd integer, \(n=\prod_ip_i^{e_i}\). The **Jacobi symbol** is
\[
\Bigl(\frac an\Bigr)=\prod_i\Bigl(\frac a{p_i}\Bigr)^{e_i},\qquad\Bigl(\frac a1\Bigr)=1 .
\]
It is completely multiplicative in \(a\) and in \(n\), depends only on \(a\bmod n\), takes values in \(\{0,\pm1\}\), and \((a/n)=0\) if and only if \(\gcd(a,n)>1\). As a function of \(a\) it is a real character modulo \(n\).

The law of [[quadratic-reciprocity|quadratic reciprocity]] holds for the Jacobi symbol: for coprime positive odd integers \(m,n\),
\[
\Bigl(\frac mn\Bigr)\Bigl(\frac nm\Bigr)=(-1)^{\frac{m-1}2\cdot\frac{n-1}2},\qquad
\Bigl(\frac{-1}n\Bigr)=(-1)^{\frac{n-1}2},\qquad
\Bigl(\frac2n\Bigr)=(-1)^{\frac{n^2-1}8}.
\]
The right-hand sides of the last two formulas are the characters \(\chi_{-4}(n)\) and \(\chi_8(n)\) modulo \(8\) of [[dirichlet-character]].

## Intuition

The Legendre symbol is the simplest non-principal real character; it records whether \(a\) is a square modulo \(p\). The Jacobi symbol gives up this meaning (see the examples below) and gains computational convenience in exchange: with reciprocity one computes \((a/n)\) like the Euclidean algorithm, without factoring either \(a\) or \(n\). Each step reduces the numerator modulo the denominator, removes the powers of \(2\) from the numerator by the second supplementary law, and swaps numerator and denominator by reciprocity, until the numerator becomes \(1\).

The other side of reciprocity matters more: fix \(a\) and regard \(n\) as the variable. Let \(a\neq0\) be a non-square and \(D\) the discriminant of the quadratic field \(\mathbb Q(\sqrt a)\). Then \(4a/D\) is the square of an integer, and reciprocity gives \((a/n)=(D/n)\) for positive odd \(n\) prime to \(2a\), where \(n\mapsto(D/n)\) depends only on \(n\bmod|D|\). So on positive odd integers, \(n\mapsto(a/n)\) agrees with a Dirichlet character, which is induced by the [[quadratic-character-field|character of a quadratic field]] \(\chi_D\); square factors of \(a\) only add zero values at extra primes. If \(a\) is a square, \(n\mapsto(a/n)\) is identically \(1\) on \(n\) prime to \(a\) and is a principal character. The extension of this function to all integers (including even and negative ones) is the Kronecker symbol ([[quadratic-character-field]]).

## Examples

Modulus \(7\). The non-zero squares are \(1,2,4\) (\(1^2\), \(3^2\equiv2\), \(2^2\)). Euler's criterion: \(3^3=27\equiv-1\pmod7\), so \((3/7)=-1\). Reciprocity gives the same: \((3/7)(7/3)=(-1)^{1\cdot3}=-1\), and \((7/3)=(1/3)=1\).

A Jacobi symbol equal to \(1\) does not mean a square. \((2/15)=(2/3)(2/5)=(-1)(-1)=1\), but \(x^2\equiv2\pmod{15}\) has no solution, since it has none modulo \(3\). On the other hand, \(7\) and \(15\) are both \(\equiv3\pmod4\), so \((7/15)=-(15/7)=-(1/7)=-1\); the direct computation \((7/3)(7/5)=(1/3)(2/5)=-1\) gives the same.

Computing without factoring. Both \(219\) and \(383\) are \(\equiv3\pmod4\), so
\[
\Bigl(\frac{219}{383}\Bigr)=-\Bigl(\frac{164}{219}\Bigr)=-\Bigl(\frac{41}{219}\Bigr)=-\Bigl(\frac{14}{41}\Bigr)=-\Bigl(\frac{2}{41}\Bigr)\Bigl(\frac{7}{41}\Bigr)=-\Bigl(\frac{6}{7}\Bigr)=1 .
\]
The steps are: \(383\equiv164\pmod{219}\); \(164=4\cdot41\) and \((4/219)=1\); \(41\equiv1\pmod4\), so the symbol can be swapped directly, and \(219\equiv14\pmod{41}\); \(41\equiv1\pmod8\), so \((2/41)=1\); swapping again, \(41\equiv6\pmod7\); finally \((6/7)=(-1/7)=-1\). Euler's criterion confirms it: \(219^{191}\equiv1\pmod{383}\).

## Role in this problem

The main line uses both symbols for the field \(K=\mathbb Q(\sqrt{-d})\), \(d\) a prime \(\equiv7\pmod8\). A prime \(\ell\nmid2d\) is inert in \(K\) exactly when \((-d/\ell)=-1\), which by reciprocity, as \(d\equiv3\pmod4\), is \((\ell/d)=-1\); so the character of \(K\) is the Legendre symbol \(\chi_d=(\cdot/d)\) ([[quadratic-character-field]]), and the second supplementary law gives \((2/d)=1\), so \(2\) splits. The same reciprocity shows that every prime \(p\) dividing \(q_1\) splits in \(K\): \(p\) divides \(d+1\), so \((p/d)=(-1/p)(d/p)=(-d/p)=(1/p)=1\) (Lemma 5 of [[sizes-of-data]]). In the [[choice-of-d]] the prime \(d\) is moved from the denominator to the numerator: for \(d\equiv7\pmod8\) and every \(n\ge1\), \((n/d)=(-d/n^\circ)\), with \(n^\circ\) the odd part of \(n\) (Lemma 7 there); so the twists by \((\cdot/d)\) of the characters of one modulus form the family of Jacobi symbols \(n\mapsto(-v/n^\circ)\), \(v\le T^2\), whose mean square is bounded with the Pólya–Vinogradov inequality ([[quadratic-twist-families]], [[polya-vinogradov]]).

## Common pitfalls

In the numerator the symbol is a character; in the denominator one needs reciprocity. \(a\mapsto(a/p)\) is a character modulo \(p\); \(p\mapsto(a/p)\) is at first defined only on odd primes, and only reciprocity shows that it agrees with a Dirichlet character. For composite \(n\), \((a/n)=1\) does not imply that \(a\) is a square modulo \(n\); see \((2/15)\) above.

## Sources

- Ireland–Rosen 1990: Legendre and Jacobi symbols and quadratic reciprocity.
- Davenport 2000: the Jacobi symbol and real characters.
- Lean, commit `72fead10`: `New.chiK`, `New.QuadField.chiK_two` and `New.QuadField.q_eq_iff_chiK_ne_neg_one` in `Lib/General/NumberTheory/ImaginaryQuadraticField.lean`; `New.Parameters.chiK_eq_one_of_dvd` in `New/Reduction/Data/FieldsAndPlaces.lean`; `New.legendreSym_eq_jacobiSym_ordCompl` in `Lib/Analytic/QuadraticTwist.lean`.
