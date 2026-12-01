The first seven pages under “Key ideas” give a reading of the whole proof from above: what the formalisation claims, what the idea is, what cancels against what, and where the exponent \(\tfrac12\) comes from. This page is the first step: how a statement about zeros is replaced by a one-sided upper bound for a weighted prime sum. From then on the argument deals only with prime sums; the zeros come back only at the end, when the functional equation reflects them to the critical line.

## What the formalisation claims

The statement below is the claim of the formalisation: it has passed machine checks by others, but its mathematics has no peer-reviewed written proof ([[no-human-proof]]), so its status is still that of a conjecture.

**Statement (S2).** Let \(\chi\) be a Dirichlet character modulo \(N\ge1\) and \(\operatorname{Re}s>\tfrac12\). Then \(L(s,\chi)\ne0\), unless \(\chi\) is principal and \(s=1\) ([[grh-dirichlet]]) {{status:conjecture}}.

For \(N=1\) it says that \(\zeta\) has no zero in \(\operatorname{Re}s>\tfrac12\); the functional equation pairs a zero \(\rho\) with \(1-\bar\rho\), so every non-trivial zero lies on the critical line, which is the Riemann Hypothesis. For general \(\chi\) the same reflection gives the generalised Riemann Hypothesis for Dirichlet \(L\)-functions. The five final statements of the formalisation follow from (S2) by the functional equation together with three lemmas on Gamma factors, Euler factors and change of level ([[endgame-reduction]]) {{status:proof}}.

## The size of the error is the real part of the zeros

Let \(\Lambda\) be the [[von-mangoldt-function]] and \(\psi(x)=\sum_{n\le x}\Lambda(n)\). The [[explicit-formula]] writes \(\psi(x)-x\) as the sum \(-\sum_\rho x^\rho/\rho\) over the zeros plus lower-order terms, each zero \(\rho\) contributing an oscillation of amplitude \(x^{\operatorname{Re}\rho}\). So the exponent of the error is exactly the supremum of the real parts of the zeros: for every \(\varepsilon>0\), \(\psi(x)=x+O(x^{\beta+\varepsilon})\) is equivalent to \(\zeta\) having no zero in \(\operatorname{Re}s>\beta\) ([[rh-and-prime-error]]) {{status:classical}}. For arithmetic progressions modulo \(q\) the zeros of the \(L(s,\chi)\), \(\chi\) modulo \(q\), control the error in the same way ([[pnt-arithmetic-progressions]]). No unconditional result has yet excluded any fixed half-plane \(\operatorname{Re}s>1-\delta\).

## A weighted prime sum

The proof does not work with \(\psi\) but with a sum that counts only some of the primes. Take a prime \(d\equiv3\pmod4\), let \(K=\mathbb Q(\sqrt{-d})\) and let \(\chi_d=(\cdot/d)\) be the quadratic character of \(K\). For a modulus \(q\), the **prime remainder** is
\[
R_q(x)=\sum_{\substack{n\le x\\ n\equiv1\,(q)}}\Lambda(n)\bigl(1-\chi_d(n)\bigr)\Bigl(\frac1n-\frac1x\Bigr)-\frac{\log x}{\varphi(q)}-c_q ,
\]
where \(c_q\) is the constant that makes \(R_q(x)\to0\) ([[one-sided-criterion]]). The weight \(\Lambda(n)(1-\chi_d(n))\) is non-negative: it is \(0\) at the primes that split in \(K\) and at even powers of inert primes, \(2\log p\) at odd powers of an inert prime \(p\), and \(\log d\) at the powers of \(d\). For example, for \(q=1\) and \(d=7\), only \(n=3,5,7,13,17,19,27\) carry a non-zero weight up to \(30\).

