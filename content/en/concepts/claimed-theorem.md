## Statement

**The claimed theorem.** Let \(\zeta\) be the [[riemann-zeta-function|Riemann zeta function]] and \(L(s,\chi)\) the analytic continuation of a [[dirichlet-l-function|Dirichlet L-function]] (defined for every character, primitive or not, and equal to the series \(\sum\chi(n)n^{-s}\) on \(\operatorname{Re}s>1\)). The development claims to prove the following three statements:

- **(RH)** For every complex \(s\): if \(\zeta(s)=0\), \(s\notin\{-2,-4,-6,\dots\}\) and \(s\neq1\), then \(\operatorname{Re}s=\tfrac12\).
- **\((\mathrm{GRH}>)\)** For every \(N\ge1\), every Dirichlet character \(\chi\) modulo \(N\) and every \(s\) with \(\operatorname{Re}s>\tfrac12\): if \(\chi\neq1\) or \(s\neq1\), then \(L(s,\chi)\neq0\).
- **(GRH)** For every \(N\ge1\) and every Dirichlet character \(\chi\) modulo \(N\): if \(L(s,\chi)=0\) and \(0<\operatorname{Re}s<1\), then \(\operatorname{Re}s=\tfrac12\). The same statement restricted to primitive characters is listed separately.

(RH) is the [[riemann-hypothesis|Riemann Hypothesis]]; (GRH>) and (GRH) are two forms of the [[grh-dirichlet|Generalised Riemann Hypothesis for Dirichlet L-functions]]. The condition \(s\neq1\) only excludes the pole of \(\zeta\); in Mathlib \(\zeta\) takes a non-zero conventional value at \(s=1\), so the condition excludes no zero.

**Correspondence with the five Lean theorems.** The exit of the archive is the five theorems of `src/Main.lean` {{status:code-review}}:

| Label | Theorem | Type | Mathematical content |
|---|---|---|---|
| (S1) | `riemannHypothesis` | Mathlib's `RiemannHypothesis` | (RH) |
| (S1′) | `riemannZeta_eq_zero_re` | `RiemannZetaZerosOnLine` | (RH), written out |
| (S2) | `LFunction_ne_zero_of_half_lt_re` | `DirichletLNonvanishingRightOfHalf` | (GRH>) |
| (S3) | `LFunction_eq_zero_re` | `DirichletLZerosOnLine` | (GRH), all characters |
| (S4) | `LFunction_eq_zero_re_of_isPrimitive` | `PrimitiveDirichletLZerosOnLine` | (GRH), primitive characters |

The last four types are defined in `src/Statements.lean`, a file that imports only Mathlib; the \(\zeta\) and \(L\) in them are Mathlib's `riemannZeta` and `DirichletCharacter.LFunction`, and no part of the library redefines or shadows these names {{status:code-review}}. (S1) and (S1′) are the same proposition, so the five theorems have only four distinct statements ([[final-statement-rh]], [[final-statement-rh-expanded]], [[final-statement-nonvanishing]], [[final-statement-critical-line-all]], [[final-statement-critical-line-primitive]]).

**How the three statements are related.** (GRH>) implies the others, by classical facts only:

