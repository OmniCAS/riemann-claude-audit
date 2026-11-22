## Definition

Let \(\chi\) be a [[dirichlet-character|Dirichlet character]] modulo \(N\) and \(d\mid N\). \(\chi\) **factors through \(d\)** if there is a character \(\chi'\) modulo \(d\) with \(\chi(n)=\chi'(n)\) for all \(\gcd(n,N)=1\), that is, if \(\chi\) is [[induced-character|induced]] by \(\chi'\). Since the reduction map \((\mathbb Z/N)^\times\to(\mathbb Z/d)^\times\) is surjective, this is equivalent to

\[
\chi(n)=1\quad\text{for all } n\equiv1\pmod d,\ \gcd(n,N)=1 ,
\]

and then \(\chi'\) is unique. The **conductor** \(f(\chi)\) of \(\chi\) is the least \(d\) through which \(\chi\) factors. If \(f(\chi)=N\), \(\chi\) is a **primitive character**.

**Basic facts.**

1. The set of \(d\) through which \(\chi\) factors is closed under greatest common divisors (by the Chinese remainder theorem, a unit \(n\equiv1\pmod{\gcd(d_1,d_2)}\) is a product of units \(\equiv1\pmod{d_1}\) and \(\equiv1\pmod{d_2}\)). Hence \(f(\chi)\) divides every such \(d\); in particular \(f(\chi)\mid N\).
2. There is a unique character \(\chi^*\) modulo \(f(\chi)\) inducing \(\chi\), and it is primitive. It is called the primitive character inducing \(\chi\).
3. \(f(\chi)=1\) if and only if \(\chi=\mathbf 1_N\); the only trivial primitive character is the character \(\mathbf 1_1\) modulo 1.
4. \(f(\bar\chi)=f(\chi)\), so the conjugate of a primitive character is primitive; \(f(\chi^j)\mid f(\chi)\).
5. If \(\chi_1,\chi_2\) are primitive with coprime conductors \(f_1,f_2\), then \(\chi_1\chi_2\) (as a character modulo \(f_1f_2\)) is primitive of conductor \(f_1f_2\).
6. There are \(\sum_{d\mid N}\mu(N/d)\varphi(d)\) primitive characters modulo \(N\). This number is multiplicative: \(p-2\) at a prime \(p\), \(p^{k-2}(p-1)^2\) at \(p^k\) with \(k\ge2\); in particular there are none for \(N\equiv2\pmod4\).
7. **Local decomposition.** By the Chinese remainder theorem, \(\chi=\prod_{p^k\Vert N}\chi_p\) with \(\chi_p\) a character modulo \(p^k\); \(\chi\) is primitive if and only if every \(\chi_p\) is, and \(f(\chi)=\prod_pf(\chi_p)\). So the prime factors of the conductor are exactly the \(p\) with \(\chi_p\) non-trivial, in agreement with “the prime factors of the conductor are the ramified primes”.

In Mathlib, `conductor χ` is defined as the infimum of `conductorSet χ`, `IsPrimitive χ` as `conductor χ = n`; `primitiveCharacter χ` is the character modulo the conductor, `changeLevel_primitiveCharacter` says that it induces \(\chi\), and `conductor_inv` is fact 4.

## Intuition

The conductor is the “true” modulus of a character: the least period of \(\chi\) on the integers prime to \(N\). The prime factors of \(N\) that do not divide the conductor only make \(\chi\) vanish at a few more integers and carry no information. On the side of abelian fields, the prime factors of the conductor are exactly the primes that ramify in the field belonging to \(\chi\) ([[abelian-fields-and-characters]]). The good properties of L-functions (the functional equation, the symmetry of the zeros about \(\operatorname{Re}s=\tfrac12\)) hold only for primitive characters, so the primitive characters are the real mathematical objects.

## Examples

**Modulo 8.** The four characters (see the table in [[dirichlet-character]]) have conductors \(1,4,8,8\). \(\chi_{-4}\) equals 1 on \(n\equiv1\pmod4\) (`i.e`. \(1,5\)), so it factors through 4; it does not factor through 2, since \(3\equiv1\pmod2\) but \(\chi_{-4}(3)=-1\). \(\chi_8(5)=-1\) while \(5\equiv1\pmod4\), so \(\chi_8\) does not factor through 4 and has conductor 8. Two are primitive, and the formula gives \(\varphi(8)-\varphi(4)=4-2=2\).

**Modulo 12.** \((\mathbb Z/12)^\times=\{1,5,7,11\}\); the values of the four characters at \(1,5,7,11\):

| character | 1 | 5 | 7 | 11 | conductor |
|---|---|---|---|---|---|
| \(\mathbf 1_{12}\) | 1 | 1 | 1 | 1 | 1 |
| lift of \(\chi_{-3}\) | 1 | \(-1\) | 1 | \(-1\) | 3 |
| lift of \(\chi_{-4}\) | 1 | 1 | \(-1\) | \(-1\) | 4 |
| their product | 1 | \(-1\) | \(-1\) | 1 | 12 |

The formula gives \(\varphi(12)-\varphi(6)-\varphi(4)+\varphi(2)=4-2-2+1=1\) primitive character, the last row (fact 5: the conductors 3 and 4 are coprime). It is 1 at \(11\equiv-1\), so it is even; it belongs to the real quadratic field \(\mathbb Q(\sqrt3)\) (discriminant 12).

**Modulo 6.** \(\varphi(6)-\varphi(3)-\varphi(2)+\varphi(1)=2-2-1+1=0\): the non-trivial character modulo 6 is the lift of \(\chi_{-3}\), which is not primitive.

For \(q\le30\) the number of primitive characters agrees with the formula in every case; see the [Computations section](#/computations?at=functional-equations).

## Role in this problem

- **The deep statement is only about primitive characters.** (ZF) asserts \(L(s,\psi)\neq0\) on \(\operatorname{Re}s>\tfrac12\) for every primitive \(\psi\) ([[zf-statement]]), and \(\chi\mapsto\chi^*\) carries it to all characters ([[zf-implies-zf-star]], [[l-function-imprimitive-factors]]). The development records a primitive character as a structure `PChar`: a modulus \(N\), a character modulo \(N\) and a proof that it is primitive ([[primitive-character-pair]]) {{status:code-review}}.
- **The endgame.** This site's certified `RHAudit.prim_zero` moves a zero in the strip to `χ.primitiveCharacter`, and `RHAudit.prim_reflect` uses `conductor_inv` to know that \(\psi^{-1}\) is primitive too, so that the functional equation applies to it ([[critical-line-primitive]], [[critical-line-all]]) {{status:certified}}. The final statement (S4) takes `χ.IsPrimitive` as a hypothesis directly ([[final-statement-critical-line-primitive]]).
- **The cyclotomic level.** \(K_\psi\) consists of the primitive characters inducing the powers of \(\psi\); the conductor of a power can be smaller ([[character-order-subgroup]], [[cyclotomic-level]]).
- **Constructing host fields.** §9.4 of the main-line paper says that the size lemmas of the host construction reduce to a few classical facts, among them “the primitive character inducing a given character is unique” and “the conductor of a product of primitive characters of coprime conductors” (facts 2 and 5 above); this is the main-line paper's reconstruction of the archive {{status:unverified}}. Changing the level does not change the inducing primitive character, which lets box estimates pass between levels ([[level-change]]) {{status:paper}}.

## Common pitfalls

- **Primitive is not the same as non-trivial.** \(\mathbf 1_1\) is primitive; \(\mathbf 1_N\) for \(N>1\) is not. The condition “\(\chi\neq1\) or \(s\neq1\)” in (S2) concerns the trivial character of every modulus.
- **When the conductor has fewer prime factors than the modulus, the two characters differ on \(\mathbb Z\).** For instance the “lift of \(\chi_{-3}\)” modulo 12 vanishes at \(n=4\), while \(\chi_{-3}(4)=1\).

## Sources

- Davenport 2000 (*Multiplicative Number Theory*): primitive characters and the conductor.
- Montgomery–Vaughan 2007 (*Multiplicative Number Theory I*): the number of primitive characters and properties of the conductor.
- Mathlib (pinned version, tag v4.33.1): `Mathlib/NumberTheory/DirichletCharacter/Basic.lean` (`FactorsThrough`, `conductorSet`, `conductor`, `IsPrimitive`, `primitiveCharacter`, `changeLevel_primitiveCharacter`, `primitiveCharacter_isPrimitive`, `eq_one_iff_conductor_eq_one`, `conductor_inv`, `conductor_pow_dvd`, `primitive_mul`).
- Main-line paper (paper-adriazola-route) §9.4 (the classical facts used by the host construction).
- Archive: `src/Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/PrimePairSizeCondition.lean` (`PChar`, `PChar.of`).
- This repository: `lean/Solution/Endgame.lean` (`RHAudit.prim_zero`, `RHAudit.prim_reflect`), `lean/comparator/endgame.json`.
