## Statement

The seven inequalities of the accounting compare slopes of lattices ([[seven-inequalities]]), so every space of automorphic forms in the chain needs an integral structure, and the lifts and pairings must respect it. The groups of the tower are definite, so an automorphic form is a vector of values, in a space of polynomial functions, on finitely many classes of lattices ([[automorphic-forms-definite-unitary]]), and integrality can be tested at CM points. This page is about the integrality of theta kernels at CM points and why it is uniform in the level.

### Integrality defined at CM points

Let \(\lambda\) be a prime ideal of the coefficient field. In the route a section (a form at some level of the chain) is called **\(\lambda\)-integral** if its values at all good CM points are \(\lambda\)-integral; the good CM points are the points of a moduli space of PEL type with level structure that correspond to abelian varieties with complex multiplication, with embeddings satisfying a set of conditions of good reduction ([[complex-multiplication]], [[main-theorem-cm]]). So "integral at CM points" is here a definition, not a theorem to be proved separately. What has to be shown is that the lattices so defined have the slopes the inequalities require, and that lifts and pairings send integral forms to integral forms.

### The proposition

Proposition (theta kernels at CM points, as the route claims). Let \((V,W)\) be a pair of Hermitian spaces on the records side, with the data of a Weil representation and a level \(N\), the rank \(r\) of \(W\) being odd; let \(\sigma\) be a good embedding of the coefficient field, \(\lambda\) a prime ideal above a good prime \(p\), and \(\mathcal O\) the corresponding valuation ring. Then:

1. (expansion at a CM point) the theta kernel of the Weil representation, applied to the standard Schwartz function of a translation sum, equals at every point \(g\)
\[
\theta(h,g)\,\Phi=\pm\,c_{\mathrm{cls}}\sum_k\beta_k\,\lambda_0\,c(g)\,\mu(g)\,\operatorname{rd}_U(f_k)(g),
\]
where \(\beta_k\in\mathcal O\), \(c_{\mathrm{cls}}\) is a class scalar, \(\lambda_0\) is a fixed factor, and the \(f_k\) are sections on the moduli space whose values at the good CM points are bounded by an explicit integer (made of the index of the lattice, the order of the level quotient, the discriminant of \(E\) and \(N\));
2. (integrality uniform in the level) for every prime \(\ell\) there is an exponent \(c\ge0\) such that, for every cover of level prime to \(\ell\), the theta series of a test vector, multiplied by \(\ell^c\), by a constant of modulus \(1\) and by the value of a twisting character, is an integral form on that cover. The exponent \(c\) is fixed before the cover (and so the level) is chosen.

The mechanism is Weil's dictionary between Schwartz functions and cosets of lattices. At a CM point the Schwartz function of a translation sum is the characteristic function of a coset of a lattice, and the theta kernel becomes the classical short theta series over that coset; the "markings" of the level structure fix the cosets compatibly with the level. The integrality of the short theta series of a marked coset is classical.

## Proof

As reconstructed, the proof has three steps. First, Weil's dictionary: at a CM point the adelic theta function is written as a classical theta function, the standard function of a translation sum corresponds to a coset of a lattice, and the theta kernel becomes a short theta series over this coset. Second, the first marking: from the density of a global lattice in its completion and the projective lifting property one builds a marking compatible with the level, which fixes the coset. Third, the integrality of the short theta series over a marked coset: the coefficients \(\beta_k\) are integral, and the exponent \(c\) is determined by the index of the lattice and the valuations of these data at \(\ell\); these data are given before the level is chosen, so \(c\) is uniform in the level.

Two marking theorems (the dual marking of a self-dual Hermitian lattice, and the lift of marked points through level covers) and seven producers of the integrality exponent have not been read; they belong to the internal package PC-7 ([[package-pc7-small-leaves]]), whose expected inputs are elementary lattice algebra and the existence of level structures on PEL moduli spaces.

On the classical side a smallest case can be proved completely.

Proposition (theta constants at \(\tau=i\)). Let \(\vartheta_2,\vartheta_3,\vartheta_4\) be the Jacobi theta constants. Then \(\vartheta_2(i)=\vartheta_4(i)\) and
\[
\Bigl(\frac{\vartheta_2(i)}{\vartheta_3(i)}\Bigr)^4=\Bigl(\frac{\vartheta_4(i)}{\vartheta_3(i)}\Bigr)^4=\frac12 .
\]

