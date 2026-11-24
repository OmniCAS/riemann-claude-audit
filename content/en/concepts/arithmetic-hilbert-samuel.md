## Statement

Arakelov geometry measures lattices of sections of line bundles on varieties over rings of integers. This page fixes the objects and states the theorem that compares the size of such lattices with an intersection number.

Definitions. An **arithmetic variety** is a regular integral scheme \(\mathcal X\), flat and projective over \(\mathcal O_K\) for a number field \(K\); write \(n=\dim\mathcal X_K\), so \(\dim\mathcal X=n+1\). Its complex points \(\mathcal X(\mathbb C)\) form a compact complex manifold with an antiholomorphic involution. A **Hermitian line bundle** \(\overline{\mathcal L}=(\mathcal L,\|\cdot\|)\) is a line bundle on \(\mathcal X\) with a smooth Hermitian metric on \(\mathcal L_{\mathbb C}\) invariant under the involution ([[hermitian-vector-bundles]]); its metric is **positive** if the first Chern form \(c_1(\overline{\mathcal L})\) is positive.

The **arithmetic Chow groups** \(\widehat{\mathrm{CH}}^p(\mathcal X)\) of Gillet and Soulé consist of pairs \((Z,g_Z)\) of a cycle of codimension \(p\) and a Green current, \(dd^cg_Z+\delta_Z\) smooth, modulo rational equivalence; they carry an intersection product, pull-backs and push-forwards, and an **arithmetic degree** \(\widehat{\deg}\colon\widehat{\mathrm{CH}}^{n+1}(\mathcal X)\to\mathbb R\), which on a closed point \(P\) is \(\log\#k(P)\). A Hermitian line bundle has the class \(\widehat c_1(\overline{\mathcal L})=[(\operatorname{div}s,-\log\|s\|^2)]\) for any rational section \(s\). The **height** of \(\mathcal X\) is \(h_{\overline{\mathcal L}}(\mathcal X)=\widehat{\deg}\,\widehat c_1(\overline{\mathcal L})^{n+1}\), and that of a subvariety is defined by restriction; for a point it is the Arakelov degree of the restricted line, a Weil height.

For a subvariety \(Y\subset\mathbb P^N_K\) of dimension \(r\) and degree \(\delta\), the **Chow form** \(F_Y\) is the irreducible polynomial in \(r+1\) groups of \(N+1\) variables, of degree \(\delta\) in each group, that vanishes exactly when the \(r+1\) corresponding hyperplanes meet on \(Y\); it determines \(Y\), and the height of \(Y\) differs from the logarithmic Mahler measure of \(F_Y\) by an explicit multiple of \(\delta\).

The sections \(H^0(\mathcal X,\mathcal L^{\otimes N})\) form a lattice in a real vector space with the sup norm \(\|s\|_{\sup}=\sup_{\mathcal X(\mathbb C)}\|s\|\). The **arithmetic volume** is
\[
\widehat{\operatorname{vol}}(\overline{\mathcal L})=\limsup_{N\to\infty}\frac{\log\#\{s\in H^0(\mathcal X,\mathcal L^{\otimes N}):\ \|s\|_{\sup}\le1\}}{N^{n+1}/(n+1)!}.
\]

Theorem (arithmetic Hilbert–Samuel; Gillet–Soulé, Bismut–Vasserot, Abbes–Bouche, Zhang). If \(\mathcal L\) is relatively ample and the metric of \(\overline{\mathcal L}\) is positive, then
\[
\widehat{\deg}\bigl(H^0(\mathcal X,\mathcal L^{\otimes N}),\|\cdot\|_{\sup}\bigr)=\frac{N^{n+1}}{(n+1)!}\,\widehat c_1(\overline{\mathcal L})^{n+1}+o(N^{n+1}),
\]
and \(\widehat{\operatorname{vol}}(\overline{\mathcal L})=\widehat c_1(\overline{\mathcal L})^{n+1}\). For nef Hermitian line bundles the volume still equals the self-intersection (Moriwaki), and the volume is continuous and satisfies an arithmetic Siu inequality (Yuan).

The error term \(o(N^{n+1})\) depends on \(\mathcal X\) and \(\overline{\mathcal L}\): the theorem is asymptotic in the power \(N\).

## Example

\(\mathcal X=\mathbb P^1_{\mathbb Z}\), \(\mathcal L=\mathcal O(1)\) with the Fubini–Study metric \(\|s\|(z)=|s(z_0,z_1)|/(|z_0|^2+|z_1|^2)^{1/2}\); here \(n=1\) and \(\widehat c_1(\overline{\mathcal O(1)})^2=\frac12\). The monomials \(x^ay^{N-a}\) form a basis of \(H^0(\mathcal O(N))\), orthogonal for the \(L^2\) metric, and \(\|x^ay^{N-a}\|_{\sup}^2=a^a(N-a)^{N-a}/N^N\). Up to \(O(N\log N)\), \(\widehat{\deg}\) is
\[
-\sum_{a=0}^N\log\|x^ay^{N-a}\|_{\sup}=\frac12\sum_{a=0}^N\bigl(N\log N-a\log a-(N-a)\log(N-a)\bigr)\approx\frac{N^2}4=\frac{N^2}{2!}\cdot\frac12 ,
\]
since \(\int_0^1-(t\log t+(1-t)\log(1-t))\,dt=\frac12\). Numerically the sum is \(24.56\), \(2499.37\), \(249999.18\) for \(N=10,100,1000\), against \(N^2/4=25\), \(2500\), \(250000\).

## Role in this problem

The target lattice of the chain and the intermediate lattices \(M_j\) are lattices of sections of automorphic line bundles on unitary Shimura varieties ([[shimura-varieties]]), and their slopes are normalised arithmetic degrees ([[arakelov-slope]]). The theorem relates such degrees to arithmetic intersection numbers, which can be computed or bounded. But the route needs bounds that hold at every level of a tower of Shimura varieties with constants independent of the level, and the classical theorem, with its error depending on the variety, does not give them. The effective inequality on good deep covers that the route uses instead is proved in the code by a Chow-form determinant argument of Nesterenko–Philippon type, with Kawamata–Viehweg vanishing ([[kawamata-viehweg-vanishing]]), a Bertini theorem and a Bergman bound {{status:code-review}}; together with a lower bound for mean volume slopes it gives the covolume bound ([[cusp-form-covolume-bound]]). Heights of cycles appear among the literature inputs of the route ([[lit-arithmetic-hilbert-samuel]]).

## Sources

- Arakelov 1974; Gillet–Soulé 1990 (arithmetic intersection theory), 1992 (arithmetic Riemann–Roch); Bismut–Vasserot 1989; Soulé 1992 (lectures on Arakelov geometry); Abbes–Bouche 1995 (an elementary proof of the arithmetic Hilbert–Samuel theorem); Zhang 1995 (positive line bundles, successive minima); Bost–Gillet–Soulé 1994 (heights of projective spaces and Chow forms); Philippon 1991 (heights and Chow forms); Nesterenko 1977; Moriwaki 2009, Yuan 2008 (arithmetic volumes).
- paper-adriazola-route §4.6 (the effective inequality on one good deep cover and its Chow-form proof; uniformity over all components of all good deep covers).
- paper-jaswal-zenodo §4.6, §6 (arithmetic Hilbert–Samuel with Kleiman's criterion and arithmetic bigness among the covolume inputs).
- Numbers: computed directly.
