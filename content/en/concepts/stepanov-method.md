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

The bound of Step 2, divided by \(M\), has two error terms besides \(\tfrac p2\). The part \(K-1+cd\approx\tfrac{(d+1)p}2\) of \(\deg F\) that does not grow with \(J\) is paid once and is spread over zeros of order \(M\): it contributes about \(\tfrac{(d+1)p}{2M}\), which decreases with \(M\). The order of vanishing is paid for by the \(M(J+K-1)+\tfrac12(d-1)M(M-1)\) linear conditions of Step 1. Of these, \(MJ\) are proportional to \(J\), so that increasing \(J\) by \(1\) adds only \(2K-M\) usable unknowns; this is the \(2K-M\) of (iii). By Step 3, \((J-1)p/M\) exceeds \(\tfrac p2\) by at most
\[
\frac{p\bigl((M-2)+(d-1)(M-1)\bigr)}{2(2K-M)}\approx\frac M2+\frac{(d-1)M}2=\frac{dM}2 ,
\]
where \(\tfrac M2\) comes from the denominator \(2K-M\), that is, from the \(MJ\) conditions, and \(\tfrac{(d-1)M}2\) from the \(\tfrac12(d-1)M(M-1)\) conditions that the degrees of the \(P_k\) bring. This term increases with \(M\), also for \(d=1\). The two balance at \(M\asymp\sqrt p\), and there the error is of order \(d\sqrt p\). With \(M=1\), that is without multiplicity, the bound is \(K-1+cd\), at least \(\tfrac{(d+1)(p-2)}2\) for \(d\ge2\), which is worse than the trivial \(\#S_f\le p\). What makes multiplicity affordable is the Frobenius: on \(\mathbb F_p\), \(X^{jp}\) agrees with \(X^j\) and \(g\) is the constant \(1\) on \(S_f\), so the derivatives of the large polynomial \(F\) on \(S_f\) are governed by the much smaller polynomials \(T_k\), and \(\partial\) kills \(X^{jp}\).

Over a general curve the same argument, with Riemann–Roch spaces in place of polynomials and the Frobenius in place of \(X\mapsto X^p\), gives Bombieri's bound: if \(X\) is a smooth projective geometrically irreducible curve of genus \(g\) over \(\mathbb F_q\), \(q\) is a square and \(q>(g+1)^4\), then \(\#X(\mathbb F_q)\le q+(2g+1)\sqrt q+1\). With the rationality of the zeta function of \(X\) and a lower bound obtained from a Galois cover, this gives the Riemann Hypothesis for \(X\) ([[weil-conjectures]], [[riemann-roch-curves]]). Neither step is proved on this page.

## Examples

\(p=13\), \(f=X^3+X+1\) (\(d=3\)): the values \(f(0),\dots,f(12)\) modulo \(13\) are \(1,3,11,5,4,1,2,0,1,11,10,4,12\). The non-zero squares modulo \(13\) are \(1,3,4,9,10,12\), so \(S_f=\{0,1,4,5,8,10,11,12\}\) has \(8\) elements, \(f(x)=0\) only at \(x=7\), and \(N=2\cdot8+1=17\). Here \(p<16d^2\), so Theorem 1 does not apply; the count \(N-p=4\) is within Hasse's bound \(2\sqrt{13}\approx7.2\) for this elliptic curve.

The balance of the error terms, for \(p=10007\) and \(d=3\), with \(K\) and \(J\) chosen as in Step 3 and \(M\) free: the quantity \(\bigl((K-1+cd+(J-1)p)/M-\tfrac p2\bigr)/\sqrt p\) is \(20.0\), \(4.0\), \(3.0\), \(4.0\), \(16.8\) at \(M=10,50,100,200,1000\), with its minimum \(2.5\) at \(M=80\), of the order of \(\sqrt p\approx100\). At \(M=1000\), \((J-1)p/M-\tfrac p2\) is \(16.6\sqrt p\), close to \(\tfrac{dM}2\cdot\tfrac p{2K-M}=16.7\sqrt p\), while the decreasing term \((K-1+cd)/M\) is only \(0.2\sqrt p\); for \(d=1\) and the same \(p\), the growing term at \(M=1000\) is \(5.5\sqrt p\). For smaller \(M\) the integrality of \(J\) rounds the growing term away; at \(M=80\), for instance, \(J-1=40=\tfrac M2\). The constant \(\tfrac32(d+1)=6\) of Theorem 1 comes from the simplifications of Step 3. Auxiliary polynomials solved for in small cases are in [the computations](#/computations?at=stepanov-count).

## Role in this problem

Stepanov's method is the model of the argument for the one-sided bound. The correspondence is the following.

| Stepanov's method over \(\mathbb F_p\) | the one-sided bound over \(\mathbb Q\) |
|---|---|
| auxiliary polynomial \(F\) | a chain of \(m\) theta lifts between definite unitary groups, \(m\in[\sqrt x,2\sqrt x]\) |
| vanishing to order \(M\) at the points of \(S_f\) | divisibility of derivatives of theta functions at each non-split prime below \(x_1\) |
| degree of \(F\) | size at the archimedean places and height at the finite places: covolume and index of a lattice |
| upper bound for \(\#S_f\) | upper bound for the prime remainder |

Over \(\mathbb Z\) there is no derivative of integers and no Frobenius that turns \(X^p\) into \(X\), so multiplicity has to be produced otherwise: the remainder enters the upper bound once for each of the \(m\) lifts, so the main inequality reads \(m\,\mathrm{rem}\le fa\log^5b\), and dividing by \(m\in[\sqrt x,2\sqrt x]\) gives the exponent \(\tfrac12\) ([[main-inequality]], [[one-sided-bound]]). The analogy stops at the choice of the multiplicity. Here \(M\approx\sqrt p\) is forced by the balance above; there \(m\) is fixed in the admissible data. Why it cannot be much larger than \(\sqrt x\) has two explanations, neither of which this book has traced in the code. One is that a chain of \(m\) lifts adds \(m\) blocks of \(t+1\) dimensions (\(t=5r\), \(r\asymp x^5\)), that the weights of consecutive lifts differ by \(\Delta=2r^8\), which must dominate the ranks, and that all lift weights must stay within \(x^{42}\) above \(\kappa\); but the corresponding condition in the code is \((4m+1)r^8\le x^{42}\), which with \(r\asymp x^5\) allows \(m\) up to the order of \(x^2\). The other has the shape of the balance above: several costs of the chain (the comparison operators and the denominators in Theorem C, the loss at the level \(N\) in Theorem A, with \(\log N\asymp m\log b\)) have bounds quadratic in \(m\), at most about \(fm^2b\log^2b\), while the errors allowed are \(fxb\) times powers of \(\log b\); this requires \(m^2\) to be at most \(x\) times a power of \(\log b\). The divisibility that replaces vanishing is computed in [[derivative-count]], and the size and the index are compared through a Gram determinant ([[gram-determinant-squeeze]]).

## Sources

- S. A. Stepanov, *On the number of points of a hyperelliptic curve over a finite prime field*, Izv. Akad. Nauk SSSR Ser. Mat. 33 (1969) (the auxiliary polynomial for \(y^2=f(x)\); the explicit parameters and constants of Theorem 1 are derived on this page); H. Iwaniec and E. Kowalski, *Analytic Number Theory*, AMS Colloquium Publications 53 (2004) (Stepanov's method for hyperelliptic curves); W. M. Schmidt, *Equations over Finite Fields: An Elementary Approach*, Lecture Notes in Math. 536 (1976).
- E. Bombieri, *Counting points on curves over finite fields (d'après S. A. Stepanov)*, Séminaire Bourbaki exposé 430 (1972/73), Lecture Notes in Math. 383 (1974) (the bound for a general curve).
- Liu, *The Rhythm of Primes*, §1.3 (the table of correspondences; the table here is adapted from it, its second row written, after the code, for the non-split primes below \(x_1\)) and §2.7 (the sizes; the first explanation why \(m\) cannot be much larger than \(\sqrt x\)); M. O. Rubinstein, *An outline of the shortened proof of the Riemann Hypothesis*, Hexagon 2611.01258v2, section “Iteration and the square root” (the second explanation, the costs quadratic in \(m\)).
- Lean, for the main inequality and the exponent: `New.star_inequality`, `New.eventually_primeRemainder_natCast_le`; \(m\in[\sqrt x,2\sqrt x]\) and \(r\in[x^5,3x^5]\) are `New.Data.m_mem` and `New.Data.r_mem`, and the condition \((4m+1)r^8\le x^{42}\) on the weights is in `New.Data.shiftedWeight_mem_Icc`; the divisibility \(\mathrm{gain}_\ell\) is `New.Data.gain`, which vanishes at the split primes and for \(\ell\ge x_1\) (`New.Data.gain_eq_zero`); at commit `72fead10`.
- The numbers for \(p=10007\) are values of the bound of Step 2 with the parameters of Step 3, computed in exact integer arithmetic; see [the computations](#/computations?at=stepanov-count).
