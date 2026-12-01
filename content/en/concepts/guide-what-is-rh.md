## Content

### The statement

On the half-plane \(\operatorname{Re}s>1\) the [[riemann-zeta-function]] is given by an absolutely convergent series and by an Euler product:
\[
\zeta(s)=\sum_{n=1}^{\infty}\frac1{n^{s}}=\prod_{p}\Bigl(1-\frac1{p^{s}}\Bigr)^{-1}.
\]
The product converges and none of its factors vanishes, so \(\zeta\) has no zeros in \(\operatorname{Re}s>1\). The function \(\zeta\) continues to a meromorphic function on the whole complex plane whose only pole is a simple pole at \(s=1\) with residue \(1\). The completed function
\[
\xi(s)=\tfrac12\,s(s-1)\,\pi^{-s/2}\,\Gamma\bigl(\tfrac s2\bigr)\,\zeta(s)
\]
is entire and satisfies the [[functional-equation-zeta|functional equation]] \(\xi(s)=\xi(1-s)\), as well as \(\xi(\bar s)=\overline{\xi(s)}\). By the functional equation, the zeros of \(\zeta\) in \(\operatorname{Re}s<0\) are exactly \(s=-2,-4,-6,\dots\); they come from the poles of \(\Gamma(s/2)\) and are called the [[trivial-zeros|trivial zeros]]. The other zeros are called the **non-trivial zeros**; they are exactly the zeros of \(\xi\). Since \(\zeta\) does not vanish on the line \(\operatorname{Re}s=1\) either, the functional equation shows that the non-trivial zeros all lie in the critical strip \(0<\operatorname{Re}s<1\), symmetrically with respect to the real axis and to the critical line \(\operatorname{Re}s=\tfrac12\) ([[critical-strip-line]]).

The **Riemann Hypothesis** (RH) asserts that every non-trivial zero \(\rho\) of \(\zeta\) satisfies \(\operatorname{Re}\rho=\tfrac12\). Equivalently, the even function \(\Xi(t)=\xi(\tfrac12+it)\) of a real variable has only real zeros. The number of zeros is known: there are \(\frac{T}{2\pi}\log\frac{T}{2\pi e}+O(\log T)\) non-trivial zeros with imaginary part in \((0,T]\) ([[zero-counting-riemann-von-mangoldt]]), and the hypothesis says that all of them lie on one line. The precise statement and its many equivalent forms are on the page [[riemann-hypothesis]].

### Primes

Let \(\pi(x)\) be the number of primes up to \(x\), and \(\psi(x)=\sum_{n\le x}\Lambda(n)\) the [[chebyshev-functions|Chebyshev function]]. The prime number theorem says that \(\pi(x)\sim x/\log x\), equivalently \(\psi(x)\sim x\). The size of the error is governed by the zeros of \(\zeta\); this is the content of the [[explicit-formula]]: for \(x>1\) not a prime power,
\[
\psi(x)=x-\sum_{\rho}\frac{x^{\rho}}{\rho}-\log 2\pi-\tfrac12\log\bigl(1-x^{-2}\bigr),
\]
where \(\rho\) runs over the non-trivial zeros and the sum is taken symmetrically, over \(|\operatorname{Im}\rho|<T\) with \(T\to\infty\). Each zero contributes an oscillating term of size \(x^{\operatorname{Re}\rho}/|\rho|\). Let \(\Theta\) be the supremum of the real parts of the non-trivial zeros. Then \(\psi(x)-x=O(x^{\Theta}\log^2x)\), and for no \(\varepsilon>0\) is it \(O(x^{\Theta-\varepsilon})\). So the exponent of the error term is \(\Theta\), and the Riemann Hypothesis is equivalent to
\[
\pi(x)=\operatorname{li}(x)+O\bigl(\sqrt x\log x\bigr),\qquad \operatorname{li}(x)=\int_0^x\frac{dt}{\log t}\ \text{(principal value)},
\]
that is, the number of primes differs from its smooth approximation by an amount of order \(\sqrt x\) ([[rh-and-prime-error]]). Unconditionally, not even \(\Theta<1\) is known; the best known error term is \(x\exp\bigl(-c(\log x)^{3/5}(\log\log x)^{-1/5}\bigr)\), much larger than \(x^{1-\delta}\).

### History

In 1859 Riemann, in a paper of eight pages, studied \(\zeta\) as a function of a complex variable: he proved the continuation and the functional equation, wrote down the formula expressing the prime count through the zeros, and remarked that the zeros of \(\Xi\) are very probably all real. This is the Riemann Hypothesis. In 1896 Hadamard and de la Vallée Poussin proved that \(\zeta\) has no zeros on \(\operatorname{Re}s=1\) and deduced the prime number theorem; in 1901 von Koch proved that the error term above is equivalent to the Riemann Hypothesis. In 1900 Hilbert listed it as the eighth of his problems at the International Congress of Mathematicians in Paris, and in 2000 it became one of the seven Millennium Prize Problems of the Clay Institute.

