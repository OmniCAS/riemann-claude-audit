## Content

Condition (W1) asks for exponents of divisibility that are smooth functions of the prime powers. Derivatives of functions on an elliptic curve with complex multiplication ([[complex-multiplication]]) can have this property. The simplest example is the lemniscate sine \(\mathrm{sl}\), the inverse of \(t\mapsto\int_0^tdu/\sqrt{1-u^4}\). It satisfies \(\mathrm{sl}''=-2\,\mathrm{sl}^3\), and the numbers \(A_n=\mathrm{sl}^{(n)}(0)\) computed from this equation are integers, non-zero only for \(n\equiv1\pmod4\):
\[
A_1=1,\quad A_5=-12,\quad A_9=3024,\quad A_{13}=-4390848,\quad\dots
\]
The curve \(y^2=1-x^4\) has complex multiplication by \(\mathbb Z[i]\), and the primes \(p\equiv3\pmod4\) are inert in \(\mathbb Z[i]\). Computations for the lemniscate sine show that, for every inert prime that has been tested, the exponent of \(p\) in \(A_n\) is close to
\[
\frac{np}{p^2-1}=n\Bigl(\frac1p+\frac1{p^3}+\frac1{p^5}+\cdots\Bigr),
\]
whereas split primes need not divide \(A_n\). This is a computation for one example, not a general theorem.

The formal group gives a heuristic explanation ([[formal-groups-height]]). At an inert prime the formal group of a CM curve has height \(2\), and its logarithm behaves like \(X+X^{p^2}/p+X^{p^4}/p^2+\cdots\). The coefficients of the inverse series therefore lose about \(a/(p^2-1)\) in \(p\)-adic valuation, while an \(a\)-th derivative multiplies by \(a!\), of valuation about \(a/(p-1)\). The difference is
\[
a\Bigl(\frac1{p-1}-\frac1{p^2-1}\Bigr)=\frac{ap}{p^2-1},
\]
in which only odd powers of \(p\) occur; this is the signature of an inert prime. At a split prime the formal group has height \(1\), the logarithm has the denominator \(p^j\) already in degree \(p^j\), the inverse series loses about \(a/(p-1)\), which cancels the whole valuation of \(a!\), and there is no gain. The explanation does not guarantee the same rate for other functions: the same computation for the Taylor coefficients of the Eisenstein series \(E_4\) at the CM point \(i\) gives only the rate \(2n/(p^2-1)\), far below this one. What the route needs is this kind of divisibility at inert primes for the particular theta functions of its chain, which is what the part on the finite places has to establish ([[inert-prime-credit]]).

Now subtract a large weight \(w\). Each term \(a/p^i\) becomes
\[
\Bigl(\frac a{p^i}-w\Bigr)_+=w\Bigl(\frac y{p^i}-1\Bigr)_+,\qquad y=\frac aw,
\]
exactly the ramp of \(G\), magnified \(w\) times. Summing over the inert primes of \(\mathbb Q(\sqrt{-d})\) with weights \(2\log p\) gives an exact identity ([[inert-prime-identity]]):

