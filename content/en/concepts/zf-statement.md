## Statement

Let \(N\ge1\) and let \(\chi\) be a Dirichlet character modulo \(N\) ([[dirichlet-character]]). The series \(L(s,\chi)=\sum_{n\ge1}\chi(n)n^{-s}\) converges absolutely for \(\operatorname{Re}s>1\) and continues to a meromorphic function on \(\mathbb C\): an entire function when \(\chi\) is not principal, and with a single simple pole at \(s=1\) when \(\chi\) is principal ([[dirichlet-l-function]]). The unique character modulo \(1\) gives \(\zeta(s)\).

Definition. The following two statements are called (ZF) and (ZF*).

(ZF): for every primitive Dirichlet character \(\psi\) ([[primitive-character-conductor]]) and every \(s\) with \(\operatorname{Re}s>\tfrac12\), \(L(s,\psi)\neq0\); when \(\psi\) is the trivial character modulo \(1\), \(s=1\) is excluded.

(ZF*): for every \(N\ge1\), every Dirichlet character \(\chi\) modulo \(N\), primitive or not, and every \(s\) with \(\operatorname{Re}s>\tfrac12\), if \(\chi\) is not principal or \(s\neq1\), then \(L(s,\chi)\neq0\).

Proposition. (ZF) and (ZF*) are equivalent {{status:classical}}.

(ZF*) is the half-plane form of the Generalized Riemann Hypothesis for Dirichlet L-functions, and it is literally the final statement (S2) ([[final-statement-nonvanishing]]). The functional equation turns a zero of \(L(s,\psi)\) at \(s\) into a zero of \(L(s,\bar\psi)\) at \(1-s\); so for a single \(\psi\), both \(\psi\) and \(\bar\psi\) must satisfy (ZF) before one can conclude that the zeros of \(L(s,\psi)\) in the critical strip lie on the critical line ([[critical-line-all]]).

## Proof

A principal character has conductor \(1\), so the only primitive principal character is the trivial character modulo \(1\). Hence (ZF*) restricted to primitive characters is exactly (ZF), with the same excluded points: (ZF*) implies (ZF). It remains to prove the converse.

Lemma (Euler factors). Let \(\psi\) be any Dirichlet character, \(p\) a prime and \(\operatorname{Re}s>0\). Then \(1-\psi(p)p^{-s}\neq0\).

Proof. \(\psi(p)\) is \(0\) or a root of unity, so \(|\psi(p)|\le1\); and \(|p^{-s}|=p^{-\operatorname{Re}s}<1\). Hence \(|\psi(p)p^{-s}|<1\). ∎

Assume (ZF), and let \(\chi\) be a character modulo \(N\) induced by the primitive character \(\chi^*\) of conductor \(f\mid N\): \(\chi(n)=\chi^*(n)\) for \((n,N)=1\) and \(\chi(n)=0\) otherwise ([[induced-character]]). Comparing Euler products for \(\operatorname{Re}s>1\),
\[
L(s,\chi)=\prod_{p\nmid N}\bigl(1-\chi^*(p)p^{-s}\bigr)^{-1}=L(s,\chi^*)\prod_{p\mid N}\bigl(1-\chi^*(p)p^{-s}\bigr),
\]
where the factors with \(p\mid f\) equal \(1\) because \(\chi^*(p)=0\) there. Both sides are meromorphic on \(\mathbb C\), so by the identity theorem the equation holds wherever both sides are defined ([[l-function-imprimitive-factors]]).

The character \(\chi\) is principal exactly when \(\chi^*\) is the trivial character modulo \(1\), and then \(L(s,\chi^*)=\zeta(s)\). Now let \(\operatorname{Re}s>\tfrac12\), with \(\chi\) not principal or \(s\neq1\). Then \(\chi^*\) is not trivial or \(s\neq1\), so \(s\) is a pole of neither side. By (ZF), \(L(s,\chi^*)\neq0\); by the lemma, no Euler factor vanishes. Hence \(L(s,\chi)\neq0\). ∎

In the formalization, the (ZF) delivered by the deep argument does not exclude \(s=1\) for the trivial character. Mathlib gives \(\zeta\) a conventional value at the pole, \(\zeta(1)=(\gamma-\log4\pi)/2\approx-0.9769\) ([[mathlib-junk-values]]), which is not zero, so at \(s=1\) the formal statement asserts in addition a true statement about a conventional value and is equivalent to (ZF) above. The proof above goes through unchanged in the formalization; the change-of-level identity there requires \(\chi^*\) non-trivial or \(s\neq1\), exactly the points excluded in (ZF*).

