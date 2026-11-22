## Statement

Let \(\chi\) be a [[dirichlet-character|Dirichlet character]] modulo \(N\), [[induced-character|induced]] by the primitive character \(\chi^*\) modulo \(N^*\) (\(N^*\mid N\)). Then, as meromorphic functions on \(\mathbb C\),

\[
L(s,\chi)=L(s,\chi^*)\prod_{p\mid N}\bigl(1-\chi^*(p)\,p^{-s}\bigr).
\]

The factors with \(p\mid N^*\) equal 1 (since \(\chi^*(p)=0\)), so the genuinely extra factors are those with \(p\mid N\), \(p\nmid N^*\).

**Proof.** For \(\operatorname{Re}s>1\), compare the two [[euler-product|Euler products]] prime by prime: for \(p\nmid N\), \(\chi(p)=\chi^*(p)\) and the factors agree; for \(p\mid N\), \(\chi(p)=0\), so the factor on the left is 1, while on the right the factor \((1-\chi^*(p)p^{-s})^{-1}\) of \(L(s,\chi^*)\) is cancelled by the multiplied \(1-\chi^*(p)p^{-s}\). Both sides are meromorphic on \(\mathbb C\), so by uniqueness the identity holds for all \(s\). When \(\chi\) is trivial both sides have a pole at \(s=1\).

**Where the extra zeros are.** Let \(p\mid N\), \(p\nmid N^*\). Then \(|\chi^*(p)|=1\); write \(\chi^*(p)=e^{i\theta}\). The factor \(1-\chi^*(p)p^{-s}\) is entire, and its zeros are exactly
\[
s=\frac{i(\theta+2\pi k)}{\log p}\qquad(k\in\mathbb Z),
\]
all on the imaginary axis \(\operatorname{Re}s=0\), all simple, spaced \(2\pi/\log p\) apart. On \(\operatorname{Re}s>0\), \(|\chi^*(p)p^{-s}|=p^{-\operatorname{Re}s}<1\), so the factor does not vanish ([[euler-factor-nonvanishing]]).

**Corollary.** On \(\operatorname{Re}s>0\) (in particular in the critical strip \(0<\operatorname{Re}s<1\)), \(L(s,\chi)\) and \(L(s,\chi^*)\) have the same zeros, with the same orders.

In Mathlib this is `DirichletCharacter.LFunction_changeLevel`: it is stated for `changeLevel hMN χ`, the product runs over all prime factors of \(N\), and the hypothesis “\(\chi\neq1\) or \(s\neq1\)” excludes the conventional value of the trivial character at the pole.

## Intuition

The L-function of an imprimitive character is the primitive one with a few Euler factors left out. Removing a factor \((1-\alpha p^{-s})^{-1}\) (\(|\alpha|=1\)) means multiplying by \(1-\alpha p^{-s}\), whose modulus lies between \(1-p^{-\sigma}\) and \(1+p^{-\sigma}\) and which is periodic in \(t=\operatorname{Im}s\) with period \(2\pi/\log p\); it can reach 0 only when \(\sigma=0\). So these factors change only the zeros on the imaginary axis, and the mathematics in the critical strip is determined entirely by the primitive character.

## Examples

**Modulo 15, induced by \(\chi_{-3}\)** (the values of the character are in [[induced-character]]). \(N=15\), \(N^*=3\): the factor at \(p=3\) is 1, the factor at \(p=5\) is \(1-\chi_{-3}(5)5^{-s}=1+5^{-s}\). So
\[
L(s,\chi)=L(s,\chi_{-3})\,(1+5^{-s}).
\]
- \(s=1\): \(L(1,\chi_{-3})=1-\tfrac12+\tfrac14-\tfrac15+\cdots=\tfrac{\pi}{3\sqrt3}\approx0.604600\), and multiplying by \(\tfrac65\) gives \(L(1,\chi)\approx0.725520\) (summing the series modulo 15 numerically gives \(0.7255197\)).
- \(s=0\): \(L(0,\chi_{-3})=\tfrac13\) and the factor is 2, so \(L(0,\chi)=\tfrac23\).
- The extra zeros: \(5^{-s}=-1\), `i.e`. \(s=(2k+1)\pi i/\log5\), \(k\in\mathbb Z\); the ones closest to the real axis are \(\pm1.95198\,i\). There is not a single extra zero in the critical strip.

