## Statement

Let \(p\) be an odd prime and \(f\in\mathbb F_p[X]\) a polynomial of degree \(d\ge1\) that is not of the form \(a\,h(X)^2\) with \(a\in\mathbb F_p\) and \(h\in\mathbb F_p[X]\). Put \(c=\tfrac{p-1}2\) and \(g=f^c\); by Euler's criterion, for \(f(x)\ne0\) the value \(f(x)\) is a square exactly when \(g(x)=1\). Let
\[
S_f=\{x\in\mathbb F_p:\ f(x)\ \text{is a non-zero square}\},\qquad N=\#\{(x,y)\in\mathbb F_p^2:\ y^2=f(x)\}.
\]

**Theorem 1** (Stepanov). If \(p\ge16d^2\), then
\[
\#S_f<\frac p2+\frac32(d+1)\sqrt p\qquad\text{and}\qquad|N-p|<3(d+1)\sqrt p+d .
\]

The error has the exponent \(\tfrac12\) of the Riemann Hypothesis for the curve \(y^2=f(x)\), and the exponent cannot be lowered: for elliptic curves \(|N-p|\) comes close to \(2\sqrt p\) ([[hasse-weil-bound]]). The constant is worse than in Weil's bound \(|N-p|\le(d-1)\sqrt p\) for squarefree \(f\) ([[weil-bound-character-sums]]), but the proof uses nothing beyond polynomials over \(\mathbb F_p\). It counts the points of \(S_f\) as zeros of one auxiliary polynomial that vanishes to order \(M\) at each of them, and compares the number of zeros, counted with multiplicity, with the degree.

## Proof

Let \(\partial\) be the formal derivative in \(X\). Take positive integers \(M,K,J\) with

(i) \(2(K-1)+d<p\); (ii) \(M\le c\); (iii) \(J(2K-M)>M(K-1)+\tfrac12(d-1)M(M-1)\).

The auxiliary polynomial is
\[
F(X)=\sum_{j=0}^{J-1}\bigl(r_j(X)+s_j(X)\,g(X)\bigr)X^{jp},\qquad r_j,s_j\in\mathbb F_p[X],\quad\deg r_j,\ \deg s_j<K .
\]

**Lemma 2** (the auxiliary polynomial is not zero). Under (i), if \(F=0\) then all \(r_j\) and \(s_j\) are zero.

*Proof.* Write \(R=\sum_jr_jX^{jp}\) and \(S=\sum_js_jX^{jp}\). From \(R=-gS\) and \(g^2=f^{p-1}\) we get \(fR^2=f^pS^2\), and \(f^p=f(X^p)\) because the coefficients of \(f\) lie in \(\mathbb F_p\). Put \(r(X,Y)=\sum_jr_j(X)Y^j\), \(s(X,Y)=\sum_js_j(X)Y^j\) and
\[
A(X,Y)=f(X)\,r(X,Y)^2-f(Y)\,s(X,Y)^2 .
\]
Then \(A(X,X^p)=0\). The degree of \(A\) in \(X\) is at most \(d+2(K-1)<p\), and for \(i<p\) the monomials \(X^iY^j\) go to pairwise distinct monomials \(X^{i+jp}\); hence \(A=0\), that is, \(f(X)\,r^2=f(Y)\,s^2\) in \(\mathbb F_p[X,Y]\). Since \(f\) is not a constant times a square, some irreducible \(\pi(X)\) divides \(f\) to an odd power. In the unique factorisation domain \(\mathbb F_p[X,Y]\), \(\pi(X)\) is still irreducible and does not divide \(f(Y)\). If \(r\ne0\), the exponent of \(\pi\) is odd on the left and even on the right, a contradiction; so \(r=0\), and then \(s=0\). \(\blacksquare\)

**Lemma 3** (derivatives). For \(k\le c\), \(\partial^kg=f^{c-k}P_k\) with \(P_0=1\), \(P_{k+1}=(c-k)f'P_k+fP_k'\) and \(\deg P_k\le k(d-1)\). For \(k<M\),
\[
f^k\,\partial^kF=\sum_jX^{jp}\bigl(A_{jk}+g\,B_{jk}\bigr),\qquad A_{jk}=f^k\partial^kr_j,\quad B_{jk}=\sum_{i=0}^k\binom ki f^{k-i}\bigl(\partial^{k-i}s_j\bigr)P_i ,
\]
where \(A_{jk}\) and \(B_{jk}\) have degree at most \(K-1+k(d-1)\), and their coefficients are linear functions of the coefficients of the \(r_j,s_j\).

