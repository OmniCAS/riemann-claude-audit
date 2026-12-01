## Definition

The tables below collect the letters used in Chapters 11–25: their meaning, their name in the Lean code, their size, and the page that defines them. Apart from the parameters \(q_0,d\), every quantity varies with the large integer \(x\) and the small parameter \(\eta\); the column “size” gives the bounds that hold for admissible data ([[sizes-of-data]], Theorem 4), or the values the proof actually takes. In the Lean names, `P` is the parameters and `D` a set of admissible data; “—” means that the code has no name for it.

### Parameters and the remainder

| letter | meaning | Lean name | size | defined on |
|---|---|---|---|---|
| \(q_0\) | a positive multiple of \(18480=2^4\cdot3\cdot5\cdot7\cdot11\), fixed | `P.q₀` | the smallest is \(18480\) | [[sizes-of-data]], Definition 1 |
| \(d\) | a prime with \(d\equiv q_0/2-1\pmod{q_0}\), fixed | `P.d` | \(d\equiv7\pmod8\), \(d>64\) | [[sizes-of-data]], Definition 1 and Lemma 5 |
| \(K\) | the imaginary quadratic field \(\mathbb Q(\sqrt{-d})\) | `P.K` | \([K:\mathbb Q]=2\) | [[sizes-of-data]], Definition 1 |
| \(\chi_d\) | the Legendre symbol \((\cdot/d)\), the quadratic character of \(K\): \(1\) at split primes, \(-1\) at inert primes, \(0\) at \(d\) | `chiK d` | values \(0,\pm1\) | [[one-sided-criterion]] |
| \(\Lambda_K\) | \(\Lambda(n)(1-\chi_d(n))\): \(2\log p\) at odd powers of an inert prime \(p\), \(\log d\) at powers of \(d\), \(0\) otherwise | `New.lambdaKResidueClass d 1` | \(0\le\Lambda_K\le2\Lambda\) | [[total-remainder]] |
| \(R_q\), \(c_q\) | the prime remainder \(\sum_{n\le x,\,n\equiv1\,(q)}\Lambda_K(n)(1/n-1/x)-\log x/\varphi(q)-c_q\); \(c_q\) is the constant for which \(R_q\to0\) | `New.primeRemainder d q`; \(c_q\) is the real part of `New.logDerivMean d q 1` | for every \(B\ge0\), \(\lvert R_q(y)\rvert\le(\log y)^{-B}\) for large \(y\) | [[one-sided-criterion]], Definition; [[one-sided-bound]], Theorem 4 |
| \(\varepsilon\) | the exponent of the one-sided bound \(R_{q_0}(y)\le y^{-1/2+\varepsilon}\) | `ε` in `New.eventually_primeRemainder_le_rpow` | any \(\varepsilon>0\) | [[one-sided-bound]] |
| \(\eta\) | the small parameter of the data: \(\log b\) is about \(x^{\eta}\) | `ε` in `New.eventually_exists_data` | \(0<\eta<1/100\); one takes \(\varepsilon=7\eta\) | [[existence-of-data]]; [[one-sided-bound]] |
| \(\theta\) | the exponent in \(m=x^{1/2+\theta}\), in the discussion of why \(m\) is about \(\sqrt x\) | — | \(\theta\ge0\); the data take \(m\le2\sqrt x\) | [[one-sided-bound]], Proposition 5 |

### Scales and ranks

