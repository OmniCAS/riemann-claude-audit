The announcement calls the argument a descendant of Stepanov's method. This page writes Stepanov's proof in Bombieri's form and names its parts, so that the later pages can point to their counterparts over the integers one by one.

## The theorem of Stepanov and Bombieri

Theorem (Stepanov, Bombieri). Let \(X/\mathbb F_q\) be a smooth projective geometrically irreducible curve of genus \(g\), with \(q=q_0^2\) and \(q_0>(g+1)^2\). Then \(\#X(\mathbb F_q)\le q+(2g+1)\sqrt q\) {{status:classical}}.

The proof has five steps.

Set-up. Assume \(N=\#X(\mathbb F_q)>0\), fix \(P_0\in X(\mathbb F_q)\), and let \(L(j)\) be the space of functions with poles only at \(P_0\), of order at most \(j\). Take a power \(M\le q\) of \(p\) and integers \(\ell,n\) with \(\ell M<q\), and a basis \(a_1,\dots,a_r\) of \(L(\ell)\) with distinct pole orders; it exists because \(\dim L(j)/L(j-1)\le1\). Let
\[
V=\Bigl\{\sum_ia_i^Mb_i^q:\ b_i\in L(n)\Bigr\}.
\]
Two non-zero terms of such a sum have different pole orders, since \(M(\operatorname{ord}a_i-\operatorname{ord}a_j)\) is a non-zero integer of absolute value less than \(q\). So \(\dim V=\dim L(\ell)\dim L(n)\ge(\ell+1-g)(n+1-g)\).

Comparison map. \(\delta\bigl(\sum_ia_i^Mb_i^q\bigr)=\sum_ia_i^Mb_i\in L(\ell M+n)\) is well defined, and it has a non-zero kernel element \(f\) once \((\ell+1-g)(n+1-g)>\ell M+n+1-g\).

Multiplicity. At a rational point \(P\neq P_0\), \(b_i(P)^q=b_i(P)\), so \(f(P)=\delta(f)(P)=0\). Moreover \(f=\bigl(\sum_ia_ib_i^{q/M}\bigr)^M\), so \(f\) vanishes to order at least \(M\) at \(P\).

Zeros against poles. \(f\) has at most \(\ell M+nq\) poles, so \(M(N-1)\le\ell M+nq\), that is,
\[
N-1\le\ell+\frac{nq}M .
\]

Balance. Take \(n=M+2g\), \(\ell=\lfloor gM/(g+1)\rfloor+g+1\) and \(M=q_0\). Then \(N-1\le q+\ell+2gq/M<q+(2g+1)q_0\), the last step using \(q_0>(g+1)^2\).

## Three ingredients

Three things carry the proof, and each has a counterpart later.

- Zeros with multiplicity: the auxiliary function vanishes to order \(M\) at every rational point.
- A global count: a non-zero function has as many zeros as poles, so the total order of vanishing is bounded by a degree.
- Cheap multiplicity: the Frobenius makes \(f\) agree with the much smaller \(\delta(f)\) at rational points, so the order \(M\) is paid for by \(\dim L(\ell M+n)\), not by the degree of \(f\).

## The balance gives the square root

Before the final choice the error is \(\ell+2gq/M\) with \(\ell\approx M\). One term grows with the multiplicity and the other decreases, and they balance at \(M=\sqrt q\): this balance gives an error of square-root size. Without multiplicity the main term is wrong: with \(M=1\) the dimension condition forces \(n\ge g+1\), and the best choice in this argument, \(n=g+1\) and \(\ell=2g+1\), gives only \(N-1\le(g+1)q+2g+1\). For example, take \(g=1\) and \(q=7^4=2401\): with \(M=49\) and \(\ell=26\) the error is \(26+98=124\), so \(N\le2526\), against the Hasse–Weil bound \(q+1+2\sqrt q=2500\); with \(M=1\) the same parameter formulas give only \(N-1\le(2g+1)q+g+1=7205\), and even the choice \(n=2\), \(\ell=3\) gives only \(N-1\le4805\), with the main term wrong by a factor two {{status:classical}}.

The page [the accounting and the exponent one half](#/expert-accounting) has the same balance, with the chain length \(m\) in the role of \(M\) and the scale \(x\) in the role of \(q\).

## The dictionary

The table lists what the route puts in place of each part of the proof of Stepanov and Bombieri. The left column is the classical proof above; the entries of the right column are stated, with their status, on the following pages.

| Stepanov–Bombieri | The route |
|---|---|
| rational points of \(X\) | primes inert in \(\mathbb Q(\sqrt{-d})\) up to the scale \(x\) |
| the auxiliary space \(V\) | lattices \(N_u\) of automorphic forms ([multiplicity from a chain of lifts](#/expert-chain)) |
| vanishing to order \(M\) | divisibility of the composite of \(m\) lifts at inert primes |
| zeros do not exceed poles | Bost's slope inequality, averaged by the frame theorem |
| the pole order at \(P_0\) | heights of the period maps and covolumes |
| balance at \(M=\sqrt q\) | balance at \(m=\sqrt x\) |

## Where this is in the book

- [Stepanov's method over finite fields](#/book/o-stepanov): [[stepanov-method]], [[bombieri-stepanov]], [[function-field-analogy]].
- The whole comparison, and the substitute for multiplicity: [[iterated-lifts-multiplicity-idea]] in [the idea of the proof](#/book/g-idea).
- For a general reader: [Stepanov: precision bought with multiplicity](#/ideas-stepanov), [a chain of theta lifts in place of multiplicity](#/ideas-chain-slopes).

## Sources

- Stepanov 1969; Bombieri 1974 (the Bourbaki exposition, which is the proof above).
- Announcement (alpoge-remark) p. 1: the argument as a descendant of Stepanov's method, with a chain of about \(\sqrt X\) lifts imitating multiplicity.
- Main-line paper (paper-adriazola-route) §3.1 and Figure 2 (the computed comparison for the curve \(y^2=x^3+x+1\) over \(\mathbb F_{p^2}\)).
- Architecture guide (paper-naskrecki-guide) opening section, p. 1 (a table matching Stepanov's ingredients with the route).
- The numbers for \(g=1\), \(q=7^4\): the example of the text's [[iterated-lifts-multiplicity-idea]].
