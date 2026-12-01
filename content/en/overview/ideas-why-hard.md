[The previous page](#/ideas-primes-zeros) reduced the theorem to a one-sided upper bound for a weighted prime sum, with an error exponent of exactly \(\tfrac12\). This page explains three things: how far the unconditional results are from that target; why it is widely believed that analytic methods alone are not enough; and why the analogous problem over finite fields has been solved, and what this proof borrows from there. At the end the finite-field case is computed with points on elliptic curves.

## How far the known results are from one half

The unconditional results all stay far from \(\tfrac12\). The width of the [[zero-free-region-zeta|zero-free region]] tends to 0 with the height \(t\) like \((\log t)^{-2/3}(\log\log t)^{-1/3}\), so no fixed half-plane \(\operatorname{Re}s>1-\delta\) has ever been shown to be free of zeros; the error it gives in the prime number theorem is \(x\exp\bigl(-c(\log x)^{3/5}(\log\log x)^{-1/5}\bigr)\), larger than every \(x^{1-\delta}\). [[zero-density-estimates|Zero-density estimates]] only say that zeros off the critical line are rare; for [[critical-line-zeros-proportion|zeros on the critical line]] only a proportion above \(5/12\) is proved; the [[numerical-verification-rh|numerical verification]] reaches height \(3\cdot10^{12}\) {{status:classical}}. These methods estimate the size of \(\zeta\) or count its zeros, and lose something at every step; what is to be proved is a conclusion without any loss in the exponent. The chapter [What is known](#/book/p-known) treats these results one by one.

## Why analytic methods are thought not to be enough

Two classical facts show that the analytic properties of \(\zeta\) alone (a Dirichlet series, a functional equation, an order of growth) are not enough.

The first is the example of Davenport and Heilbronn: a linear combination of two conjugate Dirichlet \(L\)-functions modulo 5 that satisfies a functional equation of the same shape as an \(L\)-function, yet has zeros off the critical line, some of them even in \(\operatorname{Re}s>1\). It has these analytic properties of an \(L\)-function and lacks only an Euler product {{status:classical}}. So every proof must use the [[euler-product]], that is, the arithmetic of the primes, somewhere.

The second is the de Bruijn–Newman constant. Write the [[completed-zeta]] as a Fourier integral \(H_0(z)=\tfrac18\xi(\tfrac12+\tfrac{iz}2)=\int_0^\infty\Phi(u)\cos(zu)\,du\) and insert a factor \(e^{tu^2}\) in the integrand; this gives a family of functions \(H_t\). There is a constant \(\Lambda\) such that \(H_t\) has only real zeros if and only if \(t\ge\Lambda\); the Riemann Hypothesis is equivalent to \(\Lambda\le0\), and \(\Lambda\ge0\) has been proved {{status:classical}}. So if the Riemann Hypothesis holds, it holds only “just barely”, and no estimate with a loss has room to spare.

A mathematician summarised the traditional view in a blog comment: purely analytic methods are believed not to be enough, and the main routes lie in automorphic forms, algebraic number theory and arithmetic geometry. The analytic part of this proof is indeed short: the one-sided criterion and the choice of \(d\) take two chapters ([The prime remainder and the one-sided criterion](#/book/r-criterion), [Quadratic twists and the choice of d](#/book/r-twist)). The weight is carried by an arithmetic inequality, the main inequality \(m\,\mathrm{rem}\le fa\log^5b\), and behind it by complex multiplication, automorphic forms on definite unitary groups and Galois cohomology ([[argument-architecture]]). For the historical approaches see [The main historical approaches](#/book/p-approaches).

## Why it can be done over function fields

Let \(C\) be a curve of genus \(g\) over \(\mathbb F_q\) ([[curves-over-finite-fields]]). Its zeta function is a rational function \(Z(C,T)=P(T)/\bigl((1-T)(1-qT)\bigr)\), \(P(T)=\prod_{j=1}^{2g}(1-\alpha_jT)\), and
\[
\#C(\mathbb F_{q^r})=q^r+1-\sum_{j=1}^{2g}\alpha_j^r\qquad(r\ge1)
\]
([[zeta-function-of-curve]]). The Riemann Hypothesis here is \(|\alpha_j|=\sqrt q\), which is equivalent to the [[hasse-weil-bound]] \(|\#C(\mathbb F_{q^r})-q^r-1|\le2gq^{r/2}\) for all \(r\). It can be proved thanks to three structures that the integers lack.

First, there are only \(2g\) zeros, and the whole zeta function is a rational function. Second, the Frobenius is a map of the curve to itself: the rational points are its fixed points. Weil counts these fixed points by intersection theory on the surface \(C\times C\); Stepanov uses the Frobenius to make an auxiliary function vanish to high order at all rational points ([the next page](#/ideas-stepanov)). Third, the finite extensions \(\mathbb F_{q^r}\) form a tower, and for a bound over the whole tower constants do not matter: if \(|\#C(\mathbb F_{q^r})-q^r-1|\le Kq^{r/2}\) for all \(r\), with \(K\) independent of \(r\), then \(\sum_r\bigl(\sum_j\alpha_j^r\bigr)T^r=\sum_j\alpha_jT/(1-\alpha_jT)\) converges in \(|T|<q^{-1/2}\), so \(|\alpha_j|\le\sqrt q\); the functional equation pairs \(\alpha\) with \(q/\alpha\) and gives equality {{status:classical}}.

Over the integers, \(\zeta\) has infinitely many zeros, there is no Frobenius, and there is no surface to play the part of \(C\times C\). This proof borrows the shape of Stepanov's argument, not Weil's: the auxiliary function becomes a chain of \(m\) theta lifts, high-order vanishing becomes divisibility of derivatives of theta functions at the non-split primes (that is, the inert primes and \(d\)), the bound for the degree becomes the covolume and the index of a lattice, and the upper bound for the number of points becomes an upper bound for the prime remainder ([[stepanov-method]]). The positivity it uses is not an intersection number on \(C\times C\) but the non-negativity of Petersson norms and of a Laplace transform with coefficients of one sign.

## Numbers on elliptic curves

An elliptic curve has genus 1; write \(a_p=p+1-\#E(\mathbb F_p)\), so the Hasse bound is \(|a_p|\le2\sqrt p\). Counting points exactly on four curves for all good primes \(5\le p<2000\) gives the following table.

| curve | complex multiplication | good primes | primes with \(a_p=0\) | \(\max\lvert a_p\rvert/2\sqrt p\) |
|---|---|---|---|---|
| \(y^2=x^3-x\) | \(\mathbb Z[i]\) | 301 | 154 | 0.9985 (\(p=1373\)) |
| \(y^2=x^3+1\) | \(\mathbb Z[\omega]\) | 301 | 153 | 0.9990 (\(p=1447\)) |
| \(y^2=x^3+x+1\) | none | 300 | 5 | 0.9917 (\(p=1627\)) |
| \(y^2=x^3-2x+3\) | none | 300 | 8 | 0.9918 (\(p=367\)) |

The bound holds everywhere, and the largest ratio is close to 1: the error really is of size \(\sqrt p\), and the exponent \(\tfrac12\) is the true size of the error, not a loss of the method. The two curves with [[complex-multiplication]] have \(a_p=0\) at about half of the primes: \(y^2=x^3-x\) at \(p\equiv3\pmod4\), \(y^2=x^3+1\) at \(p\equiv2\pmod3\). These are exactly the primes inert in \(\mathbb Q(i)\) and \(\mathbb Q(\sqrt{-3})\); there the reduction is supersingular and the formal group has height 2 ([[formal-groups-height]]). The curves without complex multiplication have only 5 and 8 such primes. The divisibility in this proof comes from the supersingular reduction at such primes; see the page [New “integers”](#/ideas-cm-integers). The data are in [the computations](#/computations?at=toy-finite-field).

![The distribution of the traces of all elliptic curves over one finite field](figures/sato-tate.svg)

*Figure: the distribution of \(a_p/2\sqrt p\) over all 39,402 elliptic curves over \(\mathbb F_{199}\), compared with the Sato–Tate density \(\tfrac2\pi\sqrt{1-t^2}\); all values lie in \([-1,1]\), which is the Hasse bound. See [the computations](#/computations?at=hasse-weil).*

## Sources

- Zero-free regions, zero density, the proportion on the critical line and the numerical verification: Titchmarsh 1986; Iwaniec–Kowalski 2004; the original papers are in the sources of the corresponding concept pages.
- The example of Davenport and Heilbronn: H. Davenport and H. Heilbronn 1936 (*On the zeros of certain Dirichlet series*); discussed in Titchmarsh 1986.
- The de Bruijn–Newman constant: N. G. de Bruijn 1950; C. M. Newman 1976; B. Rodgers and T. Tao, *The de Bruijn–Newman constant is non-negative*, Forum Math. Pi 8 (2020).
- The traditional view: a comment by T. Tao under his blog post of 2026-11-20 ([forum-tao-comments](#/paper/forum-tao-comments)), paraphrased here.
- The function-field line: Hasse 1936; Weil 1948; Stepanov 1969; Bombieri 1974; W. M. Schmidt 1973; Deligne 1974.
- Stepanov rather than Weil, and the positivity used: Liu, *The Rhythm of Primes* ([paper-liu-rhythm](#/paper/paper-liu-rhythm)), §1.2–1.3.
- Numbers: the book's toy computation `scripts/computations/toy_finite_field.py`, part 1; the distribution over \(\mathbb F_{199}\): `scripts/computations/hasse_weil.py`.
