The Riemann Hypothesis for curves over finite fields has an elementary proof: Stepanov's method of auxiliary polynomials, recast by Bombieri so that it applies to all curves. This proof is a descendant of it. This page explains the four steps of the method in the hyperelliptic case, why multiplicity has to be cheap and why the two errors balance at the square root, and lists its counterparts over the integers. The complete proof is on the page [[stepanov-method]].

## The auxiliary polynomial and multiplicity

Let \(p\) be an odd prime and \(f\in\mathbb F_p[X]\) of degree \(d\ge1\), not a constant times a square. Let \(S_f\) be the set of \(x\in\mathbb F_p\) for which \(f(x)\) is a non-zero square, and \(N\) the number of affine points of the curve \(y^2=f(x)\).

**Theorem (Stepanov).** If \(p\ge16d^2\), then \(\#S_f<\tfrac p2+\tfrac32(d+1)\sqrt p\) and \(|N-p|<3(d+1)\sqrt p+d\) {{status:classical}}.

The proof has four steps. Let \(g=f^{(p-1)/2}\); by Euler's criterion \(g\) is identically \(1\) on \(S_f\).

1. *The auxiliary polynomial.* Take \(F=\sum_{j<J}(r_j+s_jg)X^{jp}\) with \(r_j,s_j\) of degree less than \(K\). As long as \(2(K-1)+d<p\), \(F=0\) forces all \(r_j,s_j\) to vanish.
2. *The conditions of vanishing.* At the points of \(S_f\), \(X^{jp}\) takes the same values as \(X^j\), \(g=1\), and differentiation kills \(X^{jp}\). So “the first \(M\) derivatives of \(F\) vanish on \(S_f\)” is a small number of linear conditions on the coefficients of the \(r_j,s_j\), and there is a non-zero solution when the unknowns outnumber the conditions.
3. *Zeros against degree.* A non-zero polynomial has at most as many zeros, counted with multiplicity, as its degree: \(M\cdot\#S_f\le\deg F\).
4. *The balance.* Choose \(K\), \(J\) and \(M\approx\sqrt p\).

The same bound applied to \(af\), with \(a\) a non-square, bounds the number of non-squares, and gives a bound for \(N\) on both sides: here too an upper bound is all that is needed.

## Multiplicity has to be cheap

After dividing the bound of step 3 by \(M\), there are two errors besides the main term \(\tfrac p2\). The part of \(\deg F\) that is paid once, about \(\tfrac{(d+1)p}2\), is spread over zeros of order \(M\) and contributes about \(\tfrac{(d+1)p}{2M}\), which decreases with \(M\); the number of vanishing conditions grows with \(M\) and contributes about \(\tfrac{dM}2\). They balance at \(M\asymp\sqrt p\), where the error is of size \(d\sqrt p\): this is where the exponent \(\tfrac12\) comes from. With \(M=1\), that is without multiplicity, the bound is at least \(\tfrac{(d+1)(p-2)}2\): for \(d\ge2\) this is worse than the trivial \(\#S_f\le p\), and for \(d=1\) it is \(p-2\), only \(2\) below the trivial bound.

The key is step 2: the Frobenius makes the derivatives of the large polynomial \(F\) on \(S_f\) depend on much smaller polynomials, so vanishing to order \(M\) costs only a number of linear conditions, not \(M\) times the degree. Raising an auxiliary function to the \(M\)-th power cannot replace this: \((X^p-X)^M\) vanishes to order \(M\) at every point of \(\mathbb F_p\), but its degree is \(Mp\); zeros and degree grow in the same proportion, and nothing is gained.

## A computable example

Take \(p=10007\), \(d=3\), choose \(K\) and \(J\) as in the proof and let \(M\) vary. The quantity
\[
\Bigl(\frac{\deg F}{M}-\frac p2\Bigr)\Big/\sqrt p
\]
is \(20.0\), \(4.0\), \(3.0\), \(4.0\), \(16.8\) at \(M=10,50,100,200,1000\); its minimum \(2.5\) is reached at \(M=80\), of the same order as \(\sqrt p\approx100\). At \(M=1000\) the growing term is about \(16.7\sqrt p\) and the decreasing one only \(0.2\sqrt p\). The numbers, and auxiliary polynomials actually solved for in small cases, are in [the computations](#/computations?at=stepanov-count).

## The counterpart over the integers

Over the integers there is no Frobenius and no differentiation in the arithmetic direction, so multiplicity has to be produced in another way. The counterparts in this proof are as follows; the quantities in the right column are those of [[main-inequality]].

| Stepanov's method over \(\mathbb F_p\) | the one-sided bound over \(\mathbb Q\) |
|---|---|
| the auxiliary polynomial \(F\) | a chain of \(m\) theta lifts between unitary groups, \(\sqrt x\le m\le2\sqrt x\) |
| vanishing to order \(M\) at the points of \(S_f\) | divisibility of derivatives of theta functions at each non-split prime (that is, the inert primes and \(d\)) below \(x_1\) |
| the degree of \(F\) | the size at the archimedean places and the height at the finite places: covolume and index of a lattice |
| an upper bound for \(\#S_f\) | an upper bound for the prime remainder \(R_{q_0}(x)\) |

The length of the chain plays the part of multiplicity: the remainder appears in the upper bound of Theorem A once for each lift, so the left side of the main inequality is \(m\,\mathrm{rem}\); dividing by \(m\) gives the factor \(1/m\), and \(m\ge\sqrt x\) gives the exponent \(\tfrac12\) ([[one-sided-bound]]). The analogy stops at the choice of the multiplicity. Stepanov's \(M\approx\sqrt p\) is forced by the balance; here \(m\) is fixed in advance in the data, in \([\sqrt x,2\sqrt x]\), and it cannot be much larger because three costs in the proof grow like \(m^2\): the cost of one lift in Theorem C requires \(3m^2\le x\log^2b\), the denominators of the twists require \(m^2\le x\log^2b/C\), and the loss at the level \(N\) in Theorem A requires \(m^2\le2x\log b\log x_1\). Taking \(m=x^{1/2+\theta}\) makes the bound worse by a factor at least \(x^{5\theta}\) ([[one-sided-bound]], Proposition 5) {{status:proof}}. These three inequalities are needed by this proof only; they do not show that another construction could not use a larger \(m\).

## Sources

- S. A. Stepanov, *On the number of points of a hyperelliptic curve over a finite prime field*, Izv. Akad. Nauk SSSR Ser. Mat. 33 (1969); E. Bombieri, *Counting points on curves over finite fields (d'après S. A. Stepanov)*, Séminaire Bourbaki no. 430 (1972/73); W. M. Schmidt, *Equations over Finite Fields* (1976); Iwaniec–Kowalski 2004. For the explicit constants of the theorem and the numbers for \(p=10007\) see the sources of [[stepanov-method]].
- The table: Liu, *The Rhythm of Primes* ([paper-liu-rhythm](#/paper/paper-liu-rhythm)), §1.3; the second row is written after the code as the non-split primes below \(x_1\).
- The size of \(m\) and the three costs that grow like \(m^2\): Lean, the inequality `h_bound` in the proof of `New.Data.heightLe_liftDeterminant_ratio` (the cost of one lift), `New.Selmer.sum_clearingBound_add_padicValNat_le` (the denominators of the twists), and the case \(p=N\) of `New.Data.sum_allowedLoss_mul_log_le` (the loss at the level \(N\)), commit `72fead10`, as in the section “Why \(m\) is about \(\sqrt x\)” of [[sizes-of-data]]; for the proof of Proposition 5 and the declarations it rests on see the pages [[one-sided-bound]] and [[sizes-of-data]]; Rubinstein, *An outline of the shortened proof* ([paper-rubinstein-outline](#/paper/paper-rubinstein-outline)), section “Iteration and the square root”.
