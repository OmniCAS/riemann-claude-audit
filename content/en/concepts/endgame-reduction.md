## Statement

For an integer \(N\ge1\) and a Dirichlet character \(\chi\) modulo \(N\) ([[dirichlet-character]]), \(L(s,\chi)\) denotes the meromorphic continuation of \(\sum_{n\ge1}\chi(n)n^{-s}\) to \(\mathbb C\): it is entire unless \(\chi\) is principal, and then has a single simple pole, at \(s=1\) ([[dirichlet-l-function]]). The unique character modulo \(1\) gives \(\zeta(s)\). The final statements are the following four.

- **(S1)** For every \(s\in\mathbb C\): if \(\zeta(s)=0\), \(s\notin\{-2,-4,-6,\dots\}\) and \(s\ne1\), then \(\operatorname{Re}s=\tfrac12\).
- **(S2)** For every \(N\ge1\), every Dirichlet character \(\chi\) modulo \(N\) and every \(s\) with \(\operatorname{Re}s>\tfrac12\): if \(\chi\) is not principal or \(s\ne1\), then \(L(s,\chi)\ne0\).
- **(S3)** For every \(N\ge1\), every Dirichlet character \(\chi\) modulo \(N\), primitive or not, and every \(s\) with \(0<\operatorname{Re}s<1\): if \(L(s,\chi)=0\), then \(\operatorname{Re}s=\tfrac12\).
- **(S4)** The same as (S3), for primitive characters \(\chi\).

The formalization ends with five Lean declarations whose statements are these: (S1) twice, as two declarations whose types are two different constants that unfold to the same type ([[final-statement-rh]]); then (S2), (S3) and (S4). (S1) is the Riemann Hypothesis ([[riemann-hypothesis]]), stated for all \(s\in\mathbb C\) rather than in the critical strip; (S2) is the half-plane form of the Generalized Riemann Hypothesis for Dirichlet L-functions and (S3) its critical-line form ([[grh-dirichlet]]).

**Theorem 1.** (S2) implies (S1), (S3) and (S4).

(S2) is Corollary 3 of the [[one-sided-criterion]]; it is the statement that the rest of the route claims to prove. Theorem 1 is the classical passage from the half-plane to the critical line by the functional equation.

Some features of the statements are deliberate. The point \(s=1\) is a pole, not a zero; the formal statements give \(\zeta\) and \(L(\cdot,\chi)\) a finite value there ([[mathlib-junk-values]]), and (S1) and (S2) exclude it explicitly. (S1) does not exclude \(s=0\), because \(\zeta(0)=-\tfrac12\). (S3) says nothing about \(\operatorname{Re}s\le0\): for an imprimitive character, \(L(s,\chi)\) has zeros on the line \(\operatorname{Re}s=0\) (see the examples). (S4) is the special case of (S3).

## Gamma factors, Euler factors and change of level

Write \(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\) ([[gamma-function]]).

**Lemma 2 (Gamma factors).** \(\Gamma_{\mathbb R}\) has no zeros, and its poles are exactly the points \(0,-2,-4,\dots\); so \(1/\Gamma_{\mathbb R}\) is entire, with zeros exactly at these points. For \(\mathfrak a\in\{0,1\}\) and \(\operatorname{Re}s>0\), \(\Gamma_{\mathbb R}(s+\mathfrak a)\) is finite and non-zero.

*Proof.* \(\Gamma\) has no zeros and simple poles exactly at \(0,-1,-2,\dots\), so \(1/\Gamma\) is entire with zeros exactly there; and \(\pi^{-s/2}\) is entire without zeros. The poles of \(\Gamma(s/2)\) are where \(s/2\in\{0,-1,-2,\dots\}\). If \(\operatorname{Re}s>0\), then \(\operatorname{Re}\frac{s+\mathfrak a}2>0\), which is not a pole. \(\blacksquare\)

**Lemma 3 (Euler factors).** Let \(\chi\) be a Dirichlet character, \(p\) a prime and \(\operatorname{Re}s\ne0\). Then \(1-\chi(p)p^{-s}\ne0\).

*Proof.* If \(\chi(p)=0\) the factor is \(1\). Otherwise \(\chi(p)\) is a root of unity, and \(|\chi(p)p^{-s}|=p^{-\operatorname{Re}s}\ne1\). \(\blacksquare\)

**Lemma 4 (change of level).** Let \(\chi\) be a character modulo \(N\), and let \(\psi\) be the primitive character modulo \(M\mid N\) that induces it: \(\chi(n)=\psi(n)\) if \(\gcd(n,N)=1\) and \(\chi(n)=0\) otherwise ([[induced-character]]).

