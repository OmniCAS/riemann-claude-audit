## Definition

Let \(M\mid N\) and let \(\chi'\) be a [[dirichlet-character|Dirichlet character]] modulo \(M\). The **character modulo \(N\) induced by \(\chi'\)** (one also says: \(\chi'\) lifted to modulus \(N\), a change of modulus) is the composite \((\mathbb Z/N)^\times\to(\mathbb Z/M)^\times\xrightarrow{\chi'}\mathbb C^\times\); as a function on \(\mathbb Z\):

\[
\chi(n)=\begin{cases}\chi'(n), & \gcd(n,N)=1,\\ 0, & \gcd(n,N)>1.\end{cases}
\]

So \(\chi\) and \(\chi'\) differ exactly at the integers \(n\) that are prime to \(M\) but divisible by a prime \(p\) dividing \(N\) and not \(M\); there \(\chi'(n)\neq0=\chi(n)\). In particular, if \(M\) and \(N\) have the same prime factors, then \(\chi=\chi'\) as functions on \(\mathbb Z\).

**Properties.**

- Lifting is a group homomorphism and is injective: distinct \(\chi'\) stay distinct (the reduction map is surjective). The trivial character lifts to the trivial character, and conversely only the trivial character lifts to it: \(\chi'\) lifts to \(\mathbf 1_N\) if and only if \(\chi'=\mathbf 1_M\).
- Lifts compose: for \(M\mid M'\mid N\), lifting to \(M'\) and then to \(N\) is the same as lifting directly to \(N\).
- Lifting changes neither the [[primitive-character-conductor|conductor]] nor the inducing primitive character, nor the [[character-parity|parity]].
- Every character \(\chi\) modulo \(N\) is induced by a unique primitive character \(\chi^*\) (modulo \(f(\chi)\)).
- Multiplying characters of different moduli: for \(\chi_1\) modulo \(N_1\) and \(\chi_2\) modulo \(N_2\), lift both to \(\operatorname{lcm}(N_1,N_2)\) and multiply; the primitive character of the product depends only on \(\chi_1^*,\chi_2^*\).

In Mathlib the lift is `changeLevel (hm : n ∣ m) : DirichletCharacter R n →* DirichletCharacter R m`, with `changeLevel_eq_one_iff`, `changeLevel_trans`, `conductor_changeLevel`, `primitiveCharacter_changeLevel_apply`; `FactorsThrough χ d` says that \(\chi\) is the lift of a character modulo \(d\).

## Intuition

Changing the modulus is bookkeeping: the extra primes \(p\mid N\), \(p\nmid M\) are declared “forbidden”, and \(\chi\) vanishes on their multiples. All the mathematical information is in the primitive character; one primitive character has many copies at different moduli, which differ from each other by finitely many Euler factors ([[l-function-imprimitive-factors]]).

## Examples

**From modulus 3 to modulus 15.** \(\chi_{-3}(n)=1,-1,0\) for \(n\equiv1,2,0\pmod3\). Lifted to modulus 15, its values on \((\mathbb Z/15)^\times=\{1,2,4,7,8,11,13,14\}\) are
\[
1,\ -1,\ 1,\ 1,\ -1,\ -1,\ 1,\ -1,
\]
the same as those of \(\chi_{-3}\); the only differences are at multiples of 5: for instance \(\chi_{-3}(5)=\chi_{-3}(2)=-1\), while the lifted character is 0 at 5.

**From modulus 4 to modulus 8.** \(\chi_4\) lifts to the character \(\chi_{-4}\) modulo 8 (see the table in [[dirichlet-character]]). The only prime factor of 4 and of 8 is 2, so the two are the same function on \(\mathbb Z\) and have the same L-function.

**The trivial character.** \(\mathbf 1_1\) lifted to modulus 6 is \(\mathbf 1_6\): \(\mathbf 1_6(n)=1\) if and only if \(\gcd(n,6)=1\).

**The lift of a power.** The cube \(\psi^3\) of the primitive character \(\psi\) of order 6 modulo 9 is \(\chi_{-3}\) lifted to modulus 9 ([[character-order-subgroup]]). 3 and 9 have the same prime factors, so \(\psi^3\) and \(\chi_{-3}\) are the same function on \(\mathbb Z\), but in Mathlib the first is a `DirichletCharacter ℂ 9` and the second a `DirichletCharacter ℂ 3`.

**Products of different moduli.** Lifting \(\chi_{-3}\) (modulus 3) and \(\chi_{-4}\) (modulus 4) to modulus 12 and multiplying gives the unique primitive character modulo 12 (see the table in [[primitive-character-conductor]]): when the conductors are coprime, the conductor of the product is the product of the conductors. Likewise, if a prime \(q\) does not divide the conductor \(f\) of a primitive \(\xi\), the twist \(\xi\cdot(\cdot/q)\) has conductor \(fq\); this is why the conductors of the twists coming from a host contain \(q\) and \(d\).

## Role in this problem

- **From primitive to all characters.** If \(\chi\neq\mathbf 1_N\), then the inducing \(\chi^*\neq\mathbf 1_1\), because lifting is injective. This is needed: (ZF) excludes only \(s=1\) for the trivial primitive character, while the condition in (S2) is “\(\chi\neq1\) or \(s\neq1\)”, and the two exceptions must match ([[zf-implies-zf-star]], [[final-statement-nonvanishing]]). The archive's `UpperTheory.Top.imprimitive` does this step {{status:code-review}}; this site's certified `RHAudit.prim_zero` uses `changeLevel_primitiveCharacter` to move a zero in the strip from any character to its primitive character ([[critical-line-all]]) {{status:certified}}.
- **Mathlib's Euler factor relation** `LFunction_changeLevel` is stated for the lift `changeLevel hMN χ` under the hypothesis “\(\chi\neq1\) or \(s\neq1\)”, which excludes the conventional value of the trivial character at the pole ([[l-function-imprimitive-factors]]).
- **Twists.** The characters coming from host fields are products \(\xi(a)(a/q)^i(a/d)^j\) whose three factors have different moduli, all lifted to a common modulus \(N\) ([[twists-zero-free-boxes]]). The archive writes them as `χ (a : ZMod ψ.N) * ((jacobiSym (a : ℤ) q : ℤ) : ℂ) ^ (i : ℕ) * ((jacobiSym (a : ℤ) d : ℤ) : ℂ) ^ (j : ℕ)` (`TwistAny.lean`) {{status:code-review}}. Changing the level does not change the inducing primitive character ([[level-change]]) {{status:paper}}.
- **The cyclotomic level.** Powers of \(\psi\) can be lifts of characters of smaller modulus, so the level uses the primitive characters inducing them ([[cyclotomic-level]]).

## Common pitfalls

- **The direction of “induced”.** Inducing goes from a smaller modulus to a larger one; every character is induced by a unique primitive character, but one primitive character induces characters at infinitely many moduli.
\(- **A\) lift can acquire new zero values, and hence differ by Euler factors.** This affects only zeros on \(\operatorname{Re}s=0\), not the critical strip ([[l-function-imprimitive-factors]]).

## Sources

- Davenport 2000 (*Multiplicative Number Theory*): induced and primitive characters.
- Mathlib (pinned version, tag v4.33.1): `Mathlib/NumberTheory/DirichletCharacter/Basic.lean` (`changeLevel`, `changeLevel_eq_one_iff`, `changeLevel_trans`, `FactorsThrough`, `conductor_changeLevel`, `primitiveCharacter_changeLevel_apply`, `primitive_mul`); `Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` (`LFunction_changeLevel`).
- Archive: `src/Development/AutomorphicArithmetic/CharacterBoxes/Imprimitive.lean` (`UpperTheory.Top.imprimitive`); `src/Development/AutomorphicArithmetic/CharacterBoxes/TwistAny.lean` (how the twists are written).
- This repository: `lean/Solution/Endgame.lean` (`RHAudit.prim_zero`), `lean/comparator/endgame.json`.
