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

For \(\zeta\), the host field with the smallest parameters is \(E=\mathbb Q(\zeta_{16})^+(\sqrt{-3},\sqrt{-23})\subset\mathbb Q(\zeta_N)\), \(N=16\cdot3\cdot23=1104\). Its subgroup is
\[
U=\Bigl\{a\bmod1104:\ a\equiv\pm1\pmod{16},\ \Bigl(\frac a3\Bigr)=\Bigl(\frac a{23}\Bigr)=1\Bigr\},
\]
\(|U|=2\cdot1\cdot11=22\) and \(\varphi(1104)=8\cdot2\cdot22=352\), so \([E:\mathbb Q]=16\) and \(\operatorname{Gal}(E/\mathbb Q)\cong(\mathbb Z/16)^\times/\{\pm1\}\times\{\pm1\}\times\{\pm1\}\). By Theorem 1 the Frobenius of \(p\nmid2\cdot3\cdot23\) is a triple: the class of \(p\bmod16\) up to sign, \((p/3)\) and \((p/23)\). For example \(\operatorname{Frob}_7=([7],+,-)\), \(\operatorname{Frob}_{17}=([1],-,-)\), \(\operatorname{Frob}_{61}=([3],+,-)\) (\(61\equiv-3\pmod{16}\), \((61/23)=(15/23)=-1\)). Its sixteen characters are \(\xi\,(\cdot/3)^a(\cdot/23)^b\) with \(\xi\) running over the four even characters modulo \(16\), and the corresponding primitive characters are \(\xi^*\chi_{-3}^a\chi_{-23}^b\). Since \((-1/3)=-1\), \(-1\notin U\) and \(E\) is a CM field.

## Role in this problem

The host field is a subfield of the cyclotomic field \(\mathbb Q(\zeta_N)\), \(N=Q_Sqd\) with \(2^{e+2}\mid Q_S\), defined by a subgroup \(U\) of the shape above ([[host-field-existence]], [[sha-window-bound-v]]). So it needs no Kronecker–Weber theorem: its Galois group, Frobenius elements and inertia groups are all read off from \((\mathbb Z/N)^\times\) by Theorem 1. This is the reading the route uses: the surjection from \((\mathbb Z/N)^\times\) onto the Galois group is compatible with the \(\sigma_a\), sends \(-1\) to complex conjugation, and sends the classes \(\equiv1\) modulo \(Q_Sq\) into the inertia group of order two at \(d\) ([[host]]). For \(\zeta\), the table of inert primes is arranged by the two components of the Frobenius: the column is the class of \(p\) modulo the \(2\)-power part of \(N\), up to sign, and the row is \((p/q)\) ([[balance-identity]]). Through Theorem 2 the characters of the host field become primitive Dirichlet characters, and the \(G_\chi\) that appear after averaging over the Galois group are the smoothed Chebyshev functions of these characters; the powers of \(\psi\) are kept, and the other ones, the twists \(\xi(\cdot/q)^a(\cdot/d)^b\), must be controlled by the choice of the auxiliary primes ([[good-pair-of-primes]]).

## Sources

- Washington 1997 (Galois group and decomposition law of cyclotomic fields, abelian fields and Dirichlet characters, the conductor–discriminant formula, the Kronecker–Weber theorem); Neukirch 1999.
- paper-adriazola-route §9.3 (item 2: the host field \(E\) lies in the cyclotomic field of conductor \(Q_Sqd\), has Galois group \((\mathbb Z/2)^2\times H\) and contains \(\sqrt{-q}\) and \(\sqrt{-d}\); item 8: the characters of the Galois group give primitive Dirichlet characters through the Artin map of the cyclotomic field).
- Mathlib: `IsCyclotomicExtension`, `IsPrimitiveRoot.autToPow`, `Polynomial.cyclotomic.irreducible_rat`.
- alpoge-lean-archive: `src/Development/AutomorphicArithmetic/CharacterBoxes/ExistsPageN.lean` (`IsChiField`: the subfield defined by \(a\equiv\pm1\pmod{2^{e+2}}\), \(\psi(a)=1\), \((a/q)=(a/d)=1\)); `src/Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/ConjEMemHostFIff.lean` (`HostRaw`: `cycEmb`, `art`, `art_spec`, `art_neg_one`, `art_d`, `art_q`).
