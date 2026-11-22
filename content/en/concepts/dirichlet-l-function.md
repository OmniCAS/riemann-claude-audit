## Definition

Let \(N\ge1\) and let \(\chi\) be a [[dirichlet-character|Dirichlet character]] modulo \(N\): a homomorphism \((\mathbb Z/N\mathbb Z)^\times\to\mathbb C^\times\), extended to \(\mathbb Z\) by 0 where \(\gcd(n,N)>1\). There are \(\varphi(N)\) characters modulo \(N\); the **trivial character** \(\mathbf 1_N\) is 1 on every integer prime to \(N\). For \(\operatorname{Re}s>1\) the **Dirichlet L-function** is

\[
L(s,\chi)=\sum_{n\ge1}\chi(n)\,n^{-s}=\prod_p\bigl(1-\chi(p)p^{-s}\bigr)^{-1},
\]

where series and product converge absolutely (\(|\chi(n)|\le1\); the Euler product comes from the complete multiplicativity of \(\chi\)).

**Continuation.** Grouping \(n\) by residue classes modulo \(N\), \(L(s,\chi)=N^{-s}\sum_{a=1}^{N}\chi(a)\,\zeta(s,a/N)\), where \(\zeta(s,a)=\sum_{n\ge0}(n+a)^{-s}\) is the [[hurwitz-zeta|Hurwitz zeta function]]. Hence \(L(s,\chi)\) continues to a meromorphic function on \(\mathbb C\):

- for \(\chi\neq\mathbf 1_N\) it is entire (each Hurwitz zeta function has residue 1 at \(s=1\), and these cancel after multiplying by \(\sum_a\chi(a)=0\));
- for \(\chi=\mathbf 1_N\), \(L(s,\mathbf 1_N)=\zeta(s)\prod_{p\mid N}(1-p^{-s})\), with a simple pole at \(s=1\) of residue \(\prod_{p\mid N}(1-p^{-1})=\varphi(N)/N\); modulo 1 it is \(\zeta(s)\) itself.

**Primitive characters and Euler factors.** Every \(\chi\) is [[induced-character|induced]] by a unique [[primitive-character-conductor|primitive character]] \(\chi^*\) modulo its conductor \(N^*\mid N\): the two agree on integers prime to \(N\). Comparing Euler products,

\[
L(s,\chi)=L(s,\chi^*)\prod_{p\mid N}\bigl(1-\chi^*(p)\,p^{-s}\bigr),
\]

where \(\chi^*(p)=0\) for \(p\mid N^*\), so that those factors are 1 ([[l-function-imprimitive-factors]]). Since \(|\chi^*(p)p^{-s}|\le p^{-\operatorname{Re}s}<1\), none of these factors vanishes on \(\operatorname{Re}s>0\).

**Completed L-functions and the functional equation.** Write \(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\) and, according to the [[character-parity|parity]], put \(\gamma_\chi(s)=\Gamma_{\mathbb R}(s)\) (\(\chi(-1)=1\)) or \(\Gamma_{\mathbb R}(s+1)\) (\(\chi(-1)=-1\)), and \(\Lambda(s,\chi)=\gamma_\chi(s)L(s,\chi)\) ([[completed-dirichlet-l-function]]). For **primitive** \(\chi\),

\[
\Lambda(1-s,\chi)=N^{\,s-1/2}\,\varepsilon(\chi)\,\Lambda(s,\chi^{-1}),\qquad \varepsilon(\chi)=\frac{\tau(\chi)}{i^{a}\sqrt N},\quad |\varepsilon(\chi)|=1,
\]

where \(a\in\{0,1\}\) is the parity index and \(\tau(\chi)=\sum_{a\bmod N}\chi(a)e^{2\pi ia/N}\) is the [[gauss-sum|Gauss sum]] ([[functional-equation-dirichlet]]). This is Mathlib's normalisation: the classical one puts \((N/\pi)^{(s+a)/2}\) into the completed L-function, so that no \(N^{s-1/2}\) appears in the functional equation. Mathlib defines `DirichletCharacter.LFunction` for every \(N\ge1\) and every (not necessarily primitive) \(\chi\), and states the functional equation for primitive characters only.

