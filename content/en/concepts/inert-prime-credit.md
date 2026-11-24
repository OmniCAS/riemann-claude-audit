## Definition

Let \(d\equiv3\pmod4\) be a prime and \(\chi=(\tfrac\cdot d)\). A prime \(p\ne d\) is **inert** if \(\chi(p)=-1\), that is, if \(p\) stays prime in \(\mathbb Q(\sqrt{-d})\) ([[prime-splitting-ramification]], [[quadratic-character-field]]).

For a prime \(p\) and an integer \(a\ge1\), split the \(p\)-adic valuation of \(a!\) by the parity of the powers:
\[
v_p(a!)=O_p(a)+E_p(a),\qquad O_p(a)=\sum_{i\ \text{odd}}\Bigl\lfloor\frac a{p^i}\Bigr\rfloor,\qquad E_p(a)=\sum_{i\ \text{even},\ i\ge2}\Bigl\lfloor\frac a{p^i}\Bigr\rfloor .
\]
The **credit** of an inert prime \(p\) at weight \(a\) is the odd half with the floors removed,
\[
c_p(a)=\sum_{i\ \text{odd}}\frac a{p^i}=\frac{ap}{p^2-1}.
\]
Given a **node** \(w>0\), the **truncated credit** is \(\sum_{i\ \text{odd}}\bigl(\frac a{p^i}-w\bigr)_+\), where \(y_+=\max(y,0)\). With \(x=a/w\) there is the ramp identity
\[
\Bigl(\frac a{p^i}-w\Bigr)_+=w\Bigl(\frac x{p^i}-1\Bigr)_+ ,
\]
so the truncated credit sees only the prime powers \(p^i<x\), with exactly the ramp weight \((x/n-1)_+\) of the [[smoothed-chebyshev-functions]].

Proposition 1 (Legendre). \(v_p(a!)=\sum_{i\ge1}\lfloor a/p^i\rfloor=\dfrac{a-s_p(a)}{p-1}\), where \(s_p(a)\) is the sum of the base-\(p\) digits of \(a\).

Proposition 2 (the sizes of the halves). \(\dfrac a{p-1}=\dfrac{ap}{p^2-1}+\dfrac a{p^2-1}\), and
\[
0\le c_p(a)-O_p(a)<\tfrac12\bigl(\log_pa+1\bigr)+\tfrac43 .
\]

Proposition 3 (the odd half is the signature of an inert prime). For a prime power \(p^i\) with \(p\ne d\), \(1-\chi(p^i)\) equals \(2\) when \(p\) is inert and \(i\) is odd, and \(0\) otherwise; \(1-\chi(d^i)=1\). Hence for \(a\ge w>0\),
\[
\sum_{n\le a/w}\Lambda(n)\bigl(1-\chi(n)\bigr)\Bigl(\frac an-w\Bigr)=2\sum_{p\ \text{inert}}\log p\sum_{i\ \text{odd}}\Bigl(\frac a{p^i}-w\Bigr)_++\log d\sum_{i\ge1}\Bigl(\frac a{d^i}-w\Bigr)_+ .
\]

The right side is the left side of [[inert-prime-identity|the inert-prime identity]]: the truncated credits, weighted by \(2\log p\) and summed over the inert primes.

## Proof

Proposition 1. Among \(1,\dots,a\) exactly \(\lfloor a/p^i\rfloor\) numbers are divisible by \(p^i\); a number \(n\) divisible exactly by \(p^{v_p(n)}\) is counted once for each \(i=1,\dots,v_p(n)\), so \(v_p(a!)=\sum_{n\le a}v_p(n)=\sum_i\lfloor a/p^i\rfloor\). Writing \(a=\sum_ja_jp^j\) with \(0\le a_j<p\), \(\lfloor a/p^i\rfloor=\sum_{j\ge i}a_jp^{j-i}\), and summing over \(i\ge1\) gives \(\sum_ja_j(p^j-1)/(p-1)=(a-s_p(a))/(p-1)\).

