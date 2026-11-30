## Statement

Fix an integer \(q\ge1\) and an odd prime \(d\nmid q\), and write \(\chi_d=(\cdot/d)\) for the Legendre symbol modulo \(d\), extended by \(\chi_d(n)=0\) for \(d\mid n\). When \(d\equiv3\pmod4\), \(\chi_d\) is the quadratic character of the field \(K=\mathbb Q(\sqrt{-d})\): it is \(1\) at the primes that split in \(K\), \(-1\) at the inert primes and \(0\) at \(d\).

**Definition.** The weight \(\lambda_q\) and the **prime remainder** \(R_q\) are
\[
\lambda_q(n)=\begin{cases}\Lambda(n)\bigl(1-\chi_d(n)\bigr),&n\equiv1\pmod q,\\0,&\text{otherwise,}\end{cases}
\qquad
R_q(x)=\sum_{n\le x}\lambda_q(n)\Bigl(\frac1n-\frac1x\Bigr)-\frac{\log x}{\varphi(q)}-c_q\quad(x>0),
\]
where \(\Lambda\) is the [[von-mangoldt-function]] and \(c_q\) is the constant defined below; it is the constant for which \(R_q(x)\to0\).

The weight is non-negative, and it vanishes at every prime power \(p^k\) with \(\chi_d(p^k)=1\). For \(d\equiv3\pmod4\) the sum therefore runs over the odd powers of the primes inert in \(K\), with weight \(2\log p\), and over the powers of \(d\), all restricted to the class \(1\) modulo \(q\).

**Theorem 1 (one-sided criterion).** Let \(q_0\) be a positive multiple of \(8\), let \(d_0\equiv7\pmod8\) be an integer prime to \(q_0\), and let \(\beta>\tfrac12\). Suppose that for every prime \(d\equiv d_0\pmod{q_0}\) the remainder \(R_{q_0}\) formed with \(\chi_d\) satisfies
\[
R_{q_0}(x)\le x^{\beta-1}\qquad\text{for all sufficiently large }x .
\]
Then \(L(\rho,\psi)\ne0\) for every Dirichlet character \(\psi\) modulo \(q_0\) and every \(\rho\ne1\) with \(\operatorname{Re}\rho>\beta\).

Only an upper bound is assumed, and nothing is assumed about real zeros. The price is that the bound is required for every prime \(d\) of one residue class; the reason is explained after the proof.

**Theorem 2 (one-sided bound).** Let \(q_0\) be a positive multiple of \(18480=2^4\cdot3\cdot5\cdot7\cdot11\), let \(d\equiv q_0/2-1\pmod{q_0}\) be a prime, and let \(\varepsilon>0\). Then \(R_{q_0}(x)\le x^{-1/2+\varepsilon}\) for all sufficiently large \(x\).

Theorem 2 is the content of the rest of the proof route; it follows from the [[main-inequality]] and is proved in [[one-sided-bound]]. Granting it, Theorem 1 gives the theorem of the whole development.

**Corollary 3.** Let \(\chi\) be a Dirichlet character modulo \(N\ge1\) and \(\operatorname{Re}\rho>\tfrac12\), with \(\rho\ne1\) if \(\chi\) is principal. Then \(L(\rho,\chi)\ne0\).

*Proof of Corollary 3 from Theorems 1 and 2.* For \(\rho=1\) this is Dirichlet's theorem, so let \(\rho\ne1\). Put \(q_0=18480N\) and \(d_0=q_0/2-1=9240N-1\). Then \(d_0\equiv7\pmod8\), and \(d_0\) is prime to \(q_0=2(d_0+1)\) because it is odd. Choose \(\beta\) with \(\tfrac12<\beta<\operatorname{Re}\rho\). By Theorem 2 with \(\varepsilon=\beta-\tfrac12\), the hypothesis of Theorem 1 holds for every prime \(d\equiv d_0\pmod{q_0}\). So \(L(\rho,\psi)\ne0\) for the character \(\psi\) modulo \(q_0\) induced by \(\chi\). Since \(\rho\ne1\), \(L(\rho,\psi)=L(\rho,\chi)\prod_{p\mid q_0}\bigl(1-\chi(p)p^{-\rho}\bigr)\) ([[l-function-imprimitive-factors]]), so a zero of \(L(s,\chi)\) at \(\rho\) would be a zero of the product; hence \(L(\rho,\chi)\ne0\). No non-vanishing of the Euler factors is needed. \(\blacksquare\)

