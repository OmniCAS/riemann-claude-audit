The Riemann Hypothesis for curves over finite fields has an elementary proof: Stepanov's method of auxiliary functions, recast by Bombieri so that it applies to every curve. It is the model the proof route itself acknowledges. This page gives the proof in five steps, uses a computable example to show why multiplicity has to be cheap and why the two errors balance at \(\sqrt q\), and ends with the list of things the route claims to imitate over the integers.

## Five steps

Let \(X\) be a smooth projective curve of genus \(g\) over \(\mathbb F_q\), with \(q=q_0^2\) a square, \(N\) the number of rational points and \(P_0\) a rational point. Let \(L(k)\) be the space of rational functions with a pole of order at most \(k\) at \(P_0\) and no other poles; by [[riemann-roch-curves]], \(\dim L(k)=k+1-g\) for \(k\ge2g-1\). Choose a power \(M\le q\) of the characteristic \(p\) and positive integers \(\ell,n\) with \(\ell M<q\).

1. The auxiliary space: take a basis \(a_1,\dots,a_r\) of \(L(\ell)\) with pairwise distinct pole orders and consider \(f=\sum_ia_i^Mb_i^q\) with \(b_i\in L(n)\). Since \(\ell M<q\), the pole orders of the terms cannot cancel, so \(f\) determines the \(b_i\), and these \(f\) form a space of dimension \(\dim L(\ell)\cdot\dim L(n)\).
2. The comparison map: \(\delta(f)=\sum_ia_i^Mb_i\) is a linear map to \(L(\ell M+n)\). When \((\ell+1-g)(n+1-g)>\ell M+n+1-g\), it has a non-zero kernel.
3. Multiplicity: take \(f\neq0\) in the kernel. At every rational point \(P\neq P_0\) we have \(b_i(P)^q=b_i(P)\), so \(f(P)=\delta(f)(P)=0\). Since \(M\) is a power of \(p\), \(f=\bigl(\sum_ia_ib_i^{q/M}\bigr)^M\) is an \(M\)-th power, so \(f\) vanishes to order at least \(M\) at \(P\).
4. Zeros against poles: a non-zero rational function has as many zeros (counted with multiplicity) as poles. The poles of \(f\) lie only at \(P_0\), at most \(\ell M+nq\) of them, so \(M(N-1)\le\ell M+nq\), that is, \(N-1\le\ell+nq/M\).
5. The parameters: take \(n=M+2g\), \(\ell\) about \(gM/(g+1)\), and then \(M=q_0=\sqrt q\); this gives \(N\le q+(2g+1)\sqrt q\) {{status:classical}}.