*Proof.* The formula for \(\partial^kg\) follows by induction from \(\partial\bigl(f^{c-k}P_k\bigr)=f^{c-k-1}\bigl((c-k)f'P_k+fP_k'\bigr)\), and it gives \(f^k\partial^kg=g\,P_k\). Since \(\partial(X^{jp})=jpX^{jp-1}=0\), Leibniz's rule leaves the factors \(X^{jp}\) alone, and \(f^k\partial^k(s_jg)=\sum_i\binom kif^{k-i}(\partial^{k-i}s_j)\,f^i\partial^ig=g\,B_{jk}\). The degree bounds follow from \(\deg r_j,\deg s_j\le K-1\), \(\deg P_i\le i(d-1)\) and \(\deg f=d\). \(\blacksquare\)

*Step 1: vanishing to order \(M\).* Require the polynomials
\[
T_k(X)=\sum_jX^j\bigl(A_{jk}+B_{jk}\bigr),\qquad k=0,\dots,M-1,
\]
to vanish identically. Since \(\deg T_k\le J+K-2+k(d-1)\), these are at most
\[
\sum_{k<M}\bigl(J+K-1+k(d-1)\bigr)=M(J+K-1)+\tfrac12(d-1)M(M-1)
\]
homogeneous linear conditions on the \(2JK\) coefficients of the \(r_j,s_j\). By (iii) there are fewer conditions than unknowns, so a non-zero solution exists, and \(F\ne0\) by Lemma 2. For \(x\in S_f\) we have \(x^{jp}=x^j\) and \(g(x)=1\), so Lemma 3 gives \(f(x)^k\,\partial^kF(x)=T_k(x)=0\); as \(f(x)\ne0\), \(\partial^kF(x)=0\) for \(k<M\). Since \(M\le c<p\), the numbers \(k!\) with \(k<M\) are invertible in \(\mathbb F_p\), and Taylor's formula shows that \((X-x)^M\) divides \(F\).

*Step 2: zeros against degree.* \(F\) has a zero of order at least \(M\) at each point of \(S_f\), so
\[
M\cdot\#S_f\le\deg F\le K-1+cd+(J-1)p .
\]

*Step 3: the parameters.* Take \(M=\lfloor\sqrt p\rfloor\), \(K=\lfloor\tfrac{p-d+1}2\rfloor\), and \(J\) the least integer satisfying (iii). From \(p\ge16d^2\) we get \(\sqrt p\ge4d\ge4\), so (i) and (ii) hold, \(M\ge\sqrt p-1\ge\tfrac34\sqrt p\), and \(2K-M\ge p-d-\sqrt p\ge\tfrac{11}{16}p\). By the choice of \(J\), \((J-1)(2K-M)\le M(K-1)+\tfrac12(d-1)M(M-1)\), so
\[
\frac{(J-1)p}M\le\frac p2+\frac{p\bigl((M-2)+(d-1)(M-1)\bigr)}{2(2K-M)}<\frac p2+\frac{pd(M-1)}{2(2K-M)}<\frac p2+\frac8{11}d\sqrt p ,
\]
while \((K-1+cd)/M<p(d+1)/(2M)\le\tfrac23(d+1)\sqrt p\). Adding, and using \(\tfrac8{11}d<\tfrac56(d+1)\),
\[
\#S_f<\frac p2+\Bigl(\frac8{11}d+\frac23(d+1)\Bigr)\sqrt p<\frac p2+\frac32(d+1)\sqrt p .
\]

