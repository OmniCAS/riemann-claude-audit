## Statement

**Notation.** \(\Lambda(n)\) is the von Mangoldt function and \(\gamma\) Euler's constant. The [[smoothed-chebyshev-functions|smoothed Chebyshev functions]] are

\[
G(x)=\sum_{n\le x}\Lambda(n)\Bigl(\frac xn-1\Bigr)-x\log x+(1+\gamma)x,\qquad
G_\chi(x)=\sum_{n\le x}\Lambda(n)\chi(n)\Bigl(\frac xn-1\Bigr)+x\,\frac{L'}{L}(1,\chi)\quad(\chi\neq1).
\]

A [[level|level]] \(\Lambda\) consists of three pieces of data: a finite set \(K\) of primitive characters that contains the trivial character and is closed under \(\psi\mapsto\psi^{-1}\); at most one “distinguished” character \(\psi_K\in K\), required to be odd and real; and a natural number \(o\). The weights are \(w(\psi_K)=1\) and \(w(\psi)=(3o+1)^{-1}\) otherwise. The [[weighted-g-lambda|weighted function]] of the level is

\[
G_\Lambda(x)=G(x)+\sum_{\psi\in K\setminus\{1\}}w(\psi)\,\operatorname{Re}G_\psi(x).
\]

A set \(S\subset\mathbb R\) **has windows of exponent \(\lambda\)** ([[windows-of-exponent]]) if for every \(y\) there is \(Y\ge y\) with \([Y,Y^\lambda]\subset S\).

**Theorem (the development's form).** For every level \(\Lambda\), every \(\lambda>1\) and every \(0<\theta<1\): if the set \(\{x:\ G_\Lambda(x)\le x^\theta\}\) has windows of exponent \(\lambda\), then \(L(s,\psi)\neq0\) for every \(\psi\in K\) and every \(\operatorname{Re}s>\theta\).

In the archive this is `UpperTheory.Comparison₂.formB : ∀ Λ : Level, Λ.FormB`, where `Level.FormBAt la` states exactly the implication above and `HasWindows` is the definition of windows; this reading comes from our reading of the source {{status:code-review}}. The theorem has a Lean proof in the archive, and the kernel replay of all modules is reported to pass by third parties {{status:third-party}}. Its mathematical proof is given in the text of the main-line paper {{status:paper}}.

**Mathematical form (main-line paper, Theorem 2.4).** Let \(H:[1,\infty)\to\mathbb R\) be measurable with \(|H(x)|\le Bx\); suppose that \(A(s)=\int_1^\infty H(x)x^{-s-1}\,dx\) (\(\operatorname{Re}s>1\)) continues to a meromorphic function on \(\mathbb C\); let \(0\le\theta<1\); suppose that every pole of \(A\) in \(\operatorname{Re}s>\theta\) is simple with real part less than 1, and that the residue at every real pole \(p>\theta\) is positive. If there are constants \(\lambda>1\) and \(C\) such that for arbitrarily large \(Y\) the inequality \(H(x)\le Cx^\theta\) holds for all \(x\in[Y,Y^\lambda]\), then \(A\) has no pole in \(\operatorname{Re}s>\theta\) {{status:paper}}.

Taking \(H=G_\Lambda\) gives the development's form (main-line paper, Corollary 2.5): the Mellin transforms of \(G\) and \(G_\chi\) are analytic at \(s=1\), their poles in \(\operatorname{Re}s>0\) are exactly the zeros \(\rho\) of \(\zeta\) and of \(L(s,\chi)\), \(L(s,\bar\chi)\), with residue \(-c_\rho/\bigl(\rho(\rho-1)\bigr)\), where \(c_\rho\ge0\) is a positive combination of the orders of vanishing {{status:paper}}. At a real zero \(\rho\in(\theta,1)\) one has \(\rho(\rho-1)<0\), so the residue is automatically positive; no assumption on the zeros is used.

**The oscillation form.** The contrapositive reads: if some \(\psi\in K\) has a zero in \(\operatorname{Re}s>\theta\), then for every \(\lambda>1\) every window \([Y,Y^\lambda]\) far enough out contains a \(y\) with \(G_\Lambda(y)>y^\theta\). The archive writes this as `Level.LandauWinAt`, but it occurs only in the file that defines it and is neither proved nor used ([[oscillation-form-unused]]) {{status:code-review}}.

## Intuition

**Why a one-sided bound suffices.** By the explicit formula, \(G_\Lambda(x)=\sum_\rho c_\rho\,x^\rho/\bigl(\rho(1-\rho)\bigr)+O(\log x)\), the sum running over the nontrivial zeros of the L-functions involved. A zero \(\rho=\beta+i\gamma_\rho\) with \(\beta>\theta\) contributes a term of size about \(x^\beta\). If \(\rho\) is real, this term is the **positive** \(c_\rho x^\beta/(\beta(1-\beta))\), which pushes \(G_\Lambda\) up; if \(\rho\) is complex, the conjugate pair contributes \(2|c|x^\beta\cos(\gamma_\rho\log x+\alpha)\), which oscillates on the logarithmic scale. On the logarithmic scale a window \([Y,Y^\lambda]\) has length \((\lambda-1)\log Y\to\infty\), so the oscillation reaches its positive peak in every window far enough out. In both cases the zero makes \(G_\Lambda\) exceed \(x^\theta\) somewhere; so only an **upper** bound is needed, only on windows, and the only sign required is that of the residue at real zeros, which comes from \(\rho(1-\rho)>0\) and the positive weights ([[positive-residue-real-zeros]], [[which-positivity-is-used]]).

**The idea of the proof.** The classical theorem of Landau ([[landau-nonnegative-coefficients]]) says that the Dirichlet integral of a non-negative function has a singularity at the real point of its abscissa of convergence. Applying it to \(Cx^\theta-H(x)\) requires this function to be non-negative for **all** large \(x\); with a bound on windows only, the argument fails. The replacement is to count Taylor coefficients: put \(u=\log x\) and, at a large real point \(\sigma\),
\[
T_k=\frac{(-1)^k}{k!}A^{(k)}(\sigma)=\int_0^\infty H(e^u)\,e^{-\sigma u}\,\frac{u^k}{k!}\,du .
\]
The kernel \(e^{-\sigma u}u^k/k!\) is concentrated near \(u\approx k/\sigma\) with relative width about \(k^{-1/2}\), so for \(k\asymp\sigma\log Y\) the coefficient \(T_k\) “sees” only one window: the upper bound on the window gives \(T_k\lesssim C(\sigma-\theta)^{-k-1}\) plus controlled tails. On the other hand, if \(A\) has a pole in \(\operatorname{Re}s>\theta\), take the pole nearest to \(\sigma\), at distance \(r<\sigma-\theta\); it contributes \(R\,r^{-k-1}\) to \(T_k\) (a real pole, \(R>0\)) or \(2|R|r^{-k-1}\cos(\alpha+(k+1)\varphi)\) (a conjugate pair, where the cosine is at least \(\tfrac12\) for a positive proportion of \(k\)), and the other poles are pushed down by Cauchy's estimate. Since \(r^{-1}>(\sigma-\theta)^{-1}\), the two are incompatible as \(k\to\infty\) ([[taylor-window-lemmas]], [[pole-location-lemmas]], [[windowed-landau-pole-data]]) {{status:paper}}. The archive's proof follows the same idea, stated in the logarithmic variable through [[pole-datum|pole data]] of a Laplace transform and an [[integrated-window-hypothesis|integrated window hypothesis]] {{status:code-review}}.

## Examples

**A toy L-function with a real zero.** Let \(f(s)=1-2^{3/4-s}\). Its zeros are exactly \(s=\tfrac34+2\pi ik/\log2\) (\(k\in\mathbb Z\)), including the real zero \(\tfrac34\). The logarithmic derivative is
\[
-\frac{f'}{f}(s)=\sum_{k\ge1}b_{2^k}\,2^{-ks},\qquad b_{2^k}=-2^{3k/4}\log2<0 .
\]
Define, in analogy with \(G_\chi\), \(G_f(x)=\sum_{n\le x}b_n(x/n-1)+x\,\tfrac{f'}{f}(1)\); rearranging,
\[
G_f(x)=\log2\Bigl(\sum_{2^k\le x}2^{3k/4}+x\sum_{2^k>x}2^{-k/4}\Bigr)>0 .
\]
Its Mellin transform \(\bigl(-\tfrac{f'}{f}(s)\bigr)/\bigl(s(s-1)\bigr)+\tfrac{f'}{f}(1)/(s-1)\) is analytic at \(s=1\), and its residue at the real zero \(\tfrac34\) is \(1/(\tfrac34\cdot\tfrac14)=\tfrac{16}3\). Numerically, \(G_f(x)/x^{3/4}\) is a periodic function of \(\log_2x\) that swings between \(5.31\) and \(5.37\), with mean exactly \(16/3\approx5.333\); the complex zeros \(\tfrac34\pm2\pi ik/\log2\) only add a small oscillation of mean zero. So for every \(\theta<\tfrac34\) the upper bound \(G_f(x)\le Cx^\theta\) fails on every window far enough out, in agreement with the theorem. Note that all coefficients \(b_n\) are **negative**: what matters is not the sign of the coefficients but the sign of the residue at the real zero.

**Why the intervals must grow.** Take \(H(x)=x^{0.8}\cos(\log x)\); then \(A(s)=(s-0.8)/\bigl((s-0.8)^2+1\bigr)\), with poles \(0.8\pm i\) and no real pole. The upper bound \(H(x)\le x^{0.6}\) holds on each interval \([e^{\pi/2+2\pi j},e^{3\pi/2+2\pi j}]\) where \(\cos(\log x)\le0\); these intervals have a fixed endpoint ratio \(e^\pi\approx23\), a fixed length \(\pi\) on the logarithmic scale, and are not windows of exponent \(\lambda>1\). A window \([Y,Y^{3/2}]\) of exponent \(\tfrac32\) is \([U,\tfrac32U]\) on the logarithmic scale; for \(U=\log Y\ge4\pi\) (that is \(Y\ge2.9\cdot10^5\)) its length exceeds \(2\pi\), so it contains a point with \(\cos(\log x)=1\), where \(H(x)=x^{0.8}>x^{0.6}\). A bound on intervals of fixed ratio therefore proves nothing; that the windows grow with \(Y\) is why the theorem holds.

**\(\zeta\) itself.** §2.6 of the main-line paper plots \((G(x)-\log2\pi)/\sqrt x\) from the primes up to \(2\cdot10^6\): under RH it should stay within \(\pm(2+\gamma-\log4\pi)\approx\pm0.0462\) (up to a very small term). The criterion says that it suffices to prove \(G(x)\le C_\varepsilon x^{1/2+\varepsilon}\) on a sequence of windows.

![The normalised G function of the toy example](figures/landau-toy.svg)

*Figure: \(G_f(x)/x^{3/4}\) for the example above: it is periodic in \(\log_2x\) with mean the residue \(16/3\) at the real zero, so \(G_f\) exceeds \(x^\theta\) (\(\theta<\tfrac34\)) on every window far enough out.*

![The normalised smoothed Chebyshev function](figures/g-normalised.svg)

*Figure: \(\zeta\) itself: \((G(x)-\log2\pi+T(x))/\sqrt x\) stays inside the bound \(\pm(2+\gamma-\log4\pi)\) given by RH for all \(x\le10^7\), never reaching half of it; see [the computations](#/computations?at=g-function-bound).*

## Role in this problem

**Place.** This is the second of the five steps of the main-line paper, and the only place where zeros enter the argument: everything after it serves an upper bound for \(G_\Lambda\) on windows and never mentions zeros again.

**The path in the development.** The final assembly `UpperTheory.Top.zeroFreeAll_of_topG` calls `zeroFreeOn_of_tiedWin_cyc` with \(\lambda=\tfrac32\), which uses `UpperTheory.Comparison₂.formB`; `formB` writes the level as a [[character-family|character family]] (`UpperTheory.Comparison₂.level_family`) and calls `Deduction.zeroFree_of_rpow_window`, which reduces through `Deduction.lemmaL` to `Deduction.poleData` and `Deduction.landau_window` {{status:code-review}}.

**What it reduces to what.** For a primitive character \(\psi\), take the [[cyclotomic-level|cyclotomic level]] (\(K\) consists of the primitive characters inducing the members of \(\langle\psi\rangle\), with no distinguished character). The criterion then reduces (ZF) ([[zf-statement]]) to: for every small \(\varepsilon\), the set \(\{x:\ G_\Lambda(x)\le x^{1/2+C\varepsilon}\}\) has windows of exponent \(\tfrac32\), which is the [[window-inequality|window inequality]]; take \(\theta=\tfrac12+C\varepsilon\) and let \(\varepsilon\to0\) ([[main-theorem-analytic]]) {{status:paper}}. The task of Parts III–IX is to prove this window inequality for the data families actually constructed.

**Why windows are needed.** Downstream, the host fields and the auxiliary pairs of primes \((q,d)\) supply the required bounds only on windows that depend on the pair; Result 5 of the main-line paper likewise states the square-root bounds for the twisted characters on ranges \(Y\le y\le Y^K\) {{status:paper}}. A criterion that requires all large \(x\) could not use such inputs.

**The strength is not reduced.** Since \(1\in K\) and \(\zeta\) has zeros on \(\operatorname{Re}s=\tfrac12\), the criterion itself shows that for \(\theta<\tfrac12\) the upper bound fails in every window far enough out; conversely, GRH and the explicit formula give \(G_\Lambda(x)\le x^{1/2+\varepsilon}\) for all large \(x\). So the window inequality with exponent \(\tfrac12+\varepsilon\) has the same strength as GRH for the characters of \(K\) ([[window-inequality-strength]]) {{status:paper}}. The criterion is a translation, not a weakening: the difficulty moves unchanged to the window inequality.

## Common pitfalls

- **Thinking that non-negative coefficients are used.** Landau's classical theorem needs non-negative coefficients; this one does not. The coefficients \(\Lambda(n)\bigl(1+\sum_{\psi\neq1}w(\psi)\operatorname{Re}\psi(n)\bigr)\) of a cyclotomic level happen to be non-negative, but the proof does not use this; in the toy example above all coefficients are negative and the conclusion still holds. What is used is only the one-sided upper bound and the positivity of the residue at real poles {{status:paper}}.
- **Thinking that “windows” means “all large \(x\)”.** The hypothesis only asks for a sparse sequence of ever longer intervals \([Y,Y^\lambda]\); the conclusion is the same as for the version that requires all large \(x\). Conversely, intervals \([Y,cY]\) of fixed ratio are not enough, as the second example shows.
- **Thinking that the oscillation form is proved.** `Level.LandauWinAt` is only stated; what is used is the implication form `FormB` {{status:code-review}}. The two are mathematically equivalent and the difference is harmless, but “the development records the oscillation form” should not be read as “the development proves the oscillation form”.
- **Thinking that the criterion contains the difficulty of RH.** The criterion is an unconditional theorem with no assumption on the location of zeros; it is no harder than Landau's theorem plus an estimate of Taylor coefficients. All the difficulty is in the window inequality.
- **Making too much of the constant \(C\).** The development's form takes \(C=1\), the mathematical form allows any constant; enlarging \(\theta\) slightly absorbs the constant, and the two are equivalent.

## Sources

- Main-line paper (paper-adriazola-route) §2.1 (definitions (2.1)–(2.2) of \(G\), \(G_\chi\), Mellin transforms (2.3)–(2.5)), §2.2 (Lemmas 2.1–2.3), §2.3 Theorem 2.4 (the window theorem and its proof), §2.4 Corollary 2.5 (upper bound for a positive combination), §2.6 (numerical picture), §1.1 Results 1 and 5, §7.4 (the function \(G_\Xi\) of the final assembly and the weights \(1/(3o+1)\)).
- Code-map guide (paper-jaswal-zenodo) §3.2 (`Level.cyc`, `Level.Gm`, `Level.wt`), §3.3 Theorem 3.2 (the archive's window form and a sketch of its proof, `landau_window_key`, `landau_dichotomy`, `landau_nearest`, `landau_window`), Remark 3.7 (no reference known for the deduction as a whole).
- Zeta-case guide (paper-rubinstein-zeta) §I.1 (Landau's lemma on intervals), proved in Part II §1.
- Reader's map repo-community-issue5 (the final path of the window criterion in the exported constant table).
- Landau 1905 (E. Landau, Über einen Satz von Tschebyschef, Math. Ann. 61): Landau's theorem for non-negative coefficients; Montgomery–Vaughan 2007 (applications of Landau's theorem, as cited by the zeta-case guide).
- Archive: `src/Development/AutomorphicArithmetic/PrimitiveCosets/Imports.lean` (`UpperTheory.Comparison₂.formB`); `src/Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/Window.lean` (`HasWindows`, `Level.LandauWinAt`, `Level.FormBAt`, `Level.FormB`); `src/Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/ExplicitFormulaErrorOfHostConditions.lean` (`Level`, `Level.wt`, `Level.Gm`, `Level.ZeroFreeAbove`); `src/Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/PrimePairSizeCondition.lean` (`KSet`); `src/Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/ZeroFreeOfRpowWindow.lean`, `lemmaL.lean`, `landauWindow.lean`, `poleData.lean`; `src/Development/AutomorphicArithmetic/DedekindLFunctions/LandauZeroFreeCriterion.lean` (`PoleData`, `WindowHypU`); `src/Development/AutomorphicArithmetic/DedekindLFunctions/CharFamily.lean` (`CharFamily`, `Gchi`, `WindowHyp`); `src/Development/AutomorphicArithmetic/CharacterBoxes/ZeroFreeAllOfTopG.lean` (`UpperTheory.Top.zeroFreeAll_of_topG`); `src/Development/AutomorphicArithmetic/CharacterBoxes/EveryCharacter.lean` (`la := 3 / 2`).
- The MIT verification record (verify-mit-sutherland): `leanchecker` replay of all modules.