Proof. By the transformation formula \(\vartheta_4(-1/\tau)=\sqrt{-i\tau}\,\vartheta_2(\tau)\), at \(\tau=i\) we have \(-1/\tau=i\) and \(\sqrt{-i\cdot i}=1\), so \(\vartheta_4(i)=\vartheta_2(i)\). Jacobi's identity \(\vartheta_3^4=\vartheta_2^4+\vartheta_4^4\) then gives \(2\vartheta_2(i)^4=\vartheta_3(i)^4\). ∎

## Examples

Numerically \(\vartheta_3(i)=1.0864348\), \(\vartheta_2(i)=\vartheta_4(i)=0.9135791\), and \(\vartheta_3(i)=\pi^{1/4}/\Gamma(\tfrac34)\). The three theta constants all contain the period \(\pi^{1/4}/\Gamma(\tfrac34)\), but after normalising by the same period \(\vartheta_3(i)\) their fourth powers are \(1,\tfrac12,\tfrac12\): the values at the CM point \(i\) are algebraic, they become integral at every prime after multiplication by \(2^1\), and they are already integral at odd primes \(\ell\). This is the smallest form of item 2, "integral after multiplication by \(\ell^c\)": \(c\) depends only on \(\ell\) and the data of the lattice (here \(c=1\) for \(\ell=2\) and \(c=0\) for odd \(\ell\)).

The coefficients of a short theta series are integers. For the coset \(\mathbb Z[i]+\tfrac12\) of the lattice \(\mathbb Z[i]\),
\[
\sum_{x\in\mathbb Z[i]+\frac12}q^{|x|^2}=q^{1/4}\bigl(2+4q+2q^2+4q^3+\cdots\bigr);
\]
for example, the four points with \(|x|^2=\tfrac54\) are \(\pm\tfrac12\pm i\). The coset affects only the denominators of the exponents (here \(4\), the level), not the integrality of the coefficients.

## Role in this problem

The lattices \(R\) and \(N_u\) of the records are defined by this integrality, which is what gives the slopes of the accounting their meaning ([[seven-inequalities]]). Uniformity is the key point: the level grows with the scale, and if \(c\) depended on the level, the loss \(\ell^c\) would enter the slopes and grow with the scale. This is where the Weil representation ([[weil-representation]]) meets the integral structure: the theta kernel of the proposition is that of the axiomatic Weil representation of the records side. The coefficients are then descended from the large Galois field to the field of definition ([[descent-integral-forms]]).

It should not be confused with the integrality in [the gain at inert primes](#/book/i-gain): that is the \(p\)-integrality, after a correction, of the kernel of the divisibility side at an inert prime \(p\) ([[theta-kernel-integrality-inert]]), with a different kernel and different primes.

## Sources

- paper-adriazola-route §4.7 (the theta kernel at a CM point is a classical short theta series over a coset of a lattice; Weil's dictionary and the markings; \(\ell^c\theta=\sum_k\beta_k\lambda^cc\mu\operatorname{rd}_U(f_k)\) with \(c\) chosen before the level; \(\lambda\)-integrality defined through the values at CM points; two marking theorems and seven producers in PC-7 are unread).
- Weil 1964 (Schwartz functions and theta functions); Mumford 1983 (theta constants, the transformation formula and Jacobi's identity); Shimura 1998 (abelian varieties with complex multiplication and the algebraicity of CM values).
- alpoge-lean-archive: `Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/ExistsFormsThetaShortSeriesIdentity.lean` (`exists_forms_of_transSum`); `Development/AbelianVarietyTheory/BlockTheory/NonGaloisCusps/IntegralSeries.lean` (`SerIntAt`, `SerInt`); `Development/AbelianVarietyTheory/Proofs/SiegelThetaTransformation/DualHalfLevelMarkingExistsAndMatch.lean` (`dual_marking`); `Formalism/LocalToGlobal/IndefiniteReal/LocalNewformFunction.lean` (`thetaKO`, `IsWeilDatumO`).
- Numerics: the theta constants are computed from their series at \(q=e^{-\pi}\).