Proposition. Let \(d>3\) be a prime with \(d\equiv3\pmod4\), let \(\chi\) be the quadratic character modulo \(d\), and call \(p\) inert when \(\chi(p)=-1\). For all real \(a\ge w>0\),
\[
2\sum_{p\ \text{inert}}\ \sum_{i\ \text{odd}}\log p\Bigl(\frac a{p^i}-w\Bigr)_++\log d\sum_{i\ge1}\Bigl(\frac a{d^i}-w\Bigr)_+
=a\Bigl(\log\frac aw-1-\gamma+\frac{L'}{L}(1,\chi)\Bigr)+w\,(G-G_\chi)\Bigl(\frac aw\Bigr),
\]
where \(G_\chi(y)=\sum_{n\le y}\Lambda(n)\chi(n)(y/n-1)+y\,\frac{L'}{L}(1,\chi)\).

The proof takes one line: for a prime power \(n=p^i\), the number \(1-\chi(n)\) is \(2\) when \(p\) is inert and \(i\) is odd, \(1\) when \(p=d\), and \(0\) otherwise. So the left side is \(w\sum_{n\le y}\Lambda(n)(1-\chi(n))(y/n-1)\), and inserting the definitions of \(G\) and \(G_\chi\) gives the right side.

So whenever the exponents of divisibility of a geometric object at inert primes have this smooth shape, their sum over the primes measures \(G-G_\chi\). This answers (W1), and (W3) up to the one character \(\chi\).

### From one quadratic field to all characters

A single quadratic field controls only the difference \(G-G_\chi\), and a difference cannot be fed directly into Landau's criterion: a real zero of \(L(s,\chi)\) would give a pole with the wrong sign. The route needs \(G\) itself, or for a general primitive character \(\psi\) the positive combination \(G_{\mathrm{cyc}\,\psi}\). For \(\zeta\) the construction uses two auxiliary primes \(q\equiv3\pmod8\) and \(d\equiv7\pmod{16}\) with \(q\mid d+1\); then \(\chi_d(2)=\chi_d(q)=1\), and the primes \(2\) and \(q\) can be omitted. The prime powers are sorted into two rows according to the value of \(\chi_q\) and into about \(x^{2+8\varepsilon}\) columns according to their odd residue class modulo \(4n\) taken up to sign; a set of columns of density \(\delta\) in one row is distinguished, with weight about \(b=\exp(x^\varepsilon)\), while the other cells have tiny weights. Averaging over the translates of the distinguished columns removes the dependence on the column, and what remains is weighted by \((1+\chi_q)(1-\chi_d)=1+\chi_q-\chi_d-\chi_q\chi_d\). Provided the inequalities of the accounting hold (they are supplied by the fourth and fifth layers of the argument), the averaging gives
\[
G(x)+G_{\chi_q}(x)-G_{\chi_d}(x)-G_{\chi_q\chi_d}(x)\le x^{1/2+O(\varepsilon)} .
\]
The three twisted terms are small because \(q\) and \(d\) are chosen well: their logarithms are powers of \(x\), and a mean square over the family of quadratic twists shows that, for all but a tiny proportion of candidates, the sums up to \(x\) are of size about \(\sqrt x\). This step uses no hypothesis about zeros near \(\operatorname{Re}s=\tfrac12\), so there is no circularity ([auxiliary primes and host fields](#/book/part-host)). For a general \(\psi\) the columns are replaced by the Galois group of an abelian CM host field containing the powers of \(\psi\), and the shares of a set of "tops" give the powers of \(\psi\) the positive weight \(\tfrac1{3o+1}\) ([[host]], [[balance-identity]], [the excess and the bound at a point](#/book/x-excess)).

## Examples

Computed exactly in rationals from the differential equation up to \(n=101\):

| \(p\) | \(3\) | \(7\) | \(11\) | \(19\) | \(23\) | \(31\) |
|---|---|---|---|---|---|---|
| exponent of \(p\) in \(A_{101}\) | \(37\) | \(14\) | \(9\) | \(5\) | \(4\) | \(3\) |
| \(101p/(p^2-1)\) | \(37.88\) | \(14.73\) | \(9.26\) | \(5.33\) | \(4.40\) | \(3.26\) |

The split primes \(5\), \(13\), \(17\), \(29\) do not divide \(A_{101}\). Split primes are not excluded altogether, for instance \(157\mid A_{101}\); the point is that nothing forces them to divide.

The identity can be checked with very small numbers. Take \(d=7\) (\(\chi(2)=1\), \(\chi(3)=\chi(5)=-1\)), \(a=10\) and \(w=1\). On the left only the first powers of \(p=3,5\) and one term for \(7\) occur:
\[
2\bigl(\log3\cdot\tfrac73+\log5\cdot1\bigr)+\log7\cdot\tfrac37=9.1797 .
\]
On the right, with \(\frac{L'}{L}(1,\chi)=0.015636\), \(G(10)=1.860798\) and \(G_\chi(10)=0.091155\), one gets \(10(\log10-1-\gamma+0.015636)+1.860798-0.091155=9.1797\); the two sides differ by less than \(10^{-15}\).

## Role in this problem

This identity is the bridge between lattices and zeros: here the divisibility of geometric objects becomes \(G\). Its full proof and a numerical check at \(d=7\), \(a=54321\) are in the chapter [the sum over inert primes](#/book/c-inert), and the credit \(ap/(p^2-1)\) at an inert prime is [[inert-prime-credit]].

## Sources

- Deuring 1941 (reduction of CM curves at inert primes); Lubin–Tate 1965, Honda 1970 (formal groups and their logarithms); Hurwitz 1899 (the Taylor coefficients of the lemniscate functions).
- paper-rubinstein-zeta §I.3 (\(A_n\), the table and (I.9)–(I.11)), §I.4, §I.5–§I.6 (the table for \(\zeta\) and the averaging), §I.9 (item 2 of the timeline could not be reproduced in the simplest example).
- paper-adriazola-route §4.4 (the test with \(E_4\)), §5.1 (Result 3, Proposition 5.1, the numerics for \(d=7\)), §5.2, §7.4.
- alpoge-remark, item 2 of the timeline (the invariant derivation on a CM curve).
- alpoge-lean-archive: `src/Formalism/SizeWindowBrackets/FirstPrimeNeSecondPrime.lean` (`AskMainBalance`, the general form of the sum over inert primes over a Galois group); `src/Formalism/SizeWindowBrackets/ChainSlopeWindows/StronglyIrreducible.lean` (`colour_balance`, its proof).
- Numerics: \(A_n\) computed exactly in rationals in Python; \(\frac{L'}{L}(1,\chi)\) and \(G\) with mpmath.
