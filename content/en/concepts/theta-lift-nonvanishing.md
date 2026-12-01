## Statement

Let \(E\) be a CM field containing a primitive root of unity of order \(5040\), with maximal totally real subfield \(E^+\) and a set of Weil data: a purely imaginary element, a finite idele and a splitting character \(\upsilon\) ([[weil-representation]]). The hermitian spaces have an orthonormal frame at every finite place. Theta lifts use data \(v\otimes F\) of the Weil representation: \(v\) is a vector of the Fock model at the real places and \(F\) a datum on the finite adeles ([[global-theta-lift]]). \(F\) is **sharp** at an open subgroup \(J\) if it is the vacuum outside a finite set \(S_0\) of places and, at the finite points \(g\) integral outside \(S_0\), \(\langle F,\omega(g)F\rangle\) equals \(\langle F,F\rangle\) on \(J\cap K_0\) and \(0\) elsewhere (\(K_0\) is the stabiliser of the standard lattice); its **mass** is \(c=\langle F,F\rangle/[K_0:J\cap K_0]\).

**Theorem 1** (in large rank the lift is injective). Let \(S\), \(T\) be hermitian spaces over \(E\) with \(\operatorname{rk}T>2\operatorname{rk}S\), let the real vector \(v\) be an edge from a type \(e\) (for instance the joint harmonic of two corresponding parameters), and let \(F\) be sharp at \(J\). Then the theta lift \(\Theta\) by \(v\otimes F\) is injective on the \(J\)-invariant forms of type \(e\), and
\[
\langle\Theta y',\Theta y\rangle=A\,c\sum_\gamma\mathrm{mc}(\gamma)\,\langle y',R(\gamma)y\rangle ,
\]
where \(A\neq0\) depends only on the spaces and the real data, \(\gamma\) runs over the cosets modulo \(K_0\) of the finite points integral outside \(S_0\), and \(\mathrm{mc}(\gamma)\) is the factor by which \(\gamma\) changes the matrix coefficient of the vacuum.

