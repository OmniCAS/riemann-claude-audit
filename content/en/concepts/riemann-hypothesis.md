## Statement

**The Riemann Hypothesis (RH).** Every nontrivial zero of the [[riemann-zeta-function|Riemann zeta function]], that is, every zero \(\rho\) with \(0<\operatorname{Re}\rho<1\), lies on the critical line \(\operatorname{Re}\rho=\tfrac12\).

In the classical literature this is an open problem {{status:unverified}}. The development discussed on this site claims a proof of it in Lean; the state of the checks of that claim is described under "Role in this problem" below, and the status of the final theorem is third-party checked {{status:third-party}}.

**Equivalent forms.** Each of the following is equivalent to RH; all the equivalences are classical and independent of the development.

1. **The right-half-plane form.** \(\zeta(s)\neq0\) for all \(\operatorname{Re}s>\tfrac12\), \(s\neq1\). By the functional equation the zeros are symmetric about \(\operatorname{Re}s=\tfrac12\), so the absence of zeros in the right half of the strip suffices ([[critical-strip-line]], [[rh-from-right-half-plane]]).
2. **Mathlib's form.** For all \(s\in\mathbb C\): if \(\zeta(s)=0\), \(s\notin\{-2,-4,\dots\}\) and \(s\neq1\), then \(\operatorname{Re}s=\tfrac12\). It is equivalent to the classical form because the only zeros outside the strip are the [[trivial-zeros|trivial zeros]] ([[mathlib-riemann-hypothesis]]).
3. **The \(\xi\) form.** \(\Xi(t)=\xi(\tfrac12+it)\) is an even entire function of the real variable \(t\), real-valued on the real axis; RH is equivalent to all zeros of \(\Xi\) being real ([[completed-zeta]]).
4. **The error term for primes.** For every \(\varepsilon>0\), \(\psi(x)=\sum_{n\le x}\Lambda(n)=x+O_\varepsilon(x^{1/2+\varepsilon})\). More precisely, RH implies \(\psi(x)=x+O(\sqrt x\log^2x)\) and \(\pi(x)=\operatorname{li}(x)+O(\sqrt x\log x)\) ([[rh-and-prime-error]]).
5. **The smoothed error term.** For every \(\varepsilon>0\), \(G(x)=O_\varepsilon(x^{1/2+\varepsilon})\), with \(G\) the [[smoothed-chebyshev-functions|smoothed Chebyshev function]] of Part I.
6. **The Möbius function.** For every \(\varepsilon>0\), \(\sum_{n\le x}\mu(n)=O_\varepsilon(x^{1/2+\varepsilon})\).