| letter | meaning | Lean name | size | defined on |
|---|---|---|---|---|
| \(x\) | the length of the prime sum, a large integer | `D.natX`, logarithm `D.logX` | \((\log b)^{100}\le x\) | [[sizes-of-data]], Definition 2 (D1) |
| \(x_1\) | the second cut-off | `D.natX₁`, logarithm `D.logX₁` | \(x^{10^6}\le x_1\), \((\log x_1)^6\le\log b\); in the existence theorem \(x_1=\lfloor\exp(x^{\eta/6})\rfloor\) | [[sizes-of-data]], (D1); [[existence-of-data]] |
| \(b\) | the weight at the \(b\)-places, \(q_1x_1\mid b\) | `D.natB`, logarithm `D.logB` | \(x_1^{10^6}\le b\), \(10^{12}C_0\le\log\log b\); in the existence theorem \(x^{\eta}\le\log b\le x^{\eta}+1\) | [[sizes-of-data]], (D1) and (D3); [[existence-of-data]] |
| \(a\) | \(xb\), the order of differentiation at the \(a\)-places | `D.a` | \(\log a=\log x+\log b\) | [[sizes-of-data]], (D3) |
| \(m\) | the number of theta lifts, a power of \(2\) | `D.m` | \(\sqrt x\le m\le2\sqrt x\), \(m\ge10^4\) | [[sizes-of-data]], (D2) |
| \(r\) | the rank of the target, a power of \(3\) | `D.r` | \(x^5\le r\le3x^5\) | [[sizes-of-data]], (D2) |
| \(k\) | \(r+1-m\), the rank of the source | `D.k` | \(100m\le k\le r\le2k\) | [[sizes-of-data]], Definition 2 |
| \(t\) | \(5r\) | `D.t` | odd; consecutive \(n_j\) differ by \(t+1\) | [[sizes-of-data]], Definition 2 |
| \(n_j\) | \(k+j(t+1)\), the ranks of the spaces in the chain | `D.n j` | \(x^{5.5}\le n_m\le e^{12}x^{5.5}\) | [[sizes-of-data]], Definition 2 |
| \(s\) | the exponent with \(2^s=m^{22}\) | `D.towerExp` | \(s\le32\log x\) | [[sizes-of-data]], (D2) |
| \(l_0\) | \(3^{\lfloor\log_3s\rfloor+4}\), the least power of \(3\) above \(27s\) | `New.l₀ s` | \(27s<l_0\le81s\) | [[sizes-of-data]], Definition 1 |
| \(T\) | \(3\,l_0\,2^s\), the number of \(a\)-places | `New.towerDeg s` | \(x^{11}\le T\le x^{11}(\log b)^{1/5}\) | [[sizes-of-data]], Definition 1 |
| \(q_1\) | \(q_0T\), the order of the root of unity \(\zeta\) | `D.q₁` | \(q_1\le x^{12}\) | [[sizes-of-data]], Definition 1 |
| \(q_2\) | \((q_0d)^{s+6}\) | `P.q₂ s` | \(q_2\le x^{33q_0d}\) | [[sizes-of-data]], Definition 1 |
| \(C_0\) | a sum of constants that depend on \(q_0,d\) only | `P.constantBound` | \(C_0\ge\max(64,q_0,d,\varphi(q_0))\) | [[sizes-of-data]], Definition 1 |

### The field, the places, the levels and the twists

