## Statement

Let \(V\) be a totally definite Hermitian space over a CM extension \(E/F\) ([[definite-unitary-groups]]), \(L\subset V\) a lattice, and \(L_1,\dots,L_c\) representatives of the classes in its genus ([[genus-and-class]]). The **mass** of the genus of \(L\) is
\[
\operatorname{mass}(L)=\sum_{i=1}^c\frac1{|\mathrm{Aut}(L_i)|}.
\]
Through the correspondence between the genus and double cosets, with a Haar measure on \(U(\mathbb A_{F,f})\) and counting measure on \(U(F)\), \(\operatorname{mass}(L)=\operatorname{vol}\bigl(U(F)\backslash U(\mathbb A_{F,f})\bigr)/\operatorname{vol}(K_L)\). So the mass is a volume of the automorphic quotient, and the mass formula writes it as a product of \(L\)-values and local factors.

Theorem (mass formula for unitary groups). Let \(E/F\) be unramified at every finite place, \(f=[F:\mathbb Q]\), \(\eta=\eta_{E/F}\) the quadratic character ([[hecke-characters]]), and \(I_n=\mathcal O_E^n\) with \(h=\sum x_i\bar y_i\). Then
\[
\operatorname{mass}(I_n)=2\prod_{j=1}^n\frac{|L_F(1-j,\eta^j)|}{2^f}.
\]
In particular, for \(n\ge2\), by the functional equation,
\[
\frac{\operatorname{mass}(I_n)}{\operatorname{mass}(I_{n-1})}=\frac{|L_F(1-n,\eta^n)|}{2^f}=\bigl((n-1)!\bigr)^f(2\pi)^{-nf}\,d_F^{\,n-1/2}\,L_F(n,\eta^n).
\]
The factor \(2\) is the Tamagawa number of the unitary group. When \(E/F\) ramifies, each ramified place contributes an additional local factor.

## Proof

Write \(U=U(V)\), \(V=E^n\), \(K=K_{I_n}\). By part (c) of the theorem on [[definite-unitary-groups]], for any Haar measure \(\mu\) on \(U(\mathbb A_F)\),
\[
\mu\bigl(U(F)\backslash U(\mathbb A_F)\bigr)=\mu\bigl(U(F\otimes\mathbb R)K\bigr)\cdot\operatorname{mass}(I_n).
\]
Take \(\mu\) to be the Tamagawa measure; the computation has four steps.

(1) The Tamagawa number of the unitary group is \(2\), so the left side is \(2\).