**Sketch of form 4.** "RH \(\Rightarrow\) error bound": the explicit formula \(\psi(x)=x-\sum_\rho x^\rho/\rho+O(\log x)\) (truncated at \(|\operatorname{Im}\rho|\le T\) with the remainder controlled) has terms with \(|x^\rho|=\sqrt x\), the number of zeros grows like \(T\log T\), and \(T\approx x\) gives \(O(\sqrt x\log^2x)\) ([[explicit-formula]]). "Error bound \(\Rightarrow\) RH": for \(\operatorname{Re}s>1\),
\[
\int_1^\infty\bigl(\psi(x)-x\bigr)x^{-s-1}\,dx=-\frac{\zeta'(s)}{s\,\zeta(s)}-\frac1{s-1},
\]
and if \(\psi(x)-x=O(x^{1/2+\varepsilon})\), the integral on the left converges and is holomorphic for \(\operatorname{Re}s>\tfrac12+\varepsilon\), so the right side has no poles there and \(\zeta\) has no zeros. This direction uses only the **size** of the error; the starting point of Part I is that a one-sided upper bound suffices, and only on a sequence of windows ([[windowed-landau-criterion]]).

**Why forms 3 and 6 hold.** From \(\xi(\bar s)=\overline{\xi(s)}\) and \(\xi(1-s)=\xi(s)\), \(\Xi(t)=\xi(\tfrac12+it)\) satisfies \(\Xi(-t)=\Xi(t)\) and \(\overline{\Xi(t)}=\Xi(\bar t)\); a zero \(\rho=\tfrac12+i\gamma\) corresponds to \(\Xi(\gamma)=0\), and \(\operatorname{Re}\rho=\tfrac12\) means exactly that \(\gamma\) is real. Form 6: \(\sum_n\mu(n)n^{-s}=1/\zeta(s)\) for \(\operatorname{Re}s>1\); if \(M(x)=\sum_{n\le x}\mu(n)=O(x^{1/2+\varepsilon})\), partial summation makes this series converge on \(\operatorname{Re}s>\tfrac12+\varepsilon\), so \(1/\zeta\) is holomorphic there and \(\zeta\) has no zeros; the converse needs growth bounds for \(1/\zeta\) in the vertical direction under RH.

**What RH implies.** Besides the error terms above, RH implies: the Lindelöf hypothesis \(\zeta(\tfrac12+it)\ll|t|^\varepsilon\); gaps between consecutive primes \(p_{n+1}-p_n=O(\sqrt{p_n}\log p_n)\); and the bound \(O(\log T/\log\log T)\) for the error term \(S(T)\) in the zero-counting formula. GRH for Dirichlet L-functions implies more: for example, the least quadratic non-residue is \(O(\log^2q)\), and the Miller–Rabin primality test can be made deterministic. A large literature assumes RH or GRH, so an accepted proof would make all these results unconditional at once.

**Historical place.** The conjecture comes from an 1859 paper that also contains the continuation, the functional equation and the germ of the explicit formula. In 1900 it was the eighth of a list of twenty-three problems (together with the Goldbach conjecture and the twin prime problem), and in 2000 it became one of the seven Millennium Problems.

**Known partial results.** Infinitely many zeros lie on the critical line, and they form a positive proportion of all nontrivial zeros (more than two fifths are known); all nontrivial zeros with imaginary part up to \(3\cdot10^{12}\) lie on the critical line (numerical verification); the zero-free regions known are only of the form \(\sigma>1-c/\log(|t|+2)\), whose width tends to zero ([[zero-free-region-zeta]]); and the proportion of zeros in \(\operatorname{Re}s>\sigma\) is controlled by zero-density estimates ([[zero-density-estimates]]). None of this comes close to RH.

## Intuition

**Zeros are the oscillations of the distribution of primes.** The explicit formula writes \(\psi(x)-x\) as \(-\sum_\rho x^\rho/\rho\): each pair of conjugate zeros \(\beta\pm i\gamma\) contributes an oscillation of amplitude about \(x^\beta\) and frequency \(\gamma\) (in \(\log x\)). RH says that all the amplitudes are exactly \(\sqrt x\): the primes deviate from \(x\) as much as \(x\) independent coin flips deviate from their mean. The zeros are symmetric about the critical line, so "all on the line" is the smallest amplitude the symmetry allows: zeros off the line come in pairs, one of which has real part greater than \(\tfrac12\).

**The function field analogue is a theorem.** For curves over a finite field \(\mathbb F_q\), the zeros of the zeta function all lie on the "critical line"; this is a theorem ([[weil-conjectures]], [[hasse-weil-bound]]). One elementary proof is [[stepanov-method|Stepanov's method]]: an auxiliary function vanishing to order \(M\) at all rational points, with two errors balancing at \(M\approx\sqrt q\), which is where the exponent \(\tfrac12\) comes from. The development claims to transfer this mechanism to the integers, replacing multiplicity by a chain of \(m\) theta lifts of length \(m\approx\sqrt x\) ([[iterated-lifts-multiplicity-idea]]) {{status:unverified}}.

**The random model.** Think of \(\mu(n)\) as independent \(\pm1\) (on squarefree \(n\)); then the partial sum \(M(x)\) is like a random walk of \(x\) steps, of typical size \(\sqrt x\). Form 6 says that the Möbius function cancels at least as well as in the random case (up to \(x^\varepsilon\)). This model is not a proof, but it explains why the exponent is exactly \(\tfrac12\): any systematic bias would correspond to a zero with real part greater than \(\tfrac12\).

**Why it is hard.** On \(\operatorname{Re}s>1\) the Euler product gives non-vanishing directly; on \(\operatorname{Re}s=1\) a clever positivity argument is needed; the closer one gets to the critical line, the less the product converges, and the zero-free regions given by known methods all shrink to zero width. Upper bounds for prime sums of Chebyshev type ("divisibility does not exceed size") have never gone beyond constant precision ([[divisibility-versus-size]]). Another idea is to view the ordinates of the zeros as eigenvalues of some self-adjoint operator, which would make them automatically real; numerically, the statistics of spacings between zeros agree remarkably well with eigenvalues of random Hermitian matrices. None of these pictures has become a proof.

## Examples

**The error in counting primes.** Adding up the prime powers \(n\le100\) gives \(\psi(100)\approx94.045\), an error \(\psi(100)-100\approx-5.95\). Under RH there is an explicit bound: \(|\psi(x)-x|<\tfrac1{8\pi}\sqrt x\log^2x\) for \(x\ge73.2\) ([[schoenfeld-bounds]]); at \(x=100\) the right side is \(\tfrac1{8\pi}\cdot10\cdot(4.605)^2\approx8.44\). At \(x=10^4\), \(\psi(10^4)\approx10013.40\), an error of \(13.40\) against a bound of \(337.5\). The data are consistent with RH; this is a check, not a proof.

**Möbius sums.** Computed by us: \(M(10)=-1\), \(M(100)=1\), \(M(1000)=2\), \(M(10^4)=-23\), \(M(10^5)=-48\), \(M(10^6)=212\); the corresponding values of \(\sqrt x\) are 3.2, 10, 31.6, 100, 316 and 1000. The partial sums stay within \(\sqrt x\), with no pattern in their signs, as the random model suggests (form 6).

**The same statement over a function field.** Take the elliptic curve \(E:\ y^2=x^3+x+1\) over \(\mathbb F_5\). Substituting \(x=0,1,2,3,4\), the right side modulo 5 is \(1,3,1,1,4\); the squares modulo 5 are \(\{1,4\}\), so each value 1 or 4 gives two \(y\) and 3 gives none. There are 8 affine points, plus the point at infinity: \(N=9\). With \(a=q+1-N=-3\), the numerator of the zeta function of \(E\) is \(1-aT+qT^2=1+3T+5T^2\), with roots \(T=\tfrac{-3\pm i\sqrt{11}}{10}\) and \(|T|=\sqrt{20}/10=5^{-1/2}\). Writing \(T=5^{-s}\), this is \(\operatorname{Re}s=\tfrac12\): the "Riemann hypothesis" for this curve holds, equivalently \(|N-q-1|=3\le2\sqrt5\approx4.47\) ([[hasse-weil-bound]]).

**The smoothed function \(G\).** Computed by us from the primes up to \(2\cdot10^6\):
\[
G(10^4)\approx1.749,\quad G(10^5)\approx3.671,\quad G(10^6)\approx11.040,\quad G(2\cdot10^6)\approx-12.268 .
\]
Under RH, \(|G(x)-\log2\pi|\le0.0462\sqrt x+O(x^{-2})\) with \(\log2\pi\approx1.838\); the bounds at the four points are about 4.6, 14.6, 46.2 and 65.3, and the actual deviations 0.09, 1.83, 9.20 and 14.11 are well within them (the constant 0.0462 is explained in [[hadamard-product]]).

**What a zero off the line would do.** Suppose \(\rho=0.6+100i\) were a zero. Together with its conjugate it would contribute \(2\operatorname{Re}\bigl(x^\rho/(\rho(1-\rho))\bigr)\) to \(G\), of amplitude about \(2x^{0.6}/|\rho|^2\approx2x^{0.6}/10^4\), while the zeros on the line contribute at most \(0.0462\sqrt x\) in total. The ratio is about \(4.3\cdot10^{-3}\,x^{0.1}\), which exceeds 1 around \(x\approx10^{24}\); from then on the oscillation of the off-line zero dominates. So an off-line zero may be invisible in small numerical ranges, yet for large enough \(x\) it must push \(G\) above \(x^{1/2+\varepsilon}\); the windowed criterion says that it suffices to see this happen in every sufficiently distant window \([Y,Y^{3/2}]\) in order to exclude it.

![The graph of Hardy's function](figures/hardy-z.svg)

*Figure: Hardy's function \(Z(t)=e^{i\vartheta(t)}\zeta(\tfrac12+it)\) is real-valued, and each of its sign changes is a zero on the critical line; the orange dots are the first ten zeros. All 649 zeros below height 1000 are counted this way and agree with the count of zeros in the strip by another method; see [the computations](#/computations?at=zeta-zeros-1000).*

## Role in this problem

**The final statement (S1) is RH.** The type of the development's first final theorem `riemannHypothesis` is Mathlib's `RiemannHypothesis`, which is form 2 above; the name is not shadowed {{status:code-review}} ([[final-statement-rh]], [[mathlib-riemann-hypothesis]]). So "the RH claimed by the development" and the classical RH are the same mathematical proposition, by a classical equivalence.

**The chain of deductions.** The development proves a single deep statement: \(L(s,\psi)\neq0\) for every primitive character \(\psi\) and \(\operatorname{Re}s>\tfrac12\) ([[zf-statement]]), extended to all characters ([[zf-implies-zf-star]], [[deep-statement-every-character]]). The character modulo 1 gives the right-half-plane form for \(\zeta\) (form 1), and reflection with the functional equation gives RH. This last part ([[endgame-reduction]]) has been checked by this site with the comparator {{status:certified}}; it takes the deep statement as a hypothesis and does not check the deep statement itself.

**How the deep statement is reduced.** Part I uses the windowed Landau criterion to reduce the deep statement to a window inequality: for every small \(\varepsilon\), the weighted smoothed function \(G_\Lambda\) satisfies \(G_\Lambda(x)\le x^{1/2+C\varepsilon}\) on a sequence of windows \([Y,Y^{3/2}]\) ([[window-inequality]], [[main-theorem-analytic]]). This reduction is proved in the text of the main-line paper {{status:paper}}. Parts III–IX have the task of proving the window inequality for the data actually constructed; most of the geometric core exists only as reconstructions from the Lean text, and several internal packages have not been read {{status:unverified}}.

**\(\zeta\) is not treated separately.** In the development's argument every [[level|level]] contains the trivial character, and the first term of the weighted function \(G_\Lambda\) is the \(G\) of \(\zeta\) ([[weighted-g-lambda]]) {{status:code-review}}. So proving the window inequality for any primitive character \(\psi\) also controls \(\zeta\); RH and GRH for Dirichlet L-functions come from the same argument, RH being the case of modulus 1.

**The status of each link.**

| link | content | status |
|---|---|---|
| the statement of (S1) | Mathlib's `RiemannHypothesis` is equivalent to the classical RH; the name is not shadowed | {{status:code-review}} |
| the endgame | (ZF*) implies (S1)–(S4) | {{status:certified}} |
| the analytic frame | the window inequality implies (ZF), and (ZF) implies (ZF*) | {{status:paper}} |
| the window inequality | accounting of the chain, finite places and archimedean side, \(\text{Ш}\) window bound, host fields | {{status:unverified}} |
| the whole Lean proof | build of all modules and kernel replay | {{status:third-party}} |

The "paper" row refers to proofs given in the text of the main-line paper; the "unverified" row means that the geometric core exists only as reconstructions from the Lean text, with several internal packages not yet read.

**Status.** A conclusion carries the weakest label of the steps it depends on. The deep statement has a Lean proof in the archive, and the build and kernel replay of all modules are reported to pass by third parties {{status:third-party}}; in the MIT verification record cited by this site, the official kernel's check of the full export and the full comparator run are still running ([[official-kernel-pending]]) {{status:unverified}}. So the status of (S1) is third-party checked ([[claimed-theorem]]). There is no human-reviewed complete written proof; the main-line paper is an AI-drafted, unreviewed reconstruction. The purpose of this book is not to announce a verdict but to explain the claimed proof: what each step says, why it holds, and how far it has been checked.

**Relation to GRH.** The development's last three final statements are the generalised Riemann hypothesis for Dirichlet L-functions ([[grh-dirichlet]]); the case of modulus 1 is RH. Conjectures for Dedekind zeta functions and general automorphic L-functions are outside the scope of the statements ([[extended-riemann-hypothesis]]).

## Common pitfalls

- **Reading "claimed" as settled.** The development gives a claimed proof: the Lean theorem is reported by third parties to pass the checks, but this site has certified only the endgame, and nobody has yet fully understood the deep mathematics. In this state RH cannot be cited as a theorem with an accepted proof.
- **Taking numerical verification for proof.** All zeros up to height \(3\cdot10^{12}\) are on the line, but, as the example above shows, the effect of an off-line zero may only appear at enormous \(x\).
- **Thinking that RH includes simplicity of zeros.** It does not. That all zeros are simple is another conjecture; RH is about location only.
- **Thinking that Mathlib's RH is weaker than the classical one.** They are equivalent: the extra conditions only exclude the trivial zeros and \(s=1\), and the conventional value of \(\zeta(1)\) is non-zero.
- **Writing the error term as \(O(\sqrt x)\).** RH gives \(O(\sqrt x\log^2x)\), and the equivalent forms need \(x^{1/2+\varepsilon}\) or logarithmic factors; \(\psi(x)-x\) exceeds \(c\sqrt x\log\log\log x\) infinitely often, so \(O(\sqrt x)\) is false.
- **Confusing RH with GRH and the extended Riemann hypothesis.** They are successively stronger statements; the development claims RH and GRH for Dirichlet L-functions.
- **Assuming that a formal statement is automatically faithful.** An "RH" that forgot the trivial zeros would be false, and an "RH" with \(\operatorname{Re}s=\tfrac12\) written as natural-number division would be a different proposition. The Lean kernel only guarantees that the proof term has the given constant as its type; whether that constant is RH must be checked by reading ([[statement-faithfulness]], [[mathlib-riemann-hypothesis]]).

## Sources

\(- B\). Riemann, Ueber die Anzahl der Primzahlen unter einer gegebenen Grösse, Monatsber. Berlin. Akad. 1859 (the original conjecture).
- Titchmarsh 1986 (*The Theory of the Riemann Zeta-Function*), Davenport 2000, H. M. Edwards, *Riemann's Zeta Function* (Edwards 1974): equivalent forms, the explicit formula, known results.
\(- H\). von Koch, Acta Math. 24 (1901): \(\pi(x)=\operatorname{li}(x)+O(\sqrt x\log x)\) under RH.
\(- L\). Schoenfeld, Math. Comp. 30 (1976): \(|\psi(x)-x|<\tfrac1{8\pi}\sqrt x\log^2x\) for \(x\ge73.2\) under RH.
\(- G\). H. Hardy 1914 (infinitely many zeros on the critical line); A. Selberg 1942 (a positive proportion); J. B. Conrey, J. reine angew. Math. 399 (1989) (more than two fifths); D. Platt, T. Trudgian, Bull. London Math. Soc. 53 (2021) (verification up to height \(3\cdot10^{12}\)); J. E. Littlewood 1912 (the Möbius form) and 1914 (\(\psi(x)-x=\Omega_\pm(\sqrt x\log\log\log x)\)); H. Cramér 1920 (prime gaps under RH); N. C. Ankeny 1952 and G. L. Miller 1976 (quadratic non-residues and primality testing under GRH); H. L. Montgomery 1973 (statistics of spacings between zeros).
- The point count of the elliptic curve over a finite field and the Möbius sums: computed by us (a computation, not a proof).
\(- E\). Bombieri, Problems of the Millennium: the Riemann Hypothesis, Clay Mathematics Institute, 2000 (the official statement of the problem).
- Mathlib (commit `0df444a360eaa60ab8c11dca51a86af692955474`): `Mathlib/NumberTheory/LSeries/RiemannZeta.lean` (`RiemannHypothesis`).
- Main-line paper (paper-adriazola-route) §1.1 (Result 1), §1.3 (current status), §2.6 (numerical picture), §11 (internal packages).
- MIT verification record (verify-mit-sutherland); community repository NOTES (repo-community-notes).
- The values of \(\psi\) and \(G\): computed by us (a computation, not a proof).
- This repository: `lean/Solution/Endgame.lean`, `lean/comparator/endgame.json`.
