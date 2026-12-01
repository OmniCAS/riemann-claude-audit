## Statement

This page collects several classical theorems of complex multiplication for imaginary quadratic fields and CM elliptic curves ([[complex-multiplication]], [[main-theorem-cm]]). Let \(K\) be an imaginary quadratic field with class number \(h_K\) and Hilbert class field \(H\), and let \(j(\mathfrak a)\) be the \(j\)-invariant of \(\mathbb C/\mathfrak a\).

**Theorem 1** (the Hilbert class field and singular moduli). \(j(\mathfrak a)=j(\mathfrak b)\) if and only if \(\mathfrak a,\mathfrak b\) are in the same class, so \(\{j(\mathfrak a)\}\) has exactly \(h_K\) elements; \(K(j(\mathcal O_K))=H\) and \([H:K]=h_K\); \(j(\mathfrak a)\) is algebraic over \(K\), and \(\{j(\mathfrak a)\}\) is exactly the orbit of \(j(\mathcal O_K)\) under \(\operatorname{Aut}(\mathbb C/K)\).

**Theorem 2** (reciprocity on \(j\)). Under the Artin isomorphism \(\mathrm{Cl}(K)\cong\operatorname{Gal}(H/K)\), \([\mathfrak b]\) maps \(j(\mathfrak a)\) to \(j(\mathfrak b^{-1}\mathfrak a)\).

**Theorem 3** (Weber functions and ray class fields). Let \(d_K<-4\) and \(n\ge1\). Adjoining to \(K\) the number \(j(\mathcal O_K)\) and the values of the Weber function \(\tfrac{g_2g_3}{\Delta}\wp(z)\) at the \(n\)-division points of \(\mathcal O_K\) (the \(z/n\) not in the lattice) gives the ray class field of \(K\) modulo \(n\mathcal O_K\). For \(\mathbb Q(i)\) and \(\mathbb Q(\sqrt{-3})\) the unit group is larger, and \(\wp\) has to be replaced by \(\wp^2\) or \(\wp^3\).

**Theorem 4** (the main theorem of complex multiplication). Let \(\sigma\in\operatorname{Aut}(\mathbb C/K)\) and let the idele \(s\) satisfy \(\sigma|_{K^{\mathrm{ab}}}=\operatorname{Art}(s)\). For a complex elliptic curve \(E\) and an analytic isomorphism \(\xi\colon\mathbb C/\mathfrak a\to E\) there is a unique analytic isomorphism \(\xi'\colon\mathbb C/s^{-1}\mathfrak a\to E^{\sigma}\) with \(\xi(x)^{\sigma}=\xi'(s^{-1}x)\) for all \(x\in K/\mathfrak a\).

