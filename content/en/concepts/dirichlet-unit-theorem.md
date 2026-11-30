## Statement

Let \(K\) be a number field with \(r_1\) real embeddings and \(r_2\) pairs of complex embeddings, \(\mathcal O_K\) its ring of integers ([[ring-of-integers]]), \(\mu(K)\) its roots of unity and \(w_K=\#\mu(K)\).

Theorem 1 (Dirichlet's unit theorem). \(\mathcal O_K^\times\cong\mu(K)\times\mathbb Z^{r_1+r_2-1}\). More precisely, the logarithmic map \(\lambda(u)=(\log|\sigma(u)|_\sigma)_\sigma\) (over the infinite places \(\sigma\), with \(|\cdot|_\sigma=|\cdot|^2\) at complex places) has kernel \(\mu(K)\), and its image is a lattice in the hyperplane \(\sum_\sigma x_\sigma=0\). The covolume of this lattice after deleting one coordinate is the **regulator** \(R_K\).

Theorem 2 (class number formula). \(\zeta_K(s)\) has a simple pole at \(s=1\) with residue
\[
\operatorname*{Res}_{s=1}\zeta_K(s)=\frac{2^{r_1}(2\pi)^{r_2}h_KR_K}{w_K\sqrt{|d_K|}} .
\]

Theorem 3 (class numbers of imaginary quadratic fields). Let \(D<0\) be a fundamental discriminant, \(K=\mathbb Q(\sqrt D)\), and \(\chi_D\) its quadratic character ([[quadratic-character-field]]). Then \(\mathcal O_K^\times=\mu(K)\), \(w_K=6,4,2\) for \(D=-3\), \(D=-4\) and otherwise, and
\[
h(D)=\frac{w_K\sqrt{|D|}}{2\pi}L(1,\chi_D).
\]
By Siegel's theorem \(\log h(D)\sim\tfrac12\log|D|\) as \(|D|\to\infty\), so \(h(D)\to\infty\); \(h(D)=1\) exactly for \(D\in\{-3,-4,-7,-8,-11,-19,-43,-67,-163\}\) (Heegner, Baker, Stark).

## Proof

The main points of Theorem 1. The kernel of \(\lambda\) consists of the integers all of whose conjugates have absolute value \(1\); the coefficients of their monic integral minimal polynomials are bounded, so there are finitely many of them, forming a finite group, the roots of unity. The image is a discrete subgroup (a bounded region contains only finitely many units), hence a lattice, and it lies in \(\sum x_\sigma=0\) because units have norm \(\pm1\). That it has full rank \(r_1+r_2-1\) is proved with Minkowski's theorem: for each chosen coordinate one constructs integers of bounded norm that are large at that coordinate and small at the others, and quotients among finitely many principal ideals give the required units. For Theorems 2 and 3 see the sources; Theorem 3 is the case \(r_1=0\), \(r_2=1\), \(R_K=1\) of Theorem 2, together with \(\zeta_K(s)=\zeta(s)L(s,\chi_D)\).

## Examples

\(K=\mathbb Q(\sqrt2)\): the fundamental unit is \(\varepsilon=1+\sqrt2\), \(R_K=\log(1+\sqrt2)=0.88137\), \(h_K=1\), \(d_K=8\); the class number formula gives \(L(1,\chi_8)=2h_KR_K/\sqrt8=\log(1+\sqrt2)/\sqrt2=0.62323\). \(K=\mathbb Q(\sqrt{-23})\): \(h=3\), \(w=2\), so \(L(1,\chi_{-23})=2\pi\cdot3/(2\sqrt{23})=1.96520\). A CM field \(E\) and its maximal real subfield \(E^+\) have the same unit rank \(r_2(E)-1=[E^+:\mathbb Q]-1\), so \(\mu_E\mathcal O_{E^+}^\times\) has finite index in \(\mathcal O_E^\times\); this index \(Q_E=[\mathcal O_E^\times:\mu_E\mathcal O_{E^+}^\times]\) (the Hasse unit index) is \(1\) or \(2\).

## Role in this problem

The main line uses four pieces of the unit theorem and of class numbers. First, the kernel of the logarithmic map: a unit of absolute value \(1\) at every infinite place is a root of unity. In the CM field \(E\), an algebraic integer with \(\gamma\bar\gamma=1\) is such a unit, hence a root of unity and a power of \(\zeta\); so the integral rational points of \(\mathrm U(1)\) are the roots of unity of order \(q_1\), and whether a character of \(\mathrm U(1)(\mathbb A)\) with given weight and tame part exists needs to be checked on these roots of unity only ([[chosen-places]]). Second, the finiteness of the class group: \(p_0,p_1\) are chosen with \(h_K+1\) windows, so that \(M=p_0p_1=\pi_M\bar\pi_M\) ([[existence-of-data]]). Third, an explicit class number bound: by Minkowski's bound, a number field of degree \(n\) and discriminant \(d\) has class number at most \((2^n|d|)^{n+1}\); for \(E\) this gives \(\log h_E\le x^{30}\), which controls the valuations of the bound for the lengths of odd classes and is used to show that regular families of twists exist ([[sizes-of-data]], [[odd-class-bound]], [[fit-twists-exist]]). Fourth, the \(S\)-unit theorem: for a finite set \(S\) of finite places, the \(S\)-units are finitely generated of rank \(\#S+\#\{\text{infinite places}\}-1\); the construction of anticyclotomic characters at auxiliary primes uses only that the \(S\)-units are finitely generated, not their rank ([[selmer-data-tied]]).

## Sources

- Neukirch 1999 (*Algebraic Number Theory*, the unit theorem and the class number formula); Washington 1997 (the class number formula and units of cyclotomic fields); Cohen 1993 (numerical values).
- Siegel 1935; Heegner 1952, Baker 1966, Stark 1967 (class number \(1\)).
- Mathlib: `NumberField.Units.unitLattice_rank`, `NumberField.Units.mem_torsion`, `NumberField.classNumber`.
- Lean, compared at commit `72fead10`: `New.pow_torsionOrder_eq_one` (an algebraic integer \(\gamma\) of a CM field with \(\gamma\bar\gamma=1\) is a root of unity, in `Lib/ClassField/HeckeCharacter/Basic.lean`), `New.Data.exists_zeta_pow_eq_of_isIntegral` and `New.Data.exists_char_hasWeight` (in `New/Derivatives/Field/ChosenPlaces.lean`); `New.Parameters.exists_prime_pair_norm` (in `New/Reduction/Data/Existence.lean`); `New.classNumber_le`, `New.minkowski_bound_le_two_pow_mul_discr` and `New.SUnit.dirichlet_unit_theorem` (in `Lib/General/NumberTheory/SUnitsAndClassNumber.lean`; the class number bound is a crude explicit form of the finiteness of the class number); `New.Data.log_classNumber_le` (in `New/Reduction/Data/Sizes.lean`), used in `New/Congruences/FitTwistsExist.lean`; the \(S\)-unit theorem is used in `New/Congruences/Selmer/AuxiliaryPrimes.lean`, which takes only its first conclusion (finite generation).
- Liu, *The Rhythm of Primes*, §8.4, Proposition 8.9, p. 32; §8.5, Lemma 8.12, p. 33; §10.4, Proposition 10.14, p. 45.