**Theorem 2** (lifting to a larger definite group). Let \(f\neq0\) be an algebraic modular form of weight \((\kappa,e)\) (the Weyl module \(\kappa\) times the \(e\)-th power of the determinant) on the group \(\mathrm U(n)\) of the standard definite space, let \(b\) be an automorphic character of \(\mathrm U(1)\) of weight \(a\le e\) with trivial tame part, and let \(s>n\). Then the group \(\mathrm U(n+s)\) of the standard definite space carries a form \(f'\neq0\) of weight \((\kappa',0)\), where the first \(n\) entries of \(\kappa'\) are those of \(\kappa\), the \((n+1)\)-st is \(e-a\) and the others are \(0\); at every split place \(w\) where \(f\) is spherical, \(f'\) is spherical as well, and if \(f\) has Hecke polynomial \(P\) at \(w\), then \(f'\) has a Hecke polynomial \(Q\) at \(w\) whose roots, multiplied by \(\theta_*\), are those of
\[
P\cdot\prod_{l=0}^{s-1}(X-\theta_l).
\]
Here \(\theta_l\) is the value at a uniformiser at \(w\) of the algebraic Hecke character \(x\mapsto b(x/\bar x)\,\upsilon(x)^{-(n+s)}\,|x|^{(s-l)-(n+s)/2}\), and \(\theta_*\) that of \(x\mapsto b(x/\bar x)\,\upsilon(x)^{-s}\,|x|^{s/2}\). Consecutive \(\theta_l\) differ by the factor \(q_w\), the order of the residue field at \(w\), so the new roots form a "string".

## Idea of the proof

Theorem 1 comes from the Rallis inner product formula ([[rallis-inner-product-formula]]). Write \(\langle\Theta y',\Theta y\rangle\) as a theta integral on the doubled space \(S\oplus S^-\); since \(2\operatorname{rk}S<\operatorname{rk}T\), the Siegel–Weil formula applies in the convergent range and turns it into a sum of zero terms along Lagrangians ([[lit-siegel-weil-convergent]]). A sharp datum lets only the Lagrangians that are graphs of isometries contribute and cuts the finite points into cosets, on each of which the matrix coefficient is that of the vacuum times \(\mathrm{mc}(\gamma)\). Injectivity is Rallis' argument: if the lift vanishes, the real matrix coefficient of \(v\) convolves the form to zero; when \(v\) is an edge this convolution is a non-zero multiple of the form, so the form is zero.

For Theorem 2 take \(S\) the space of \(\mathrm U(n)\) and \(T\) that of \(\mathrm U(n+s)\); the condition \(s>n\) is exactly \(\operatorname{rk}T>2\operatorname{rk}S\) of Theorem 1. With \(v\) the joint harmonic and a sharp finite datum, Theorem 1 gives \(f'\neq0\). The relation between the Hecke polynomials comes from the transfer of Hecke operators by the unramified theta correspondence of \(\mathrm{GL}\) at split places; this step is only stated here.

### Relation to the classical results

In the stable range global theta lifts are non-zero, a theorem of Rallis and of Li, obtained from theta towers or from the Rallis inner product formula ([[theta-towers-stable-range]]). Theorem 1 is proved only for \(\operatorname{rk}T>2\operatorname{rk}S\) (Weil's convergent range) and for finite data sharp at a level, without \(L\)-functions; it does not involve Howe duality, and asserts neither that the lift is irreducible nor that local components are uniquely determined. In the construction of Galois representations Theorem 2 takes the place of endoscopic transfer: a form of even rank is first lifted to odd rank, and at split places the Satake parameters of the lift are the old ones together with a string of numbers determined by \(b\), the idea of Blasius–Rogawski and of Shin.

## Example

\(n=1\), \(s=2\). Let \(f\) be a form on \(\mathrm U(1)\) whose Hecke polynomial at a split place \(w\) is \(P=X-\alpha\). The lift \(f'\) lives on \(\mathrm U(3)\), of odd rank; after multiplication by \(\theta_*\) the three roots of its Hecke polynomial at \(w\) are \(\alpha\), \(\theta_0\) and \(\theta_1=q_w\theta_0\). The condition \(s>n\) reads \(3>2\cdot1\), the rank condition of Theorem 1.

## Role in this problem

Theorem 1 is used on the side of Theorem C. In the single lift \(W_j\to V_j\) one has \(\operatorname{rk}W_j=r\) and \(\operatorname{rk}V_j=r+t=6r\), far above \(2r\), so the lift is injective for every twist and its Gram form is given by the coset series ([[adjoint-theta-lift]], [[single-lift]]); when a character of \(\mathrm U(1)\) is lifted to a definite \(\mathrm U(2z)\) (\(z\ge2\)), the same theorem computes its norm, which becomes a partial Hecke \(L\)-value ([[character-lift-hecke-l]]). Theorem 2 is used on the Galois side: it lifts eigenforms of even rank on definite unitary groups to odd rank, which gives Galois representations for eigenforms of every rank and separates the Galois representation of a form from those of its lifts ([[galois-reps-definite-unitary]]); these Galois representations serve the congruence part of Theorem C ([chapter 61](#/book/cg-lifts)).

## Sources

- Rallis 1984 (injectivity of theta lifts in large rank); Li 1992 (non-vanishing and doubling for unitary groups); Kashiwara–Vergne 1978 (joint harmonics); Blasius–Rogawski 1993, Shin 2011 (lifting to odd rank in place of endoscopic transfer); Harris–Soudry–Taylor 1993 (theta lifts with a varying character); Howe 1989, Gan–Takeda 2016 (Howe duality).
- Lean (commit `72fead10`): `Lib/SiegelWeil/RallisInner/SharpData.lean` (`New.SiegelWeil.exists_petersson_formLift_eq_rallisSeries`: Theorem 1; `New.SiegelWeil.IsSharpFn.isSharp`, `New.SiegelWeil.isSharp_vacuumDatum_of_mul_eq_one`: sharp data); `Lib/GaloisRep/Main/ThetaLift.lean` (`New.exists_theta_lift_heckePoly`: Theorem 2); `New/Determinant/Norms/AdjointThetaLift.lean` (`New.Data.singleLift_injective`).
- Liu, *The Rhythm of Primes*, Appendix B.21, Theorem B.34 (c), p. 479; Appendix B.23, p. 480; §30, pp. 255–259.