Proposition 2. Geometric series give \(\sum_{i\ \text{odd}}p^{-i}=\frac{p^{-1}}{1-p^{-2}}=\frac p{p^2-1}\) and \(\sum_{i\ \text{even},i\ge2}p^{-i}=\frac1{p^2-1}\), with sum \(\frac1{p-1}\). The upper bound \(O_p(a)\le c_p(a)\) comes from \(\lfloor y\rfloor\le y\). For the lower bound let \(I\) be the number of odd \(i\) with \(p^i\le a\), so \(I\le\frac12(\log_pa+1)\); with \(\lfloor y\rfloor>y-1\),
\[
O_p(a)>\sum_{i\ \text{odd},\ p^i\le a}\frac a{p^i}-I=c_p(a)-\sum_{i\ \text{odd},\ p^i>a}\frac a{p^i}-I .
\]
If \(i_0\) is the least odd number with \(p^{i_0}>a\), the tail is at most \(\frac a{p^{i_0}}\cdot\frac1{1-p^{-2}}<\frac{p^2}{p^2-1}\le\frac43\).

Proposition 3. For \(p\ne d\), \(\chi(p^i)=\chi(p)^i\): it is \(1\) when \(p\) splits and \((-1)^i\) when \(p\) is inert, and \(\chi(d)=0\). For \(n\le a/w\), \(a/n-w\ge0\), and for \(n>a/w\) the ramp vanishes, so the left side is a sum of ramps over all prime powers; grouping by the value of \(1-\chi(n)\) gives the right side.

## Intuition

That the credit is exactly the odd half of the valuation of \(a!\) comes from the formal group of a CM elliptic curve at an inert prime. There the reduction is supersingular, the formal group has height \(2\), and its logarithm looks like \(X+X^{p^2}/p+X^{p^4}/p^2+\cdots\); the coefficient of degree \(a\) of the inverse series loses about \(a/(p^2-1)\) in valuation, while an \(a\)-th derivative multiplies by \(a!\), whose valuation is about \(a/(p-1)\). The difference is
\[
a\Bigl(\frac1{p-1}-\frac1{p^2-1}\Bigr)=\frac{ap}{p^2-1}=a\Bigl(\frac1p+\frac1{p^3}+\cdots\Bigr),
\]
in which only odd powers of \(p\) occur. At a split prime the formal group has height \(1\), the inverse series loses about \(a/(p-1)\), which cancels the whole valuation of \(a!\), and there is no gain ([[valuation-estimate-inert]]).

Why the node appears can be read in two ways. In the proof of the valuation estimate, the polynomial that is differentiated is a product of minors at the places; the node fixes the number of columns, hence of minors, at a place, and each minor absorbs at most one derivative in the direction linked by the Frobenius, so the loss at the scale \(p^i\) is at most \(\min(a/p^i,w)\) and what survives is \((a/p^i-w)_+\). The other reading is the ramp identity: the node fixes the scale \(x=a/w\) at which prime powers are tested. At one place the exponent of an inert prime \(p\) has the form \(\sum_{h\ \text{odd}}(a/p^h-w_h)_+\) minus small losses, where \(w_h\) is the node at the place reached by the Frobenius of \(p^h\) followed by complex conjugation (the partner map of [[host]]).

The nodes come in two sizes. At the distinguished places \(w\approx b=\exp(x^\varepsilon)\) and \(a\approx xb\): one differentiates about \(xb\) times, yet only prime powers up to \(x\) matter; each contributes about \(b\) times its ramp value, and the rounding errors disappear after division by \(b\). At the other places the nodes are small, and the scale \(a/w\) they test is at least \(\tfrac13\exp(x^{\varepsilon/3})\), where the distribution of primes in the relevant progressions is known unconditionally with an error better than any power of \(x\). The nodes are positive integers, so \(a\ge\tfrac13\exp(x^{\varepsilon/3})\), which forces \(b\) to be exponential in a power of \(x\) ([[rank-scale-relation]]).

## Examples

