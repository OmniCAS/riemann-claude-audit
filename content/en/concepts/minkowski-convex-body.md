## Statement

Theorem (Minkowski's convex body theorem). Let \(\Lambda\subset\mathbb R^n\) be a lattice of full rank with covolume \(\operatorname{covol}(\Lambda)\) for Lebesgue measure ([[covolume-gram-determinant]]), and let \(C\subset\mathbb R^n\) be a measurable convex set, symmetric about the origin (\(-C=C\)). If
\[
\operatorname{vol}(C)>2^n\operatorname{covol}(\Lambda),
\]
then \(C\) contains a non-zero point of \(\Lambda\). If \(C\) is moreover compact, \(\operatorname{vol}(C)\ge2^n\operatorname{covol}(\Lambda)\) suffices.

Corollary 1 (short vectors). The length \(\lambda_1(\overline E)\) of a shortest non-zero vector of a Euclidean lattice \(\overline E\) of rank \(n\) satisfies
\[
\lambda_1(\overline E)\le2\Bigl(\frac{\operatorname{covol}(\overline E)}{\operatorname{vol}(B_n)}\Bigr)^{1/n},\qquad\operatorname{vol}(B_n)=\frac{\pi^{n/2}}{\Gamma(n/2+1)},
\]
where \(B_n\) is the unit ball.

Corollary 2 (maximal slope and shortest vector). For a Euclidean lattice of rank \(n\),
\[
-\log\lambda_1(\overline E)\;\le\;\widehat\mu_{\max}(\overline E)\;\le\;-\log\lambda_1(\overline E)+\tfrac12\log n ,
\]
where \(\widehat\mu_{\max}\) is the supremum of the slopes of non-zero sublattices ([[bost-slope-inequality]]).

Corollary 3 (number fields). Let \(K\) be a number field of degree \(n\). Every ideal class contains an integral ideal \(\mathfrak a\) with
\[
N(\mathfrak a)\le\Bigl(\frac4\pi\Bigr)^{r_2}\frac{n!}{n^n}\sqrt{|d_K|}.
\]
Hence the class number is finite ([[adeles-ideles]]); and since the left side is at least \(1\), \(\sqrt{|d_K|}\ge(\pi/4)^{r_2}n^n/n!\), which exceeds \(1\) for \(n\ge2\), so \(|d_K|>1\) for \(K\neq\mathbb Q\): every non-trivial extension of \(\mathbb Q\) has a ramified prime ([[discriminant-different]]).

## Proof

First Blichfeldt's lemma: if a measurable set \(S\) has \(\operatorname{vol}(S)>\operatorname{covol}(\Lambda)\), there are \(s\neq s'\) in \(S\) with \(s-s'\in\Lambda\). For a fundamental domain \(D\), \(\operatorname{vol}(S)=\sum_{\lambda\in\Lambda}\operatorname{vol}\bigl(S\cap(D+\lambda)\bigr)\). Translating each piece by \(-\lambda\) into \(D\), the total volume exceeds \(\operatorname{vol}(D)\), so two pieces meet, and a common point gives \(s,s'\).

Apply the lemma to \(S=\tfrac12C\): \(\operatorname{vol}(S)=2^{-n}\operatorname{vol}(C)>\operatorname{covol}(\Lambda)\), so there are \(x\neq y\) in \(\tfrac12C\) with \(x-y\in\Lambda\). By symmetry \(-2y\in C\), and by convexity \(x-y=\tfrac12(2x)+\tfrac12(-2y)\in C\). The compact case: for every \(\varepsilon>0\), \((1+\varepsilon)C\) contains a non-zero lattice point; \(2C\) contains only finitely many lattice points, so one of them lies in every \((1+\varepsilon)C\), hence in \(C\).

Corollary 1: take the closed ball of radius \(r\) with \(\operatorname{vol}(B_n)r^n=2^n\operatorname{covol}\).

Corollary 2: the lower bound comes from the rank-one sublattice spanned by a shortest vector \(v\), of slope \(-\log\|v\|\). The upper bound: let \(F\) be a non-zero sublattice of rank \(k\); its non-zero vectors all have length at least \(\lambda_1=\lambda_1(\overline E)\). In \(F_{\mathbb R}\cong\mathbb R^k\), the open cube of side \(2\lambda_1/\sqrt k\) lies in the open ball of radius \(\lambda_1\) and contains no non-zero point of \(F\); by the theorem \((2\lambda_1/\sqrt k)^k\le2^k\operatorname{covol}(\overline F)\). So \(\widehat\mu(\overline F)=-\tfrac1k\log\operatorname{covol}(\overline F)\le-\log\lambda_1+\tfrac12\log k\), and \(k\le n\).