**The order of the zero of a trivial character at \(s=0\).** \(L(s,\mathbf 1_6)=\zeta(s)(1-2^{-s})(1-3^{-s})\). Both factors have a simple zero at \(s=0\), while \(\zeta(0)=-\tfrac12\neq0\), so \(L(s,\mathbf 1_6)\) has a double zero at \(s=0\); in general, the order of the zero of \(L(s,\mathbf 1_N)\) at \(s=0\) is the number of distinct prime factors of \(N\). The other zeros on the imaginary axis are \(2\pi ik/\log2\) and \(2\pi ik/\log3\) (\(k\neq0\)); the two families meet only at \(s=0\), since \(\log2/\log3\) is irrational.

The examples in [[dirichlet-l-function]] (modulo 12 induced by \(\chi_4\), and the trivial character modulo 3) show the same phenomenon.

## Role in this problem

- **From primitive to all characters: \((\mathrm{ZF})\Rightarrow(\mathrm{ZF}^*)\).** If every primitive character is non-zero on \(\operatorname{Re}s>\tfrac12\), then by the relation on this page and the non-vanishing of the Euler factors so is every character ([[zf-implies-zf-star]]). In the archive, the type of `UpperTheory.Top.imprimitive` is exactly this implication {{status:code-review}}. One also needs that \(\chi\neq\mathbf 1_N\) implies \(\chi^*\neq\mathbf 1_1\) ([[induced-character]]).
- **The endgame: (S3) from the primitive case.** This site's certified `RHAudit.factor_ne_zero` proves \(1-\psi(p)p^{-s}\neq0\) for \(\operatorname{Re}s>0\) (using only \(|\psi(p)|\le1\)), and `RHAudit.prim_zero` uses `LFunction_changeLevel` to turn a zero of \(L(s,\chi)\) in the critical strip into a zero of \(L(s,\chi^*)\) ([[critical-line-all]], [[endgame-reduction]]) {{status:certified}}. So (S3), stated for all characters, has the same strength as (S4), stated for primitive characters only ([[final-statement-critical-line-all]]).
- **One of the standard facts of the endgame** ([[standard-facts-m1-m10]]): among the Mathlib facts used by the endgame, this relation (together with \(|\chi(n)|\le1\)) is the only one that concerns imprimitive characters.

## Common pitfalls

- **“Imprimitive L-functions have more zeros” holds only on the imaginary axis.** When zeros are counted or located (zero counting, GRH), one looks only at the critical strip, where there is no difference.
- **The functional equation does not apply directly to imprimitive characters.** The extra factors \(1-\chi^*(p)p^{-s}\) are not symmetric under \(s\mapsto1-s\); the endgame always passes to \(\chi^*\) first.
- **The trivial zeros in the left half-plane do not change.** The extra factors are entire, so \(L(s,\chi)\) keeps all trivial zeros of \(L(s,\chi^*)\) on \(\operatorname{Re}s<0\); it only gains zeros on the imaginary axis.

## Sources

- Davenport 2000 (*Multiplicative Number Theory*): L-functions of induced characters.
- Mathlib (pinned version, tag v4.33.1): `Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` (`LFunction_changeLevel`); `Mathlib/NumberTheory/DirichletCharacter/Basic.lean` (`changeLevel_primitiveCharacter`).
- Code-map guide (paper-jaswal-zenodo) §2.2 (the reduction from primitive to all characters).
- Archive: `src/Development/AutomorphicArithmetic/CharacterBoxes/Imprimitive.lean` (`UpperTheory.Top.imprimitive`); `src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean` (`Claim.factor_ne_zero`, `Claim.prim_zero`).
- This repository: `lean/Solution/Endgame.lean` (`RHAudit.factor_ne_zero`, `RHAudit.prim_zero`), `lean/comparator/endgame.json`.