## Examples

The four characters modulo \(12\), their values and their L-functions are as follows, where \(\chi_{-4}\) and \(\chi_{-3}\) are the non-trivial characters modulo \(4\) and \(3\), and \(\chi_{12}\) is the primitive even character modulo \(12\):

| inducing primitive character | values at \(1,5,7,11\) | L-function |
|---|---|---|
| trivial character modulo \(1\) (principal) | \(1,1,1,1\) | \(\zeta(s)(1-2^{-s})(1-3^{-s})\) |
| \(\chi_{-4}\) | \(1,1,-1,-1\) | \(L(s,\chi_{-4})(1+3^{-s})\) |
| \(\chi_{-3}\) | \(1,-1,1,-1\) | \(L(s,\chi_{-3})(1+2^{-s})\) |
| \(\chi_{12}\) (itself primitive) | \(1,-1,-1,1\) | \(L(s,\chi_{12})\) |

The second row uses \(\chi_{-4}(3)=-1\), the third \(\chi_{-3}(2)=-1\). The extra Euler factors vanish only on the imaginary axis: \(1+3^{-s}=0\) exactly when \(s=(2k+1)\pi i/\log3\), the nearest zeros being \(\pm2.8596\,i\); the nearest zeros of \(1+2^{-s}\) are \(\pm4.5324\,i\); \(1-2^{-s}\) and \(1-3^{-s}\) vanish at \(s=0\) and at \(\pm9.0647\,i\), \(\pm5.7192\,i\), and so on. So here each of the three imprimitive L-functions has infinitely many zeros more than the L-function of the primitive character inducing it, all on \(\operatorname{Re}s=0\) and irrelevant to the half-plane \(\operatorname{Re}s>\tfrac12\). The L-function of the principal character has a double zero at \(s=0\) (although \(\zeta(0)=-\tfrac12\)) and a pole at \(s=1\); this is why (ZF*) excludes "principal and \(s=1\)".

## Role in this problem

(ZF) is the one statement the route has to prove. [[main-theorem-analytic]] reduces it to bounding \(G_{\mathrm{cyc}\,\psi}\) on windows for each primitive \(\psi\), that is, to the [[window-inequality]]; everything from the chapter [smoothed Chebyshev functions](#/book/s-chebyshev) to [the assembly](#/book/part-assembly) serves it. In the Lean code, the deep argument gives (ZF) for all primitive characters, and the argument above turns it into (ZF*), which is the final statement (S2); the other four final statements follow by [[rh-from-right-half-plane]] and [[critical-line-all]], collected in [[endgame-reduction]]. The Lean proofs of (ZF) and (ZF*) in the archive have been checked by others with independent kernels, but there is no complete written proof yet; the label “Not traced” in the header refers to the latter.

## Common pitfalls

(ZF) is not a statement about \(\zeta\) alone. For each \(\psi\) the route's criterion excludes the zeros of \(\zeta\) and of the L-functions of the powers of \(\psi\) together, but what is finally needed is the statement for all primitive characters.

Do not replace the half-plane of (ZF*) by "\(\operatorname{Re}s>0\)", or confuse it with the statement on the critical strip: the example above shows that L-functions of imprimitive characters can have zeros on \(\operatorname{Re}s=0\).

## Sources

- Davenport 2000; Montgomery–Vaughan 2007 (Dirichlet characters, primitive characters and Euler products).
- paper-jaswal-zenodo §2.1 (Theorem 1.1 (b)), §2.2 (Lemma 2.2: from primitive characters to all characters).
- paper-adriazola-route §2.4.
- alpoge-lean-archive: `src/Statements.lean` (`DirichletLNonvanishingRightOfHalf`); `src/Development/AutomorphicArithmetic/CharacterBoxes/EveryCharacter.lean` (`UpperTheory.EveryCharacter`); `src/Development/AutomorphicArithmetic/CharacterBoxes/Imprimitive.lean` (`UpperTheory.Top.imprimitive`); `src/Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/ExplicitFormulaErrorOfHostConditions.lean` (ZeroFreeAll).
- Mathlib: `DirichletCharacter.LFunction_changeLevel` (`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`), `DirichletCharacter.norm_le_one` (`Mathlib/NumberTheory/DirichletCharacter/Bounds.lean`), `riemannZeta_one` (`Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean`).
- Numerics computed with mpmath.
