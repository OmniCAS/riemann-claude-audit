## Content

This is a proposal over finite fields: prove the Weil bound for character sums with a definite sign in place of cohomology. It consists of an elementary identity \(qN=M^k+R\), an elementary estimate, and an unproved statement about signs. The three parts are written out in turn below, followed by what a finite \(k\) yields.

### The identity

Let \(q\) be an odd prime power, \(f\in\mathbb F_q[x]\) squarefree of odd degree \(d\), \(\chi\) the quadratic character of \(\mathbb F_q^\times\) (with \(\chi(0)=0\)), \(t(x)=\chi(f(x))\), and \(e_q\) a non-trivial additive character of \(\mathbb F_q\). \(M=\sum_xt(x)\) is the character sum to be estimated; the curve \(y^2=f(x)\) has \(q+M\) affine points. Take \(k\ge2\), coefficients \(c=(c_1,\dots,c_{k-1})\in(\mathbb F_q^\times)^{k-1}\), and the **path quadric**
\[
Q_c(x_1,\dots,x_k)=c_1x_1x_2+c_2x_2x_3+\cdots+c_{k-1}x_{k-1}x_k ,
\]
whose variables are arranged along a path, neighbours multiplied together. Let
\[
S(h)=\sum_{x\in\mathbb F_q^k}t(x_1)\cdots t(x_k)\,e_q\bigl(hQ_c(x)\bigr),\qquad N=\sum_{Q_c(x)=0}t(x_1)\cdots t(x_k).
\]
Summing over \(h\) and using \(\sum_he_q(hQ)=q\cdot[Q=0]\) gives \(\sum_hS(h)=qN\), while \(S(0)=M^k\). So
\[
qN=M^k+R,\qquad R=\sum_{h\neq0}S(h).
\]
This is orthogonality and has no deep content {{status:classical}}.

### Iterated Parseval

For \(h\neq0\) and \(a\in\mathbb F_q^\times\) let \(A_au(y)=\sum_xu(x)\,e_q(axy)\), \(u_1=t\) and \(u_{i+1}=t\cdot A_{hc_i}u_i\). Summing over \(x_1,x_2,\dots\) in turn gives \(S(h)=\sum_yt(y)\,(A_{hc_{k-1}}u_{k-1})(y)\). Each \(A_a/\sqrt q\) is a unitary operator on \(\ell^2(\mathbb F_q)\) (Parseval), multiplication by \(t\) has norm at most 1, and \(\|t\|_2^2=q-r\), where \(r\) is the number of roots of \(f\) in \(\mathbb F_q\). By the Cauchy–Schwarz inequality, \(|S(h)|\le\|t\|_2\,q^{1/2}\|u_{k-1}\|_2\le\|t\|_2^2\,q^{(k-1)/2}\), so
\[
|S(h)|\le(q-r)\,q^{(k-1)/2},\qquad |R|<q^{(k+3)/2}.
\]
This step is elementary as well {{status:classical}}.

### The statement about signs and its consequence

Over \(\mathbb F_{q^n}\) all three quantities are power sums of Frobenius eigenvalues: \(M_n=-\sum_{j=1}^{2g}\alpha_j^n\) with \(g=\tfrac{d-1}2\), so \(M_n^k\) contains \((-1)^k\alpha^{kn}\), where \(\alpha\) is an eigenvalue of largest absolute value; \(N_n\) is a sum of Frobenius traces of a sheaf on the quadric cone \(\{Q_c=0\}\). The statement needed is: for suitable coefficients \(c\), the compactly supported cohomology of this sheaf is non-zero only in the middle degree, so that the terms of \(N_n\) have a definite sign, opposite to that of the top term of \(M_n^k\), and the two cannot cancel.

If this statement holds, \(\alpha^{kn}\) survives in \(R_n=q^nN_n-M_n^k\), and since \(|R_n|<q^{n(k+3)/2}\) for every \(n\), the power-series argument at the end of [[bombieri-stepanov]] gives \(|\alpha|^k\le q^{(k+3)/2}\), that is,
\[
|\alpha|\le q^{\frac12+\frac3{2k}} .
\]
Letting \(k\to\infty\) gives \(|\alpha|\le\sqrt q\). Pushing the exponent of the error down to \(\tfrac12\) with a \(k\)-th tensor power is of the same type as Deligne's tensor-power trick.

The statement about signs has no proof for \(k\ge4\). It cannot hold for all coefficients: it fails for \(k=4\) when \(c_1+c_2+c_3=0\). The usual ways of proving that such cohomology lives only in the middle degree use the theory of weights, that is, purity of Weil type, which here would be circular.

## Examples

Take \(f=x^3+x+1\) and all coefficients \(c_i=1\). For \(p=13\), \(k=4\): \(M=4\), \(N=4\), \(R=13\cdot4-4^4=-204\); \(\max_{h\neq0}|S(h)|\approx357.8\), within \((p-r)p^{3/2}=12\cdot13^{3/2}\approx562.5\) (\(f\) has one root in \(\mathbb F_{13}\)). For \(p=11\), \(k=3\): \(M=2\), \(N=1\), \(R=11-8=3\), \(\max|S(h)|\approx45.6\le110\).

These numbers also show what a finite \(k\) yields. The exponent \(\tfrac12+\tfrac3{2k}\) is 1 for \(k=3\), the same as the trivial bound \(|\alpha|\le q\), and \(\tfrac78\) for \(k=4\); to approach \(\tfrac12\), \(k\) must tend to infinity, and that step needs exactly the unproved statement about signs. The computation checks only the identity and the Parseval bound, not the statement about signs; see [the computations](#/computations?at=toy-finite-field).

## Role in this problem

This idea is not part of the route's final argument; it is one of the route's early models. The definite sign on the left side is read as holomorphy or automorphy over a function field, and what the route later looked for over number fields was a "natively automorphic determinant", which led to theta lifts ([[stepanov-determinant-idea]], [[iterated-lifts-multiplicity-idea]]). A sign still matters in the final argument, in another place: [[windowed-landau-criterion]] needs only a one-sided bound, and the sign of the residue at a real pole replaces a two-sided estimate. The known proofs over function fields are in [[weil-conjectures]] and [[weil-bound-character-sums]].

## Sources

- alpoge-remark p. 3, timeline item 3 (from 2026-10-19) and footnote 3: the identity \(qN=M^k+R\), the path quadric and "a definite sign on the left side"; p. 2 ("sign-only proof of Weil and Deligne").
- paper-rubinstein-zeta §I.9 (no trace of item 3 in the code); paper-jaswal-zenodo §7, Table 3 (only the unweighted point-count identity found).
- Devin Watson, rh-weil-bound-toy, https://github.com/DevinWatson/rh-weil-bound-toy (2026-11-20 to 11-22): Lean proofs of the identity and of the Parseval bound; the report that the statement about signs lacks a proof for \(k\ge4\) and fails when \(c_1+c_2+c_3=0\) (not checked for this book).
- paper-hexagon-deligne: a short text claiming to supply the statement about signs with étale cohomology and a weak Lefschetz theorem, AI-generated and not reviewed by a person; whether it uses weights has not been judged.
- Deligne 1974 (the tensor-power trick and weights).
- The numbers are those of the computation toy-finite-field, part 2b.