1. \(\chi(-1)=\psi(-1)\), so \(\chi\) and \(\psi\) have the same parity ([[character-parity]]).
2. \(\overline\chi\) is induced by \(\overline\psi\), which is primitive modulo \(M\).
3. \(\chi\) is principal exactly when \(\psi\) is the trivial character modulo \(1\), whose L-function is \(\zeta\).
4. If \(\psi\) is non-trivial or \(s\ne1\), then
\[
L(s,\chi)=L(s,\psi)\prod_{p\mid N}\bigl(1-\psi(p)p^{-s}\bigr).
\]

*Proof.* Part 1 holds because \(-1\) is prime to \(N\). For part 2, \(\overline\chi\) agrees with \(\overline\psi\) on the integers prime to \(N\), and \(\overline\psi\) is not induced from a proper divisor of \(M\), since \(\psi\) would then be as well. Part 3: \(\chi\) is principal if and only if \(\psi(n)=1\) for all \(n\) prime to \(N\), which for a primitive \(\psi\) means \(M=1\). For part 4, the Euler products give, for \(\operatorname{Re}s>1\),
\[
L(s,\chi)=\prod_{p\nmid N}\bigl(1-\psi(p)p^{-s}\bigr)^{-1}=L(s,\psi)\prod_{p\mid N}\bigl(1-\psi(p)p^{-s}\bigr),
\]
the factors with \(p\mid M\) being \(1\). Both sides are meromorphic on \(\mathbb C\) with no pole other than \(s=1\) when \(\psi\) is trivial, so the identity holds wherever stated ([[l-function-imprimitive-factors]]). \(\blacksquare\)

## The symmetry of the zeros

**Theorem 5 (functional equation).** Let \(\psi\) be a primitive character modulo \(M\), of parity \(\mathfrak a\in\{0,1\}\), that is \(\psi(-1)=(-1)^{\mathfrak a}\), and put \(\Lambda(s,\psi)=\Gamma_{\mathbb R}(s+\mathfrak a)L(s,\psi)\). If \(M>1\), \(\Lambda(s,\psi)\) is entire; if \(M=1\), \(\Lambda(s)=\Gamma_{\mathbb R}(s)\zeta(s)\) is holomorphic except for simple poles at \(s=0\) and \(s=1\). In both cases
\[
\Lambda(1-s,\psi)=\varepsilon(\psi)\,M^{s-1/2}\,\Lambda(s,\overline\psi),\qquad\varepsilon(\psi)=\frac{\tau(\psi)}{i^{\mathfrak a}\sqrt M},\quad|\varepsilon(\psi)|=1 .
\]

This is classical ([[functional-equation-dirichlet]], [[completed-dirichlet-l-function]], [[completed-zeta]]); it is not proved on this page, and it is the only input of Theorem 1 besides (S2) and Lemmas 2–4.

**Proposition 6 (symmetry of the zeros).** Let \(\chi\) be a Dirichlet character modulo \(N\), of parity \(\mathfrak a\), primitive or not, and let \(L(s,\chi)=0\) with \(\operatorname{Re}s\ne0\) and \(s\ne1\). Then \(s\) is a pole of \(\Gamma_{\mathbb R}(s+\mathfrak a)\), or \(L(1-s,\overline\chi)=0\).

*Proof.* Let \(\psi\) modulo \(M\) be the primitive character inducing \(\chi\); by Lemma 4 it has parity \(\mathfrak a\). Since \(s\ne1\), Lemma 4 gives \(0=L(s,\chi)=L(s,\psi)\prod_{p\mid N}(1-\psi(p)p^{-s})\), and the product is non-zero by Lemma 3, so \(L(s,\psi)=0\). Suppose that \(s\) is not a pole of \(\Gamma_{\mathbb R}(s+\mathfrak a)\). As \(s\ne0,1\), \(\Lambda(\cdot,\psi)\) is holomorphic at \(s\) (also when \(M=1\)), and \(\Lambda(s,\psi)=\Gamma_{\mathbb R}(s+\mathfrak a)L(s,\psi)=0\). Theorem 5 for the primitive character \(\overline\psi\) gives \(\Lambda(1-s,\overline\psi)=\varepsilon(\overline\psi)M^{s-1/2}\Lambda(s,\psi)=0\). As \(1-s\ne0,1\), \(\Lambda(\cdot,\overline\psi)\) is holomorphic at \(1-s\), and since \(1/\Gamma_{\mathbb R}\) is entire (Lemma 2),
\[
L(1-s,\overline\psi)=\Lambda(1-s,\overline\psi)\cdot\Gamma_{\mathbb R}(1-s+\mathfrak a)^{-1}=0 .
\]
Finally \(\overline\chi\) is induced by \(\overline\psi\) and \(1-s\ne1\), so Lemma 4 gives \(L(1-s,\overline\chi)=L(1-s,\overline\psi)\prod_{p\mid N}(1-\overline\psi(p)p^{s-1})=0\). \(\blacksquare\)

