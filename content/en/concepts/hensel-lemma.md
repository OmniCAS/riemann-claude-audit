## Statement

Theorem (Hensel's lemma). Let \(F\) be a complete non-archimedean field with valuation ring \(\mathcal O\), \(f\in\mathcal O[X]\), and \(a\in\mathcal O\) with
\[
|f(a)|<|f'(a)|^2 .
\]
Then there is a unique \(\alpha\in\mathcal O\) with \(f(\alpha)=0\) and \(|\alpha-a|<|f'(a)|\); moreover \(|\alpha-a|=|f(a)/f'(a)|\) and \(|f'(\alpha)|=|f'(a)|\). In particular a simple root modulo \(p\) lifts uniquely to a root in \(\mathbb Z_p\).

## Proof

Newton's iteration \(a_{n+1}=a_n-f(a_n)/f'(a_n)\), \(a_0=a\). Put \(t=|f(a)|/|f'(a)|^2<1\). From the Taylor expansion \(f(x+h)=f(x)+f'(x)h+h^2g(x,h)\) (with \(g\) having coefficients in \(\mathcal O\)), induction gives \(|f'(a_n)|=|f'(a)|\) and \(|f(a_n)|\le|f'(a)|^2t^{2^n}\). Hence \(|a_{n+1}-a_n|=|f(a_n)|/|f'(a)|\le|f'(a)|t^{2^n}\to0\), \((a_n)\) is a Cauchy sequence, and its limit \(\alpha\) satisfies \(f(\alpha)=0\) and \(|\alpha-a|=|a_1-a|=|f(a)/f'(a)|<|f'(a)|\). Uniqueness: if \(\beta\) is another such root, then \(0=f(\beta)-f(\alpha)=(\beta-\alpha)\bigl(f'(\alpha)+(\beta-\alpha)c\bigr)\) with \(|c|\le1\), and \(|\beta-\alpha|<|f'(\alpha)|\) makes the bracket non-zero, so \(\beta=\alpha\).

## Examples

A square root of \(-1\) in \(\mathbb Z_5\): \(f=X^2+1\), \(a=2\), \(f(2)=5\), and \(f'(2)=4\) is a unit. The iteration gives \(a_1=2-5/4\equiv7\pmod{25}\), and \(7^2+1=50\equiv0\pmod{25}\); one more step gives \(57\), with \(57^2+1=3250=125\cdot26\). So the two places of \(\mathbb Q(i)\) above \(5\) correspond to \(i\equiv7\) and \(i\equiv-7\pmod{25}\).

The same argument over a power series ring. Let \(\mathcal O\) be a complete valuation ring and \(a\in\mathcal O\). The cubic \(f(Y)=Y^3+(1-aX)Y-X^2\in\mathcal O[\![X]\!][Y]\) has \(f(0)=-X^2\equiv0\) and \(f'(0)=1-aX\equiv1\pmod X\), so \(0\) is a simple root modulo \(X\). The ring \(\mathcal O[\![X]\!]\) is complete for \((X)\), and the same kind of iteration (here \(Y\mapsto X^2+aXY-Y^3\), a contraction for \((X)\)) converges to the unique root \(Y\in X\mathcal O[\![X]\!]\):
\[
Y=X^2+aX^3+a^2X^4+a^3X^5+(a^4-1)X^6+(a^5-4a)X^7+O(X^8),
\]
with all coefficients polynomials in \(a\) with integer coefficients.

## Role in this problem

The main line uses the form of the second example: the power series ring \(\mathcal O[\![X]\!]\) (\(\mathcal O\) the valuation ring of \(\mathbb C_p\)) is henselian for \((X)\). The equation \(y^2+a_1xy=x^3+x\) of the CM curve says that \(x\) is a root of \(Y^3+(1-a_1X)Y-X^2\) at \(X=y\); this root and the root \(Y\) above are both congruent to the simple root \(0\) modulo \((y)\), so they agree, and \(x=Y(y)\) is an integral power series in \(y\) as soon as \(a_1\) is integral. This is the first step towards the integrality of the formal group of the CM curve, the formal parameter and the Frobenius congruence for \(\theta\) ([[frobenius-congruence-theta]], [[formal-groups-height]]).

## Sources

- Neukirch 1999 (*Algebraic Number Theory*); Serre 1973 (*A Course in Arithmetic*); Cassels 1986 (*Local Fields*).
- Mathlib: `hensels_lemma`, `HenselianRing`.
- Lean (commit `72fead10`): `Lib/CM/FormalGroup/IntegralParameter.lean` (`New.exists_isRoot_cubic_constantCoeff_eq_zero`: the cubic has a root in \(X\mathcal O[\![X]\!]\); `New.CMLattice.taylorVia_translatedX_mem_integralSeriesRing`: \(x\in\mathcal O[\![y]\!]\)).
- Liu, *The Rhythm of Primes*, §11.2, Theorem 11.3 (iii), p. 47; Appendix B.9, p. 465.
