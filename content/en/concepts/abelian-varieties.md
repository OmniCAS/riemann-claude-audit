## Content

An **abelian variety** over a field \(k\) is a connected smooth proper group variety; it is commutative and projective. Over \(\mathbb C\) it is a complex torus \(\mathbb C^g/\Lambda\) admitting a **Riemann form**, a positive definite Hermitian form \(H\) with \(\operatorname{Im}H(\Lambda,\Lambda)\subset\mathbb Z\); the choice of one is a polarisation, principal when \(\operatorname{Im}H\) is unimodular on \(\Lambda\). For \(n\) invertible in \(k\) the \(n\)-torsion is \(A[n](\bar k)\cong(\mathbb Z/n)^{2g}\), and the Tate module \(T_\ell A=\varprojlim A[\ell^m]\cong\mathbb Z_\ell^{2g}\) carries the action of the Galois group. Elliptic curves are the case \(g=1\) ([[elliptic-curves]]).

### Abelian schemes

An **abelian scheme** \(A\to S\) is a smooth proper group scheme with geometrically connected fibres. Its cotangent sheaf along the zero section \(\omega_{A/S}\) is locally free of rank \(g\); \(\det\omega_{A/S}\) is the **Hodge bundle**. The relative de Rham cohomology \(H^1_{\mathrm{dR}}(A/S)\) is locally free of rank \(2g\), commutes with base change, and has the Hodge filtration
\[
0\to\omega_{A/S}\to H^1_{\mathrm{dR}}(A/S)\to\operatorname{Lie}(A^\vee/S)\to0 .
\]

### Complex multiplication

Let \(E\) be a CM field of degree \(2g\) and \(\Phi\) a CM type, a set of \(g\) embeddings \(E\to\mathbb C\) containing one from each complex-conjugate pair. For a fractional ideal \(\mathfrak a\), \(\mathbb C^g/\Phi(\mathfrak a)\) is an abelian variety with \(\mathcal O_E\) acting through \(\Phi\). By the theory of Shimura and Taniyama, an abelian variety with complex multiplication by \(\mathcal O_E\) is defined over a number field, has potentially good reduction everywhere, and the Galois group acts on its torsion through an algebraic Hecke character of the reflex field; for \(g=1\) this is the main theorem of complex multiplication ([[main-theorem-cm]], [[cm-hecke-characters]]).

### Deformations

Let \(S_0\subset S\) be a closed immersion defined by an ideal with nilpotent divided powers, for instance \(\operatorname{Spec}W_n(k)\subset\operatorname{Spec}W_{n+1}(k)\) for \(p\ge3\). By the theorem of Grothendieck and Messing, lifting an abelian scheme \(A_0/S_0\) to \(S\) is equivalent to lifting the Hodge filtration \(\omega_{A_0}\) to a direct summand of the value \(\mathbb D(A_0)_S\) of its Dieudonné crystal on \(S\). By the theorem of Serre and Tate, deforming \(A_0\) is equivalent to deforming its \(p\)-divisible group.

### Crystalline comparison

If \(A\) has good reduction \(A_0\) over the ring of integers of a \(p\)-adic field with residue field \(k\), the representation \(V_pA\) is crystalline, and \(D_{\mathrm{cris}}\) of \(H^1_{\text{ét}}(A_{\bar K},\mathbb Q_p)\) is \(H^1_{\mathrm{cris}}(A_0/W(k))[1/p]\), with its Frobenius, and with the Hodge filtration after extending scalars to the field. Integrally, the Hodge–Tate maps of the \(p\)-divisible group give a sequence \(0\to\operatorname{Lie}(A)\otimes\mathcal O_{\mathbb C_p}(1)\to T_pA\otimes\mathcal O_{\mathbb C_p}\to\omega_{A^\vee}\otimes\mathcal O_{\mathbb C_p}\to0\) that is exact up to modules killed by \(p^{1/(p-1)}\).

## Example

The curve \(y^2=x^3-x\) has complex multiplication by \(\mathbb Z[i]\) through \([i](x,y)=(-x,iy)\). Its de Rham cohomology has the basis \(\omega=dx/y\), \(\eta=x\,dx/y\), and
\[
[i]^*\omega=\frac{d(-x)}{iy}=i\,\omega,\qquad [i]^*\eta=\frac{(-x)\,d(-x)}{iy}=-i\,\eta .
\]
So \(H^1_{\mathrm{dR}}\) splits into the two eigenlines of \(\mathbb Z[i]\), and the Hodge filtration \(\omega_E=\mathbb C\omega\) is the line on which \(i\) acts by the identity embedding: the CM type is visible on the Hodge filtration, and \(\eta\) maps onto \(\operatorname{Lie}(E^\vee)=H^1(E,\mathcal O)\). The real period of \(\omega\) is \(2\int_1^\infty dx/\sqrt{x^3-x}=\Gamma(\frac14)^2/\sqrt{2\pi}=5.2441\), in accordance with the Chowla–Selberg formula ([[chowla-selberg-formula]]). The curve has good reduction away from \(2\); at the primes \(p\equiv3\pmod4\), which are inert in \(\mathbb Q(i)\), the reduction is supersingular ([[complex-multiplication]]).

## Role in this problem

The unitary Shimura varieties of the archimedean side are moduli spaces of abelian varieties with an action of the ring of integers of the host field, a polarisation and a level structure ([[shimura-varieties]]); their Hodge bundles carry the automorphic forms whose lattices are bounded on [[cusp-form-covolume-bound]]. The exact local identity behind the uniformity of that bound compares, at a good prime, the de Rham lattices of the universal abelian scheme (its Lie algebra and its cotangent space) with the corresponding Hodge–Tate lattices; the inclusion \(\operatorname{Lie}\subseteq W\subseteq(\zeta_p-1)^{-1}\operatorname{Lie}\) used there is the integral Hodge–Tate statement above, and its proof in the code belongs to the unread package PC-1 ([[package-pc1-local-hodge-tate]]). Zarhin's trick and a prismatic form of Dieudonné theory are among the named covolume inputs. The CM elliptic curve with its period enters the size side through [[cm-mean-period]], and crystalline representations return on the Galois side ([Tate–Shafarevich groups and Galois representations](#/book/part-galois)).

## Sources

- Mumford 1970 (abelian varieties, Riemann forms, torsion); Milne 1986 (abelian varieties); Shimura–Taniyama 1961, Shimura 1998 (complex multiplication of abelian varieties); Grothendieck 1974, Messing 1972 (deformations of \(p\)-divisible groups and crystals); Katz 1981 (the Serre–Tate theorem); Fontaine–Messing 1987, Faltings 1989 (crystalline comparison); Fargues's integral Hodge–Tate sequence as cited in paper-adriazola-route §4.6.
- paper-adriazola-route §4.6 (the lattices \(\mathrm{Lie}_\tau\), \(W_\tau\), \(\omega_\tau\), \(\omega^{\mathrm{HT}}_\tau\) and the sandwich), §1.3 (PC-1).
- paper-jaswal-zenodo §4.6 and §6 (the covolume inputs: a prismatic Dieudonné form, Zarhin's trick).
- Numbers: computed directly.