\(p=3\), \(a=100\): \(100=10201_3\), \(s_3(100)=4\), and \(v_3(100!)=33+11+3+1=48=(100-4)/2\). The odd half is \(O_3=33+3=36\) against the credit \(c_3(100)=37.5\); the even half is \(E_3=11+1=12\) against \(100/8=12.5\). \(p=7\), \(a=100\): \(v_7(100!)=14+2=16\), with \(O_7=14\) against \(c_7=14.58\) and \(E_7=2\) against \(2.08\).

A node. \(a=81\), \(p=3\), \(w=2\): \(a/3-w=25\), \(a/27-w=1\), \(a/243-w<0\), so the truncated credit is \(26\), against the untruncated credit \(30.375\). In terms of the ramp, \(x=40.5\), \(w(x/3-1)=25\) and \(w(x/27-1)=1\): only the terms with \(p^i<40.5\) remain.

An example that shows the credit. The lemniscate sine \(\operatorname{sl}\) satisfies \(\operatorname{sl}''=-2\operatorname{sl}^3\), \(\operatorname{sl}(0)=0\), \(\operatorname{sl}'(0)=1\); the curve \(y^2=1-x^4\) has complex multiplication by \(\mathbb Z[i]\), and the inert primes are \(p\equiv3\pmod4\). The derivatives \(A_n=\operatorname{sl}^{(n)}(0)\) are integers, non-zero only for \(n\equiv1\pmod4\): \(A_5=-12\), \(A_9=3024\), \(A_{13}=-4390848\). Computed exactly from the recursion up to \(n=201\): for \(p=3,7,11,19,23,31\) and \(5\le n\le201\) with \(n\equiv1\pmod4\) (the other \(A_n\) vanish),
\[
\frac{np}{p^2-1}-1<v_p(A_n)\le\frac{np}{p^2-1}+1.65 ;
\]
for instance at \(n=101\), \(v_3,v_7,v_{11}\) are \(37,14,9\) against the credits \(37.88,14.73,9.26\). The split primes \(5,13,17,29\) divide none of these \(A_n\). See [the computations](#/computations?at=inert-credit).

## Role in this problem

The credit is the main term of the divisibility in the route. The corrected theta kernel at an inert prime is integral ([[theta-kernel-integrality-inert]]), and the valuation estimate gives divisibility exponents whose main term is the credit ([[valuation-estimate-inert]]); the divisibility of the composite is obtained in one step on a model of the whole chain at an inert place, with exponent the sum over the lifts minus losses, of which Proposition 1 of [[column-chain]] is the elementary form ([[divisibility-link-condition]]). Proposition 3 turns the sum of truncated credits over inert primes into a sum of ramps weighted by \(\Lambda(n)(1-\chi(n))\), the first step by which [[inert-prime-identity|the inert-prime identity]] turns divisibility into the function \(G-G_\chi\); over a host field the nodes vary with the place, and the same computation gives [[balance-identity|the balance identity]]. Inequality (A1) of the accounting says that the gain of divisibility dominates these sums of truncated credits at every inert place, up to explicit losses ([[seven-inequalities]], [[link-condition-lg]]).

## Sources

- Legendre 1808; Hardy–Wright 1979: the power of a prime in \(n!\).
- paper-rubinstein-zeta §I.3 (the derivatives \(A_n\) of the lemniscate sine, (I.8)–(I.11), the table and the ceiling \(1.65\)), §I.4.3 ((I.19)–(I.21): the exponent with nodes, the reading through minors, the example \(a=81\), the two sizes of nodes).
- paper-adriazola-route §4.5 (the valuation of a factorial minus the cost of rescaling the parameter gives the credit), §5.2 (the split into \(O_p\) and \(E_p\)).
- alpoge-lean-archive: `Formalism/SizeWindowBrackets/FirstPrimeNeSecondPrime.lean` (`askP`, `IsInert`); `Formalism/LocalRingCardinality/DataParams₂.lean` (`Gfun`).
- Numerical values: \(A_n\) computed exactly from the integer recursion given by \(\operatorname{sl}''=-2\operatorname{sl}^3\).
