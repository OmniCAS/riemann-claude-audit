## Definition

We keep the notation \(0<\varepsilon<\tfrac1{52}\), \(z=Y^{\varepsilon/5}\), \(z'=z(\log Y)^2\) of [[window-pair]], and fix \(M\ge1\) (for \(\zeta\) take \(M=1\); for a primitive character \(\psi\), its conductor) and the window exponent \(K\ge1\).
For a non-principal character \(\chi\) we use the complex function of [[smoothed-chebyshev-functions]],
\[
\widehat G_\chi(y)=\sum_{n\le y}\Lambda(n)\chi(n)\Bigl(\frac yn-1\Bigr)+y\,\frac{L'}{L}(1,\chi).
\]

Definition 1 (twists). Let \(q,d\) be primes, \(\xi\) a character modulo \(M\) and \(i,j\in\{0,1\}\). The **twist** is the function
\[
\operatorname{tw}(\xi,q,d,i,j)(a)=\xi(a)\Bigl(\frac aq\Bigr)^i\Bigl(\frac ad\Bigr)^j ,\qquad (a,2Mqd)=1 .
\]
On the integers prime to \(2Mqd\) it is given by a character; the primitive character inducing it is written \(\chi=\chi(\xi,q,d,i,j)\): \(\chi\) is primitive and \(\chi(a)=\operatorname{tw}(\xi,q,d,i,j)(a)\) for every \((a,2Mqd)=1\) ([[induced-character]]).

Definition 2 (zero-free boxes). \(L(s,\chi)\) has a **zero-free box** of height \(Q\) if \(L(s,\chi)\ne0\) on
\[
\operatorname{Re}s>1-\tfrac1{400},\qquad|\operatorname{Im}s|\le Q .
\]
The two heights used are \(h_0=8Me^{z}\) and \(h_1=8Me^{z+z'}\).

Definition 3 (good pairs). A pair of primes \((q,d)\) is a **good pair** for \((M,\varepsilon,Y,X)\) if

(P1) \((q,d)\) is a [[window-pair|window pair]] for \((\varepsilon,Y)\), and \(\gcd(M,qd)=1\);

(P2) for every character \(\xi\) modulo \(M\) and every \((i,j)\ne(0,0)\), \(\chi=\chi(\xi,q,d,i,j)\) satisfies, for all \(Y\le y\le X\),
\[
|\widehat G_\chi(y)|\le y^{1/2+\varepsilon/2},\qquad\Bigl|\frac{L'}{L}(1,\chi)\Bigr|\le4\log y ;
\]

(P3) for every real primitive character \(\rho\) whose conductor divides \(8M\) and every \((i,j)\ne(0,0)\), \(L(s,\chi(\rho,q,d,i,j))\) has a zero-free box of height \(h_j\).

The route needs the statement (GP): with \(X=Y^K\), good pairs exist for every large \(Y\) ([[existence-of-good-pairs]]).

## Intuition

The characters in (P2) have enormous conductors: the conductor of \(\chi\) divides \(8Mqd\), with \(\log q\approx z\) and \(\log d\approx z'\), so for \(j=1\), \(\log f(\chi)\asymp Y^{\varepsilon/5}(\log Y)^2\). The range where the bound is needed is only \(Y\le y\le Y^K\), \(\log y\le K\log Y\): \(y\) is at most a fixed power of \(\log f(\chi)\). For one given character, a bound \(y^{1/2+\varepsilon/2}\) in this range is as strong as GRH: if \(L(s,\chi)\) satisfies GRH, the explicit formula gives \(|\widehat G_\chi(y)|\ll y^{1/2}\log f(\chi)\), which is indeed at most \(y^{1/2+\varepsilon/2}\) because \(y\ge Y\) and \(\varepsilon/2>\varepsilon/5\); conversely, without GRH, present methods give no such bound for a single character.

(P2) is also not only about the primes \(n\le y\): \(\widehat G_\chi(y)=-y\int_y^\infty\psi(u,\chi)u^{-2}\,du\) contains \(L'/L(1,\chi)\), hence all primes. Truncating the sum at \(Z=Y^{400K}\),
\[
\widehat G_\chi(y)=-\sum_{n\le Z}\Lambda(n)\chi(n)\min\Bigl(1,\frac yn\Bigr)-y\sum_{n>Z}\frac{\Lambda(n)\chi(n)}n ,
\]
the first part is controlled by a mean square over \(q\) (or \(d\)), the second by zero-free boxes as in (P3) ([[tail-and-log-derivative]]). The width \(\tfrac1{400}\) of the box is far larger than the width \(c/\log f(\chi)\approx Y^{-\varepsilon/5}\) of the classical zero-free region, so (P3) is not a classical theorem but a property that holds for almost every candidate; it comes from a zero-density estimate ([[zero-density-box]]).

## Example

With the toy parameters \(Y=e^2\), \(z=5\), \(z'=20\), far outside the range of the theorem, \((q,d)=(19,43319)\) satisfies all the congruences and size conditions of a window pair (see [[window-pair]]). For \(\zeta\) (\(M=1\)), (P2) involves three characters: \((\tfrac\cdot{19})\), of conductor \(19\), odd; \((\tfrac\cdot{43319})\), of conductor \(43319\), odd; and their product, of conductor \(19\cdot43319=823061\), even. (P3) involves \(\rho\in\{1,\chi_{-4},\chi_8,\chi_{-8}\}\) and the three \((i,j)\), twelve real characters in all. For \(\chi=(\tfrac\cdot{19})\), the Hurwitz zeta function gives \(L(1,\chi)\approx0.7207\) and \(\tfrac{L'}L(1,\chi)\approx-0.0849\), and \(|\widehat G_\chi(y)|/\sqrt y\le0.85\) for \(10^2\le y\le10^5\). See [the computations](#/computations?at=aux-pairs).

## Role in this problem

A good pair supplies the two auxiliary primes of the host field ([[host]]). (P2) gives the conditions (E5), (E6) on the bounded characters of the host conditions, and its constant \(4\) is the constant of the host requirement ([[host-conditions]]); (P3) excludes exceptional real zeros of the real characters whose conductor contains \(q\) or \(d\), which gives the bound at the thin scales ([[real-box-thin-scale]]); (P1) gives the congruences the host needs. For a single character (P2) is a statement of the strength of GRH; why it is not circular is explained in [[load-bearing-a-twisted-bounds]].

## Sources

- paper-adriazola-route Result 5, the opening of §8 (the ranges of the two primes and the bounds needed), §8.2 Lemma 8.2 (the truncation identities).
- paper-rubinstein-zeta §III.1, Theorem III.1.1 (a)–(e) and remarks (1)–(4) after it; §I.6, the discussion of circularity after Estimate B.
- paper-jaswal-zenodo §3.8 (a description of PairGood and PairEx).
- alpoge-lean-archive: `Development/AutomorphicArithmetic/CharacterBoxes/PairGood.lean` (`tw`, `ZeroBox`, `height`, `PairGood`, `PairEx`); `Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/Analytic.lean` (`An.gChi`, `An.logDerivativeAtOne`, `An.Induces`).
