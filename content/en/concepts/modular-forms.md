## Definition

Let \(k\) be an integer and \(\Gamma\subset\mathrm{SL}_2(\mathbb Z)\) a congruence subgroup, for instance \(\Gamma_0(N)=\bigl\{\bigl(\begin{smallmatrix}a&b\\c&d\end{smallmatrix}\bigr)\in\mathrm{SL}_2(\mathbb Z):N\mid c\bigr\}\). A holomorphic function \(f\) on the upper half-plane \(\mathfrak H\) is a **modular form** of weight \(k\) for \(\Gamma\) if
\[
f\Bigl(\frac{a\tau+b}{c\tau+d}\Bigr)=(c\tau+d)^k f(\tau)\qquad\text{for all }\begin{pmatrix}a&b\\c&d\end{pmatrix}\in\Gamma,
\]
and \(f\) is holomorphic at every cusp: for every \(\gamma\in\mathrm{SL}_2(\mathbb Z)\), \((c\tau+d)^{-k}f(\gamma\tau)\) has an expansion \(\sum_{n\ge0}a_nq^{n/h}\) with non-negative powers only, \(q=e^{2\pi i\tau}\). If the constant term vanishes at every cusp, \(f\) is a **cusp form**. A modular form with character \(\chi\) has \(\chi(d)(c\tau+d)^kf(\tau)\) on the right; in half-integral weight \((c\tau+d)^k\) is replaced by the automorphy factor of the theta function ([[theta-series]]). The modular forms of weight \(k\) form a finite-dimensional space \(M_k(\Gamma)\), and multiplication makes \(\bigoplus_kM_k(\Gamma)\) a graded ring.

For \(\Gamma=\mathrm{SL}_2(\mathbb Z)\) and even \(k\ge4\), the **Eisenstein series**
\[
E_k(\tau)=\frac12\sum_{\gcd(c,d)=1}(c\tau+d)^{-k}=1-\frac{2k}{B_k}\sum_{n\ge1}\sigma_{k-1}(n)\,q^n
\]
is a modular form, where \(B_k\) is a Bernoulli number and \(\sigma_{k-1}(n)=\sum_{d\mid n}d^{k-1}\). For example \(E_4=1+240\sum\sigma_3(n)q^n\) and \(E_6=1-504\sum\sigma_5(n)q^n\). \(\Delta=(E_4^3-E_6^2)/1728=q\prod_{n\ge1}(1-q^n)^{24}\) is a cusp form of weight \(12\). The link with elliptic curves is \(g_2(\mathbb Z+\mathbb Z\tau)=\tfrac{4\pi^4}{3}E_4(\tau)\), \(g_3(\mathbb Z+\mathbb Z\tau)=\tfrac{8\pi^6}{27}E_6(\tau)\), \(j=1728E_4^3/(E_4^3-E_6^2)\) ([[elliptic-curves]]).

Theorem (the ring of modular forms for \(\mathrm{SL}_2(\mathbb Z)\)). \(\bigoplus_kM_k(\mathrm{SL}_2(\mathbb Z))=\mathbb C[E_4,E_6]\), and \(E_4,E_6\) are algebraically independent. Hence for even \(k\ge0\), \(\dim M_k=\lfloor k/12\rfloor+1\) if \(k\not\equiv2\pmod{12}\) and \(\lfloor k/12\rfloor\) if \(k\equiv2\pmod{12}\); in odd weight the space is \(0\).

