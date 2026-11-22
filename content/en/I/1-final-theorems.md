# The five final theorems

## The code

The development ends in five lines of `src/Main.lean` {{code-review}}:

```lean
theorem riemannHypothesis : RiemannHypothesis := rhOfAll
theorem riemannZeta_eq_zero_re : RiemannZetaZerosOnLine := rhOfAll
theorem LFunction_ne_zero_of_half_lt_re : DirichletLNonvanishingRightOfHalf := allChi
theorem LFunction_eq_zero_re : DirichletLZerosOnLine := claimAll.2.1
theorem LFunction_eq_zero_re_of_isPrimitive : PrimitiveDirichletLZerosOnLine := critAll
```

`Main.lean` imports only `Statements` and `Supplements.Kernels.MainTheoremsAll`, has no `open` and no namespace. `Statements.lean` imports only Mathlib and defines the propositions named by the last four types {{code-review}}.

## What they say

| Theorem | Statement |
|---|---|
| `riemannHypothesis` | Mathlib's `RiemannHypothesis` |
| `riemannZeta_eq_zero_re` | The same proposition, written out |
| `LFunction_ne_zero_of_half_lt_re` | For every $N\ge1$ and every Dirichlet character $\chi$ modulo $N$ (not necessarily primitive): $\operatorname{Re}s>\tfrac12$ and ($\chi\neq1$ or $s\neq1$) ⇒ $L(s,\chi)\neq0$ |
| `LFunction_eq_zero_re` | For every Dirichlet character: $0<\operatorname{Re}s<1$ and $L(s,\chi)=0$ ⇒ $\operatorname{Re}s=\tfrac12$ |
| `LFunction_eq_zero_re_of_isPrimitive` | The same, for primitive characters |

The first two are the same proposition, so the five theorems have four distinct statements, written (S1)–(S4) below {{code-review}}. Mathlib's `RiemannHypothesis` reads

$$\forall s\in\mathbb C:\quad \zeta(s)=0,\ \ s\notin\{-2,-4,-6,\dots\},\ \ s\neq1\ \Longrightarrow\ \operatorname{Re}s=\tfrac12 .$$

## No name has been swapped

In `Main.lean`, `RiemannHypothesis` resolves to Mathlib's `_root_.RiemannHypothesis`. No declaration, `export`, `notation`, `macro` or `syntax` anywhere in the library introduces an identifier of the same name: there are 0 uses of `syntax`, 0 top-level `notation` or `infix`, and the 32 uses of `export` concern none of these names; a module declaring a constant of the same name again would make the import fail {{code-review}}. Likewise `riemannZeta`, `DirichletCharacter` and `DirichletCharacter.LFunction` are neither redefined nor aliased {{code-review}}.

## Conventions

- **The value of ζ at $s=1$.** Mathlib gives ζ a non-zero conventional value at the pole $s=1$ (the reconstruction gives it as $(\gamma-\log4\pi)/2$), so the condition $s\neq1$ in (S1) is harmless, in fact redundant {{code-review}}.
- **$N=1$.** The L-function of the unique character modulo 1 is ζ {{code-review}}.
- **Imprimitive characters.** For χ modulo $N$ induced by the primitive character $\chi^*$, $L(s,\chi)=L(s,\chi^*)\prod_{p\mid N}\bigl(1-\chi^*(p)p^{-s}\bigr)$. The extra Euler factors vanish only on $\operatorname{Re}s=0$, so the critical-line statement for all characters is neither weaker nor stronger {{code-review}}.
- **Trivial characters.** For $N>1$ the L-function of the trivial character is $\zeta(s)\prod_{p\mid N}(1-p^{-s})$; the condition "$\chi\neq1$ or $s\neq1$" excludes only the pole {{code-review}}.

## Scope

The statements cover RH and GRH for Dirichlet L-functions; they do not include Dedekind ζ, Hecke L-functions or general automorphic L-functions {{code-review}}.

## Machine comparison of the statements

"The statements are the standard ones" is settled mechanically by comparator: the standard statements are written in an environment that contains only Mathlib and compared constant by constant with the development. The MIT verification record reports that `--compare` of two independent checkers (con-leche and con-ron) accepts, and that the statement comparison and the axiom check of `lake comparator` passed in one run while its kernel stage was still running {{third-party}}. We wrote a ready-to-run configuration for the whole development (`lean/comparator/full-development.json`, with the statements copied verbatim from the archive's `Statements.lean` and `Main.lean`) but did not run it: it needs about 100 GB of memory and a complete build {{not-verified}}.