Corollary 3: \(a_n=(\pi/4)^{n/2}n^n/n!\) satisfies \(a_2=\pi/2>1\) and \(a_{n+1}/a_n=(\pi/4)^{1/2}(1+1/n)^n\ge\sqrt\pi>1\), and \((\pi/4)^{r_2}\ge(\pi/4)^{n/2}\); this gives \((\pi/4)^{r_2}n^n/n!>1\). For a fractional ideal \(\mathfrak b\), take in the Minkowski space the convex body \(\{x:\sum_\sigma|x_\sigma|\le t\}\), of volume \(2^{r_1}(\pi/2)^{r_2}t^n/n!\); the covolume of \(\mathfrak b\) is \(2^{-r_2}N(\mathfrak b)\sqrt{|d_K|}\). Choosing \(t\) so that the theorem applies gives a non-zero \(x\in\mathfrak b\) with \(|N(x)|\le(t/n)^n\) by the inequality of arithmetic and geometric means. With \(\mathfrak b\) in the class of \(\mathfrak a^{-1}\), \(x\mathfrak b^{-1}\) is an integral ideal of the given class whose norm is at most the bound. ∎

## Examples

The hexagonal lattice \(A_2\), \(\operatorname{covol}=\tfrac{\sqrt3}2\). A disc of radius \(r\) must contain a non-zero lattice point once \(\pi r^2\ge4\cdot\tfrac{\sqrt3}2=2\sqrt3\), that is \(r\ge(2\sqrt3/\pi)^{1/2}\approx1.0501\); in fact \(\lambda_1=1\). Corollary 2 gives \(0\le\widehat\mu_{\max}(A_2)\le\tfrac12\log2\approx0.3466\); the actual value is \(\widehat\mu(A_2)=\tfrac12\log\tfrac2{\sqrt3}\approx0.0719\), because all rank-one sublattices have slope at most \(-\log1=0\).

Quadratic fields: for \(n=2\), \(r_2=1\) the bound is \(\tfrac2\pi\sqrt{|d_K|}\). For \(\mathbb Q(\sqrt{-7})\) it is about \(1.684<2\), so every ideal class contains an ideal of norm \(1\) and the class number is \(1\). For \(\mathbb Q(\sqrt{-23})\) it is about \(3.053\), so the class group is generated by the prime ideals above \(2\) and \(3\); none of them is principal, and the class number is \(3\) ([[quadratic-fields]]).

## Role in this problem

The main line uses Minkowski's argument in three places. First, class numbers: Minkowski's bound of Corollary 3 and a count of the ideals of bounded norm show that a number field of degree \(n\) and discriminant \(d\) has class number at most \((2^n|d|)^{n+1}\); for \(E\), \(n=2f\) and \(|d_E|=\mathrm{rd}_E^{\,2f}\), which gives \(\log h_E\le x^{30}\) ([[sizes-of-data]], [[dirichlet-unit-theorem]]). Second, short vectors: let \(n\ge1\) and let the positive integer \(N\) lie in the different of \(E\). Every lattice in the genus of the standard Hermitian lattice in \(E^n\) contains \(n\) linearly independent vectors whose coordinates have absolute value at most \(6N(fn)^2\) at every conjugate; these vectors form a basis of \(E^n\), not necessarily of the lattice; the proof uses the short vectors given by Minkowski's theorem and the transference theorem ([[dual-lattice]]). This gives that short forms span the source forms, and an explicit bound for the number of classes in the genus ([[short-forms-span]]). Third, the estimate of the remaining terms of Theorem B uses adelic forms of Minkowski's first and second theorems, and Siegel's lemma over number fields is derived from the second ([[successive-minima]], [[siegel-lemma-number-fields]]).

## Sources

- Cassels 1959; Neukirch 1999 (the convex body theorem, Minkowski's bound, discriminants larger than \(1\)).
- Mathlib: `MeasureTheory.exists_ne_zero_mem_lattice_of_measure_mul_two_pow_lt_measure`, `NumberField.abs_discr_gt_two`.
- Lean, compared at commit `72fead10`: `New.minkowski_bound_le_two_pow_mul_discr` and `New.classNumber_le` (in `Lib/General/NumberTheory/SUnitsAndClassNumber.lean`, from Mathlib's Minkowski bound), `New.Data.log_classNumber_le` (in `New/Reduction/Data/Sizes.lean`); `New.minkowski_pow_le_abs_det`, `New.weak_transference`, `New.Space.exists_short_basis` and `New.Space.exists_short_basis_stdSpace` (in `Lib/Adelic/Reduction/FirstMinimumShortBases.lean`), used in `New/UpperBound/Size/ShortColumns.lean` and `New/UpperBound/Size/ClassCount.lean` (`New.Space.card_stdClasses_le`); `New.minkowski_first` and `New.Core.minkowski_second_theorem` (in `Lib/Adelic/Reduction/MinkowskiTheorems.lean`; the first is used in the proof of the second, and the second in `New/Spanning/RemainingTerms/SiegelLemma.lean`).
- Liu, *The Rhythm of Primes*, §8.4, Proposition 8.9, p. 32; §20.1, Proposition 20.1, p. 137; §27.1, Proposition 27.3, p. 195.