Sketch of proof. Integrating \(f'/f\) around the boundary of the fundamental domain gives the valence formula \(v_\infty(f)+\tfrac12v_i(f)+\tfrac13v_\rho(f)+\sum_{p}v_p(f)=k/12\), where \(\rho=e^{2\pi i/3}\) and the last sum runs over the other points of the fundamental domain. By it, \(E_4\) has a single simple zero, at \(\rho\), \(E_6\) a single simple zero, at \(i\), and \(\Delta\) has no zero in \(\mathfrak H\) and a simple zero at \(\infty\). For \(f\in M_k\), \(f-a_0(f)E_k\) is a cusp form, and dividing by \(\Delta\) lands in \(M_{k-12}\); induction on \(k\) finishes the proof.

## Examples

\(M_8\) is one-dimensional, so \(E_4^2=E_8\). Since \(B_8=-\tfrac1{30}\), \(E_8=1+480\sum\sigma_7(n)q^n\), and comparing coefficients of \(q^n\) gives
\[
\sigma_7(n)=\sigma_3(n)+120\sum_{m=1}^{n-1}\sigma_3(m)\,\sigma_3(n-m).
\]
For \(n=2\) this is \(129=9+120\), for \(n=3\) it is \(2188=28+120\cdot(9+9)\), and for \(n=4,5\) both sides are \(16513\) and \(78126\). Likewise the coefficients of \(\Delta\) are Ramanujan's \(\tau(n)\): \(\Delta=q-24q^2+252q^3-1472q^4+4830q^5-\cdots\).

Values at CM points. \(E_6(-1/\tau)=\tau^6E_6(\tau)\) at \(\tau=i\) gives \(E_6(i)=-E_6(i)\), so \(E_6(i)=0\); likewise \(E_4(\rho)=0\). Numerically \(E_4(i)\approx1.455763\), in agreement with \(3\Gamma(\tfrac14)^8/(2\pi)^6\), a special case of the Chowla–Selberg formula ([[chowla-selberg-formula]]); multiplying by \(\tfrac{4\pi^4}3\) gives \(g_2(\mathbb Z[i])\approx189.0727\).

## Role in this problem

Modular forms are automorphic forms on \(\mathrm{GL}_2\) ([[automorphic-forms-adelic]]). Riemann used the theta function of weight \(\tfrac12\) to prove the functional equation of \(\zeta\) ([[functional-equation-zeta]]); this is their earliest connection with the problem.

The main line does not use the theory of modular forms on \(\mathrm{SL}_2(\mathbb Z)\) itself (the ring of modular forms and the dimension formula); it uses a few modular functions on lattices and at CM points. First, \(g_2=60G_4\), \(g_3=140G_6\) and the discriminant \(g_2^3-27g_3^2\) as functions of a lattice, for uniformisation and conjugate lattices: the lattice with invariants \((\sigma g_2,\sigma g_3)\) is the conjugate CM lattice ([[main-theorem-cm]]). Second, Kronecker's first limit formula: the constant term at \(s=1\) of the Epstein zeta function of a lattice is written through its area and discriminant, and \(\log\bigl|q\prod_{n\ge1}(1-q^n)^{24}\bigr|\), the product expansion of \(\Delta\), appears in it; summed over the ideal classes it is the logarithmic form of the Chowla–Selberg formula ([[chowla-selberg-formula]]). The main line proves it only for real \(s\in(1,2)\) and the right derivative at \(s=1\). Third, modular units: at a torsion point \(u\), the twelfth power of Klein's form times the discriminant is an algebraic integer, and a unit if two distinct primes of \(K\) divide the annihilator of \(u\); up to sign these numbers are the 24-th powers of Weber's functions. The main line uses this at the point \(t\) of order two (its annihilator \((2)\) splits in \(K\)) to get that \(a_1^4-64\) is a unit ([[complex-multiplication]]).

## Sources

- Serre 1973 (the ring of modular forms, the valence and dimension formulas); Diamond–Shurman 2005 (congruence subgroups, cusps and modular forms with character); Zagier 2008 (values and derivatives at CM points and the Chowla–Selberg formula); Deligne 1974 (\(|\tau(p)|\le2p^{11/2}\)); Kubert–Lang 1981 (modular units); Birch 1969 (Weber's class invariants); Siegel 1961 (Kronecker's limit formula).
- Lean (commit `72fead10`): `Lib/CM/KroneckerLimit.lean` (`New.kronecker_limit`); `Lib/CM/GoodReduction.lean` (`New.CMLattice.norm_scaledDisc_le_one`, `New.CMLattice.prod_scaledDisc_t`, `New.CMLattice.norm_disc_eq_one`: the discriminant at the point of order two is a unit); `Lib/CM/ConjugateCurve.lean` (`New.CMLattice.exists_galConjugate_of_g₂_g₃`).
- Liu, *The Rhythm of Primes*, Appendix B.9, p. 465; Theorem B.21, p. 466.
- Numerical values: \(E_4(i)\) from its \(q\)-expansion; the identity for \(\sigma_7\) checked term by term for \(n\le5\).
