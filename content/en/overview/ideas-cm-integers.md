Chebyshev's argument compares the divisibility of an integer with its size, but the middle binomial coefficient gives only constants ([Chebyshev: divisibility against size](#/ideas-chebyshev)). The starting point of this route is a better “integer”: one that comes from an elliptic curve with complex multiplication, is forced to be highly divisible at the inert primes, and whose exponent of divisibility measures exactly the kernel of the smoothed prime sum \(G\). The formal group and the identity are classical or elementary; replacing the single number by maps between lattices is what the route claims to do.

## The formal group at an inert prime

Let the elliptic curve \(E\) have complex multiplication by \(\mathcal O_K\), with \(K\) imaginary quadratic ([[complex-multiplication]]). By Deuring's criterion, for a prime \(p\ge5\) of good reduction, \(E\) is supersingular modulo \(p\) if and only if \(p\) does not split in \(K\); then \(a_p\equiv0\pmod p\), and since \(|a_p|\le2\sqrt p<p\), \(a_p=0\) at the inert primes {{status:classical}}. In [the computations](#/computations?at=toy-finite-field), the curve \(y^2=x^3-x\), with complex multiplication by \(\mathbb Z[i]\), has \(a_p=0\) at 154 of the 301 primes \(5\le p<2000\), exactly those with \(p\equiv3\pmod4\); the curve \(y^2=x^3+x+1\), without complex multiplication, has only 5.

Locally, supersingularity shows up as the height of the formal group ([[formal-groups-height]]). At an inert prime the formal group has height 2, and its logarithm can be taken to be
\[
l(X)=X+\frac{X^{p^2}}p+\frac{X^{p^4}}{p^2}+\cdots .
\]
By induction, the coefficient of \(X^a\) in the inverse series has \(p\)-adic valuation at least \(-(a-1)/(p^2-1)\). The \(a\)-th derivative at 0 is this coefficient times \(a!\), and \(v_p(a!)=a/(p-1)-O(\log a)\), so the net exponent of divisibility is
\[
\frac a{p-1}-\frac a{p^2-1}=\frac{ap}{p^2-1}=a\Bigl(\frac1p+\frac1{p^3}+\frac1{p^5}+\cdots\Bigr)
\]
minus \(O(\log a)\). At a split prime the formal group has height 1, the denominators of the inverse series eat almost all of the divisibility of \(a!\), and nothing is gained {{status:classical}}. This is exactly the exponent written down in step 2 of the announcement: for a theta function \(\theta\) on a CM curve and a period \(\Omega\), \(D^a\theta(0)/\Omega^a\) is divisible by \(p^{a/p+a/p^3+\cdots-O(\log a)}\) ([[invariant-derivation-cm-idea]]). The simplest example is the lemniscatic sine: its derivatives \(A_n=\mathrm{sl}^{(n)}(0)\) are integers, with \(v_3(A_{101})=37\) against \(3\cdot101/8=37.875\) and \(v_7(A_{101})=14\) against \(7\cdot101/48\approx14.73\), while the split primes 5 and 13 do not divide it.

## The exponent is exactly the kernel of the smoothed prime sum

