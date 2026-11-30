The previous page reduced the Riemann Hypothesis to an upper bound for the smoothed prime sum, with an error exponent of exactly \(\tfrac12\). This page explains three things: how far the unconditional results are from that target; why it is widely believed that analytic methods alone are not enough; and why the analogous problem over finite fields has been solved. The solution over finite fields is the model this route imitates, and at the end it is computed with point counts on elliptic curves.

## How far the known results are from one half

The unconditional results all stay far from \(\tfrac12\). The width of the [[zero-free-region-zeta|zero-free region]] tends to 0 with the height \(t\) like \((\log t)^{-2/3}(\log\log t)^{-1/3}\), so no fixed half-plane \(\operatorname{Re}s>1-\delta\) has ever been shown to be free of zeros; the error it gives in the prime number theorem is \(x\exp\bigl(-c(\log x)^{3/5}(\log\log x)^{-1/5}\bigr)\), larger than every \(x^{1-\delta}\). [[zero-density-estimates|Zero-density estimates]] only say that zeros off the critical line are rare; for the [[critical-line-zeros-proportion|zeros on the critical line]] only a proportion above \(5/12\) is proved; [[numerical-verification-rh|numerical verification]] reaches height \(3\cdot10^{12}\) {{status:classical}}. These methods estimate the size of \(\zeta\) or the number of its zeros, and every step loses something; the Riemann Hypothesis asks for a statement with no loss in the exponent: the error exponent is \(\tfrac12\), not \(\tfrac12+\delta\). The chapter [What is known](#/book/p-known) treats these results one by one.

## Why analytic methods are thought not to be enough

Two classical facts show that the analytic properties of \(\zeta\) alone (a Dirichlet series, a functional equation, an order of growth) are not enough.

The first is the example of Davenport and Heilbronn: a linear combination of two conjugate Dirichlet \(L\)-functions modulo 5 that satisfies a functional equation of the same shape as an \(L\)-function, yet has zeros off the critical line, some of them even in \(\operatorname{Re}s>1\). It has these analytic properties of an \(L\)-function and lacks only an Euler product {{status:classical}}. So every proof must use the [[euler-product]] somewhere, that is, the arithmetic of the primes.

The second is the de Bruijn–Newman constant. Write the [[completed-zeta]] as a Fourier integral \(H_0(z)=\tfrac18\xi(\tfrac12+\tfrac{iz}2)=\int_0^\infty\Phi(u)\cos(zu)\,du\), and insert a factor \(e^{tu^2}\) into the integrand to obtain a family of functions \(H_t\), which satisfy the backward heat equation. There is a constant \(\Lambda\) such that \(H_t\) has only real zeros if and only if \(t\ge\Lambda\); the Riemann Hypothesis is equivalent to \(\Lambda\le0\), and \(\Lambda\ge0\) has been proved {{status:classical}}. So if the Riemann Hypothesis holds, it holds only “barely”: running the heat equation backwards for any small time makes zeros leave the real axis, that is, the critical line. There is no room for an estimate that loses anything.

A mathematician summarised the traditional view in a comment on a blog: purely analytic methods are thought to be insufficient, the main routes lie in automorphic forms, algebraic number theory and arithmetic geometry, and the claimed proof appears to use all of these tools. The analytic part of this route is indeed only a shell (the windowed criterion of the first page); what carries the weight is an arithmetic inequality, with automorphic forms and Galois cohomology behind it ([[argument-architecture]]). The historical approaches are in [The main historical approaches](#/book/p-approaches).

## Why it can be done over function fields

Let \(C\) be a curve of genus \(g\) over \(\mathbb F_q\) ([[curves-over-finite-fields]]). Its zeta function is a rational function \(Z(C,T)=P(T)/\bigl((1-T)(1-qT)\bigr)\), \(P(T)=\prod_{j=1}^{2g}(1-\alpha_jT)\), and
\[
\#C(\mathbb F_{q^r})=q^r+1-\sum_{j=1}^{2g}\alpha_j^r\qquad(r\ge1)
\]
([[zeta-function-of-curve]]). The Riemann Hypothesis here is \(|\alpha_j|=\sqrt q\), equivalent to the [[hasse-weil-bound]] \(|\#C(\mathbb F_{q^r})-q^r-1|\le2gq^{r/2}\) for every \(r\). It can be proved because of three structures that the integers lack.

First, there are only \(2g\) zeros, and the whole zeta function is a rational function. Second, Frobenius is a map of the curve to itself: the rational points are its fixed points. Weil counted these fixed points with intersection theory on the surface \(C\times C\); Stepanov used Frobenius to make an auxiliary function vanish to high order at every rational point ([the next page](#/ideas-stepanov)). Third, the finite extensions \(\mathbb F_{q^r}\) form a tower, and for a bound over the whole tower the constant does not matter: if \(|\#C(\mathbb F_{q^r})-q^r-1|\le Kq^{r/2}\) for every \(r\) with \(K\) independent of \(r\), then \(\sum_r\bigl(\sum_j\alpha_j^r\bigr)T^r=\sum_j\alpha_jT/(1-\alpha_jT)\) converges in \(|T|<q^{-1/2}\), so \(|\alpha_j|\le\sqrt q\); the functional equation pairs \(\alpha\) with \(q/\alpha\) and gives equality {{status:classical}}.

Historically, Hasse proved the case of elliptic curves and Weil the case of all curves; Stepanov gave an elementary proof for hyperelliptic curves, and Bombieri and Schmidt extended it to all curves, with [[riemann-roch-curves]] as the only geometric input; Deligne extended the statement to all dimensions ([[weil-conjectures]]). Over the integers, \(\zeta\) has infinitely many zeros, there is no Frobenius, and there is no surface to play the part of \(C\times C\) ([[function-field-analogy]]). The route claims to replace the multiplicity that Frobenius provides by a chain of theta lifts, and the tower of finite extensions by a tower of cyclotomic fields {{status:reconstruction}}; see the pages [A chain of theta lifts in place of multiplicity](#/ideas-chain-slopes) and [From the zeta function to the whole family of characters](#/ideas-family).

## Numbers on elliptic curves

An elliptic curve has genus 1; write \(a_p=p+1-\#E(\mathbb F_p)\), and the Hasse bound is \(|a_p|\le2\sqrt p\). Counting points exactly on four curves at all good primes \(5\le p<2000\) gives the table below.

| Curve | Complex multiplication | Good primes | Primes with \(a_p=0\) | \(\max\lvert a_p\rvert/2\sqrt p\) |
|---|---|---|---|---|
| \(y^2=x^3-x\) | \(\mathbb Z[i]\) | 301 | 154 | 0.9985 (\(p=1373\)) |
| \(y^2=x^3+1\) | \(\mathbb Z[\omega]\) | 301 | 153 | 0.9990 (\(p=1447\)) |
| \(y^2=x^3+x+1\) | none | 300 | 5 | 0.9917 (\(p=1627\)) |
| \(y^2=x^3-2x+3\) | none | 300 | 8 | 0.9918 (\(p=367\)) |

The bound holds everywhere, and the largest ratio is close to 1: the error really is of size \(\sqrt p\), and the exponent \(\tfrac12\) is the true size of the error, not a loss of the method. The two curves with [[complex-multiplication]] have \(a_p=0\) at about half the primes: \(y^2=x^3-x\) at \(p\equiv3\pmod4\), and \(y^2=x^3+1\) at \(p\equiv2\pmod3\). These are exactly the **inert primes**, which stay prime in \(\mathbb Q(i)\) and \(\mathbb Q(\sqrt{-3})\) respectively; there the reduction is supersingular and the formal group has height 2 ([[formal-groups-height]]). The curves without complex multiplication have only 5 and 8 such primes. The route claims that its gain in divisibility comes precisely from such inert primes {{status:reconstruction}}; see the page [New “integers”](#/ideas-cm-integers). The data are in [the computations](#/computations?at=toy-finite-field).

![The distribution of traces of all elliptic curves over one finite field](figures/sato-tate.svg)

*Figure: the distribution of \(a_p/2\sqrt p\) over all 39,402 elliptic curves over \(\mathbb F_{199}\), against the Sato–Tate density \(\tfrac2\pi\sqrt{1-t^2}\); all values lie in \([-1,1]\), which is the Hasse bound. See [the computations](#/computations?at=hasse-weil).*

## Sources

- Zero-free regions, zero density, the proportion on the critical line and numerical verification: Titchmarsh 1986; Iwaniec–Kowalski 2004; the original papers are in the sources of the corresponding concept pages.
- The example of Davenport and Heilbronn: H. Davenport and H. Heilbronn 1936 (*On the zeros of certain Dirichlet series*); discussed in Titchmarsh 1986.
- The de Bruijn–Newman constant: N. G. de Bruijn 1950; C. M. Newman 1976 (the conjecture \(\Lambda\ge0\)); B. Rodgers and T. Tao, *The de Bruijn–Newman constant is non-negative*, Forum Math. Pi 8 (2020).
- The summary of the traditional view: T. Tao, comment 699598 below his blog post of 2026-11-20 ([forum-tao-comments](#/paper/forum-tao-comments)), paraphrased here.
- The function-field line: Hasse 1936; Weil 1948; Stepanov 1969; Bombieri 1974; W. M. Schmidt 1973; Deligne 1974. The main-line paper ([paper-adriazola-route](#/paper/paper-adriazola-route)) §1 and [the code-map guide](#/paper/paper-jaswal-zenodo) §1 give the same history.
- Finite extensions corresponding to a cyclotomic tower: the announcement ([alpoge-remark](#/paper/alpoge-remark)), item 11 of its timeline; the table on page 1 of [the architecture guide](#/paper/paper-naskrecki-guide).
- Numbers: our toy computation `scripts/computations/toy_finite_field.py`, part 1; the distribution over \(\mathbb F_{199}\): `scripts/computations/hasse_weil.py`.
