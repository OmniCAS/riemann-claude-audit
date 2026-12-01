For readers in analytic number theory. This block is the reduction of the proof: from a one-sided upper bound for a weighted prime sum it deduces that Dirichlet \(L\)-functions do not vanish in \(\operatorname{Re}s>\tfrac12\), and it deduces that upper bound from the main inequality. The prime number theorem for the remainder is a classical result, of which the book only says from which facts it follows; apart from it, every step of this block has a complete proof in the book. What it does not prove are the three theorems A, B and C.

## What this block proves

For notation see [the introduction](#/expert-intro). The prime remainder is
\[
R_q(x)=\sum_{\substack{n\le x\\ n\equiv1\,(q)}}\Lambda(n)\bigl(1-\chi_d(n)\bigr)\Bigl(\frac1n-\frac1x\Bigr)-\frac{\log x}{\varphi(q)}-c_q ,
\]
where \(c_q\) is the constant that makes \(R_q(x)\to0\).

**Theorem 1 (the one-sided criterion).** Let \(q_0\) be a positive multiple of \(8\), \(d_0\equiv7\pmod8\) coprime to \(q_0\), and \(\beta>\tfrac12\). If for every prime \(d\equiv d_0\pmod{q_0}\) one has \(R_{q_0}(x)\le x^{\beta-1}\) for all large \(x\), then \(L(\rho,\psi)\ne0\) for every \(\psi\) modulo \(q_0\) and every \(\rho\ne1\) with \(\operatorname{Re}\rho>\beta\) ([[one-sided-criterion]]) {{status:proof}}.

**Theorem 2 (the choice of \(d\)).** Let \(N\ge1\), \(\beta>\tfrac12\), \(H\ge0\), and let \(a\) be an invertible class modulo \(N\) whose primes are all \(\equiv7\pmod8\) and do not divide \(N\). Then there is a prime \(d\equiv a\pmod N\) such that, for every \(\xi\) modulo \(N\), \(L(s,\xi\chi_d)\) does not vanish in \(\operatorname{Re}s\ge\beta\), \(|\operatorname{Im}s|\le H\). It follows from a zero-density count: with \(\beta=\tfrac12+9\delta\), the number of primes \(d\le X\) with a twisted zero in the rectangle is \(O(X^{1-\delta/2})\) ([[choice-of-d]]) {{status:proof}}.

**Theorem 3 (the prime number theorem for the remainder).** Let \(d\nmid q\) be an odd prime. For every \(B\ge0\), \(|R_q(y)|\le(\log y)^{-B}\) for all large \(y\); and \(|R_q(z)-R_q(y)|\le13(z-y)/y\) for \(1\le y\le z\) ([[one-sided-bound]], Theorem 4; [[pnt-arithmetic-progressions]]) {{status:classical}}.

**Theorem 4 (existence of the data).** Let \(0<\eta<\tfrac1{100}\). For every large integer \(x\) there are admissible data with \(m\ge\sqrt x\), \(\log b\le2x^\eta\) and \(\log x_1\ge x^{\eta/12}\) ([[existence-of-data]]) {{status:proof}}.

**Theorem 5 (the two cut-offs).** For admissible data, \(\mathrm{rem}=a\bigl(\#\Phi_b(R_{q_0}(x)-R_{q_0}(x_1))+\#\Phi_aR_1(x_1)\bigr)\) ([[total-remainder]], [[one-sided-bound]]) {{status:proof}}.

**Theorem 6 (the one-sided bound).** If the main inequality \(m\,\mathrm{rem}\le fa\log^5b\) holds for every large \(x\) and the data above, then \(R_{q_0}(x)\le\bigl(64\varphi(q_0)+3\bigr)x^{-1/2+6\eta}\), and hence \(R_{q_0}(y)\le y^{-1/2+\varepsilon}\) for all sufficiently large real \(y\) ([[one-sided-bound]]) {{status:proof}}.

Together: as soon as the main inequality holds for every large \(x\), Theorem 1 with \(q_0=18480N\) shows that every \(L(s,\chi)\) modulo \(N\) is non-zero in \(\operatorname{Re}s>\tfrac12\) except at \(s=1\), and the five final statements follow by the functional equation ([[endgame-reduction]]).

## Interface with the other blocks

This block takes only one thing from the other blocks: the main inequality for every admissible datum, which follows from Theorems A, B and C by Hadamard's inequality and the product formula ([[main-inequality]]; see [Three theorems: what cancels, and one half](#/ideas-cancellation)).

It gives the other blocks three things. First, the definitions of the prime sum \(s_{\mathrm{fin}}(y,\tau)=\sum_{\nu\le a}\Lambda_K(\nu)(y/\nu-\kappa(-\nu\tau))_+\) and of the remainder \(\mathrm{rem}\): the block on complex multiplication must realise \(s_{\mathrm{fin}}\) as the divisibility of derivatives of theta functions ([Complex multiplication and formal groups](#/expert-cm)). Second, the data: the scales \(x,x_1,b\), the field \(E\) and its places, sparse \(b\)-places given by Behrend-type sets, the primes \(p_0,p_1,N\) in logarithmic windows, and the sizes of all quantities ([[sizes-of-data]]). Third, the budget of errors: the errors of the three theorems must be measured in the unit \(fa\log^3b\) and be smaller than the main amount by a power of \(x\).

## Standard results used

- Landau's lemma on Laplace transforms of one sign, in Laplace-transform form ([[landau-nonnegative-coefficients]]) {{status:classical}}.
- Zero density for quadratic twists: the code proves only a weak form, at most \(O(X^{1-(\beta-1/2)/18})\) twists with a zero in the rectangle, from a smoothed mean square of Jacobi symbol sums; it uses the Pólya–Vinogradov inequality and theta series of characters ([[polya-vinogradov]], [[dirichlet-theta-series]], [[quadratic-twist-families]]) {{status:classical}}.
- The prime number theorem in progressions, saving every power of the logarithm: from the classical zero-free region in a crude form (\(\operatorname{Re}s\ge1-(\log|s|)^{-25}\), from the 3–4–1 inequality) and a Tauberian theorem for slowly varying functions; the form is that of a fixed modulus and a smoothed remainder ([[zero-free-region-dirichlet]], [[pnt-arithmetic-progressions]]) {{status:classical}}.
- Primes in logarithmic windows: for a multiple \(M_0\) of \(4\) and \(A\ge1\), for all large \(W\), every \(k>1\) with \(M_0^k\le W^A\) and every \(U\in[W,W^A]\), there is a prime \(p\equiv1\pmod{M_0^k}\) with \(\log p\in[U,U+W]\) ([[existence-of-data]], Theorem 3) {{status:proof}}.
- A Behrend-type construction, for several equations at once ([[behrend-construction]]) {{status:classical}}.
- Dirichlet's theorem, the functional equation and the Euler factors ([[dirichlet-theorem-primes-ap]], [[functional-equation-dirichlet]]).

## Where it looks new

The tools of this block are classical; the combination is new. The usual form of the one-sided criterion assumes that there are no real zeros; here the upper bound is asked for every prime \(d\) of a class, \(d\) is chosen after the zero, and the assumption disappears. The shape of the prime remainder (only the non-split primes, that is, the inert primes and \(d\); the restriction to \(n\equiv1\pmod{q_0}\); the weight \(1/n-1/x\)) was not chosen for the criterion but is forced by the construction: the identity of the two cut-offs comes from the choice of the weights at the \(a\)-places and the \(b\)-places. That \(q_0\) must be a multiple of \(18480=2^4\cdot3\cdot5\cdot7\cdot11\) is also a requirement of the construction. The primes dividing \(q_0\) split in \(K\) because \(d\equiv q_0/2-1\pmod{q_0}\): for an odd prime \(p\mid q_0\), \(-d\equiv1\pmod p\), and \(-d\equiv1\pmod8\). The factor \(18480\) only makes every prime below \(13\) divide \(q_0\), so that every non-split prime is at least \(13\).

## Where to start reading

[The prime remainder and the one-sided criterion](#/book/r-criterion) (chapter 16) and [Quadratic twists and the choice of d](#/book/r-twist) (chapter 17); then [The data and the sizes of the quantities](#/book/l-data) (chapter 22), [Prime sums, the main amount and the remainder](#/book/l-primesums) (chapter 23), [The three theorems and the main inequality](#/book/l-main) (chapter 24) and [The second cut-off and the one-sided bound](#/book/l-onesided) (chapter 25). The background is in [Character sums and families of quadratic twists](#/book/r-bg) (chapter 14). The first-read outline treats this block most compactly; see the sources.

## Steps with no readable proof yet

None within this block: the criterion, the choice of \(d\), the two cut-offs, the existence of the data and the final bound all have complete proofs in the book, checked against the declarations of the code. The prime number theorem for the remainder is the smoothed form of the prime number theorem in progressions with the classical error term; the book only says from which facts it follows ([[one-sided-bound]], Theorem 4). The conclusion of this block assumes Theorems A, B and C; for their proofs see the other four direction pages and the [reading list](#/expert-questions).

Two questions are left for experts. First, \(m\asymp\sqrt x\) is a requirement of this proof only: three costs that grow like \(m^2\) force \(m^2\) to be at most \(x\) times a power of \(\log b\) ([[one-sided-bound]], Proposition 5); can another construction use a longer chain? Second, if the errors of the three theorems could be made smaller, what bound would the same reduction give?

## Sources

- Lean, commit `72fead10`: `New.LFunction_ne_zero_of_primeRemainder_le` (Theorem 1), `New.exists_entireL_quadTwist_ne_zero` (Theorem 2), `New.eventually_abs_primeRemainder_le` (Theorem 3), `New.eventually_exists_data` (Theorem 4), `New.Data.totalRemainder_eq` (Theorem 5), `New.eventually_primeRemainder_natCast_le` and `New.eventually_primeRemainder_le_rpow` (Theorem 6), `New.grh`. The statement-by-statement comparison with the declarations is on the linked concept pages.
- Notes on the literature in the file heads: `Lib/Analytic/QuadraticTwist.lean` (Jutila 1975; Heath-Brown 1995; the weak form used), `New/Reduction/Zeros/Criterion.lean` (Suzuki 2024; Montgomery–Vaughan §15.1–15.2; Landau 1905), `New/Reduction/Data/Existence.lean` (Shapira 2006, Behrend 1946).
- Liu, *The Rhythm of Primes* ([paper-liu-rhythm](#/paper/paper-liu-rhythm)), Part I, §§4–9: Proposition 4.9 (p. 18), Theorems 5.6 and 5.7 (pp. 20–21), Theorem 6.6 (p. 23), Theorem 8.14 (p. 33), Proposition 9.2 (p. 35), Theorems 9.4, 9.6, 9.7 (pp. 37–38); the analytic results of Appendix B (Theorem B.14, p. 463).
- Rubinstein, *An outline of the shortened proof* ([paper-rubinstein-outline](#/paper/paper-rubinstein-outline)), steps 1–3 and 9–10.
- Montgomery–Vaughan, *Multiplicative Number Theory I* (2007), Corollary 11.19.