- *\((\mathrm{GRH}>) \Rightarrow\) (RH).* Taking \(N=1\) gives that \(\zeta\) has no zero with \(\operatorname{Re}s>\tfrac12\), \(s\neq1\). Let \(\zeta(s)=0\) with \(\operatorname{Re}s<\tfrac12\) and \(s\) not a trivial zero; since \(\zeta(0)=-\tfrac12\), \(s\neq0\). Put \(t=1-s\), so \(\operatorname{Re}t>\tfrac12\), and the functional equation gives \(0=\zeta(1-t)=2(2\pi)^{-t}\Gamma(t)\cos(\pi t/2)\zeta(t)\). The first two factors on the right do not vanish and \(\zeta(t)\neq0\); the cosine vanishes only when \(t\) is an odd integer, and then \(s=1-t\) is \(0\), a trivial zero, or a point of real part \(\ge2\), all of which are excluded. Contradiction.
- *\((\mathrm{GRH}>) \Rightarrow\) (GRH), primitive characters.* If \(\chi\) is primitive, \(L(s,\chi)=0\) and \(0<\operatorname{Re}s<\tfrac12\), then the gamma factor is holomorphic on \(\operatorname{Re}s>0\), so the completed L-function vanishes at \(s\); the functional equation for \(\bar\chi\) (also primitive), together with the fact that \(\Gamma\) has no zeros, gives \(L(1-s,\bar\chi)=0\), while \(\operatorname{Re}(1-s)>\tfrac12\), contradicting (GRH>) for \(\bar\chi\).
- *All characters.* By the Euler-factor relation in “Intuition” below, the zeros of an imprimitive character in the strip are those of the primitive character inducing it.

We have certified this [[endgame-reduction|endgame]] with the comparator {{status:certified}}. So the whole content of the claimed theorem is (GRH>), the [[deep-statement-every-character|single deep statement]]; in the archive it is supplied by `UpperTheory.FinalTheorems.everyCharacter` {{status:code-review}}.

**Three levels of status.** The sentence “this development proves RH and Dirichlet GRH” has to be read on three levels:

1. **Claimed.** The announcement claims that the author, working with an AI model, found a proof and formalised the argument completely, without additional assumptions; only the Lean code was released, no proof text {{status:unverified}}. This site therefore always writes “the claimed theorem”.
2. **Third-party machine checks.** Others report: the whole archive compiles, `#print axioms` for the five theorems gives only `propext`, `Classical.choice`, `Quot.sound`, the module-by-module kernel replay passes throughout, several independent checkers accept the full export, and two independently implemented statement comparisons confirm that the five theorems are justified by the solution {{status:third-party}}. As of 2026-11-22 16:20 UTC, the check of the full export by Lean's official kernel and the full `lake comparator` run were still running {{status:unverified}}. We have not reproduced these checks.
3. **Not reviewed by humans.** There is no human-reviewed complete proof of the mathematics behind the deep statement; the main-line paper proves the analytic frame, the geometric core is only reconstructed from the Lean text, and seven internal packages have not been read ([[no-human-proof]]) {{status:unverified}}.

Beyond these three levels, we have done two things ourselves: a static review confirming that the five statements are faithful to the standard RH and Dirichlet GRH {{status:code-review}}, and a comparator certification of the endgame {{status:certified}}. The table of all layers is [[three-state-summary]].

## Intuition

**Why the core is a half-plane.** Zeros come in pairs symmetric about the critical line: for a primitive character the functional equation of the completed L-function sends a zero \(\rho\) of \(L(\cdot,\chi)\) to a zero \(1-\rho\) of \(L(\cdot,\bar\chi)\), and complex conjugation then gives the zero \(1-\bar\rho\) of \(L(\cdot,\chi)\), the mirror image of \(\rho\) in the line \(\operatorname{Re}s=\tfrac12\). So “no zeros with \(\operatorname{Re}s>\tfrac12\), for all characters” already forces the zeros in the strip onto the line. The argument only has to treat the right half-plane; the left half comes free by symmetry. This is also the shape of the argument: the [[windowed-landau-criterion|windowed Landau criterion]] turns a one-sided upper bound into “no zeros with \(\operatorname{Re}s>\theta\)”, so what it naturally produces is a statement of the form (GRH>).

