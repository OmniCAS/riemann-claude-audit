## Content

Mathlib's functions are total: they take a conventional value even where classical mathematics leaves them undefined ([[mathlib-junk-values]]). If a formal statement takes values at such points, its meaning depends on the convention. This page goes through the boundary cases met by the four final statements (S1)–(S4). The conclusion: conventional values occur only at two places, both at \(s=1\); one is excluded by a condition of the statement, and the other is non-zero, which makes its condition redundant. The other boundary cases are cases of classical mathematics itself, and the statements treat them as the classical statements do.

| Boundary case | Occurs in | How it is handled | Effect on the meaning |
|---|---|---|---|
| the conventional value of \(\zeta\) at the pole \(s=1\) | (S1) | excluded by \(s\neq1\); the value \((\gamma-\log4\pi)/2\neq0\), so the conclusion is the same either way | none |
| the conventional value of the principal character's \(L\)-function at \(s=1\) | (S2) | excluded by "\(\chi\neq1\) or \(s\neq1\)" | none |
| modulus \(N=0\) | (S2)–(S4) | excluded by the instance argument `NeZero N` | none |
| modulus \(N=1\) | (S2)–(S4) | the only character is principal and its \(L\)-function is `riemannZeta` | the statements include \(\zeta\) |
| imprimitive characters | (S2), (S3) | the extra Euler factors vanish only on \(\operatorname{Re}s=0\) | (S3) and (S4) are equivalent |
| zeros of even characters at \(s=0\) | (S3) | the open strip does not contain \(\operatorname{Re}s=0\) | as in the classical statement |
| trivial zeros | (S1) | written \(\neg\exists n\in\mathbb N,\ s=-2(n+1)\), that is \(-2,-4,\dots\) | as in the classical statement |
| the constant \(\tfrac12\) | all | `s.re` has type \(\mathbb R\), so `1 / 2` is the real number \(0.5\) | none |

### \(\zeta(1)\)

Mathlib defines \(\zeta\) as the completed zeta function divided by \(\Gamma_{\mathbb R}\); its value at \(s=1\) is the limit of \(\zeta(s)-\frac{1}{(s-1)\Gamma_{\mathbb R}(s)}\) as \(s\to1\), which Mathlib proves to be \((\gamma-\log4\pi)/2\) and non-zero (derivation in [[mathlib-junk-values]]). It is not the constant term \(\gamma\) of the Laurent expansion. (S1) says \(s\neq1\), so the statement does not depend on this value; even without it, \(s=1\) would not satisfy the hypothesis \(\zeta(s)=0\).

### The principal character and \(s=1\)

For the principal character \(\mathbf 1_N\) modulo \(N\), \(L(s,\mathbf 1_N)=\zeta(s)\prod_{p\mid N}(1-p^{-s})\) for \(s\neq1\); Mathlib states this only for \(s\neq1\), and the value at \(s=1\) is a convention. (S2) excludes exactly that point by "\(\chi\neq1\) or \(s\neq1\)". For non-principal characters \(s=1\) stays in; \(L(1,\chi)\neq0\) is a classical theorem, also proved in Mathlib, and the proof of (S2) in the formalisation uses exactly this theorem for the case \(s=1\) ([[final-statement-nonvanishing]]). (S3) and (S4) look only at the open strip \(0<\operatorname{Re}s<1\), which does not contain \(s=1\).

### Moduli and characters

`NeZero N` makes the modulus run over the positive integers; `ZMod 0` is \(\mathbb Z\), over which a sum makes no sense, and Mathlib's \(L\)-function requires \(N\ge1\) in the first place ([[mathlib-dirichlet-l-function]]). The only character modulo \(1\) is principal, and Mathlib proves that its \(L\)-function equals `riemannZeta` at every point (including \(s=1\)); it is primitive, so (S2) and (S4) both include the case of \(\zeta\). `DirichletCharacter ℂ N` is zero on the classes not prime to \(N\), as in the textbooks. The \(L\)-function of an imprimitive character does not restore the missing Euler factors, which is why (S3) looks only at the open strip ([[final-statement-critical-line-all]]).

## Example

Compare the conventional value with the classical expansion near \(s=1\). At \(s=1.001\): \(\zeta(s)\approx1000.5772\); subtracting \(\frac{1}{(s-1)\Gamma_{\mathbb R}(s)}\) leaves about \(-0.9774\), which tends to \(-0.9769\) as \(s\to1\), not to \(\gamma\approx0.5772\): the two differ by \(\tfrac{\gamma+\log4\pi}{2}\approx1.5541\), which comes from the first-order term of \(1/\Gamma_{\mathbb R}(s)\) at \(s=1\). Whatever this number is, (S1) does not change, since \(s=1\) is excluded.

Next, the principal character modulo \(2\): \(L(s,\chi_0)=(1-2^{-s})\zeta(s)\). The factor \(1-2^{-s}\) vanishes at \(s=2\pi ik/\log2\), that is \(0,\ \pm9.0647\,i,\ \pm18.1294\,i,\dots\), all on \(\operatorname{Re}s=0\). These points are not in the open strip, and (S3) says nothing about them; on \(\operatorname{Re}s>\tfrac12\), \(|2^{-s}|<1\) and the factor does not vanish, so (S2) for \(\chi_0\) is (S2) for \(\zeta\).

## Role in this problem

This is the answer, for the four statements explained in this book, to the question "are conventional values touched?" of [[statement-faithfulness]]: conventional values occur only at the two places at \(s=1\), and the conditions of the statements make them irrelevant. So the mathematical meaning of the final statements is the classical Riemann Hypothesis and the Generalized Riemann Hypothesis for Dirichlet \(L\)-functions.

## Sources

- Lean, compared at commit `72fead10`: `Statements.lean`; `New/Reduction/OneSidedBound.lean` (`New.grh` treats \(s=1\) with `DirichletCharacter.LFunction_ne_zero_of_one_le_re`).
- Mathlib at the pinned commit `56a005855ea17e0b0958f73ec801ae140b0a1679`: `Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean` (`riemannZeta_one`, `riemannZeta_one_ne_zero`); `Mathlib/NumberTheory/LSeries/RiemannZeta.lean` (`riemannZeta`, `riemannZeta_neg_two_mul_nat_add_one`); `Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` (`LFunction_modOne_eq`, `LFunctionTrivChar_eq_mul_riemannZeta`, `LFunction_changeLevel`); `Mathlib/NumberTheory/LSeries/Nonvanishing.lean` (`LFunction_apply_one_ne_zero`, `LFunction_ne_zero_of_one_le_re`).
- Liu, *The Rhythm of Primes*, §1.1 (page 3: why \(s\neq1\) appears, and the zeros with \(\operatorname{Re}s\le0\)).
- Davenport 2000: induced characters and Euler factors. Numbers computed in double precision.