The hypothesis \(\operatorname{Re}s\ne0\) is used to cancel the Euler factors and to ensure \(s\ne0\); the last step needs no such hypothesis, since a zero of one factor is a zero of the product.

## Proof of Theorem 1

*(S3).* Let \(\chi\) be a character modulo \(N\) and \(L(s,\chi)=0\) with \(0<\operatorname{Re}s<1\). Then \(s\ne1\), \(1-s\ne1\) and \(\operatorname{Re}s\ne0\). By Lemma 2, \(s\) is not a pole of \(\Gamma_{\mathbb R}(s+\mathfrak a)\), so Proposition 6 gives \(L(1-s,\overline\chi)=0\). If \(\operatorname{Re}s>\tfrac12\), (S2) for \(\chi\) at \(s\) would give \(L(s,\chi)\ne0\); so \(\operatorname{Re}s\le\tfrac12\). If \(\operatorname{Re}(1-s)>\tfrac12\), (S2) for \(\overline\chi\) at \(1-s\) would give \(L(1-s,\overline\chi)\ne0\); so \(\operatorname{Re}(1-s)\le\tfrac12\). Hence \(\operatorname{Re}s=\tfrac12\).

*(S4)* is the special case of (S3) for primitive \(\chi\).

*(S1).* Let \(\zeta(s)=0\) with \(s\ne1\) and \(s\notin\{-2,-4,\dots\}\). Since \(\zeta(0)=-\tfrac12\), also \(s\ne0\), so by Lemma 2 \(s\) is not a pole of \(\Gamma_{\mathbb R}\). As \(s\ne0,1\), \(\Lambda(s)=\Gamma_{\mathbb R}(s)\zeta(s)=0\), and Theorem 5 with \(M=1\) gives \(\Lambda(1-s)=\Lambda(s)=0\). As \(1-s\ne0,1\), \(\zeta(1-s)=\Lambda(1-s)\,\Gamma_{\mathbb R}(1-s)^{-1}=0\). Now \(\zeta\) is the L-function of the character modulo \(1\), and \(s\ne1\), \(1-s\ne1\); so (S2) with \(N=1\), applied at \(s\) and at \(1-s\), gives \(\operatorname{Re}s\le\tfrac12\) and \(\operatorname{Re}(1-s)\le\tfrac12\). Hence \(\operatorname{Re}s=\tfrac12\). \(\blacksquare\)

The proof of (S1) uses no Euler factors and no restriction to the strip: a zero with \(\operatorname{Re}s\le0\) other than a trivial zero would be reflected to a zero with \(\operatorname{Re}(1-s)\ge1\), excluded by (S2).

## Examples

*Zeros on the line \(\operatorname{Re}s=0\).* Let \(\chi\) be the character modulo \(12\) induced by the character \(\chi_{-4}\) modulo \(4\). Since \(\chi_{-4}(2)=0\) and \(\chi_{-4}(3)=-1\), Lemma 4 gives \(L(s,\chi)=L(s,\chi_{-4})(1+3^{-s})\). The factor vanishes when \(3^{-s}=-1\), that is at \(s=(2k+1)\pi i/\log3\), the nearest being \(\pm2.8596\,i\). These are zeros of \(L(s,\chi)\) with real part \(0\), and they are not reflected: \(1-s\) has real part \(1\), where no L-function vanishes. Here the hypothesis \(\operatorname{Re}s\ne0\) of Proposition 6 fails, which is one reason why (S3) is restricted to \(0<\operatorname{Re}s<1\). Away from that line the factor cannot vanish; at \(\operatorname{Re}s=0.3\), for instance, \(|1+3^{-s}|\ge1-3^{-0.3}=0.2808\). Another reason is the point \(s=0\): \(L(0,\chi)=0\) for every even non-principal \(\chi\), primitive ones included.

*Trivial zeros and the point \(0\).* The trivial zeros are the poles of \(\Gamma_{\mathbb R}\) at which \(\Lambda\) is finite. At \(s=-2\), \(\Lambda(-2)=\Lambda(3)=\pi^{-3/2}\Gamma(\tfrac32)\zeta(3)=\zeta(3)/(2\pi)=0.19131\), finite and non-zero, while \(\Gamma_{\mathbb R}\) has a pole; so \(\zeta(-2)=\Lambda(-2)/\Gamma_{\mathbb R}(-2)=0\). At \(s=0\) both have poles: \(\Lambda(s)=\Lambda(1-s)\sim-1/s\), because the residue of \(\Lambda\) at \(1\) is \(\pi^{-1/2}\Gamma(\tfrac12)=1\), and \(\Gamma_{\mathbb R}(s)\sim2/s\). Hence \(\zeta(0)=-\tfrac12\), the point is not a zero, and the proof of (S1) must exclude it separately.

