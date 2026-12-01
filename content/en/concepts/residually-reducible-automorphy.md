## Statement

Automorphy lifting theorems usually assume that the image of the residual representation is large ([[r-equals-t]]). When the residual representation is reducible, the comparison between deformation rings and Hecke algebras is much harder; but it is exactly in this case that congruences between automorphic forms are linked to classes in Galois cohomology. This page states three classical facts: Ribet's lemma and Ribet's method, automorphy lifting in the residually reducible case, and the Galois representations of \(\mathrm{GSp}_4\).

### Ribet's lemma and Ribet's method

Lemma (Ribet). Let \(L/\mathbb Q_\ell\) be a finite extension and \(\rho\colon\Gamma\to\mathrm{GL}_2(L)\) continuous and irreducible, with residual semisimplification \(\chi_1\oplus\chi_2\) ([[l-adic-galois-representations]]). Then there is a \(\Gamma\)-stable lattice whose reduction is a non-split extension \(0\to\chi_1\to\bar\rho\to\chi_2\to0\).

Theorem (Herbrand–Ribet). Let \(p\) be an odd prime, \(k\) even with \(2\le k\le p-3\), \(A=\operatorname{Cl}(\mathbb Q(\mu_p))\otimes\mathbb F_p\), and \(\omega\) the Teichmüller character. Then the \(\omega^{1-k}\)-component of \(A\) is non-zero if and only if \(p\mid B_k\) ([[euler-systems]]).

“Only if” is Herbrand's theorem, “if” is Ribet's. Ribet's argument: if \(p\mid B_k\), some cusp form \(f\) is congruent modulo \(p\) to an Eisenstein series, so \(\rho_f\) is irreducible while \(\bar\rho_f^{\mathrm{ss}}\cong1\oplus\omega^{k-1}\); the lemma gives a non-split reduction, and the extension class gives an unramified \(\mathbb Z/p\)-extension of \(\mathbb Q(\mu_p)\) on which the Galois group acts through \(\omega^{1-k}\). This method of “constructing Selmer classes from congruences” was extended to the main conjecture (Mazur–Wiles), to non-tempered forms on \(\mathrm U(3)\) and the Bloch–Kato conjecture (Bellaïche–Chenevier), and to \(\mathrm{GSp}_4\) and \(\mathrm U(2,2)\) (Skinner–Urban).

### Automorphy lifting in the residually reducible case

The shape of the theorem (Skinner–Wiles; Thorne). Let \(\rho\) be a polarised \(\ell\)-adic representation, ordinary above \(\ell\), whose residual representation is a non-split extension of two irreducible representations (two characters for \(\mathrm{GL}_2\)), satisfying several conditions on the two constituents and on the Selmer groups between them. If \(\bar\rho\) comes from an automorphic representation in a suitable sense, then \(\rho\) is automorphic. The proofs study the deformation ring through pseudo-characters and generalised matrix algebras, since in the residually reducible case the deformation functor is in general not representable.

### Galois representations of \(\mathrm{GSp}_4\)

Theorem (Taylor; Laumon; Weissauer). Let \(\pi\) be a cuspidal automorphic representation of \(\mathrm{GSp}_4(\mathbb A_{\mathbb Q})\) with \(\pi_\infty\) in the holomorphic discrete series of weight \((k_1,k_2)\), \(k_1\ge k_2\ge3\). Then there is a continuous representation \(\rho_\pi\colon G_{\mathbb Q}\to\mathrm{GSp}_4(\bar{\mathbb Q}_\ell)\), unramified outside the level and \(\ell\), such that the characteristic polynomial of \(\rho_\pi(\operatorname{Frob}_p)\) is the spinor Hecke polynomial at \(p\).

## Example

\(691\). \(B_{12}=-\tfrac{691}{2730}\), so \(691\mid B_{12}\), with \(k=12\le688\). The discriminant form satisfies Ramanujan's congruence \(\tau(n)\equiv\sigma_{11}(n)\pmod{691}\); at \(n=2\), \(\tau(2)-\sigma_{11}(2)=-24-2049=-3\cdot691\). This is a congruence between a cusp form of weight \(12\) and level \(1\) and the Eisenstein series \(E_{12}\), and \(\bar\rho_\Delta^{\mathrm{ss}}\cong1\oplus\bar\chi_{691}^{11}\). By Herbrand–Ribet, the \(\omega^{-11}\)-component of \(\operatorname{Cl}(\mathbb Q(\mu_{691}))\) is non-zero.

## Role in this problem

The main line uses Ribet's method, not residually reducible automorphy lifting and not the Galois representations of \(\mathrm{GSp}_4\). The form is first order and in any rank: for a family of conjugate self-dual \(\ell\)-adic representations, some of which have the trace of a twisted main summand plus \(t\) powers of the cyclotomic character, with ties \(\tau_j-1-X_j(\varphi_j-1)H_j(\varphi_j)\) at the new places, one builds a Hecke element, polynomial in the tie parameters \(X_j\), that kills all \(\det(1-ug)\) modulo the ties; on lifts it has no term properly dividing \(\prod_jX_j\), and the coefficient of \(\prod_jX_j\) has bounded valuation ([[ribet-element]]). The algebraic core is Ribet's lemma to first order over a discrete valuation ring: one element serves the determinants of all combinations \(\sum\omega(g)(u_x(g)-1)\) at once ([[ribet-lemma-dvr]], [[amitsur-ribet-matrices]]). The direction is the opposite of Herbrand–Ribet: instead of building Selmer classes from congruences, the Ribet element bounds the congruences, that is, the denominators of the projection to theta lifts, once all twisted Selmer groups are short ([[denominator-bound]]). The orders of the even classes, where Vandiver's conjecture lives, do not enter this bound.

## Sources

- Ribet's lemma and the converse of Herbrand's theorem: Ribet 1976 (Invent. Math.); Herbrand 1932. Textbook account: Washington 1997 (cyclotomic fields).
- Generalisations: Mazur–Wiles 1984; Bellaïche–Chenevier 2004 (Ann. Sci. ENS); Skinner–Urban 2006, 2014.
- Residually reducible automorphy lifting: Skinner–Wiles 1999; Thorne 2015 (J. Amer. Math. Soc.).
- Galois representations for \(\mathrm{GSp}_4\): Taylor 1991; Laumon 2005; Weissauer 2005 (Astérisque 302).
- The Ramanujan congruence: Swinnerton-Dyer 1973.
- Lean (commit `72fead10`): `New/Congruences/FirstOrder/RibetLemma.lean` (`New.Selmer.exists_isCommonRibetElement_addVal_le`: Ribet's lemma to first order over a discrete valuation ring); `New/Congruences/FirstOrder/RibetElement.lean` (`New.Selmer.ribet_columns`: Ribet's element and the bound for its coefficient); `New/Congruences/FirstOrder/DenominatorBound.lean` (`New.Selmer.denominatorLe_clearingBound`: the bound for denominators).
- Liu, *The Rhythm of Primes*, §38, p. 369; §§40.3–40.4, pp. 388–390.