## The transform of the remainder

For a character \(\psi\) modulo \(q\) let \(\psi\chi_d\) be the character \(n\mapsto\psi(n)\chi_d(n)\) modulo \(qd\), and put
\[
E_\psi(s)=\begin{cases}L(s,\psi),&\psi\text{ not principal},\\(s-1)L(s,\psi),&\psi\text{ principal}.\end{cases}
\]
Each \(E_\psi\) is entire and has no zero in \(\operatorname{Re}s\ge1\) ([[zeta-nonvanishing-re-one]], [[dirichlet-theorem-primes-ap]]). No \(\psi\chi_d\) is principal: choose \(n\equiv1\pmod q\) that is a non-residue modulo \(d\); then \(\psi\chi_d(n)=-1\). Define
\[
G_q(s)=\frac1{\varphi(q)}\Bigl(\sum_{\psi\bmod q}\Bigl(\frac{E'_{\psi\chi_d}}{E_{\psi\chi_d}}(s)-\frac{E'_\psi}{E_\psi}(s)\Bigr)-1\Bigr),\qquad c_q=\operatorname{Re}G_q(1).
\]
\(G_q\) is meromorphic on \(\mathbb C\) and holomorphic on \(\operatorname{Re}s\ge1\).

**Lemma 4.** For \(\operatorname{Re}s>1\),
\[
\sum_{n\ge1}\lambda_q(n)n^{-s}=\frac{s}{\varphi(q)(s-1)}+G_q(s).
\]

