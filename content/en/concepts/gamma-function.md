## Content

### The Gamma function

For \(\operatorname{Re}s>0\) the **Gamma function** is
\[
\Gamma(s)=\int_0^\infty e^{-t}\,t^{s-1}\,dt .
\]
Integration by parts gives \(\Gamma(s+1)=s\Gamma(s)\), hence \(\Gamma(n+1)=n!\). Writing this recursion as \(\Gamma(s)=\Gamma(s+k)/\bigl(s(s+1)\cdots(s+k-1)\bigr)\) continues \(\Gamma\), one vertical strip at a time, to a meromorphic function on \(\mathbb C\). Its only poles are simple poles at \(s=0,-1,-2,\dots\), with residue \((-1)^n/n!\) at \(s=-n\).

\(\Gamma\) satisfies the reflection and duplication formulas
\[
\Gamma(s)\Gamma(1-s)=\frac{\pi}{\sin\pi s},\qquad \Gamma(s)\Gamma\bigl(s+\tfrac12\bigr)=2^{1-2s}\sqrt\pi\,\Gamma(2s).
\]
By the reflection formula \(\Gamma\) has no zeros: if \(\Gamma(s_0)=0\), then, since the right side \(\pi/\sin\pi s\) never vanishes, \(\Gamma(1-s)\) would have to have a pole at \(s_0\), that is, \(s_0\in\{1,2,3,\dots\}\); but there \(\Gamma(s_0)=(s_0-1)!\neq0\). So \(1/\Gamma\) is entire, with zeros exactly at \(0,-1,-2,\dots\). On \((0,\infty)\), \(\Gamma\) is the only function with \(\Gamma(1)=1\), \(\Gamma(x+1)=x\Gamma(x)\) and \(\log\Gamma\) convex (Bohr–Mollerup).

