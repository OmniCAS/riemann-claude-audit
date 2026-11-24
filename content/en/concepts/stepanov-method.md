## Content

**Stepanov's method** counts the solutions of an equation over a finite field with an auxiliary polynomial: the polynomial is made to vanish to high order \(M\) at every point to be counted, and then compared with its degree. The higher the order of vanishing, the more degree each point "uses up", and the better the upper bound for the number of points; the price is that such a polynomial needs more coefficients, so its degree grows. The two effects balance at \(M\approx\sqrt p\), and the error is then of square-root size. Below the argument is given in full for hyperelliptic curves \(y^2=f(x)\); the form for an arbitrary curve is the next section, [[bombieri-stepanov]].

Let \(p\) be an odd prime and \(f\in\mathbb F_p[X]\) of degree \(d\ge1\), not of the form \(a\,h(X)^2\) with \(a\in\mathbb F_p\), \(h\in\mathbb F_p[X]\). Put \(c=\tfrac{p-1}2\) and \(g=f^c\). By Euler's criterion, when \(f(x)\neq0\), \(f(x)\) is a square if and only if \(g(x)=1\). Let
\[
S_f=\{x\in\mathbb F_p:\ f(x)\ \text{a non-zero square}\},\qquad N=\#\{(x,y)\in\mathbb F_p^2:\ y^2=f(x)\}.
\]

