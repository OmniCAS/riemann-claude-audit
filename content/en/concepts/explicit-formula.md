## Statement

Let \(\rho\) run over the non-trivial zeros of \(\zeta\) (with multiplicity), and let \(\psi_0(x)\) be \(\psi\) with the average of the left and right limits taken at the jumps.

1. **The explicit formula for \(\psi\)** (Riemann–von Mangoldt). For \(x>1\),
\[
\psi_0(x)=x-\lim_{T\to\infty}\sum_{|\operatorname{Im}\rho|<T}\frac{x^\rho}\rho-\log2\pi-\frac12\log\bigl(1-x^{-2}\bigr).
\]
The zero sum converges only conditionally and is taken as a limit of symmetric truncations; the last term is minus the sum \(\sum_{k\ge1}x^{-2k}/(2k)\) over the trivial zeros \(-2,-4,\dots\) ([[trivial-zeros]]).
2. **Truncated form.** For \(2\le T\le x\), \(\psi(x)=x-\sum_{|\operatorname{Im}\rho|\le T}x^\rho/\rho+O\bigl(\tfrac xT\log^2(xT)+\log x\bigr)\).
3. **Smoothed form** (as written in this book). For \(x\ge1\), the smoothed Chebyshev function \(G(x)=\sum_{n\le x}\Lambda(n)(x/n-1)-x\log x+(1+\gamma)x\) satisfies
\[
G(x)=\log2\pi+\sum_\rho\frac{x^\rho}{\rho(1-\rho)}-\sum_{k\ge1}\frac{x^{-2k}}{2k(2k+1)},
\]
with an absolutely convergent zero sum.
4. **Characters.** For a primitive \(\chi\neq1\), \(\psi(x,\chi)\) ([[twisted-chebyshev]]) has a formula of the same shape: the main term \(x\) disappears (\(L(s,\chi)\) has no pole at \(s=1\)), the constant term and the term of the trivial zeros change with the parity of \(\chi\) ([[character-parity]]), and the zero sum runs over the non-trivial zeros of \(L(s,\chi)\).

