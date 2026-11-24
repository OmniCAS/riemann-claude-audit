## Statement

This bundle is the theory of complex multiplication for imaginary quadratic fields and CM elliptic curves; all six items are classical theorems ([[complex-multiplication]], [[main-theorem-cm]]). Let \(K\) be an imaginary quadratic field, \(h_K\) its class number, and \(j(\mathfrak a)\) the \(j\)-invariant of the elliptic curve \(\mathbb C/\mathfrak a\) attached to a lattice \(\mathfrak a\subset\mathbb C\).

| Item | Statement in the code | Enters the route | Verdict | Status |
|---|---|---|---|---|
| L1 Hilbert class field and \(j\) | \(K(j(\mathcal O_K))\) is the Hilbert class field and \([K(j(\mathcal O_K)):K]=h_K\); \(j(\mathfrak a)=j(\mathfrak b)\) if and only if \(\mathfrak a,\mathfrak b\) are in the same class; \(\{j(\mathfrak a)\}\) has exactly \(h_K\) elements, namely all conjugates of \(j(\mathcal O_K)\) under \(\operatorname{Gal}(H/K)\) | through L19 | faithful | {{status:classical}} |
| L4 main theorem of CM for \(j\) | there are a Hilbert class field \(H\) and an Artin isomorphism \(\mathrm{Cl}(K)\cong\operatorname{Gal}(H/K)\) with \(K(j(\mathfrak a))=H\) for every \(\mathfrak a\), and \([\mathfrak b]\) sends \(j(\mathfrak a)\) to \(j(\mathfrak b^{-1}\mathfrak a)\) | B8 | faithful | {{status:classical}} |
| L8 Galois orbit of singular moduli | \(j(\mathfrak a)\) is algebraic over \(K\), and its orbit under \(\operatorname{Aut}(\mathbb C/K)\) is exactly \(\{j(\mathfrak b)\}\) | B8 | faithful | {{status:classical}} |
| L13 ray class fields from the Weber function | let \(d_K<-4\) and \(n\ge1\); the field obtained from \(K\) by adjoining \(j(\mathcal O_K)\) and the values of the Weber function \(\tfrac{g_2g_3}{\Delta}\wp(z)\) at the \(n\)-division points of \(\mathcal O_K\) (the \(z/n\) not in the lattice) is the ray class field of \(K\) of modulus \(n\mathcal O_K\) | B7 | special case | {{status:classical}} |
| L25 main theorem of CM for elliptic curves | let \(\sigma\in\operatorname{Aut}(\mathbb C/K)\) and let the idele \(s\) satisfy \(\sigma|_{K^{\mathrm{ab}}}=\mathrm{art}(s)\). For a complex elliptic curve \(E\) and an analytic isomorphism \(\xi\colon\mathbb C/\mathfrak a\to E\) there is a unique analytic isomorphism \(\xi'\colon\mathbb C/s^{-1}\mathfrak a\to E^{\sigma}\) with \(\xi(x)^{\sigma}=\xi'(s^{-1}x)\) for all \(x\in K/\mathfrak a\) | through L19 | faithful | {{status:classical}} |
| L26 CM curves with good reduction outside \(p\) | for a prime \(p\equiv3\pmod4\), \(p>3\), there is an elliptic curve \(A\) over \(F=\mathbb Q(j(\mathcal O_K))\) (\(K=\mathbb Q(\sqrt{-p})\)) with \(j(A)=j(\mathcal O_K)\), good reduction everywhere outside \(p\), and minimal discriminant \(-p^3\) | B7 | faithful | {{status:classical}} |

### Differences from the original statements