Truncate each term to \(\max(a/p^i-w,0)\) and put \(y=a/w\); the term becomes \(w\,(y/p^i-1)_+\), which is exactly the kernel of the [[smoothed-chebyshev-functions|smoothed Chebyshev function]] \(G(y)=\sum_{n\le y}\Lambda(n)(y/n-1)-y\log y+(1+\gamma)y\). Let \(d\equiv3\pmod4\) be prime and \(\chi\) the quadratic character modulo \(d\). On odd powers of inert primes \(1-\chi(p^i)=2\), on even powers it is 0, and at \(p=d\) it is 1; hence the truncated credit at the inert primes ([[inert-prime-credit]]) satisfies
\[
\sum_{n\le y}\Lambda(n)\bigl(1-\chi(n)\bigr)\Bigl(\frac an-w\Bigr)=a\Bigl(\log\frac aw-1-\gamma+\frac{L'}L(1,\chi)\Bigr)+w\,(G-G_\chi)(y),
\]
where \(G_\chi(y)=\sum_{n\le y}\Lambda(n)\chi(n)(y/n-1)+y\,\tfrac{L'}L(1,\chi)\) ([[inert-prime-identity]]). This is an elementary identity; [the computations](#/computations?at=inert-identity) check it term by term for 12 values of \(d\) and 108 choices of parameters.

The left side is divisibility, the main term on the right is of the order of a size, and their difference is exactly \(w(G-G_\chi)\). So an object divisible at the inert primes exactly this much, whose size is exactly the main term on the right, gives an upper bound for \(G-G_\chi\) when the two are compared. The linear term on the size side comes from the CM period: by the Chowla–Selberg formula the mean logarithmic period is \(\log\Omega=\gamma+\log(2\pi/\sqrt d)-\tfrac{L'}L(1,\chi)\) ([[cm-mean-period]]), and the same constant \(\tfrac{L'}L(1,\chi)\) appears on both sides and cancels {{status:paper}}. The main terms are of order \(a\log a\) and the error to be proved is of order \(\sqrt a\), so the comparison must be exact up to the linear term in \(a\) ([[engine-square-root-saving]]).

## Why a single number is not enough

A single integer such as a lemniscatic number has three defects {{status:paper}}. The first is rounding: the actual exponent at each prime can differ from the smooth one by 1, which adds up over \(p\le n\) to about \(\sum_{p\le n}\log p\approx n\), as large as the linear term. The second: only inert primes appear, with weight \(1-\chi(p)\), so what is measured is \(G-G_\chi\), not \(G\). The third is size: \(\log|A_n|\approx n\log n\), while the inert primes contribute only about \(\tfrac12n\log n\); “divisibility does not exceed size” holds, but with a factor 2 to spare.

Passing to the theta series of \(\mathbb Z[i]\) brings the size down to about \(\sqrt{n!}\), as needed, but then the divisibility falls short: for \(n=120\) the exponent of 3 is 14 where the model asks for \(120\cdot3/8=45\), and the Weierstrass \(\sigma\) function at \(n=101\) gives 13 against 37.9 {{status:paper}}. Small size and high divisibility at the same time is a statement about one particular theta kernel of the route ([[theta-kernel-integrality-inert]], [[valuation-estimate-inert]]); at present it has a Lean proof and no conventional proof written by anyone {{status:unverified}}.

> Accounts differ. The exponent of divisibility in step 2 of the announcement comes out differently on different objects. One check, on the simplest example, the theta function of \(\mathbb Z[i]\), finds an exponent smaller than the announced one; another reading says that for the Weierstrass function of a CM curve the exponent is a known theorem; a third computes the Taylor coefficients of \(E_4\) at the CM point \(\tau=i\) and finds a rate of only \(2n/(p^2-1)\), short of the order \(a/p\) per prime. The three compute different functions, so they do not contradict each other head-on; but there is no agreed answer to which object step 2 holds for as written.

## Maps between lattices instead

The route's repairs address the three defects one by one {{status:paper}}. Against rounding, the single number is replaced by linear maps between lattices, whose divisibility is averaged over the rank instead of being rounded once per prime; the matrix entries of the maps are derivatives at the origin of theta series on definite unitary groups ([[theta-series]], [[iterated-theta-lifts]]). Against the restriction to inert primes, characters are averaged over a host field, which replaces \(G-G_\chi\) by the positive combination that is needed ([from the zeta function to the whole family of characters](#/ideas-family)). Against size, theta series are Gaussian, their norms are Gaussian integrals, for instance \(\|z^a\|^2=a!\) in the Fock model, so the size is about \(\sqrt{a!}\); the volumes of the lattices are controlled by the [[siegel-mass-formula|Siegel mass formula]] and the CM periods. The comparison of divisibility with size is made by a slope inequality, and the multiplicity is supplied by a chain of lifts; see [a chain of theta lifts in place of multiplicity](#/ideas-chain-slopes). A guide that treats only \(\zeta\) writes this comparison as a single main inequality ([[main-inequality-m-exposition]]), which itself is still taken from Lean ([[load-bearing-b-divisibility]]) {{status:unverified}}.

These mechanisms are developed in Part IV: [background: complex multiplication and Hecke operators](#/book/i-bg-cm), [background: formal groups and \(p\)-divisible groups](#/book/i-bg-formal), [divisibility at the inert primes](#/book/i-gain); the sum over inert primes is in [the sum over inert primes](#/book/c-inert), CM periods and heights in [heights of period maps and CM periods](#/book/a-heights).

## Sources

- Classical results from the standard literature: supersingular reduction of CM curves at inert primes (Deuring 1941; Silverman 1986, *The Arithmetic of Elliptic Curves*); height and logarithm of formal groups (Lubin–Tate 1965, Honda 1970); the Chowla–Selberg formula (Chowla–Selberg 1967); the Siegel mass formula.
- Announcement (alpoge-remark) p. 3, timeline item 2 (the exponent of divisibility at inert primes).
- Zeta-case guide (paper-rubinstein-zeta) §I.0–I.3 (Chebyshev's argument with a better “integer”; lemniscatic numbers and the formal-group model; the three defects), §I.4.1 (the numbers for the theta function of \(\mathbb Z[i]\) and the Weierstrass \(\sigma\) function; size and divisibility together as the deepest local statement), §I.7, §I.9.
- Code-map guide (paper-jaswal-zenodo) §1 and p. 5 (the model \((D^a\vartheta)(0)/\Omega^a\): divisibility minus size equals \(G-G_\chi\); the exponent of step 2 for the Weierstrass function is a theorem of Katz), Table 1 (integrality of the theta kernel at inert primes has no reference).
- Architecture guide (paper-naskrecki-guide) §4 (a highly divisible non-zero algebraic integer cannot be small).
- Main-line paper (paper-adriazola-route) §4.4 (Taylor coefficients of \(E_4\) at a CM point), §4.5 (valuation estimate and credit), §5 Proposition 5.1 (the inert-prime identity).
- Long exposition (paper-kramer-unpacking) §5.7 (integrality at the finite places and norms at infinity compared by the product formula).
- The box “Accounts differ”: the failed check on the theta function of \(\mathbb Z[i]\) is the zeta-case guide §I.4.1 and §I.9; “a known theorem for the Weierstrass function” is the reading of the code-map guide; the rate for \(E_4\) is in the main-line paper §4.4.
- Numbers: the computations toy-finite-field (part 1, \(a_p\) of CM curves) and inert-identity; the valuations of the lemniscatic numbers are this book's exact computation, see the page [[invariant-derivation-cm-idea]].
