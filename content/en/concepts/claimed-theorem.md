## Statement

Let \(\zeta\) be the [[riemann-zeta-function|Riemann zeta function]] and \(L(s,\chi)\) the analytic continuation of the [[dirichlet-l-function|L-function]] of a Dirichlet character \(\chi\). It is defined for every character, primitive or not, and equals \(\sum_{n\ge1}\chi(n)n^{-s}\) on \(\operatorname{Re}s>1\). The development claims to prove the following three statements.

(RH) For every complex \(s\): if \(\zeta(s)=0\), \(s\notin\{-2,-4,-6,\dots\}\) and \(s\neq1\), then \(\operatorname{Re}s=\tfrac12\).

\((\mathrm{GRH}_{>})\) For every \(N\ge1\), every Dirichlet character \(\chi\) modulo \(N\) and every \(s\) with \(\operatorname{Re}s>\tfrac12\): if \(\chi\) is not the trivial character or \(s\neq1\), then \(L(s,\chi)\neq0\).

(GRH) For every \(N\ge1\) and every Dirichlet character \(\chi\) modulo \(N\): if \(L(s,\chi)=0\) and \(0<\operatorname{Re}s<1\), then \(\operatorname{Re}s=\tfrac12\). The same statement restricted to primitive characters is listed separately.

(RH) is the [[riemann-hypothesis|Riemann Hypothesis]]; \((\mathrm{GRH}_{>})\) and (GRH) are two forms of the [[grh-dirichlet|Generalised Riemann Hypothesis for Dirichlet L-functions]], and the former is literally the half-plane statement \((\mathrm{ZF}\ast)\). The conditions “\(s\neq1\)” and “\(\chi\) non-trivial or \(s\neq1\)” only exclude the pole at \(s=1\) of the L-function of a trivial character.

### Correspondence with the five final theorems

The exit of the archive is the five theorems of `src/Main.lean`, in the root namespace. Their proof terms are `allChi`, `rhOfAll`, `critAll` and `claimAll` in `src/Supplements/Kernels/MainTheorems.lean`; these four all come from one theorem, `UpperTheory.FinalTheorems.everyCharacter`, at line 10 of `src/Development/AutomorphicArithmetic/CharacterBoxes/MainConclusion.lean`. Its type is the proposition `UpperTheory.EveryCharacter`, defined in `EveryCharacter.lean` in the same directory, which is literally \((\mathrm{GRH}_{>})\).

| Label | Lean theorem | Mathematical content | Read in detail |
|---|---|---|---|
| (S1) | `riemannHypothesis` | (RH), Mathlib's `RiemannHypothesis` | [[final-statement-rh]] |
| (S1′) | `riemannZeta_eq_zero_re` | (RH), written out | [[final-statement-rh]] |
| (S2) | `LFunction_ne_zero_of_half_lt_re` | \((\mathrm{GRH}_{>})\) | [[final-statement-nonvanishing]] |
| (S3) | `LFunction_eq_zero_re` | (GRH), all characters | [[final-statement-critical-line-all]] |
| (S4) | `LFunction_eq_zero_re_of_isPrimitive` | (GRH), primitive characters | [[final-statement-critical-line-primitive]] |

(S1) and (S1′) are the same proposition, so the five theorems have only four distinct statements. They use only Mathlib's definitions (`riemannZeta`, `RiemannHypothesis`, `DirichletCharacter.LFunction` and others), and no part of the library redefines or shadows these names {{status:code-review}}. The two source files are reviewed line by line in [[main-file]], the boundary cases such as the conventional value \(\zeta(1)\) and the L-function of modulus 1 in [[statement-conventions]], and the general method of checking faithfulness in [[statement-faithfulness]].

### Why everything reduces to the half-plane

\((\mathrm{GRH}_{>})\) implies (RH) and (GRH) by classical facts only, so the whole content of the claimed theorem is this one half-plane statement. The reason is that zeros are symmetric about the critical line. Let \(\chi\) be primitive and \(\Lambda(s,\chi)\) its completed L-function. The functional equation relates \(\Lambda(s,\chi)\) to \(\Lambda(1-s,\bar\chi)\) by a non-zero constant, and the gamma factor is finite and non-zero on \(\operatorname{Re}s>0\). So a zero \(\rho\) of \(L(\cdot,\chi)\) in the open strip \(0<\operatorname{Re}s<1\) gives a zero \(1-\rho\) of \(L(\cdot,\bar\chi)\), and complex conjugation gives the zero \(1-\bar\rho\) of \(L(\cdot,\chi)\), the mirror image of \(\rho\) in the line \(\operatorname{Re}s=\tfrac12\). If \(\rho\) is off the line, one of \(\rho\) and \(1-\bar\rho\) lies in \(\operatorname{Re}s>\tfrac12\), contradicting \((\mathrm{GRH}_{>})\). When an imprimitive \(\chi\) is induced by a primitive \(\chi^*\),
\[
L(s,\chi)=L(s,\chi^*)\prod_{p\mid N}\bigl(1-\chi^*(p)p^{-s}\bigr),
\]
and the extra factors vanish only on \(\operatorname{Re}s=0\), so the zeros in the strip are those of \(\chi^*\). For \(\zeta\) the same reflection uses the functional equation \(\zeta(1-s)=2(2\pi)^{-s}\Gamma(s)\cos(\pi s/2)\zeta(s)\); the cosine vanishes at \(s=3,5,7,\dots\), that is at \(1-s=-2,-4,-6,\dots\), which is why (RH) has to list the trivial zeros as exceptions.