## Intuition

Dirichlet characters are the Fourier basis that separates residue classes: by the [[character-orthogonality|orthogonality relations]], \(\frac1{\varphi(N)}\sum_\chi\overline{\chi(a)}\chi(n)\) is the indicator of “\(n\equiv a\bmod N\)”, so primes in arithmetic progressions are governed by \(\sum_\chi\overline{\chi(a)}\bigl(-L'/L(s,\chi)\bigr)\), and the zeros of each \(L(s,\chi)\) are one family of error terms. The trivial character gives the main term (the pole at \(s=1\)) and the nontrivial ones give oscillating terms; \(L(1,\chi)\neq0\) ensures that the main term is not cancelled, which is [[dirichlet-theorem-primes-ap|Dirichlet's theorem]].

The difference between primitive and imprimitive is “a few Euler factors fewer”: an imprimitive character simply removes from the product the primes that divide \(N\) but not the conductor. These factors vanish only on the imaginary axis \(\operatorname{Re}s=0\), so inside the critical strip \(0<\operatorname{Re}s<1\) both have exactly the same zeros. The genuine mathematical objects are the L-functions of primitive characters; the functional equation and the symmetry hold for them only.

## Examples

**The character \(\chi_4\) modulo 4.** \(\chi_4(n)=0,1,0,-1\) for \(n\equiv0,1,2,3\pmod 4\). It is odd (\(\chi_4(-1)=-1\)) and has conductor 4, so it is primitive.

