The two previous pages are about one comparison: the divisibility coming from a CM curve measures \(G-G_\chi\), and the chain of lifts with the slope inequality turns this into an upper bound. To get from there to the Riemann Hypothesis and the generalized Riemann Hypothesis for Dirichlet L-functions, the route needs more equipment: a criterion that turns the question about zeros into a one-sided upper bound, a positive combination in which the contributions of zeros only add up and never cancel, a host field and auxiliary primes that separate the characters that are needed, and a bound in Galois cohomology that controls the denominators produced by the lifts. They are taken in the order of the reduction.

## The five layers of the reduction

Read downwards from the final statements, the argument is a reduction in five layers ([[argument-architecture]]):

| Layer | What is deduced from what | Status |
|---|---|---|
| 1 | from no zeros in \(\operatorname{Re}s>\tfrac12\) for every Dirichlet character, the Riemann Hypothesis and the generalized Riemann Hypothesis for Dirichlet L-functions | {{status:certified}} |
| 2 | from the weighted sum \(G_\Lambda\) staying below \(x^{1/2+C\varepsilon}\) on arbitrarily distant windows, no zeros | {{status:paper}} |
| 3 | from lattice data satisfying seven inequalities and square-root bounds for twisted characters at the auxiliary primes, the upper bound on windows | {{status:paper}} |
| 4 | from the arithmetic inputs, the existence of the lattice data: a chain of about \(\sqrt x\) theta lifts | {{status:unverified}} |
| 5 | the arithmetic inputs themselves: the window bound for Tate–Shafarevich groups, Galois representations and literature theorems | {{status:unverified}} |