*Proof.* By orthogonality of characters, \(\lambda_q(n)=\varphi(q)^{-1}\sum_{\psi}\bigl(\psi(n)-\psi\chi_d(n)\bigr)\Lambda(n)\). For a character \(\chi\), \(\sum_n\chi(n)\Lambda(n)n^{-s}=-L'/L(s,\chi)\), which is \(-E'_\chi/E_\chi(s)\) if \(\chi\) is not principal and \(-E'_\chi/E_\chi(s)+1/(s-1)\) if it is. Among the \(\psi\) and the \(\psi\chi_d\) only the principal character modulo \(q\) is principal. Summing gives \(\varphi(q)^{-1}\bigl(1/(s-1)+1\bigr)+G_q(s)\). \(\blacksquare\)

**Lemma 5.** For \(\operatorname{Re}s>2\),
\[
\int_1^\infty R_q(y)\,y^{-s}\,dy=\Phi(s),\qquad\Phi(s)=\frac{G_q(s)/s-c_q}{s-1}.
\]

*Proof.* Let \(D(s)\) be the Dirichlet series of Lemma 4, and for \(r\in\{0,1\}\) put \(A_r(y)=y^{-r}\sum_{n\le y}\lambda_q(n)n^{r-1}\), so that \(R_q=A_0-A_1-\log y/\varphi(q)-c_q\). Since \(0\le\lambda_q(n)\le2\log n\), we have \(|A_r(y)|\le2y\). Partial summation gives \(D(s)=(s+r-1)\int_1^\infty A_r(y)y^{-s}dy\) for \(\operatorname{Re}s>2\). Together with \(\int_1^\infty\log y\,y^{-s}dy=(s-1)^{-2}\) this yields
\[
\int_1^\infty R_q(y)y^{-s}dy=\frac{D(s)}{s-1}-\frac{D(s)}{s}-\frac1{\varphi(q)(s-1)^2}-\frac{c_q}{s-1},
\]
and by Lemma 4, \(D(s)/(s(s-1))=\varphi(q)^{-1}(s-1)^{-2}+G_q(s)/(s(s-1))\). \(\blacksquare\)

**Lemma 6.** \(G_q(1)\) is real, so \(c_q=G_q(1)\) and \(\Phi\) is holomorphic at \(s=1\).

*Proof.* For real \(x>2\), Lemma 5 writes \(G_q(x)/x-c_q\) as \((x-1)\) times the integral of a real function. So the imaginary part of \(G_q(x)/x-c_q\), which is real-analytic on \([1,\infty)\), vanishes on \((2,\infty)\), hence at \(x=1\). \(\blacksquare\)

Write \(\operatorname{ord}_\rho f\ge0\) for the order of vanishing of an entire function \(f\) at \(\rho\).

**Proposition 7 (poles and residues).** The function \(\Phi\) is meromorphic on \(\mathbb C\) and holomorphic at \(s=1\). At a point \(\rho\) with \(\operatorname{Re}\rho>0\), \(\rho\ne1\), it has at most a simple pole, and
\[
\lim_{s\to\rho}(s-\rho)\Phi(s)=r_q(\rho),\qquad r_q(\rho)=\frac1{\varphi(q)\,\rho(1-\rho)}\sum_{\psi\bmod q}\bigl(\operatorname{ord}_\rho E_\psi-\operatorname{ord}_\rho E_{\psi\chi_d}\bigr).
\]

*Proof.* For an entire \(f\not\equiv0\), \((s-\rho)f'(s)/f(s)\to\operatorname{ord}_\rho f\). Hence \((s-\rho)G_q(s)\to\varphi(q)^{-1}\sum_\psi(\operatorname{ord}_\rho E_{\psi\chi_d}-\operatorname{ord}_\rho E_\psi)\), and dividing by \(\rho(\rho-1)\) gives the residue of \(\Phi\). The point \(s=1\) is Lemma 6. \(\blacksquare\)

The sign of \(r_q\) on the real axis decides everything. For real \(0<x<1\) the factor \(x(1-x)\) is positive. The zeros of the \(L(s,\psi)\) contribute positively to \(r_q(x)\), and the zeros of the twisted functions \(L(s,\psi\chi_d)\) negatively.

## Landau's lemma

**Lemma 8 (Landau).** Let \(\mu\) be a positive measure on \((0,\infty)\) and let \(F(s)=\int e^{-sv}\,d\mu(v)\) converge for real \(s>a\). Suppose that \(F\), which is holomorphic on \(\operatorname{Re}s>a\), extends holomorphically to a neighbourhood of the point \(a\). Then the integral converges for some real \(s<a\).

*Proof.* Let the extension \(g\) be holomorphic on the disc \(|s-a|<\eta\), and take real \(z\) with \(a<z<a+\eta/2\). The Taylor series of \(g\) at \(z\) converges at every real \(\sigma\) with \(z-\eta/2<\sigma\le z\), and \(g^{(k)}(z)=F^{(k)}(z)=\int(-v)^ke^{-zv}d\mu\). For such \(\sigma\), all terms of \(e^{-\sigma v}=\sum_k\frac{((z-\sigma)v)^k}{k!}e^{-zv}\) are non-negative, so by monotone convergence
\[
\int e^{-\sigma v}\,d\mu=\sum_{k\ge0}\frac{(\sigma-z)^k}{k!}g^{(k)}(z)<\infty .
\]
Since \(z-\eta/2<a\), this proves the claim. \(\blacksquare\)

This is the Laplace-transform form of the lemma on Dirichlet series with non-negative coefficients ([[landau-nonnegative-coefficients]]).

**Proposition 9.** Let \(E\colon[0,\infty)\to\mathbb R\) be measurable with \(|E(v)|\le Ce^{v}\), and suppose that \(\Phi(s)=\int_0^\infty E(v)e^{(1-s)v}dv\) \((\operatorname{Re}s>2)\) continues to a meromorphic function on \(\operatorname{Re}s>0\) with at most simple poles; write \(r(\rho)=\lim_{s\to\rho}(s-\rho)\Phi(s)\). Let \(\beta>0\) and assume

1. \(r(x)\ge0\) for every real \(x>\beta\);
2. \(E(v)\le e^{(\beta-1)v}\) for all sufficiently large \(v\).

Then \(\Phi\) is holomorphic on \(\operatorname{Re}s>\beta\).

*Proof.* By 2 there is \(K\) with \(E(v)e^{v}\le Ke^{\beta v}\) for all \(v>0\). Let \(\mu\) be the measure on \((0,\infty)\) with density \(Ke^{\beta v}-E(v)e^{v}\ge0\). For \(\operatorname{Re}s>\beta+2\),
\[
F(s)=\int e^{-sv}\,d\mu(v)=\frac K{s-\beta}-\Phi(s).
\]
Let \(a\ge\beta\) be the infimum of the real \(\sigma\ge\beta\) such that the integral converges for all real \(s>\sigma\). On \(\operatorname{Re}s>a\) the function \(F\) is holomorphic and equals \(\Psi(s)=K/(s-\beta)-\Phi(s)\), by the identity theorem.

Suppose \(a>\beta\). At the point \(a\) the function \(\Psi\) has at most a simple pole, with \((s-a)\Psi(s)\to-r(a)\le0\) by 1. On the other hand \(F(x)\ge0\) for real \(x>a\), so \((x-a)\Psi(x)\ge0\) and the limit is \(\ge0\). Hence the limit is \(0\): \(\Psi\) is holomorphic at \(a\). By Lemma 8 the integral converges for some real \(s<a\), hence for all real \(s\) to the right of that point, which contradicts the choice of \(a\).

So \(a=\beta\), and \(\Phi=K/(s-\beta)-F\) is holomorphic on \(\operatorname{Re}s>\beta\). \(\blacksquare\)

## Proof of the criterion

The remaining input is the choice of \(d\), proved in [[choice-of-d]].

**Theorem 10 (choice of \(d\)).** Let \(N\ge1\), \(\beta>\tfrac12\) and \(H\ge0\), and let \(a\) be an invertible class modulo \(N\) all of whose primes are \(\equiv7\pmod8\) and do not divide \(N\). Then there is a prime \(d\equiv a\pmod N\) such that \(L(s,\xi\chi_d)\ne0\) for every character \(\xi\) modulo \(N\) and every \(s\) with \(\operatorname{Re}s\ge\beta\), \(|\operatorname{Im}s|\le H\).

*Proof of Theorem 1.* Fix \(\psi\) and \(\rho\). Since \(8\mid q_0\), every prime \(d\equiv d_0\pmod{q_0}\) is \(\equiv7\pmod8\) and prime to \(q_0\). Theorem 10 with \(N=q_0\), \(a=d_0\), \(H=|\operatorname{Im}\rho|\) gives such a prime \(d\) for which no \(L(s,\xi\chi_d)\), \(\xi\) modulo \(q_0\), vanishes in the box \(\operatorname{Re}s\ge\beta\), \(|\operatorname{Im}s|\le|\operatorname{Im}\rho|\). For this \(d\) and for \(s\ne1\) in the box, Proposition 7 gives
\[
r_{q_0}(s)=\frac{n(s)}{\varphi(q_0)\,s(1-s)},\qquad n(s)=\sum_{\xi\bmod q_0}\operatorname{ord}_sE_\xi\ \ge0 .
\]
Apply Proposition 9 to \(E(v)=R_{q_0}(e^{v})\), whose transform is \(\Phi\) by Lemma 5 (substitute \(y=e^v\)); the growth condition holds because \(|A_r(y)|\le2y\). Condition 1: for real \(\beta<x<1\), \(x(1-x)>0\) and \(n(x)\ge0\); for real \(x\ge1\), \(\Phi\) is holomorphic at \(x\). Condition 2 is the hypothesis. So \(\Phi\) is holomorphic on \(\operatorname{Re}s>\beta\); in particular \(r_{q_0}(\rho)=0\), that is \(n(\rho)=0\). Hence \(E_\psi(\rho)\ne0\), and since \(\rho\ne1\), \(L(\rho,\psi)\ne0\). \(\blacksquare\)

## Why the argument is not circular

One-sided criteria of this kind usually carry a hypothesis on real zeros: a bound \(E(v)\le e^{(\beta-1)v}\) from one side excludes poles to the right of \(\beta\) only if the residues at real points have the right sign, and a real zero of the wrong sign would be a singularity at which Landau's lemma stops. Here the residue at a real point \(x\in(\beta,1)\) is a positive multiple of
\[
\sum_{\psi}\operatorname{ord}_xL(s,\psi)\;-\;\sum_{\psi}\operatorname{ord}_xL(s,\psi\chi_d).
\]
The first sum has the right sign whatever the zeros are: all characters modulo \(q_0\) enter with the same weight, because the sum is restricted to the single class \(n\equiv1\), so their zeros add and cannot cancel. Only the twisted functions enter with the wrong sign, through the factor \(1-\chi_d(n)\). They are removed by the choice of \(d\): for a given \(\rho\) one needs a single \(d\) whose twists have no zero in one bounded box, and Theorem 10 supplies it unconditionally, by a zero-density count over the primes \(d\) of the class. Zeros of twists close to the critical line become more numerous as \(d\) grows, but zeros at a fixed distance to its right are rare.

This is why the hypothesis of Theorem 1 is a bound for every prime \(d\) of a class: the prime \(d\) is chosen after \(\rho\), and no property of \(d\) other than its class is used in Theorem 2.

## Examples

Take \(q=1\) and \(d=7\), so \(K=\mathbb Q(\sqrt{-7})\) and \(\chi_7(n)=1\) for \(n\equiv1,2,4\pmod7\). The primes \(3,5,13,17,19\) are inert and \(2,11,23\) split. The weight \(\lambda_1\) is \(2\log p\) at \(n=p,p^3,p^5,\dots\) for inert \(p\), \(\log7\) at the powers of \(7\), and \(0\) elsewhere: up to \(30\) it is non-zero at \(3,5,7,13,17,19,27\). Lemma 4 reads
\[
\sum_n\lambda_1(n)n^{-s}=-\frac{\zeta'}{\zeta}(s)+\frac{L'}{L}(s,\chi_7),
\]
so the transform of \(R_1\) has poles at the zeros of \(\zeta\) with positive residue factor and at the zeros of \(L(s,\chi_7)\) with negative one, as in Proposition 7.

The constant \(18480\) in Theorem 2 comes from the construction, not from the criterion, which needs only \(8\mid q_0\). With \(d\equiv q_0/2-1\pmod{q_0}\) one has \(d\equiv7\pmod8\) and \(d\equiv-1\) modulo \(3,5,7,11\), so every prime dividing \(q_0\) splits in \(K\).

## Role in this problem

Apart from the final reflection by the functional equation, Theorem 1 is the only place where zeros of L-functions enter. Everything after it is a statement about a sum over primes: Theorem 2 bounds \(R_{q_0}(x)\) from above, for each prime \(d\) of the class, by comparing the size of a Gram determinant with its divisibility at the primes inert in \(K\) ([[main-inequality]], [[one-sided-bound]]). The weight \(1/n-1/x\) and the restriction to \(n\equiv1\pmod{q_0}\) are forced by that construction; the criterion accommodates them. The final statements follow from Corollary 3 by the functional equation ([[endgame-reduction]]).

## Sources

- Lean: `New.lambdaKResidueClass`, `New.logDerivMean`, `New.primeRemainder` (the definitions of \(\lambda_q\), \(G_q\), \(R_q\)); `New.isPolar_primeRemainder` (Proposition 7); `New.IsPolar.landau` (Proposition 9); `New.LFunction_ne_zero_of_primeRemainder_le` (Theorem 1); `New.exists_entireL_quadTwist_ne_zero` (Theorem 10); `New.eventually_primeRemainder_le_rpow` (Theorem 2); `New.grh` (Corollary 3). The hypotheses and conclusions above were compared with these declarations at commit `72fead10`.
- Liu, *The Rhythm of Primes*, §§4–5 (Definition 4.1, Lemmas 4.4–4.7, Proposition 4.9, Lemmas 5.1–5.4, Proposition 5.5, Theorems 5.6–5.7); the proofs above follow it. Rubinstein, *An outline of the shortened proof*, Steps 1–3, for the discussion of circularity.
- Landau 1905; Montgomery–Vaughan 2007, §15.1 (Landau's lemma and one-sided criteria); Suzuki 2024 (variants of Chebyshev's conjecture).