*Step 4: the number of points.* Let \(a\in\mathbb F_p\) be a non-square. Then \(af\) satisfies the same hypotheses, and \(S_{af}\) is the set of \(x\) with \(f(x)\) a non-square. If \(f\) has \(r\le d\) roots in \(\mathbb F_p\), then \(N=2\#S_f+r\) and \(\#S_f+\#S_{af}+r=p\), so \(N-p=\#S_f-\#S_{af}\). With \(E=\tfrac32(d+1)\sqrt p\), both sets have fewer than \(\tfrac p2+E\) elements, hence each has more than \(\tfrac p2-E-r\), and \(|N-p|<2E+d\). \(\blacksquare\)

## Multiplicity against precision

The bound of Step 2, divided by \(M\), has two error terms besides \(\tfrac p2\). The degree \(cd\approx\tfrac{pd}2\) of \(g\) is paid once and is spread over zeros of order \(M\): it contributes about \(\tfrac{pd}{2M}\), which decreases with \(M\). The order of vanishing is paid for by linear conditions, \(\tfrac12(d-1)M^2\) more of them than at order one; they force \(J\) up by about \(\tfrac{(d-1)M^2}{2p}\), and the term \((J-1)p/M\) up by about \(\tfrac{(d-1)M}2\), which increases with \(M\). The two balance at \(M\asymp\sqrt p\), and there the error is of order \(d\sqrt p\). With \(M=1\), that is without multiplicity, the bound is \(K-1+cd\), at least \(\tfrac{(d+1)(p-2)}2\) for \(d\ge2\), which is worse than the trivial \(\#S_f\le p\). What makes multiplicity affordable is the Frobenius: on \(\mathbb F_p\), \(X^{jp}\) agrees with \(X^j\) and \(g\) is the constant \(1\) on \(S_f\), so the derivatives of the large polynomial \(F\) on \(S_f\) are governed by the much smaller polynomials \(T_k\), and \(\partial\) kills \(X^{jp}\).

Over a general curve the same argument, with Riemann–Roch spaces in place of polynomials and the Frobenius in place of \(X\mapsto X^p\), gives Bombieri's bound: if \(X\) is a smooth projective geometrically irreducible curve of genus \(g\) over \(\mathbb F_q\), \(q\) is a square and \(q>(g+1)^4\), then \(\#X(\mathbb F_q)\le q+(2g+1)\sqrt q+1\). With the rationality of the zeta function of \(X\) and a lower bound obtained from a Galois cover, this gives the Riemann Hypothesis for \(X\) ([[weil-conjectures]], [[riemann-roch-curves]]). Neither step is proved on this page.

## Examples

\(p=13\), \(f=X^3+X+1\) (\(d=3\)): the values \(f(0),\dots,f(12)\) modulo \(13\) are \(1,3,11,5,4,1,2,0,1,11,10,4,12\). The non-zero squares modulo \(13\) are \(1,3,4,9,10,12\), so \(S_f=\{0,1,4,5,8,10,11,12\}\) has \(8\) elements, \(f(x)=0\) only at \(x=7\), and \(N=2\cdot8+1=17\). Here \(p<16d^2\), so Theorem 1 does not apply; the count \(N-p=4\) is within Hasse's bound \(2\sqrt{13}\approx7.2\) for this elliptic curve.

The balance of the error terms, for \(p=10007\) and \(d=3\), with \(K\) and \(J\) chosen as in Step 3 and \(M\) free: the quantity \(\bigl((K-1+cd+(J-1)p)/M-\tfrac p2\bigr)/\sqrt p\) is \(20.0\), \(4.0\), \(3.0\), \(4.0\), \(16.8\) at \(M=10,50,100,200,1000\), with its minimum \(2.5\) at \(M=80\), of the order of \(\sqrt p\approx100\). The constant \(\tfrac32(d+1)=6\) of Theorem 1 comes from the simplifications of Step 3. Auxiliary polynomials solved for in small cases are in [the computations](#/computations?at=stepanov-count).

## Role in this problem

Stepanov's method is the model of the argument for the one-sided bound. The correspondence is the following.

| Stepanov's method over \(\mathbb F_p\) | the one-sided bound over \(\mathbb Q\) |
|---|---|
| auxiliary polynomial \(F\) | a chain of \(m\) theta lifts between definite unitary groups |
| vanishing to order \(M\) at the points of \(S_f\) | divisibility of derivatives of theta functions at each inert prime, gained once for each lift |
| degree of \(F\) | archimedean size: covolume and index of a lattice |
| upper bound for \(\#S_f\) | upper bound for the prime remainder |

Over \(\mathbb Z\) there is no derivative of integers and no Frobenius that turns \(X^p\) into \(X\), so multiplicity has to be produced otherwise: the remainder enters the upper bound once for each of the \(m\) lifts, so the main inequality reads \(m\,\mathrm{rem}\le fa\log^5b\), and dividing by \(m\in[\sqrt x,2\sqrt x]\) gives the exponent \(\tfrac12\) ([[main-inequality]], [[one-sided-bound]]). The analogy stops at the choice of the multiplicity. Here \(M\approx\sqrt p\) is forced by the balance above; there \(m\) is fixed in the admissible data, and why it cannot be much larger than \(\sqrt x\) has not been traced to a single inequality ([[one-sided-bound]]). The divisibility that replaces vanishing is computed in [[derivative-count]], and the size and the index are compared through a Gram determinant ([[gram-determinant-squeeze]]).

## Sources

- stepanov-1969 (the auxiliary polynomial for \(y^2=f(x)\); the explicit parameters and constants of Theorem 1 are derived on this page); Iwaniec–Kowalski 2004 (Stepanov's method for hyperelliptic curves); Schmidt 1976, *Equations over Finite Fields: An Elementary Approach*.
- Bombieri 1974, Séminaire Bourbaki exposé 430 (the bound for a general curve).
- Liu, *The Rhythm of Primes*, §1.3 (the table of correspondences, taken over here) and §2 (the sizes; why \(m\) is at most about \(\sqrt x\)); Rubinstein, *An outline of the shortened proof*, section “Iteration and the square root”.
- Lean, for the main inequality and the exponent: `New.star_inequality`, `New.eventually_primeRemainder_natCast_le`; the range \(m\in[\sqrt x,2\sqrt x]\) is in the table of sizes of the reading guide, §3, at commit `72fead10`.
- The numbers for \(p=10007\) are values of the bound of Step 2 with the parameters of Step 3; see [the computations](#/computations?at=stepanov-count).
