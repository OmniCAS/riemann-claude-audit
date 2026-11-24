## Content

The ring of integers \(\mathbb Z\) and the polynomial ring \(\mathbb F_q[t]\) over a finite field have a parallel dictionary. Primes correspond to monic irreducible polynomials, the closed points of the affine line; \(|n|\) corresponds to \(q^{\deg f}\); the field \(\mathbb Q\) corresponds to \(\mathbb F_q(t)\), its finite extensions to curves over \(\mathbb F_q\) ([[curves-over-finite-fields]]), and rings of integers of number fields to coordinate rings of affine curves; the real place corresponds to the point at infinity. The zeta function
\[
\zeta_{\mathbb F_q[t]}(s)=\sum_{f\ \text{monic}}q^{-s\deg f}=\frac1{1-q^{1-s}}
\]
has no zeros, so the "prime number theorem" for polynomials holds with a square-root error, unconditionally. Let \(\pi_q(n)\) be the number of monic irreducible polynomials of degree \(n\). With \(T=q^{-s}\) the Euler product reads \(\frac1{1-qT}=\prod_P(1-T^{\deg P})^{-1}\), \(P\) running over the monic irreducible polynomials; taking logarithmic derivatives, multiplying by \(T\) and comparing the coefficients of \(T^n\) gives \(\sum_{e\mid n}e\,\pi_q(e)=q^n\), and by Möbius inversion
\[
\pi_q(n)=\frac1n\sum_{e\mid n}\mu(e)\,q^{n/e}=\frac{q^n}n+O\Bigl(\frac{q^{n/2}}n\Bigr).
\]
For a general curve \(X\) the numerator of the zeta function is a polynomial of degree \(2g\), and the analogue of the Riemann Hypothesis is that its reciprocal roots all have absolute value \(\sqrt q\), which is [[hasse-weil-bound]]. The explicit formula corresponds to the Lefschetz trace formula \(\#X(\mathbb F_{q^r})=q^r+1-\sum_j\alpha_j^r\) ([[grothendieck-lefschetz-trace]]), in which the sum over zeros is finite. For curves over finite fields this analogue is Weil's theorem ([[weil-conjectures]]); one elementary proof of it is [[bombieri-stepanov]] in the previous section.

### What is missing over the integers

That proof uses three things that have no counterpart over the integers. The first is the Frobenius \(x\mapsto x^q\): an endomorphism of the curve whose fixed points are exactly the rational points, used in Step 3 to make the auxiliary function agree at every rational point with a function of much smaller degree. The second is differentiation: multiplicity is differentiation along the curve, and \(\operatorname{Spec}\mathbb Z\) has no operation of differentiating with respect to a prime; the "order of vanishing" of an integer at \(p\) is \(v_p\), and there is no cheap way to raise it. Third, Weil's original proof uses intersection theory on the surface \(X\times X\), and \(\operatorname{Spec}\mathbb Z\times\operatorname{Spec}\mathbb Z\) has no good meaning; the various proposals of a "field with one element" try to supply it.

### Powers are not multiplicity

The most direct substitute is to raise the auxiliary polynomial to a power. The following test shows that this is not enough. For integers \(n\ge2\), \(m\ge1\) let
\[
I_{n,m}=\int_{[0,1]^n}\prod_{1\le i<j\le n}(x_i-x_j)^{2m}\,dx_1\cdots dx_n .
\]
For \(m=1\), Andréief's identity gives \(I_{n,1}=n!\det H_n\), where \(H_n\) is the Hilbert matrix ([[chebyshev-erdos-divisibility]]).

Proposition 1. Let \(N=2m(n-1)+1\). Then \(n\,\psi(N)\ge\log(1/I_{n,m})\).

Proof. The integrand is a polynomial with integer coefficients of degree at most \(2m(n-1)\) in each variable. A monomial \(\prod_ix_i^{k_i}\) with every \(k_i\le2m(n-1)\) has integral \(\prod_i(k_i+1)^{-1}\), and each \(k_i+1\) divides \(d=\operatorname{lcm}(1,\dots,N)\), so \(d^nI_{n,m}\) is an integer; the integrand is non-negative and not identically zero, so this integer is positive, hence at least 1. Take logarithms and use \(\log d=\psi(N)\) ([[chebyshev-functions]]).

The larger \(m\), the higher the order to which the integrand vanishes near the diagonals, but its degree grows in the same proportion. Computed from Selberg's closed formula, the lower bound for \(\psi(N)/N\) given by Proposition 1 tends to \(\log2\) for \(m=1,2,4,8\), and at a given \(N\) it is lower for larger \(m\). Stepanov's argument escapes this proportion through the Frobenius. The test says what a substitute for multiplicity over the integers must do: raise the order of vanishing at a cost below the cost of raising the degree.

## Examples

\(q=2\), \(n=10\): \(\pi_2(10)=\tfrac1{10}(2^{10}-2^5-2^2+2)=99\), against \(2^{10}/10=102.4\); the difference \(3.4\) comes mostly from the term \(e=2\), \(2^5/10=3.2\), which is the square-root error.

Proposition 1 can be computed by hand for \(n=2\): \(I_{2,m}=\int_0^1\!\int_0^1(x-y)^{2m}\,dx\,dy=\frac1{(m+1)(2m+1)}\). For \(m=1\), \(N=3\), \(I=\tfrac16\), \(d=6\), \(d^2I=6\); for \(m=2\), \(N=5\), \(I=\tfrac1{15}\), \(d=60\), \(d^2I=240\). Near \(N\approx1000\) the lower bounds for \(\psi(N)/N\) given by Proposition 1 for \(m=1,2,4,8\) are \(0.6868\), \(0.6816\), \(0.6722\), \(0.6556\); near \(N\approx10^4\) they are \(0.6923\), \(0.6915\), \(0.6901\), \(0.6876\), all below \(\log2=0.6931\), while the true value of \(\psi(N)/N\) is close to 1.

## Role in this problem

This analogy is one of the most durable guides in work on the Riemann Hypothesis ([[approaches-overview]]). In the route it fixes the shape of the argument: the proof over function fields counts zeros with multiplicity, there is no ready-made multiplicity over the integers, and the route claims to replace it by the composite of \(m\) theta lifts. What the route claims is not merely that costs add up (the degrees of powers add up too) but a balance for each lift: one lift brings a share of divisibility at every inert prime, whose main term equals, and cancels, the main term of the archimedean size the lift adds, so that the net cost of each lift is at most a very small power of \(x\). If so, the divisibility of \(m\) lifts is \(m\) times that of one, while the errors of the accounting, divided by the total weight of the sample, have mainly the two shapes \(x/m\) and \(m\) (up to very small powers of \(x\)), which balance at \(m\approx\sqrt x\); this is what the test above asks for, raising the order of vanishing at a cost below that of raising the degree ([[seven-inequalities]], [[main-term-cancellation]], [[iterated-lifts-multiplicity-idea]], [the accounting of the chain](#/book/part-chain)). The chain length \(m\approx\sqrt x\) corresponds to Stepanov's \(M\approx\sqrt q\).

## Sources

- Weil 1948; Rosen 2002, *Number Theory in Function Fields* (the prime number theorem for polynomials and the zeta functions of function fields).
- Andréief 1886; Selberg 1944 (Selberg's integral); Bombieri 1974.
- paper-adriazola-route §4.2 (Proposition 4.3 and Figure 5).
- alpoge-remark p. 1 (multiplicity is hard to find over the integers, "like differentiating whole numbers").
- The lower bounds in the examples are computed from Selberg's closed formula.
