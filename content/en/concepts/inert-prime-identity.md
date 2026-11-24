## Statement

Let \(\Lambda\) be the [[von-mangoldt-function]], \(\gamma\) Euler's constant, and \(G\), \(G_\chi\) the [[smoothed-chebyshev-functions]]:
\[
G(y)=\sum_{n\le y}\Lambda(n)\Bigl(\frac yn-1\Bigr)-y\log y+(1+\gamma)y,\qquad G_\chi(y)=\sum_{n\le y}\Lambda(n)\chi(n)\Bigl(\frac yn-1\Bigr)+\frac{L'}L(1,\chi)\,y .
\]
For a real character \(\chi\), \(G_\chi\) is this real-valued function.

Theorem (the inert-prime identity). Let \(d>3\) be a prime with \(d\equiv3\pmod4\), \(\chi=(\tfrac\cdot d)\), and call a prime \(p\) with \(\chi(p)=-1\) inert ([[inert-prime-credit]]). For all real numbers \(a\ge w>0\),
\[
2\sum_{p\ \text{inert}}\log p\sum_{i\ \text{odd}}\Bigl(\frac a{p^i}-w\Bigr)_++\log d\sum_{i\ge1}\Bigl(\frac a{d^i}-w\Bigr)_+
=a\Bigl(\log\frac aw-1-\gamma+\frac{L'}L(1,\chi)\Bigr)+w\Bigl(G\Bigl(\frac aw\Bigr)-G_\chi\Bigl(\frac aw\Bigr)\Bigr).
\]

The left side is the sum of the truncated credits of the inert primes (weighted by \(2\log p\)) plus a term at the ramified prime \(d\): a quantity of divisibility. The right side is an explicit main term plus \(w(G-G_\chi)(a/w)\). Without the character the same computation gives:

Corollary (the form without a character). For \(a\ge w>0\) put \(S(a,w)=\sum_{n\le a/w}\Lambda(n)\bigl(\frac an-w\bigr)\). Then
\[
S(a,w)=a\Bigl(\log\frac aw-1-\gamma\Bigr)+w\,G\Bigl(\frac aw\Bigr).
\]

Both are identities, not estimates. The left side involves only prime powers \(n<a/w\), so truncating the sums over the primes and over \(i\) at any \(N\ge a/w\) does not change it.

## Proof

Put \(y=a/w\). By Proposition 3 of [[inert-prime-credit]] the left side equals
\[
\sum_{n\le y}\Lambda(n)\bigl(1-\chi(n)\bigr)\Bigl(\frac an-w\Bigr)=w\sum_{n\le y}\Lambda(n)\Bigl(\frac yn-1\Bigr)-w\sum_{n\le y}\Lambda(n)\chi(n)\Bigl(\frac yn-1\Bigr),
\]
using \(\frac an-w=w\bigl(\frac yn-1\bigr)\). By the definitions of \(G\) and \(G_\chi\),
\[
\sum_{n\le y}\Lambda(n)\Bigl(\frac yn-1\Bigr)=G(y)+y\log y-(1+\gamma)y,\qquad \sum_{n\le y}\Lambda(n)\chi(n)\Bigl(\frac yn-1\Bigr)=G_\chi(y)-\frac{L'}L(1,\chi)\,y .
\]
Substituting and using \(wy=a\) gives
\[
w\bigl(G(y)-G_\chi(y)\bigr)+a\log y-(1+\gamma)a+a\,\frac{L'}L(1,\chi),
\]
which is the right side. The corollary is the same computation without the part with \(\chi\).

The proof uses only two things: \(1-\chi(p^i)\) is \(2\) on odd powers of inert primes, \(0\) on even ones and \(1\) on powers of \(d\); and the linear and \(y\log y\) terms in the definitions of \(G\) and \(G_\chi\). The constant \(-1-\gamma+\frac{L'}L(1,\chi)\) of the identity consists exactly of the constants that make the Mellin transforms of \(G\) and \(G_\chi\) holomorphic at \(s=1\) ([[mellin-transform-chebyshev]]): with wrong constants, \(G-G_\chi\) would acquire a linear term.

## Examples

\(d=7\). Here \(\chi(2)=1\) (\(7\equiv7\pmod8\)), the inert primes are \(p\equiv3,5,6\pmod7\): \(3,5,13,17,19,\dots\), and \(\frac{L'}L(1,\chi)=0.0156357\ldots\).

Take \(a=10\), \(w=1\), \(y=10\). On the left, \(n=3\) (inert, odd power) has weight \(2\), \(n=5\) weight \(2\), \(n=7\) (ramified) weight \(1\), and \(n=2,4,8\) (split) and \(n=9=3^2\) (even power) weight \(0\). So
\[
2\log3\cdot\tfrac73+2\log5\cdot1+\log7\cdot\tfrac37=5.1267+3.2189+0.8340=9.1797 .
\]
On the right: the main term \(10(\log10-1-\gamma+0.0156357)=7.4101\), \(G(10)=1.8608\), \(G_\chi(10)=0.0912\), \(w(G-G_\chi)(10)=1.7696\), total \(9.1797\).

Take \(a=54321\), \(w=3.7\): the left side is \(436331.1166\), the main term \(436347.1962\), \(w(G-G_\chi)(a/w)=-16.0796\), and the two sides differ by \(4.5\times10^{-10}\), within floating-point precision. The main term is about \(4\times10^5\), the difference term only \(16\): for \(10^3\le y\le2\times10^6\), \((G-G_\chi)(y)/\sqrt y\) lies in \([-0.144,\,0.180]\). A term-by-term check for twelve primes \(d\le83\) and \(108\) pairs \((a,w)\) is in [the computations](#/computations?at=inert-identity).

## Role in this problem

This elementary identity is the bridge between the lattices and the zeros: the divisibility of automorphic objects at inert primes becomes here the function \(G-G_\chi\). The accounting ([[seven-inequalities]]) bounds the left side from above by a main term plus errors, the main term being term by term the one here; subtracting, the main terms cancel completely, and what remains is that a weighted sum of values of \(G-G_\chi\) at the nodes is at most the errors ([[main-term-cancellation]]). The term \(\frac{L'}L(1,\chi)\) of the main term cancels against the same term of the CM period on the side of size, and this is why the cancellation can be complete.

With a single quadratic field one controls only the difference \(G-G_\chi\), and the windowed criterion applied to a difference only matches the zeros of \(\zeta\) with those of \(L(s,\chi)\) ([[inert-difference-bound]]). So the route makes the same computation over a host field: the nodes vary with the place, the characters become all characters of the Galois group of the host, the general form of the identity is [[balance-identity|the balance identity]], and averaging over translates and tops then produces the positive combination \(G_{\operatorname{cyc}\psi}\) ([[level]], [[core-inequality]]).

## Sources

- paper-adriazola-route §1 (Result 3, (1.2)), §5.1 Proposition 5.1 and its proof (with the numerical check at \(a=54321\), \(w=3.7\) and the plot of \((G-G_\chi)/\sqrt x\) for \(d=7\)), §4.1 Proposition 4.2 (the form without a character).
- paper-rubinstein-zeta §I.4.4 ((I.22): the coefficient \(1-\chi_d\)).
- alpoge-lean-archive: `Formalism/SizeWindowBrackets/FirstPrimeNeSecondPrime.lean` (`AskMainBalance`, the general form; `askP`, `askD`); `Formalism/LocalRingCardinality/DataParams₂.lean` (`Gfun`, `dlogL`).
- Numerical values: \(\frac{L'}L(1,\chi)\) from the Laurent expansion of the Hurwitz zeta function at \(s=1\) (digamma function and the first generalised Stieltjes constant) with 30 significant digits; \(G\) and \(G_\chi\) by summing over prime powers.