This is only an upper bound for the number of points. For a hyperelliptic curve, the same upper bound applied to its quadratic twist gives the lower bound; for a general curve, the lower bound also follows from upper bounds for covering curves. A bound over all finite extensions then gives \(|\alpha_j|=\sqrt q\), as on [the previous page](#/ideas-why-hard). The details are in the chapter [Stepanov's method over finite fields](#/book/o-stepanov) ([[stepanov-method]], [[bombieri-stepanov]]).

## Multiplicity has to be cheap

Before the last step the error is \(\ell+2gq/M\), with \(\ell\) of the same order as \(M\): the first term grows with the multiplicity, the second is a one-off cost \(q\) divided by the multiplicity. The two balance at \(M=\sqrt q\), and that is where the exponent \(\tfrac12\) comes from. With \(M=1\), that is, with no multiplicity, the same argument gives only \(N-1\le(2g+1)q+g+1\), whose main term is already too large.

The key is Step 3. Frobenius makes \(f\) agree with the much smaller \(\delta(f)\) at every rational point, so vanishing to order \(M\) is paid for by the dimension of the space \(L(\ell M+n)\), not by \(M\) times the degree. Raising an auxiliary function to the \(M\)-th power is no substitute for this: \((x^p-x)^m\), for instance, vanishes to order \(m\) at every point of \(\mathbb F_p\), but its degree is \(mp\); zeros and degree grow in the same proportion and nothing is gained. The same phenomenon over the integers appears on [the next page](#/ideas-chebyshev): one reconstruction checked with Selberg integrals that raising the auxiliary polynomial of a Chebyshev-type argument to a power does not lift the constant above \(\log2\).

## A computable example

Let \(f\in\mathbb F_p[x]\) be squarefree of degree \(d\) with \(r\) roots in \(\mathbb F_p\), let \(S\) be the number of \(x\in\mathbb F_p\) for which \(f(x)\) is a non-zero square, and let \(\chi\) be the Legendre symbol. Then \(2S=p-r+\sum_x\chi(f(x))\), and Weil's bound for character sums \(|\sum_x\chi(f(x))|\le(d-1)\sqrt p\) ([[weil-bound-character-sums]]) gives \(S\le p/2+(d-1)\sqrt p/2\) {{status:classical}}.

The leading terms of the parameter count in Stepanov's argument can be written as
\[
U(m)=\frac p2+d+\underbrace{\frac{p(d-1)}{2m}}_{A}+\underbrace{\frac{md}{2}}_{B} .
\]
\(A\) is a one-off cost in degree (the degree of \(f^{(p-1)/2}\) is about \(pd/2\)) divided by the multiplicity \(m\), and \(B\) is the cost of the \(m\) vanishing conditions, which grows with \(m\). \(A+B\) is smallest at \(m^*=\sqrt{p(d-1)/d}\approx\sqrt p\). This is a heuristic parameter count, not a theorem; the constants are only indicative, and what matters is the shape \(c_1/m+c_2m\) and its balance point. Take \(p=1009\) and \(f=x^3+x+1\):

| \(m\) | \(A\) | \(B\) | \(U(m)\) |
|---|---|---|---|
| 1 | 1009.0 | 1.5 | 1518.0 |
| 4 | 252.2 | 6.0 | 765.8 |
| 16 | 63.1 | 24.0 | 594.6 |
| 26 | 38.8 | 39.0 | 585.3 |
| 64 | 15.8 | 96.0 | 619.3 |
| 256 | 3.9 | 384.0 | 895.4 |

The optimal \(m=26\) is close to \(\sqrt p=31.8\) and gives \(S\le p/2+80.8\); Weil's bound is \(p/2+31.8\), and the actual value is \(S=516=p/2+11.5\). With \(m=1\) the count gives \(p/2+1013.5\), worse than the trivial \(S\le p\). For \(p=1999\) and \(d=4,6\) the optimal \(m\) are 39 and 41, again close to \(\sqrt p=44.7\), and the bound is 2.2 to 2.5 times weaker than Weil's. The same upper bound applied to \(cf\), with \(c\) a quadratic non-residue, bounds the number \(p-r-S\) of non-squares and so gives a two-sided bound: here too an upper bound is enough. The data are in [the computations](#/computations?at=toy-finite-field).

## What the integers lack

The integers have no Frobenius and no derivative in the arithmetic direction; the announcement puts this as multiplicity being hard to find over the integers, which would amount to differentiating whole numbers. The readings of the route in several reconstructions combine into the dictionary below; everything in the right column is a claim of the route {{status:reconstruction}}:

| Stepanov's method on a curve | The route's counterpart over the integers |
|---|---|
| Vanishing to order \(M\) at every rational point | Divisibility of \(m\) iterated theta lifts at the inert primes |
| As many zeros as poles | Bost's slope inequality |
| All finite extensions \(\mathbb F_{q^r}\) | The layers of a tower of cyclotomic fields |
| Upper bounds suffice | A one-sided criterion of Landau type |
| The balance of the multiplicity \(M\approx\sqrt q\) | The balance of the chain length \(m\approx\sqrt x\) |

For the first two rows see [[iterated-lifts-multiplicity-idea]] and [[bost-slope-idea]], for the balance [[three-error-shapes]]; the later page [A chain of theta lifts in place of multiplicity](#/ideas-chain-slopes) is devoted to them. The announcement also mentions a “Stepanov determinant”, and recognises a Siegel-type argument from another piece of work as “Stepanov's argument without multiplicity”; no reconstruction has found the former in the code {{status:statement}}, and the latter has the announcement as its only source ([[stepanov-determinant-idea]]).

> Accounts differ. How literally the analogy should be taken is read differently in the reconstructions. One reading makes it a concrete quantity: composing \(m\) lifts multiplies matrices and adds the exponents of divisibility, which appears in the archive as a factor \(m\) in front of the logarithm of a factorial, a direct analogue of vanishing to order \(m\). Another reading treats it only as an analogy in the strength of the constraints, explicitly declines to identify a lift with a derivative, and stresses that what is needed is a construction that becomes stronger with every repetition, together with a global accounting that limits the number of successes. Both readings agree that the lifts must raise divisibility at a cost below that of raising the degree; otherwise, as with taking powers, nothing is gained.

## Sources

- Stepanov 1969; E. Bombieri 1974 (*Counting points on curves over finite fields (d'après S. A. Stepanov)*, Séminaire Bourbaki 1972/73); W. M. Schmidt 1976 (*Equations over Finite Fields*).
- The five steps, the choice of parameters and the bound for \(M=1\): main-line paper ([paper-adriazola-route](#/paper/paper-adriazola-route)) §3.1, Theorem 3.1; multiplicity cheaper than degree, and the check of powers with Selberg integrals: §4.2, Proposition 4.3 and Figure 5.
- The example \((x^p-x)^m\) and the “analogy in the strength of the constraints”: [the long exposition](#/paper/paper-kramer-unpacking) §3.1–3.3, §4.2 (B. Kramer with ChatGPT).
- The dictionary: page 1 of [the architecture guide](#/paper/paper-naskrecki-guide) (B. Naskręcki); the abstract and §1.2 of the main-line paper; the announcement ([alpoge-remark](#/paper/alpoge-remark)), page 1 (multiplicity hard to find over the integers, chain length \(\sqrt X\)) and page 2 (the Siegel-type argument).
- The box: the analogy as adding exponents is in [the zeta-case guide](#/paper/paper-rubinstein-zeta) §I.7 and Part II §2, and in the main-line paper §4.2 (the factor \(m\)); [the attribution note](#/paper/paper-zhang-ihes) §4 likewise treats the number of lifts as the order of vanishing; the analogy only in the strength of the constraints is in the long exposition §3.1–3.3.
- The Stepanov determinant not found in the code: [the code-map guide](#/paper/paper-jaswal-zenodo) §7, Table 3.
- Numbers: our toy computation `scripts/computations/toy_finite_field.py`, part 2 (the heuristic parameter count).