- \(L(1,\chi_4)=1-\tfrac13+\tfrac15-\tfrac17+\cdots=\arctan1=\tfrac\pi4\) (Leibniz's series; it converges conditionally at \(s=1\), and its sum is the value of the continuation there).
- Euler product: \(L(s,\chi_4)=\prod_{p\equiv1(4)}(1-p^{-s})^{-1}\prod_{p\equiv3(4)}(1+p^{-s})^{-1}\); \(\zeta(s)L(s,\chi_4)\) is the Dedekind zeta function of \(\mathbb Q(i)\), whose Dirichlet coefficients are the numbers of representations \(n=a^2+b^2\) divided by 4.
- Gauss sum and root number: \(\tau(\chi_4)=e^{2\pi i/4}-e^{6\pi i/4}=i-(-i)=2i\), \(|\tau|=2=\sqrt4\); \(\varepsilon(\chi_4)=2i/(i\cdot2)=1\).
- Special values: \(L(0,\chi_4)=-B_{1,\chi_4}=-\tfrac14(1\cdot1+3\cdot(-1))=\tfrac12\); as an odd character it has its trivial zeros at \(s=-1,-3,-5,\dots\) (Mathlib's `Odd.LFunction_neg_two_mul_nat_sub_one`).

**An imprimitive example.** Let \(\chi\) be the character modulo 12 with \(\chi(n)=\chi_4(n)\) for \(\gcd(n,3)=1\) and \(\chi(n)=0\) for \(3\mid n\). It is induced by \(\chi_4\), has conductor 4, and is not primitive. By the formula above (the factor at \(p=2\) is 1, since \(\chi_4(2)=0\)):
\[
L(s,\chi)=L(s,\chi_4)\bigl(1-\chi_4(3)3^{-s}\bigr)=L(s,\chi_4)\bigl(1+3^{-s}\bigr).
\]
The extra factor vanishes where \(3^{-s}=-1\), that is at \(s=(2k+1)\pi i/\log3\) (\(k\in\mathbb Z\)), all on \(\operatorname{Re}s=0\). So \(L(s,\chi)\) has infinitely many more zeros than \(L(s,\chi_4)\), but not a single extra zero in the critical strip.

**The trivial character modulo 3.** \(L(s,\mathbf 1_3)=\zeta(s)(1-3^{-s})\). The factor \(1-3^{-s}\) vanishes at \(s=2\pi ik/\log3\), including \(s=0\): although \(\zeta(0)=-\tfrac12\), one has \(L(0,\mathbf 1_3)=0\). These, too, are zeros on the imaginary axis.

**Modulus 1.** \(L(s,\mathbf 1_1)=\zeta(s)\); in Mathlib this is `LFunction_modOne_eq` {{status:mathlib}}.

## Role in this problem

- **Final statements (S2)–(S4).** The last three final statements use Mathlib's `DirichletCharacter.LFunction` and quantify over every \(N\ge1\) (`[NeZero N]`) and every character \(\chi\) modulo \(N\), without requiring primitivity {{status:code-review}}: (S2) if \(\operatorname{Re}s>\tfrac12\) and (\(\chi\neq1\) or \(s\neq1\)), then \(L(s,\chi)\neq0\) ([[final-statement-nonvanishing]]); (S3) for every character, \(0<\operatorname{Re}s<1\) and \(L(s,\chi)=0\) imply \(\operatorname{Re}s=\tfrac12\) ([[final-statement-critical-line-all]]); (S4) the same for primitive characters ([[final-statement-critical-line-primitive]]). Together they are the [[grh-dirichlet|Generalised Riemann Hypothesis]] for Dirichlet L-functions. That these theorems hold in the Lean kernel rests on third-party reports only {{status:third-party}}.
- **Why imprimitive characters add no zeros in the strip.** The endgame derives (S3) from (S2): if \(0<\operatorname{Re}s<1\) and \(L(s,\chi)=0\), then, since the Euler factors do not vanish on \(\operatorname{Re}s>0\) ([[euler-factor-nonvanishing]]), the primitive character \(\chi^*\) inducing \(\chi\) also vanishes at \(s\); if \(\operatorname{Re}s<\tfrac12\), the functional equation (the Gamma factor does not vanish on \(\operatorname{Re}s>0\)) gives \(L(1-s,(\chi^*)^{-1})=0\) with \(\operatorname{Re}(1-s)>\tfrac12\), contradicting (S2); \(\operatorname{Re}s>\tfrac12\) contradicts (S2) directly. This site has checked this deduction with the comparator (`RHAudit.factor_ne_zero`, `RHAudit.prim_zero`, `RHAudit.prim_reflect`, `RHAudit.endgame_zeros_on_line_all`), using only Mathlib facts such as `LFunction_changeLevel` and `IsPrimitive.completedLFunction_one_sub` {{status:certified}}. In the other direction, the development's deep argument is only about primitive characters (statement (ZF), [[zf-statement]]), and the same factor relation carries it to all characters ([[zf-implies-zf-star]]): the type of the archive's `UpperTheory.Top.imprimitive` is exactly “half-plane non-vanishing for primitive characters \(\Rightarrow\) half-plane non-vanishing for all characters” {{status:code-review}}.
- **In the analytic reduction.** The smoothed function \(G_\chi(x)=\sum_{n\le x}\Lambda(n)\operatorname{Re}\chi(n)(x/n-1)+x\operatorname{Re}\tfrac{L'}{L}(1,\chi)\) ([[smoothed-chebyshev-functions]]) requires \(L(1,\chi)\neq0\) ([[l-nonvanishing-re-one]], Mathlib's `LFunction_apply_one_ne_zero`); the poles of its Mellin transform are exactly the zeros of \(L(s,\chi)\) and \(L(s,\bar\chi)\) {{status:paper}}. A level adds \(\zeta\) and the \(G_\chi\) of a set of primitive characters with positive weights ([[weighted-g-lambda]]), and the windowed Landau criterion excludes the zeros of all members of this combination at once.

## Common pitfalls

- **`LFunction` is not the primitive L-function.** For imprimitive \(\chi\), Mathlib's `LFunction χ` is the L-function of \(\chi\) as a character modulo \(N\), with some Euler factors fewer than the primitive one; it has extra zeros on the imaginary axis and the same zeros inside the critical strip. So (S3), stated for all characters, is neither weaker nor stronger.
- **Nor is `LFunction` the same as `LSeries`.** Mathlib's `LSeries χ s` is 0 where the series does not converge (\(\operatorname{Re}s\le1\)); the two agree only on \(\operatorname{Re}s>1\) (`LFunction_eq_LSeries`).
- **“\(\chi\neq1\)” refers to the trivial character modulo \(N\).** For \(N>1\), `(1 : DirichletCharacter ℂ N)` is the trivial (principal) character; it is not primitive (it is induced from the character modulo 1), and its L-function has a pole at \(s=1\). The condition “\(\chi\neq1\) or \(s\neq1\)” excludes exactly this pole.
- **The functional equation holds for primitive characters only.** For an imprimitive character the extra Euler factors break the symmetry \(s\leftrightarrow1-s\); this is why the endgame always passes to the inducing primitive character first.
- **Trivial zeros depend on the parity.** Even characters vanish at \(s=-2,-4,\dots\) (nontrivial even primitive characters also at \(s=0\)), odd characters at \(s=-1,-3,\dots\); the trivial character modulo \(N>1\) has further zeros on the imaginary axis. None of them lies in \(0<\operatorname{Re}s<1\).
- **Scope.** The GRH here concerns Dirichlet L-functions only, not Dedekind zeta functions, Hecke L-functions or general automorphic L-functions. Whether the L-function of a real character has a real zero in \((0,1)\) (an [[exceptional-zero-landau-page|exceptional zero]]) is a question that classical methods cannot settle; GRH includes its negation.

## Sources

- Davenport 2000 (*Multiplicative Number Theory*): characters modulo \(N\) and \(L(s,\chi)\), \(L(1,\chi)\neq0\), primitive characters and the conductor, completed L-functions and the functional equation.
- Washington 1997 (*Introduction to Cyclotomic Fields*): \(L(1-n,\chi)=-B_{n,\chi}/n\).
- Mathlib (the version pinned here: commit `0df444a360eaa60ab8c11dca51a86af692955474`, tag v4.33.1): `Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` (`DirichletCharacter.LFunction`, `LFunction_modOne_eq`, `LFunction_eq_LSeries`, `LFunction_changeLevel`, `LFunctionTrivChar_eq_mul_riemannZeta`, `LFunctionTrivChar_residue_one`, `gammaFactor`, `completedLFunction`, `LFunction_eq_completed_div_gammaFactor`, `rootNumber`, `IsPrimitive.completedLFunction_one_sub`, `Even.LFunction_neg_two_mul_nat_add_one`, `Odd.LFunction_neg_two_mul_nat_sub_one`); `Mathlib/NumberTheory/LSeries/Nonvanishing.lean` (`LFunction_ne_zero_of_one_le_re`, `LFunction_apply_one_ne_zero`); `Mathlib/NumberTheory/DirichletCharacter/Basic.lean` (`conductor`, `IsPrimitive`, `primitiveCharacter`, `changeLevel_primitiveCharacter`, `Even`, `Odd`); `Mathlib/NumberTheory/EulerProduct/DirichletLSeries.lean` (`DirichletCharacter.LSeries_eulerProduct_hasProd`).
- Main-line paper (paper-adriazola-route) §2.1 (definition (2.2) of \(G_\chi\) and its Mellin transform (2.4)–(2.5)).
- Archive: `src/Statements.lean`, `src/Main.lean`; `src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean` (`Claim.factor_ne_zero`, `Claim.prim_zero`, `Claim.prim_reflect`, `Claim.strip`); `src/Development/AutomorphicArithmetic/CharacterBoxes/Imprimitive.lean` (`UpperTheory.Top.imprimitive`).
- This repository: `lean/Solution/Endgame.lean`, `lean/comparator/endgame.json`.
