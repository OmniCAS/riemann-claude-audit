## Statement

Let \(E\) be a host field built on a pair of primes \((q,d)\) and a modulus \(Q_S\) ([[host]]), \(x\) a scale and \(0<\varepsilon<\tfrac1{52}\). "The characters of \(E\)" are the primitive Dirichlet characters induced, through the Artin map, by the characters of \(\operatorname{Gal}(E/\mathbb Q)\), the trivial one included; for the trivial character \(\widehat G_1=G\) ([[smoothed-chebyshev-functions]]).

Definition 1 (the thin-scale condition). \(E\) satisfies the **thin-scale condition** at the scale \(x\) with constant \(c>0\) if for every character \(\chi\) of \(E\)
\[
|\widehat G_\chi(y)|\le y\,e^{-cx^{\varepsilon/8}}\qquad\text{for all }y\ge\tfrac13\exp\bigl(x^{\varepsilon/3}\bigr).
\]

Proposition 2 (decay at large scales). For \(\varepsilon,a,c,c_0>0\) there is \(x_0\) such that for \(x\ge x_0\) and every primitive character \(\chi\) whose conductor \(N\) satisfies \(\log N\le ax^{\varepsilon/5}(\log x)^2\): if, when \(\chi\) is real and non-principal, \(L(s,\chi)\) has no real zero in \((1-c_0,1)\), then \(|\widehat G_\chi(y)|\le y\,e^{-cx^{\varepsilon/8}}\) for all \(y\ge\tfrac13\exp(x^{\varepsilon/3})\).

Proposition 3 (the real box). Let \((q,d)\) be a good pair for \((M,\varepsilon,Y,X)\) ([[good-pair-of-primes]]), let the odd part of \(Q_S\) divide \(M\), and let the prime factors of \(Q_S\) divide \(2M\). Then every real character \(\chi\) of \(E\) whose conductor is divisible by \(q\) or \(d\) satisfies \(L(\beta,\chi)\ne0\) for all real \(\beta>1-\tfrac1{400}\).

Corollary 4. If the odd part of \(Q_S\) is bounded, \(\log(Q_Sqd)\le2x^{\varepsilon/5}(\log x)^2\), and the conditions of Proposition 3 hold, then for every \(c>0\), \(E\) satisfies the thin-scale condition at the scale \(x\) with constant \(c\) once \(x\) is large.

## Proof

Proposition 2. For \(\chi\ne1\), \(\widehat G_\chi(y)=-y\int_y^\infty\psi(u,\chi)u^{-2}\,du\); for \(\chi=1\), replace \(\psi(u,\chi)\) by \(\psi(u)-u\). Without an exceptional zero to the right of \(1-c_0\), the prime number theorem for a single character ([[pnt-arithmetic-progressions]], [[zero-free-region-dirichlet]]) gives, for \(\lambda\ge\max(1,\log N)\),
\[
|\psi(u,\chi)-\delta_\chi u|\le Cu(\log u+\lambda)^2\exp\Bigl(-\frac{c_1\log u}{\lambda+\sqrt{\log u}}\Bigr),
\]
with \(\delta_\chi=1\) for \(\chi=1\) and \(0\) otherwise, and \(c_1\) depending only on \(c_0\). Take \(\lambda=ax^{\varepsilon/5}(\log x)^2\). For \(u\ge y\ge\tfrac13\exp(x^{\varepsilon/3})\), \(\log u\ge\tfrac12x^{\varepsilon/3}\), so \(\sqrt{\log u}\ge x^{\varepsilon/6}/\sqrt2\) and \(\log u/\lambda\ge x^{2\varepsilon/15}/(2a(\log x)^2)\). Since \(\tfrac16>\tfrac18\) and \(\tfrac13-\tfrac15=\tfrac2{15}>\tfrac18\), both grow faster than any constant multiple of \(x^{\varepsilon/8}\), so \(\log u/(\lambda+\sqrt{\log u})\ge\tfrac12\min(\sqrt{\log u},\log u/\lambda)\) is far larger than \(cx^{\varepsilon/8}/c_1\). The integral \(\int_y^\infty\) converges and keeps this saving.