| letter | meaning | Lean name | size | defined on |
|---|---|---|---|---|
| \(\zeta\) | a primitive root of unity of order \(q_1\) | `P.ζ s` | every root of unity of \(E\) is a power of \(\zeta\) | [[sizes-of-data]], Definition 1 and Proposition 6 |
| \(E\) | \(K(\zeta)\), a CM field, abelian over \(\mathbb Q\) | `D.E` (that is, `P.E s`) | \([E:\mathbb Q]=2f\); the root discriminant satisfies \(x^{10}\le\mathrm{rd}_E\le x^{12}\) | [[sizes-of-data]], Definition 1 and Proposition 6 |
| \(f\) | the number of infinite places of \(E\) | `D.f` | \(f=T\varphi(q_0)\); \(x^{11}\le m^{22}\le f\le q_1\) | [[sizes-of-data]], Proposition 6 and Theorem 4 |
| \(\Phi\) | the set of infinite places of \(E\), a group isomorphic to \((\mathbb Z/q_1)^\times\) | `D.Φ` | \(\#\Phi=f\) | [[sizes-of-data]], Definition 1 and Proposition 6 |
| \(\Phi_a\) | the \(a\)-places: the places of class \(1\) modulo \(q_0\) | `D.aPlaces` | \(\#\Phi_a=T\) | [[sizes-of-data]], Definition 1 |
| \(\Phi_b\) | the \(b\)-places: a sparse set of places of class \(-1\) modulo \(q_0\) | `D.bPlaces` | \(\#\Phi_b\ge T/\log b\) | [[sizes-of-data]], (D3) |
| \(\kappa\) | the weight of a place: \(b\) on \(\Phi_b\), \(a/x_1\) elsewhere | `D.weight`; \(a/x_1\) is `D.offWeight` | \(a/x_1\le\kappa\le b\); \(x^{999}\le a/x_1\le b/x^{999}\); \(q_1\mid\kappa\) | [[sizes-of-data]], (D3) |
| \(\Delta\), \(\kappa_j\) | the gap \(2r^8\); the weight \(\kappa+(j+\tfrac12)\Delta\) of the \(j\)-th lift | `D.gap`, `D.liftWeight j` | \(x^{40}\le\Delta\le e^{27}x^{40}\); for \(j\le2m\), \(\kappa\le\kappa_j\le\kappa+x^{42}\) | [[sizes-of-data]], Definition 2 |
| \(M\) | the principal level \(p_0p_1=\pi_M\bar\pi_M\), with \(p_0,p_1\equiv1\pmod{q_2^2}\) primes in \([b^{10},b^{11}]\) | `D.M`; \(p_i\) is `D.levelPrime i` | \(b^{20}\le M\le b^{22}\) | [[sizes-of-data]], (D4) |
| \(\Omega\) | \(\exp\bigl(\gamma-\operatorname{Re}\tfrac{L'}{L}(1,\chi_d)\bigr)\,2\pi/\mathrm{rd}_E\), a period of CM elliptic curves | `P.bigOmega s` | \(x^{-13}\le\Omega\le1\); \(20\log b\le\log(M/\Omega)\le23\log b\) | [[sizes-of-data]], Definition 2 and Theorem 4 |
| \(N\) | the level: a prime \(N\equiv1\pmod{q_2^2}\), \(N=\pi_N\bar\pi_N\) | `D.N` | \(m\log b\le\log N\le30\,m\log b\), \(N\ge b^{101}\) | [[sizes-of-data]], (D4) |
| \(\xi\) | a twist: an automorphic character of \(\mathrm U(1)(\mathbb A_E)\) of weight \(0\), tamely ramified at a finite set \(Q(\xi)\) of places; \(m\)-fold if \(\psi_w^{\,j}\ne1\) for \(1\le j\le m\) | `D.Twist`, `D.MFoldTwist` | allowed at \(\ell\) when \(\ell\nmid\mathrm{Nm}\,Q(\xi)\) | [[sizes-of-data]], Definition 3 |
| unit of error | \(fa\log^3b\) | `D.errorUnit` | the errors of the three theorems are counted in it | [[sizes-of-data]], Definition 2 |

### Prime sums, the main amount and the remainder

| letter | meaning | Lean name | size | defined on |
|---|---|---|---|---|
| \(s_{\mathrm{fin}}(y,\tau)\) | the prime sum \(\sum_{\nu\le a}\Lambda_K(\nu)\bigl(y/\nu-\kappa(-\nu\tau)\bigr)_+\) | `D.primeSum y τ` | for \(0\le y\le a\), \(0\le s_{\mathrm{fin}}(y,\tau)\le4y\log x_1\le y\log b\) | [[total-remainder]], Definition |
| \(s_\infty(j)\) | the size charged to a derivative of order \(j\), \(\log j!+j\log(M/\Omega)\) | `D.jetSize j` | for \(j\le a\), \(20j\log b\le s_\infty(j)\le25j\log b\) | [[total-remainder]], Definition |
| \(h_{\mathrm{dir}}\) | the cost of one direction, \(\sum_\tau\bigl(s_\infty(\kappa(\tau))-s_{\mathrm{fin}}(\kappa(\tau),\tau)\bigr)\) | `D.directionAmount` | \(b\,\#\Phi_a\le h_{\mathrm{dir}}\le25fb\log b\) | [[total-remainder]], Definition |
| \(h\) | the main amount \(mk\,h_{\mathrm{dir}}\) | `D.mainAmount` | \(h\ge x^4fa\) | [[total-remainder]], Definition |
| \(s_{\mathrm{main}}\) | the expected value \(a\bigl(\log(a/\bar\kappa)+c_1\bigr)\) of the prime sums at the \(a\)-places, \(\bar\kappa\) the geometric mean of \(\kappa\) | `D.mainPrimeSum` | — | [[total-remainder]], Definition |
| \(\mathrm{rem}\) | the remainder \(\sum_{\tau\in\Phi_a}\bigl(s_{\mathrm{fin}}(a,\tau)-s_{\mathrm{main}}\bigr)\) | `D.totalRemainder` | \(\mathrm{rem}=a\bigl(\#\Phi_b(R_{q_0}(x)-R_{q_0}(x_1))+\#\Phi_aR_1(x_1)\bigr)\); \(m\,\mathrm{rem}\le fa\log^5b\) | [[total-remainder]], Definition; [[one-sided-bound]], Proposition 2 |

### Lattices, index and covolume

| letter | meaning | Lean name | size | defined on |
|---|---|---|---|---|
| \(\iota\) | a prime place \((\ell,j)\): a prime \(\ell\) and a field isomorphism \(j\colon\mathbb C\to\overline{\mathbb Q}_\ell\); \(\lvert z\rvert_\iota=\lvert j(z)\rvert_\ell\) | `New.PrimePadicIso` | — | [[product-formula]], Definition 1 |
| \(h(y)\le c\) | a family of numbers indexed by the prime places has height at most \(c\) | `New.HeightLe c y` | may be negative | [[product-formula]], Definition 2 |
| \(\Theta_\xi\) | the map of a twisted lattice at the twist \(\xi\); on the target, the chain of \(m\) theta lifts whose \(j\)-th lift is twisted by \(\xi^j\) | `New.TwistedLattice.lift`; on the target `D.Θ ξ` | every \(\Theta_\xi\) is injective: this is a hypothesis of Theorem 3 of [[twist-for-each-prime]]; for the target lattice it is stated on [[chain-norm-factorisation]] and not proved in this book | [[twist-for-each-prime]], Definition 1; [[main-inequality]] |
| \(Z(\xi)\) | the volume \(\det(\Theta_\xi^*\Theta_\xi)\) | `New.TwistedLattice.volume`; on the target `D.chainDeterminant` | \(Z(\xi)\ne0\) | [[twist-for-each-prime]], Definition 2 (iii) |
| \(\delta\) | an upper bound for the index \(\sum_\ell\delta_\ell\log\ell\) of a family | `New.TwistedLattice.IndexLe y δ` | in the proof of the main inequality, \(\delta\le D\,I_0\) | [[twist-for-each-prime]], Definition 2; [[main-inequality]] |
| \(c\) | an upper bound for the covolume: the logarithm of the Gram determinant of \(\Theta_1y\) at every conjugate | `New.TwistedLattice.CovolumeLe y c` | in the proof of the main inequality, \(c\le nB\) | [[twist-for-each-prime]], Definition 2; [[main-inequality]] |
| \(\xi_\iota\) | the twist taken at the prime place \(\iota\) in Theorem 3, allowed at the prime of \(\iota\) | `θ ι` in `New.TwistedLattice.covolume_add_index_nonneg` | in Theorem C, taken from a regular family of \(m\)-fold twists | [[twist-for-each-prime]], Theorem 3 |
| \(b_{\mathrm{short}}\) | the bound \(\lVert\Theta_1z_i\rVert_\sigma^2\le e^{b_{\mathrm{short}}}\) for the squared norms of the completing vectors | `b_short` there | in Theorem C, \(2x_1^2b^2\) | [[twist-for-each-prime]], Theorem 3 |
| \(b_{\mathrm{den}}\) | the height bound for the family \(\iota\mapsto\lvert\gamma(\xi_\iota)\rvert^{-2}\) | `b_denom` there | in Theorem C, \(b\) | [[twist-for-each-prime]], Theorem 3 |
| \(b_{\mathrm{vol}}\) | the height bound for the family \(\iota\mapsto Z(1)/Z(\xi_\iota)\) | `b_volume` there | in Theorem C, \(D\,(b+fa\log^4b-h)\) | [[twist-for-each-prime]], Theorem 3 |

### The main inequality and its proof

| letter | meaning | Lean name | size | defined on |
|---|---|---|---|---|
| \(\mathcal T\), \(D\) | the target: a finite-dimensional space of automorphic forms on a definite unitary group; \(D\) is its dimension | `D.targetForms`, `D.targetDim` | \(D\ge1\) | [[main-inequality]] |
| \(\mathcal S\) | the source: algebraic modular forms on a definite unitary group, with integral forms \(\mathcal S^{\mathrm{int}}\) | `D.ramifiedSourceForms`, `D.integralRamified` | — | [[main-inequality]] |
| \(\bar G\), \(\mathfrak p_g\), \(\Sigma\) | a finite group; the normalised Poincaré map translated by \(g\in\bar G\); the set of translates of Theorem B | `D.chosenGL`, `D.normalizedPoincare g` | \(\#\Sigma\cdot\dim\mathcal S\le5D\log(1+2b^2)\) | [[main-inequality]], Theorem B |
| \(n\) | the number of vectors in the family compared in the proof of the main inequality | `n` in the proof of `New.star_inequality` | \((1-4/b^2)D\le n\le D\) | [[main-inequality]], Proof |
| \(E_0\) | \(fa\log^4b\), the error of Theorem A (a) | `loss` there | — | [[main-inequality]], Proof |
| \(B\) | \(h-m\,\mathrm{rem}+E_0\): the lifts of short forms have \(\lVert\Theta_1y_i\rVert_\sigma^2\le e^{B}\) | `logNormSq` there | the covolume is at most \(nB\) | [[main-inequality]], Proof |
| \(I_0\) | \(10\log(1+2b^2)\,fa\log^3b\), the index per dimension of the target | `indexPerDim` there | the index is at most \(D\,I_0\) | [[main-inequality]], Proof |

## Example

Take the smallest parameters \(q_0=18480\), \(d=9239\): \(9239\) is prime, \(9240=q_0/2\), and \(9239\equiv7\pmod8\). The primes \(2,3,5,7,11\) dividing \(q_0\) split in \(K=\mathbb Q(\sqrt{-9239})\), and so do \(13\) and \(17\); the first inert prime is \(19\), and the inert primes below \(60\) are \(19,23,29,31,41,47,59\). So \(\Lambda_K(n)=0\) for \(n<19\), \(\Lambda_K(19)=2\log19\), \(\Lambda_K(19^2)=0\) and \(\Lambda_K(9239)=\log9239\). Further
\[
\varphi(q_0)=\varphi(2^4)\varphi(3)\varphi(5)\varphi(7)\varphi(11)=8\cdot2\cdot4\cdot6\cdot10=3840,
\]
so the constant of the one-sided bound at integers is \(64\varphi(q_0)+3=245763\). From \(C_0\ge q_0+2d+6=36964\) and (D1), \(\log\log b\ge3.6\cdot10^{16}\) and \(x\ge(\log b)^{100}\ge\exp(3.6\cdot10^{18})\): data exist only for enormous \(x\), and the argument is purely asymptotic.

The tables also turn the main inequality into the main term of the one-sided bound. Divide \(m\,\mathrm{rem}\le fa\log^5b\) by \(ma\,\#\Phi_b\), and use \(f=\varphi(q_0)\,\#\Phi_a\) and \(\#\Phi_a\le\#\Phi_b\log b\):
\[
\frac{\mathrm{rem}}{a\,\#\Phi_b}\le\frac{f\log^5b}{m\,\#\Phi_b}=\frac{\varphi(q_0)\log^5b}{m}\cdot\frac{\#\Phi_a}{\#\Phi_b}\le\frac{\varphi(q_0)\log^6b}{m}.
\]
For the parameters above the right side is \(3840\log^6b/m\); with \(m\ge\sqrt x\) and \(\log b\le2x^{\eta}\) it is at most \(3840\cdot64\,x^{-1/2+6\eta}=245760\,x^{-1/2+6\eta}\), and the negligible terms at \(x_1\) bring the constant to \(245763\): Proposition 3 gives the main term, and the \(+3\) comes from the estimate of the two terms at \(x_1\) in the proof of the theorem ([[one-sided-bound]], Proposition 3 and the section "Proof of the theorem").

## Role in this problem

Chapters 11–25 use these letters, and Chapters 26–68 keep the same notation when they state the steps of Theorems A, B, C. The book's notation differs from that of the code and of the main-line text in a few places:

- The small parameter of the data is \(\eta\) in this book and `ε` in the code; the final exponent \(\varepsilon\) is also `ε` in the code, and \(\varepsilon=7\eta\).
- The code writes a single twist as `ϑ` and the family of twists \(\iota\mapsto\xi_\iota\) as `θ`; in this book \(\theta\) is only the exponent in \(m=x^{1/2+\theta}\).
- In the code `D` is a set of data; in this book \(D\) is the dimension `D.targetDim` of the target. The code writes \(\chi_d\) as `chiK`, and the main-line text writes the main amount \(h\) as \(h_{\mathrm{main}}\).

Some letters have other meanings elsewhere: \(T\) is the set of twists in Definition 1 of [[twist-for-each-prime]] and a finite set of primes in Definition 2 of [[product-formula]]; \(N\) is the modulus of a character in [[endgame-reduction]] and [[choice-of-d]]; in [[choice-of-d]], \(\delta\) is given by \(\beta=\tfrac12+9\delta\); \(s\) is also the complex variable; and in Theorem 4 of [[one-sided-bound]], \(B\) is an exponent of \(\log\).

## Sources

- Lean: `grh/src` of lsernau/grh-lean at commit `72fead10`. Parameters, data and sizes: `New/Reduction/Data/FieldsAndPlaces.lean`, `New/Reduction/Data/AdmissibleData.lean`, `New/Reduction/Data/Existence.lean`; the prime remainder: `New/Reduction/Zeros/PrimeError.lean`; prime sums, main amount and remainder: `New/Reduction/PrimeSums.lean`; heights and twisted lattices: `New/Reduction/Lattices/Heights.lean`, `New/Reduction/Lattices/TwistedLattice.lean`; the twisted lattice of the target: `New/Reduction/IntegralTargetForms.lean`, `New/Determinant/Chain/NormOfChain.lean`; the main inequality: `New/Reduction/MainInequality.lean` (`New.star_inequality`, local names `loss`, `logNormSq`, `indexPerDim`); Theorem C: `New/Determinant/Twist/LongForms.lean` (`New.Data.integral_forms_long`, where \(b_{\mathrm{short}},b_{\mathrm{den}},b_{\mathrm{vol}}\) take the values given above). The Lean names and sizes in the tables were compared with these declarations.
- The reading guide `GUIDE.md` of the code, §2 (glossary and letters) and §3 (sizes).
- Liu, *The Rhythm of Primes*, §3 (notation and conventions) and Appendix D (constants and exponents).
- The sizes and their proofs are on the pages linked in the tables; the discussion of \(\theta\) ([[one-sided-bound]], Proposition 5) is this book's analysis and has no counterpart among the declarations.