(2) The Tamagawa measure is \(d_F^{-n^2/2}\prod_v|\omega|_v\), with \(\omega\) the canonical invariant differential form on \(U\). At a finite place \(v\), \(E/F\) is unramified and \(I_n\) is unimodular, so the stabiliser \(K_v\) is hyperspecial and \(|\omega|_v(K_v)=N(v)^{-n^2}\,\#\mathcal U_v\), where \(N(v)\) is the size of the residue field \(k_v\) and \(\mathcal U_v\) is \(\mathrm{GL}_n\) (\(v\) split) or the unitary group \(U_n\) (\(v\) inert) over \(k_v\). Since \(\#\mathrm{GL}_n(k_v)=N(v)^{n^2}\prod_j\bigl(1-N(v)^{-j}\bigr)\) and \(\#U_n(k_v)=N(v)^{n^2}\prod_j\bigl(1-(-N(v))^{-j}\bigr)\),
\[
|\omega|_v(K_v)=\prod_{j=1}^n\bigl(1-\eta_v(\varpi_v)^jN(v)^{-j}\bigr)=\prod_{j=1}^nL_v(j,\eta^j)^{-1}.
\]

(3) At each real place \(U(F_v)\cong U(n)\), whose volume for \(|\omega|_v\) is \(\prod_{j=1}^n(2\pi)^j/(j-1)!\).

(4) Together,
\[
\operatorname{mass}(I_n)=2\,d_F^{\,n^2/2}\prod_{j=1}^n\Bigl(\frac{(j-1)!}{(2\pi)^j}\Bigr)^fL_F(j,\eta^j).
\]
\(\eta^j\) has conductor \(1\) and the parity of \(j\) at every real place, and the functional equation gives \(|L_F(1-j,\eta^j)|=d_F^{\,j-1/2}\bigl(2\,(j-1)!\,(2\pi)^{-j}\bigr)^fL_F(j,\eta^j)\) ([[hecke-characters]]). Since \(\sum_{j=1}^n(j-\tfrac12)=\tfrac{n^2}2\), substituting gives the theorem; the second expression for the ratio is the factor \(j=n\).

For \(n=1\) there is a direct check. By local Hilbert 90, the class set of \(U(1)\) is isomorphic to \(\mathrm{Cl}(E)/\iota\,\mathrm{Cl}(F)\), with \(\iota\) the extension of ideals; when \(E/F\) is unramified at the finite places, the kernel of \(\iota\) is isomorphic to \(H^1\bigl(\operatorname{Gal}(E/F),\mathcal O_E^\times\bigr)\), of order \(2/Q_E\), where \(Q_E=[\mathcal O_E^\times:\mu_E\mathcal O_F^\times]\in\{1,2\}\) is the unit index. So the class number is \(2h_E/(Q_Eh_F)\). The automorphism group of a rank-one lattice is the group of units of norm \(1\), that is, the roots of unity \(\mu_E\); write \(w_E=|\mu_E|\). Hence \(\operatorname{mass}(I_1)=2h_E/(Q_Ew_Eh_F)\), and the class number relation for CM extensions, \(h_E/h_F=Q_Ew_E\,|L_F(0,\eta)|/2^f\), gives the same value \(2|L_F(0,\eta)|/2^f\). ∎

## Examples

\(E=\mathbb Q(\zeta_{12})\), \(F=\mathbb Q(\sqrt3)\), \(f=2\), \(d_F=12\); \(E/F\) is unramified at the finite places ([[definite-unitary-groups]]). By the example on [[hecke-characters]], \(L_F(0,\eta)=\tfrac16\), \(\zeta_F(-1)=\tfrac16\), \(L_F(-2,\eta)=\tfrac19\), \(\zeta_F(-3)=\tfrac{23}{60}\). Hence
\[
\operatorname{mass}(I_1)=\tfrac1{12},\quad\operatorname{mass}(I_2)=\tfrac1{288},\quad\operatorname{mass}(I_3)=\tfrac1{10368},\quad\operatorname{mass}(I_4)=\tfrac{23}{2488320}.
\]
On the other side, compute \(\mathrm{Aut}(I_n)\) directly. If \(h(x,x)=\sum a_k\bar a_k=1\), each \(a_k\bar a_k\) is a totally non-negative element of \(\mathcal O_F\); when non-zero both its conjugates lie in \((0,1]\), so its norm is an integer in \((0,1]\), hence \(1\), and \(a_k\bar a_k=1\). So the vectors of length \(1\) are exactly the \(12n\) vectors with a single non-zero coordinate, a \(12\)-th root of unity, and \(\mathrm{Aut}(I_n)\) is the monomial group of order \(12^nn!\). For \(n=1,2,3\), \(12^nn!=12,288,10368\), and the mass equals \(1/|\mathrm{Aut}(I_n)|\) exactly, so the genus has a single class. For \(n=4\), \(1/(12^4\cdot24)=5/2488320\) is smaller than the mass, so the genus has further classes, with total weight \(18/2488320=1/138240\). A numerical check of the ratio formula: for \(n=3\), \(4\cdot12^{5/2}(2\pi)^{-6}L(3,\chi_{-4})L(3,\chi_{-3})=\tfrac1{36}=\tfrac{288}{10368}\), with \(L(3,\chi_{-4})=\pi^3/32\) and \(L(3,\chi_{-3})=4\pi^3/(81\sqrt3)\).

The prototype for orthogonal groups is even unimodular lattices: in rank \(8\) the mass formula gives \(1/696729600\), exactly the reciprocal of the order of the automorphism group of \(E_8\), so \(E_8\) is the only even unimodular lattice of rank \(8\).

## Role in this problem

An integral over a totally definite unitary group is a class sum weighted by \(1/|\mathrm{Aut}(L_i)|\), and the total weight is the mass ([[automorphic-forms-definite-unitary]]). The main line does not use the exact form of the theorem, only an approximation. Let the CM field \(E\) contain a primitive root of unity of order \(5040\), and \(f=[F:\mathbb Q]\). Then (i) the class sum of the number of vectors of norm \(1\) in the standard lattice of rank \(j+1\) is \(\operatorname{mass}(I_j)\); and (ii) for \(j\ge4u+12\) and \(8f\le2^u\),
\[
\Bigl|\log\frac{\operatorname{mass}(I_{j+1})}{\operatorname{mass}(I_j)}-f\log\frac{\mathrm{rd}_E^{\,j+1/2}\,j!}{(2\pi)^{j+1}}\Bigr|\le\frac2{2^u},
\]
where \(\mathrm{rd}_E\) is the root discriminant of \(E\). This agrees with the ratio formula of the theorem: when \(E/F\) is unramified at the finite places, \(\mathrm{rd}_E^{\,f}=d_F\), and the factor \(L_F(j+1,\eta^{j+1})\) of the ratio formula is very close to \(1\) in large rank. The proof in the main line avoids Tamagawa numbers: it applies Siegel's formula for the representation of a number (the Siegel–Weil formula for one vector) to the vectors of norm \(1\) in the standard lattice, and bounds the local densities by Gauss sums and a zeta value. Both statements are used in the main term of Theorem B: the product of the masses of the frames at the infinite places is controlled by \(N^{kf}\operatorname{mass}(I_k)/\operatorname{mass}(I_r)\), and Siegel's formula bounds sums over rational points by integrals over the corresponding spheres ([[filling-data]], [[energy-estimate]]).

## Sources

- Siegel 1935 (the mass formula for quadratic forms); Weil 1982 (Tamagawa numbers of the classical groups); Prasad 1989 (the volume formula); Gross 1997 (mass formulas and canonical measures for reductive groups with compact real points, including definite unitary groups); Washington 1997 (the unit index and the class number relation for CM fields); Conway–Sloane 1999 (\(E_8\) and the mass of even unimodular lattices).
- Lean (commit `72fead10`): `Lib/SiegelWeil/OneVector/SiegelClassSum.lean` (`New.SiegelWeil.siegel_weil_one_vector`; `New.classSum_eq_mul_normDensity`: Siegel's formula; `New.abs_log_mass_ratio_sub_le`: the ratio of masses in consecutive ranks, with an error term); `Lib/Adelic/Unitary/Defs.lean` (`New.mass`); `Lib/SiegelWeil/Mass.lean` (`New.classSum_card_norm_one_eq_mass`); `New/Spanning/Unfolding/FrameMass.lean` (`New.Data.prod_frameMass_mul_le`); `New/Spanning/MainTerm/SiegelTopBound.lean` (`New.Filling.IsFillingData.siegel_sum_le_lintegral_sphere`).
- Liu, *The Rhythm of Primes*, Appendix B.18, Theorem B.31, p. 474; §25, Proposition 25.7, p. 184; §28.4, Theorems 28.8–28.10, pp. 223–225.