The first layer uses only the functional equations and the Euler factors, see [the endgame](#/book/s-endgame); the second is in [the windowed Landau criterion](#/book/s-landau); for the character averaging and the auxiliary primes of the third see [host fields and auxiliary primes](#/book/part-host), for the accounting of the lattice data [the accounting of the chain](#/book/c-accounting); the fourth is in [a chain of theta lifts in place of multiplicity](#/ideas-chain-slopes); the fifth in [the window bound for Tate–Shafarevich groups](#/book/gal-sha).

## A one-sided criterion on windows

For a primitive character \(\psi\) of order \(o\), take the primitive characters \(\xi\) inducing the powers of \(\psi\), and put
\[
G_\Lambda(x)=G(x)+\frac1{3o+1}\sum_{\xi\ne1}\operatorname{Re}G_\xi(x)
\]
([[level]]). If for every \(\varepsilon>0\) the inequality \(G_\Lambda(x)\le x^{1/2+C\varepsilon}\) holds on arbitrarily distant windows \([Y,Y^{3/2}]\), then the L-functions of these characters have no zeros in \(\operatorname{Re}s>\tfrac12\) ([[windowed-landau-criterion]]) {{status:paper}}.

Why an upper bound suffices: by the explicit formula, a zero with real part \(\beta\) contributes a term of size about \(x^\beta\). The contribution of a real zero is positive and pushes \(G_\Lambda\) up; a pair of complex zeros contributes a term that oscillates on the logarithmic scale, and since the window \([Y,Y^{3/2}]\) has logarithmic length \(\tfrac12\log Y\to\infty\), the oscillation reaches a positive peak in every distant enough window. In both cases a zero makes the upper bound fail somewhere in a window. Landau's classical theorem needs the bound for all large \(x\) ([[landau-nonnegative-coefficients]]); the windowed version uses high derivatives of the Mellin transform at a real point, which localise the argument to a single window. The proof does not use non-negative coefficients, only that the residue at a real zero is positive ([[windowed-landau-criterion]], [[windowed-landau-criterion]]). The windowed version is needed because the auxiliary primes further down supply their bounds only on finite ranges that depend on them.

![The normalised G function of a toy example](figures/landau-toy.svg)

*Figure: the toy function \(f(s)=1-2^{3/4-s}\) has a real zero at \(\tfrac34\) and Dirichlet coefficients that are all negative, yet the normalised \(G_f(x)/x^{3/4}\) oscillates periodically in \(\log_2x\) between 5.31 and 5.37, with mean value \(\tfrac{16}3\), the residue at the real zero; so for any \(\theta<\tfrac34\) the upper bound \(G_f(x)\le Cx^\theta\) fails on every distant enough window. See [the computations](#/computations?at=landau-toy).*

## A positive combination: zeros only add up

The poles of the Mellin transform of \(G_\Lambda\) in \(\operatorname{Re}s>0\) are exactly the zeros \(\rho\) of the \(L(s,\xi)\), with residue \(-c_\rho/(\rho(\rho-1))\), where \(c_\rho\ge0\) is a positive weighted combination of the orders of vanishing of the L-functions at \(\rho\) {{status:paper}}. So a zero of one character cannot be cancelled by a zero of another, and at real zeros, including a possible exceptional zero ([[exceptional-zero-landau-page]]), the residue is automatically positive. The inert-prime identity, however, naturally produces \(G-G_\chi\), with \(G_\chi\) carrying a minus sign, and a negative weight would leave the sign of the residues uncontrolled. This is why \(\zeta\) and all powers of \(\psi\) are treated together and averaged over a host field.

## Auxiliary primes and the host field

In the case of \(\zeta\), two auxiliary primes \(q,d\) give the field \(\mathbb Q(\zeta_N+\zeta_N^{-1},\sqrt{-q},\sqrt{-d})\): its places are arranged in a table of two rows and \(n\) columns, and after averaging what remains is \(G\) plus three sums for quadratic twists; to isolate \(G\) these three twisted sums must be small {{status:paper}}. For a general \(\psi\), the host field \(E\) is an abelian CM field ramified only at 2, at the conductor of \(\psi\), at \(q\) and at \(d\), of degree \(4n\) with \(x^{2+8\varepsilon}\le n\le2x^{2+8\varepsilon}\); the characters trivial on its 2-power cyclotomic part are exactly the \(4o\) characters \(\xi\,(\tfrac\cdot q)^i(\tfrac\cdot d)^j\) ([[host-field-existence]]). The conditions \(q\equiv3\pmod8\), \(d\equiv7\pmod{16}\), \(q\mid d+1\) make 2 and \(q\) split in \(\mathbb Q(\sqrt{-d})\). After averaging over a subgroup of the Galois group, the proportions \(4/(3o+1)\) and \(3/(3o+1)\) of the cosets give the weights 1 and \(1/(3o+1)\) in \(G_\Lambda\) ([[balance-identity]], [[core-inequality]]) {{status:paper}}.

The remaining \(3o\) twisted characters need square-root bounds such as \(|G_\chi(y)|\le y^{1/2+\varepsilon/2}\). For a single given character this is as hard as the theorem itself; but \(q\) and \(d\) can be chosen freely and the bound is needed only on a finite range \([Y,X]\), so mean-square estimates, Markov's inequality and zero-density estimates show that most candidate pairs qualify ([[good-pair-of-primes]], [[mean-square-prime-family]]). This layer makes no assumption about the location of zeros; it is not circular ([[load-bearing-a-twisted-bounds]]) {{status:paper}}. One reconstruction points out that the weakest of its cited inputs concerns primes in arithmetic progressions to large moduli ([[load-bearing-a-twisted-bounds]]). Details are in [the auxiliary pair of primes](#/book/h-primes) and [host fields and the data at every scale of a window](#/book/h-hosts).

## Denominators and Tate–Shafarevich groups

Divisibility is partly lost at every lift. A lift need not send integral forms to integral forms, and the right lattices have to be found; twisting by Hecke characters removes part of the denominators, and what cannot be removed is measured by Galois cohomology groups ([[loss-at-twisted-places]]). What is needed is not that these groups vanish but a bound for their weighted total length: in the development's form, for the Tate twists \(1\le e<x^{401}\),
\[
\sum_{\ell}\log\ell\sum_{e}\operatorname{len}_{\mathbb Z_\ell}\text{Ш}^1_\ell(E,e)\le\sqrt{\exp(x^{\varepsilon})}
\]
([[sha-window-bound-v]]) {{status:code-review}}. The announcement calls this a significant weakening of Vandiver's conjecture ([[vandiver-weakening-idea]]): an upper bound, not vanishing, and only in suitable windows; the budget is extremely generous compared with the other terms along the chain, but it must hold uniformly over a whole family of fields. The proof described in the reconstructions has two halves: a Stickelberger-type bound for the minus part, and deformation theory with Kato's Euler system for the plus part, with the Ferrero–Washington theorem on the cyclotomic tower and a window lemma to avoid finitely many exceptional twists ([[cyclotomic-class-groups-plus-minus]], [[euler-systems]], [[ferrero-washington]], [[window-lemma]]). This part exists only as a written description and has not been checked by anyone {{status:unverified}}; see [the window bound for Tate–Shafarevich groups](#/book/gal-sha) and [the loss at the twisted places and Wach modules](#/book/gal-wach).

> Accounts differ. There are two explanations of where the denominators come from. One says that the lattice over the ring of integers need not split when projected onto Hecke eigenspaces, so the projections introduce denominators that cancel part of the divisibility, and Galois representations are needed to study the Hecke congruences; the other says that the denominators are the loss of integrality of each lift at the twisted places, bounded by the weighted sum of lengths of \(\text{Ш}\). One guide mentions both, but none matches the two explanations with each other.

## Sources

- Landau 1905 (Landau's theorem on coefficients of one sign); Davenport 2000 (the explicit formula and exceptional zeros); Washington 1997 (Stickelberger's theorem, the Ferrero–Washington theorem, cyclotomic towers); Kato's Euler system from the standard literature.
- Announcement (alpoge-remark) pp. 3–4, timeline items 4–6 (positivity and \(G\)), items 11, 15, 17, 19 and footnote 6 (Iwasawa towers, integral structures across Hecke characters, the weakening of Vandiver, Behrend).
- Main-line paper (paper-adriazola-route) §1.2 (the five layers), §2 Theorem 2.4 and Corollary 2.5 (the windowed criterion), Result 1, Result 5 and §8 (choosing \(q\) and \(d\) in two stages; no zero-free half-plane assumed for any character), §10 (the weakest cited input).
- Zeta-case guide (paper-rubinstein-zeta) §I.1 (“One side is enough.”), §I.4.4, §I.6, §I.10 (the host field and the three quadratic twists; no circularity), §I.7 item 3 and §I.11(b) (the right lattices and Galois cohomology).
- Code-map guide (paper-jaswal-zenodo) pp. 5–6 and §3.4 (the host field and the conditions on \((q,d)\); orthogonality on the Galois group), §5.1 (the loss at twisted places and the window bound for \(\text{Ш}\)).
- Architecture guide (paper-naskrecki-guide) §3 (positive weights make residues add; windows), §5 (the \(4o\) characters and the weight \(1/(3o+1)\); the Behrend construction), §6 (the bound for the total length and the window lemma).
- Long exposition (paper-kramer-unpacking) §7.1, §9.2, §10.3 (what the host field must do; non-zero groups are tolerable if their total length is small).
- Attribution note (paper-zhang-ihes) §1.2–1.3, §2 (denominators from Hecke projections; the tradition of Landau, Guinand, Turán and Weil).
- The box “Accounts differ”: the reading via Hecke projections is the attribution note §1.3; the reading via loss of integrality at twisted places is the code-map guide §5.1, the architecture guide §6 and the main-line paper §1.2; the zeta-case guide §I.7 and §I.11(b) mentions both.
- Figure: the computation landau-toy.
