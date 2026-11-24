Over \(\mathbb Z\) the counterpart of “zeros do not exceed poles” is the product formula: if a non-zero integer \(\Delta\) is divisible by \(p^{e_p}\) for every prime \(p\), then \(\sum_pe_p\log p\le\log|\Delta|\). This page gives its lattice form, Bost's slope inequality, and the form the route actually uses, divisibility against size; it then explains why the comparison must be exact to the linear term, and why powers cannot replace multiplicity.

## Bost's slope inequality

Let \(k\) be a number field with ring of integers \(\mathcal O_k\). For a Hermitian vector bundle \(\overline E\) over \(\mathcal O_k\), write \(\widehat{\deg}\,\overline E\) for its Arakelov degree and \(\widehat\mu=\widehat{\deg}/\operatorname{rk}\) for its slope, both normalised by \([k:\mathbb Q]\), and \(\widehat\mu_{\max}\) for the largest slope of a subbundle. The height of a \(k\)-linear map \(\varphi\) is \(h(\varphi)=[k:\mathbb Q]^{-1}\sum_vn_v\log\|\varphi\|_v\).

Theorem (Bost). Let \(\varphi\colon E_k\to F_k\) be injective. Then \(\widehat\mu_{\max}(\overline E)\le\widehat\mu_{\max}(\overline F)+h(\varphi)\). More generally, let \(F_k=F_0\supset F_1\supset\dots\supset F_J\) be subspaces with \(\varphi^{-1}(F_J)=0\), let \(E_i=E\cap\varphi^{-1}(F_i)\), saturated, and let \(\varphi_i\colon E_i/E_{i+1}\to F_i/F_{i+1}\) be the induced maps with quotient metrics. Then
\[
\widehat{\deg}\,\overline E\le\sum_{i:\,E_i\neq E_{i+1}}\operatorname{rk}(E_i/E_{i+1})\Bigl(\widehat\mu_{\max}\bigl(\overline{F_i/F_{i+1}}\bigr)+h(\varphi_i)\Bigr)
\]
{{status:classical}}.

In transcendence theory the filtration is the filtration by order of vanishing, so the second form is “zeros against poles”: the number of zeros counted with multiplicity is bounded by slopes and heights. The form the route uses compares divisibility with size directly. The slopes and map heights of the code are twice the ones here ([[normalised-slopes]]); multiplying both sides of the inequalities by \(2\) passes from one to the other.

## Divisibility against size

Corollary (divisibility against size). Let \(T\colon L\to M\) be an injective map of Hermitian lattices of the same rank with \(T(L)\subset\prod_pp^{e_p}M\). Then
\[
\sum_pe_p\log p\le\log\|T\|+\widehat\mu_{\max}(\overline M)-\widehat\mu(\overline L)
\]
{{status:classical}}.

Proof: put \(D=\prod_pp^{e_p}\). The map \(D^{-1}T\) sends \(L\) integrally into \(M\), so its norm is at most \(1\) at the finite places and equals \(\|T\|/D\) at the infinite place, and \(h(D^{-1}T)\le\log\|T\|-\sum_pe_p\log p\). Apply the theorem to \(D^{-1}T\) and use \(\widehat\mu(\overline L)\le\widehat\mu_{\max}(\overline L)\).

For \(L=M=\mathbb Z\) and \(T=\Delta\) this is the product formula. Chebyshev's upper bound is this case: every prime in \((n,2n]\) divides \(\binom{2n}n\le4^n\), so \(\sum_{n<p\le2n}\log p\le2n\log2\). The same mechanism in rank \(n\) gives a lower bound: if \(d=\operatorname{lcm}(1,\dots,2n-1)\) and \(H_n\) is the Hilbert matrix, then \(dH_n\) is an integer matrix, \(d^n\det H_n\ge1\), and the asymptotics of \(\det H_n\) give
\[
\psi(2n-1)\ge2n\log2-\log2\pi+o(1).
\]
This is the corollary for the lattice of integer polynomials of degree less than \(n\) in \(L^2(0,1)\) {{status:classical}}.

