## Definition

Let \(M\mid N\) and let \(\chi'\) be a [[dirichlet-character|Dirichlet character]] modulo \(M\). The composite \((\mathbb Z/N\mathbb Z)^\times\to(\mathbb Z/M\mathbb Z)^\times\xrightarrow{\ \chi'\ }\mathbb C^\times\) is a character modulo \(N\), called **the character modulo \(N\) induced by \(\chi'\)**; replacing \(\chi'\) by it is also called raising the modulus from \(M\) to \(N\). As a function on the integers,
\[
\chi(n)=\begin{cases}\chi'(n), & \gcd(n,N)=1,\\ 0, & \gcd(n,N)>1.\end{cases}
\]

So \(\chi\) and \(\chi'\) differ only at integers \(n\) that are prime to \(M\) but divisible by some prime dividing \(N\) and not \(M\). There \(\chi'(n)\neq0\), whereas \(\chi(n)=0\). When the modulus is raised, the multiples of the new primes are no longer units and drop out of the residue classes, so the character can only take the value \(0\) on them. In particular, if \(M\) and \(N\) have the same prime factors, \(\chi\) and \(\chi'\) are the same function.

Raising the modulus has the following properties. It is an injective homomorphism of character groups: the reduction map is surjective, so distinct \(\chi'\) remain distinct; in particular \(\chi'\) lifts to the principal character \(\mathbf 1_N\) if and only if \(\chi'=\mathbf 1_M\). Lifts compose: for \(M\mid M'\mid N\), lifting first to \(M'\) and then to \(N\) is the same as lifting directly to \(N\). Lifting changes neither the [[primitive-character-conductor|conductor]], nor the primitive character inducing the character, nor the [[character-parity|parity]]. Every character \(\chi\) modulo \(N\) is induced by a unique primitive character \(\chi^*\) (modulo \(f(\chi)\)).

To multiply characters of different moduli, one first lifts both to the least common multiple of the moduli. The primitive character inducing the product depends only on the primitive characters of the two factors. If the two primitive characters have coprime conductors, the product is itself primitive, with conductor the product of the two.

## Examples

From modulus \(3\) to modulus \(15\). \(\chi_{-3}(n)\) equals \(1,-1,0\) for \(n\equiv1,2,0\pmod3\). After lifting, its values on \((\mathbb Z/15\mathbb Z)^\times=\{1,2,4,7,8,11,13,14\}\) are, in order,
\[
1,\ -1,\ 1,\ 1,\ -1,\ -1,\ 1,\ -1,
\]
the same as those of \(\chi_{-3}\); the two functions differ only at multiples of \(5\). For instance \(\chi_{-3}(5)=\chi_{-3}(2)=-1\), while the lifted character vanishes at \(5\).

From modulus \(4\) to modulus \(8\). Both \(4\) and \(8\) have \(2\) as their only prime factor, so the non-principal character modulo \(4\) and its lift \(\chi_{-4}\) modulo \(8\) are the same function, and so are their \(L\)-functions. Likewise, the cube \(\psi^3\) of the primitive character \(\psi\) of order \(6\) modulo \(9\) is the lift of \(\chi_{-3}\) to modulus \(9\) ([[character-order-subgroup]]), and the two are the same function on the integers.

Principal characters. Lifting \(\mathbf 1_1\) to modulus \(6\) gives \(\mathbf 1_6\): \(\mathbf 1_6(n)=1\) if and only if \(\gcd(n,6)=1\).

Products of different moduli. Lifting \(\chi_{-3}\) (modulus \(3\)) and \(\chi_{-4}\) (modulus \(4\)) to modulus \(12\) and multiplying gives the unique primitive character modulo \(12\) (see the table in [[primitive-character-conductor]]). In the same way, let \(\xi\) be a primitive character of conductor \(f\) and \(d\) an odd prime not dividing \(f\). Then \((\cdot/d)\) is a primitive character of conductor \(d\), and the product \(\xi\,(\cdot/d)\) (modulo \(fd\)) is primitive of conductor \(fd\).

## Role in this problem

The main line changes the modulus in both directions. Upwards: in Corollary 3 of the [[one-sided-criterion]], a character \(\chi\) modulo \(N\) is replaced by the character \(\psi\) modulo \(q_0=18480N\) that it induces; for \(\rho\ne1\), \(L(\rho,\psi)=L(\rho,\chi)\prod_{p\mid q_0}(1-\chi(p)p^{-\rho})\) ([[l-function-imprimitive-factors]]), so a zero of \(L(s,\chi)\) is a zero of \(L(s,\psi)\), which Theorem 1 excludes. Lifting is injective, so \(\chi\ne\mathbf 1_N\) exactly when \(\psi\ne\mathbf 1_{q_0}\), and the exception at the pole is the same on both sides. Downwards: in the passage to the critical line (Lemma 4 of [[endgame-reduction]]) and in the count of bad primes (proof of Theorem 2 of [[choice-of-d]], where the twist \(\xi\chi_d\) modulo \(Nd\) is induced by \(\psi\chi_d\), \(\psi\) the primitive character inducing \(\xi\)), characters are replaced by the primitive characters inducing them. When the two moduli have the same prime factors the two characters are the same function and no Euler factor appears; the Lean proof of Theorem 3 of [[existence-of-data]] uses this for the real characters modulo \(M_0^k\), which are induced from modulus \(M_0^2\).

## Common pitfalls

Induction goes from smaller moduli to larger ones. Every character is induced by a unique primitive character, while one primitive character induces characters of infinitely many moduli. Lifting may create new zero values and hence a difference of Euler factors between the \(L\)-functions; these factors vanish only on \(\operatorname{Re}s=0\) and do not affect the critical strip ([[l-function-imprimitive-factors]]).

## Sources

- Davenport 2000: induced and primitive characters.
- Montgomery–Vaughan 2007: the conductor of a product of characters.
- Lean, commit `72fead10`: Mathlib's `DirichletCharacter.changeLevel` and `DirichletCharacter.LFunction_changeLevel`, used in `New.grh` (`New/Reduction/OneSidedBound.lean`) and in `New.zero_density_quadTwist` (`Lib/Analytic/QuadraticTwist.lean`); `New.exists_regularL_eq_of_sq_eq_one` in `Lib/Analytic/Primes.lean`.