L1, L4 and L8 are three phrasings of one set of classical facts on singular moduli, through the action \([\mathfrak b]\colon j(\mathfrak a)\mapsto j(\mathfrak b^{-1}\mathfrak a)\) of \(\mathrm{Cl}(K)\) on \(\{j(\mathfrak a)\}\). L25 is the main theorem of complex multiplication in idelic form, with the uniqueness of \(\xi'\); its Artin map is taken in the code's own definition, whose five defining conditions are on [[lit-global-artin-reciprocity]].

L13 is stated only for \(d_K<-4\), that is, without \(\mathbb Q(i)\) and \(\mathbb Q(\sqrt{-3})\): these two fields have more units, and the classical theorem replaces \(\wp\) by \(\wp^2\) or \(\wp^3\). So it is a special case.

L26 is the curve \(A(p)\): it is defined over \(\mathbb Q(j)\) rather than over \(K(j)\), which is exactly the rationality the route needs.

## Example

\(K=\mathbb Q(\sqrt{-15})\), \(h_K=2\). The two ideal classes are represented by the lattices \(\mathbb Z+\mathbb Z\tau_1\) and \(\mathbb Z+\mathbb Z\tau_2\), \(\tau_1=\tfrac{1+\sqrt{-15}}2\), \(\tau_2=\tfrac{-1+\sqrt{-15}}4\) (the quadratic forms \(x^2+xy+4y^2\) and \(2x^2+xy+2y^2\)). The \(q\)-expansion of \(j=1728E_4^3/(E_4^3-E_6^2)\) gives
\[
j(\tau_1)=-191657.8328\ldots,\qquad j(\tau_2)=632.8328\ldots,
\]
the two roots \(\tfrac{-191025\mp85995\sqrt5}2\) of \(x^2+191025x-121287375\). So \(H=K(j(\mathcal O_K))=K(\sqrt5)\), which is L1. The prime \(2\) splits in \(K\) (\(-15\equiv1\pmod8\)) and the primes above it are not principal (\(x^2+xy+4y^2\) does not represent \(2\)), so by L4 their Frobenius swaps the two roots; correspondingly \(2\) is inert in \(\mathbb Q(\sqrt5)\) (\(5\equiv5\pmod8\)).

L26 for \(p=7\): \(K=\mathbb Q(\sqrt{-7})\), \(h_K=1\), \(j(\mathcal O_K)=-3375\), and \(A(7)\colon y^2+xy=x^3-x^2-2x-1\) has discriminant \(-343=-7^3\) and conductor \(49\).

## Role in this problem

Complex multiplication supplies the CM points of the route and explicit class field theory over the host field: divisibility at finite places uses CM elliptic curves and their reductions ([[complex-multiplication]], [[main-theorem-cm]]), and the values of theta kernels at CM points use \(j\) and the Weber function ([[cm-point-theta-kernels]]). L4 and L8 are fields of the theta local inputs B8, L13 and L26 fields of the unitary-group hypothesis bundle B7; L1 and L25 enter no bundle directly and serve only to prove the bespoke statement L19 ([[lit-siegel-klingen-deligne-ribet]]). All six are proved outright in the code, without \(O\) ([[literature-module]]) {{status:code-review}}.

## Sources

- Deuring 1958; Shimura 1971 (the main theorem, Hilbert class fields and ray class fields); Silverman 1994 (the Galois action on \(j\) and the main theorem); Cox 1989 (class polynomials as in the example); Gross 1980 (the curves \(A(p)\)).
- alpoge-lean-archive, the literature module (`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`):
  - L1 `hilbertClassFieldJ'`; `GlobalTheory.Published.HilbertClassFieldJ` (`src/Development/AbelianVarietyTheory/PublishedTheorems/Divisors₂/ExistsEqOfNatCastMulMem.lean`).
  - L4 `complex_multiplication_j_st_of_literature`; `GlobalTheory.Published.ComplexMultiplicationJSt` (`…/PublishedTheorems/PublishedFoundations/ComplexMultiplicationJPremises.lean`).
  - L8 `ideal_invariants_one_orbit_st_of_literature`; `GlobalTheory.Published.IdealInvariantsOneOrbitSt` (`…/PublishedTheorems/GlobalTheta/ExistsMemIdealInvariants.lean`).
  - L13 `weber_ray_field_st_of_literature`; `GlobalTheory.Published.WeberRayFieldSt` (`…/PublishedTheorems/WeberRayClassFields/WeberRayFieldSt.lean`), with `weberSet` and `IsRay` (`src/Development/AbelianVarietyTheory/Definitions/HeightFunctions/FiniteDimensionalOfSz.lean`).
  - L25 `ellipticMainTheoremCM'`; `GlobalTheory.Published.EllipticMainTheoremCM` with `Transports` (`…/Divisors₂/ExistsEqOfNatCastMulMem.lean`).
  - L26 `cm_curve_good_outside_prime_st_of_literature`; `GlobalTheory.Published.CMCurveGoodOutsidePrimeSt` with `IsGoodCMCurve` (`…/Divisors₂/CmCurveGoodOutsidePrimePremises.lean`).
- The \(j\)-values in the example were computed from the \(q\)-expansions of \(E_4,E_6\) (60 terms) with the standard library.
