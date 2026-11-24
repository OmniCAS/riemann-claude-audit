## Content

Bombieri rewrote the argument of the previous section in a form that works for every curve: polynomials become functions in Riemann–Roch spaces, the computation with derivatives becomes an identity for the Frobenius, and "the number of zeros is at most the degree" becomes "the number of zeros equals the number of poles".

Let \(q\) be a power of a prime \(p\), \(X\) a smooth projective geometrically irreducible curve of genus \(g\) over \(\mathbb F_q\) ([[curves-over-finite-fields]]), and \(N=\#X(\mathbb F_q)\). Fix a rational point \(P_0\), and for \(k\ge0\) let \(L(k)\) be the space of rational functions that are regular away from \(P_0\) and have a pole of order at most \(k\) at \(P_0\). By the Riemann–Roch theorem ([[riemann-roch-curves]]), \(k+1-g\le\dim L(k)\le k+1\), with equality on the left for \(k\ge2g-1\).

Theorem 1 (Stepanov–Bombieri). If \(q=q_0^2\) is a square and \(q_0>(g+1)^2\), then \(N\le q+(2g+1)\sqrt q\).

Theorem 2 (Weil). For every \(r\ge1\), \(|\#X(\mathbb F_{q^r})-q^r-1|\le2gq^{r/2}\); equivalently, the reciprocal roots of the numerator of the zeta function of \(X\) ([[zeta-function-of-curve]]) all satisfy \(|\alpha_j|=\sqrt q\).

Theorem 1 is a one-sided bound over large square fields; its proof is given in full below. Deducing Theorem 2 from it takes two more steps, of which only the key points are given.

## Proof

If \(N=0\) there is nothing to prove; otherwise fix a rational point \(P_0\). Let \(M\le q\) be a power of \(p\), and \(\ell,n\) positive integers with \(\ell M<q\).

Step 1: the auxiliary space. \(L(j)/L(j-1)\) has dimension at most 1, because \(P_0\) is rational and the leading Laurent coefficient at \(P_0\) is a linear form on \(L(j)\) vanishing on \(L(j-1)\). So \(L(\ell)\) has a basis \(a_1,\dots,a_r\) with pairwise distinct pole orders. Let
\[
V=\Bigl\{f=\sum_{i=1}^ra_i^M\,b_i^q:\ b_i\in L(n)\Bigr\}.
\]
If \(f=0\) while some \(b_i\neq0\), at least two non-zero terms have the highest pole order, so \(M(\operatorname{ord}a_i-\operatorname{ord}a_j)=q(\operatorname{ord}b_j-\operatorname{ord}b_i)\) for some \(i\neq j\), where \(\operatorname{ord}\) is the pole order at \(P_0\). The left side is a non-zero integer of absolute value at most \(\ell M<q\) and the right side a multiple of \(q\), which is impossible. So \(f\) determines the \(b_i\), and \(\dim V=\dim L(\ell)\dim L(n)\ge(\ell+1-g)(n+1-g)\).

Step 2: the comparison map. By Step 1, \(\delta(f)=\sum_ia_i^Mb_i\) defines an \(\mathbb F_q\)-linear map \(\delta\colon V\to L(\ell M+n)\). When
\[
(\ell+1-g)(n+1-g)>\ell M+n+1-g\qquad(1)
\]
we have \(\dim V>\dim L(\ell M+n)\), and \(\delta\) has a non-zero kernel.

Step 3: multiplicity. Take \(f\neq0\) with \(\delta(f)=0\). For a rational point \(P\neq P_0\), \(b_i(P)\in\mathbb F_q\), so \(b_i(P)^q=b_i(P)\) and \(f(P)=\delta(f)(P)=0\). Moreover \(M\) and \(q/M\) are powers of \(p\), so \(f=\bigl(\sum_ia_ib_i^{q/M}\bigr)^M\), and \(f\) vanishes to order at least \(M\) at \(P\).

Step 4: zeros against poles. A non-zero rational function has as many zeros as poles, counted with multiplicity. The poles of \(f\) lie only at \(P_0\) and number at most \(\ell M+nq\), so
\[
M(N-1)\le\ell M+nq,\qquad N-1\le\ell+\frac{nq}M .\qquad(2)
\]

Step 5: the parameters. Take \(n=M+2g\) and \(\ell=\lfloor gM/(g+1)\rfloor+g+1\). Expanding, (1) is equivalent to \(\ell(g+1)>g(M+g+1)\), which holds because \(\ell>gM/(g+1)+g\); and (2) becomes \(N-1\le q+\ell+2gq/M\). Take \(M=q_0\). From \(q_0>(g+1)^2\) we get \(\ell\le\tfrac{g}{g+1}q_0+g+1<q_0\), so \(\ell M<q\), and \(N-1<q+(2g+1)q_0\). Since \(N\) is an integer, \(N\le q+(2g+1)\sqrt q\).

### Key steps from Theorem 1 to Theorem 2

(a) For \(r\) a large even integer, Theorem 1 applied to the points of \(X\) over \(\mathbb F_{q^r}\) gives the upper bound \(\#X(\mathbb F_{q^r})\le q^r+(2g+1)q^{r/2}\).

(b) The lower bound. Take a rational function \(t\) such that the extension of function fields \(\mathbb F_q(X)/\mathbb F_q(t)\) is separable, and let \(Y\) be the curve of its Galois closure, with Galois group \(G\) (after enlarging the field of constants if necessary). For every \(\sigma\in G\), Steps 1 to 5 work equally well for the "twisted Frobenius" \(\sigma\circ\mathrm{Frob}\) and give \(\#\{P\in Y:\ \mathrm{Frob}(P)=\sigma(P)\}\le q^r+O(q^{r/2})\). Each unramified rational point of the projective line contributes exactly \(|G|\) such points, so the sum of these counts over \(\sigma\) is \(|G|(q^r+1)+O(1)\); every upper bound is therefore nearly an equality, and every count is \(\ge q^r-O(q^{r/2})\). The rational points of \(X\) are counted by averaging over \(\sigma\) in the subgroup \(\operatorname{Gal}(Y/X)\), so \(\#X(\mathbb F_{q^r})\ge q^r-O(q^{r/2})\).

(c) Rationality. By the rationality of the zeta function, \(\#X(\mathbb F_{q^r})=q^r+1-\sum_{j=1}^{2g}\alpha_j^r\). With \(\beta_j=\alpha_j^2\), (a) and (b) give \(\bigl|\sum_j\beta_j^s\bigr|\le Cq^s\) for large \(s\), so \(\sum_s\bigl(\sum_j\beta_j^s\bigr)T^s=\sum_j\frac{\beta_jT}{1-\beta_jT}\) converges for \(|T|<q^{-1}\). Equal \(\beta_j\) only add up the coefficient of the same pole and cannot cancel, so \(|\beta_j|\le q\), that is \(|\alpha_j|\le\sqrt q\). The functional equation pairs \(\alpha_j\) with \(q/\alpha_j\), which gives \(|\alpha_j|=\sqrt q\); Theorem 2 follows from \(\#X(\mathbb F_{q^r})-q^r-1=-\sum_j\alpha_j^r\).

## Examples

Genus 1: \(X\colon y^2=x^3+x+1\) over \(\mathbb F_{25}\), \(q_0=5>(g+1)^2=4\), \(P_0\) the point at infinity. The pole orders of \(x\) and \(y\) at \(P_0\) are 2 and 3, so the monomials \(x^iy^j\) (\(j\le1\), \(2i+3j\le k\)) form a basis of \(L(k)\) with pairwise distinct pole orders. Step 5 gives \(M=5\), \(\ell=4\), \(n=7\), \(\ell M=20<25\); \(\dim V=4\cdot7=28\) while \(\dim L(27)=27\), so \(\delta\) has a kernel. The solution found is \(f=h^5\) with \(h=\sum_ia_ib_i^5\) non-zero; \(h\) vanishes at all 26 affine rational points and has a pole of order 38 at \(P_0\), within \(\ell+nq/M=39\). So \(N-1\le38\); in fact \(N=27\). Theorem 1 gives \(25+3\cdot5=40\), and Hasse's bound \(26+10=36\).

Genus 2: \(y^2=x^5+x+1\) over \(\mathbb F_{121}\), \(q_0=11>9\). Here \(\ell=10\), \(n=15\), \(\dim V=9\cdot14=126>124=\dim L(125)\). The \(h\) found vanishes at all 133 affine rational points and has pole order 172, within \(\ell+nq/M=175\); in fact \(N=134\), Theorem 1 gives \(176\) and Weil's bound \(166\). See [the computations](#/computations?at=stepanov-count).

## Role in this problem

Each of the five steps has a counterpart in the route ([[stepanov-determinant-idea]]):

| Stepanov–Bombieri | the route |
|---|---|
| rational points of \(X\) | primes inert in \(\mathbb Q(\sqrt{-d})\) at the scale \(x\) |
| the auxiliary space \(V\) | the lattices \(N_u\) of automorphic forms ([the chain of theta lifts](#/book/c-chain)) |
| vanishing to order \(M\) at each point | divisibility of the composite of \(m\) lifts at each inert prime ([divisibility at the finite places](#/book/part-inert)) |
| zeros against poles | [[bost-slope-inequality]] and [[frame-theorem]] |
| the pole order of \(f\) at \(P_0\) | heights of the period maps and covolumes ([the archimedean side](#/book/part-archimedean)) |
| balance at \(M=\sqrt q\) | balance at \(m=\sqrt x\) ([[seven-inequalities]]) |

One feature of Step 3 matters later: the Frobenius makes \(f\) agree at every rational point with the much smaller function \(\delta(f)\), so the order of vanishing \(M\) is paid for by the dimension of \(L(\ell M+n)\), not by the degree of \(f\). A substitute over the integers must likewise raise the order of vanishing at a cost below that of raising the degree; the most direct substitute fails to do so ([[function-field-analogy]]).

## Sources

- Bombieri 1974, Séminaire Bourbaki exposé 430 (the proof of Theorem 1, and the lower bound through a Galois cover); stepanov-1969.
- Iwaniec–Kowalski 2004 (Bombieri's proof); Hartshorne 1977 (the Riemann–Roch theorem).
- paper-adriazola-route §3.1 (Theorem 3.1, the five steps, and computed point counts in Figure 2).
- The numbers in the examples are computed exactly over \(\mathbb F_{25}\) and \(\mathbb F_{121}\) in Python: the kernel of \(\delta\) is solved for, \(h\) is built, and it is evaluated at all rational points.
