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

The host fields are abelian CM fields ([[host-field-existence]]), whose units differ from those of the real subfield by a finite index; this is part of the background for treating plus and minus parts separately ([[cyclotomic-class-groups-plus-minus]]). The counts for the plus parts use an auxiliary imaginary quadratic field \(K\), with conditions including \(\ell\nmid d_Kh_K\), and the class number of an auxiliary imaginary quadratic field enters the finite set of bad primes ([[plus-part-bound-p]]). The unit theorem is the case \(K_1(\mathcal O_K)=\mathcal O_K^\times\) of Borel's rank theorem, which gives the ranks of the higher K-groups \(K_{2m-1}(\mathcal O_K)\); a form of it is used in the proof of the effective finiteness bound (K) ([[effective-finiteness-k]], [[algebraic-k-theory]]).

## Sources

- Neukirch 1999 (*Algebraic Number Theory*; the unit theorem and the class number formula); Washington 1997 (the class number formula and the units of cyclotomic fields); Cohen 1993 (numerical values).
- Siegel 1935; Heegner 1952, Baker 1966, Stark 1967 (class number one).
- Mathlib: `NumberField.Units.unitLattice_rank`.
