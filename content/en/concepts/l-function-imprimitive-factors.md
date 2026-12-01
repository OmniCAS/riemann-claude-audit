## Statement

Let \(\chi\) be a [[dirichlet-character|Dirichlet character]] modulo \(N\), [[induced-character|induced]] by the primitive character \(\chi^*\) modulo \(N^*\), \(N^*\mid N\). Then, as meromorphic functions on \(\mathbb C\),
\[
L(s,\chi)=L(s,\chi^*)\prod_{p\mid N}E_p(s),\qquad E_p(s)=1-\chi^*(p)\,p^{-s}.
\]
For \(p\mid N^*\) we have \(\chi^*(p)=0\) and \(E_p=1\); only the **correction factors** \(E_p\) with \(p\mid N\), \(p\nmid N^*\) matter. For such \(p\), \(|\chi^*(p)|=1\); writing \(\chi^*(p)=e^{i\theta_p}\), the factor \(E_p\) is entire and its zeros are exactly
\[
s=\frac{i(\theta_p+2\pi k)}{\log p}\qquad(k\in\mathbb Z),
\]
all on the imaginary axis \(\operatorname{Re}s=0\), all simple, consecutive ones \(2\pi/\log p\) apart. For \(\operatorname{Re}s\neq0\), \(|\chi^*(p)p^{-s}|=p^{-\operatorname{Re}s}\neq1\), so \(E_p(s)\neq0\); in particular \(E_p\) does not vanish in the right half-plane \(\operatorname{Re}s>0\) ([[endgame-reduction]]).

Consequently, off the imaginary axis, \(L(s,\chi)\) and \(L(s,\chi^*)\) have the same zeros with the same multiplicities; when \(\chi\) is principal, both have a simple pole at \(s=1\), since the correction factors do not vanish at \(s=1\). In particular, in the critical strip \(0<\operatorname{Re}s<1\) the \(L\)-function of an imprimitive character has exactly the same zeros as that of the primitive character.

## Proof

For \(\operatorname{Re}s>1\), compare the [[euler-product|Euler products]] of the two sides prime by prime. For \(p\nmid N\), \(\chi(p)=\chi^*(p)\) and the local factors agree. For \(p\mid N\), \(\chi(p)=0\) and the local factor on the left is \(1\); on the right, the local factor \((1-\chi^*(p)p^{-s})^{-1}\) of \(L(s,\chi^*)\) is cancelled exactly by the factor \(E_p(s)\). So the identity holds for \(\operatorname{Re}s>1\). Both sides are meromorphic on \(\mathbb C\) ([[dirichlet-l-function]]), and by the uniqueness theorem the identity holds on the whole plane ([[identity-theorem-isolated-zeros]]).

## Intuition

The \(L\)-function of an imprimitive character is the primitive one with a few local factors removed. Removing the local factor \((1-\alpha p^{-s})^{-1}\) (\(|\alpha|=1\)) amounts to multiplying by its reciprocal, the correction factor \(1-\alpha p^{-s}\). At \(s=\sigma+it\), the absolute value of the correction factor lies between \(|1-p^{-\sigma}|\) and \(1+p^{-\sigma}\), and as a function of \(t\) it has period \(2\pi/\log p\). The lower bound \(|1-p^{-\sigma}|\) vanishes only for \(\sigma=0\), so the correction factor can meet zeros only on the imaginary axis, and the mathematics of the critical strip is entirely determined by the primitive character.

## Examples

Modulus \(15\), induced by \(\chi_{-3}\) (values of the character in [[induced-character]]). Here \(N=15\), \(N^*=3\): the factor at \(p=3\) is \(1\), and the correction factor at \(p=5\) is \(1-\chi_{-3}(5)5^{-s}=1+5^{-s}\). So
\[
L(s,\chi)=L(s,\chi_{-3})\,(1+5^{-s}).
\]
At \(s=1\), \(L(1,\chi_{-3})=1-\tfrac12+\tfrac14-\tfrac15+\cdots=\tfrac{\pi}{3\sqrt3}\approx0.604600\), and multiplying by \(\tfrac65\) gives \(L(1,\chi)\approx0.725520\). At \(s=0\), \(L(0,\chi_{-3})=\tfrac13\) and the correction factor equals \(2\), so \(L(0,\chi)=\tfrac23\). The additional zeros satisfy \(5^{-s}=-1\), that is, \(s=(2k+1)\pi i/\log5\) (\(k\in\mathbb Z\)); the ones closest to the real axis are \(\pm1.95198\,i\). There is not a single additional zero in the critical strip.

Zeros of principal characters at \(s=0\). \(L(s,\mathbf 1_6)=\zeta(s)(1-2^{-s})(1-3^{-s})\). Both correction factors have a simple zero at \(s=0\), and \(\zeta(0)=-\tfrac12\neq0\), so \(L(s,\mathbf 1_6)\) has a double zero at \(s=0\); in general, the order of the zero of \(L(s,\mathbf 1_N)\) at \(s=0\) is the number of distinct prime factors of \(N\). The remaining zeros on the imaginary axis are \(2\pi ik/\log2\) and \(2\pi ik/\log3\) (\(k\neq0\)); the two families meet only at \(s=0\), because \(\log2/\log3\) is irrational.

## Role in this problem

The main line uses the identity in both directions. In Corollary 3 of the [[one-sided-criterion]], a character \(\chi\) modulo \(N\) is compared with the character \(\psi\) modulo \(q_0=18480N\) that it induces: for \(\rho\ne1\), \(L(\rho,\psi)=L(\rho,\chi)\prod_{p\mid q_0}(1-\chi(p)p^{-\rho})\), so a zero of \(L(s,\chi)\) is a zero of \(L(s,\psi)\); here the factors need not be non-zero. In the passage from (S2) to the critical-line statement (S3) for every character, and in the count of bad primes in the [[choice-of-d]], a zero of \(L(s,\chi)\) with \(\operatorname{Re}s\ne0\), \(s\ne1\), is moved to the primitive character \(\chi^*\), and there the correction factors must not vanish, which holds off the imaginary axis (Lemmas 3 and 4 of [[endgame-reduction]]).

## Common pitfalls

"Imprimitive \(L\)-functions have more zeros" is true only on the imaginary axis. When zeros are counted (zero counting, the generalised Riemann Hypothesis), only the critical strip is considered, and there the two agree. The functional equation cannot be applied directly to imprimitive characters: the correction factors are not symmetric under \(s\mapsto1-s\), so one first passes to \(\chi^*\). In the left half-plane, since the correction factors do not vanish for \(\operatorname{Re}s<0\), the trivial zeros of \(L(s,\chi)\) are exactly those of \(L(s,\chi^*)\), with unchanged multiplicities.

## Sources

- Davenport 2000: the \(L\)-functions of induced characters.
- Montgomery–Vaughan 2007: \(L\)-functions of primitive and imprimitive characters.
- Lean, commit `72fead10`: Mathlib's `DirichletCharacter.LFunction_changeLevel` (the identity, when the inducing character is non-trivial or \(s\ne1\)), used in `New.grh` (`New/Reduction/OneSidedBound.lean`) and in `New.zero_density_quadTwist` (`Lib/Analytic/QuadraticTwist.lean`); `New.prod_euler_factor_ne_zero` in `Lib/Analytic/ZeroSymmetry.lean` (the correction factors do not vanish for \(\operatorname{Re}s\ne0\)).