The partial results since then fall roughly into four kinds (see the chapter [What is known](#/book/p-known)). Zeros on the critical line: Hardy proved in 1914 that there are infinitely many, Selberg in 1942 that they form a positive proportion, Levinson (1974) and Conrey (1989) raised the proportion above one third and two fifths, and it is now known to exceed \(5/12\) ([[critical-line-zeros-proportion]]). Zero-free regions: de la Vallée Poussin's \(\sigma>1-c/\log|t|\) was improved by Vinogradov and Korobov (1958) to \(\sigma>1-c(\log|t|)^{-2/3}(\log\log|t|)^{-1/3}\), but the width still tends to zero as \(|t|\to\infty\) ([[zero-free-region-zeta]]). Zero-density estimates: zeros off the critical line, if they exist, are rare; in 2024 Guth and Maynard obtained \(N(\sigma,T)\le T^{30(1-\sigma)/13+o(1)}\) ([[zero-density-estimates]]). Numerical verification: the non-trivial zeros with imaginary part up to \(3\cdot10^{12}\) all lie on the critical line ([[numerical-verification-rh]]). On the other side, the analogue for curves over finite fields was proved by Weil in 1948 and extended by Deligne in 1974 to all smooth projective varieties over finite fields ([[weil-conjectures]]); it serves as a model for the case of the integers, but its proof does not carry over directly.

### The status today

In the published and refereed mathematical literature the Riemann Hypothesis is an open problem, and the partial results above are far from implying it. A Lean 4 formalisation built on Mathlib and released in 2026 claims a proof of the Riemann Hypothesis and of the generalised Riemann Hypothesis for Dirichlet \(L\)-functions; its final theorems state the two conjectures with Mathlib's standard definitions of \(\zeta\), of Dirichlet characters and of their \(L\)-functions ([[final-statement-rh]]). This book does not explain the version first released but a later, readable rewriting of it, about 800 files and 300,000 lines. The version first released followed a different route, archived in an appendix ([[original-route]]).

The argument of the rewriting reduces the problem to a one-sided inequality about primes. For a modulus \(q_0\) and a prime \(d\), consider a weighted sum over the primes that do not split in \(\mathbb Q(\sqrt{-d})\) (that is, the inert primes and \(d\)), restricted to the class \(1\) modulo \(q_0\), and let \(R_{q_0}(x)\) be its remainder. If, for every multiple \(q_0\) of \(18480\) and every prime \(d\equiv q_0/2-1\pmod{q_0}\), the remainder is eventually at most \(x^{-1/2+\varepsilon}\) for every \(\varepsilon>0\), then no Dirichlet \(L\)-function vanishes on \(\operatorname{Re}s>\tfrac12\) ([[one-sided-criterion]]). The argument obtains this inequality by bounding a Gram determinant from both sides ([[argument-architecture]]).

Others have checked the formalisation by machine; their records are cited in [This formalisation and the community's checks](#/book/g-claim), and this book makes no such checks of its own. The mathematical argument has as yet no peer-reviewed written proof: several expository texts write out the reduction and the derivation of the main inequality completely, while the three deep theorems are often only sketched in them. The accurate description is: the formalisation has passed machine checks made by others, and its mathematical argument has as yet no peer-reviewed written proof.

## Example

The first ten non-trivial zeros are \(\tfrac12+i\gamma\) with
\[
\gamma=14.1347,\ 21.0220,\ 25.0109,\ 30.4249,\ 32.9351,\ 37.5862,\ 40.9187,\ 43.3271,\ 48.0052,\ 49.7738 .
\]
There are 29 zeros with imaginary part in \((0,100]\) and 649 with imaginary part in \((0,1000]\), all of them on the critical line.

The explicit formula can be checked directly. Take \(x=100\); adding over prime powers gives \(\psi(100)\approx94.045\). The part of the formula without zeros is \(100-\log2\pi-\tfrac12\log(1-10^{-4})\approx98.162\); each pair of conjugate zeros contributes \(-2\operatorname{Re}(x^{\rho}/\rho)\), and the amplitude of the first pair is \(2\sqrt{100}/|\rho_1|\approx1.41\). With the first 1, 10, 100 and 200 pairs of zeros the right-hand side is \(97.104\), \(95.040\), \(93.670\) and \(93.722\): it converges to the true value, oscillating around it. The sum over zeros converges only conditionally, hence slowly.

The size of the error term can be read off from prime counts (\(\pi(x)\) exact):

| \(x\) | \(\pi(x)\) | \(\operatorname{li}(x)-\pi(x)\) | \(\pi(x)-x/\log x\) | \(\sqrt x\log x/(8\pi)\) |
|---|---|---|---|---|
| \(10^{6}\) | \(78\,498\) | \(129.5\) | \(6\,115.6\) | \(549.7\) |
| \(10^{9}\) | \(50\,847\,534\) | \(1\,701.0\) | \(2\,592\,591.6\) | \(26\,074.6\) |
| \(10^{12}\) | \(37\,607\,912\,018\) | \(38\,262.8\) | \(1\,416\,705\,193.0\) | \(1\,099\,403.4\) |

The error of \(x/\log x\) is about \(x/\log^2x\) and has nothing to do with the zeros; the error of \(\operatorname{li}(x)\) is much smaller and stays within the last column. The last column is Schoenfeld's explicit bound: under the Riemann Hypothesis, \(|\pi(x)-\operatorname{li}(x)|<\sqrt x\log x/(8\pi)\) for \(x\ge2657\) ([[schoenfeld-bounds]]). The data are consistent with this bound, but a finite computation cannot replace a statement about all \(x\).

![Hardy's function between 0 and 60](figures/hardy-z.svg)

*Figure: Hardy's function \(Z(t)=e^{i\vartheta(t)}\zeta(\tfrac12+it)\) is real, \(|Z(t)|=|\zeta(\tfrac12+it)|\), and each of its sign changes is a zero on the critical line; the orange dots are the first ten zeros listed above. The 649 zeros below height 1000 are all counted this way, see the [computations](#/computations?at=zeta-zeros-1000).*

## Role in this problem

This page states the proposition the whole book is about. [The problem itself](#/book/part-problem) develops it as a textbook does: the zeta function and its functional equation, the prime number theorem and the explicit formula, equivalent forms, the partial results, Dirichlet L-functions and [[grh-dirichlet]], the analogue over finite fields and the historical approaches. [The idea of the proof](#/book/part-idea) first gives the whole proof at a glance ([[argument-architecture]]), and the parts after it follow the structure of the proof: the functional equation reduces the Riemann Hypothesis and the generalised Riemann Hypothesis for Dirichlet L-functions to non-vanishing on the half-plane \(\operatorname{Re}s>\tfrac12\) ([[endgame-reduction]]), and the one-sided criterion reduces the non-vanishing to an upper bound for a prime remainder ([[one-sided-criterion]]). The explicit formula above shows why this reduction is reasonable: a zero with real part \(\beta>\tfrac12\) leaves an oscillation of size \(x^{\beta}\) in the sum over primes, and an upper bound for the sum is enough to exclude it. [This formalisation](#/book/part-formalization) is about the Lean code itself: what it claims to prove and how its final statements read.

## Sources

- Riemann 1859 (Ueber die Anzahl der Primzahlen unter einer gegebenen Grösse): the continuation of \(\zeta\), the functional equation, the formula for the number of zeros and the Riemann Hypothesis.
- Titchmarsh 1986 (second edition, revised by Heath-Brown); Edwards 1974; Davenport 2000 (davenport-2000); Montgomery–Vaughan 2007 (montgomery-vaughan-2007): continuation, functional equation, explicit formula, prime number theorem and error terms.
- History: Hadamard 1896, de la Vallée Poussin 1896 and 1899, von Koch 1901, Hilbert 1900 (the eighth problem), Hardy 1914, Selberg 1942, Levinson 1974, Conrey 1989, Pratt–Robles–Zaharescu–Zeindler 2020 (more than 5/12), Vinogradov 1958 and Korobov 1958, Guth–Maynard 2024 (arXiv:2405.20552), Platt–Trudgian 2021 (numerical verification to height \(3\cdot10^{12}\), arXiv:2004.09765), Weil 1948, Deligne 1974; Bombieri 2000 (the official statement of the Millennium Problem).
- Schoenfeld 1976: explicit bounds for the errors of \(\pi(x)\) and \(\psi(x)\) under the Riemann Hypothesis.
- The 2026 formalisation: this book explains the later rewriting, `grh/` of lsernau/grh-lean at commit `72fead10`, with the final statements in `Main.lean` and `Statements.lean`; the original archive first released and its route are described in an appendix ([[original-route]]). The community's records of checks are cited in [This formalisation and the community's checks](#/book/g-claim): for the rewriting explained here the MIT record is verify-mit-shortgrh; verify-mit-sutherland is the record on the original archive. Expository texts: Liu, *The Rhythm of Primes* (paper-liu-rhythm), §§1–2; Rubinstein, *An outline of the shortened proof* (paper-rubinstein-outline).
- The numbers of the example: \(\pi(x)\) computed exactly with a Lucy-type prime-counting algorithm, \(\operatorname{li}(x)\), the zeros and the partial sums of the explicit formula with mpmath 1.3.0; the count of zeros and the figure in the [computations](#/computations?at=zeta-zeros-1000).