**Why this is the textbook GRH.** Let \(\chi\) be a primitive character modulo \(q\) and \(\mathfrak a\in\{0,1\}\) according as \(\chi(-1)=\pm1\). The completed L-function \((q/\pi)^{(s+\mathfrak a)/2}\Gamma\bigl(\tfrac{s+\mathfrak a}2\bigr)L(s,\chi)\) is entire (for \(\chi\neq1\)), so the poles of the gamma factor must be cancelled by zeros of \(L\): an even character has trivial zeros at \(s=0,-2,-4,\dots\) (for \(\chi\neq1\)), an odd one at \(s=-1,-3,\dots\). By the Euler product \(L\) has no zeros on \(\operatorname{Re}s>1\); by the classical zero-free region none on \(\operatorname{Re}s=1\); by the functional equation only trivial zeros on \(\operatorname{Re}s\le0\). So the non-trivial zeros all lie in the open strip \(0<\operatorname{Re}s<1\), “the zeros in the strip lie on the line” is the textbook “the non-trivial zeros lie on the critical line”, and (S4) is exactly the standard form of GRH for Dirichlet L-functions.

**The quantifiers in Lean.** `DirichletLNonvanishingRightOfHalf` quantifies over all `N : ℕ` but with the instance argument `[NeZero N]`, so in effect over \(N\ge1\); `DirichletCharacter ℂ N` is a complex-valued character of \((\mathbb Z/N\mathbb Z)^\times\), extended by 0 to the residue classes not coprime to \(N\); the `1` in `χ ≠ 1 ∨ s ≠ 1` is the trivial character {{status:code-review}}.

**Why imprimitive characters are included.** Mathlib's `LFunction` is defined for every character, so the statements quantify over all of them. When an imprimitive \(\chi\) is induced by a primitive \(\chi^*\), \(L(s,\chi)=L(s,\chi^*)\prod_{p\mid N}\bigl(1-\chi^*(p)p^{-s}\bigr)\), and the extra Euler factors vanish only on \(\operatorname{Re}s=0\). So (GRH) for all characters is equivalent to (GRH) for primitive characters, neither stronger nor weaker.

**What the statements would imply (classical conditional results).** Number theory has many theorems “assuming GRH”, and if (GRH>) holds they all become unconditional. For example: for real characters, (GRH>) excludes real zeros in \((\tfrac12,1)\), in particular the so-called exceptional zeros ([[exceptional-zero-landau-page]]); under GRH the least quadratic non-residue modulo a prime \(p\) is less than \(2(\log p)^2\), so that primality can be tested deterministically in polynomial time; and the count of primes in a progression \(a\bmod q\) has error \(O(x^{1/2}\log^2x)\), uniformly for \(q\le x\). These consequences are classical, and the development does not state them.

**Scope.** The statements concern only \(\zeta\) and Dirichlet L-functions, not the Dedekind zeta functions of general number fields, Hecke L-functions or general automorphic L-functions; the announcement only anticipates the [[extended-riemann-hypothesis|Extended Riemann Hypothesis]] {{status:code-review}}. One class of Dedekind zeta functions is covered nonetheless: if \(K/\mathbb Q\) is abelian, class field theory gives the factorisation \(\zeta_K(s)=\prod_\chi L(s,\chi)\) over the primitive characters of the group of Dirichlet characters attached to \(K\). So (GRH) implies the Riemann hypothesis for the Dedekind zeta function of every abelian number field (quadratic fields, cyclotomic fields); for a non-abelian field such as \(\mathbb Q(\sqrt[3]2)\), \(\zeta_K/\zeta\) is a two-dimensional Artin L-function and lies outside the statements. This is a classical consequence; the development itself does not state it.

## Examples