The Laplace transform \(\int_1^\infty R_q(y)y^{-s}\,dy\) continues to a meromorphic function with at most simple poles at the points \(\rho\) with \(\operatorname{Re}\rho>0\), \(\rho\ne1\), with residue
\[
\frac1{\varphi(q)\,\rho(1-\rho)}\sum_{\psi\bmod q}\Bigl(\operatorname{ord}_\rho L(s,\psi)-\operatorname{ord}_\rho L(s,\psi\chi_d)\Bigr)
\]
{{status:proof}}. At a real point \(0<\rho<1\) the factor \(\rho(1-\rho)\) is positive: zeros of the \(L\)-functions modulo \(q\) enter with a positive sign, zeros of the twisted functions \(L(s,\psi\chi_d)\) with a negative one. The restriction to the single class \(n\equiv1\pmod q\) makes all characters modulo \(q\) enter with the same weight, so their zeros add up and do not cancel.

## One side is enough

Landau's theorem on Laplace transforms of functions of one sign says: if \(R_q(e^v)\le e^{(\beta-1)v}\) for large \(v\), and the residues of the transform at the real points \(x>\beta\) are all non-negative, then the transform is holomorphic in \(\operatorname{Re}s>\beta\) ([[landau-nonnegative-coefficients]]) {{status:classical}}. A zero off the critical line would make \(R_q\) oscillate in both directions, so an upper bound alone excludes it.

The twisted zeros, with the opposite sign, would block this argument. They are avoided by the choice of \(d\): for a given \(\rho\), a zero-density estimate for quadratic twists gives a prime \(d\) such that no \(L(s,\psi\chi_d)\) vanishes in the rectangle \(\operatorname{Re}s\ge\beta\), \(|\operatorname{Im}s|\le|\operatorname{Im}\rho|\) ([[choice-of-d]]) {{status:proof}}. Since \(d\) is chosen after \(\rho\), the hypothesis must hold for every prime \(d\) of a residue class.

**Theorem (the one-sided criterion).** Let \(q_0\) be a positive multiple of \(8\), \(d_0\equiv7\pmod8\) coprime to \(q_0\), and \(\beta>\tfrac12\). If for every prime \(d\equiv d_0\pmod{q_0}\) one has \(R_{q_0}(x)\le x^{\beta-1}\) for all large \(x\), then \(L(\rho,\psi)\ne0\) for every character \(\psi\) modulo \(q_0\) and every \(\rho\ne1\) with \(\operatorname{Re}\rho>\beta\) ([[one-sided-criterion]], Theorem 1) {{status:proof}}.

The criterion assumes nothing about real zeros. With \(q_0=18480N\), (S2) reduces to

\[
R_{q_0}(x)\le x^{-1/2+\varepsilon}\qquad\text{for all large }x,
\]

for every \(\varepsilon>0\) and every prime \(d\equiv q_0/2-1\pmod{q_0}\) ([[one-sided-bound]]). The rest of the proof proves this inequality; see [Chebyshev: divisibility against size](#/ideas-chebyshev) and [Three theorems: what cancels, and one half](#/ideas-cancellation). The complete proof of this step is in the chapters [The prime remainder and the one-sided criterion](#/book/r-criterion) and [Quadratic twists and the choice of d](#/book/r-twist); [the computations](#/computations?at=landau-toy) have a toy example in which the sign of the residue at a real zero decides the growth of the sum.

## Sources

- (S2) and the five final statements: Lean `Main.lean`, `Statements.lean` and `New.grh` (commit `72fead10`).
- The remainder, its transform and residues, Landau's lemma, the criterion and the choice of \(d\): Lean `New.primeRemainder`, `New.isPolar_primeRemainder`, `New.IsPolar.landau`, `New.LFunction_ne_zero_of_primeRemainder_le`, `New.exists_entireL_quadTwist_ne_zero` (commit `72fead10`); for the proofs see the sources of [[one-sided-criterion]] and [[choice-of-d]].
- Liu, *The Rhythm of Primes* ([paper-liu-rhythm](#/paper/paper-liu-rhythm)), §1.3 and §§4–5: Definition 4.1 (p. 15), Proposition 4.9 (p. 18), Theorem 5.6 (p. 20), Theorem 5.7 (p. 21).
- Rubinstein, *An outline of the shortened proof* ([paper-rubinstein-outline](#/paper/paper-rubinstein-outline)), steps 1–3 (why it is not circular).
- The explicit formula and the error: Davenport, *Multiplicative Number Theory*, ch. 17–20; Landau 1905; Montgomery–Vaughan 2007, §15.1.