Proposition 3. A real primitive character is a product of real primitive characters of prime-power conductor. The conductor of \(\chi\) divides \(Q_Sqd\), its \(2\)-part can only be \(1,4,8\), and its odd part divides \(M\); so \(\chi=\rho(\tfrac\cdot q)^i(\tfrac\cdot d)^j\) with \(\rho\) a real primitive character of conductor dividing \(8M\), and \((i,j)\ne(0,0)\) because \(q\) or \(d\) divides the conductor. By (P3) of a good pair, \(L(s,\chi)\) has a zero-free box of height \(h_j\), which contains the real interval \((1-\tfrac1{400},1)\).

Corollary 4. The real characters whose conductor is divisible by \(q\) or \(d\) are handled by Proposition 3, with \(c_0=\tfrac1{400}\); the other real characters have conductor dividing \(Q_S\), so there are finitely many of them (the odd part being bounded), and each has no real zero in some \((1-c_0',1)\). Take \(c_0\) the smaller of the two and apply Proposition 2 with \(a=2\).

## Example

The inequalities of Corollary 4 are asymptotic. Proposition 2 needs \(\log u/\lambda\ge x^{2\varepsilon/15}/(2a(\log x)^2)\) to exceed \(cx^{\varepsilon/8}/c_1\), that is, \(x^{\varepsilon/120}\) to exceed a constant times \((\log x)^2\), since \(\tfrac2{15}-\tfrac18=\tfrac1{120}\); the other comparison, \(\sqrt{\log u}\) against \(x^{\varepsilon/8}\), only needs \(x^{\varepsilon/24}\) to exceed a constant, which is much weaker. For \(\varepsilon=\tfrac1{53}\) and \(L=\log x\), the condition \(\tfrac\varepsilon{120}L>2\log L\) alone needs \(L\) above roughly \(1.5\cdot10^5\), or \(x\) above roughly \(10^{65900}\). The scales tested there, \(y\ge\tfrac13\exp(x^{\varepsilon/3})\), are larger still.

For the host for \(\zeta\) (\(M=1\)), the real characters of Proposition 3 are the \(\rho(\tfrac\cdot q)^i(\tfrac\cdot d)^j\) with \(\rho\in\{1,\chi_{-4},\chi_8,\chi_{-8}\}\) and \((i,j)\ne(0,0)\), twelve in all; for the toy pair \((19,43319)\) their conductors are \(19\), \(76\), \(152\), \(43319\), \(4\cdot43319\), and so on.

## Role in this problem

The thin-scale condition is what the passage from the excess to a bound at a point needs ([[core-inequality]], [[window-inequality-at-point]]): the nodes of small weight test \(\widehat G_\chi\) at the enormous scales \(y\ge\tfrac13\exp(x^{\varepsilon/3})\), and their contribution must be below \(\vartheta y\), with \(\vartheta\) smaller than every fixed negative power of \(x\) (the degree \(4n\approx x^{2+8\varepsilon}\) of the host is itself a power of \(x\)), which \(e^{-cx^{\varepsilon/8}}\) satisfies. All that is used is the classical zero-free region, together with the exclusion of exceptional zeros for the real characters whose conductor involves \(q\) or \(d\); the latter comes from (P3) of the good pair, not from a hypothesis on a single character.

## Sources

- paper-adriazola-route §8.3 Proposition 8.3 and the remark after it (\(\tfrac13-\tfrac15>\tfrac18\), \(\tfrac16>\tfrac18\)), §8.10 Corollary 8.13 (the boxes of the real characters).
- paper-rubinstein-zeta §III.2, Theorem III.2.1 (Estimate C); Theorem III.1.1 (e) and remark (4).
- alpoge-lean-archive: `Development/AutomorphicArithmetic/MeanSquareBounds/Thin.lean` (`thin`); `Development/AutomorphicArithmetic/MeanSquareBounds/PsiThin.lean` (`psi_thin`); `Development/AutomorphicArithmetic/CharacterBoxes/RealBox.lean` (`realBox`); `Development/AutomorphicArithmetic/CharacterBoxes/PairGood.lean` (`RealBox`, `ThinH`); `Development/AutomorphicArithmetic/CharacterBoxes/ThinChoice.lean` (`thinChoice_host`); `Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/Analytic.lean` (`HostRaw.ChebyshevCharacterBound`).