**Modulus 1.** The only character modulo 1 gives \(\zeta\) (Mathlib's `LFunction_modOne_eq`). Then (S2) says that \(\zeta\) has no zero with \(\operatorname{Re}s>\tfrac12\); the first non-trivial zero that (RH) speaks about is approximately \(\tfrac12+14.1347\,i\).

**Modulus 4.** Let \(\chi_{-4}\) be the non-trivial character modulo 4: \(\chi_{-4}(n)=1,0,-1,0\) for \(n\equiv1,2,3,0\pmod4\). It is primitive and odd, and \(L(s,\chi_{-4})=1-3^{-s}+5^{-s}-7^{-s}+\cdots\). (S4) asserts that its zeros in the strip lie on the line; its first zero is approximately \(\tfrac12+6.0209\,i\) (our numerical computation, unrelated to any check).

**An imprimitive character.** Let \(\chi_0\) be the trivial character modulo 2. Then
\[
L(s,\chi_0)=\sum_{n\ \text{odd}}n^{-s}=\bigl(1-2^{-s}\bigr)\zeta(s).
\]
The factor \(1-2^{-s}\) vanishes where \(2^{-s}=1\), i.e. at \(s=2\pi ik/\log2\) (\(k\in\mathbb Z\)): \(s=0,\ \pm9.0647\,i,\ \pm18.1294\,i,\dots\), all on \(\operatorname{Re}s=0\). These zeros are not in the open strip \(0<\operatorname{Re}s<1\), so they do not contradict (S3); they also show why (S3) is phrased as “the zeros in the strip lie on the line” and not as “the zeros other than the trivial ones lie on the line”. On \(\operatorname{Re}s>\tfrac12\) we have \(|2^{-s}|=2^{-\operatorname{Re}s}<1\), so the factor does not vanish and (S2) for \(\chi_0\) is (S2) for \(\zeta\).

**A quadratic field.** Let \(\chi_{-3}\) be the non-trivial character modulo 3. The Dedekind zeta function of \(K=\mathbb Q(\sqrt{-3})\) factors as \(\zeta_K(s)=\zeta(s)L(s,\chi_{-3})\): comparing Euler factors at a prime \(p\), for \(p\equiv1\pmod3\) the prime splits and both sides give \((1-p^{-s})^{-2}\); for \(p\equiv2\pmod3\) it is inert and both sides give \((1-p^{-2s})^{-1}=(1-p^{-s})^{-1}(1+p^{-s})^{-1}\); \(p=3\) ramifies and both sides give \((1-3^{-s})^{-1}\). So (S1) and (S4) together assert that the zeros of \(\zeta_K\) in the strip lie on the line.

**The excluded point.** The trivial character of every modulus is included in (S2), and the condition “\(\chi\neq1\) or \(s\neq1\)” only excludes the pole at \(s=1\); for \(N=1\), Mathlib's conventional value \(\zeta(1)=(\gamma-\log4\pi)/2\approx-0.977\) is non-zero, so the conclusion is the same with or without the exclusion.

**Why the trivial zeros must be excluded.** Take \(s=-2\); then \(t=1-s=3\) and \(\cos(3\pi/2)=0\): the right side of the functional equation vanishes because of the cosine, without \(\zeta(3)=0\). So the reflection argument gives no contradiction at a trivial zero, and (RH) has to list them as exceptions; Mathlib writes \(\neg\exists n\in\mathbb N,\ s=-2(n+1)\), with \(n=0\) corresponding to \(-2\). The point \(s=0\) need not be excluded: it is not a zero.

## Role in this problem

**The end point.** This is the conclusion the whole book explains. In Part I the chapter [The five final statements](#/book/s-statements) reads the five theorems one by one, and the chapter [The endgame](#/book/s-endgame) proves \((\mathrm{GRH}>) \Rightarrow\) (RH), (GRH) (see also the [endgame guide](#/endgame)). Everything after serves (GRH>): the criterion reduces it to the [[window-inequality|window inequality]], and Parts III–IX construct the data needed to prove that inequality.

**Who supplies what.** The criterion (Part I) replaces (GRH>) by a one-sided inequality on windows; the classical models (Part II) show that such an inequality can come from “divisibility at most size”; the accounting of the chain (Part III) reduces it to seven inequalities between lattices; the mechanisms of Parts IV–VII construct lattices satisfying them; host fields and auxiliary primes (Part VIII) pass from one quadratic field to all characters; the assembly (Part IX) returns to the criterion. The inputs and outputs of each layer are in [[argument-architecture]].

**How the status propagates.** By the rule “take the weakest step”, the status of (S1)–(S4) as a whole is third-party checked: the endgame is certified, but it takes the deep statement as hypothesis, and that the deep statement holds in the sense of the kernel is reported only by third parties {{status:third-party}}. We have written a comparator configuration for the whole development, but it needs about 100 GB of memory and a full build, and it has not been run; only after it has run successfully would this status become certified.

## Common pitfalls

- **Reading “claimed” as “proved”.** What the machine checks say is that, in Lean's type theory with the three standard axioms, these five statements have proof terms; this is not acceptance of a proof by mathematicians, nor does it mean that anyone has understood the proof. See [[what-a-build-establishes]].
- **Speaking only of RH.** The joint statement on the community blog mentions only the Riemann Hypothesis, because Mathlib has a definition of RH and none of GRH; three of the five statements are forms of Dirichlet GRH. On the GRH side there is in addition a machine proof that the development's statement for primitive characters is equivalent to a GRH statement written independently a year earlier {{status:third-party}}.
- **Taking “GRH” to cover all L-functions.** Here GRH means Dirichlet L-functions only.
- **Counting five conclusions.** (S1) and (S1′) are two ways of writing the same proposition; (S3) and (S4) imply each other through the Euler-factor relation; and (S1)–(S4) all follow from (S2). There is exactly one independent statement, and the whole book is about how that one is claimed to be proved.
- **Confusing third-party checks with certification.** We have certified only the endgame; all checks of the whole development are reported by others and have not been reproduced here.
- **Ignoring the foundations.** The kernel check is relative to Lean's type theory and the three standard axioms ([[standard-axioms]]); Lean's axiom system is stronger than ZFC, and whether this proof really needs larger universes is unsettled in the discussion {{status:unverified}}.
- **Taking faithfulness of the statements as a conclusion of the kernel.** The kernel only guarantees that the written statement is proved; that the written statements are the standard RH and Dirichlet GRH comes from human reading and statement comparison ([[statement-faithfulness]]).

## Sources

- Announcement (alpoge-remark), p. 1: the content of the claim (RH, extension to GRH, the outlook on the Extended Riemann Hypothesis, formalisation without additional assumptions); p. 2: only Lean is released.
- Archive: `src/Main.lean` (the five theorems), `src/Statements.lean` (definitions of the four propositions), `src/Development/AutomorphicArithmetic/CharacterBoxes/EveryCharacter.lean` (`everyCharacter`).
- Mathlib (the version pinned here, tag v4.33.1): `Mathlib/NumberTheory/LSeries/RiemannZeta.lean` (`RiemannHypothesis`), `Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` (`DirichletCharacter.LFunction`, `LFunction_modOne_eq`), `Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean` (`riemannZeta_one`).
- MIT verification record (verify-mit-sutherland), state of 2026-11-22 16:20 UTC; verification notes of the community repository (repo-community-notes).
- Equivalence with an independent GRH statement: repo-community-issue34, repo-formal-conjectures-grh; a comparison with the independent statement as challenge: repo-community-pr88.
- Joint statement: community blog (blog-lean-joint-statement); the wordings compared in this site's guide “The state of the checks”.
- This repository: `lean/Challenge/Endgame.lean`, `lean/Solution/Endgame.lean`, `lean/comparator/endgame.json` (certification of the endgame).
- Davenport 2000: primitive and induced characters, functional equations of Dirichlet L-functions.
- Washington 1997: the Dedekind zeta function of an abelian field as a product of Dirichlet L-functions.
- Conditional results: Davenport 2000 (error term for primes in progressions under GRH); E. Bach 1990 (*Explicit bounds for primality testing and related problems*, Math. Comp. 55; the bound for the least quadratic non-residue under GRH).
- Numerical values of zeros (\(14.1347\), \(6.0209\)): computed by us with mpmath's `zetazero` and `dirichlet`.