**Theorem 5** (Gross's curves \(A(p)\)). For a prime \(p\equiv3\pmod4\), \(p>3\), there is an elliptic curve \(A\) over \(\mathbb Q(j(\mathcal O_K))\) (\(K=\mathbb Q(\sqrt{-p})\)) with \(j(A)=j(\mathcal O_K)\), good reduction everywhere outside \(p\), and minimal discriminant \(-p^3\). It is defined over \(\mathbb Q(j)\), not only over \(K(j)\).

### The form used

The main line uses little of this, and in its own form; there \(K=\mathbb Q(\sqrt{-d})\) with \(d\equiv7\pmod8\) prime.

(a) The first sentence of Theorem 1 appears in the form of lattices: the lattices stable under \(\mathcal O_K\) are exactly the multiples \(u\mathfrak a\) of fractional ideals, and their homothety classes correspond to the ideal classes; so there are finitely many CM lattices, and the function \(\theta\) of a CM lattice depends only on the lattice. The same place proves that the class number is odd (squaring is a bijection of the class group) and that \(\zeta_K(s)=\zeta(s)L(s,\chi)\).

(b) Theorem 4 appears only in a soft form, without the reciprocity law: for \(\sigma\in\operatorname{Aut}(\mathbb C/K)\), the lattice with invariants \((\sigma g_2,\sigma g_3)\) carries a CM lattice whose \(a_1\) is \(\sigma(a_1)\) and the Taylor series of whose \(\theta\) is the conjugate of the original one; when the lattice is \(\Omega_0\mathcal O_K\), the action of \(\sigma\) on the translates of \(\theta\) by torsion points is given by one finite idele of \(K\), and the conjugate lattice is \(\Omega_0\mathfrak c^2/N(\mathfrak c)\). This idele is not identified with an Artin symbol, nor shown to be a unit.

(c) Theorems 2, 3 and 5 are not used. The CM curve of the main line is \(y^2+a_1xy=x^3+x\), whose discriminant \(a_1^4-64\) is a unit at every prime (integrality of Weber's class invariants); this takes the place of a good-reduction statement such as Theorem 5 ([[complex-multiplication]]).

## Example

\(K=\mathbb Q(\sqrt{-15})\), \(h_K=2\). Representative lattices of the two ideal classes are \(\mathbb Z+\mathbb Z\tau_1\) and \(\mathbb Z+\mathbb Z\tau_2\) with \(\tau_1=\tfrac{1+\sqrt{-15}}2\) and \(\tau_2=\tfrac{-1+\sqrt{-15}}4\) (the forms \(x^2+xy+4y^2\) and \(2x^2+xy+2y^2\)). The \(q\)-expansion of \(j=1728E_4^3/(E_4^3-E_6^2)\) gives
\[
j(\tau_1)=-191657.8328\ldots,\qquad j(\tau_2)=632.8328\ldots,
\]
the two roots \(\tfrac{-191025\mp85995\sqrt5}2\) of \(x^2+191025x-121287375\). So \(H=K(j(\mathcal O_K))=K(\sqrt5)\), which is Theorem 1. The prime \(2\) splits in \(K\) (\(-15\equiv1\pmod8\)) and the primes above it are not principal (\(x^2+xy+4y^2\) does not represent \(2\)), so by Theorem 2 its Frobenius swaps the two roots; correspondingly \(2\) is inert in \(\mathbb Q(\sqrt5)\) (\(5\equiv5\pmod8\)).

Theorem 5 for \(p=7\): \(K=\mathbb Q(\sqrt{-7})\), \(h_K=1\), \(j(\mathcal O_K)=-3375\), and \(A(7)\colon y^2+xy=x^3-x^2-2x-1\) has discriminant \(-343=-7^3\) and conductor \(49\).

## Role in this problem

(b) is used for all Galois conjugates of the values of theta functions at torsion points: the conjugates of the values of the integral vacuum and of the jets stay bounded under every \(\sigma\) ([[integral-vacuum]], [[jet-conjugates]]), and the areas of the conjugate lattices in the Chowla–Selberg formula are computed in the same way ([[chowla-selberg-formula]]). (a) gives the finiteness of the CM lattices and hence a bound for the translates \((T_u\theta)(0)\) uniform in the lattice and in \(u\) ([[integral-vacuum]]); the odd class number and \(\zeta_K=\zeta\cdot L(s,\chi)\) are used in the class mean of the Chowla–Selberg formula.

## Sources

- Deuring 1958; Shimura 1971 (the main theorem, Theorem 5.4; the Hilbert class field and ray class fields); Silverman 1994 (the Galois action on \(j\) and the main theorem); Milne 2020 (*Complex Multiplication*, 9.17); Cox 1989 (the class polynomial of the example; odd class numbers); Gross 1980 (the curves \(A(p)\)).
- Lean (commit `72fead10`): `Lib/CM/GoodReduction.lean` (`New.CMLattice.exists_latticeModule_eq_scaledIdeal`, `New.QuadField.exists_cmLattice_latticeModule_eq_scaledIdeal`, `New.CMLattice.norm_disc_eq_one`); `Lib/CM/FiniteLattices.lean` (`New.CMLattice.finite_range_latticeModule`, `New.CMLattice.theta_eq_of_latticeModule_eq`); `Lib/CM/ChowlaSelberg.lean` (`New.QuadField.classGroup_sq_bijective`, `New.QuadField.eulerProd_one_eq_zeta_mul`, `New.CMLattice.complex_multiplication_theta`); `Lib/CM/ConjugateCurve.lean` (`New.CMLattice.exists_galConjugate_of_g₂_g₃`, `New.CMLattice.taylorAtZero_theta_eq_taylorVia`).
- Liu, *The Rhythm of Primes*, Appendix B.9, Theorems B.20 and B.22, pp. 465–466.
- The \(j\)-values of the example are computed from the \(q\)-expansions of \(E_4,E_6\) (60 terms) with the standard library.