**Derivation of (3).** By Mellin inversion ([[mellin-transform]]), for \(c>1\), \(G(x)=\tfrac1{2\pi i}\int_{(c)}F(s)x^s\,ds\) with \(F(s)=-\tfrac{\zeta'}{\zeta}(s)\tfrac1{s(s-1)}-\tfrac1{(s-1)^2}+\tfrac{1+\gamma}{s-1}\) ([[mellin-transform-chebyshev]]). \(F\) is analytic at \(s=1\) and decays like \(|s|^{-2}\log|s|\) on vertical lines. Move the line of integration to the left ([[contour-shift-residues]]) and collect the residues: at a zero \(\rho\), \(-x^\rho/\bigl(\rho(\rho-1)\bigr)=x^\rho/\bigl(\rho(1-\rho)\bigr)\); at \(s=0\), where \(\tfrac1{s(s-1)}\) has residue \(-1\) and \(\zeta'/\zeta(0)=\log2\pi\), the value \(\log2\pi\); at a trivial zero \(-2k\), \(-x^{-2k}/\bigl(2k(2k+1)\bigr)\). For \(x>1\) the remaining vertical integral tends to 0 as the line moves left; \(x=1\) follows by continuity. The existence and distribution of the zeros use the Hadamard product ([[hadamard-product]]) and the zero count ([[zero-counting-riemann-von-mangoldt]]).

**Averages at the jumps.** At a prime power \(x=p^k\), \(\psi_0(x)=\psi(x)-\tfrac12\log p\), for instance \(\psi_0(7)=\log60+\tfrac12\log7=\log420-\tfrac12\log7\): at a jump the zero sum converges to the midpoint of the left and right limits, the same phenomenon as for Fourier series at a jump.

## Intuition

The explicit formula is an exact identity “prime side = zero side”: the main term \(x\) comes from the pole of \(\zeta\), and each zero \(\rho=\beta+i\gamma_\rho\) contributes a term of amplitude \(x^\beta\) oscillating in \(\log x\) with frequency \(\gamma_\rho\). The further right the zeros, the larger the error; RH is equivalent to all amplitudes being \(\sqrt x\). The benefit of the smoothed form is the factor \(\rho(1-\rho)\): under RH, \(\rho(1-\rho)=\tfrac14+\gamma_\rho^2>0\), and \(\sum_\rho\tfrac1{\rho(1-\rho)}=2+\gamma-\log4\pi\approx0.0462\), so
\[
|G(x)-\log2\pi|\le(2+\gamma-\log4\pi)\sqrt x+O(x^{-2}).
\]
More concretely, under RH a pair of conjugate zeros \(\tfrac12\pm i\gamma_\rho\) contributes exactly \(2\sqrt x\cos(\gamma_\rho\log x)/(\tfrac14+\gamma_\rho^2)\), with no phase. So the normalized quantity \(\bigl(G(x)-\log2\pi+T(x)\bigr)/\sqrt x\) (\(T\) the sum over the trivial zeros) is an almost periodic function of \(\log x\), \(\sum_{\gamma_\rho>0}2\cos(\gamma_\rho\log x)/(\tfrac14+\gamma_\rho^2)\), whose frequencies are the ordinates of the zeros. Its maximum \(2+\gamma-\log4\pi\) is reached only when all cosines equal 1 at once, and \(x=1\) is such a point; for \(x>1\) they are never all equal to 1, and can only come close to 1 together at very large \(x\).

## Examples

**\(x=1\): an identity by hand.** The left side is \(G(1)=1+\gamma\) (the sum is empty). On the right, \(\sum_\rho\tfrac1{\rho(1-\rho)}=2+\gamma-\log4\pi\) (the classical value) and \(\sum_{k\ge1}\tfrac1{2k(2k+1)}=\sum_{k\ge1}\bigl(\tfrac1{2k}-\tfrac1{2k+1}\bigr)=1-\log2\). So
\[
\log2\pi+(2+\gamma-\log4\pi)-(1-\log2)=1+\gamma ,
\]
since \(\log2\pi-\log4\pi+\log2=0\). The two sides agree exactly. This is another way of saying that the almost periodic function above reaches its maximum \(2+\gamma-\log4\pi\) at \(x=1\); on \(2\le x\le10^7\) the computations section finds a maximum of only about \(40\%\) of it (\(0.01867\)).

**\(x=10^6\): the first zero.** The first zero \(\rho_1=\tfrac12+14.134725\,i\) gives \(\rho_1(1-\rho_1)=\tfrac14+14.134725^2\approx200.04\). Together with its conjugate it contributes \(2\sqrt x\cos(14.134725\log x)/200.04\); with \(\log10^6\approx13.8155\) the cosine is about \(0.878\) and the term about \(8.78\). So \(\log2\pi+8.78\approx10.61\); adding the first 100 zeros gives \(11.045\), while computing from the definition gives \(G(10^6)\approx11.040\). The truncated zero sum converges slowly, with an error of the order of \(\sqrt x/T\). For the normalized quantity \((G(x)-\log2\pi)/\sqrt x\) up to \(10^7\) against its RH bound \(0.0462\) see the computations section ([computation](#/computations?at=g-function-bound)); for the zeros themselves see [computation](#/computations?at=zeta-zeros-1000).

## Role in this problem

- **Part I does not use the explicit formula.** The windowed Landau criterion only uses the Mellin transform of \(G\): where its poles are and what its residues are (the main-line paper §2.1, Theorem 2.4) {{status:paper}}. The explicit formula serves only to explain the numerical picture (the main-line paper §2.6) and to show that the window inequality is as strong as GRH ([[window-inequality-strength]], [[chebyshev-normalisation-heuristic]]) {{status:paper}}.
- **Part VIII uses the truncated form.** The main-line paper §8.1 lists the truncated explicit formula for characters as the classical input (C4), from which Lemma 8.1 bounds \(\psi(u,\chi)\) under a zero-free box {{status:paper}}. The archive writes the truncated explicit formulas for \(\psi\) and \(\psi(x,\chi)\) as two propositions, `GlobalTheory.Mem.An.ExplZeta` and `ExplChi`, placed in its directory of statements taken from the literature, and derives `GlobalTheory.T.norm_psi0_add_zsum_le_of_isPrimitive` from them together with `LogDerOne` {{status:code-review}}. How these hypotheses are discharged in the final theorems belongs to the literature module of Part X ([[literature-module]]) and has not been traced by us {{status:unverified}}.

## Common pitfalls

- **The constant term.** In the formula for \(\psi\) the constant is \(-\log2\pi\), in the formula for \(G\) it is \(+\log2\pi\): the sign comes from the residue \(-1\) of the kernel \(\tfrac1{s(s-1)}\) at \(s=0\).
- **The shape of the remainder.** For \(G\) the term of the trivial zeros is \(O(x^{-2})\); for \(G_\chi\) the corresponding remainder is \(O(\log x)\). Each statement is right for its own function.
- **Names.** One step of the assembly is named “explicit formula error”; it is a one-line rewriting with none of the analytic content of the explicit formula ([[explicit-formula-naming]]) {{status:paper}}.

## Sources

- Davenport 2000 (*Multiplicative Number Theory*): the explicit formulas for \(\psi\) and \(\psi(x,\chi)\) and their truncated forms.
- Ingham 1932 (*The Distribution of Prime Numbers*); Montgomery–Vaughan 2007 (*Multiplicative Number Theory I*): smoothed forms and the value of \(\sum_\rho1/(\rho(1-\rho))\).
- Main-line paper (paper-adriazola-route) §2.1 ((2.3)–(2.5)), §2.6 (the explicit formula and the numerical picture), §8.1 (C4), Lemma 8.1.
- Archive: `src/Development/AbelianVarietyTheory/PublishedTheorems/AutomorphicForms₂/ExplZeta.lean`, `ExplChi.lean`; `src/Development/AbelianVarietyTheory/Proofs/IwasawaDecomposition/Psi0TruncatedExplicitFormulaStatement.lean` (`GlobalTheory.T.norm_psi0_add_zsum_le_of_isPrimitive`).
