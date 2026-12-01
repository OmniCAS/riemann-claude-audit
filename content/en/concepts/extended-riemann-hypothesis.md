## Statement

Over a number field \(K\), prime ideals take the place of rational primes. Let \(\mathcal O_K\) be the ring of integers and \(N\mathfrak a=|\mathcal O_K/\mathfrak a|\) the norm of a nonzero integral ideal. The **Dedekind zeta function** of \(K\) is given for \(\operatorname{Re}s>1\) by
\[
\zeta_K(s)=\sum_{\mathfrak a\ne0}(N\mathfrak a)^{-s}
=\prod_{\mathfrak p}(1-(N\mathfrak p)^{-s})^{-1}.
\]
The product runs over nonzero prime ideals. Several prime ideals can lie above a rational prime, and their norms can be different powers of that prime. The local factors thus record the splitting of primes in \(K\).

Let \(d_K\) be the discriminant, \(r_1\) the number of real embeddings and \(r_2\) the number of conjugate pairs of complex embeddings. Multiplying \(\zeta_K\) by
\[
|d_K|^{s/2}\bigl(\pi^{-s/2}\Gamma(s/2)\bigr)^{r_1}
\bigl(2(2\pi)^{-s}\Gamma(s)\bigr)^{r_2}
\]
gives the completed function \(\Lambda_K(s)\). It continues meromorphically to the plane, has simple poles at \(s=0,1\), and satisfies \(\Lambda_K(s)=\Lambda_K(1-s)\). Its zeros are the non-trivial zeros of \(\zeta_K\) and lie in \(0<\operatorname{Re}s<1\).

For Dedekind zeta functions, the **extended Riemann hypothesis** (ERH) asserts that those zeros satisfy \(\operatorname{Re}s=\tfrac12\) for every number field \(K\). One can ask the same question for unitary [[hecke-characters|Hecke \(L\)-functions]] over \(K\). The trivial character gives \(\zeta_K\). More generally, there is a critical-line conjecture for the non-trivial zeros of the standard \(L\)-functions of unitary cuspidal [[automorphic-forms-adelic|automorphic representations]] of general linear groups. Terminology varies, so the scope of a statement is determined by the family it specifies.

## Proof

If \(K/\mathbb Q\) is a finite abelian extension, class field theory associates a primitive Dirichlet character \(\chi^*\) to each character of \(\operatorname{Gal}(K/\mathbb Q)\) and gives
\[
\zeta_K(s)=\prod_{\chi^*}L(s,\chi^*).
\]
At an unramified prime, suppose the Frobenius element has order \(f\). The characters take all \(f\)-th roots of unity on that element, each with multiplicity \([K:\mathbb Q]/f\). The resulting local factor is \((1-p^{-fs})^{-[K:\mathbb Q]/f}\), corresponding to \([K:\mathbb Q]/f\) prime ideals of norm \(p^f\). At a ramified prime only the characters trivial on inertia contribute, and the same computation applies in the quotient by inertia. The equality first holds in the half-plane of absolute convergence and extends by meromorphic continuation. All the factors are holomorphic in the open critical strip, so [[grh-dirichlet|Dirichlet GRH]] would imply ERH for abelian number fields.

## Examples

Take \(K=\mathbb Q(i)\). Then \(\zeta_K(s)=\zeta(s)L(s,\chi_{-4})\), where \(\chi_{-4}\) takes the values \(1\) and \(-1\) on the two invertible classes modulo \(4\). The prime \(5\) splits into two prime ideals of norm \(5\), so its local factor is
\[
(1-5^{-s})^{-2}=1+2\cdot5^{-s}+3\cdot25^{-s}+\cdots .
\]
The three ideals of norm \(25\) are \((2+i)^2\), \((5)\), and \((2-i)^2\). The prime \(3\) is inert, giving one prime ideal of norm \(9\). The two Dirichlet factors give the same answer, \((1-3^{-s})^{-1}(1+3^{-s})^{-1}=(1-9^{-s})^{-1}\). At the ramified prime \(2\), we have \(\chi_{-4}(2)=0\), so only \(\zeta\) contributes a factor.

For comparison take \(K=\mathbb Q(\sqrt[3]{2})\). Modulo \(5\) the factorisation is
\[
X^3-2\equiv(X-3)(X^2+3X+4)\pmod5.
\]
The quadratic discriminant is \(3\) modulo \(5\), a nonsquare. Since \(5\) does not divide the discriminant of the polynomial, the two factors give prime ideals of norms \(5,25\), respectively. The local factor is \((1-5^{-s})^{-1}(1-25^{-s})^{-1}\). After removing \(\zeta\) from the zeta function of this non-Galois cubic field, the remaining factor corresponds to a two-dimensional representation of the Galois closure. Its Euler factor here is \((1-25^{-s})^{-1}\).

## Role in this problem

Abelian factorisation shows how GRH for Dirichlet \(L\)-functions would also govern the prime ideals of abelian number fields; for general number fields higher-dimensional representations occur, and their zeros are needed to control [[global-class-field-theory|the splitting types of primes]]. The main line neither uses nor claims ERH: its theorem concerns Dirichlet \(L\)-functions only ([[endgame-reduction]]). Hecke \(L\)-functions of number fields enter its proof only through their values and their behaviour at \(s=1\): continuation to \(s=1\), non-vanishing there and the resulting prime densities, and Hecke \(L\)-values at integers in the norms of theta lifts ([Theorem C](#/book/part-determinant)); their zeros in the critical strip never occur.

## Sources

Neukirch 1999 (*Algebraic Number Theory*). Iwaniec–Kowalski 2004 (*Analytic Number Theory*). For effective estimates for prime splitting, see Lagarias–Odlyzko 1977. Lean, commit `72fead10`: `Lib/ClassField/HeckeL/ContinuationAtOne.lean` (Hecke \(L\)-functions at \(s=1\): continuation, prime densities, non-vanishing); the Hecke \(L\)-values of theta lifts are in `New/OneLift/HeckeValues`.
