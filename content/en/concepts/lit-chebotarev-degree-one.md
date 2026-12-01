## Statement

There are two classical theorems on the distribution of primes here ([[global-class-field-theory]], [[linnik-theorem]]).

**Theorem 1** (Chebotarev's density theorem). Let \(L/F\) be a finite Galois extension of number fields and \(C\subset\operatorname{Gal}(L/F)\) stable under conjugation. The primes unramified in \(L\) whose Frobenius lies in \(C\) have Dirichlet density (and natural density) \(\#C/[L:F]\). The primes of residue degree greater than \(1\) have density zero, so for every \(g\in\operatorname{Gal}(L/F)\) and every finite set of primes \(S\) there is \(v\notin S\), unramified in \(L\), of residue degree \(1\) over \(\mathbb Q\), with the Frobenius of some prime above \(v\) equal to \(g\). In the language of \(G_F\): for an open normal subgroup \(U\subset G_F\), \(g\in G_F\) and a finite set of primes \(A\), there is \(v\notin A\) with residue degree and ramification index \(1\) over \(\mathbb Q\), such that some prime above \(v\) has inertia group contained in \(U\) and a Frobenius \(\sigma\) with \(\sigma g^{-1}\in U\).

**Theorem 2** (Linnik). There are \(C,A>0\) such that for all \(q\ge1\) and \(\gcd(a,q)=1\) the least prime \(p\equiv a\pmod q\) satisfies \(p\le Cq^{A}\).

### The form used

The main line proves and uses only the existence form of Chebotarev's theorem: let \(W\) be a non-empty open set in the absolute Galois group of a number field \(K\) and \(S\) a finite set of primes; then there are \(v\notin S\) of prime norm (residue degree \(1\) over \(\mathbb Q\)) and a place above \(v\) at which every arithmetic Frobenius lies in \(W\). No value of the density is given. The proof reduces to a cyclic extension by Deuring's argument and follows from the second inequality of class field theory, which comes from the densities of primes of degree one given by Hecke L-functions ([[lit-global-artin-reciprocity]], [[lit-hecke-tate-functional-equation]]).

## Example

Take \(F=\mathbb Q\), \(L=\mathbb Q(\zeta_8)\), \(\operatorname{Gal}(L/\mathbb Q)\cong(\mathbb Z/8)^\times\); the Frobenius of an odd prime \(p\) is \(p\bmod8\). For \(g=7\) and \(S=\varnothing\), the existence form of Theorem 1 asks for one \(p\equiv7\pmod8\), and the least is \(7\); if \(S=\{7\}\), the next is \(23\). Each residue class has density \(\tfrac14\); that is the content of the density theorem, and the existence form does not say it.

For \(q=8\), \(a=7\), Theorem 2 gives the least prime \(7\le C\cdot8^{A}\); one may take \(A=5\), and here \(p\) is of course far below the bound.

## Role in this problem

On the Galois side of Theorem C the main line uses the existence form of Chebotarev's theorem to choose auxiliary primes: the auxiliary primes of the Selmer data, with a Frobenius element close to a given element and an anticyclotomic character that comes from an idele class character ([[selmer-data-tied]]); the Taylor–Wiles places with prescribed Frobenius in triangles ([[triangle-primes]]); and the points that detect cocycles in the bound for odd classes ([[odd-class-bound]]). The Galois representations of eigenforms on definite unitary groups match the Hecke polynomials only for “most Frobenii”, and this phrase also takes its meaning from it: the property holds on a dense set of Frobenius elements ([[galois-rep-in-lib]]). The main line does not use Linnik's theorem.

## Sources

- Chebotarev 1926; Neukirch 1999 (Chebotarev's density theorem, Dirichlet density); Milne, *Class Field Theory*, VIII 7.4 (Deuring's reduction); Stevenhagen–Lenstra 1996; Linnik 1944; Xylouris 2011 (Linnik's constant \(5\)).
- Lean (commit `72fead10`): `Lib/ClassField/Global/Chebotarev.lean` (`New.chebotarev`: the existence form); `Lib/ClassField/Global/AlbertBrauerHasseNoether.lean` (`New.second_inequality`); used in `New/Congruences/Selmer/AuxiliaryPrimes.lean` (`New.Selmer.exists_isAuxPrimeDataAt`).
- Liu, *The Rhythm of Primes*, Appendix B.22, Theorem B.35 (d), p. 479; §43.2, p. 425.