## Role in this problem

Theorem 1 is the last step of the route. It is a conditional deduction from (S2), which the route claims to derive from the [[one-sided-criterion]] and the [[one-sided-bound]]; nothing in this page bears on whether (S2) holds. The deduction uses only the functional equation, the Gamma function and the Euler factors. In Corollary 3 of the criterion, which passes from a character modulo \(N\) to the character it induces modulo \(18480N\), Lemma 4 is used in the opposite direction: a zero of \(L(s,\chi)\) is a zero of the product \(L(s,\chi)\prod(1-\chi(p)p^{-s})\), so no non-vanishing of Euler factors is needed there. Within the passage from (S2) to the final statements, Lemma 3 enters only in Proposition 6; it is also used in the proof of Theorem 2 of [[choice-of-d]]. Conversely, (S3) together with the classical non-vanishing of \(L(s,\chi)\) on \(\operatorname{Re}s\ge1\) ([[zeta-nonvanishing-re-one]]) gives back (S2), so (S2) and (S3) are equivalent forms of the Generalized Riemann Hypothesis for Dirichlet L-functions.

## Sources

- Lean, compared at commit `72fead10`: the five final declarations `riemannHypothesis`, `riemannZeta_eq_zero_re`, `LFunction_ne_zero_of_half_lt_re`, `LFunction_eq_zero_re`, `LFunction_eq_zero_re_of_isPrimitive` in `Main.lean`, with the definitions `RiemannZetaZerosOnLine` (S1), `DirichletLNonvanishingRightOfHalf` (S2), `DirichletLZerosOnLine` (S3), `PrimitiveDirichletLZerosOnLine` (S4) in `Statements.lean`; Mathlib's `RiemannHypothesis` is (S1) verbatim. `New.grh` (S2, in `New/Reduction/OneSidedBound.lean`); `New.zeros_on_line` (S3 from S2) and `New.zeta_zeros_on_line` (S1 from S2) in `New/Main.lean`; (S4) is obtained from (S3) directly in `Main.lean`. `New.prod_euler_factor_ne_zero` (Lemma 3, for products over the primes dividing \(N\)), `New.exists_isPrimitive_changeLevel_eq` (the existence of the primitive character \(\psi\) of Lemma 4), `New.gammaFactor_changeLevel` (Lemma 4, part 1, as the equality of the gamma factors of \(\chi\) and \(\psi\)) and `New.gammaFactor_eq_zero_or_LFunction_one_sub_eq_zero` (Proposition 6) in `Lib/Analytic/ZeroSymmetry.lean`.
- Mathlib (at the version pinned by the repository): `DirichletCharacter.conductor_inv` (Lemma 4, part 2: \(\overline\psi\) is primitive; that \(\overline\psi\) induces \(\overline\chi\) holds because changing the level commutes with inversion, `map_inv`), `DirichletCharacter.LFunction_changeLevel` (Lemma 4, part 4, whose hypothesis is on the inducing character: it is non-trivial or \(s\ne1\); the code always meets it directly, so part 3 has no declaration of its own), `DirichletCharacter.LFunction_eq_completed_div_gammaFactor`, `DirichletCharacter.IsPrimitive.completedLFunction_one_sub` and `DirichletCharacter.rootNumber` (Theorem 5), `DirichletCharacter.LFunction_modOne_eq`, `DirichletCharacter.LFunction_ne_zero_of_one_le_re`; `riemannZeta_zero`, `riemannZeta_def_of_ne_zero`, `completedRiemannZeta_one_sub`, `Complex.Gammaℝ_eq_zero_iff`, `Complex.Gammaℝ_ne_zero_of_re_pos`. The library gives \(\Gamma_{\mathbb R}\) the value \(0\) at its poles and defines \(L=\Lambda/\Gamma_{\mathbb R}\) away from \(s=0\); this agrees with the use of the entire function \(1/\Gamma_{\mathbb R}\) above. Its gamma factor of a character \(\chi\) is \(\Gamma_{\mathbb R}(s)\) for even and \(\Gamma_{\mathbb R}(s+1)\) for odd \(\chi\), as here.
- Liu, *The Rhythm of Primes*, §1.1 (p. 3: the five statements), Theorems 9.7 and 9.8 (p. 38), Appendix B, Lemma B.16 and Proposition B.17 (p. 463); the proofs above follow it.
- Davenport 2000, Chapters 5 and 9 (primitive characters, the functional equation); Montgomery–Vaughan 2007, Chapter 10; Titchmarsh 1986 (the functional equation of \(\zeta\) and its trivial zeros).
- The numerical values were computed in double precision.
