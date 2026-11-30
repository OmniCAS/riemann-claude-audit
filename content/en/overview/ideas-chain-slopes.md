Over a finite field, Stepanov builds an auxiliary function that vanishes to high order at every rational point, and bounds the number of points by “the number of zeros does not exceed the degree”; with multiplicity \(M\approx\sqrt q\) the two errors balance and the error is exactly of order \(\sqrt q\) ([Stepanov: precision bought with multiplicity](#/ideas-stepanov)). The integers have no derivative: a number cannot be made to vanish to a few more orders at \(p\) out of nothing. This route claims that a chain of about \(\sqrt x\) theta lifts can play the part of the multiplicity, that Bost's slope inequality plays the part of “zeros against poles”, and that the same balance gives the exponent \(\tfrac12\) {{status:statement}}.

## Term by term

The reconstructions give essentially the same dictionary:

| Stepanov over a finite field | The route over the integers |
|---|---|
| an auxiliary function in a Riemann–Roch space | lattices of automorphic forms and period pairings |
| vanishing to order \(M\) at every rational point | \(m\) lifts, each bringing the same divisibility at every inert prime |
| the number of zeros does not exceed the number of poles | the slope inequality, that is, the product formula |
| an upper bound over all finite extensions of the field | host fields along the 2-power cyclotomic tower |
| only an upper bound is needed | the one-sided windowed Landau criterion |
| error about \(q/M+M\), \(M\approx\sqrt q\) | error about \(x/m+m\), \(m\approx\sqrt x\) |

The left column consists of classical theorems and proofs {{status:classical}}. In the right column the condition on the chain length, the slope inequality and the criterion all have precise forms in the development; the mathematical content of the second row, that each lift really brings divisibility, is reconstructed only from the Lean text {{status:statement}}.

## One lift, and a chain of them

Let \(E/F\) be a CM extension and \(V\) a Hermitian space that is positive definite at every real place. Automorphic forms on the totally definite unitary group \(U(V)\) are just functions on the finitely many classes \([L_1],\dots,[L_r]\) of a genus of lattices ([[automorphic-forms-definite-unitary]]), and a theta lift between two such groups is a finite sum
\[
f\longmapsto\Bigl(L'\mapsto\sum_{i=1}^r\frac{f(L_i)\,\theta(L_i,L')}{|\mathrm{Aut}(L_i)|}\Bigr),
\]
with the weights \(1/|\mathrm{Aut}(L_i)|\) of the Siegel mass formula {{status:classical}}. In this route the kernel \(\theta(L_i,L')\) is a derivative of a theta series at the origin, so one lift is a matrix between lattices whose entries are numbers of arithmetic origin ([[iterated-theta-lifts]]).

Composing \(m\) lifts multiplies the matrices: if each lift is divisible by \(p^e\) on some sublattice, the composite is divisible by \(p^{me}\), so exponents of divisibility add; after taking logarithms, archimedean sizes add as well. The chain multiplies both gain and cost by \(m\), while the size of the lattices at the two ends is paid only once. This is what “the chain length plays the order of vanishing” means ([[iterated-lifts-multiplicity-idea]]) {{status:reconstruction}}.

The naive approach fails: raising an auxiliary polynomial to the \(m\)-th power raises degree and order of vanishing in proportion, and the constant of a Chebyshev-type bound does not move. Stepanov's trick over a finite field is the Frobenius, which makes the order of vanishing be paid for by the dimension of the space rather than by the degree. A substitute over the integers must raise the order of vanishing at a cost lower than raising the degree, and the chain is designed for that {{status:reconstruction}}.

## Zeros against poles: the slope inequality

The finite-field argument ends with “the auxiliary function has no more zeros than poles”. The counterpart for lattices is [[bost-slope-inequality|Bost's slope inequality]]: if \(\varphi\colon E\to F\) is an injective map of Euclidean lattices, then
\[
\hat\mu_{\max}(\bar E)\le\hat\mu_{\max}(\bar F)+\log\|\varphi\|
\]
([[bost-slope-inequality]]) {{status:classical}}. In rank 1 it says that a non-zero integer \(k\) has \(|k|\ge1\); if moreover \(p^e\mid k\), the finite place enters the height of the map and gives \(e\log p\le\log|k|\), divisibility does not exceed size. Applying the inequality layer by layer along the filtration by order of vanishing is the form “zeros do not exceed poles” takes in transcendence theory ([[bost-slope-idea]]).

A single map controls only the largest slope of the target lattice, while the route needs the average slope; so it uses many nearly orthogonal maps and controls the average slope through a frame theorem ([[frame-theorem]], [[near-orthogonality-theorem-s]]) {{status:reconstruction}}. The classical inequality is in the chapter [slopes of lattices and Bost's slope inequality](#/book/o-slopes), the frame theorem in [near-orthogonality and the frame theorem](#/book/a-frame).

## The balance gives one half

After division by the total weight of the samples, the accounting of the chain writes the error in four shapes ([[three-error-shapes]]): \(x/m\) comes from the sizes of the lattices at the ends of the chain, paid once while the gain is collected \(m\) times; \(mx^{c\varepsilon}\) is each lift's own budget, accumulating with \(m\); \(xm/k\) comes from the auxiliary parameter \(k\) and is bounded once \(k\ge xm\); the fourth, \(kx^{c\varepsilon}/(nN_T)\), is kept below \(x^{1/2+O(\varepsilon)}\) by the upper bound on \(k\) {{status:reconstruction}}. The sum \(x/m+m\) is smallest at \(m=\sqrt x\), with value \(2\sqrt x\): for \(x=10^6\) it is 2000 at \(m=10^3\) and 10100 at both \(m=10^2\) and \(m=10^4\). The error is then \(x^{1/2+O(\varepsilon)}\), and the [[windowed-landau-criterion|windowed Landau criterion]] turns this into no zeros in \(\operatorname{Re}s>\tfrac12\). The same balance over a finite field is on [the Stepanov page](#/ideas-stepanov): the optimal multiplicities of the toy computation are 26, 39 and 41, all close to \(\sqrt p\).

The condition on the chain length in the development requires \(\sqrt{x\delta_1}\le m\le2\sqrt{x\delta_1}\) with \(\delta_1=x^{-\varepsilon/8}\), that is, \(m\asymp x^{1/2-\varepsilon/16}\) ([[rank-scale-relation]]) {{status:statement}}. The reconstructions write it differently: some as \(x^{1/2-\varepsilon/16}\), some in terms of \(\delta_1\), which is the same quantity; some require only \(x^{1/2-\varepsilon}\le m\le x^{1/2+\varepsilon/2}\), and the chain length of the development lies in that range ([[tied-chain-condition]]).

![The error as a function of the chain length](figures/error-balance.svg)

*Figure: \(\log_{10}E(m)\) as a function of the chain length \(m\) for \(x=10^{24}\), with \(E(m)=x/m+m\,x^\beta\). With a cost of 1 or \(x^{0.05}\) per step the minimum is close to \(x^{1/2}\) (dashed line); with a cost of \(x^{1/3}\) per step the minimum is of order \(x^{2/3}\). See [the computations](#/computations?at=error-shapes).*

> Accounts differ. Step 14 of the announcement says that computing the cost of each lift one by one stops, a priori, at the exponent \(\tfrac23\). This sentence has three mutually incompatible explanations. One assumes that after normalisation the second error term is \(m^2\) rather than \(m\), and \(x/m+m^2\) balances at \(m\approx x^{1/3}\); one assumes that each lift costs \(x^{1/3}\), and the exponent \((1+\delta)/2\) is \(\tfrac23\) for \(\delta=\tfrac13\); the third is an AI reading posted on a forum, saying that charging the integrality cost of each lift separately stops at \(\tfrac23\), and that getting past it requires putting the columns into a common integral lattice and controlling the cross terms. The first two are hypothetical arithmetic, and the author of one says explicitly that no corresponding statement was found in the archive; the reconstruction that reads the code line by line did not find \(\tfrac23\) in the code either; two of the declarations cited by the third reading are not among the proof's dependencies. Only the arithmetic is certain: the exponent is \(\tfrac12\) only if the cost per step is \(x^{O(\varepsilon)}\) and does not grow with the chain length ([[iterated-lifts-multiplicity-idea]]).

## Where the analogy stops

The chain length \(m\approx\sqrt x\) is a size condition; by itself it says nothing about what any single lift gains. A long exposition stresses that the analogy concerns the strength of constraints: what is needed is a construction that gets stronger with each repetition, plus a global accounting that limits the number of successes, not an identification of a lift with a derivative. A companion text says likewise that the analogy is a useful illustration of the idea behind the construction, while the weight is carried by estimates of integrality, norms and congruences. Whether each lift really brings the required divisibility is exactly load-bearing point (B) ([[load-bearing-b-divisibility]]), which at present has only a Lean proof {{status:statement}}. The chain itself is in [the chain of theta lifts](#/book/c-chain), the balance in [the accounting of the chain: seven inequalities and the exponent one half](#/book/c-accounting), the finite-field prototype in [Stepanov's method over finite fields](#/book/o-stepanov).

## Sources

- Stepanov 1969; Bombieri 1974 (the auxiliary function over a finite field and the balance \(M\approx\sqrt q\)); Bost 1996 (the slope inequality); the Siegel mass formula from the standard literature.
- Announcement (alpoge-remark) p. 1 (chain length about \(\sqrt X\), lifts imitating multiplicity), pp. 3–4, timeline items 8–10, 13, 14.
- Main-line paper (paper-adriazola-route) §3.1–3.2 (the five steps of Stepanov–Bombieri and the slope inequality over \(\mathbb Z\)), §4.1 (the error shapes, read there as three with a logarithmic factor; the exponent for a cost \(x^\delta\) per step), §4.2 (the test showing that taking powers does not help), §6 (interface statement R3).
- Zeta-case guide (paper-rubinstein-zeta) §I.7 (composing lifts adds exponents; from counting roots of polynomials to zeros equal poles on a curve), §I.8 (\(x/m\) against \(m\), and the model with second term \(m^2\)).
- Code-map guide (paper-jaswal-zenodo) p. 6, Remark 3.6, §7 Table 3 (chain length \(x^{1/2-\varepsilon/16}\); the \(\tfrac23\) of item 14 not found).
- Architecture guide (paper-naskrecki-guide) p. 1 and §4 (the table of Stepanov's four ingredients; \(\delta_1=x^{-\varepsilon/8}\)).
- Long exposition (paper-kramer-unpacking) §3.1–3.3, §4.2–4.3 (the analogy as one of strength of constraints; \(X/m+m\) only a hypothetical model).
- Attribution note (paper-zhang-ihes) §1.3, §4 (the number of lifts plays the order of vanishing; the image of a single map and the Harder–Narasimhan filtration).
- Companion text: “Dirichlet L-functions and the Critical Line”, ulam.ai, unsigned, https://ulam.ai/research/rh-short.pdf, its closing remarks on the Stepanov analogy.
- The box “Accounts differ”: the model with second term \(m^2\) is in the zeta-case guide §I.8; the model with cost \(x^{1/3}\) per step and “no corresponding statement in the archive” in the main-line paper §4.1; the AI reading is the post by Jonas Whidden in the Lean Zulip #general main thread, 2026-11-21 00:14 (zulip-main), whose cited declarations Ishaan Dixit checked in the same thread at 03:01; \(\tfrac23\) not found in the code: code-map guide, Table 3, item 14.
- Numbers and figure: the computations error-shapes and toy-finite-field (part 2).
