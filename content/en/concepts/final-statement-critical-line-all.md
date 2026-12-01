## Statement

The fourth and fifth final theorems are

```lean
theorem LFunction_eq_zero_re : DirichletLZerosOnLine := New.zeros_on_line New.grh

theorem LFunction_eq_zero_re_of_isPrimitive : PrimitiveDirichletLZerosOnLine :=
  fun N _ χ _ ↦ LFunction_eq_zero_re N χ
```

Their types are defined in `Statements.lean`:

```lean
def DirichletLZerosOnLine : Prop :=
  ∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N) (s : ℂ),
    0 < s.re → s.re < 1 → DirichletCharacter.LFunction χ s = 0 → s.re = 1 / 2

def PrimitiveDirichletLZerosOnLine : Prop :=
  ∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N), χ.IsPrimitive →
    ∀ s : ℂ, 0 < s.re → s.re < 1 → DirichletCharacter.LFunction χ s = 0 → s.re = 1 / 2
```

Read as mathematics:

(S3) For every \(N\ge1\), every Dirichlet character \(\chi\) modulo \(N\) (primitive or not) and every \(s\): if \(0<\operatorname{Re}s<1\) and \(L(s,\chi)=0\), then \(\operatorname{Re}s=\tfrac12\).

(S4) The same statement, for primitive \(\chi\) only.

(S4) is the textbook form of the [[grh-dirichlet|Generalized Riemann Hypothesis]] for Dirichlet \(L\)-functions: for a primitive character the non-trivial zeros are exactly the zeros in the open strip \(0<\operatorname{Re}s<1\). Quantifiers, characters and \(L\)-functions are read as in [[final-statement-nonvanishing]].

### The definition of primitive

Mathlib defines `χ.IsPrimitive` as `conductor χ = N`: the conductor, the least \(d\mid N\) through which \(\chi\) factors via \(\mathbb Z/d\mathbb Z\), equals the modulus. This agrees with the classical definition. The character modulo \(1\) has conductor \(1\) and is primitive, so for \(N=1\) (S4) says that the zeros of \(\zeta\) in the open strip lie on the line; the principal character modulo \(N>1\) is not primitive.

### Why "zeros in the open strip"

Since (S3) quantifies over all characters, it cannot say "non-trivial zeros". If \(\chi\) modulo \(N\) is induced by the primitive character \(\chi^*\), then for \(s\neq1\)
\[
L(s,\chi)=L(s,\chi^*)\prod_{p\mid N}\bigl(1-\chi^*(p)p^{-s}\bigr),
\]
and the extra Euler factors have infinitely many zeros on the line \(\operatorname{Re}s=0\), which are neither trivial nor on the critical line. Speaking of zeros in the open strip excludes exactly these: for \(\operatorname{Re}s\neq0\), \(|\chi^*(p)p^{-s}|=p^{-\operatorname{Re}s}\neq1\) (when \(\chi^*(p)\neq0\)), so the factors do not vanish, and \(L(s,\chi)\) and \(L(s,\chi^*)\) have the same zeros in the open strip. The open strip also excludes another kind of zero: \(L(0,\chi)=0\) for every non-principal even character.

Hence (S3) and (S4) are equivalent. (S4) is a special case of (S3); conversely, the zeros of \(\chi\) in the open strip are those of \(\chi^*\), to which (S4) applies. Neither is stronger than the other.

## Example

There are \(\varphi(12)=4\) characters modulo \(12\): the principal one (conductor \(1\)), the one induced by \(\chi_{-4}\) (conductor \(4\)), the one induced by \(\chi_{-3}\) (conductor \(3\)), and \(\chi_{12}=\chi_{-4}\chi_{-3}\), which takes the values \(1,-1,-1,1\) on \(n\equiv1,5,7,11\pmod{12}\) and has conductor \(12\). So for \(N=12\), (S4) concerns only \(\chi_{12}\) while (S3) concerns all four; the zeros in the open strip of the other three are those of \(\zeta\), \(L(s,\chi_{-4})\) and \(L(s,\chi_{-3})\), already covered by (S4) for \(N=1,4,3\).

Now take the character \(\chi\) modulo \(12\) induced by \(\chi_{-4}\). Since \(\chi_{-4}(3)=-1\),
\[
L(s,\chi)=L(s,\chi_{-4})\,(1+3^{-s}).
\]
The factor \(1+3^{-s}\) vanishes at \(s=(2k+1)\pi i/\log3\), the closest to the real axis being \(s\approx\pm2.8596\,i\). They lie on \(\operatorname{Re}s=0\), outside the open strip, and (S3) says nothing about them; the zeros in the open strip are those of \(L(s,\chi_{-4})\), the first at about \(\tfrac12+6.0209\,i\). Had (S3) been written as "apart from the trivial zeros, all zeros lie on the critical line", \(2.8596\,i\) would be a counterexample.

## Role in this problem

The proof term `New.zeros_on_line New.grh` of (S3) is the (S3) part of Theorem 1 in [[endgame-reduction]]: a zero \(s\) in the open strip gives, by the functional equation, a zero of \(\bar\chi\) at \(1-s\) (Proposition 6 there; an imprimitive character is first replaced by the primitive one inducing it), and (S2) rules out \(\operatorname{Re}s>\tfrac12\) and \(\operatorname{Re}(1-s)>\tfrac12\), so \(\operatorname{Re}s=\tfrac12\). The proof term of (S4) does not use the functional equation again: it drops the hypothesis of primitivity and applies (S3).

The text of both statements is that of the definitions of the same names in the original archive; for that text the community gave a machine proof that (S4) is equivalent to an independently written GRH statement, see [[community-checks]].

## Sources

- Lean, compared at commit `72fead10`: `Main.lean` (`LFunction_eq_zero_re`, `LFunction_eq_zero_re_of_isPrimitive`); `Statements.lean` (`DirichletLZerosOnLine`, `PrimitiveDirichletLZerosOnLine`); `New/Main.lean` (`New.zeros_on_line`); `Lib/Analytic/ZeroSymmetry.lean` (`New.gammaFactor_eq_zero_or_LFunction_one_sub_eq_zero`).
- Mathlib at the pinned commit `56a005855ea17e0b0958f73ec801ae140b0a1679`: `Mathlib/NumberTheory/DirichletCharacter/Basic.lean` (`DirichletCharacter.IsPrimitive`, `DirichletCharacter.conductor`); `Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` (`LFunction_changeLevel`).
- Liu, *The Rhythm of Primes*, §1.1 (page 3, Theorem 1.2 (a) and statements (3), (4)), Theorem 9.8 (page 38).
- Davenport 2000: primitive characters, conductors, induced characters and Euler factors. Numbers computed in double precision.