Stirling's formula describes the size of \(\Gamma\). On the real axis \(\Gamma(x)\sim\sqrt{2\pi/x}\,(x/e)^x\); in a vertical strip \(a\le\sigma\le b\), as \(|t|\to\infty\),
\[
|\Gamma(\sigma+it)|\sim\sqrt{2\pi}\,|t|^{\sigma-1/2}e^{-\pi|t|/2}.
\]
On the critical line there is an exact formula: by the reflection formula and \(\overline{\Gamma(s)}=\Gamma(\bar s)\), \(|\Gamma(\tfrac12+it)|^2=\Gamma(\tfrac12+it)\Gamma(\tfrac12-it)=\pi/\cosh\pi t\). The logarithmic derivative \(\psi=\Gamma'/\Gamma\) satisfies
\[
\psi(s)=-\gamma-\frac1s+\sum_{n\ge1}\Bigl(\frac1n-\frac1{s+n}\Bigr),
\]
and it appears in the partial fraction expansion of \(\zeta'/\zeta\) ([[hadamard-product]]).

### The archimedean factors

Put
\[
\Gamma_{\mathbb R}(s)=\pi^{-s/2}\,\Gamma(s/2),\qquad \Gamma_{\mathbb C}(s)=2(2\pi)^{-s}\,\Gamma(s).
\]
\(\Gamma_{\mathbb R}\) has simple poles only at \(s=0,-2,-4,\dots\), no zeros, \(\Gamma_{\mathbb R}(1)=1\), and residue 2 at \(s=0\); for \(\operatorname{Re}s>0\) both \(\Gamma\) and \(\Gamma_{\mathbb R}\) are holomorphic and non-zero. By the duplication formula,
\[
\Gamma_{\mathbb R}(s)\,\Gamma_{\mathbb R}(s+1)=\pi^{-s-1/2}\,\Gamma\bigl(\tfrac s2\bigr)\Gamma\bigl(\tfrac{s+1}2\bigr)=\pi^{-s-1/2}\cdot2^{1-s}\sqrt\pi\,\Gamma(s)=\Gamma_{\mathbb C}(s).
\]
The archimedean factor of \(\zeta\) is \(\Gamma_{\mathbb R}(s)\); a Dirichlet character takes \(\Gamma_{\mathbb R}(s)\) or \(\Gamma_{\mathbb R}(s+1)\) according to its [[character-parity|parity]] ([[completed-dirichlet-l-function]]). Some books omit the factor 2 in \(\Gamma_{\mathbb C}\), so the normalisation must be checked when quoting formulas.

## Intuition

\(\Gamma_{\mathbb R}\) is the Euler factor at the "infinite prime". With the multiplicative Haar measure \(d^\times x=dx/|x|\) on \(\mathbb R^\times\), for \(\operatorname{Re}s>0\),
\[
\int_{\mathbb R^\times}e^{-\pi x^2}|x|^s\,d^\times x=2\int_0^\infty e^{-\pi x^2}x^{s-1}\,dx=\pi^{-s/2}\Gamma(s/2)=\Gamma_{\mathbb R}(s).
\]
Do the same integral over the \(p\)-adic numbers: take the multiplicative Haar measure \(d^\times x\) on \(\mathbb Q_p^\times\) giving \(\mathbb Z_p^\times\) measure 1, and decompose \(\mathbb Z_p\setminus\{0\}\) into the sets \(p^k\mathbb Z_p^\times\) with \(k\ge0\); for \(\operatorname{Re}s>0\),
\[
\int_{\mathbb Z_p\setminus\{0\}}|x|_p^s\,d^\times x=\sum_{k\ge0}p^{-ks}=\bigl(1-p^{-s}\bigr)^{-1}.
\]
So the local factors of the Euler product and \(\Gamma_{\mathbb R}\) are values of the same kind of integral at different places ([[hecke-characters]]). Adding \(\Gamma_{\mathbb R}\) to the Euler product makes the functional equation symmetric, \(\Lambda(1-s)=\Lambda(s)\) ([[completed-zeta]]).

\(\Gamma\) decays exponentially in the vertical direction: \(|\Gamma_{\mathbb R}(\sigma+it)|\) is about \(|t|^{(\sigma-1)/2}e^{-\pi|t|/4}\). Since \(\zeta\) grows at most polynomially in vertical strips, the completed zeta function decays rapidly in the vertical direction, which is the analytic basis for shifting lines of integration. In the ratio \(\Gamma_{\mathbb R}(s)/\Gamma_{\mathbb R}(1-s)\) of the asymmetric functional equation the two exponential decays cancel, and its modulus is about \((|t|/2\pi)^{\sigma-1/2}\); this determines the growth of \(\zeta\) in the left half-plane ([[functional-equation-zeta]]).

## Examples

With \(t=u^2\), \(\Gamma(\tfrac12)=\int_0^\infty e^{-t}t^{-1/2}dt=2\int_0^\infty e^{-u^2}du=\sqrt\pi\). Hence \(\Gamma_{\mathbb R}(1)=\pi^{-1/2}\Gamma(\tfrac12)=1\) and \(\Gamma_{\mathbb R}(2)=\pi^{-1}\). The reflection formula at \(s=\tfrac12\) gives \(\Gamma(\tfrac12)^2=\pi\), in agreement; in the duplication formula at \(s=\tfrac12\) both sides equal \(\sqrt\pi\).

Near \(s=-1\), \(\Gamma(s)=\Gamma(s+2)/\bigl(s(s+1)\bigr)\), so \((s+1)\Gamma(s)\to\Gamma(1)/(-1)=-1=(-1)^1/1!\). Near \(s=0\), \(s\Gamma_{\mathbb R}(s)=2\pi^{-s/2}\cdot\tfrac s2\Gamma(\tfrac s2)\to2\).

Stirling's formula at \(x=5\) gives \(\sqrt{2\pi/5}\,(5/e)^5\approx1.1210\times21.056\approx23.604\), while \(\Gamma(5)=4!=24\). The ratio \(24/23.604\approx1.0168\) agrees with the next correction factor \(1+\tfrac1{12x}\approx1.0167\).

On the critical line, \(|\Gamma(\tfrac12+i)|^2=\pi/\cosh\pi\approx3.1416/11.592\approx0.2710\). Each time \(t\) increases by 1, \(\cosh\pi t\) is multiplied by about \(e^\pi\approx23\): this is the exponential decay in the vertical direction.

Differentiating the integral for \(\Gamma\) at \(s=1\) gives \(\Gamma'(1)=\int_0^\infty e^{-t}\log t\,dt=-\gamma\), where \(\gamma\) is Euler's constant of [[euler-mascheroni-constant]].

## Role in this problem

\(\Gamma_{\mathbb R}\) completes \(\zeta\) to the completed zeta function \(\Lambda(s)=\Gamma_{\mathbb R}(s)\zeta(s)\), which puts the functional equation into symmetric form. Its poles \(-2,-4,\dots\) produce the [[trivial-zeros]] of \(\zeta\); it has no zeros and is holomorphic for \(\operatorname{Re}s>0\), so in the critical strip \(\zeta\) and \(\Lambda\) have the same zeros with the same multiplicities.

The main line uses \(\Gamma\) in two places. Lemma 2 of [[endgame-reduction]] says that \(\Gamma_{\mathbb R}\) has no zeros and its poles are exactly \(0,-2,-4,\dots\), so that \(1/\Gamma_{\mathbb R}\) is entire, and that \(\Gamma_{\mathbb R}(s+\mathfrak a)\) is finite and non-zero for \(\operatorname{Re}s>0\) (\(\mathfrak a\in\{0,1\}\)); with this the functional equation reflects a zero of \(L(s,\chi)\) in the critical strip to a zero of \(L(1-s,\bar\chi)\). [[choice-of-d]] uses \(\Gamma_j(s)=\tfrac12\pi^{-(s+j)/2}\Gamma(\frac{s+j}2)\): it is the Mellin transform of the weight \(z^je^{-\pi z^2}\) and has a positive lower bound on the rectangle \(\tfrac12\le\operatorname{Re}s\le1\), \(|\operatorname{Im}s|\le H\); at a zero, the three-lines theorem would push \(|\Gamma_j(s)|^2\) below this bound, a contradiction, which forces the theta integrals to be large.

## Sources

- Whittaker–Watson 1927 (E. T. Whittaker, G. N. Watson, *A Course of Modern Analysis*): the Gamma function, the reflection and duplication formulas, Stirling's formula.
- Artin 1964 (E. Artin, *The Gamma Function*): the Bohr–Mollerup characterisation.
- tate-1967: the local integrals at the archimedean and the \(p\)-adic places.
- Davenport 2000: the role of the Gamma function in the functional equation.
- Liu, *The Rhythm of Primes*, Lemma B.16 and Proposition B.17 (p. 463), §B.5 (p. 461), Proposition B.12 (p. 462).
- Lean, commit `72fead10`: `New.gammaFactor_eq_zero_or_LFunction_one_sub_eq_zero` (`Lib/Analytic/ZeroSymmetry.lean`); `New.gaussianMellin`, `New.exists_pos_le_norm_gaussianMellin` (`Lib/Analytic/DirichletTheta.lean`); Mathlib's `Complex.Gammaℝ_eq_zero_iff`, `Complex.Gammaℝ_ne_zero_of_re_pos`.