This derivation is the [[endgame-reduction|endgame]]; the book gives a complete proof, and its Lean version is certified by this book with the comparator {{status:certified}}. All the depth of the route therefore lies in \((\mathrm{GRH}_{>})\), the [[zf-statement|single deep statement]].

### Scope

The statements concern only \(\zeta\) and Dirichlet L-functions, not the Dedekind zeta functions of general number fields, Hecke L-functions or general automorphic L-functions; the announcement only anticipates the [[extended-riemann-hypothesis|Extended Riemann Hypothesis]]. Abelian number fields are the exception: class field theory factors their Dedekind zeta functions into Dirichlet L-functions, so (GRH) implies the Riemann hypothesis for the Dedekind zeta function of every abelian number field; the development itself does not state this classical consequence.

## Examples

Let \(\chi_{-4}\) be the non-trivial character modulo 4: \(\chi_{-4}(n)=1,0,-1,0\) for \(n\equiv1,2,3,0\pmod4\). It is primitive and odd, and \(L(s,\chi_{-4})=1-3^{-s}+5^{-s}-7^{-s}+\cdots\). (S4) asserts that its zeros in the strip lie on the line; its first zero is approximately \(\tfrac12+6.0209\,i\), against \(\tfrac12+14.1347\,i\) for the first non-trivial zero of \(\zeta\). Both values were computed by us with mpmath and are unrelated to any check.

Let \(\chi_{-3}\) be the non-trivial character modulo 3 and \(K=\mathbb Q(\sqrt{-3})\). Comparing Euler factors at a prime \(p\) gives \(\zeta_K(s)=\zeta(s)L(s,\chi_{-3})\): for \(p\equiv1\pmod3\) the prime splits and both sides give \((1-p^{-s})^{-2}\); for \(p\equiv2\pmod3\) it is inert and both sides give \((1-p^{-2s})^{-1}=(1-p^{-s})^{-1}(1+p^{-s})^{-1}\); \(p=3\) ramifies and both sides give \((1-3^{-s})^{-1}\). So (S1) and (S4) together assert that the zeros of \(\zeta_K\) in the strip lie on the critical line. This is the smallest example of the consequence for abelian fields mentioned under “Scope”.

## Evidence and scope

### Three layers

The sentence “the development proves RH and Dirichlet GRH” has to be read in three layers.

The first layer is the claim. The announcement says that the author, working with an AI model, found a proof and formalised the argument completely, without additional assumptions; only the Lean code was released, no proof text. This book therefore always writes “the claimed theorem”.

The second layer is the machine checks, all made by others and not reproduced by this book. According to the MIT verification record and the community's reports, all 175,187 modules compile, `#print axioms` for the five theorems gives only `propext`, `Classical.choice`, `Quot.sound` ([[print-axioms]]), the module-by-module kernel replay passes \(175{,}187/175{,}187\), and several independent checkers accept the full export ([[third-party-build]], [[independent-checker-results]]). Two independently implemented statement comparisons confirm that the five theorems are justified by the solution, and a separate machine proof shows that (S4) is equivalent to a GRH statement written independently a year earlier. As of 2026-11-22 16:20 UTC, the check of the full export by Lean's official kernel and the full `lake comparator` run were still running ([[official-kernel-pending]]). This book itself certified only the endgame.

The third layer is human understanding. There is no complete written proof that anyone has reviewed: the analytic frame has text reconstructions that prove it in the text, the geometric core is only reconstructed from the Lean text, and seven internal packages have not been read completely ([[no-human-proof]], [[internal-packages-overview]]).

### The status on two axes

