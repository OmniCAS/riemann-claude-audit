## Definition

Let \(N\ge3\) and let \(\zeta_N\) be a primitive \(N\)-th root of unity. The field \(\mathbb Q(\zeta_N)\) is a **cyclotomic field**. The minimal polynomial of \(\zeta_N\) is the cyclotomic polynomial \(\Phi_N\), of degree \(\varphi(N)\), and the ring of integers is \(\mathbb Z[\zeta_N]\). A finite extension of \(\mathbb Q\) is an **abelian field** if it is Galois with abelian Galois group.

Theorem 1. (a) \(a\mapsto\sigma_a\), \(\sigma_a(\zeta_N)=\zeta_N^a\), is an isomorphism \((\mathbb Z/N)^\times\cong\operatorname{Gal}(\mathbb Q(\zeta_N)/\mathbb Q)\); complex conjugation is \(\sigma_{-1}\), whose fixed field is the maximal real subfield \(\mathbb Q(\zeta_N)^+=\mathbb Q(\zeta_N+\zeta_N^{-1})\), of degree \(\varphi(N)/2\).

(b) (Decomposition law) Write \(N=p^kN'\) with \(p\nmid N'\). The inertia group of \(p\) is \(\{\sigma_a:a\equiv1\pmod{N'}\}\cong(\mathbb Z/p^k)^\times\), so the ramification index is \(\varphi(p^k)\); the Frobenius modulo inertia is \(\sigma_a\) with \(a\equiv p\pmod{N'}\), and the residue degree is the order of \(p\) modulo \(N'\). In particular, for \(p\nmid N\) the prime \(p\) is unramified and \(\operatorname{Frob}_p=\sigma_p\).

Theorem 2 (subfields and characters). The subfields \(E\) of \(\mathbb Q(\zeta_N)\) correspond bijectively to the subgroups \(U\) of \((\mathbb Z/N)^\times\): \(E\) is the fixed field of \(\{\sigma_a:a\in U\}\) and \(\operatorname{Gal}(E/\mathbb Q)\cong(\mathbb Z/N)^\times/U\). The characters of \(\operatorname{Gal}(E/\mathbb Q)\) are the [[dirichlet-character|Dirichlet characters]] modulo \(N\) trivial on \(U\); for each such \(\psi\), the value at a prime \(p\) of the [[primitive-character-conductor|primitive character]] \(\chi_\psi\) inducing it equals the inertia-coset average of part (d) on [[decomposition-inertia-groups]], and
\[
\zeta_E(s)=\prod_{\psi}L(s,\chi_\psi),\qquad|d_E|=\prod_\psi\mathfrak f(\chi_\psi),
\]
where \(\mathfrak f\) is the conductor (the conductor–discriminant formula). \(E\) is totally real if and only if \(-1\in U\); otherwise \(E\) is totally complex and hence a [[cm-fields|CM field]].

Theorem 3 (Kronecker–Weber). Every abelian field is contained in some cyclotomic field.

## Proof

Theorem 1 (a): \(\sigma\) is determined by \(\sigma(\zeta_N)=\zeta_N^a\) with \(a\) prime to \(N\), so \(\sigma\mapsto a\) is an injective homomorphism; it is surjective because \(\Phi_N\) is irreducible over \(\mathbb Q\), for which see the textbooks in the sources. (b) for \(p\nmid N\): in \(\mathbb Z[\zeta_N]\) we have \(\sigma_p(x)\equiv x^p\pmod p\), because \(\sigma_p\bigl(\sum c_i\zeta^i\bigr)=\sum c_i\zeta^{pi}\equiv\bigl(\sum c_i\zeta^i\bigr)^p\); for \(p\nmid N\) the polynomial \(\Phi_N\) has no repeated root modulo \(p\), so \(p\) is unramified and \(\sigma_p\) is the Frobenius element. The general case follows from \(\mathbb Q(\zeta_N)=\mathbb Q(\zeta_{p^k})\mathbb Q(\zeta_{N'})\) and the total ramification of \(p\) in \(\mathbb Q(\zeta_{p^k})\). Theorem 2 is Galois correspondence together with duality of characters; the product formula follows by comparing Euler factors. The proof of Theorem 3 uses class field theory or a local argument ([[global-class-field-theory]]). ∎

## Example

A small model of the field of the main line: \(q_1=16\), \(d=7\), \(K=\mathbb Q(\sqrt{-7})\), \(E=K(\zeta_{16})\). By the Gauss sum, \(\sqrt{-7}=\sum_{a\bmod7}(a/7)\zeta_7^a\in\mathbb Q(\zeta_7)\), so \(E\subset\mathbb Q(\zeta_{112})\), and the corresponding subgroup is
\[
U=\Bigl\{a\bmod112:\ a\equiv1\pmod{16},\ \Bigl(\frac a7\Bigr)=1\Bigr\},
\]
with \(|U|=3\) and \(\varphi(112)=48\); so \([E:\mathbb Q]=16\), and \(a\mapsto(a\bmod16,(a/7))\) gives \(\operatorname{Gal}(E/\mathbb Q)\cong(\mathbb Z/16)^\times\times\{\pm1\}\). Since \(\mathbb Q(\zeta_{16})\cap\mathbb Q(\zeta_7)=\mathbb Q\), \(\Phi_{16}\) is irreducible over \(K\) and \(\operatorname{Gal}(E/K)\cong(\mathbb Z/16)^\times\). Complex conjugation is \((-1,-1)\); \(-1\notin U\), so \(E\) is a CM field. By Theorem 1, the Frobenius of \(p\nmid14\) is \((p\bmod16,(p/7))\). For instance \(p=3\): \((3/7)=-1\), so \(3\) is inert in \(K\) and \(\operatorname{Frob}_3=(3,-1)\); \(3\) has order \(4\) modulo \(16\), so the residue degree is \(\operatorname{lcm}(4,2)=4\), and \(3\) splits into \(16/4=4\) primes in \(E\). Written as an element of \(\operatorname{Gal}(E/K)\) composed with complex conjugation, \(\operatorname{Frob}_3=g_{-3}\circ c\) with \(g_{-3}(\zeta_{16})=\zeta_{16}^{-3}=\zeta_{16}^{13}\): this is the shape \((-p,-1)\) of the Frobenius element of an inert prime in the main line ([[decomposition-inertia-groups]]). The prime \(p=113\equiv1\pmod{112}\) splits completely in \(E\). By Theorem 2, the sixteen characters of \(E\) are the eight characters \(\xi\) modulo \(16\) and the \(\xi\chi_{-7}\), \(\zeta_E(s)=\prod_\xi L(s,\xi^*)L(s,\xi^*\chi_{-7})\), and the conductor–discriminant formula gives \(|d_E|=2^{48}\cdot7^8\) ([[discriminant-different]]).

## Role in this problem

The field \(E=K(\zeta)\) of the main line is a subfield of \(\mathbb Q(\zeta_{q_1d})\) of the same shape as the example above: \(q_1=q_0T\) is prime to \(d\), the cyclotomic polynomial of order \(q_1\) is irreducible over \(K\), \(\operatorname{Gal}(E/K)\cong(\mathbb Z/q_1)^\times\) with the class \(a\) acting by \(\zeta\mapsto\zeta^a\), and every root of unity of \(E\) is a power of \(\zeta\) ([[sizes-of-data]]). So the Kronecker–Weber theorem is not needed: Galois groups, Frobenius elements and the decomposition of primes are all read off from \((\mathbb Z/q_1)^\times\times\{\pm1\}\) by Theorem 1 ([[prime-decomposition-e]]). The infinite places correspond one to one to the elements of \((\mathbb Z/q_1)^\times\), and the weights are assigned by the class of a place modulo \(q_0\): the a-places are the places of class \(1\), and the b-places are taken among the places of class \(-1\) ([[sizes-of-data]]). Every prime factor of \(T\) divides \(q_0\), so \(\Phi_{q_1}(X)=\Phi_{q_0}(X^T)\), \(f=\varphi(q_1)=T\varphi(q_0)\), and exactly \(T\) places have class \(1\). Whether an inert prime \(p\) is exceptional depends on whether some place \(-p^e\) with \(e\) odd is an a-place ([[exceptional-marked-primes]]).

## Sources

- Washington 1997 (Galois groups and the decomposition law of cyclotomic fields, abelian fields and Dirichlet characters, the conductor–discriminant formula, the Kronecker–Weber theorem); Neukirch 1999.
- Mathlib: `IsCyclotomicExtension`, `IsPrimitiveRoot.autToPow`, `Polynomial.cyclotomic.irreducible_rat`.
- Lean, compared at commit `72fead10`, file `New/Reduction/Data/FieldsAndPlaces.lean`: `New.Parameters.irreducible_cyclotomic` (the cyclotomic polynomial of order \(q_1\) is irreducible over \(K\)), `New.Parameters.toCycloField` (\(E\) embeds in \(\mathbb Q(\zeta_{q_1d})\)), `New.Parameters.expand_towerDeg_cyclotomic` (\(\Phi_{q_1}(X)=\Phi_{q_0}(X^T)\)), `New.Parameters.card_placeClass_eq_one_eq_towerDeg`, `New.Parameters.exists_zeta_pow_eq` (every root of unity is a power of \(\zeta\)); `New.IsFrob.cyclotomicCharMod_eq` and `New.cyclotomicCharMod_surjective` (the action of Frobenius on roots of unity, and the surjectivity of the cyclotomic character; in `Lib/ClassField/Places/DecompositionCyclotomic.lean`).
- Liu, *The Rhythm of Primes*, §8.2, Proposition 8.3, p. 29.