Theorem 1 (Stepanov). If \(p\ge16d^2\), then \(\#S_f<\tfrac p2+\tfrac32(d+1)\sqrt p\), and \(|N-p|<3(d+1)\sqrt p+d\).

The exponent \(\tfrac12\) of the error cannot be improved: for elliptic curves \(|a_p|\) can come close to \(2\sqrt p\) ([[hasse-weil-bound]]). The constant is worse than in Weil's bound \(|N-p|\le(d-1)\sqrt p\) (for squarefree \(f\), [[weil-bound-character-sums]]), but the proof uses only elementary properties of polynomials.

## Proof

Take positive integers \(M,K,J\) with

(i) \(2(K-1)+d<p\); (ii) \(M\le c\); (iii) \(J(2K-M)>M(K-1)+\tfrac12(d-1)M(M-1)\).

The auxiliary polynomial is
\[
F(X)=\sum_{j=0}^{J-1}\bigl(r_j(X)+s_j(X)\,g(X)\bigr)X^{jp},\qquad \deg r_j,\ \deg s_j<K .
\]

### Step 1: \(F\) is not zero

Lemma 1. Under (i), if \(F=0\) then all \(r_j,s_j\) are zero.

Proof. Write \(R=\sum_jr_jX^{jp}\) and \(S=\sum_js_jX^{jp}\). From \(R=-gS\) and \(g^2=f^{p-1}\) we get \(fR^2=f^pS^2\), and \(f^p=f(X^p)\) because the coefficients of \(f\) lie in \(\mathbb F_p\). Put \(r(X,Y)=\sum_jr_j(X)Y^j\), \(s(X,Y)=\sum_js_j(X)Y^j\) and
\[
A(X,Y)=f(X)\,r(X,Y)^2-f(Y)\,s(X,Y)^2 .
\]
Then \(A(X,X^p)=0\). The degree of \(A\) in \(X\) is at most \(d+2(K-1)<p\), and for \(i<p\) the monomials \(X^iY^j\) go to pairwise distinct \(X^{i+jp}\); hence \(A=0\), that is, \(f(X)r^2=f(Y)s^2\). Since \(f\) is not a constant times a square, some irreducible \(\pi(X)\) divides \(f\) with odd multiplicity. In the unique factorisation domain \(\mathbb F_p[X,Y]\), \(\pi(X)\) is still irreducible and does not divide \(f(Y)\). If \(r\neq0\), the power of \(\pi\) dividing the left side is odd and the one dividing the right side is even, a contradiction; so \(r=0\), and then \(s=0\).

### Step 2: derivatives

Let \(\partial\) be the formal derivative in \(X\). For \(k\le c\), induction gives \(\partial^kg=f^{c-k}P_k\) with \(P_0=1\), \(P_{k+1}=(c-k)f'P_k+fP_k'\) and \(\deg P_k\le k(d-1)\). Hence \(f^k\partial^kg=g\,P_k\). Since \(\partial(X^{jp})=0\), Leibniz's rule gives, for \(k<M\),
\[
f^k\,\partial^kF=\sum_jX^{jp}\bigl(A_{jk}+g\,B_{jk}\bigr),\qquad A_{jk}=f^k\partial^kr_j,\quad B_{jk}=\sum_{i=0}^k\binom ki f^{k-i}(\partial^{k-i}s_j)P_i ,
\]
where \(A_{jk},B_{jk}\) have degree at most \(K-1+k(d-1)\) and coefficients that are linear functions of the coefficients of the \(r_j,s_j\).

### Step 3: high-order vanishing at every point

Require the polynomials \(T_k(X)=\sum_jX^j\bigl(A_{jk}+B_{jk}\bigr)\) to vanish identically for \(k=0,\dots,M-1\). These are at most
\[
\sum_{k<M}\bigl(J+K-1+k(d-1)\bigr)=M(J+K-1)+\tfrac12(d-1)M(M-1)
\]
homogeneous linear conditions on \(2JK\) unknowns; by (iii) there are fewer conditions than unknowns, so there is a non-zero solution, and \(F\neq0\) by Lemma 1. For \(x\in S_f\) we have \(x^{jp}=x^j\) and \(g(x)=1\), so \(f(x)^k\,\partial^kF(x)=T_k(x)=0\); since \(f(x)\neq0\), \(\partial^kF(x)=0\) for \(k<M\). As \(M\le c<p\), \(k!\) is invertible in \(\mathbb F_p\), and Taylor's formula shows that \((X-x)^M\) divides \(F\).

### Step 4: zeros against degree

\(F\) has a zero of order at least \(M\) at every point of \(S_f\), so
\[
M\cdot\#S_f\le\deg F\le K-1+cd+(J-1)p .
\]

### Step 5: the parameters

Take \(M=\lfloor\sqrt p\rfloor\), \(K=\lfloor\tfrac{p-d+1}2\rfloor\) and \(J\) the least integer satisfying (iii). From \(p\ge16d^2\) we get \(\sqrt p\ge4d\ge4\), so (i) and (ii) hold, \(M\ge\tfrac34\sqrt p\) and \(2K-M\ge p-d-\sqrt p\ge\tfrac{11}{16}p\). Since \(J-1\le\bigl(M(K-1)+\tfrac12(d-1)M(M-1)\bigr)/(2K-M)\),
\[
\frac{(J-1)p}M\le\frac p2+\frac{p\bigl((M-2)+(d-1)(M-1)\bigr)}{2(2K-M)}<\frac p2+\frac{pd(M-1)}{2(2K-M)}<\frac p2+\frac8{11}d\sqrt p ,
\]
while \((K-1+cd)/M<p(d+1)/(2M)\le\tfrac23(d+1)\sqrt p\). Adding, \(\#S_f<\tfrac p2+\bigl(\tfrac8{11}d+\tfrac23(d+1)\bigr)\sqrt p\); and \(\tfrac8{11}d<\tfrac56d<\tfrac56(d+1)\), so \(\tfrac8{11}d+\tfrac23(d+1)<\tfrac32(d+1)\), that is \(\#S_f<\tfrac p2+\tfrac32(d+1)\sqrt p\).

For \(N\): take a non-square \(a\in\mathbb F_p\); \(af\) satisfies the same hypotheses, and \(S_{af}\) is the set of \(x\) with \(f(x)\) a non-square. If \(f\) has \(r\le d\) roots in \(\mathbb F_p\), then \(N=2\#S_f+r\) and \(\#S_f+\#S_{af}+r=p\), so \(N-p=\#S_f-\#S_{af}\). Both sets have fewer than \(\tfrac p2+E\) elements, \(E=\tfrac32(d+1)\sqrt p\), hence more than \(\tfrac p2-E-r\), and \(|N-p|<2E+d\).

## Intuition

What does the work in Step 3 is the Frobenius: on the points of \(\mathbb F_p\), \(X^{jp}\) and \(X^j\) take the same values and \(g\) takes the value \(1\), so the higher derivatives of \(F\) on \(S_f\) are governed by the much smaller polynomials \(T_k\). The order of vanishing \(M\) is therefore paid for by the number of conditions, not by the degree of \(F\). The error has two parts: the degree \(cd\approx\tfrac{pd}2\) of \(g\) is a one-time cost, which spread over zeros of order \(M\) contributes \(\tfrac{pd}{2M}\); the \(\tfrac12(d-1)M^2\) extra conditions and the slack in \(J\) grow with \(M\) and contribute about \(\tfrac{dM}2\). The first decreases with \(M\), the second increases, and they balance at \(M\asymp\sqrt p\). With \(M=1\) there is no multiplicity, \(J=1\), and the bound is \(K-1+cd\); for \(d\ge2\) it is at least \(\tfrac{(d+1)(p-2)}2\), worse than the trivial \(\#S_f\le p\) (for \(d=1\) it is \(p-2\)).

## Examples

Take \(p=101\) and \(f=X^3+X+1\) (\(d=3\)). Here \(p<16d^2\), so the final simplification of Theorem 1 does not apply, but conditions (i)–(iii) hold for \(M=10\), \(K=49\), \(J=7\). There are 640 linear conditions on 686 unknowns; the polynomial \(F\) found is non-zero, of degree 648 (Step 4 allows 804), and has a zero of order exactly 10 at each of the 52 points of \(S_f\), 520 in all. Hence \(\#S_f\le\lfloor648/10\rfloor=64\), against \(\tfrac p2=50.5\). The curve \(y^2=x^3+x+1\) has \(N=104\) affine points over \(\mathbb F_{101}\).

The balance can be seen directly. For \(p=10007\) and \(d=3\), with \(K,J\) chosen as in Step 5, the bound \(\bigl(K-1+cd+(J-1)p\bigr)/M\) minus \(\tfrac p2\), divided by \(\sqrt p\), is \(100.0\), \(20.0\), \(4.0\), \(3.0\), \(4.0\), \(16.8\) at \(M=2,10,50,100,200,1000\); rounding to integers makes the function wobble a little, and its minimum \(2.5\) is at \(M=80\), the same order as \(\sqrt p\approx100\). Over the 2228 primes \(144<p<20000\), the same curve has \((\#S_f-\tfrac p2)/\sqrt p\le0.991\), while the bound of Step 4 with the parameters of Step 5 gives at most \(3.205\); the simplified bound of Theorem 1 corresponds to \(\tfrac32(d+1)=6\). These numbers are computed exactly in [the computations](#/computations?at=stepanov-count); point counts against the Hasse–Weil bound on a large scale are in [the computations](#/computations?at=hasse-weil).

## Role in this problem

This is the core of an elementary proof of the Riemann Hypothesis over finite fields, and the model the route imitates: count zeros with multiplicity, compare with size, and balance two errors at the square root. In [the accounting of the chain](#/book/part-chain), divisibility of the composite of \(m\) theta lifts at every inert prime takes the place of zeros of order \(M\); the errors of the accounting have the two shapes \(x/m\) and \(m\), which balance at \(m\approx\sqrt x\) ([[seven-inequalities]], [[iterated-lifts-multiplicity-idea]]). Why multiplicity is hard to come by over the integers is discussed in [[function-field-analogy]]; the place of this analogy in the idea of the proof is [[stepanov-determinant-idea]].

## Sources

- stepanov-1969 (the original argument for \(y^2=f(x)\); the explicit parameters and constants of Theorem 1 are derived on this page from that argument); Iwaniec–Kowalski 2004 (Stepanov's method for hyperelliptic curves); Schmidt 1976, *Equations over Finite Fields: An Elementary Approach*.
- paper-adriazola-route §3.1 (Theorem 3.1 and the discussion of the balance after it).
- alpoge-remark p. 1 (the route as a descendant of Stepanov's argument; a chain length of \(\sqrt X\) imitating multiplicity).
- The numbers in the examples are computed exactly over \(\mathbb F_p\) in Python: the linear system is solved, \(F\) is built, and the multiplicities are checked point by point by division.