Machine checking and written proof are two axes, compared separately. On the machine-checking axis, certified ＞ third-party checked; on the axis of written proof and tracing, text reconstruction ＞ code review ＞ not traced ([the statuses and how to read them](#/statuses)). On each axis a conclusion takes the weakest label among the steps it depends on.

On the machine-checking axis the endgame is certified, but it takes \((\mathrm{GRH}_{>})\) as its hypothesis, and that deep statement has only third-party machine checks; so the final theorems are third-party checked on this axis, which is the label in this page's header. On the written-proof axis the book gives a complete proof of the endgame, but the deep statement has no complete written proof, so the final theorems are not traced {{status:unverified}}. The status step by step is in [[three-state-summary]] and [[status-by-step]]. A comparator configuration for the whole development has been written; it needs more than about 170 GB of memory and has not been run ([[full-development-config]]). Once it runs successfully the machine-checking axis can become certified; the written-proof axis is not affected.

## Role in this problem

This is the end point the whole book explains. The chapter [The five final statements](#/book/s-statements) reads the five theorems one by one, and the chapter [The endgame](#/book/s-endgame) proves that they all follow from \((\mathrm{GRH}_{>})\). Everything after serves \((\mathrm{GRH}_{>})\): [the analytic frame](#/book/part-statement) reduces it to the [[window-inequality|window inequality]], and the groups from [the accounting of the chain](#/book/part-chain) to [the assembly](#/book/part-assembly) explain how the route claims to prove that inequality. The inputs and outputs of each layer are in [[argument-architecture]].

If \((\mathrm{GRH}_{>})\) holds, many classical theorems of analytic number theory “assuming GRH” become unconditional: [[pnt-arithmetic-progressions|the count of primes in arithmetic progressions]] has error \(O(x^{1/2}\log^2x)\), uniformly for \(q\le x\); real characters have no zeros in \((\tfrac12,1)\), in particular no [[exceptional-zero-landau-page|exceptional zeros]]; and the least quadratic non-residue modulo a prime \(p\) is less than \(2(\log p)^2\). The development does not state these consequences.

## Common pitfalls

- Reading “claimed” as “proved”. What the machine checks say is that, in Lean's type theory with the three [[standard-axioms|standard axioms]], these five statements have proof terms. This is not acceptance of a proof by mathematicians, nor does it mean that anyone has understood the proof ([[what-a-build-establishes]]).
- Speaking only of RH. The joint statement on the community blog mentions only the Riemann Hypothesis, because Mathlib has a definition of RH and none of GRH; three of the five theorems are forms of Dirichlet GRH.
- Counting five conclusions. (S1) and (S1′) are the same proposition, (S3) and (S4) imply each other through the Euler factors, and all four statements follow from (S2). There is exactly one independent statement.
- Conflating the two axes. The third-party machine checks cover the whole development, but that does not give any step a written proof; and the certification of the endgame does not extend to the deep statement.

## Sources

- Announcement (alpoge-remark), p. 1: the content of the claim (RH, extension to GRH, the outlook on the Extended Riemann Hypothesis, formalisation without additional assumptions); p. 2: only Lean is released.
- Archive (alpoge-lean-archive): `src/Main.lean` (the five theorems, root namespace); `src/Supplements/Kernels/MainTheorems.lean` (`allChi`, `rhOfAll`, `critAll`, `claimAll`); `src/Development/AutomorphicArithmetic/CharacterBoxes/MainConclusion.lean`, line 10 (`UpperTheory.FinalTheorems.everyCharacter`); `src/Development/AutomorphicArithmetic/CharacterBoxes/EveryCharacter.lean` (definition of the proposition `UpperTheory.EveryCharacter`); `src/Statements.lean` (definitions of the four propositions).
- Mathlib (tag v4.33.1): `Mathlib/NumberTheory/LSeries/RiemannZeta.lean` (`RiemannHypothesis`), `Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` (`DirichletCharacter.LFunction`).
- Machine checks: MIT verification record (verify-mit-sutherland), state of 2026-11-22 16:20 UTC; verification notes of the community repository (repo-community-notes); equivalence with an independent GRH statement: repo-community-issue34, repo-formal-conjectures-grh; a comparison with the independent statements as challenge: repo-community-pr88.
- Joint statement: community blog (blog-lean-joint-statement).
- This repository: `lean/Challenge/Endgame.lean`, `lean/Solution/Endgame.lean`, `lean/comparator/endgame.json` (certification of the endgame); `lean/comparator/full-development.json` (the full configuration, not run).
- The two axes of status: [the statuses and how to read them](#/statuses).
- Davenport 2000: primitive and induced characters, functional equations of Dirichlet L-functions; the error term for primes in progressions under GRH. Washington 1997: the Dedekind zeta function of an abelian field as a product of Dirichlet L-functions. E. Bach 1990, *Explicit bounds for primality testing and related problems*, Math. Comp. 55: the bound for the least quadratic non-residue under GRH.
- Numerical values of zeros (\(14.1347\), \(6.0209\)): computed by us with mpmath's `zetazero` and `dirichlet`.