## Why the comparison must be exact to the linear term

Legendre's formula gives \(\log n!=\sum_{r\le n}\Lambda(r)\lfloor n/r\rfloor\). The left side is \(n\log n-n+O(\log n)\). The right side without floors is \(n\sum_{r\le n}\Lambda(r)/r\), which carries \(G\); the fractional parts contribute \(\sum_r\Lambda(r)\{n/r\}\), which lies in \([0,\psi(n)]\) and is genuinely of size \(n\). So a single integer determines \(\psi(n)-n\) only up to \(O(n)\), and the information sits in the fractional parts. The comparison therefore needs three things.

- (W1) Smooth exponents. Divisibility must be measured by ramps \((a/n-w)_+\) rather than floors, so that nothing is lost to rounding.
- (W2) A size exact to its linear term. On both sides the main term is \(a\log a\) plus a linear term \(ca\). An error \(\delta\) in the constant \(c\) costs \(\delta a\), which swamps the defect \(G(a)=O(a^{1/2+\varepsilon})\) that is to be detected. So the archimedean size must be computed with its linear coefficient exact, with an error \(o(a)\) and eventually \(O(a^{1/2+\varepsilon})\).
- (W3) All primes. The inert primes of one quadratic field are half of the primes, and their sum detects only \(G-G_\chi\). The divisibility must occur on sets of primes whose weighted sums combine to a positive combination of the \(G_\xi\) ([the accounting and the exponent one half](#/expert-accounting), [the inputs that control the losses](#/expert-inputs)).

Rounding is the reason why the objects must be maps between lattices, whose exponents and sizes are averaged, and not single integers.

## Powers are not multiplicity

Over \(\mathbb Z\) the naive substitute for order of vanishing is a power of the auxiliary polynomial. Selberg's integrals \(I_{n,m}=\int_{[0,1]^n}\prod_{i<j}(x_i-x_j)^{2m}\,dx\) give \(n\,\psi(2m(n-1)+1)\ge\log(1/I_{n,m})\). Plotted against \(N=2m(n-1)+1\), the curves for \(m=1,2,4,8\) approach \(\log2\) from below, a larger power lying slightly lower; this is a computation, not a proof. A power raises the degree in the same proportion as the order of vanishing, so the decisive ratio does not move. Stepanov escapes this through the Frobenius, the third ingredient of [the template](#/expert-stepanov). Over \(\mathbb Z\) a substitute must raise the order of vanishing at a cost smaller than that of raising the degree; [multiplicity from a chain of lifts](#/expert-chain) explains why a chain of theta lifts does this.

## Where this is in the book

- [Chebyshev's divisibility argument and integer determinants](#/book/o-chebyshev): [[chebyshev-erdos-divisibility]], [[divisibility-versus-size]].
- [Slopes of lattices and Bost's slope inequality](#/book/o-slopes): [[normalised-slopes]], [[bost-slope-inequality]], [[bost-type-slope-inequality]], [[bost-method-transcendence]].
- The ideas in outline: [[stepanov-determinant-idea]] and [[bost-slope-idea]] in [the idea of the proof](#/book/g-idea).
- For a general reader: [Chebyshev: divisibility against size](#/ideas-chebyshev).

## Sources

- Bost 1996 (the slope inequality and its use in transcendence); Chebyshev 1852; Legendre 1808 (the exponent of a prime in \(n!\)); Selberg 1944 (Selberg's integral).
- Main-line paper (paper-adriazola-route) §3.2 (the slope inequality over \(\mathbb Z\)), §3.3 and Figure 3 (the lower bound from the Hilbert matrix), §4.2 and Figure 5 (Selberg's integrals: powers do not help).
- Architecture guide (paper-naskrecki-guide) §4 (a non-zero algebraic integer that is highly divisible cannot be small).
- The normalisation of slopes in the code: the text's [[normalised-slopes]].
